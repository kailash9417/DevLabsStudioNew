import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LegalModal } from './components/LegalModal';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ProjectModal } from './components/ProjectModal';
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
  }>({ service: '', brief: '' });

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((page: PageRoute) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleRequestSimilarProject = useCallback(
    (serviceType: string, projectTitle: string) => {
      const normalizedService = mapProjectServiceToContactOption(serviceType);
      setQuotePrefill({
        service: normalizedService,
        brief: `Interested in a build inspired by ${projectTitle}. `,
      });
      setSelectedProject(null);
      navigate('contact');
    },
    [navigate],
  );

  const handleInitiateSprint = useCallback(
    (serviceFormValue: string, serviceTitle: string) => {
      setQuotePrefill({
        service: serviceFormValue,
        brief: `Sprint inquiry for ${serviceTitle}: `,
      });
      navigate('contact');
    },
    [navigate],
  );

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
      />

      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
}
