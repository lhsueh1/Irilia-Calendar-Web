# Irilia-Calendar-Web

Website for the Irilia Calendar app, live at https://calendar.irilia.app/.

Built with Vite + React, same setup as [A-Day-Web](https://github.com/lhsueh1/A-Day-Web).

## Pages

- `/` home
- `/privacy` privacy policy
- `/terms` terms and conditions
- `/about` about us / contact

Text for every page (English and Traditional Chinese) lives in `src/context/LanguageContext.jsx`.
Colors and fonts come from the app design and are set in `src/App.css`.

## Develop

```sh
npm ci
npm run dev
```

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to the `gh-pages` branch.
`public/CNAME` keeps the custom domain `calendar.irilia.app` on each deploy.

One-time setup on GitHub:

1. Repo **Settings → Pages**: Source = *Deploy from a branch*, Branch = `gh-pages` / `(root)`.
2. Custom domain: `calendar.irilia.app`, then tick **Enforce HTTPS** once the certificate is ready.
3. DNS: add a `CNAME` record `calendar` → `lhsueh1.github.io`.
