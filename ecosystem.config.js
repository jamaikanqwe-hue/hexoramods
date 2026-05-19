// PM2 process manager config — auto-restart, logs, env, optional cluster
// Usage:
//   npm install -g pm2
//   pm2 start ecosystem.config.js
//   pm2 save && pm2 startup    # autostart on server reboot
//   pm2 logs hexoramods         # tail logs
//   pm2 restart hexoramods      # zero-downtime restart

module.exports = {
  apps: [{
    name: 'hexoramods',
    script: 'server.js',
    instances: 1,                 // Set to 'max' for cluster mode (requires Redis for sessions)
    exec_mode: 'fork',            // 'cluster' when scaling beyond 1 instance
    autorestart: true,
    watch: false,
    max_memory_restart: '500M',
    env: {
      NODE_ENV: 'production',
      PORT: 3000,
      USE_SQLITE: '1',            // Enable SQLite storage (run `npm i better-sqlite3` first)
      // ADMIN_USER and ADMIN_PASS are only used on FIRST run to seed admin.
      // After that, change the password via the admin panel.
      // ADMIN_USER: 'admin',
      // ADMIN_PASS: 'change-me-on-first-login',
      // ALLOWED_ORIGINS: 'https://hexoramods.com,https://www.hexoramods.com',
    },
    error_file: './logs/err.log',
    out_file:   './logs/out.log',
    merge_logs: true,
    time: true,
  }]
};
