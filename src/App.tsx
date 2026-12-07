import { useCallback, useEffect, useState } from 'react';
import { LandingShowcase } from './components/LandingShowcase';
import { LegalDocumentView } from './components/LegalDocumentView';
import { AppRoute, PolicyHeader } from './components/PolicyHeader';
import { POLICY_CONFIG } from './data/policyConfig';

function resolveRouteFromLocation(): AppRoute {
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();

  if (path.endsWith('/privacy') || hash === 'privacy') return 'privacy';
  if (path.endsWith('/data-safety') || hash === 'data-safety') return 'data-safety';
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

export default function App() {
  const [activeRoute, setActiveRoute] = useState<AppRoute>(
    resolveRouteFromLocation
  );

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
      document.title = `Privacy Policy — ${POLICY_CONFIG.serviceName}`;
    } else if (activeRoute === 'data-safety') {
      document.title = `Google Play Data Safety — ${POLICY_CONFIG.serviceName}`;
    } else if (activeRoute === 'terms') {
      document.title = `Terms & Disclaimers — ${POLICY_CONFIG.serviceName}`;
    } else {
      document.title = `${POLICY_CONFIG.serviceName} — Offline Android Finance App`;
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
      <PolicyHeader
        activeRoute={activeRoute}
        appPackage={POLICY_CONFIG.appPackage}
        onNavigate={handleNavigate}
      />

      {/* Mobile Route Bar (compact inline strip, non-sticky to respect 15% sticky cap) */}
      <nav
        aria-label="Mobile sections"
        className="no-print flex items-center gap-4 overflow-x-auto border-b border-[#DFE4DC] bg-white px-6 py-2.5 text-xs font-medium text-[#435047] md:hidden"
      >
        <button
          type="button"
          onClick={() => handleNavigate('home')}
          className={`whitespace-nowrap shrink-0 cursor-pointer ${
            activeRoute === 'home' ? 'font-semibold text-[#2D5A36]' : ''
          }`}
        >
          Overview
        </button>
        <button
          type="button"
          onClick={() => handleNavigate('home', 'screenshots')}
          className="whitespace-nowrap shrink-0 cursor-pointer"
        >
          Screenshots
        </button>
        <button
          type="button"
          onClick={() => handleNavigate('privacy')}
          className={`whitespace-nowrap shrink-0 cursor-pointer ${
            activeRoute === 'privacy' ? 'font-semibold text-[#2D5A36]' : ''
          }`}
        >
          Privacy Policy
        </button>
        <button
          type="button"
          onClick={() => handleNavigate('data-safety')}
          className={`whitespace-nowrap shrink-0 cursor-pointer ${
            activeRoute === 'data-safety' ? 'font-semibold text-[#2D5A36]' : ''
          }`}
        >
          Play Data Safety
        </button>
        <button
          type="button"
          onClick={() => handleNavigate('terms')}
          className={`whitespace-nowrap shrink-0 cursor-pointer ${
            activeRoute === 'terms' ? 'font-semibold text-[#2D5A36]' : ''
          }`}
        >
          Terms
        </button>
      </nav>

      <main>
        {activeRoute === 'home' ? (
          <LandingShowcase config={POLICY_CONFIG} onNavigate={handleNavigate} />
        ) : (
          <LegalDocumentView
            activeTab={activeRoute}
            config={POLICY_CONFIG}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <footer className="border-t border-[#DFE4DC] bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-xs text-[#647168] md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-medium text-[#141A16]">
              &copy; {new Date().getFullYear()} {POLICY_CONFIG.ownerName}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-[#435047]">{POLICY_CONFIG.domain}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-[#435047]">
              {POLICY_CONFIG.appPackage}
            </span>
          </div>

          <div className="no-print flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => handleNavigate('home')}
              className="hover:text-[#141A16] hover:underline underline-offset-4 cursor-pointer"
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('privacy')}
              className="hover:text-[#141A16] hover:underline underline-offset-4 cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('data-safety')}
              className="hover:text-[#141A16] hover:underline underline-offset-4 cursor-pointer"
            >
              Play Data Safety
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('terms')}
              className="hover:text-[#141A16] hover:underline underline-offset-4 cursor-pointer"
            >
              Terms
            </button>
            <a
              href={POLICY_CONFIG.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#141A16] hover:underline underline-offset-4"
            >
              GitHub
            </a>
            <a
              href={`mailto:${POLICY_CONFIG.contactEmail}`}
              className="font-medium text-[#2D5A36] hover:underline underline-offset-4"
            >
              {POLICY_CONFIG.contactEmail}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
