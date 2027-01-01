# LUMORA SITE — Deployment & Maintenance Guide

Official Android APK download website for **LUMORA**, developed by **ROZAN**.

## Folder Structure

```text
├── analytics-backend/          # Optional ₹0 Cloudflare Worker + D1 private analytics module
│   ├── README.md
│   ├── admin-dashboard.html    # Open locally only — never deploy publicly
│   ├── schema.sql
│   ├── worker.js
│   └── wrangler.toml
├── public/
│   ├── app-icon.jpg            # Public icon (used for favicon & apple-touch-icon)
│   ├── favicon.svg             # Crisp vector favicon
│   └── og-image.jpg            # Open Graph / social preview image (Instagram, YouTube, X)
├── src/
│   ├── assets/images/          # Bundled app icon, hero texture, OG card
│   ├── components/             # Header, HeroSection, AppInfoStrip, FeaturesSection, PrivacySection, Footer, LumoraLogo
│   ├── config/siteConfig.ts    # Central config (release defaults & verified features)
│   ├── lib/
│   │   ├── analytics.ts        # Optional silent download-request beacon (no-op unless configured)
│   │   ├── release.ts          # Live GitHub Releases API auto-detection + direct APK downloader
│   │   └── share.ts            # Native Web Share API + Copy Link fallback
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html                  # SEO, Open Graph, Twitter Card & Schema.org JSON-LD metadata
├── vite.config.ts              # Configured with base: './' for GitHub Pages compatibility
└── DEPLOYMENT.md
```

## Deploy to GitHub Pages (₹0)

1. Push this project to a GitHub repository (for example, `lumora-site`).
2. Add a GitHub Actions workflow at `.github/workflows/deploy.yml`:
   ```yaml
   name: Deploy LUMORA SITE to GitHub Pages
   on:
     push:
       branches: ["main"]
   permissions:
     contents: read
     pages: write
     id-token: write
   jobs:
     build-and-deploy:
       environment:
         name: github-pages
         url: ${{ steps.deployment.outputs.page_url }}
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 20
         - run: npm ci
         - run: npm run build
         - uses: actions/upload-pages-artifact@v3
           with:
             path: ./dist
         - id: deployment
           uses: actions/deploy-pages@v4
   ```
3. In your repository settings: **Settings → Pages → Source: GitHub Actions**.
4. For best social previews on Instagram and YouTube, replace `./og-image.jpg` inside `index.html` with your full absolute URL (e.g. `https://lumorarozan-star.github.io/lumora-site/og-image.jpg`).

## Replace Official App Icon / Logo

- Replace `src/assets/images/lumora_app_icon_1798792980960.jpg` (or update the import inside `src/components/LumoraLogo.tsx`).
- Replace `public/app-icon.jpg` and `public/favicon.svg` if you want the browser tab icon to match your new launcher icon.
- Replace `public/og-image.jpg` to update Instagram/YouTube link preview artwork.

## Updating the APK for Future Releases

The website automatically checks `https://api.github.com/repos/lumorarozan-star/LUMORA/releases/latest` whenever a visitor opens the page:

1. Publish a new non-draft, non-prerelease GitHub Release in `lumorarozan-star/LUMORA` using a tag like `v1.1.0-build12`.
2. Attach the signed release APK (avoid filenames containing `debug` or `unsigned` — e.g. `app-release.apk`).
3. The website automatically updates the version, build number, APK file size, release date, SHA-256 checksum, and direct download URL with zero code changes.
4. Optionally update `verifiedRelease` inside `src/config/siteConfig.ts` so the rate-limit fallback also reflects the newest build.

## Private Download Analytics

See `analytics-backend/README.md` for deploying the optional free-tier Cloudflare Worker + D1 backend. No download count is ever shown on the public website.
