# LoanJB-site

Official static website, Privacy Policy (`/privacy`), Google Play Data Safety declaration (`/data-safety`), and Terms & Disclaimers (`/terms`) for **LoanJB: EMI, Tax & SIP Tools** (`com.jyotirmoyb.loan`), hosted on GitHub Pages at **https://loan.jyotirmoyb.com**.

## Highlights

- **Build-time prerendering (SSG):** `npm run build` statically renders full HTML for `/`, `/privacy`, `/data-safety`, and `/terms` with route-specific `<title>`, `<meta name="description">`, `<link rel="canonical">`, OpenGraph, Twitter Card, and JSON-LD metadata—readable without JavaScript while preserving React SPA navigation.
- **Privacy-first website:** Zero cookies, zero third-party scripts, self-hosted WOFF2 fonts (`@fontsource/*`, no requests to Google Fonts), and a strict same-origin `Content-Security-Policy`.
- **Optimized media:** WebP screenshots with explicit dimensions and lazy loading, plus 32/180/512 px favicons and a 1200×630 OpenGraph image.
- **Automated quality gates:** GitHub Actions runs `npm ci`, `npx tsc --noEmit`, `npm run build`, Lighthouse CI (`performance`, `accessibility`, `seo >= 90`), and a monthly external link checker.

## Editing App & Legal Metadata

All shared facts live in a single source of truth: **`src/data/policyConfig.ts`**.

| Constant / Field | Purpose |
| :--- | :--- |
| `CONTACT_EMAIL` | Single support email (`support@jyotirmoyb.com`) referenced in the privacy policy and JSON-LD |
| `STORE_URL` | Leave empty (`''`) to show **"Coming soon on Google Play"**. Set to your Google Play URL once published to enable the live store button |
| `POLICY_CONFIG.appVersion` | Displayed on the overview and every legal page (currently `4.0 (Build 4)`) |
| `POLICY_CONFIG.effectiveDate` / `lastUpdated` | Shown on `/privacy`, `/data-safety`, and `/terms` |

When updating `lastUpdatedIso`, also update `<lastmod>` in `public/sitemap.xml`.

## Local Development & Build

Requires **Node.js 22+**.

```bash
# Install exact locked dependencies
npm ci

# Start local dev server on http://localhost:3000
npm run dev

# Typecheck and run full SSG production build
npx tsc --noEmit && npm run build

# Preview the prerendered production bundle
npm run preview
```

## Deploying to GitHub Pages (`loan.jyotirmoyb.com`)

1. Keep the root `CNAME` file set to `loan.jyotirmoyb.com` (`scripts/prerender.mjs` copies it into `dist/CNAME` along with `dist/.nojekyll` and `dist/404.html`).
2. In your GitHub repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main`. The workflow `.github/workflows/deploy-pages.yml` installs with `npm ci`, typechecks, builds & prerenders `dist/`, runs Lighthouse CI, and deploys to GitHub Pages.
4. For the custom domain `loan.jyotirmoyb.com`, configure a DNS `CNAME` record for `loan` pointing to `jyotirmoybhowmik.github.io` and enable **Enforce HTTPS** in GitHub Pages settings.

## License

MIT — see [LICENSE](./LICENSE).
