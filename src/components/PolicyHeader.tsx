import { useEffect, useState } from 'react';

interface PolicyHeaderProps {
  domain: string;
  onOpenCustomize: () => void;
}

export function PolicyHeader({ domain, onOpenCustomize }: PolicyHeaderProps) {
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

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#E4E7EC] bg-[#F9FAFB]/92 backdrop-blur-md">
      <div
        className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-[#1E3A8A] transition-transform duration-75"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-3.5">
        <a
          href="#top"
          className="font-serif text-lg font-medium tracking-tight text-[#111315] whitespace-nowrap shrink-0 transition-colors hover:text-[#1E3A8A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
        >
          {domain}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#475467]"
        >
          <a
            href="#summary"
            className="whitespace-nowrap shrink-0 hover:text-[#111315] hover:underline underline-offset-4 decoration-[#CBD5E1] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
          >
            Summary
          </a>
          <a
            href="#overview"
            className="whitespace-nowrap shrink-0 hover:text-[#111315] hover:underline underline-offset-4 decoration-[#CBD5E1] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
          >
            Policy
          </a>
          <a
            href="#rights"
            className="whitespace-nowrap shrink-0 hover:text-[#111315] hover:underline underline-offset-4 decoration-[#CBD5E1] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
          >
            Your Rights
          </a>
          <a
            href="#contact"
            className="whitespace-nowrap shrink-0 hover:text-[#111315] hover:underline underline-offset-4 decoration-[#CBD5E1] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
          >
            Contact
          </a>
        </nav>

        <button
          type="button"
          onClick={onOpenCustomize}
          className="whitespace-nowrap shrink-0 rounded-lg bg-[#1E3A8A] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#172E6E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] cursor-pointer min-h-[40px]"
        >
          Customize &amp; Export
        </button>
      </div>
    </header>
  );
}
