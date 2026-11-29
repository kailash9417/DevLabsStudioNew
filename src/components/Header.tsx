import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PageRoute } from '../types';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_ITEMS: { label: string; route: PageRoute; index: string }[] = [
  { label: 'Portfolio', route: 'portfolio', index: '02' },
  { label: 'Process', route: 'process', index: '03' },
  { label: 'Services', route: 'services', index: '04' },
  { label: 'About', route: 'about', index: '05' },
  { label: 'Contact', route: 'contact', index: '06' },
];

export function DevLabsMark({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="32" height="32" rx="7" fill="#18181b" />
      <path
        d="M10 9.5H15.5C19.6421 9.5 22.5 12.1863 22.5 16C22.5 19.8137 19.6421 22.5 15.5 22.5H10V9.5Z"
        stroke="#fcf9f8"
        strokeWidth="2.4"
      />
      <circle cx="15.2" cy="16" r="2" fill="#0066ff" />
    </svg>
  );
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [drawerOpen]);

  const handleLinkClick = (route: PageRoute) => {
    setDrawerOpen(false);
    onNavigate(route);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full bg-[#fcf9f8]/92 backdrop-blur-md border-b transition-shadow duration-200 ${
          scrolled
            ? 'border-[#e5e2e1] shadow-[0_2px_12px_rgba(24,24,27,0.04)]'
            : 'border-[#e5e2e1]/60'
        }`}
      >
        {/* 3-Zone Top Bar */}
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 h-[52px] md:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            aria-label="DevLabs Home"
            className="flex items-center gap-2.5 group whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0050cb] rounded-lg px-1 -ml-1 py-1"
          >
            <DevLabsMark className="w-7 h-7 transition-transform duration-200 group-hover:scale-105 shrink-0" />
            <span className="font-display text-lg md:text-xl font-bold tracking-tight text-[#1c1b1b]">
              DevLabs
            </span>
          </button>

          {/* Zone 2: Desktop Single-Line Nav Links */}
          <nav
            aria-label="Main Navigation"
            className="hidden md:flex items-center gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleLinkClick(item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 py-1 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0050cb] rounded-xs ${
                    isActive
                      ? 'text-[#1c1b1b] font-semibold border-[#1c1b1b]'
                      : 'text-[#424656] font-medium border-transparent hover:text-[#1c1b1b] hover:border-[#c2c6d8]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Desktop Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="hidden md:inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#18181b] text-[#fcf9f8] text-sm font-medium hover:bg-[#313030] transition-colors whitespace-nowrap shrink-0 cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0050cb] focus-visible:ring-offset-2"
            >
              <span>Request a quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              className="md:hidden min-h-[40px] px-3 py-1.5 rounded-lg bg-[#f0edec] hover:bg-[#e5e2e1] text-[#1c1b1b] text-xs font-semibold tracking-wider flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0050cb]"
            >
              <span>Menu</span>
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Navigation Drawer */}
      {drawerOpen && (
        <div
          id="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 bg-[#fcf9f8] flex flex-col justify-between p-6 md:hidden overflow-y-auto"
        >
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between min-h-[44px]">
              <span className="text-xs font-semibold text-[#424656] tracking-wider">
                Navigation
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg bg-[#f0edec] text-[#1c1b1b] hover:bg-[#e5e2e1] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0050cb]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobile Menu Links" className="flex flex-col gap-1">
              <button
                type="button"
                onClick={() => handleLinkClick('home')}
                aria-current={currentPage === 'home' ? 'page' : undefined}
                className={`text-left font-display text-2xl font-semibold py-3 flex items-center justify-between border-b border-[#e5e2e1]/70 transition-colors cursor-pointer ${
                  currentPage === 'home' ? 'text-[#0050cb]' : 'text-[#1c1b1b]'
                }`}
              >
                <span>Home</span>
                <span className="font-mono text-xs text-[#595d6d] tabular-nums">
                  01
                </span>
              </button>
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleLinkClick(item.route)}
                  aria-current={currentPage === item.route ? 'page' : undefined}
                  className={`text-left font-display text-2xl font-semibold py-3 flex items-center justify-between border-b border-[#e5e2e1]/70 transition-colors cursor-pointer ${
                    currentPage === item.route
                      ? 'text-[#0050cb]'
                      : 'text-[#1c1b1b]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#595d6d] tabular-nums">
                    {item.index}
                  </span>
                </button>
              ))}
            </nav>
          </div>

          <div className="flex flex-col gap-4 pt-6 pb-safe">
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="w-full min-h-[48px] bg-[#18181b] text-white rounded-full flex items-center justify-center gap-2 text-sm font-semibold hover:bg-[#313030] transition-colors cursor-pointer"
            >
              <span>Request a quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <p className="text-xs text-[#424656] text-center font-mono tabular-nums">
              37.7749° N, 122.4194° W — Worldwide
            </p>
          </div>
        </div>
      )}
    </>
  );
}
