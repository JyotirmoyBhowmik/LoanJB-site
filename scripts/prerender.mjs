import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.resolve(rootDir, 'dist');
const ssrEntryPath = path.resolve(rootDir, 'dist-ssr', 'entry-server.js');
const templatePath = path.resolve(distDir, 'index.html');

const { render, POLICY_CONFIG } = await import(pathToFileURL(ssrEntryPath).href);
const template = fs.readFileSync(templatePath, 'utf8');

function escapeAttr(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectRouteHtml(baseHtml, routeMeta, renderedApp) {
  let html = baseHtml
    .replace('<!--app-html-->', renderedApp)
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttr(routeMeta.title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta name="description" content="${escapeAttr(routeMeta.description)}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${escapeAttr(routeMeta.canonical)}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta property="og:title" content="${escapeAttr(routeMeta.ogTitle)}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta property="og:description" content="${escapeAttr(routeMeta.description)}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${escapeAttr(routeMeta.canonical)}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta name="twitter:title" content="${escapeAttr(routeMeta.ogTitle)}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta name="twitter:description" content="${escapeAttr(routeMeta.description)}" />`
    );

  // Keep JSON-LD softwareVersion and support email synced with policyConfig.ts
  html = html
    .replace(
      /"softwareVersion":\s*"[^"]*"/,
      `"softwareVersion": "${POLICY_CONFIG.appVersionNumber}"`
    )
    .replace(
      /"email":\s*"[^"]*"/,
      `"email": "${POLICY_CONFIG.contactEmail}"`
    );

  return html;
}

const ROUTES = [
  {
    route: 'home',
    outFile: path.resolve(distDir, 'index.html'),
    title: `${POLICY_CONFIG.serviceName} — Offline Indian Loan & Wealth Planner`,
    ogTitle: POLICY_CONFIG.serviceName,
    description: `${POLICY_CONFIG.serviceName} (${POLICY_CONFIG.appPackage}, v${POLICY_CONFIG.appVersion}) is a 100% offline-first Indian EMI, loan prepayment, deposit, mutual fund, retirement, and income tax planner for Android. Zero accounts, zero ads, zero tracking.`,
    canonical: `https://${POLICY_CONFIG.domain}/`,
  },
  {
    route: 'privacy',
    outFile: path.resolve(distDir, 'privacy', 'index.html'),
    title: `Privacy Policy — ${POLICY_CONFIG.serviceName} (${POLICY_CONFIG.appPackage})`,
    ogTitle: `Privacy Policy — ${POLICY_CONFIG.serviceName}`,
    description: `Official Privacy Policy for ${POLICY_CONFIG.serviceName} (${POLICY_CONFIG.appPackage}, v${POLICY_CONFIG.appVersion}). 100% offline-first Android app with zero accounts, zero ads, zero tracking, and an Android Keystore AES-256-GCM wrapper.`,
    canonical: `https://${POLICY_CONFIG.domain}/privacy`,
  },
  {
    route: 'data-safety',
    outFile: path.resolve(distDir, 'data-safety', 'index.html'),
    title: `Google Play Data Safety — ${POLICY_CONFIG.serviceName}`,
    ogTitle: `Google Play Data Safety — ${POLICY_CONFIG.serviceName}`,
    description: `Official 14-category Google Play Data Safety declaration for ${POLICY_CONFIG.serviceName} (${POLICY_CONFIG.appPackage}, v${POLICY_CONFIG.appVersion}). Every user data category is declared Not Collected and Not Shared.`,
    canonical: `https://${POLICY_CONFIG.domain}/data-safety`,
  },
  {
    route: 'terms',
    outFile: path.resolve(distDir, 'terms', 'index.html'),
    title: `Terms & Disclaimers — ${POLICY_CONFIG.serviceName}`,
    ogTitle: `Terms & Disclaimers — ${POLICY_CONFIG.serviceName}`,
    description: `Terms of Use and financial disclaimers for ${POLICY_CONFIG.serviceName} (${POLICY_CONFIG.appPackage}, v${POLICY_CONFIG.appVersion}). Educational planning tool only—not SEBI, RBI, or tax advice.`,
    canonical: `https://${POLICY_CONFIG.domain}/terms`,
  },
];

for (const item of ROUTES) {
  const renderedApp = render(item.route);
  const fullHtml = injectRouteHtml(template, item, renderedApp);
  fs.mkdirSync(path.dirname(item.outFile), { recursive: true });
  fs.writeFileSync(item.outFile, fullHtml, 'utf8');
  console.log(`Prerendered ${path.relative(rootDir, item.outFile)} (${(Buffer.byteLength(fullHtml) / 1024).toFixed(1)} KB)`);
}

// Mirror home HTML to 404.html for GitHub Pages SPA fallback
fs.copyFileSync(
  path.resolve(distDir, 'index.html'),
  path.resolve(distDir, '404.html')
);

// Copy existing CNAME unchanged into dist/ and emit .nojekyll
const cnameSrc = path.resolve(rootDir, 'CNAME');
if (fs.existsSync(cnameSrc)) {
  fs.copyFileSync(cnameSrc, path.resolve(distDir, 'CNAME'));
}
fs.writeFileSync(path.resolve(distDir, '.nojekyll'), '', 'utf8');
