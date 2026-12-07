import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Printer } from 'lucide-react';
import { ContactRequestCard } from './components/ContactRequestCard';
import { CustomizeDrawer } from './components/CustomizeDrawer';
import { PolicyHeader } from './components/PolicyHeader';
import {
  DEFAULT_POLICY_CONFIG,
  PolicyConfig,
  buildPolicySections,
  getSummaryCommitments,
} from './data/policyConfig';

const STORAGE_KEY = 'jyotirmoyb_privacy_policy_config_v1';

type ReadingMode = 'full' | 'summary';

function loadInitialConfig(): PolicyConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_POLICY_CONFIG;
    const parsed = JSON.parse(raw) as Partial<PolicyConfig>;
    return { ...DEFAULT_POLICY_CONFIG, ...parsed };
  } catch {
    return DEFAULT_POLICY_CONFIG;
  }
}

export default function App() {
  const [config, setConfig] = useState<PolicyConfig>(loadInitialConfig);
  const [readingMode, setReadingMode] = useState<ReadingMode>('full');
  const [activeSectionId, setActiveSectionId] = useState<string>('overview');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const sections = useMemo(() => buildPolicySections(config), [config]);
  const commitments = useMemo(() => getSummaryCommitments(config), [config]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [config]);

  useEffect(() => {
    document.title = `Privacy Policy — ${config.domain}`;
  }, [config.domain]);

  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-96px 0px -65% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  const handleCopyCanonicalUrl = async () => {
    try {
      await navigator.clipboard.writeText(config.canonicalUrl);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2200);
    } catch {
      setCopiedUrl(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    setConfig(DEFAULT_POLICY_CONFIG);
  };

  return (
    <div id="top" className="min-h-screen bg-[#F9FAFB] text-[#111315]">
      <PolicyHeader
        domain={config.domain}
        onOpenCustomize={() => setIsDrawerOpen(true)}
      />

      <main className="print-full mx-auto max-w-6xl px-6 pt-12 pb-24 md:pt-16">
        {/* Document Header Monograph */}
        <section className="pb-10">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#667085]">
            <span>Personal Privacy Notice</span>
            <span aria-hidden="true">·</span>
            <span>Effective {config.effectiveDate}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Version {config.version}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-[#475467]">{config.canonicalUrl}</span>
          </div>

          <h1
            className="mt-4 max-w-3xl font-serif font-medium tracking-tight text-[#111315] text-balance"
            style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', lineHeight: 1.08 }}
          >
            Privacy Policy
          </h1>

          <p className="mt-5 max-w-[68ch] text-base leading-relaxed text-[#475467] md:text-lg">
            A clear account of how personal and financial calculation data is handled across{' '}
            <span className="font-medium text-[#111315]">{config.serviceName}</span> (
            <span className="font-mono text-sm text-[#111315]">{config.domain}</span>), operated
            independently by {config.ownerName}.
          </p>
        </section>

        {/* At-a-Glance Commitments Definition Strip */}
        <section id="summary" aria-label="Privacy commitments summary" className="scroll-mt-24">
          <dl className="grid grid-cols-1 border-y border-[#E4E7EC] sm:grid-cols-2 lg:grid-cols-4">
            {commitments.map((item, idx) => (
              <div
                key={item.label}
                className={`py-6 ${
                  idx > 0 ? 'border-t border-[#E4E7EC] lg:border-t-0' : ''
                } ${idx % 2 === 1 ? 'sm:border-l sm:pl-6 lg:border-l' : ''} ${
                  idx > 0 ? 'lg:border-l lg:border-[#E4E7EC] lg:pl-6' : ''
                } ${idx < commitments.length - 1 ? 'lg:pr-6' : ''}`}
              >
                <dt className="text-xs font-medium text-[#667085]">{item.label}</dt>
                <dd className="mt-1.5 font-serif text-base font-medium text-[#111315]">
                  {item.headline}
                </dd>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#475467]">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Asymmetric Editorial Reading Canvas */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[232px_minmax(0,1fr)] lg:gap-14">
          {/* Sticky Left Navigation & Document Controls */}
          <aside
            aria-label="Table of contents and document controls"
            className="no-print lg:sticky lg:top-24 lg:self-start"
          >
            {/* Interactive Reading Mode Toggle */}
            <div className="mb-7">
              <p className="text-xs font-medium text-[#667085]">Reading View</p>
              <div
                role="tablist"
                aria-label="Reading mode"
                className="mt-2 grid grid-cols-2 gap-1 rounded-lg bg-[#F2F4F7] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={readingMode === 'full'}
                  onClick={() => setReadingMode('full')}
                  className={`whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                    readingMode === 'full'
                      ? 'bg-white text-[#111315] shadow-xs'
                      : 'text-[#475467] hover:text-[#111315]'
                  }`}
                >
                  Full Policy
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={readingMode === 'summary'}
                  onClick={() => setReadingMode('summary')}
                  className={`whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                    readingMode === 'summary'
                      ? 'bg-white text-[#111315] shadow-xs'
                      : 'text-[#475467] hover:text-[#111315]'
                  }`}
                >
                  Plain English
                </button>
              </div>
            </div>

            <nav aria-label="Policy sections">
              <p className="text-xs font-medium text-[#667085]">Contents</p>
              <ol className="mt-3 space-y-1">
                {sections.map((section) => {
                  const isActive = activeSectionId === section.id;
                  return (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className={`flex items-baseline gap-2.5 rounded-md px-2 py-1.5 text-sm transition-colors duration-150 ${
                          isActive
                            ? 'bg-white font-medium text-[#1E3A8A] shadow-2xs ring-1 ring-[#E4E7EC]'
                            : 'text-[#475467] hover:text-[#111315]'
                        }`}
                      >
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            isActive ? 'text-[#1E3A8A]' : 'text-[#98A2B3]'
                          }`}
                        >
                          {section.number}
                        </span>
                        <span className="truncate">{section.navLabel}</span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            </nav>

            <div className="mt-7 space-y-2 border-t border-[#E4E7EC] pt-5">
              <button
                type="button"
                onClick={handlePrint}
                className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-xs font-medium text-[#475467] transition-colors hover:bg-[#F2F4F7] hover:text-[#111315] cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5 text-[#667085]" aria-hidden="true" />
                <span>Print or Save PDF</span>
              </button>

              <button
                type="button"
                onClick={handleCopyCanonicalUrl}
                className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-xs font-medium text-[#475467] transition-colors hover:bg-[#F2F4F7] hover:text-[#111315] cursor-pointer"
              >
                {copiedUrl ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#1E3A8A]" aria-hidden="true" />
                    <span className="text-[#1E3A8A]">Copied Canonical URL</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#667085]" aria-hidden="true" />
                    <span>Copy Policy URL</span>
                  </>
                )}
              </button>
            </div>
          </aside>

          {/* Main Policy Prose + Editorial Margin Notes */}
          <article className="space-y-12">
            {sections.map((section, sectionIndex) => (
              <section
                key={section.id}
                id={section.id}
                className={`scroll-mt-24 pb-12 ${
                  sectionIndex < sections.length - 1 ? 'border-b border-[#E4E7EC]' : 'pb-0'
                }`}
              >
                <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,68ch)_210px] xl:gap-10">
                  <div>
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-sm font-medium text-[#1E3A8A] tabular-nums">
                        {section.number}.
                      </span>
                      <h2 className="font-serif text-2xl font-medium tracking-tight text-[#111315]">
                        {section.title}
                      </h2>
                    </div>

                    {readingMode === 'summary' ? (
                      <div className="mt-4 rounded-lg border border-[#E4E7EC] bg-white p-5">
                        <p className="text-xs font-medium text-[#667085]">Plain-English Summary</p>
                        <p className="mt-2 text-[15px] leading-7 text-[#111315]">
                          {section.plainSummary}
                        </p>
                        <button
                          type="button"
                          onClick={() => setReadingMode('full')}
                          className="mt-3 text-xs font-semibold text-[#1E3A8A] hover:underline underline-offset-4 cursor-pointer"
                        >
                          Read full clause text
                        </button>
                      </div>
                    ) : (
                      <div className="mt-4 space-y-4 text-[15.5px] leading-[1.75] text-[#27303F]">
                        {section.paragraphs.map((paragraph, pIdx) => (
                          <p
                            key={pIdx}
                            className={
                              sectionIndex === 0 && pIdx === 0 ? 'editorial-dropcap' : undefined
                            }
                          >
                            {paragraph}
                          </p>
                        ))}

                        {section.bullets && (
                          <ul className="mt-3 space-y-2.5 pl-5 list-disc marker:text-[#98A2B3]">
                            {section.bullets.map((bullet, bIdx) => (
                              <li key={bIdx} className="pl-1">
                                {bullet}
                              </li>
                            ))}
                          </ul>
                        )}

                        {section.table && (
                          <div className="mt-6 overflow-x-auto rounded-lg border border-[#E4E7EC] bg-white">
                            <table className="w-full border-collapse text-left text-sm">
                              <thead>
                                <tr className="border-b border-[#E4E7EC] bg-[#F8FAFC] text-xs font-semibold text-[#475467]">
                                  <th scope="col" className="px-4 py-3">
                                    Category
                                  </th>
                                  <th scope="col" className="px-4 py-3">
                                    Examples
                                  </th>
                                  <th scope="col" className="px-4 py-3">
                                    Purpose
                                  </th>
                                  <th scope="col" className="px-4 py-3">
                                    Retention
                                  </th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#E4E7EC]">
                                {section.table.map((row) => (
                                  <tr key={row.category} className="align-top">
                                    <td className="px-4 py-3.5 font-medium text-[#111315]">
                                      {row.category}
                                    </td>
                                    <td className="px-4 py-3.5 text-[#475467]">
                                      {row.examples}
                                    </td>
                                    <td className="px-4 py-3.5 text-[#475467]">
                                      {row.purpose}
                                    </td>
                                    <td className="px-4 py-3.5 font-mono text-xs text-[#475467] tabular-nums">
                                      {row.retention}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </div>
                    )}

                    {section.id === 'contact' && <ContactRequestCard config={config} />}
                  </div>

                  {/* Aligned Editorial Margin Note */}
                  <aside
                    aria-label={`${section.title} note`}
                    className="border-t border-[#E4E7EC] pt-3 xl:mt-1.5"
                  >
                    <p className="text-xs font-semibold text-[#111315]">
                      {section.marginNoteTitle}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#667085]">
                      {section.marginNoteBody}
                    </p>
                  </aside>
                </div>
              </section>
            ))}
          </article>
        </div>
      </main>

      <footer className="border-t border-[#E4E7EC] bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-xs text-[#667085] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>
              &copy; {new Date().getFullYear()} {config.ownerName}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-[#475467]">{config.domain}</span>
            <span aria-hidden="true">·</span>
            <span>Last updated {config.lastUpdated}</span>
          </div>

          <div className="no-print flex items-center gap-5">
            <a
              href={`mailto:${config.contactEmail}`}
              className="font-medium text-[#475467] hover:text-[#111315] hover:underline underline-offset-4"
            >
              {config.contactEmail}
            </a>
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="font-medium text-[#1E3A8A] hover:underline underline-offset-4 cursor-pointer"
            >
              Export for GitHub Pages
            </button>
          </div>
        </div>
      </footer>

      <CustomizeDrawer
        isOpen={isDrawerOpen}
        config={config}
        onChange={setConfig}
        onReset={handleReset}
        onClose={() => setIsDrawerOpen(false)}
      />
    </div>
  );
}
