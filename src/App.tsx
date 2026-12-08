import { useCallback, useEffect, useState } from 'react';
import { LandingShowcase } from './components/LandingShowcase';
import { LegalDocumentView } from './components/LegalDocumentView';
import { AppRoute, PolicyHeader } from './components/PolicyHeader';
import { Language, UI_STRINGS } from './data/i18n';
import { POLICY_CONFIG } from './data/policyConfig';

interface AppProps {
  initialRoute?: AppRoute;
}

function resolveRouteFromLocation(): AppRoute {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();

  if (path.endsWith('/privacy') || hash === 'privacy') return 'privacy';
  if (path.endsWith('/data-safety') || hash === 'data-safety')
    return 'data-safety';
  if (path.endsWith('/terms') || hash === 'terms') return 'terms';
  return 'home';
}

function pathForRoute(route: AppRoute): string {
  switch (route) {
    case 'privacy':
      return '/privacy';
    case 'data-safety':
      return '/data-safety';
    case 'terms':
      return '/terms';
    default:
      return '/';
  }
}

export default function App({ initialRoute }: AppProps) {
  const [activeRoute, setActiveRoute] = useState<AppRoute>(
    () => initialRoute ?? resolveRouteFromLocation()
  );
  const [lang, setLang] = useState<Language>('en');

  const t = UI_STRINGS[lang];
  const copyrightYear = POLICY_CONFIG.lastUpdatedIso.slice(0, 4);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onPopState = () => {
      setActiveRoute(resolveRouteFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onPopState);
    };
  }, []);

  useEffect(() => {
    if (activeRoute === 'privacy') {
      document.title = `Privacy Policy — ${POLICY_CONFIG.serviceName} (${POLICY_CONFIG.appPackage})`;
    } else if (activeRoute === 'data-safety') {
      document.title = `Google Play Data Safety — ${POLICY_CONFIG.serviceName}`;
    } else if (activeRoute === 'terms') {
      document.title = `Terms & Disclaimers — ${POLICY_CONFIG.serviceName}`;
    } else {
      document.title = `${POLICY_CONFIG.serviceName} — Offline Indian Loan & Wealth Planner`;
    }
  }, [activeRoute]);

  const handleNavigate = useCallback((route: AppRoute, hash?: string) => {
    const nextPath = pathForRoute(route);
    const nextUrl = hash ? `${nextPath}#${hash}` : nextPath;

    try {
      if (window.location.pathname + window.location.hash !== nextUrl) {
        window.history.pushState({}, '', nextUrl);
      }
    } catch {
      // Fallback gracefully if pushState is restricted
    }

    setActiveRoute(route);

    if (hash) {
      window.requestAnimationFrame(() => {
        const target = document.getElementById(hash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F8F5] text-[#141A16]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#2D5A36] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        {t.skipToContent}
      </a>

      <PolicyHeader
        activeRoute={activeRoute}
        config={POLICY_CONFIG}
        lang={lang}
        onNavigate={handleNavigate}
      />

      {/* Mobile Route Bar (compact inline strip, non-sticky) */}
      <nav
        aria-label="Mobile sections"
        className="no-print flex items-center gap-4 overflow-x-auto border-b border-[#DFE4DC] bg-white px-6 py-2.5 text-xs font-medium text-[#3D4A41] md:hidden"
      >
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNavigate('home');
          }}
          className={`whitespace-nowrap shrink-0 ${
            activeRoute === 'home' ? 'font-semibold text-[#2D5A36]' : ''
          }`}
        >
          {t.navOverview}
        </a>
        <a
          href="/#screenshots"
          onClick={(e) => {
            e.preventDefault();
            handleNavigate('home', 'screenshots');
          }}
          className="whitespace-nowrap shrink-0"
        >
          {t.navScreenshots}
        </a>
        <a
          href="/privacy"
          onClick={(e) => {
            e.preventDefault();
            handleNavigate('privacy');
          }}
          className={`whitespace-nowrap shrink-0 ${
            activeRoute === 'privacy' ? 'font-semibold text-[#2D5A36]' : ''
          }`}
        >
          {t.navPrivacy}
        </a>
        <a
          href="/data-safety"
          onClick={(e) => {
            e.preventDefault();
            handleNavigate('data-safety');
          }}
          className={`whitespace-nowrap shrink-0 ${
            activeRoute === 'data-safety' ? 'font-semibold text-[#2D5A36]' : ''
          }`}
        >
          Play Data Safety
        </a>
        <a
          href="/terms"
          onClick={(e) => {
            e.preventDefault();
            handleNavigate('terms');
          }}
          className={`whitespace-nowrap shrink-0 ${
            activeRoute === 'terms' ? 'font-semibold text-[#2D5A36]' : ''
          }`}
        >
          Terms
        </a>
      </nav>

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        {activeRoute === 'home' ? (
          <LandingShowcase
            config={POLICY_CONFIG}
            lang={lang}
            onChangeLang={setLang}
            onNavigate={handleNavigate}
          />
        ) : (
          <LegalDocumentView
            activeTab={activeRoute}
            config={POLICY_CONFIG}
            lang={lang}
            onChangeLang={setLang}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <footer className="border-t border-[#DFE4DC] bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-xs text-[#535F57] md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-medium text-[#141A16]">
              &copy; {copyrightYear} {POLICY_CONFIG.ownerName}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-[#3D4A41]">{POLICY_CONFIG.domain}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-[#3D4A41]">
              {POLICY_CONFIG.appPackage}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">v{POLICY_CONFIG.appVersion}</span>
          </div>

          <div className="no-print flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('home');
              }}
              className="hover:text-[#141A16] hover:underline underline-offset-4"
            >
              Overview
            </a>
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('privacy');
              }}
              className="hover:text-[#141A16] hover:underline underline-offset-4"
            >
              Privacy Policy
            </a>
            <a
              href="/data-safety"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('data-safety');
              }}
              className="hover:text-[#141A16] hover:underline underline-offset-4"
            >
              Play Data Safety
            </a>
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('terms');
              }}
              className="hover:text-[#141A16] hover:underline underline-offset-4"
            >
              Terms
            </a>
            <a
              href="/privacy#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('privacy', 'contact');
              }}
              className="font-medium text-[#2D5A36] hover:underline underline-offset-4"
            >
              Contact
            </a>
            <a
              href={POLICY_CONFIG.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#141A16] hover:underline underline-offset-4"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
