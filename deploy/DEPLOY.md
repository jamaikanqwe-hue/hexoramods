# HexoraMods Production Deployment

## 1. Server Setup (Ubuntu/Debian)

```bash
# Node 20 LTS
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# PM2 globally
sudo npm install -g pm2

# Clone or upload your project, then:
cd /var/www/hexoramods
npm ci --omit=dev

# (Optional but recommended) SQLite storage
npm install better-sqlite3
```

## 2. First-time configuration

```bash
# Pick a strong initial password — only used on first boot to seed the admin
export ADMIN_PASS='YourVeryStrongP@ss!'
export ADMIN_USER='admin'

# Start with PM2
pm2 start ecosystem.config.js
pm2 save
pm2 startup       # follow the printed instructions to enable autostart

# Tail logs to confirm:
pm2 logs hexoramods
```

You should see:
```
🗄️  Storage: SQLite (data.sqlite)
[security] Seeded admin user "admin". CHANGE PASSWORD IMMEDIATELY via admin panel.
HexoraMods backend running on http://localhost:3000
```

**Log in immediately and change the password** (Settings → Admin Account).

## 3. HTTPS reverse proxy

### Option A: Caddy (recommended — automatic HTTPS)
```bash
sudo apt install -y caddy
sudo cp deploy/Caddyfile /etc/caddy/Caddyfile
# Edit and replace hexoramods.com with your domain
sudo systemctl reload caddy
```

### Option B: Nginx + Certbot
```bash
sudo apt install -y nginx certbot python3-certbot-nginx
sudo cp deploy/nginx.conf /etc/nginx/sites-available/hexoramods
sudo ln -s /etc/nginx/sites-available/hexoramods /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d hexoramods.com -d www.hexoramods.com
```

## 4. Verify

- `https://hexoramods.com` loads with valid TLS
- `https://hexoramods.com/api/health` returns `{"ok":true,...}`
- DevTools → Application → Cookies: you should see `session` (HttpOnly ✓) and `csrf` (HttpOnly ✗) after login
- Try saving a button in admin — should succeed with `✅ Buttons saved!`
- `audit.log` is being written in the project root
- `backups/` directory contains snapshots that appear every 6 hours

## 5. Backups

Internal: `backups/data-*.json` written every 6h, last 14 kept automatically.

External (recommended):
```bash
# Add to root crontab — daily off-site backup
0 4 * * * rsync -a /var/www/hexoramods/backups/ user@backup-host:hexoramods/
# Or push to S3:
0 4 * * * aws s3 sync /var/www/hexoramods/backups/ s3://my-bucket/hexoramods/
```

## 6. Monitoring

```bash
pm2 monit             # live dashboard
pm2 logs hexoramods   # tail logs
tail -f audit.log     # security events
```

## 7. Updates / zero-downtime restart

```bash
git pull
npm ci --omit=dev
pm2 reload hexoramods    # zero-downtime
```

## 8. Going further

- **Cluster mode**: set `instances: 'max'` in `ecosystem.config.js` AND move sessions out of memory (Redis). Currently sessions are per-process.
- **Off-site replication**: stream `audit.log` to ELK/Loki for searchable security logs.
- **Fail2ban**: block IPs that hit `/api/login` 429s repeatedly.
