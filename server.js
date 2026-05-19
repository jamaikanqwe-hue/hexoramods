// Load .env file if present (dotenv optional — graceful fallback)
try { require('dotenv').config(); } catch (e) {}

const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

if (IS_PROD) {
  console.log('🔒 Running in PRODUCTION mode — secure cookies enabled.');
  // HTTPS redirect (when behind nginx that forwards X-Forwarded-Proto)
  app.use((req, res, next) => {
    if (req.headers['x-forwarded-proto'] === 'http') {
      return res.redirect(301, 'https://' + req.headers.host + req.url);
    }
    next();
  });
} else {
  console.warn('⚠️  Running in DEVELOPMENT mode. Set NODE_ENV=production for live deployments.');
}

// Behind reverse proxy (nginx/caddy) — needed for correct req.ip and rate limiting
app.set('trust proxy', 1);

// ===== CONFIG =====
const DATA_FILE = path.join(__dirname, 'data.json');
const UPLOADS_DIR = path.join(__dirname, 'public', 'uploads');
const SESSION_TTL_MS = 24 * 60 * 60 * 1000; // 24h
const MAX_LOGIN_ATTEMPTS = 5;
const LOGIN_WINDOW_MS = 15 * 60 * 1000; // 15 min
const ALLOWED_UPLOAD_EXT = new Set(['.jar', '.zip', '.mrpack', '.litemod', '.disabled', '.rar', '.7z', '.tar', '.gz', '.json', '.toml']);
const ALLOWED_IMAGE_EXT = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif']);
const MAX_UPLOAD_BYTES = 50 * 1024 * 1024; // 50 MB

// ===== ATOMIC WRITES + AUDIT LOG =====
const AUDIT_LOG = path.join(__dirname, 'audit.log');
function audit(event, req, details) {
  try {
    const line = JSON.stringify({
      t: new Date().toISOString(),
      ip: req && (req.ip || req.connection?.remoteAddress) || '-',
      user: req && req.session ? req.session.username : '-',
      event,
      details: details || null,
    }) + '\n';
    fs.appendFile(AUDIT_LOG, line, () => {});
  } catch (e) {}
}

// ===== DB HELPERS =====
// Storage backend: SQLite if better-sqlite3 is installed AND USE_SQLITE=1, else JSON file.
let sqliteDB = null;
const USE_SQLITE = process.env.USE_SQLITE === '1';
if (USE_SQLITE) {
  try {
    const Database = require('better-sqlite3');
    sqliteDB = new Database(path.join(__dirname, 'data.sqlite'));
    sqliteDB.pragma('journal_mode = WAL');
    sqliteDB.exec(`CREATE TABLE IF NOT EXISTS kv (key TEXT PRIMARY KEY, value TEXT NOT NULL)`);
    // Migrate JSON → SQLite on first run if SQLite is empty
    const row = sqliteDB.prepare(`SELECT value FROM kv WHERE key = 'snapshot'`).get();
    if (!row && fs.existsSync(DATA_FILE)) {
      const initial = fs.readFileSync(DATA_FILE, 'utf8');
      sqliteDB.prepare(`INSERT INTO kv (key, value) VALUES ('snapshot', ?)`).run(initial);
      console.log('🗄️  Migrated data.json → data.sqlite');
    }
    console.log('🗄️  Storage: SQLite (data.sqlite)');
  } catch (err) {
    console.warn('⚠️  USE_SQLITE=1 but better-sqlite3 not available:', err.message);
    console.warn('    Run: npm install better-sqlite3   — falling back to JSON');
    sqliteDB = null;
  }
} else {
  console.log('🗄️  Storage: JSON file (data.json). For prod, set USE_SQLITE=1 after `npm i better-sqlite3`.');
}

function readDB() {
  if (sqliteDB) {
    const row = sqliteDB.prepare(`SELECT value FROM kv WHERE key = 'snapshot'`).get();
    if (!row) return { mods: [], settings: {} };
    try { return JSON.parse(row.value); } catch (e) { return { mods: [], settings: {} }; }
  }
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  } catch (err) {
    return { mods: [], settings: {} };
  }
}
function writeDB(data) {
  const serialized = JSON.stringify(data, null, 2);
  if (sqliteDB) {
    // SQLite atomic upsert
    sqliteDB.prepare(`INSERT INTO kv (key, value) VALUES ('snapshot', ?) ON CONFLICT(key) DO UPDATE SET value=excluded.value`).run(serialized);
    return;
  }
  // Atomic write: write to temp then rename — prevents corruption on crash mid-write
  const tmp = DATA_FILE + '.tmp';
  fs.writeFileSync(tmp, serialized, 'utf8');
  fs.renameSync(tmp, DATA_FILE);
}

// Crash-safe recovery on boot — if a .tmp exists from previous crash, ignore it
try {
  if (fs.existsSync(DATA_FILE + '.tmp')) fs.unlinkSync(DATA_FILE + '.tmp');
} catch (e) {}

// ===== AUTOMATED BACKUPS =====
const BACKUP_DIR = path.join(__dirname, 'backups');
const BACKUP_KEEP = 14;          // Keep last 14 backups
const BACKUP_INTERVAL_MS = 6 * 60 * 60 * 1000; // Every 6 hours

function runBackup() {
  try {
    if (!fs.existsSync(DATA_FILE)) return;
    if (!fs.existsSync(BACKUP_DIR)) fs.mkdirSync(BACKUP_DIR, { recursive: true });
    const ts = new Date().toISOString().replace(/[:.]/g, '-');
    const dest = path.join(BACKUP_DIR, `data-${ts}.json`);
    fs.copyFileSync(DATA_FILE, dest);
    // Rotation: keep newest N
    const files = fs.readdirSync(BACKUP_DIR)
      .filter(f => f.startsWith('data-') && f.endsWith('.json'))
      .map(f => ({ f, t: fs.statSync(path.join(BACKUP_DIR, f)).mtimeMs }))
      .sort((a, b) => b.t - a.t);
    files.slice(BACKUP_KEEP).forEach(({ f }) => {
      try { fs.unlinkSync(path.join(BACKUP_DIR, f)); } catch (e) {}
    });
    console.log(`📦 Backup saved: ${path.basename(dest)} (keeping last ${BACKUP_KEEP})`);
  } catch (err) {
    console.error('❌ Backup failed:', err.message);
  }
}
// Run once on boot, then every BACKUP_INTERVAL_MS
setTimeout(runBackup, 5000); // 5s after boot
setInterval(runBackup, BACKUP_INTERVAL_MS).unref();

// ===== GENERIC RATE LIMITER (per IP+route family) =====
const rateBuckets = new Map(); // key -> { count, resetAt }
function rateLimit({ windowMs, max, key }) {
  return (req, res, next) => {
    const ip = req.ip || 'unknown';
    const bucket = (key ? key + ':' : '') + ip;
    const now = Date.now();
    let rec = rateBuckets.get(bucket);
    if (!rec || rec.resetAt < now) {
      rec = { count: 0, resetAt: now + windowMs };
      rateBuckets.set(bucket, rec);
    }
    rec.count += 1;
    if (rec.count > max) {
      res.setHeader('Retry-After', Math.ceil((rec.resetAt - now) / 1000));
      return res.status(429).json({ success: false, message: 'Too many requests' });
    }
    next();
  };
}
// Periodic cleanup
setInterval(() => {
  const now = Date.now();
  for (const [k, v] of rateBuckets.entries()) if (v.resetAt < now) rateBuckets.delete(k);
}, 5 * 60 * 1000).unref();

// ===== PASSWORD HASHING (scrypt — built-in, no deps) =====
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}
function verifyPassword(password, stored) {
  if (!stored || !stored.includes(':')) return false;
  const [salt, hash] = stored.split(':');
  const candidate = crypto.scryptSync(password, salt, 64).toString('hex');
  const a = Buffer.from(hash, 'hex');
  const b = Buffer.from(candidate, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// ===== SEED ADMIN ON FIRST RUN =====
function ensureAdmin() {
  const db = readDB();
  if (!db.admin || !db.admin.passwordHash) {
    const seedUser = process.env.ADMIN_USER || 'admin';
    const seedPass = process.env.ADMIN_PASS || 'HexoraMods2026!';
    db.admin = {
      username: seedUser,
      passwordHash: hashPassword(seedPass),
    };
    writeDB(db);
    console.log(`[security] Seeded admin user "${seedUser}". CHANGE PASSWORD IMMEDIATELY via admin panel.`);
  }
}
ensureAdmin();

// ===== SESSION STORE (in-memory) =====
const sessions = new Map(); // token -> { username, expires }
function createSession(username) {
  const token = crypto.randomBytes(32).toString('hex');
  sessions.set(token, { username, expires: Date.now() + SESSION_TTL_MS });
  return token;
}
function getSession(token) {
  if (!token) return null;
  const s = sessions.get(token);
  if (!s) return null;
  if (s.expires < Date.now()) { sessions.delete(token); return null; }
  return s;
}
function destroySession(token) { sessions.delete(token); }
// Periodic cleanup
setInterval(() => {
  const now = Date.now();
  for (const [t, s] of sessions.entries()) if (s.expires < now) sessions.delete(t);
}, 10 * 60 * 1000).unref();

// ===== LOGIN RATE LIMITER (per IP) =====
const loginAttempts = new Map(); // ip -> { count, firstAt }
function checkLoginRate(ip) {
  const rec = loginAttempts.get(ip);
  const now = Date.now();
  if (!rec || now - rec.firstAt > LOGIN_WINDOW_MS) {
    loginAttempts.set(ip, { count: 0, firstAt: now });
    return true;
  }
  return rec.count < MAX_LOGIN_ATTEMPTS;
}
function recordLoginFail(ip) {
  const rec = loginAttempts.get(ip) || { count: 0, firstAt: Date.now() };
  rec.count += 1;
  loginAttempts.set(ip, rec);
}
function clearLoginAttempts(ip) { loginAttempts.delete(ip); }

// ===== COOKIE PARSING (no dep) =====
function parseCookies(req) {
  const header = req.headers.cookie || '';
  const out = {};
  header.split(';').forEach(part => {
    const idx = part.indexOf('=');
    if (idx < 0) return;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    if (k) out[k] = decodeURIComponent(v);
  });
  return out;
}
function setCookie(res, name, value, opts = {}) {
  const parts = [`${name}=${encodeURIComponent(value)}`];
  if (opts.maxAge) parts.push(`Max-Age=${opts.maxAge}`);
  parts.push(`Path=${opts.path || '/'}`);
  if (opts.httpOnly) parts.push('HttpOnly');
  if (opts.secure)   parts.push('Secure');
  parts.push(`SameSite=${opts.sameSite || 'Strict'}`);
  const existing = res.getHeader('Set-Cookie');
  const arr = existing ? (Array.isArray(existing) ? existing : [existing]) : [];
  arr.push(parts.join('; '));
  res.setHeader('Set-Cookie', arr);
}
function clearCookie(res, name) {
  setCookie(res, name, '', { maxAge: 0, httpOnly: name === 'session', secure: IS_PROD });
}

app.use((req, res, next) => { req.cookies = parseCookies(req); next(); });

// ===== AUTH MIDDLEWARE (cookie first, Bearer fallback for API clients) =====
function requireAuth(req, res, next) {
  let token = req.cookies && req.cookies.session;
  if (!token) {
    const h = req.headers['authorization'] || '';
    if (h.startsWith('Bearer ')) token = h.slice(7);
  }
  const session = getSession(token);
  if (!session) return res.status(401).json({ success: false, message: 'Unauthorized' });
  req.session = session;
  req.token = token;
  next();
}

// ===== CSRF MIDDLEWARE (double-submit pattern) =====
// Cookie 'csrf' is readable by JS (not HttpOnly); client must echo it in X-CSRF-Token header.
// Attacker on another origin cannot read the cookie, cannot forge the header.
function requireCsrf(req, res, next) {
  // Allow CORS-safe API clients that use Bearer (no cookie) — they don't have CSRF surface
  const usingCookie = !!(req.cookies && req.cookies.session);
  if (!usingCookie) return next();
  const cookieToken = req.cookies.csrf;
  const headerToken = req.headers['x-csrf-token'];
  if (!cookieToken || !headerToken || cookieToken !== headerToken) {
    return res.status(403).json({ success: false, message: 'CSRF token missing or invalid' });
  }
  next();
}

// ===== REQUEST LOG (concise, no body) =====
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    if (req.path.startsWith('/api')) {
      const ms = Date.now() - start;
      const tag = res.statusCode >= 500 ? '🔴' : res.statusCode >= 400 ? '🟡' : '🟢';
      console.log(`${tag} ${req.method} ${req.path} ${res.statusCode} ${ms}ms ${req.ip || ''}`);
    }
  });
  next();
});

// ===== SECURITY HEADERS =====
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  // Light CSP — allows inline because the app uses onclick handlers; tighten later if onclicks are removed
  res.setHeader('Content-Security-Policy',
    "default-src 'self'; " +
    "img-src 'self' data: blob:; " +
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
    "font-src 'self' https://fonts.gstatic.com; " +
    "script-src 'self' 'unsafe-inline'; " +
    "connect-src 'self'; " +
    "frame-ancestors 'none'; " +
    "base-uri 'self'"
  );
  next();
});

// ===== CORS — restrict to same origin (admin/site served from this server) =====
app.use(cors({
  origin: (origin, cb) => {
    // Allow same-origin (no Origin header) and explicit allowlist
    const allowed = (process.env.ALLOWED_ORIGINS || '').split(',').filter(Boolean);
    if (!origin || allowed.includes(origin)) return cb(null, true);
    cb(null, false);
  },
  credentials: false,
}));

app.use(express.json({ limit: '1mb' })); // tightened from 50mb
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// ===== CLEAN URL ROUTES (no .html extensions) =====
// Redirect old URLs to clean paths
app.get('/index.html', (req, res) => res.redirect(301, '/home'));
app.get('/admin.html', (req, res) => res.redirect(301, '/admin'));
app.get('/', (req, res) => res.redirect(301, '/home'));

// Serve pages at clean URLs
app.get('/home',  (req, res) => res.sendFile('index.html', { root: path.join(__dirname, 'public') }));
app.get('/admin', (req, res) => res.sendFile('admin.html', { root: path.join(__dirname, 'public') }));

// Static assets (js, css, images, uploads)
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(UPLOADS_DIR));

// ===== MULTER (hardened) =====
function sanitizeFilename(name) {
  // Strip directory components, keep only basename
  const base = path.basename(name);
  // Replace anything that isn't alphanumeric, dot, dash, underscore
  return base.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 120);
}
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });
    cb(null, UPLOADS_DIR);
  },
  filename: (req, file, cb) => {
    const safe = sanitizeFilename(file.originalname || 'upload');
    cb(null, Date.now() + '-' + crypto.randomBytes(4).toString('hex') + '-' + safe);
  }
});
function fileFilter(req, file, cb) {
  const ext = path.extname(file.originalname || '').toLowerCase();
  if (file.fieldname === 'modImage') {
    if (!ALLOWED_IMAGE_EXT.has(ext)) {
      return cb(new Error('Image type not allowed. Permitted: ' + [...ALLOWED_IMAGE_EXT].join(', ')));
    }
  } else if (file.fieldname === 'modFile') {
    if (!ALLOWED_UPLOAD_EXT.has(ext)) {
      return cb(new Error('Mod file type not allowed. Permitted: ' + [...ALLOWED_UPLOAD_EXT].join(', ')));
    }
  } else {
    return cb(new Error('Unexpected field: ' + file.fieldname));
  }
  cb(null, true);
}
const upload = multer({
  storage,
  limits: { fileSize: MAX_UPLOAD_BYTES, files: 2 },
  fileFilter,
});

const fieldsUpload = upload.fields([
  { name: 'modFile', maxCount: 1 },
  { name: 'modImage', maxCount: 1 }
]);

// Multer error handler wrapper
function safeUpload(req, res, next) {
  fieldsUpload(req, res, (err) => {
    if (err) return res.status(400).json({ success: false, message: err.message });
    next();
  });
}

// ===== GENERIC API RATE LIMIT (mutations) =====
const mutationLimiter = rateLimit({ windowMs: 60 * 1000, max: 60, key: 'mut' }); // 60/min/IP

// ===== ROUTES =====

// Health check — useful for monitoring, uptime checks, and frontend connectivity
app.get('/api/health', (req, res) => {
  res.json({ ok: true, time: new Date().toISOString(), uptime: process.uptime() });
});

// Login (rate-limited)
app.post('/api/login', (req, res) => {
  const ip = req.ip || req.connection.remoteAddress || 'unknown';
  if (!checkLoginRate(ip)) {
    return res.status(429).json({ success: false, message: 'Too many attempts. Try again later.' });
  }
  const { username, password } = req.body || {};
  if (typeof username !== 'string' || typeof password !== 'string') {
    recordLoginFail(ip);
    return res.status(400).json({ success: false, message: 'Invalid input' });
  }
  const db = readDB();
  const admin = db.admin || {};
  if (username !== admin.username || !verifyPassword(password, admin.passwordHash)) {
    recordLoginFail(ip);
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
  clearLoginAttempts(ip);
  const token = createSession(username);
  const csrf  = crypto.randomBytes(32).toString('hex');
  // Persist csrf alongside session for verification on rotation
  const sess = sessions.get(token);
  if (sess) sess.csrf = csrf;
  // HttpOnly session cookie — JS cannot read it (XSS-resistant)
  setCookie(res, 'session', token, { httpOnly: true, secure: IS_PROD, sameSite: 'Strict', maxAge: SESSION_TTL_MS / 1000 });
  // Non-HttpOnly csrf cookie — JS reads it and echoes in X-CSRF-Token header
  setCookie(res, 'csrf',    csrf,  { httpOnly: false, secure: IS_PROD, sameSite: 'Strict', maxAge: SESSION_TTL_MS / 1000 });
  audit('login_success', { ip, session: { username } });
  // Also return token for non-cookie API clients (curl, scripts)
  res.json({ success: true, token, csrf });
});

// Logout
app.post('/api/logout', requireAuth, (req, res) => {
  destroySession(req.token);
  clearCookie(res, 'session');
  clearCookie(res, 'csrf');
  res.json({ success: true });
});

// Session check
app.get('/api/me', requireAuth, (req, res) => {
  res.json({ success: true, username: req.session.username });
});

// Change password (requires current password)
app.post('/api/change-password', mutationLimiter, requireAuth, requireCsrf, (req, res) => {
  const { currentPassword, newPassword } = req.body || {};
  if (typeof currentPassword !== 'string' || typeof newPassword !== 'string') {
    return res.status(400).json({ success: false, message: 'Invalid input' });
  }
  if (newPassword.length < 8) {
    return res.status(400).json({ success: false, message: 'New password must be at least 8 characters' });
  }
  const db = readDB();
  if (!verifyPassword(currentPassword, db.admin.passwordHash)) {
    return res.status(401).json({ success: false, message: 'Current password is incorrect' });
  }
  db.admin.passwordHash = hashPassword(newPassword);
  writeDB(db);
  // Invalidate all other sessions for this user
  for (const [t, s] of sessions.entries()) {
    if (s.username === db.admin.username && t !== req.token) sessions.delete(t);
  }
  audit('password_change', req, {});
  res.json({ success: true });
});

// ===== MODS — read public, mutate protected =====
app.get('/api/mods', (req, res) => {
  const db = readDB();
  res.json(db.mods);
});

app.post('/api/mods', mutationLimiter, requireAuth, requireCsrf, safeUpload, (req, res) => {
  const db = readDB();
  let modData;
  try {
    modData = req.body.modData ? JSON.parse(req.body.modData) : (req.body || {});
  } catch (e) {
    return res.status(400).json({ success: false, message: 'Invalid modData JSON' });
  }
  if (!modData || typeof modData.name !== 'string' || !modData.name.trim()) {
    return res.status(400).json({ success: false, message: 'Mod name required' });
  }
  modData.id = db.mods.length ? Math.max(...db.mods.map(m => m.id)) + 1 : 1;
  
  // Handle modFile upload
  const fileUploaded = req.files && req.files['modFile'] && req.files['modFile'][0];
  if (fileUploaded) {
    modData.fileUrl = '/uploads/' + fileUploaded.filename;
    modData.fileName = Buffer.from(fileUploaded.originalname, 'latin1').toString('utf8');
    modData.fileSize = (fileUploaded.size / (1024 * 1024)).toFixed(2) + ' MB';
    modData.fileData = null;
  }

  // Handle modImage upload
  const imgUploaded = req.files && req.files['modImage'] && req.files['modImage'][0];
  if (imgUploaded) {
    modData.img = '/uploads/' + imgUploaded.filename;
  }
  
  db.mods.push(modData);
  writeDB(db);
  audit('mod_create', req, { id: modData.id, name: modData.name });
  res.json({ success: true, mod: modData });
});

app.put('/api/mods/:id', mutationLimiter, requireAuth, requireCsrf, safeUpload, (req, res) => {
  const db = readDB();
  const id = parseInt(req.params.id, 10);
  if (!Number.isFinite(id)) return res.status(400).json({ success: false, message: 'Bad id' });
  const index = db.mods.findIndex(m => m.id === id);
  if (index === -1) return res.status(404).json({ success: false, message: 'Mod not found' });

  let modData;
  try {
    modData = req.body.modData ? JSON.parse(req.body.modData) : (req.body || {});
  } catch (e) {
    return res.status(400).json({ success: false, message: 'Invalid modData JSON' });
  }
  modData.id = id;

  // Handle modFile upload
  const fileUploaded = req.files && req.files['modFile'] && req.files['modFile'][0];
  if (fileUploaded) {
    modData.fileUrl = '/uploads/' + fileUploaded.filename;
    modData.fileName = Buffer.from(fileUploaded.originalname, 'latin1').toString('utf8');
    modData.fileSize = (fileUploaded.size / (1024 * 1024)).toFixed(2) + ' MB';
    modData.fileData = null;
  } else if (!modData.fileUrl && !modData.fileData) {
    modData.fileUrl = db.mods[index].fileUrl;
    modData.fileName = db.mods[index].fileName;
    modData.fileSize = db.mods[index].fileSize;
    modData.fileData = db.mods[index].fileData;
  }

  // Handle modImage upload
  const imgUploaded = req.files && req.files['modImage'] && req.files['modImage'][0];
  if (imgUploaded) {
    modData.img = '/uploads/' + imgUploaded.filename;
  } else if (modData.img === undefined) {
    modData.img = db.mods[index].img;
  }

  db.mods[index] = { ...db.mods[index], ...modData };
  writeDB(db);
  audit('mod_update', req, { id });
  res.json({ success: true, mod: db.mods[index] });
});

app.delete('/api/mods/:id', mutationLimiter, requireAuth, requireCsrf, (req, res) => {
  const db = readDB();
  const id = parseInt(req.params.id, 10);
  if (!Number.isFinite(id)) return res.status(400).json({ success: false, message: 'Bad id' });
  const before = db.mods.length;
  db.mods = db.mods.filter(m => m.id !== id);
  writeDB(db);
  audit('mod_delete', req, { id });
  res.json({ success: true, removed: before - db.mods.length });
});

// ===== SETTINGS — read public, write protected =====
app.get('/api/settings', (req, res) => {
  const db = readDB();
  res.json(db.settings || {});
});

app.post('/api/settings', mutationLimiter, requireAuth, requireCsrf, (req, res) => {
  const db = readDB();
  const incoming = req.body || {};
  if (typeof incoming !== 'object' || Array.isArray(incoming)) {
    return res.status(400).json({ success: false, message: 'Invalid payload' });
  }
  if (!db.settings) db.settings = {};
  db.settings = { ...db.settings, ...incoming };
  writeDB(db);
  audit('settings_update', req, { keys: Object.keys(incoming) });
  res.json({ success: true, settings: db.settings });
});

// ===== SECURE FILE DOWNLOAD (admin-only, forces Content-Disposition: attachment) =====
app.get('/api/mods/:id/download-file', requireAuth, (req, res) => {
  const db = readDB();
  const id = parseInt(req.params.id, 10);
  if (!Number.isFinite(id)) return res.status(400).json({ success: false, message: 'Bad id' });
  const mod = db.mods.find(m => m.id === id);
  if (!mod) return res.status(404).json({ success: false, message: 'Mod not found' });
  if (!mod.fileUrl || !mod.fileUrl.startsWith('/uploads/')) {
    return res.status(404).json({ success: false, message: 'No file attached to this mod' });
  }
  // Prevent path traversal: only serve files inside UPLOADS_DIR
  const filename = path.basename(mod.fileUrl);
  const filePath = path.join(UPLOADS_DIR, filename);
  if (!filePath.startsWith(UPLOADS_DIR)) {
    return res.status(403).json({ success: false, message: 'Forbidden' });
  }
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ success: false, message: 'File not found on disk' });
  }
  const safeFilename = mod.fileName ? path.basename(mod.fileName) : filename;
  // RFC 5987: ASCII fallback + UTF-8 encoded filename* for full Unicode support
  const asciiName = safeFilename.replace(/[^\x20-\x7E]/g, '_'); // ASCII fallback
  const encodedName = encodeURIComponent(safeFilename);          // UTF-8 percent-encoded
  res.setHeader('Content-Disposition', `attachment; filename="${asciiName}"; filename*=UTF-8''${encodedName}`);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  audit('file_download', req, { id, filename: safeFilename });
  res.sendFile(filePath);
});

// 404 fallback for /api
app.use('/api', (req, res) => res.status(404).json({ success: false, message: 'Not found' }));

// Start
app.listen(PORT, () => {
  console.log(`HexoraMods backend running on http://localhost:${PORT}`);
});
