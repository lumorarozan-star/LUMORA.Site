# LUMORA Private Download Analytics (Optional ₹0 Module)

GitHub Pages hosts only static HTML, CSS, and JavaScript. It cannot run backend code or safely protect an admin password.

This folder contains a **separate, optional, free-tier** Cloudflare Workers + D1 module so you can record aggregate download requests and view them privately without ever exposing download counts or credentials on the public website.

## Setup (Free Tier — ₹0/month)

1. Install Wrangler:
   ```bash
   npm install -g wrangler
   wrangler login
   ```
2. Create a free D1 database:
   ```bash
   cd analytics-backend
   wrangler d1 create lumora_analytics
   ```
   Copy the returned `database_id` into `wrangler.toml`.
3. Apply the schema:
   ```bash
   wrangler d1 execute lumora_analytics --file=./schema.sql
   ```
4. Generate a salted PBKDF2-SHA256 hash of your admin password using Node.js:
   ```bash
   node -e "
     const crypto = require('crypto');
     const password = process.argv[1];
     const salt = crypto.randomBytes(16);
     const hash = crypto.pbkdf2Sync(password, salt, 100000, 32, 'sha256');
     console.log('ADMIN_PASSWORD_SALT:', salt.toString('base64'));
     console.log('ADMIN_PASSWORD_HASH:', hash.toString('base64'));
     console.log('SESSION_SECRET:', crypto.randomBytes(32).toString('base64'));
   " "YOUR_STRONG_PASSWORD"
   ```
5. Store those values securely as Cloudflare Worker secrets (never commit them to Git):
   ```bash
   wrangler secret put ADMIN_PASSWORD_SALT
   wrangler secret put ADMIN_PASSWORD_HASH
   wrangler secret put SESSION_SECRET
   ```
6. Update `ALLOWED_ORIGIN` in `wrangler.toml` to your GitHub Pages domain (e.g. `https://lumorarozan-star.github.io`) and deploy:
   ```bash
   wrangler deploy
   ```
7. Copy your deployed Worker endpoint (`https://lumora-private-analytics.<subdomain>.workers.dev/event/download`) into `analyticsEndpoint` inside `/src/config/siteConfig.ts`, rebuild, and redeploy your GitHub Pages site.

## Accessing Your Private Dashboard

Open `analytics-backend/admin-dashboard.html` directly on your own computer (or host it separately behind access control). **Do not copy it into `public/` or deploy it on the public GitHub Pages site.**

## Counting Limitations

- Records **download requests** triggered when a visitor taps **Download APK**.
- Cannot verify whether the browser transfer finished or whether the user installed the APK.
- Does not store IP addresses, personal identifiers, or cookies.
- Ordinary visitors never see download counts anywhere on the website.
