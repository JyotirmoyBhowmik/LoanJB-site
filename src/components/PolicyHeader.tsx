import { useEffect, useState } from 'react';

export type AppRoute = 'home' | 'privacy' | 'data-safety' | 'terms';

interface PolicyHeaderProps {
  activeRoute: AppRoute;
  appPackage: string;
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export function PolicyHeader({
  activeRoute,
  appPackage,
  onNavigate,
}: PolicyHeaderProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const navLinkClass = (isActive: boolean) =>
    `whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D5A36] ${
      isActive
        ? 'text-[#2D5A36] underline underline-offset-8 decoration-[#2D5A36]/50'
        : 'text-[#435047] hover:text-[#141A16] hover:underline underline-offset-8 decoration-[#C7D0C5]'
    }`;

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#DFE4DC] bg-[#F8F8F5]/92 backdrop-blur-md">
      <div
        className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-[#2D5A36] transition-transform duration-75"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-3.5">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="font-serif text-xl font-medium tracking-tight text-[#141A16] whitespace-nowrap shrink-0 transition-colors hover:text-[#2D5A36] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D5A36]"
        >
          LoanJB
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className={navLinkClass(activeRoute === 'home')}
          >
            Overview
          </a>
          <a
            href="/#screenshots"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'screenshots');
            }}
            className={navLinkClass(false)}
          >
            Screenshots
          </a>
          <a
            href="/privacy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('privacy');
            }}
            className={navLinkClass(activeRoute === 'privacy')}
          >
            Privacy Policy
          </a>
          <a
            href="/data-safety"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('data-safety');
            }}
            className={navLinkClass(
              activeRoute === 'data-safety' || activeRoute === 'terms'
            )}
          >
            Safety &amp; Terms
          </a>
        </nav>

        <a
          href={`https://play.google.com/store/apps/details?id=${appPackage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center whitespace-nowrap shrink-0 rounded-lg bg-[#2D5A36] px-4 py-2 font-mono text-xs font-medium text-white transition-colors duration-150 hover:bg-[#224729] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A36] min-h-[40px]"
        >
          {appPackage}
        </a>
      </div>
    </header>
  );
}
