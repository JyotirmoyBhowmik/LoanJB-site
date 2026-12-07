import { useEffect, useState } from 'react';
import { Check, Copy, Download, RotateCcw, X } from 'lucide-react';
import { DEFAULT_POLICY_CONFIG, PolicyConfig } from '../data/policyConfig';
import { generateStandaloneHtml, triggerTextDownload } from '../utils/exportHtml';

interface CustomizeDrawerProps {
  isOpen: boolean;
  config: PolicyConfig;
  onChange: (next: PolicyConfig) => void;
  onReset: () => void;
  onClose: () => void;
}

type DrawerTab = 'details' | 'export';

export function CustomizeDrawer({
  isOpen,
  config,
  onChange,
  onReset,
  onClose,
}: CustomizeDrawerProps) {
  const [activeTab, setActiveTab] = useState<DrawerTab>('export');
  const [copiedHtml, setCopiedHtml] = useState(false);
  const [downloadedFile, setDownloadedFile] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const updateField = <K extends keyof PolicyConfig>(
    key: K,
    value: PolicyConfig[K]
  ) => {
    onChange({ ...config, [key]: value });
  };

  const handleDownloadHtml = () => {
    const html = generateStandaloneHtml(config);
    triggerTextDownload('index.html', html, 'text/html;charset=utf-8');
    setDownloadedFile('index.html');
    window.setTimeout(() => setDownloadedFile(null), 2400);
  };

  const handleDownloadCname = () => {
    const cleanDomain = config.domain
      .replace(/^https?:\/\//i, '')
      .replace(/\/.*$/, '')
      .trim();
    triggerTextDownload('CNAME', `${cleanDomain || 'loan.jyotirmoyb.com'}\n`);
    setDownloadedFile('CNAME');
    window.setTimeout(() => setDownloadedFile(null), 2400);
  };

  const handleCopyHtml = async () => {
    try {
      await navigator.clipboard.writeText(generateStandaloneHtml(config));
      setCopiedHtml(true);
      window.setTimeout(() => setCopiedHtml(false), 2400);
    } catch {
      setCopiedHtml(false);
    }
  };

  const isModified =
    JSON.stringify(config) !== JSON.stringify(DEFAULT_POLICY_CONFIG);

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
    >
      <div
        className="fixed inset-0 bg-[#111315]/35 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-[#E4E7EC] bg-white shadow-xl">
        <div className="flex items-center justify-between gap-4 border-b border-[#E4E7EC] px-6 py-4">
          <div>
            <h2
              id="drawer-title"
              className="font-serif text-lg font-medium text-[#111315]"
            >
              Customize &amp; GitHub Pages Export
            </h2>
            <p className="text-xs text-[#667085]">
              Tailor your policy details and export standalone static files.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close customization panel"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#667085] transition-colors hover:bg-[#F2F4F7] hover:text-[#111315] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="border-b border-[#E4E7EC] px-6 py-3">
          <div
            role="tablist"
            aria-label="Customization sections"
            className="inline-flex w-full items-center gap-1 rounded-lg bg-[#F2F4F7] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'export'}
              onClick={() => setActiveTab('export')}
              className={`flex-1 whitespace-nowrap rounded-md px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'export'
                  ? 'bg-white text-[#111315] shadow-xs'
                  : 'text-[#475467] hover:text-[#111315]'
              }`}
            >
              GitHub Pages Export
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'details'}
              onClick={() => setActiveTab('details')}
              className={`flex-1 whitespace-nowrap rounded-md px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'details'
                  ? 'bg-white text-[#111315] shadow-xs'
                  : 'text-[#475467] hover:text-[#111315]'
              }`}
            >
              Edit Policy Details
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {activeTab === 'export' ? (
            <div className="space-y-6">
              <div>
                <h3 className="font-serif text-base font-medium text-[#111315]">
                  Ready-to-Host Static Files
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#475467]">
                  Download a single, zero-dependency <code className="font-mono text-xs text-[#111315]">index.html</code>{' '}
                  file containing your customized privacy policy, print stylesheet, and responsive layout—no build pipeline required on GitHub Pages.
                </p>

                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleDownloadHtml}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#1E3A8A] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#172E6E] whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
                  >
                    {downloadedFile === 'index.html' ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Downloaded index.html</span>
                      </>
                    ) : (
                      <>
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Download index.html</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadCname}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#D0D5DD] bg-white px-4 py-2.5 text-xs font-semibold text-[#344054] transition-colors hover:bg-[#F9FAFB] whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
                  >
                    {downloadedFile === 'CNAME' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#1E3A8A]" aria-hidden="true" />
                        <span>Downloaded CNAME</span>
                      </>
                    ) : (
                      <>
                        <Download className="h-3.5 w-3.5 text-[#667085]" aria-hidden="true" />
                        <span>Download CNAME</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyHtml}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#D0D5DD] bg-white px-4 py-2.5 text-xs font-semibold text-[#344054] transition-colors hover:bg-[#F9FAFB] whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
                  >
                    {copiedHtml ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#1E3A8A]" aria-hidden="true" />
                        <span>Copied HTML</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#667085]" aria-hidden="true" />
                        <span>Copy HTML</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="border-t border-[#E4E7EC] pt-6">
                <h3 className="font-serif text-base font-medium text-[#111315]">
                  Hosting at {config.canonicalUrl}
                </h3>
                <ol className="mt-3 space-y-4 text-sm leading-relaxed text-[#475467]">
                  <li>
                    <span className="font-semibold text-[#111315]">1. Place the HTML file in your repository:</span>{' '}
                    Commit the downloaded file to <code className="font-mono text-xs text-[#111315]">privacy/index.html</code>{' '}
                    inside the repository serving <code className="font-mono text-xs text-[#111315]">{config.domain}</code>.
                    GitHub Pages automatically resolves <code className="font-mono text-xs text-[#111315]">/privacy</code> without showing <code className="font-mono text-xs text-[#111315]">.html</code>.
                  </li>
                  <li>
                    <span className="font-semibold text-[#111315]">2. Commit the CNAME file at repository root:</span>{' '}
                    Ensure a root <code className="font-mono text-xs text-[#111315]">CNAME</code> file contains{' '}
                    <code className="font-mono text-xs text-[#111315]">{config.domain}</code> and enable GitHub Pages under{' '}
                    <span className="font-medium text-[#111315]">Settings → Pages</span> with <span className="font-medium text-[#111315]">Enforce HTTPS</span> checked.
                  </li>
                  <li>
                    <span className="font-semibold text-[#111315]">3. Point subdomain DNS record:</span>{' '}
                    In your DNS dashboard (e.g. Cloudflare), create a <code className="font-mono text-xs text-[#111315]">CNAME</code>{' '}
                    record for <code className="font-mono text-xs text-[#111315]">loan</code> pointing to{' '}
                    <code className="font-mono text-xs text-[#111315]">&lt;your-github-username&gt;.github.io</code>.
                  </li>
                </ol>
              </div>

              <div className="rounded-lg border border-[#E4E7EC] bg-[#F9FAFB] p-4">
                <p className="text-xs font-semibold text-[#475467]">
                  Recommended Repository Layout
                </p>
                <pre className="mt-2 overflow-x-auto font-mono text-xs leading-6 text-[#111315]">
{`loan-site/
├── CNAME                 # ${config.domain}
├── index.html            # Main loan site landing page
└── privacy/
    └── index.html        # Downloaded privacy policy page`}
                </pre>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="cfg-owner" className="block text-xs font-medium text-[#475467]">
                    Owner / Publisher Name
                  </label>
                  <input
                    id="cfg-owner"
                    type="text"
                    value={config.ownerName}
                    onChange={(e) => updateField('ownerName', e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#D0D5DD] px-3 py-2 text-sm text-[#111315] focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
                  />
                </div>
                <div>
                  <label htmlFor="cfg-service" className="block text-xs font-medium text-[#475467]">
                    Service / App Name
                  </label>
                  <input
                    id="cfg-service"
                    type="text"
                    value={config.serviceName}
                    onChange={(e) => updateField('serviceName', e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#D0D5DD] px-3 py-2 text-sm text-[#111315] focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="cfg-domain" className="block text-xs font-medium text-[#475467]">
                    Domain
                  </label>
                  <input
                    id="cfg-domain"
                    type="text"
                    value={config.domain}
                    onChange={(e) => updateField('domain', e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#D0D5DD] px-3 py-2 font-mono text-xs text-[#111315] focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
                  />
                </div>
                <div>
                  <label htmlFor="cfg-email" className="block text-xs font-medium text-[#475467]">
                    Privacy Contact Email
                  </label>
                  <input
                    id="cfg-email"
                    type="email"
                    value={config.contactEmail}
                    onChange={(e) => updateField('contactEmail', e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#D0D5DD] px-3 py-2 text-sm text-[#111315] focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="cfg-url" className="block text-xs font-medium text-[#475467]">
                  Canonical Privacy URL
                </label>
                <input
                  id="cfg-url"
                  type="url"
                  value={config.canonicalUrl}
                  onChange={(e) => updateField('canonicalUrl', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#D0D5DD] px-3 py-2 font-mono text-xs text-[#111315] focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="cfg-effective" className="block text-xs font-medium text-[#475467]">
                    Effective Date
                  </label>
                  <input
                    id="cfg-effective"
                    type="text"
                    value={config.effectiveDate}
                    onChange={(e) => updateField('effectiveDate', e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#D0D5DD] px-3 py-2 text-sm text-[#111315] focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
                  />
                </div>
                <div>
                  <label htmlFor="cfg-updated" className="block text-xs font-medium text-[#475467]">
                    Last Updated
                  </label>
                  <input
                    id="cfg-updated"
                    type="text"
                    value={config.lastUpdated}
                    onChange={(e) => updateField('lastUpdated', e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#D0D5DD] px-3 py-2 text-sm text-[#111315] focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
                  />
                </div>
                <div>
                  <label htmlFor="cfg-version" className="block text-xs font-medium text-[#475467]">
                    Version
                  </label>
                  <input
                    id="cfg-version"
                    type="text"
                    value={config.version}
                    onChange={(e) => updateField('version', e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#D0D5DD] px-3 py-2 font-mono text-xs text-[#111315] focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="cfg-jurisdiction" className="block text-xs font-medium text-[#475467]">
                    Jurisdiction
                  </label>
                  <input
                    id="cfg-jurisdiction"
                    type="text"
                    value={config.jurisdiction}
                    onChange={(e) => updateField('jurisdiction', e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#D0D5DD] px-3 py-2 text-sm text-[#111315] focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
                  />
                </div>
                <div>
                  <label htmlFor="cfg-response" className="block text-xs font-medium text-[#475467]">
                    Response Timeframe
                  </label>
                  <input
                    id="cfg-response"
                    type="text"
                    value={config.responseDays}
                    onChange={(e) => updateField('responseDays', e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#D0D5DD] px-3 py-2 text-sm text-[#111315] focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
                  />
                </div>
              </div>

              <div className="border-t border-[#E4E7EC] pt-5 space-y-4">
                <div>
                  <p className="text-xs font-medium text-[#475467]">Data Storage Architecture</p>
                  <div className="mt-2 inline-flex items-center gap-1 rounded-lg bg-[#F2F4F7] p-1">
                    <button
                      type="button"
                      onClick={() => updateField('storageMode', 'local-only')}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        config.storageMode === 'local-only'
                          ? 'bg-white text-[#111315] shadow-xs'
                          : 'text-[#475467] hover:text-[#111315]'
                      }`}
                    >
                      Local Device Only
                    </button>
                    <button
                      type="button"
                      onClick={() => updateField('storageMode', 'optional-sync')}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        config.storageMode === 'optional-sync'
                          ? 'bg-white text-[#111315] shadow-xs'
                          : 'text-[#475467] hover:text-[#111315]'
                      }`}
                    >
                      Optional Cloud Sync
                    </button>
                  </div>
                </div>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.usesCloudflare}
                    onChange={(e) => updateField('usesCloudflare', e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-[#D0D5DD] accent-[#1E3A8A]"
                  />
                  <span className="text-sm text-[#344054]">
                    Include Cloudflare DNS &amp; TLS routing disclosure
                  </span>
                </label>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.includesMobileApp}
                    onChange={(e) => updateField('includesMobileApp', e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-[#D0D5DD] accent-[#1E3A8A]"
                  />
                  <span className="text-sm text-[#344054]">
                    Cover companion mobile or personal app builds
                  </span>
                </label>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.usesAnalytics}
                    onChange={(e) => updateField('usesAnalytics', e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-[#D0D5DD] accent-[#1E3A8A]"
                  />
                  <span className="text-sm text-[#344054]">
                    Disclose privacy-friendly, cookieless page analytics
                  </span>
                </label>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-[#E4E7EC] bg-[#F9FAFB] px-6 py-4">
          {isModified ? (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475467] hover:text-[#111315] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset to Defaults</span>
            </button>
          ) : (
            <span className="text-xs text-[#667085]">Changes save locally in your browser</span>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#D0D5DD] bg-white px-4 py-2 text-xs font-semibold text-[#111315] transition-colors hover:bg-[#F2F4F7] cursor-pointer min-h-[40px]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
