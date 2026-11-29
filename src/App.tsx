import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LegalModal } from './components/LegalModal';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ProjectModal } from './components/ProjectModal';
import { PORTFOLIO_PROJECTS } from './data/studioData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ProcessPage } from './pages/ProcessPage';
import { ServicesPage } from './pages/ServicesPage';
import { LegalModalType, PageRoute, ProjectItem } from './types';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'portfolio',
  'process',
  'services',
  'about',
  'contact',
];

const ROUTE_TITLES: Record<PageRoute, string> = {
  home: 'DevLabs — Independent Web Design & Engineering Studio',
  portfolio: 'Portfolio — DevLabs Studio',
  process: 'Process — DevLabs Studio',
  services: 'Services — DevLabs Studio',
  about: 'About — DevLabs Studio',
  contact: 'Contact & Project Inquiry — DevLabs Studio',
};

function getRouteFromHash(): PageRoute {
  const hash = window.location.hash.replace('#', '').toLowerCase() as PageRoute;
  return VALID_ROUTES.includes(hash) ? hash : 'home';
}

function mapProjectServiceToContactOption(serviceType: string): string {
  switch (serviceType) {
    case 'website':
      return 'business-website';
    case 'ecommerce':
      return 'headless-store';
    case '3d-interactive':
      return 'webgl-3d';
    case 'web-application':
      return 'web-application';
    default:
      return serviceType;
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getRouteFromHash);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);
  const [quotePrefill, setQuotePrefill] = useState<{
    service: string;
    brief: string;
    nonce: number;
  }>({ service: '', brief: '', nonce: 0 });

  useEffect(() => {
    document.title = ROUTE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const syncRoute = () => {
      const next = getRouteFromHash();
      setCurrentPage(next);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const navigate = useCallback((page: PageRoute, preservePrefill = false) => {
    if (page === 'contact' && !preservePrefill) {
      setQuotePrefill((prev) => ({ service: '', brief: '', nonce: prev.nonce + 1 }));
    }
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo(0, 0);
  }, []);

  const handleRequestSimilarProject = useCallback(
    (serviceType: string, projectTitle: string) => {
      const normalizedService = mapProjectServiceToContactOption(serviceType);
      setQuotePrefill((prev) => ({
        service: normalizedService,
        brief: `Interested in a build inspired by ${projectTitle}. `,
        nonce: prev.nonce + 1,
      }));
      setSelectedProject(null);
      navigate('contact', true);
    },
    [navigate],
  );

  const handleInitiateSprint = useCallback(
    (serviceFormValue: string, serviceTitle: string) => {
      setQuotePrefill((prev) => ({
        service: serviceFormValue,
        brief: `Sprint inquiry for ${serviceTitle}: `,
        nonce: prev.nonce + 1,
      }));
      navigate('contact', true);
    },
    [navigate],
  );

  const handleStepProject = useCallback((direction: 'prev' | 'next') => {
    setSelectedProject((current) => {
      if (!current) return null;
      const idx = PORTFOLIO_PROJECTS.findIndex((p) => p.id === current.id);
      if (idx === -1) return current;
      const nextIdx =
        direction === 'next'
          ? (idx + 1) % PORTFOLIO_PROJECTS.length
          : (idx - 1 + PORTFOLIO_PROJECTS.length) % PORTFOLIO_PROJECTS.length;
      return PORTFOLIO_PROJECTS[nextIdx];
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#fcf9f8] text-[#1c1b1b] selection:bg-[#0050cb] selection:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#18181b] focus:text-white focus:rounded-lg focus:text-sm focus:font-semibold"
      >
        Skip to content
      </a>

      <Header currentPage={currentPage} onNavigate={navigate} />

      <main id="main-content" className="flex-1 w-full">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onSelectProject={setSelectedProject}
          />
        )}
        {currentPage === 'portfolio' && (
          <PortfolioPage
            onNavigate={navigate}
            onSelectProject={setSelectedProject}
          />
        )}
        {currentPage === 'process' && <ProcessPage onNavigate={navigate} />}
        {currentPage === 'services' && (
          <ServicesPage
            onNavigate={navigate}
            onInitiateSprint={handleInitiateSprint}
          />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
        {currentPage === 'contact' && (
          <ContactPage
            key={quotePrefill.nonce}
            initialService={quotePrefill.service}
            initialBriefPrefix={quotePrefill.brief}
          />
        )}
      </main>

      <Footer onNavigate={navigate} onOpenLegal={setLegalModal} />

      <MobileBottomNav currentPage={currentPage} onNavigate={navigate} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestQuote={handleRequestSimilarProject}
        onStepProject={handleStepProject}
      />

      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
}
