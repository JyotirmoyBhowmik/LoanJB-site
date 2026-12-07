import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const PRIVACY_NOSCRIPT = `<noscript>
  <main style="max-width:760px;margin:40px auto;padding:0 24px;font-family:system-ui,sans-serif;line-height:1.7;color:#141A16;">
    <h1>Privacy Policy — LoanJB: EMI, Tax &amp; SIP Tools (com.jyotirmoyb.loan)</h1>
    <p><strong>Effective date:</strong> December 7, 2026 &middot; <strong>Developer:</strong> Jyotirmoy Bhowmik &middot; <strong>Canonical URL:</strong> https://loan.jyotirmoyb.com/privacy</p>
    <h2>1. Works Offline — No Account Required</h2>
    <p>All functionality in LoanJB: EMI, Tax &amp; SIP Tools (com.jyotirmoyb.loan) is available without sign-in or special access. You do not need to share an email address, phone number, PAN, Aadhaar, or bank account credentials.</p>
    <h2>2. Zero Analytics, Ads, or Tracking</h2>
    <p>LoanJB contains no advertisements, no Advertising ID access, no analytics SDKs, no crash-telemetry trackers, and no third-party data brokers. All 14 Google Play Data Safety categories are declared Not Collected and Not Shared. Your income figures, loan amounts, EMI schedules, tax inputs, and savings goals never leave your device.</p>
    <h2>3. Optional Network Requests (GET-Only Public Data)</h2>
    <p>Optional read-only HTTPS GET requests fetch only public reference files (rates.json, schemes.json, taxslabs.json, articles.json, AMFI NAVAll.txt, or user-supplied public market API keys). Zero personal inputs are transmitted.</p>
    <h2>4. Local Storage, AES-256-GCM Encryption &amp; Cloud Backup Exclusion</h2>
    <p>Saved loans and preferences remain strictly inside your device sandbox (Room SQLite and Jetpack DataStore). Optional App Lock PIN hashes, optional API keys, and manual .enc backups use PBKDF2-HMAC-SHA256 and AES-256-GCM. Android Auto Backup rules (backup_rules.xml and data_extraction_rules.xml) exclude LoanJB databases from cloud backups.</p>
    <h2>5. Data Deletion &amp; Contact</h2>
    <p>Erase all local data anytime inside the app under Profile &rarr; Reset All Local Data or via Android App Settings &rarr; Clear storage. Target audience: 18 and older. Contact developer Jyotirmoy Bhowmik at jyotu.bhai@gmail.com or https://github.com/JyotirmoyBhowmik/LoanJB.</p>
  </main>
</noscript>`;

function buildSubRouteHtml(
  baseHtml: string,
  title: string,
  canonicalUrl: string,
  extraBodyContent = ''
): string {
  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`)
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${canonicalUrl}" />`
    );

  if (extraBodyContent) {
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root"></div>\n    ${extraBodyContent}`
    );
  }
  return html;
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ and generates dedicated static entrypoints
      // for GitHub Pages (/privacy, /data-safety, /terms, 404.html, CNAME, .nojekyll).
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const distIndex = path.resolve(distDir, 'index.html');
          if (fs.existsSync(distIndex)) {
            const baseHtml = fs.readFileSync(distIndex, 'utf8');

            const routes = [
              {
                slug: 'privacy',
                title: 'Privacy Policy — LoanJB: EMI, Tax &amp; SIP Tools (com.jyotirmoyb.loan)',
                canonical: 'https://loan.jyotirmoyb.com/privacy',
                noscript: PRIVACY_NOSCRIPT,
              },
              {
                slug: 'data-safety',
                title: 'Google Play Data Safety — LoanJB: EMI, Tax &amp; SIP Tools',
                canonical: 'https://loan.jyotirmoyb.com/data-safety',
                noscript: '',
              },
              {
                slug: 'terms',
                title: 'Terms &amp; Disclaimers — LoanJB: EMI, Tax &amp; SIP Tools',
                canonical: 'https://loan.jyotirmoyb.com/terms',
                noscript: '',
              },
            ];

            for (const route of routes) {
              const routeDir = path.resolve(distDir, route.slug);
              fs.mkdirSync(routeDir, {recursive: true});
              fs.writeFileSync(
                path.resolve(routeDir, 'index.html'),
                buildSubRouteHtml(baseHtml, route.title, route.canonical, route.noscript),
                'utf8'
              );
            }

            fs.copyFileSync(distIndex, path.resolve(distDir, '404.html'));
            fs.writeFileSync(path.resolve(distDir, 'CNAME'), 'loan.jyotirmoyb.com\n', 'utf8');
            fs.writeFileSync(path.resolve(distDir, '.nojekyll'), '', 'utf8');
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
