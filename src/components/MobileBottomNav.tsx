import { GitBranch, Layers, LayoutGrid, Mail, Terminal } from 'lucide-react';
import { PageRoute } from '../types';

interface MobileBottomNavProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const MOBILE_TABS: {
  label: string;
  route: PageRoute;
  icon: typeof LayoutGrid;
}[] = [
  { label: 'Studio', route: 'home', icon: LayoutGrid },
  { label: 'Work', route: 'portfolio', icon: Layers },
  { label: 'Process', route: 'process', icon: GitBranch },
  { label: 'Services', route: 'services', icon: Terminal },
  { label: 'Contact', route: 'contact', icon: Mail },
];

export function MobileBottomNav({
  currentPage,
  onNavigate,
}: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 pb-safe bg-[#fcf9f8]/95 backdrop-blur-xl border-t border-[#e5e2e1]"
    >
      <div className="grid grid-cols-5 items-center h-14 px-1">
        {MOBILE_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive =
            currentPage === tab.route ||
            (currentPage === 'about' && tab.route === 'home');

          return (
            <button
              key={tab.route}
              type="button"
              onClick={() => onNavigate(tab.route)}
              aria-current={currentPage === tab.route ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center min-w-[44px] min-h-[44px] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0050cb] rounded-lg ${
                isActive
                  ? 'text-[#0050cb] font-semibold'
                  : 'text-[#424656] hover:text-[#1c1b1b]'
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 rounded-full bg-[#0050cb]"
                />
              )}
              <Icon
                className="w-[18px] h-[18px]"
                strokeWidth={isActive ? 2.25 : 1.75}
              />
              <span className="text-[11px] leading-none mt-1 whitespace-nowrap">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
