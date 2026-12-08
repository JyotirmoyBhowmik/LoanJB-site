import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Printer } from 'lucide-react';
import { Language, UI_STRINGS } from '../data/i18n';
import {
  PLAY_DATA_SAFETY_CATEGORIES,
  PLAY_DATA_SAFETY_SUMMARY,
  TERMS_SECTIONS,
} from '../data/loanjbData';
import {
  PolicyConfig,
  buildPolicySections,
  getSummaryCommitments,
} from '../data/policyConfig';
import { ContactRequestCard } from './ContactRequestCard';
import { AppRoute } from './PolicyHeader';

interface LegalDocumentViewProps {
  activeTab: Extract<AppRoute, 'privacy' | 'data-safety' | 'terms'>;
  config: PolicyConfig;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onNavigate: (route: AppRoute) => void;
}

type ReadingMode = 'full' | 'summary';

export function LegalDocumentView({
  activeTab,
  config,
  lang,
  onChangeLang,
  onNavigate,
}: LegalDocumentViewProps) {
  const [readingMode, setReadingMode] = useState<ReadingMode>('full');
  const [activeSectionId, setActiveSectionId] =
    useState<string>('offline-no-account');
  const [copiedUrl, setCopiedUrl] = useState(false);
  const t = UI_STRINGS[lang];

  const sections = useMemo(() => buildPolicySections(config), [config]);
  const commitments = useMemo(() => getSummaryCommitments(), []);

  useEffect(() => {
    if (activeTab !== 'privacy') return;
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
  }, [sections, activeTab]);

  const currentUrl =
    activeTab === 'privacy'
      ? config.canonicalUrl
      : activeTab === 'data-safety'
      ? `https://${config.domain}/data-safety`
      : `https://${config.domain}/terms`;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2200);
    } catch {
      setCopiedUrl(false);
    }
  };

  return (
    <div className="print-full mx-auto max-w-6xl px-6 pt-10 pb-24 md:pt-14">
      {/* Legal Document Sub-Navigation */}
      <div className="no-print mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#DFE4DC] pb-4">
        <div
          role="tablist"
          aria-label="Legal and compliance documents"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#EFF1EC] p-1"
        >
          <a
            href="/privacy"
            role="tab"
            aria-selected={activeTab === 'privacy'}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('privacy');
            }}
            className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
              activeTab === 'privacy'
                ? 'bg-white text-[#141A16] shadow-2xs'
                : 'text-[#3D4A41] hover:text-[#141A16]'
            }`}
          >
            Privacy Policy
          </a>
          <a
            href="/data-safety"
            role="tab"
            aria-selected={activeTab === 'data-safety'}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('data-safety');
            }}
            className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
              activeTab === 'data-safety'
                ? 'bg-white text-[#141A16] shadow-2xs'
                : 'text-[#3D4A41] hover:text-[#141A16]'
            }`}
          >
            Play Data Safety
          </a>
          <a
            href="/terms"
            role="tab"
            aria-selected={activeTab === 'terms'}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('terms');
            }}
            className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
              activeTab === 'terms'
                ? 'bg-white text-[#141A16] shadow-2xs'
                : 'text-[#3D4A41] hover:text-[#141A16]'
            }`}
          >
            Terms &amp; Disclaimers
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center gap-1 rounded-lg bg-[#EFF1EC] p-1"
          >
            <button
              type="button"
              aria-pressed={lang === 'en'}
              onClick={() => onChangeLang('en')}
              className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-white text-[#141A16] shadow-2xs'
                  : 'text-[#3D4A41] hover:text-[#141A16]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              aria-pressed={lang === 'hi'}
              onClick={() => onChangeLang('hi')}
              className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                lang === 'hi'
                  ? 'bg-white text-[#141A16] shadow-2xs'
                  : 'text-[#3D4A41] hover:text-[#141A16]'
              }`}
            >
              हिन्दी
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopyUrl}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#CFD7CC] bg-white px-3 py-2 text-xs font-medium text-[#232D26] hover:bg-[#F8F8F5] cursor-pointer min-h-[38px]"
          >
            {copiedUrl ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#2D5A36]" aria-hidden="true" />
                <span className="text-[#2D5A36]">Copied URL</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#535F57]" aria-hidden="true" />
                <span>Copy Link</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#CFD7CC] bg-white px-3 py-2 text-xs font-medium text-[#232D26] hover:bg-[#F8F8F5] cursor-pointer min-h-[38px]"
          >
            <Printer className="h-3.5 w-3.5 text-[#535F57]" aria-hidden="true" />
            <span>Print / PDF</span>
          </button>
        </div>
      </div>

      {lang === 'hi' && t.hindiLegalNote && (
        <p className="mb-8 rounded-lg border border-[#DFE4DC] bg-white px-4 py-3 text-xs leading-relaxed text-[#3D4A41]">
          {t.hindiLegalNote}
        </p>
      )}

      {/* TAB 1: PRIVACY POLICY */}
      {activeTab === 'privacy' && (
        <>
          <section className="pb-10">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#535F57]">
              <span>LoanJB Privacy Notice</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">App version {config.appVersion}</span>
              <span aria-hidden="true">·</span>
              <span>Last updated {config.lastUpdated}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[#3D4A41]">{config.appPackage}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[#3D4A41]">{config.canonicalUrl}</span>
            </div>

            <h1
              className="mt-4 max-w-3xl font-serif font-medium tracking-tight text-[#141A16] text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.4rem)', lineHeight: 1.08 }}
            >
              {t.privacyTitle}
            </h1>

            <p className="mt-5 max-w-[68ch] text-base leading-relaxed text-[#3D4A41] md:text-lg">
              {t.privacyLead}
            </p>
          </section>

          <section aria-label="Privacy commitments summary">
            <dl className="grid grid-cols-1 border-y border-[#DFE4DC] sm:grid-cols-2 lg:grid-cols-4">
              {commitments.map((item, idx) => (
                <div
                  key={item.label}
                  className={`py-6 ${
                    idx > 0 ? 'border-t border-[#DFE4DC] lg:border-t-0' : ''
                  } ${idx % 2 === 1 ? 'sm:border-l sm:pl-6 lg:border-l' : ''} ${
                    idx > 0 ? 'lg:border-l lg:border-[#DFE4DC] lg:pl-6' : ''
                  } ${idx < commitments.length - 1 ? 'lg:pr-6' : ''}`}
                >
                  <dt className="text-xs font-medium text-[#535F57]">{item.label}</dt>
                  <dd className="mt-1.5 font-serif text-base font-medium text-[#141A16]">
                    {item.headline}
                  </dd>
                  <dd className="mt-1.5 text-sm leading-relaxed text-[#3D4A41]">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[232px_minmax(0,1fr)] lg:gap-14">
            <aside
              aria-label="Table of contents"
              className="no-print lg:sticky lg:top-24 lg:self-start"
            >
              <div className="mb-7">
                <p className="text-xs font-medium text-[#535F57]">Reading View</p>
                <div
                  role="tablist"
                  aria-label="Reading mode"
                  className="mt-2 grid grid-cols-2 gap-1 rounded-lg bg-[#EFF1EC] p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={readingMode === 'full'}
                    onClick={() => setReadingMode('full')}
                    className={`whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      readingMode === 'full'
                        ? 'bg-white text-[#141A16] shadow-2xs'
                        : 'text-[#3D4A41] hover:text-[#141A16]'
                    }`}
                  >
                    Full Policy
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={readingMode === 'summary'}
                    onClick={() => setReadingMode('summary')}
                    className={`whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      readingMode === 'summary'
                        ? 'bg-white text-[#141A16] shadow-2xs'
                        : 'text-[#3D4A41] hover:text-[#141A16]'
                    }`}
                  >
                    Plain English
                  </button>
                </div>
              </div>

              <nav aria-label="Policy sections">
                <p className="text-xs font-medium text-[#535F57]">Contents</p>
                <ol className="mt-3 space-y-1">
                  {sections.map((section) => {
                    const isActive = activeSectionId === section.id;
                    return (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className={`flex items-baseline gap-2.5 rounded-md px-2 py-1.5 text-sm transition-colors ${
                            isActive
                              ? 'bg-white font-medium text-[#2D5A36] shadow-2xs ring-1 ring-[#DFE4DC]'
                              : 'text-[#3D4A41] hover:text-[#141A16]'
                          }`}
                        >
                          <span
                            className={`font-mono text-xs tabular-nums ${
                              isActive ? 'text-[#2D5A36]' : 'text-[#535F57]'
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
            </aside>

            <article className="space-y-12">
              {sections.map((section, sectionIndex) => (
                <section
                  key={section.id}
                  id={section.id}
                  className={`scroll-mt-24 pb-12 ${
                    sectionIndex < sections.length - 1
                      ? 'border-b border-[#DFE4DC]'
                      : 'pb-0'
                  }`}
                >
                  <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,68ch)_210px] xl:gap-10">
                    <div>
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-sm font-medium text-[#2D5A36] tabular-nums">
                          {section.number}.
                        </span>
                        <h2 className="font-serif text-2xl font-medium tracking-tight text-[#141A16]">
                          {section.title}
                        </h2>
                      </div>

                      {readingMode === 'summary' ? (
                        <div className="mt-4 rounded-xl border border-[#DFE4DC] bg-white p-5">
                          <p className="text-xs font-medium text-[#535F57]">
                            Plain-English Summary
                          </p>
                          <p className="mt-2 text-[15px] leading-7 text-[#141A16]">
                            {section.plainSummary}
                          </p>
                          <button
                            type="button"
                            onClick={() => setReadingMode('full')}
                            className="mt-3 text-xs font-semibold text-[#2D5A36] hover:underline underline-offset-4 cursor-pointer"
                          >
                            Read full clause text
                          </button>
                        </div>
                      ) : (
                        <div className="mt-4 space-y-4 text-[15.5px] leading-[1.75] text-[#232D26]">
                          {section.paragraphs.map((paragraph, pIdx) => (
                            <p
                              key={pIdx}
                              className={
                                sectionIndex === 0 && pIdx === 0
                                  ? 'editorial-dropcap'
                                  : undefined
                              }
                            >
                              {paragraph}
                            </p>
                          ))}

                          {section.bullets && (
                            <ul className="mt-3 space-y-2.5 pl-5 list-disc marker:text-[#535F57]">
                              {section.bullets.map((bullet, bIdx) => (
                                <li key={bIdx} className="pl-1">
                                  {bullet}
                                </li>
                              ))}
                            </ul>
                          )}

                          {section.table && (
                            <div className="mt-6 overflow-x-auto rounded-xl border border-[#DFE4DC] bg-white">
                              <table className="w-full border-collapse text-left text-sm">
                                <thead>
                                  <tr className="border-b border-[#DFE4DC] bg-[#F8F8F5] text-xs font-semibold text-[#3D4A41]">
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
                                      Storage / Retention
                                    </th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-[#DFE4DC]">
                                  {section.table.map((row) => (
                                    <tr key={row.category} className="align-top">
                                      <td className="px-4 py-3.5 font-medium text-[#141A16]">
                                        {row.category}
                                      </td>
                                      <td className="px-4 py-3.5 text-[#3D4A41]">
                                        {row.examples}
                                      </td>
                                      <td className="px-4 py-3.5 text-[#3D4A41]">
                                        {row.purpose}
                                      </td>
                                      <td className="px-4 py-3.5 font-mono text-xs text-[#3D4A41] tabular-nums">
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

                      {section.id === 'contact' && (
                        <ContactRequestCard config={config} />
                      )}
                    </div>

                    <aside
                      aria-label={`${section.title} note`}
                      className="border-t border-[#DFE4DC] pt-3 xl:mt-1.5"
                    >
                      <p className="text-xs font-semibold text-[#141A16]">
                        {section.marginNoteTitle}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#535F57]">
                        {section.marginNoteBody}
                      </p>
                    </aside>
                  </div>
                </section>
              ))}
            </article>
          </div>
        </>
      )}

      {/* TAB 2: GOOGLE PLAY DATA SAFETY */}
      {activeTab === 'data-safety' && (
        <div className="space-y-12">
          <section className="border-b border-[#DFE4DC] pb-10">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#535F57]">
              <span>Google Play Data Safety Declaration</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">App version {config.appVersion}</span>
              <span aria-hidden="true">·</span>
              <span>Last updated {config.lastUpdated}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[#3D4A41]">{config.appPackage}</span>
            </div>

            <h1
              className="mt-4 max-w-3xl font-serif font-medium tracking-tight text-[#141A16] text-balance"
              style={{ fontSize: 'clamp(2.15rem, 3.8vw, 3.2rem)', lineHeight: 1.08 }}
            >
              {t.dataSafetyTitle}
            </h1>

            <p className="mt-4 max-w-[68ch] text-base leading-relaxed text-[#3D4A41]">
              Official Data Safety disclosure mirroring our Google Play Console
              declaration and{' '}
              <span className="font-mono text-xs text-[#141A16]">
                PLAY_DATA_SAFETY.md
              </span>{' '}
              in the LoanJB Android repository for app version {config.appVersion}.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-medium text-[#141A16]">
              01. Console Questionnaire Summary
            </h2>
            <div className="mt-5 divide-y divide-[#DFE4DC] rounded-xl border border-[#DFE4DC] bg-white">
              {PLAY_DATA_SAFETY_SUMMARY.map((item) => (
                <div
                  key={item.question}
                  className="grid grid-cols-1 gap-4 p-6 lg:grid-cols-[1fr_200px_1.3fr] lg:gap-8"
                >
                  <p className="text-sm font-medium text-[#141A16]">
                    {item.question}
                  </p>
                  <p className="font-mono text-xs font-medium text-[#0F6E66]">
                    {item.answer}
                  </p>
                  <p className="text-sm leading-relaxed text-[#3D4A41]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-medium text-[#141A16]">
              02. Category-by-Category Disclosure (All 14 Categories)
            </h2>
            <div className="mt-5 overflow-x-auto rounded-xl border border-[#DFE4DC] bg-white">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#DFE4DC] bg-[#F8F8F5] text-xs font-semibold text-[#3D4A41]">
                    <th scope="col" className="px-5 py-3.5">
                      Google Play Data Category
                    </th>
                    <th scope="col" className="px-5 py-3.5">
                      Collected
                    </th>
                    <th scope="col" className="px-5 py-3.5">
                      Shared
                    </th>
                    <th scope="col" className="px-5 py-3.5">
                      Technical Verification
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DFE4DC]">
                  {PLAY_DATA_SAFETY_CATEGORIES.map((row) => (
                    <tr key={row.category} className="align-top">
                      <td className="px-5 py-4 font-medium text-[#141A16]">
                        {row.category}
                      </td>
                      <td className="px-5 py-4 font-mono text-xs text-[#0F6E66] whitespace-nowrap">
                        {row.collected}
                      </td>
                      <td className="px-5 py-4 font-mono text-xs text-[#0F6E66] whitespace-nowrap">
                        {row.shared}
                      </td>
                      <td className="px-5 py-4 text-[#3D4A41]">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-medium text-[#141A16]">
              03. On-Device Security &amp; Auto Backup Safeguards
            </h2>
            <dl className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-[#DFE4DC] bg-white p-6">
                <dt className="font-serif text-base font-medium text-[#141A16]">
                  AES-256-GCM Encrypted Backups
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-[#3D4A41]">
                  User-exported <span className="font-mono text-xs text-[#141A16]">.enc</span>{' '}
                  backup files are encrypted locally via{' '}
                  <span className="font-mono text-xs text-[#141A16]">
                    BackupCryptoEngine
                  </span>{' '}
                  using PBKDF2-HMAC-SHA256, random 128-bit salt, random 96-bit IV, and
                  AES-256-GCM authenticated encryption.
                </dd>
              </div>
              <div className="rounded-xl border border-[#DFE4DC] bg-white p-6">
                <dt className="font-serif text-base font-medium text-[#141A16]">
                  Android Keystore AES-256-GCM Wrapper
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-[#3D4A41]">
                  Optional user-supplied market API keys and App Lock PIN hashes are
                  encrypted on-device using a dedicated{' '}
                  <span className="font-mono text-xs text-[#141A16]">
                    Android Keystore AES-256-GCM wrapper
                  </span>{' '}
                  backed by hardware security keys where supported.
                </dd>
              </div>
              <div className="rounded-xl border border-[#DFE4DC] bg-white p-6">
                <dt className="font-serif text-base font-medium text-[#141A16]">
                  Cloud Auto-Backup Exclusion
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-[#3D4A41]">
                  <span className="font-mono text-xs text-[#141A16]">backup_rules.xml</span>{' '}
                  and{' '}
                  <span className="font-mono text-xs text-[#141A16]">
                    data_extraction_rules.xml
                  </span>{' '}
                  explicitly exclude <span className="font-mono text-xs">loanjb_database*</span>{' '}
                  and <span className="font-mono text-xs">loanjb_secure_prefs.xml</span> from
                  Google Drive auto-backups and device transfers.
                </dd>
              </div>
              <div className="rounded-xl border border-[#DFE4DC] bg-white p-6">
                <dt className="font-serif text-base font-medium text-[#141A16]">
                  Biometric &amp; Screenshot Protection
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-[#3D4A41]">
                  Optional <span className="font-mono text-xs text-[#141A16]">BiometricPrompt</span>{' '}
                  + 4-digit PIN lock and{' '}
                  <span className="font-mono text-xs text-[#141A16]">FLAG_SECURE</span>{' '}
                  screenshot prevention can be toggled anytime under Profile → Privacy &amp;
                  Security.
                </dd>
              </div>
            </dl>
          </section>
        </div>
      )}

      {/* TAB 3: TERMS & DISCLAIMERS */}
      {activeTab === 'terms' && (
        <div className="space-y-12">
          <section className="border-b border-[#DFE4DC] pb-10">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#535F57]">
              <span>Terms of Use &amp; Financial Disclaimer</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">App version {config.appVersion}</span>
              <span aria-hidden="true">·</span>
              <span>Last updated {config.lastUpdated}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[#3D4A41]">{config.appPackage}</span>
            </div>

            <h1
              className="mt-4 max-w-3xl font-serif font-medium tracking-tight text-[#141A16] text-balance"
              style={{ fontSize: 'clamp(2.15rem, 3.8vw, 3.2rem)', lineHeight: 1.08 }}
            >
              {t.termsTitle}
            </h1>

            <p className="mt-4 max-w-[68ch] text-base leading-relaxed text-[#3D4A41]">
              Plain-language terms governing the use of {config.serviceName} (app version{' '}
              {config.appVersion}) and this documentation website. By installing or using
              LoanJB, you agree to the terms below.
            </p>
          </section>

          <article className="max-w-[70ch] space-y-10">
            {TERMS_SECTIONS.map((sec, idx) => (
              <section
                key={sec.number}
                className={
                  idx < TERMS_SECTIONS.length - 1
                    ? 'border-b border-[#DFE4DC] pb-10'
                    : ''
                }
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-sm font-medium text-[#2D5A36] tabular-nums">
                    {sec.number}.
                  </span>
                  <h2 className="font-serif text-2xl font-medium text-[#141A16]">
                    {sec.title}
                  </h2>
                </div>
                <div className="mt-4 space-y-4 text-[15.5px] leading-[1.75] text-[#232D26]">
                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                  {sec.bullets && (
                    <ul className="space-y-2.5 pl-5 list-disc marker:text-[#535F57]">
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="pl-1">
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </article>
        </div>
      )}
    </div>
  );
}
