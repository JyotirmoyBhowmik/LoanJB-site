import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Smartphone,
  X,
} from 'lucide-react';
import { Language, UI_STRINGS } from '../data/i18n';
import {
  APP_SCREENSHOTS,
  AppScreenshot,
  CAPABILITY_MODULES,
  LOANJB_APP_ICON,
  ScreenshotCategory,
  VERIFIED_DATA_SOURCES,
} from '../data/loanjbData';
import { PolicyConfig } from '../data/policyConfig';
import { AppRoute } from './PolicyHeader';

interface LandingShowcaseProps {
  config: PolicyConfig;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onNavigate: (route: AppRoute, hash?: string) => void;
}

const FILTER_TABS: { id: ScreenshotCategory; label: string }[] = [
  { id: 'all', label: 'All Screens' },
  { id: 'loans', label: 'Loans & EMI' },
  { id: 'wealth', label: 'Wealth & Tax' },
  { id: 'transparency', label: 'Transparency' },
  { id: 'onboarding', label: 'Onboarding' },
];

export function LandingShowcase({
  config,
  lang,
  onChangeLang,
  onNavigate,
}: LandingShowcaseProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ScreenshotCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const t = UI_STRINGS[lang];

  const filteredScreenshots =
    selectedCategory === 'all'
      ? APP_SCREENSHOTS
      : APP_SCREENSHOTS.filter((item) => item.category === selectedCategory);

  const activeLightbox: AppScreenshot | null =
    lightboxIndex !== null && filteredScreenshots[lightboxIndex]
      ? filteredScreenshots[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredScreenshots.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredScreenshots.length) %
              filteredScreenshots.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredScreenshots.length]);

  const openShotById = (id: string) => {
    setSelectedCategory('all');
    const idx = APP_SCREENSHOTS.findIndex((s) => s.id === id);
    if (idx >= 0) setLightboxIndex(idx);
  };

  return (
    <div className="mx-auto max-w-6xl px-6 pt-10 pb-24 md:pt-14">
      {/* Language Switcher Row */}
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#DFE4DC] pb-4">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#535F57]">
          <span>Android App</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">Version {config.appVersion}</span>
          <span aria-hidden="true">·</span>
          <span>100% Offline-First</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono text-[#3D4A41]">{config.appPackage}</span>
        </div>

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
            English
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
      </div>

      {/* Asymmetric Editorial Hero */}
      <section className="grid grid-cols-1 gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-stretch lg:gap-12">
        <div className="flex flex-col justify-between py-1">
          <div>
            <div className="flex items-center gap-4">
              <img
                src={LOANJB_APP_ICON}
                alt="LoanJB Indian Rupee calculator app icon"
                width={56}
                height={56}
                decoding="async"
                fetchPriority="high"
                className="h-14 w-14 shrink-0 rounded-xl border border-[#DFE4DC] object-cover"
              />
              <div>
                <p className="font-serif text-base font-medium text-[#141A16]">
                  {config.serviceName}
                </p>
                <p className="text-xs text-[#535F57]">
                  Published independently by {config.ownerName}
                </p>
              </div>
            </div>

            <h1
              className="mt-6 max-w-xl font-serif font-medium tracking-tight text-[#141A16] text-balance"
              style={{
                fontSize: 'clamp(2.35rem, 4.1vw, 3.6rem)',
                lineHeight: 1.08,
              }}
            >
              {t.heroTitle}
            </h1>

            <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[#3D4A41] md:text-[17px]">
              {t.heroSubtitle}
            </p>

            {/* Primary Store Button (Coming soon until STORE_URL is set) + Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {config.storeUrl ? (
                <a
                  href={config.storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2D5A36] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#224729] whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <Smartphone className="h-4 w-4" aria-hidden="true" />
                  <span>{t.storeGetApp}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span
                  aria-label={t.storeComingSoon}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#C7D0C5] bg-[#EFF1EC] px-5 py-2.5 text-sm font-semibold text-[#3D4A41] whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <Smartphone className="h-4 w-4 text-[#2D5A36]" aria-hidden="true" />
                  <span>{t.storeComingSoon}</span>
                </span>
              )}

              <a
                href={config.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#CFD7CC] bg-white px-4 py-2.5 text-sm font-semibold text-[#141A16] transition-colors duration-150 hover:bg-[#EFF1EC] whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>{t.viewGithub}</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#535F57]" aria-hidden="true" />
              </a>

              <a
                href="/privacy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('privacy');
                }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2D5A36] hover:underline underline-offset-4 whitespace-nowrap shrink-0 min-h-[40px]"
              >
                <span>{t.readPrivacy}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <p className="mt-8 border-t border-[#DFE4DC] pt-4 text-xs leading-relaxed text-[#535F57]">
            {t.heroDisclaimer}
          </p>
        </div>

        {/* Real App Screenshot Showcase */}
        <div className="flex items-center justify-center rounded-xl border border-[#DFE4DC] bg-[#EFF1EC]/75 p-6 sm:p-8 lg:h-full">
          <div className="grid w-full max-w-md grid-cols-2 items-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={() => openShotById('home-loan-graph')}
              className="group relative overflow-hidden rounded-[22px] border border-[#CFD7CC] bg-white p-1.5 text-left shadow-sm transition-transform duration-200 hover:-translate-y-1 cursor-pointer"
              aria-label="Inspect Home Loan Analytics screenshot"
            >
              <img
                src="/assets/screenshots/home-loan-graph.webp"
                alt="LoanJB Home Loan EMI Analytics, Cost Breakdown donut chart, balance curve, and floating rate sensitivity table"
                width={540}
                height={1200}
                decoding="async"
                fetchPriority="high"
                className="h-auto w-full rounded-[16px] object-cover"
              />
            </button>

            <button
              type="button"
              onClick={() => openShotById('hub-loans')}
              className="group relative overflow-hidden rounded-[22px] border border-[#CFD7CC] bg-white p-1.5 text-left shadow-sm transition-transform duration-200 hover:-translate-y-1 cursor-pointer"
              aria-label="Inspect LoanJB Financial Hub screenshot"
            >
              <img
                src="/assets/screenshots/hub-loans.webp"
                alt="LoanJB Offline Financial Hub showing Wealth Planners, Loans and EMI suite, and Bank Deposits"
                width={540}
                height={1200}
                decoding="async"
                fetchPriority="high"
                className="h-auto w-full rounded-[16px] object-cover"
              />
            </button>
          </div>
        </div>
      </section>

      {/* 4-Column Quantitative Proof Strip */}
      <section aria-label="Core engineering metrics" className="mt-14">
        <dl className="grid grid-cols-1 border-y border-[#DFE4DC] sm:grid-cols-2 lg:grid-cols-4">
          <div className="py-6 lg:pr-6">
            <dt className="text-xs font-medium text-[#535F57]">
              Offline Calculators
            </dt>
            <dd className="mt-1.5 font-serif text-3xl font-medium text-[#141A16] tabular-nums">
              20+
            </dd>
            <dd className="mt-1 text-xs leading-relaxed text-[#3D4A41]">
              Loans, bank deposits, small savings, mutual funds, retirement &amp; Indian
              taxation.
            </dd>
          </div>

          <div className="border-t border-[#DFE4DC] py-6 sm:border-l sm:pl-6 lg:border-t-0 lg:pr-6">
            <dt className="text-xs font-medium text-[#535F57]">
              Amortization Precision
            </dt>
            <dd className="mt-1.5 font-mono text-2xl font-medium text-[#0F6E66] tabular-nums pt-1">
              ₹0.00
            </dd>
            <dd className="mt-1 text-xs leading-relaxed text-[#3D4A41]">
              Deterministic BigDecimal paise rounding across 360-month schedules.
            </dd>
          </div>

          <div className="border-t border-[#DFE4DC] py-6 lg:border-t-0 lg:border-l lg:px-6">
            <dt className="text-xs font-medium text-[#535F57]">
              Trackers, Ads &amp; Logins
            </dt>
            <dd className="mt-1.5 font-serif text-3xl font-medium text-[#141A16] tabular-nums">
              0
            </dd>
            <dd className="mt-1 text-xs leading-relaxed text-[#3D4A41]">
              All 14 Google Play Data Safety categories declared Not Collected.
            </dd>
          </div>

          <div className="border-t border-[#DFE4DC] py-6 sm:border-l sm:pl-6 lg:border-t-0">
            <dt className="text-xs font-medium text-[#535F57]">
              On-Device Encryption
            </dt>
            <dd className="mt-1.5 font-mono text-2xl font-medium text-[#141A16] tabular-nums pt-1">
              AES-256
            </dd>
            <dd className="mt-1 text-xs leading-relaxed text-[#3D4A41]">
              Android Keystore AES-256-GCM wrapper + PBKDF2-HMAC-SHA256 backups.
            </dd>
          </div>
        </dl>
      </section>

      {/* Capabilities Asymmetric Bento Grid */}
      <section id="capabilities" className="mt-20 scroll-mt-24">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#535F57]">
            Built for Indian Personal Finance
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#141A16] text-balance">
            Every rupee, rate reset, and tax slab modeled locally.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#3D4A41] md:text-base">
            From Indian Lakh/Crore formatting and floating Repo-linked Home Loans to
            Income-tax Act, 2025 regime comparisons—LoanJB replaces scattered
            ad-heavy web calculators with a single auditable Android workspace.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {CAPABILITY_MODULES.map((mod) => (
            <div
              key={mod.number}
              className={`rounded-xl border border-[#DFE4DC] bg-white p-6 md:p-7 ${
                mod.spanWide ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-medium text-[#2D5A36] tabular-nums">
                  {mod.number}.
                </span>
                <h3 className="font-serif text-xl font-medium text-[#141A16]">
                  {mod.title}
                </h3>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#3D4A41]">
                {mod.summary}
              </p>

              <ul className="mt-5 space-y-2 border-t border-[#EFF1EC] pt-4 text-sm text-[#232D26]">
                {mod.tools.map((tool) => (
                  <li key={tool} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#2D5A36]"
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{tool}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive App Screenshot Gallery */}
      <section id="screenshots" className="mt-24 scroll-mt-24">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#535F57]">
              Inside LoanJB v{config.appVersion}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#141A16] text-balance">
              Android App Tour
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#3D4A41]">
              Select any screen to inspect the full-resolution Android interface,
              charts, Indian loan categories, and verified data-source controls.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter app screenshots"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#EFF1EC] p-1 self-start md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const active = tab.id === selectedCategory;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(tab.id);
                    setLightboxIndex(null);
                  }}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'bg-white text-[#141A16] shadow-2xs'
                      : 'text-[#3D4A41] hover:text-[#141A16]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredScreenshots.map((shot, idx) => (
            <button
              key={shot.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#DFE4DC] bg-white text-left transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <div className="flex items-center justify-center border-b border-[#EFF1EC] bg-[#EFF1EC]/65 px-8 pt-6 pb-4">
                <div className="w-44 overflow-hidden rounded-[18px] border border-[#CFD7CC] bg-white p-1 shadow-2xs transition-transform duration-200 group-hover:scale-[1.02]">
                  <img
                    src={shot.src}
                    alt={`${shot.title} — LoanJB Android app screenshot`}
                    width={shot.width}
                    height={shot.height}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[9/20] h-auto w-full rounded-[13px] object-cover object-top"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2 text-xs text-[#535F57]">
                  <span>{shot.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate font-mono text-[11px] text-[#0F6E66]">
                    {shot.highlights}
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-lg font-medium text-[#141A16] group-hover:text-[#2D5A36] transition-colors">
                  {shot.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#3D4A41]">
                  {shot.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Transparent Benchmark Data Sources */}
      <section id="sources" className="mt-24 scroll-mt-24">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#535F57]">
            Versioned JSON Config Architecture
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#141A16] text-balance">
            No Hardcoded Rates. Every Benchmark Verified.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#3D4A41]">
            Every benchmark rate, government small-savings scheme, and income-tax slab
            in LoanJB is resolved from versioned JSON files with explicit verification
            dates and one-tap offline overrides under{' '}
            <span className="font-medium text-[#141A16]">Data &amp; Rates</span>.
          </p>
        </div>

        <div className="mt-8 divide-y divide-[#DFE4DC] rounded-xl border border-[#DFE4DC] bg-white">
          {VERIFIED_DATA_SOURCES.map((src) => (
            <div
              key={src.configFile}
              className="grid grid-cols-1 gap-4 p-6 lg:grid-cols-[1.1fr_1.4fr] lg:gap-10"
            >
              <div>
                <h3 className="font-serif text-lg font-medium text-[#141A16]">
                  {src.authority}
                </h3>
                <p className="mt-1 text-xs text-[#535F57]">
                  {src.organization}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[#0F6E66] tabular-nums">
                  <span>{src.verifiedAsOf}</span>
                  <span aria-hidden="true">·</span>
                  <span>{src.configFile}</span>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-[#3D4A41] lg:self-center">
                {src.benchmarks}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Privacy, Play Data Safety & Terms Routing Strip */}
      <section className="mt-24 rounded-xl border border-[#DFE4DC] bg-white p-8 md:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <p className="text-xs font-medium text-[#535F57]">
              Documentation &amp; Google Play Compliance
            </p>
            <h2 className="mt-2 font-serif text-2xl font-medium tracking-tight text-[#141A16] md:text-3xl text-balance">
              Built for Complete On-Device Privacy.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#3D4A41]">
              Inspect our full Privacy Policy published at{' '}
              <span className="font-mono text-xs text-[#141A16]">
                {config.canonicalUrl}
              </span>
              , our 14-category Google Play Data Safety declaration, and our Terms of
              Use &amp; Financial Disclaimers.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('privacy');
              }}
              className="flex items-center justify-between rounded-lg bg-[#2D5A36] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#224729]"
            >
              <span>Read Privacy Policy (/privacy)</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <div className="grid grid-cols-2 gap-3">
              <a
                href="/data-safety"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('data-safety');
                }}
                className="flex items-center justify-between rounded-lg border border-[#CFD7CC] bg-[#F8F8F5] px-4 py-2.5 text-xs font-semibold text-[#141A16] transition-colors hover:bg-[#EFF1EC]"
              >
                <span>Play Data Safety</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#535F57]" aria-hidden="true" />
              </a>
              <a
                href="/terms"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('terms');
                }}
                className="flex items-center justify-between rounded-lg border border-[#CFD7CC] bg-[#F8F8F5] px-4 py-2.5 text-xs font-semibold text-[#141A16] transition-colors hover:bg-[#EFF1EC]"
              >
                <span>Terms &amp; Disclaimers</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#535F57]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Screenshots */}
      {activeLightbox && lightboxIndex !== null && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#141A16]/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-hidden rounded-xl border border-[#DFE4DC] bg-white shadow-2xl md:grid-cols-[minmax(0,340px)_1fr]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-center bg-[#EFF1EC] p-6">
              <img
                src={activeLightbox.src}
                alt={activeLightbox.title}
                width={activeLightbox.width}
                height={activeLightbox.height}
                decoding="async"
                className="max-h-[75vh] w-auto rounded-2xl border border-[#CFD7CC] shadow-sm"
              />
            </div>

            <div className="flex flex-col justify-between p-6 md:p-8">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="text-xs text-[#535F57]">
                    <span>{activeLightbox.categoryLabel}</span>
                    <span className="mx-2" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-mono tabular-nums">
                      {lightboxIndex + 1} / {filteredScreenshots.length}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(null)}
                    aria-label="Close screenshot preview"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#535F57] hover:bg-[#EFF1EC] hover:text-[#141A16] cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <h3 className="mt-4 font-serif text-2xl font-medium text-[#141A16]">
                  {activeLightbox.title}
                </h3>
                <p className="mt-2 font-mono text-xs text-[#0F6E66]">
                  {activeLightbox.highlights}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#3D4A41]">
                  {activeLightbox.caption}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[#DFE4DC] pt-4">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredScreenshots.length) %
                        filteredScreenshots.length
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#CFD7CC] px-3.5 py-2 text-xs font-semibold text-[#141A16] hover:bg-[#F8F8F5] cursor-pointer min-h-[40px]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex + 1) % filteredScreenshots.length
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#CFD7CC] px-3.5 py-2 text-xs font-semibold text-[#141A16] hover:bg-[#F8F8F5] cursor-pointer min-h-[40px]"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
