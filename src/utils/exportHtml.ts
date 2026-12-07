import {
  PolicyConfig,
  buildPolicySections,
  getSummaryCommitments,
} from '../data/policyConfig';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function generateStandaloneHtml(config: PolicyConfig): string {
  const sections = buildPolicySections(config);
  const commitments = getSummaryCommitments(config);

  const tocMarkup = sections
    .map(
      (section) =>
        `          <li><a href="#${escapeHtml(section.id)}"><span class="toc-num">${escapeHtml(
          section.number
        )}</span><span>${escapeHtml(section.navLabel)}</span></a></li>`
    )
    .join('\n');

  const commitmentsMarkup = commitments
    .map(
      (item) => `        <div class="summary-cell">
          <dt>${escapeHtml(item.label)}</dt>
          <dd class="summary-head">${escapeHtml(item.headline)}</dd>
          <dd class="summary-copy">${escapeHtml(item.detail)}</dd>
        </div>`
    )
    .join('\n');

  const sectionsMarkup = sections
    .map((section, index) => {
      const paragraphsHtml = section.paragraphs
        .map(
          (p, pIdx) =>
            `            <p${index === 0 && pIdx === 0 ? ' class="dropcap"' : ''}>${escapeHtml(p)}</p>`
        )
        .join('\n');

      const bulletsHtml = section.bullets
        ? `\n            <ul class="clause-list">\n${section.bullets
            .map((b) => `              <li>${escapeHtml(b)}</li>`)
            .join('\n')}\n            </ul>`
        : '';

      const tableHtml = section.table
        ? `\n            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Examples</th>
                    <th>Purpose</th>
                    <th>Retention</th>
                  </tr>
                </thead>
                <tbody>
${section.table
  .map(
    (row) => `                  <tr>
                    <td class="cell-strong">${escapeHtml(row.category)}</td>
                    <td>${escapeHtml(row.examples)}</td>
                    <td>${escapeHtml(row.purpose)}</td>
                    <td class="cell-mono">${escapeHtml(row.retention)}</td>
                  </tr>`
  )
  .join('\n')}
                </tbody>
              </table>
            </div>`
        : '';

      const contactHtml =
        section.id === 'contact'
          ? `\n            <dl class="contact-grid">
              <div><dt>Site Owner</dt><dd>${escapeHtml(config.ownerName)}</dd></div>
              <div><dt>Service</dt><dd>${escapeHtml(config.serviceName)}</dd></div>
              <div><dt>Canonical Policy URL</dt><dd><a href="${escapeHtml(
                config.canonicalUrl
              )}">${escapeHtml(config.canonicalUrl)}</a></dd></div>
              <div><dt>Privacy Contact</dt><dd><a href="mailto:${escapeHtml(
                config.contactEmail
              )}">${escapeHtml(config.contactEmail)}</a></dd></div>
              <div><dt>Jurisdiction</dt><dd>${escapeHtml(config.jurisdiction)}</dd></div>
              <div><dt>Response Commitment</dt><dd>${escapeHtml(config.responseDays)}</dd></div>
            </dl>`
          : '';

      return `        <section id="${escapeHtml(section.id)}" class="policy-section">
          <div class="section-main">
            <div class="section-heading">
              <span class="section-num">${escapeHtml(section.number)}.</span>
              <h2>${escapeHtml(section.title)}</h2>
            </div>
${paragraphsHtml}${bulletsHtml}${tableHtml}${contactHtml}
          </div>
          <aside class="margin-note" aria-label="Section note">
            <p class="note-title">${escapeHtml(section.marginNoteTitle)}</p>
            <p class="note-body">${escapeHtml(section.marginNoteBody)}</p>
          </aside>
        </section>`;
    })
    .join('\n\n');

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Privacy Policy — ${escapeHtml(config.domain)}</title>
    <meta name="description" content="Personal privacy policy for ${escapeHtml(
      config.serviceName
    )} at ${escapeHtml(config.canonicalUrl)}." />
    <link rel="canonical" href="${escapeHtml(config.canonicalUrl)}" />
    <meta property="og:title" content="Privacy Policy — ${escapeHtml(config.domain)}" />
    <meta property="og:description" content="How personal and financial calculation data is handled on ${escapeHtml(
      config.domain
    )}." />
    <meta property="og:url" content="${escapeHtml(config.canonicalUrl)}" />
    <meta property="og:type" content="website" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=IBM+Plex+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <style>
      :root {
        --canvas: #F9FAFB;
        --surface: #FFFFFF;
        --ink: #111315;
        --ink-secondary: #475467;
        --ink-muted: #667085;
        --rule: #E4E7EC;
        --lapis: #1E3A8A;
      }
      * { box-sizing: border-box; }
      html { scroll-behavior: smooth; background: var(--canvas); color: var(--ink); font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif; }
      body { margin: 0; line-height: 1.7; -webkit-font-smoothing: antialiased; }
      a { color: var(--lapis); text-decoration: none; }
      a:hover { text-decoration: underline; }
      .progress-bar { position: fixed; top: 0; left: 0; right: 0; height: 2px; background: var(--lapis); transform-origin: left center; transform: scaleX(0); z-index: 50; }
      header { position: sticky; top: 0; z-index: 40; background: rgba(249,250,251,0.92); backdrop-filter: blur(8px); border-bottom: 1px solid var(--rule); }
      .header-inner { max-width: 1152px; margin: 0 auto; padding: 1rem 1.5rem; display: flex; align-items: center; justify-content: space-between; gap: 2rem; }
      .brand { font-family: "Fraunces", Georgia, serif; font-size: 1.125rem; font-weight: 500; color: var(--ink); white-space: nowrap; }
      .brand:hover { text-decoration: none; }
      nav { display: flex; align-items: center; gap: 1.5rem; font-size: 0.875rem; font-weight: 500; }
      nav a { color: var(--ink-secondary); white-space: nowrap; }
      nav a:hover { color: var(--ink); }
      .print-btn { border: 1px solid var(--rule); background: var(--surface); color: var(--ink); font: inherit; font-size: 0.8125rem; font-weight: 600; padding: 0.5rem 1rem; border-radius: 0.5rem; cursor: pointer; white-space: nowrap; }
      .print-btn:hover { border-color: #CBD5E1; }
      .container { max-width: 1152px; margin: 0 auto; padding: 3.5rem 1.5rem 5rem; }
      .meta-line { display: flex; flex-wrap: wrap; gap: 0.5rem; font-size: 0.8125rem; color: var(--ink-muted); margin-bottom: 1rem; }
      .mono { font-family: "IBM Plex Mono", monospace; font-variant-numeric: tabular-nums; }
      h1 { font-family: "Fraunces", Georgia, serif; font-size: clamp(2.25rem, 4vw, 3.5rem); font-weight: 500; letter-spacing: -0.02em; line-height: 1.1; margin: 0 0 1.25rem; text-wrap: balance; }
      .lead { font-size: 1.0625rem; color: var(--ink-secondary); max-width: 68ch; margin: 0 0 2.5rem; }
      .summary-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid var(--rule); border-bottom: 1px solid var(--rule); margin-bottom: 3.5rem; }
      .summary-cell { padding: 1.5rem 1.25rem 1.5rem 0; border-right: 1px solid var(--rule); }
      .summary-cell:not(:first-child) { padding-left: 1.25rem; }
      .summary-cell:last-child { border-right: none; padding-right: 0; }
      .summary-cell dt { font-size: 0.75rem; font-weight: 600; color: var(--ink-muted); margin-bottom: 0.35rem; }
      .summary-head { margin: 0 0 0.35rem; font-family: "Fraunces", Georgia, serif; font-size: 1.05rem; font-weight: 500; color: var(--ink); }
      .summary-copy { margin: 0; font-size: 0.875rem; color: var(--ink-secondary); line-height: 1.55; }
      .layout { display: grid; grid-template-columns: 220px minmax(0, 1fr); gap: 3.5rem; align-items: start; }
      .toc { position: sticky; top: 5.25rem; }
      .toc-label { font-size: 0.75rem; font-weight: 600; color: var(--ink-muted); margin: 0 0 0.85rem; }
      .toc ol { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.35rem; }
      .toc a { display: flex; gap: 0.6rem; font-size: 0.875rem; color: var(--ink-secondary); padding: 0.3rem 0; }
      .toc a:hover { color: var(--ink); text-decoration: none; }
      .toc-num { font-family: "IBM Plex Mono", monospace; font-size: 0.75rem; color: var(--ink-muted); padding-top: 0.15rem; }
      .policy-section { display: grid; grid-template-columns: minmax(0, 68ch) 220px; gap: 2.5rem; padding-bottom: 2.75rem; margin-bottom: 2.75rem; border-bottom: 1px solid var(--rule); scroll-margin-top: 5.5rem; }
      .policy-section:last-child { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }
      .section-heading { display: flex; align-items: baseline; gap: 0.65rem; margin-bottom: 1rem; }
      .section-num { font-family: "IBM Plex Mono", monospace; font-size: 0.875rem; color: var(--lapis); }
      h2 { font-family: "Fraunces", Georgia, serif; font-size: 1.5rem; font-weight: 500; margin: 0; letter-spacing: -0.01em; color: var(--ink); }
      .section-main p { margin: 0 0 1rem; font-size: 0.96875rem; color: #27303F; }
      .dropcap::first-letter { font-family: "Fraunces", Georgia, serif; font-size: 3rem; line-height: 0.85; float: left; margin-right: 0.6rem; margin-top: 0.2rem; color: var(--ink); }
      .clause-list { margin: 0.5rem 0 1rem; padding-left: 1.25rem; color: #27303F; font-size: 0.95rem; }
      .clause-list li { margin-bottom: 0.6rem; }
      .table-wrap { overflow-x: auto; margin-top: 1.25rem; border: 1px solid var(--rule); border-radius: 0.5rem; background: var(--surface); }
      table { width: 100%; border-collapse: collapse; font-size: 0.85rem; text-align: left; }
      th, td { padding: 0.75rem 0.9rem; border-bottom: 1px solid var(--rule); vertical-align: top; }
      th { font-weight: 600; color: var(--ink-muted); background: #F8FAFC; }
      tr:last-child td { border-bottom: none; }
      .cell-strong { font-weight: 600; color: var(--ink); }
      .cell-mono { font-family: "IBM Plex Mono", monospace; font-size: 0.78rem; color: var(--ink-secondary); }
      .margin-note { padding-top: 0.35rem; border-top: 1px solid var(--rule); }
      .note-title { font-size: 0.75rem; font-weight: 600; color: var(--ink); margin: 0 0 0.35rem; }
      .note-body { font-size: 0.8125rem; color: var(--ink-muted); line-height: 1.55; margin: 0; }
      .contact-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem 1.5rem; margin-top: 1.25rem; padding: 1.5rem; background: var(--surface); border: 1px solid var(--rule); border-radius: 0.5rem; }
      .contact-grid dt { font-size: 0.75rem; font-weight: 600; color: var(--ink-muted); margin-bottom: 0.2rem; }
      .contact-grid dd { margin: 0; font-size: 0.9rem; color: var(--ink); word-break: break-word; }
      footer { border-top: 1px solid var(--rule); padding: 2rem 1.5rem; font-size: 0.8125rem; color: var(--ink-muted); }
      .footer-inner { max-width: 1152px; margin: 0 auto; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 1rem; }
      @media (max-width: 1080px) {
        .policy-section { grid-template-columns: minmax(0, 1fr); gap: 1.25rem; }
        .margin-note { max-width: 68ch; }
      }
      @media (max-width: 860px) {
        .summary-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .summary-cell { border-right: none; border-bottom: 1px solid var(--rule); padding: 1.25rem 0; }
        .summary-cell:not(:first-child) { padding-left: 0; }
        .summary-cell:last-child { border-bottom: none; }
        .layout { grid-template-columns: 1fr; gap: 2rem; }
        .toc { position: static; border-bottom: 1px solid var(--rule); padding-bottom: 1.5rem; }
        nav { display: none; }
      }
      @media (max-width: 560px) {
        .summary-grid, .contact-grid { grid-template-columns: 1fr; }
      }
      @media print {
        header, .toc, .progress-bar { display: none !important; }
        body, html { background: #FFFFFF; }
        .container { padding: 0; max-width: 100%; }
        .layout, .policy-section { display: block; }
        .margin-note { margin-top: 0.75rem; }
      }
    </style>
  </head>
  <body>
    <div class="progress-bar" id="progressBar" aria-hidden="true"></div>
    <header>
      <div class="header-inner">
        <a class="brand" href="https://${escapeHtml(config.domain)}">${escapeHtml(config.domain)}</a>
        <nav aria-label="Primary">
          <a href="#summary">Summary</a>
          <a href="#overview">Policy</a>
          <a href="#rights">Your Rights</a>
          <a href="#contact">Contact</a>
        </nav>
        <button class="print-btn" type="button" onclick="window.print()">Print / Save PDF</button>
      </div>
    </header>

    <main class="container">
      <div class="meta-line">
        <span>Personal Privacy Notice</span>
        <span aria-hidden="true">&middot;</span>
        <span>Effective ${escapeHtml(config.effectiveDate)}</span>
        <span aria-hidden="true">&middot;</span>
        <span>Version ${escapeHtml(config.version)}</span>
        <span aria-hidden="true">&middot;</span>
        <span class="mono">${escapeHtml(config.canonicalUrl)}</span>
      </div>
      <h1>Privacy Policy</h1>
      <p class="lead">
        This notice details how personal and financial calculation data is handled across
        ${escapeHtml(config.serviceName)} (${escapeHtml(config.domain)}), maintained by ${escapeHtml(
    config.ownerName
  )}.
      </p>

      <dl id="summary" class="summary-grid">
${commitmentsMarkup}
      </dl>

      <div class="layout">
        <aside class="toc" aria-label="Table of contents">
          <p class="toc-label">Contents</p>
          <ol>
${tocMarkup}
          </ol>
        </aside>

        <div>
${sectionsMarkup}
        </div>
      </div>
    </main>

    <footer>
      <div class="footer-inner">
        <span>&copy; ${new Date().getFullYear()} ${escapeHtml(config.ownerName)} &middot; ${escapeHtml(
    config.domain
  )}</span>
        <span>Last updated ${escapeHtml(config.lastUpdated)} &middot; Hosted on GitHub Pages</span>
      </div>
    </footer>

    <script>
      (function () {
        var bar = document.getElementById('progressBar');
        function update() {
          var h = document.documentElement.scrollHeight - window.innerHeight;
          var p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
          bar.style.transform = 'scaleX(' + p + ')';
        }
        window.addEventListener('scroll', update, { passive: true });
        update();
      })();
    </script>
  </body>
</html>
`;
}

export function triggerTextDownload(filename: string, content: string, mimeType = 'text/plain;charset=utf-8'): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
