// ===== DEFAULT DATA =====
const DEFAULT_MODS = [
  {id:1,name:"Create: Chronicles",tag:"technology",tagLabel:"TECHNOLOGY",emoji:"⚙️",img:"mod_create.png",desc:"Expand the limits of creativity with advanced machinery and automation.",downloads:"1.2M",rating:"4.9",author:"simibubi",version:"1.20.1",featured:true},
  {id:2,name:"Ars Nouveau",tag:"magic",tagLabel:"MAGIC",emoji:"🔮",img:"mod_ars.png",desc:"A magical experience with spells, rituals and mysterious altars.",downloads:"987K",rating:"4.8",author:"baileyholl",version:"1.20.1",featured:true},
  {id:3,name:"Cataclysm",tag:"adventure",tagLabel:"ADVENTURE",emoji:"⚔️",img:"mod_cataclysm.png",desc:"Face terrifying bosses and discover new dangers in your world.",downloads:"2.1M",rating:"4.9",author:"LioMajor",version:"1.20.1",featured:true},
  {id:4,name:"Structory",tag:"worldgen",tagLabel:"WORLD GEN",emoji:"🏰",img:"mod_structory.png",desc:"Generate stunning structures and bring your world to life.",downloads:"654K",rating:"4.7",author:"Starmute",version:"1.20.1",featured:true},
  {id:5,name:"Macaw's Furniture",tag:"decoration",tagLabel:"DECORATION",emoji:"🪑",img:"mod_furniture.png",desc:"Over 1000+ furniture items to decorate your dream builds.",downloads:"1.5M",rating:"4.8",author:"sketch_macaw",version:"1.20.1",featured:true},
  {id:6,name:"Applied Energistics 2",tag:"technology",tagLabel:"TECHNOLOGY",emoji:"💾",img:"",desc:"A mod about Matter, Energy and using them to conquer the world.",downloads:"3.2M",rating:"4.9",author:"AlgorithmX2",version:"1.20.1",featured:false},
  {id:7,name:"Botania",tag:"magic",tagLabel:"MAGIC",emoji:"🌺",img:"",desc:"A tech mod themed around natural magic with flowers and mana.",downloads:"2.8M",rating:"4.8",author:"Vazkii",version:"1.20.1",featured:false},
  {id:8,name:"Alex's Mobs",tag:"adventure",tagLabel:"ADVENTURE",emoji:"🦁",img:"",desc:"Adds 80+ new mobs with loot, animations and unique behaviors.",downloads:"1.9M",rating:"4.7",author:"sb_alex",version:"1.20.1",featured:false},
  {id:9,name:"Terralith",tag:"worldgen",tagLabel:"WORLD GEN",emoji:"🌋",img:"",desc:"Revamps vanilla world generation with over 95 new biomes.",downloads:"4.1M",rating:"4.9",author:"Starmute",version:"1.20.1",featured:false},
  {id:10,name:"Farmer's Delight",tag:"food",tagLabel:"FOOD",emoji:"🍖",img:"",desc:"A cozy expansion to farming and cooking in Minecraft.",downloads:"2.3M",rating:"4.9",author:"vectorwing",version:"1.20.1",featured:false},
  {id:11,name:"Quark",tag:"utility",tagLabel:"UTILITY",emoji:"🔧",img:"",desc:"A mod with small vanity additions and useful tweaks to the game.",downloads:"5.6M",rating:"4.8",author:"Vazkii",version:"1.20.1",featured:false},
  {id:12,name:"Iron Chests",tag:"storage",tagLabel:"STORAGE",emoji:"📦",img:"",desc:"Upgrade your storage with a variety of powerful metal chests.",downloads:"1.1M",rating:"4.6",author:"progwml6",version:"1.20.1",featured:false},
];

const CATEGORIES = [
  {id:"adventure",label:"Adventure",emoji:"⚔️",count:128},
  {id:"technology",label:"Technology",emoji:"⚙️",count:256},
  {id:"magic",label:"Magic",emoji:"🔮",count:187},
  {id:"worldgen",label:"World Gen",emoji:"🌍",count:152},
  {id:"utility",label:"Utility",emoji:"🔧",count:214},
  {id:"storage",label:"Storage",emoji:"📦",count:97},
  {id:"armor",label:"Armor & Weapons",emoji:"🛡️",count:183},
  {id:"food",label:"Food",emoji:"🍖",count:84},
  {id:"decoration",label:"Decoration",emoji:"🪑",count:203},
  {id:"dimension",label:"Dimensions",emoji:"🌀",count:61},
];

const DEVS = [
  {name:"simibubi",role:"Lead Developer",emoji:"⚙️",mods:3,desc:"Creator of the Create mod."},
  {name:"Vazkii",role:"Senior Developer",emoji:"🌺",mods:8,desc:"Creator of Botania and Quark."},
  {name:"LioMajor",role:"Boss Designer",emoji:"⚔️",mods:2,desc:"Creator of Cataclysm."},
  {name:"Starmute",role:"World Builder",emoji:"🏰",mods:4,desc:"Creator of Terralith and Structory."},
  {name:"vectorwing",role:"Content Creator",emoji:"🍖",mods:2,desc:"Creator of Farmer's Delight."},
  {name:"sb_alex",role:"Mob Designer",emoji:"🦁",mods:1,desc:"Creator of Alex's Mobs."},
];

// ===== STATE =====
let mods = [];
let editingId = null;
let deletingId = null;
let currentSection = 'dashboard';
let sidebarOpen = true;
let siteSettings = {};
let currentImgFileData = null;

// ===== CONTENT LIST SCHEMAS (which fields each list item has) =====
const CONTENT_SCHEMAS = {
  stats: {
    label: 'Stats Bar',
    fields: [
      { key:'icon',   label:'Icon',   placeholder:'⬇️',  width:80 },
      { key:'num',    label:'Number', placeholder:'10',  type:'number', width:100 },
      { key:'suffix', label:'Suffix', placeholder:'M+',  width:90 },
      { key:'label',  label:'Label',  placeholder:'TOTAL DOWNLOADS' },
    ],
    defaults: { icon:'⭐', num:0, suffix:'+', label:'NEW STAT' },
  },
  communityStats: {
    label: 'Community Stat',
    fields: [
      { key:'num',   label:'Number', placeholder:'500K+', width:120 },
      { key:'label', label:'Label',  placeholder:'Community Members' },
    ],
    defaults: { num:'0', label:'New Stat' },
  },
  categories: {
    label: 'Category',
    fields: [
      { key:'id',    label:'ID (slug)', placeholder:'adventure', width:140 },
      { key:'emoji', label:'Emoji',     placeholder:'⚔️',        width:80 },
      { key:'label', label:'Name',      placeholder:'Adventure' },
      { key:'count', label:'Mod Count', placeholder:'128', type:'number', width:100 },
    ],
    defaults: { id:'new-cat', emoji:'🎮', label:'New Category', count:0 },
  },
  devs: {
    label: 'Developer',
    fields: [
      { key:'name',  label:'Name',  placeholder:'simibubi', width:160 },
      { key:'role',  label:'Role',  placeholder:'Lead Developer' },
      { key:'emoji', label:'Emoji', placeholder:'⚙️', width:80 },
      { key:'bg',    label:'BG Color', placeholder:'#1d3a2e', width:120 },
      { key:'mods',  label:'Mods',  placeholder:'3', type:'number', width:80 },
      { key:'desc',  label:'Description', textarea:true, full:true },
    ],
    defaults: { name:'New Dev', role:'Developer', emoji:'👨‍💻', bg:'#1d3a2e', mods:0, desc:'' },
  },
  faqs: {
    label: 'FAQ',
    fields: [
      { key:'q', label:'Question', full:true },
      { key:'a', label:'Answer',   full:true, textarea:true },
    ],
    defaults: { q:'New question?', a:'New answer.' },
  },
  team: {
    label: 'Team Member',
    fields: [
      { key:'name',  label:'Name',  placeholder:'Alex Turner' },
      { key:'role',  label:'Role',  placeholder:'CEO & Founder' },
      { key:'emoji', label:'Emoji', placeholder:'👑', width:80 },
    ],
    defaults: { name:'New Member', role:'Role', emoji:'⭐' },
  },
  forumPosts: {
    label: 'Forum Post',
    fields: [
      { key:'title',   label:'Title',   full:true },
      { key:'author',  label:'Author',  placeholder:'CrafterPro' },
      { key:'replies', label:'Replies', placeholder:'142', type:'number', width:100 },
      { key:'time',    label:'Time',    placeholder:'2 hours ago' },
    ],
    defaults: { title:'New post', author:'user', replies:0, time:'just now' },
  },
};

// In-memory content state for the editor (mirrors what gets saved)
let CONTENT_STATE = {
  stats: [], communityStats: [], categories: [],
  devs: [], faqs: [], team: [], forumPosts: [],
};

// ===== HOMEPAGE BUTTON REGISTRY (must mirror app.js) =====
const HOMEPAGE_BUTTONS = [
  { id:'hero-browse',         defaultLabel:'☰ BROWSE MODS →',       location:'Hero section' },
  { id:'hero-team',           defaultLabel:'👥 MEET THE TEAM',       location:'Hero section' },
  { id:'nav-discord',         defaultLabel:'JOIN DISCORD',           location:'Top navbar' },
  { id:'community-discord',   defaultLabel:'Join Discord',           location:'Community page banner' },
  { id:'view-all-categories', defaultLabel:'VIEW ALL CATEGORIES →',  location:'Categories sidebar' },
  { id:'view-all-mods',       defaultLabel:'VIEW ALL MODS →',        location:'Featured mods header' },
  { id:'newsletter-subscribe',defaultLabel:'Subscribe',              location:'Newsletter section' },
  { id:'support-send',        defaultLabel:'Send Message',           location:'Support contact form' },
  { id:'footer-discord',      defaultLabel:'Discord',                location:'Footer socials' },
  { id:'footer-twitter',      defaultLabel:'Twitter',                location:'Footer socials' },
  { id:'footer-youtube',      defaultLabel:'YouTube',                location:'Footer socials' },
  { id:'footer-github',       defaultLabel:'GitHub',                 location:'Footer socials' },
];

// ===== TAG LABELS =====
const TAG_LABELS = {
  technology:"TECHNOLOGY",magic:"MAGIC",adventure:"ADVENTURE",
  worldgen:"WORLD GEN",decoration:"DECORATION",utility:"UTILITY",
  storage:"STORAGE",food:"FOOD"
};

// ===== AUTH (httpOnly cookie + CSRF) =====
// Session token is in an httpOnly cookie — JS cannot read it (XSS-resistant).
// CSRF token is in a JS-readable cookie; we echo it in the X-CSRF-Token header.
function readCookie(name) {
  const parts = ('; ' + document.cookie).split('; ' + name + '=');
  if (parts.length === 2) return decodeURIComponent(parts.pop().split(';').shift());
  return null;
}
function getCsrf() { return readCookie('csrf'); }
function hasSessionCookie() {
  // session is httpOnly — we can't read it. We treat the presence of 'csrf' as a proxy.
  return !!getCsrf();
}
function clearAuthLocally() {
  // Best-effort — server clears cookies via Set-Cookie on /api/logout.
  document.cookie = 'csrf=; Max-Age=0; Path=/; SameSite=Strict';
}

// Authenticated fetch — sends cookies + CSRF header, surfaces clear errors
async function authFetch(url, opts = {}) {
  const headers = new Headers(opts.headers || {});
  const method = (opts.method || 'GET').toUpperCase();
  if (method !== 'GET' && method !== 'HEAD') {
    const csrf = getCsrf();
    if (csrf) headers.set('X-CSRF-Token', csrf);
  }
  let res;
  try {
    res = await fetch(url, { ...opts, headers, credentials: 'same-origin' });
  } catch (e) {
    setBackendStatus(false);
    const err = new Error('Network error — backend unreachable. Is the server running?');
    err.code = 'NETWORK';
    throw err;
  }
  setBackendStatus(true);
  if (res.status === 401) {
    clearAuthLocally();
    showToast('⛔ Session expired or invalid. Please log in again.', 'warn');
    setTimeout(showLoginScreen, 1500);
    const err = new Error('Unauthorized'); err.status = 401; throw err;
  }
  if (res.status === 403) {
    const msg = await readServerError(res);
    showToast(`⛔ ${msg}`, 'warn');
    const err = new Error(msg); err.status = 403; throw err;
  }
  return res;
}

// Pretty-print server error (uses JSON message if available)
async function readServerError(res) {
  try {
    const ct = res.headers.get('content-type') || '';
    if (ct.includes('application/json')) {
      const d = await res.json();
      return d.message || JSON.stringify(d);
    }
    const t = await res.text();
    return t.slice(0, 200);
  } catch (e) {
    return 'HTTP ' + res.status;
  }
}

// Backend connection status indicator (top of admin panel)
function setBackendStatus(connected) {
  const el = document.getElementById('backend-status');
  if (!el) return;
  if (connected) {
    el.textContent = '🟢 Backend connected';
    el.style.background = 'rgba(74,222,128,.12)';
    el.style.color = '#4ade80';
  } else {
    el.textContent = '🔴 Backend offline';
    el.style.background = 'rgba(248,113,113,.12)';
    el.style.color = '#f87171';
  }
}

// Health ping — call this on app load + every 30s
async function pingBackend() {
  try {
    const res = await fetch('/api/health', { cache: 'no-store' });
    setBackendStatus(res.ok);
  } catch (e) {
    setBackendStatus(false);
  }
}

function showLoginScreen() {
  document.getElementById('admin-app').style.display = 'none';
  const ls = document.getElementById('login-screen');
  ls.style.display = 'flex';
}

async function doLogin() {
  const u = document.getElementById('login-user').value;
  const p = document.getElementById('login-pass').value;
  const errEl = document.getElementById('login-error');
  try {
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ username: u, password: p })
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.success) {
      // Cookies (session httpOnly + csrf) are set by server via Set-Cookie
      errEl.style.display = 'none';
      document.getElementById('login-screen').style.display = 'none';
      document.getElementById('admin-app').style.display = 'block';
      requestAnimationFrame(() => { initAdmin(); });
    } else {
      errEl.textContent = res.status === 429
        ? '⏱️ Too many attempts. Try again in 15 minutes.'
        : '❌ ' + (data.message || 'Invalid credentials');
      errEl.style.display = 'block';
    }
  } catch (err) {
    errEl.textContent = '❌ Network error — is the server running?';
    errEl.style.display = 'block';
  }
}

async function doLogout() {
  try { await authFetch('/api/logout', { method: 'POST' }); } catch (e) {}
  clearAuthLocally();
  showLoginScreen();
  document.getElementById('login-user').value = '';
  document.getElementById('login-pass').value = '';
  document.getElementById('login-error').style.display = 'none';
}

// On load — if csrf cookie present, try to resume session via /api/me
document.addEventListener('DOMContentLoaded', async () => {
  if (!hasSessionCookie()) return;
  try {
    const res = await fetch('/api/me', { credentials: 'same-origin' });
    if (res.ok) {
      document.getElementById('login-screen').style.display = 'none';
      document.getElementById('admin-app').style.display = 'block';
      initAdmin();
    } else {
      clearAuthLocally();
    }
  } catch (e) { clearAuthLocally(); }
});

// ===== INIT =====
async function loadMods() {
  try {
    const res = await fetch('/api/mods');
    mods = await res.json();
  } catch (err) {
    console.error('Failed to load mods', err);
    mods = [];
  }
}

async function loadSiteSettings() {
  try {
    const res = await fetch('/api/settings'); // public read
    if (res.ok) siteSettings = await res.json();
  } catch (err) {
    siteSettings = {};
  }
  if (!siteSettings.buttons) siteSettings.buttons = {};
}

async function initAdmin() {
  await pingBackend();
  await loadMods();
  await loadSiteSettings();
  renderDashboard();
  renderModsTable(mods);
  renderCategoriesAdmin();
  renderDevsAdmin();
  renderButtonsAdmin();
  renderContentEditor();
  // Keep pinging so user sees if backend dies mid-session
  if (!window.__backendPingTimer) {
    window.__backendPingTimer = setInterval(pingBackend, 30000);
  }
}

// ===== BUTTONS ADMIN =====
function renderButtonsAdmin() {
  const overrides = siteSettings.buttons || {};
  const tbody = document.getElementById('buttons-tbody');
  if (!tbody) return;
  tbody.innerHTML = HOMEPAGE_BUTTONS.map(b => {
    const cfg = overrides[b.id] || {};
    const label = cfg.label !== undefined ? cfg.label : b.defaultLabel;
    const url   = cfg.url   !== undefined ? cfg.url   : '';
    const visible = cfg.visible !== false;
    return `
      <tr>
        <td style="font-family:monospace;font-size:12px;color:var(--a-text2)">
          <strong style="color:var(--a-text);display:block">${b.id}</strong>
          <span style="font-family:'Inter',sans-serif">${b.location}</span>
        </td>
        <td><input class="a-input" id="btn-label-${b.id}" value="${escapeAttr(label)}" placeholder="${escapeAttr(b.defaultLabel)}"/></td>
        <td><input class="a-input" id="btn-url-${b.id}" value="${escapeAttr(url)}" placeholder="(default action)"/></td>
        <td style="text-align:center"><input type="checkbox" id="btn-visible-${b.id}" ${visible ? 'checked' : ''} style="width:18px;height:18px;cursor:pointer"/></td>
      </tr>`;
  }).join('');
}

function escapeAttr(s) {
  return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
}

async function saveAllButtons() {
  const buttons = {};
  HOMEPAGE_BUTTONS.forEach(b => {
    const label   = document.getElementById('btn-label-' + b.id).value;
    const url     = document.getElementById('btn-url-' + b.id).value.trim();
    const visible = document.getElementById('btn-visible-' + b.id).checked;
    buttons[b.id] = { label, url, visible };
  });
  try {
    const res = await authFetch('/api/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ buttons })
    });
    if (res.ok) {
      siteSettings.buttons = buttons;
      showToast('✅ Buttons saved! Refresh the homepage to see changes.');
    } else {
      const msg = await readServerError(res);
      showToast(`❌ Save failed (HTTP ${res.status}): ${msg}`, 'warn');
    }
  } catch (err) {
    if (err.status !== 401) showToast(`❌ ${err.message}`, 'warn');
  }
}

// ===== SECTIONS =====
async function showSection(name) {
  currentSection = name;
  document.querySelectorAll('.a-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.a-nav-item').forEach(l => l.classList.remove('active'));
  document.getElementById('section-' + name).classList.add('active');
  document.getElementById('nav-' + name).classList.add('active');
  document.getElementById('a-breadcrumb').textContent = name.charAt(0).toUpperCase() + name.slice(1);
  await loadMods();
  if (name === 'dashboard') renderDashboard();
  if (name === 'mods') renderModsTable(mods);
  if (name === 'categories') renderCategoriesAdmin();
  if (name === 'developers') renderDevsAdmin();
  if (name === 'buttons') { await loadSiteSettings(); renderButtonsAdmin(); }
  if (name === 'content') { await loadSiteSettings(); renderContentEditor(); }
}

// ===== CONTENT EDITOR =====
const CONTENT_DEFAULTS = {
  hero: { eyebrow:"DEVELOPER MADE. COMMUNITY LOVED.", title1:"BETTER MODS.", title2:"BETTER MINECRAFT.", desc:"All of our mods are crafted by experienced developers who are passionate about creating high-quality, immersive and unique content for Minecraft." },
  stats: [
    { icon:"⬇️", num:10,  suffix:"M+", label:"TOTAL DOWNLOADS" },
    { icon:"👥", num:500, suffix:"K+", label:"COMMUNITY MEMBERS" },
    { icon:"</>", num:2,  suffix:"K+", label:"DEVELOPER MODS" },
    { icon:"🌍", num:150, suffix:"+",  label:"COUNTRIES" },
  ],
  communityStats: [
    { num:"500K+", label:"Community Members" }, { num:"2K+", label:"Developers" },
    { num:"150+", label:"Countries" }, { num:"10M+", label:"Downloads" },
  ],
  categories: [
    {id:"adventure",label:"Adventure",emoji:"⚔️",count:128},
    {id:"technology",label:"Technology",emoji:"⚙️",count:256},
    {id:"magic",label:"Magic",emoji:"🔮",count:187},
    {id:"worldgen",label:"World Gen",emoji:"🌍",count:152},
    {id:"utility",label:"Utility",emoji:"🔧",count:214},
    {id:"storage",label:"Storage",emoji:"📦",count:97},
    {id:"armor",label:"Armor & Weapons",emoji:"🛡️",count:183},
    {id:"food",label:"Food",emoji:"🍖",count:84},
    {id:"decoration",label:"Decoration",emoji:"🪑",count:203},
    {id:"dimension",label:"Dimensions",emoji:"🌀",count:61},
  ],
  devs: [
    {name:"simibubi",role:"Lead Developer",emoji:"⚙️",bg:"#1d3a2e",mods:3,desc:"Creator of the Create mod. Expert in machine systems and automation mechanics."},
    {name:"Vazkii",role:"Senior Developer",emoji:"🌺",bg:"#2d1a3a",mods:8,desc:"Creator of Botania and Quark. Focuses on natural magic and utility mods."},
    {name:"LioMajor",role:"Boss Designer",emoji:"⚔️",bg:"#3a1a1a",mods:2,desc:"Creator of Cataclysm. Specializes in designing epic boss encounters."},
    {name:"Starmute",role:"World Builder",emoji:"🏰",bg:"#1a2a3a",mods:4,desc:"Creator of Terralith and Structory. Expert in world generation systems."},
    {name:"vectorwing",role:"Content Creator",emoji:"🍖",bg:"#2a2a1a",mods:2,desc:"Creator of Farmer's Delight. Focuses on enriching in-game content."},
    {name:"sb_alex",role:"Mob Designer",emoji:"🦁",bg:"#1a3a2a",mods:1,desc:"Creator of Alex's Mobs. Expert in creature design and animation."},
  ],
  faqs: [
    {q:"How do I install a mod?",a:"First install Minecraft Forge or Fabric, then copy the mod .jar file into your .minecraft/mods folder and launch the game."},
    {q:"Which Minecraft versions are supported?",a:"Most of our mods support 1.18.2, 1.19.4 and 1.20.1. Check each mod page for specific version compatibility."},
    {q:"How do I fix mod conflicts?",a:"Check your crash log file and identify conflicting mods. Disable them one by one to find the culprit, then check mod pages for known incompatibilities."},
    {q:"How can I upload my own mod?",a:"Create a developer account, ensure your mod passes our quality review, and submit it through the upload page in your developer dashboard."},
    {q:"Are all mods free?",a:"Yes! All mods on our platform are completely free to download. Some developers accept donations via their own pages."},
  ],
  team: [
    {name:"Alex Turner",role:"CEO & Founder",emoji:"👑"},
    {name:"Sarah Chen",role:"Head of Design",emoji:"🎨"},
    {name:"Mike Johnson",role:"Lead Engineer",emoji:"💻"},
    {name:"Emma Davis",role:"Community Manager",emoji:"🌟"},
  ],
  forumPosts: [
    {title:"Complete automation factory setup guide with Create mod",author:"CrafterPro",replies:142,time:"2 hours ago"},
    {title:"Best magic modpacks for 1.20.1 - Megathread",author:"MagicWizard99",replies:89,time:"5 hours ago"},
    {title:"Terralith + Structory compatibility tips and tricks",author:"WorldBuilder",replies:67,time:"1 day ago"},
    {title:"Boss battle preparation guide - Cataclysm walkthrough",author:"BossHunter",replies:201,time:"2 days ago"},
  ],
  newsletter: { title:"Stay Updated on New Mods", desc:"We'll send the newest and most popular mods straight to your inbox every week." },
  about: { heading:"The Hub of Minecraft Modding", body:"Since 2019, HexoraMods has been delivering the highest quality Minecraft mods to millions of players worldwide. Our team of experienced developers and our strong community push the boundaries of what's possible in Minecraft." },
  footer: { brandDesc:"The most trusted Minecraft modding platform. With you since 2019.", copyright:"© 2024 HexoraMods. All rights reserved." },
};

function renderContentEditor() {
  const inc = (siteSettings.content) || {};
  // Hydrate state from settings or defaults
  ['stats','communityStats','categories','devs','faqs','team','forumPosts'].forEach(k => {
    CONTENT_STATE[k] = Array.isArray(inc[k]) ? JSON.parse(JSON.stringify(inc[k])) : JSON.parse(JSON.stringify(CONTENT_DEFAULTS[k]));
  });
  const hero       = { ...CONTENT_DEFAULTS.hero,       ...(inc.hero||{}) };
  const newsletter = { ...CONTENT_DEFAULTS.newsletter, ...(inc.newsletter||{}) };
  const about      = { ...CONTENT_DEFAULTS.about,      ...(inc.about||{}) };
  const footer     = { ...CONTENT_DEFAULTS.footer,     ...(inc.footer||{}) };

  // Single fields
  setVal('c-hero-eyebrow', hero.eyebrow);
  setVal('c-hero-title1', hero.title1);
  setVal('c-hero-title2', hero.title2);
  setVal('c-hero-desc', hero.desc);
  setVal('c-newsletter-title', newsletter.title);
  setVal('c-newsletter-desc', newsletter.desc);
  setVal('c-about-heading', about.heading);
  setVal('c-about-body', about.body);
  setVal('c-footer-brand', footer.brandDesc);
  setVal('c-footer-copyright', footer.copyright);

  // Lists
  Object.keys(CONTENT_SCHEMAS).forEach(k => renderContentList(k));
}

function setVal(id, v) {
  const el = document.getElementById(id);
  if (el) el.value = v == null ? '' : v;
}

function renderContentList(key) {
  const schema = CONTENT_SCHEMAS[key];
  const items = CONTENT_STATE[key] || [];
  const container = document.getElementById('c-' + key + '-list');
  if (!container) return;
  container.innerHTML = items.map((item, idx) => contentRowHTML(key, schema, item, idx)).join('');
}

function contentRowHTML(key, schema, item, idx) {
  const fieldsHTML = schema.fields.map(f => {
    const val = escapeAttr(item[f.key] == null ? '' : item[f.key]);
    const style = f.width ? `style="max-width:${f.width}px"` : '';
    const full  = f.full ? 'style="grid-column:1/-1"' : '';
    if (f.textarea) {
      return `<div class="a-field" ${full}>
        <label>${f.label}</label>
        <textarea class="a-input" oninput="updateContentField('${key}',${idx},'${f.key}',this.value)">${val}</textarea>
      </div>`;
    }
    return `<div class="a-field" ${full}>
      <label>${f.label}</label>
      <input class="a-input" type="${f.type||'text'}" placeholder="${escapeAttr(f.placeholder||'')}" value="${val}" ${style} oninput="updateContentField('${key}',${idx},'${f.key}',this.value)"/>
    </div>`;
  }).join('');
  return `<div class="content-row">
    <div class="content-row-head">
      <span>${schema.label} #${idx + 1}</span>
      <button class="content-row-del" onclick="removeContentRow('${key}',${idx})">🗑️ Remove</button>
    </div>
    <div class="content-fields">${fieldsHTML}</div>
  </div>`;
}

function updateContentField(key, idx, field, value) {
  if (!CONTENT_STATE[key] || !CONTENT_STATE[key][idx]) return;
  const schema = CONTENT_SCHEMAS[key];
  const f = schema.fields.find(x => x.key === field);
  if (f && f.type === 'number') {
    const n = parseFloat(value);
    CONTENT_STATE[key][idx][field] = isNaN(n) ? 0 : n;
  } else {
    CONTENT_STATE[key][idx][field] = value;
  }
}

function addContentRow(key) {
  const schema = CONTENT_SCHEMAS[key];
  CONTENT_STATE[key].push(JSON.parse(JSON.stringify(schema.defaults)));
  renderContentList(key);
}

function removeContentRow(key, idx) {
  CONTENT_STATE[key].splice(idx, 1);
  renderContentList(key);
}

async function saveAllContent() {
  const content = {
    hero: {
      eyebrow: document.getElementById('c-hero-eyebrow').value,
      title1:  document.getElementById('c-hero-title1').value,
      title2:  document.getElementById('c-hero-title2').value,
      desc:    document.getElementById('c-hero-desc').value,
    },
    stats:          CONTENT_STATE.stats,
    communityStats: CONTENT_STATE.communityStats,
    categories:     CONTENT_STATE.categories,
    devs:           CONTENT_STATE.devs,
    faqs:           CONTENT_STATE.faqs,
    team:           CONTENT_STATE.team,
    forumPosts:     CONTENT_STATE.forumPosts,
    newsletter: {
      title: document.getElementById('c-newsletter-title').value,
      desc:  document.getElementById('c-newsletter-desc').value,
    },
    about: {
      heading: document.getElementById('c-about-heading').value,
      body:    document.getElementById('c-about-body').value,
    },
    footer: {
      brandDesc: document.getElementById('c-footer-brand').value,
      copyright: document.getElementById('c-footer-copyright').value,
    },
  };
  try {
    const res = await authFetch('/api/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content })
    });
    if (res.ok) {
      siteSettings.content = content;
      showToast('✅ Content saved! Refresh the homepage to see changes.');
    } else {
      const msg = await readServerError(res);
      showToast(`❌ Save failed (HTTP ${res.status}): ${msg}`, 'warn');
    }
  } catch (err) {
    if (err.status !== 401) showToast(`❌ ${err.message}`, 'warn');
  }
}

function toggleSidebar() {
  const sidebar = document.getElementById('a-sidebar');
  const main = document.querySelector('.a-main');
  sidebarOpen = !sidebarOpen;
  if (sidebarOpen) {
    sidebar.classList.remove('hidden');
    main.classList.remove('full-width');
  } else {
    sidebar.classList.add('hidden');
    main.classList.add('full-width');
  }
}

// ===== DASHBOARD =====
function renderDashboard() {
  document.getElementById('dash-total-mods').textContent = mods.length;
  document.getElementById('dash-featured').textContent = mods.filter(m => m.featured).length;
  document.getElementById('badge-mods').textContent = mods.length;
  document.getElementById('dash-recent-mods').innerHTML = mods.slice(-5).reverse().map(m => `
    <div class="recent-mod-item">
      <div class="recent-mod-emoji">${m.emoji}</div>
      <div class="recent-mod-info">
        <div class="recent-mod-name">${m.name}</div>
        <div class="recent-mod-meta"><span class="mod-tag tag-${m.tag}">${m.tagLabel}</span> · ${m.author} · ⬇️ ${m.downloads}</div>
      </div>
      <button class="a-btn-sm" onclick="editMod(${m.id})">Edit</button>
    </div>`).join('');
}

// ===== MODS TABLE =====
function renderModsTable(data) {
  document.getElementById('mods-tbody').innerHTML = data.map(m => `
    <tr>
      <td style="color:var(--a-text2);font-size:13px">#${m.id}</td>
      <td><span class="mod-temoji">${m.emoji}</span><span class="mod-tname">${m.name}</span></td>
      <td><span class="mod-tag tag-${m.tag}">${m.tagLabel}</span></td>
      <td style="color:var(--a-text2)">${m.author}</td>
      <td style="color:var(--a-text2)">${m.version}</td>
      <td>⬇️ ${m.downloads}</td>
      <td>⭐ ${m.rating}</td>
      <td>${m.featured ? '<span class="featured-badge">⭐ Featured</span>' : '<span style="color:var(--a-text2);font-size:13px">—</span>'}</td>
      <td>
        <div class="action-btns">
          <button class="a-btn-icon" title="Edit" onclick="editMod(${m.id})">✏️</button>
          <button class="a-btn-icon" title="Toggle Featured" onclick="toggleFeatured(${m.id})">⭐</button>
          ${(m.fileData || m.fileUrl) ? `<button class="a-btn-icon" title="Download File" onclick="downloadModFile(${m.id})" style="color:var(--a-green)">📥</button>` : '<button class="a-btn-icon" title="No file" style="opacity:.3;cursor:default">📥</button>'}
          <button class="a-btn-icon" title="Delete" onclick="openDeleteModal(${m.id})" style="color:var(--a-red)">🗑️</button>
        </div>
      </td>
    </tr>`).join('');
  document.getElementById('badge-mods').textContent = mods.length;
}

function searchAdminMods(val) {
  const q = val.toLowerCase();
  renderModsTable(mods.filter(m => m.name.toLowerCase().includes(q) || m.author.toLowerCase().includes(q)));
}

function filterAdminMods(val) {
  renderModsTable(val === 'all' ? mods : mods.filter(m => m.tag === val));
}

// ===== ADD / EDIT MOD =====
function openAddMod() {
  editingId = null;
  document.getElementById('modal-title').textContent = 'Add New Mod';
  clearModForm();
  document.getElementById('mod-modal').classList.add('open');
}

function editMod(id) {
  const m = mods.find(x => x.id === id);
  if (!m) return;
  editingId = id;
  document.getElementById('modal-title').textContent = 'Edit Mod: ' + m.name;
  document.getElementById('m-name').value = m.name;
  document.getElementById('m-tag').value = m.tag;
  document.getElementById('m-author').value = m.author;
  document.getElementById('m-version').value = m.version;
  document.getElementById('m-downloads').value = m.downloads;
  document.getElementById('m-rating').value = m.rating;
  document.getElementById('m-desc').value = m.desc;
  document.getElementById('m-emoji').value = m.emoji;
  document.getElementById('m-img').value = m.img || '';
  document.getElementById('m-featured').checked = m.featured;
  // Restore file info
  resetFileUploadUI();
  // Restore image info
  resetImgUploadUI();
  if (m.img) {
    if (m.img.startsWith('/uploads/') || m.img.startsWith('uploads/')) {
      currentImgFileData = { name: m.img.split('/').pop(), sizeStr: '', data: m.img };
      showImgPreview(currentImgFileData);
    }
  }
  if (m.fileData) {
    currentFileData = { name: m.fileName, sizeStr: m.fileSize, data: m.fileData };
    showFilePreview(currentFileData);
  } else if (m.fileUrl) {
    document.getElementById('m-file-url').value = m.fileUrl;
  }
  document.getElementById('mod-modal').classList.add('open');
}

function clearModForm() {
  ['m-name','m-author','m-version','m-downloads','m-rating','m-desc','m-emoji','m-img'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  document.getElementById('m-tag').value = 'technology';
  document.getElementById('m-featured').checked = false;
  resetFileUploadUI();
}

async function saveMod() {
  const name = document.getElementById('m-name').value.trim();
  const tag = document.getElementById('m-tag').value;
  const author = document.getElementById('m-author').value.trim();
  const desc = document.getElementById('m-desc').value.trim();
  if (!name || !author || !desc) { showToast('Please fill in all required fields! ⚠️', 'warn'); return; }

  const fileUrl = document.getElementById('m-file-url').value.trim();

  const data = {
    name, tag, tagLabel: TAG_LABELS[tag] || tag.toUpperCase(),
    author, version: document.getElementById('m-version').value.trim() || '1.20.1',
    downloads: document.getElementById('m-downloads').value.trim() || '0',
    rating: document.getElementById('m-rating').value || '4.0',
    desc, emoji: document.getElementById('m-emoji').value.trim() || '🎮',
    img: document.getElementById('m-img').value.trim(),
    featured: document.getElementById('m-featured').checked,
    fileUrl: fileUrl || null,
  };

  const formData = new FormData();
  formData.append('modData', JSON.stringify(data));

  // If there's a new file, append it as a blob instead of base64
  const fileInput = document.getElementById('m-file-input');
  if (fileInput && fileInput.files[0]) {
    formData.append('modFile', fileInput.files[0]);
  } else if (currentFileData && currentFileData.data) {
    data.fileData = currentFileData.data;
    data.fileName = currentFileData.name;
    data.fileSize = currentFileData.sizeStr;
    formData.set('modData', JSON.stringify(data));
  }

  // Handle image upload!
  const imgInput = document.getElementById('m-img-input');
  if (imgInput && imgInput.files[0]) {
    formData.append('modImage', imgInput.files[0]);
  } else if (currentImgFileData && currentImgFileData.data && currentImgFileData.data.startsWith('data:')) {
    const blob = dataURItoBlob(currentImgFileData.data);
    formData.append('modImage', blob, currentImgFileData.name);
  }

  try {
    const url = editingId ? `/api/mods/${editingId}` : '/api/mods';
    const method = editingId ? 'PUT' : 'POST';
    
    const res = await authFetch(url, {
      method: method,
      body: formData // Sends multipart/form-data
    });
    
    if (res.ok) {
      showToast(editingId ? '✅ Mod updated!' : '✅ New mod added!');
      await loadMods();
      closeModModal();
      renderModsTable(mods);
      renderDashboard();
    } else {
      const msg = await readServerError(res);
      showToast(`❌ Save failed (HTTP ${res.status}): ${msg}`, 'warn');
    }
  } catch (err) {
    if (err.status !== 401) {
      console.error('Save error', err);
      showToast(`❌ ${err.message}`, 'warn');
    }
  }
}

async function toggleFeatured(id) {
  const m = mods.find(x => x.id === id);
  if (!m) return;
  
  const formData = new FormData();
  m.featured = !m.featured;
  formData.append('modData', JSON.stringify({ featured: m.featured }));
  
  try {
    await authFetch(`/api/mods/${id}`, { method: 'PUT', body: formData });
    await loadMods();
    renderModsTable(mods);
    renderDashboard();
    showToast(m.featured ? `${m.name} marked as featured! ⭐` : `${m.name} removed from featured.`);
  } catch (err) {
    showToast('Failed to update mod', 'warn');
  }
}

// ===== FILE UPLOAD =====
let currentFileData = null; // { name, size, type, data (base64 or null), url }

function handleFileSelect(input) {
  if (input.files && input.files[0]) {
    processFile(input.files[0]);
  }
}

function handleDragOver(e) {
  e.preventDefault();
  document.getElementById('file-drop-zone').classList.add('drag-over');
}

function handleDragLeave(e) {
  document.getElementById('file-drop-zone').classList.remove('drag-over');
}

function handleFileDrop(e) {
  e.preventDefault();
  document.getElementById('file-drop-zone').classList.remove('drag-over');
  const file = e.dataTransfer.files[0];
  if (file) processFile(file);
}

function processFile(file) {
  const sizeInMB = file.size / (1024 * 1024);
  const warn = document.getElementById('file-warning');

  // Show warning for large files
  if (sizeInMB > 5) {
    warn.style.display = 'block';
  } else {
    warn.style.display = 'none';
  }

  if (sizeInMB > 50) {
    showToast('File too large (max 50MB). Please use a download URL instead.', 'warn');
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    currentFileData = {
      name: file.name,
      size: file.size,
      sizeStr: formatFileSize(file.size),
      type: file.type || 'application/octet-stream',
      data: e.target.result, // base64 data URL
      url: null
    };
    showFilePreview(currentFileData);
  };
  reader.readAsDataURL(file);
}

function formatFileSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
}

function showFilePreview(fileData) {
  document.getElementById('file-drop-content').style.display = 'none';
  const preview = document.getElementById('file-preview');
  preview.style.display = 'block';
  document.getElementById('file-preview-name').textContent = fileData.name;
  document.getElementById('file-preview-size').textContent = fileData.sizeStr || '';
  document.getElementById('file-drop-zone').classList.add('drag-over');
}

function removeFile(e) {
  e.stopPropagation();
  currentFileData = null;
  document.getElementById('file-drop-content').style.display = 'block';
  document.getElementById('file-preview').style.display = 'none';
  document.getElementById('file-drop-zone').classList.remove('drag-over');
  document.getElementById('m-file-input').value = '';
  document.getElementById('file-warning').style.display = 'none';
}

function resetFileUploadUI() {
  currentFileData = null;
  const content = document.getElementById('file-drop-content');
  const preview = document.getElementById('file-preview');
  if (content) content.style.display = 'block';
  if (preview) preview.style.display = 'none';
  const zone = document.getElementById('file-drop-zone');
  if (zone) zone.classList.remove('drag-over');
  const input = document.getElementById('m-file-input');
  if (input) input.value = '';
  const warn = document.getElementById('file-warning');
  if (warn) warn.style.display = 'none';
  const urlInput = document.getElementById('m-file-url');
  if (urlInput) urlInput.value = '';
  
  resetImgUploadUI();
}

// ===== IMAGE UPLOAD =====


function handleImgSelect(input) {
  if (input.files && input.files[0]) {
    processImg(input.files[0]);
  }
}

function handleImgDragOver(e) {
  e.preventDefault();
  document.getElementById('img-drop-zone').classList.add('drag-over');
}

function handleImgDragLeave(e) {
  document.getElementById('img-drop-zone').classList.remove('drag-over');
}

function handleImgDrop(e) {
  e.preventDefault();
  document.getElementById('img-drop-zone').classList.remove('drag-over');
  const file = e.dataTransfer.files[0];
  if (file) processImg(file);
}

function processImg(file) {
  if (!file.type.startsWith('image/')) {
    showToast('Invalid file type. Please upload an image!', 'warn');
    return;
  }
  const sizeInMB = file.size / (1024 * 1024);
  if (sizeInMB > 5) {
    showToast('Image too large (max 5MB).', 'warn');
    return;
  }
  const reader = new FileReader();
  reader.onload = function(e) {
    currentImgFileData = {
      name: file.name,
      size: file.size,
      sizeStr: formatFileSize(file.size),
      type: file.type || 'image/png',
      data: e.target.result // base64
    };
    showImgPreview(currentImgFileData);
  };
  reader.readAsDataURL(file);
}

function showImgPreview(imgData) {
  const dropContent = document.getElementById('img-drop-content');
  if (dropContent) dropContent.style.display = 'none';
  const preview = document.getElementById('img-preview');
  if (preview) preview.style.display = 'flex';
  const previewSrc = document.getElementById('img-preview-src');
  if (previewSrc) previewSrc.src = imgData.data;
  const nameEl = document.getElementById('img-preview-name');
  if (nameEl) nameEl.textContent = imgData.name;
  const sizeEl = document.getElementById('img-preview-size');
  if (sizeEl) sizeEl.textContent = imgData.sizeStr || '';
  const zone = document.getElementById('img-drop-zone');
  if (zone) zone.classList.add('drag-over');
  
  const imgInput = document.getElementById('m-img');
  if (imgInput) imgInput.value = imgData.data.startsWith('data:') ? imgData.name : imgData.data;
}

function removeImg(e) {
  if (e) e.stopPropagation();
  currentImgFileData = null;
  const content = document.getElementById('img-drop-content');
  if (content) content.style.display = 'block';
  const preview = document.getElementById('img-preview');
  if (preview) preview.style.display = 'none';
  const zone = document.getElementById('img-drop-zone');
  if (zone) zone.classList.remove('drag-over');
  const fileInput = document.getElementById('m-img-input');
  if (fileInput) fileInput.value = '';
  const imgInput = document.getElementById('m-img');
  if (imgInput) imgInput.value = '';
}

function resetImgUploadUI() {
  currentImgFileData = null;
  const content = document.getElementById('img-drop-content');
  const preview = document.getElementById('img-preview');
  if (content) content.style.display = 'block';
  if (preview) preview.style.display = 'none';
  const zone = document.getElementById('img-drop-zone');
  if (zone) zone.classList.remove('drag-over');
  const input = document.getElementById('m-img-input');
  if (input) input.value = '';
}

function dataURItoBlob(dataURI) {
  const byteString = atob(dataURI.split(',')[1]);
  const mimeString = dataURI.split(',')[0].split(':')[1].split(';')[0];
  const ab = new ArrayBuffer(byteString.length);
  const ia = new Uint8Array(ab);
  for (let i = 0; i < byteString.length; i++) {
    ia[i] = byteString.charCodeAt(i);
  }
  return new Blob([ab], {type: mimeString});
}

async function downloadModFile(modId) {
  const mod = mods.find(m => m.id === modId);
  if (!mod) return;

  // Base64 stored file — direct download
  if (mod.fileData) {
    const a = document.createElement('a');
    a.href = mod.fileData;
    a.download = mod.fileName || (mod.name + '.jar');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast('⬇️ Downloading ' + (mod.fileName || mod.name) + '...');
    return;
  }

  // Server-stored file — use protected download endpoint (forces download, not open-in-tab)
  if (mod.fileUrl) {
    showToast('⬇️ Preparing download...');
    try {
      const res = await authFetch(`/api/mods/${modId}/download-file`);
      if (!res.ok) { showToast('❌ Download failed.', 'warn'); return; }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = mod.fileName || mod.name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('✅ Downloaded: ' + (mod.fileName || mod.name));
    } catch (e) {
      showToast('❌ Download error: ' + e.message, 'warn');
    }
    return;
  }

  // External download URL
  if (mod.fileUrl && mod.fileUrl.startsWith('http')) {
    window.open(mod.fileUrl, '_blank', 'noopener');
    return;
  }

  showToast('⚠️ No file attached to this mod.');
}

function closeModModal() {
  document.getElementById('mod-modal').classList.remove('open');
  editingId = null;
  resetFileUploadUI();
}

// ===== DELETE =====
function openDeleteModal(id) {
  deletingId = id;
  const m = mods.find(x => x.id === id);
  document.getElementById('delete-mod-name').textContent = m ? m.name : 'this mod';
  document.getElementById('delete-modal').classList.add('open');
}

function closeDeleteModal() {
  document.getElementById('delete-modal').classList.remove('open');
  deletingId = null;
}

async function confirmDelete() {
  if (!deletingId) return;
  
  try {
    await authFetch(`/api/mods/${deletingId}`, { method: 'DELETE' });
    await loadMods();
    closeDeleteModal();
    renderModsTable(mods);
    renderDashboard();
    showToast('Mod deleted. 🗑️');
  } catch (err) {
    showToast('Failed to delete mod', 'warn');
  }
}

// ===== CATEGORIES =====
function renderCategoriesAdmin() {
  document.getElementById('cats-admin-grid').innerHTML = CATEGORIES.map(c => `
    <div class="cat-admin-card">
      <div class="cat-admin-icon">${c.emoji}</div>
      <div class="cat-admin-info">
        <h4>${c.label}</h4>
        <span>${c.count} mods · ID: ${c.id}</span>
      </div>
    </div>`).join('');
}

// ===== DEVS =====
function renderDevsAdmin() {
  document.getElementById('devs-admin-tbody').innerHTML = DEVS.map(d => `
    <tr>
      <td><span style="font-size:18px;margin-right:8px">${d.emoji}</span><strong>${d.name}</strong></td>
      <td style="color:var(--a-text2)">${d.role}</td>
      <td><strong style="color:var(--a-green)">${d.mods}</strong></td>
      <td style="color:var(--a-text2);font-size:13px">${d.desc}</td>
    </tr>`).join('');
}

// ===== SETTINGS =====
async function saveSettings() {
  const name = document.getElementById('set-name').value.trim();
  const tag = document.getElementById('set-tag').value.trim();
  const email = document.getElementById('set-email').value.trim();
  const discord = document.getElementById('set-discord').value.trim();
  if (!name) { showToast('Site name cannot be empty! ⚠️', 'warn'); return; }
  try {
    const res = await authFetch('/api/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ siteName: name, tagline: tag, contactEmail: email, discordUrl: discord })
    });
    if (res.ok) {
      showToast('✅ Settings saved!');
    } else {
      const msg = await readServerError(res);
      showToast(`❌ Save failed (HTTP ${res.status}): ${msg}`, 'warn');
    }
  } catch (err) {
    if (err.status !== 401) showToast(`❌ ${err.message}`, 'warn');
  }
}

async function changePassword() {
  const current = document.getElementById('set-pw-current') ? document.getElementById('set-pw-current').value : '';
  const pw = document.getElementById('set-pw').value;
  const pw2 = document.getElementById('set-pw2').value;
  if (!current) { showToast('Enter your current password! ⚠️', 'warn'); return; }
  if (!pw) { showToast('New password cannot be empty! ⚠️', 'warn'); return; }
  if (pw !== pw2) { showToast('Passwords do not match! ⚠️', 'warn'); return; }
  if (pw.length < 8) { showToast('Password must be at least 8 characters! ⚠️', 'warn'); return; }
  try {
    const res = await authFetch('/api/change-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ currentPassword: current, newPassword: pw })
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.success) {
      document.getElementById('set-pw-current').value = '';
      document.getElementById('set-pw').value = '';
      document.getElementById('set-pw2').value = '';
      showToast('Password updated! 🔒 Other sessions logged out.');
    } else {
      showToast(data.message || 'Failed to update password', 'warn');
    }
  } catch (err) { showToast('Failed to update password', 'warn'); }
}

function exportData() {
  const data = { mods, exportedAt: new Date().toISOString() };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'hexoramods_data.json'; a.click();
  URL.revokeObjectURL(url);
  showToast('Data exported! 📤');
}

function resetData() {
  if (!confirm('Reset all mod data to defaults? This cannot be undone.')) return;
  localStorage.removeItem('hexoramods_mods');
  loadMods();
  renderModsTable(mods);
  renderDashboard();
  showToast('Data reset to defaults! 🔄');
}

// ===== TOAST =====
let toastT = null;
function showToast(msg) {
  const t = document.getElementById('a-toast');
  t.textContent = msg; t.classList.add('show');
  if (toastT) clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('show'), 3000);
}
