import { useMemo, useState } from 'react';
import { ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/studioData';
import { PageRoute, ProjectCategory, ProjectItem } from '../types';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';

interface PortfolioPageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: `All (${PORTFOLIO_PROJECTS.length})` },
  { id: 'fashion', label: 'E-commerce & Fashion' },
  { id: 'interactive', label: 'Interactive & 3D' },
  { id: 'saas', label: 'Fintech & SaaS' },
  { id: 'spatial', label: 'Spatial & AI' },
];

export function PortfolioPage({
  onNavigate,
  onSelectProject,
}: PortfolioPageProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [sortBy, setSortBy] = useState<'curated' | 'newest' | 'az'>('curated');

  const filteredProjects = useMemo(() => {
    const list =
      activeCategory === 'all'
        ? [...PORTFOLIO_PROJECTS]
        : PORTFOLIO_PROJECTS.filter((p) => p.categories.includes(activeCategory));

    if (sortBy === 'newest') {
      list.sort((a, b) => Number(b.year) - Number(a.year));
    } else if (sortBy === 'az') {
      list.sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [activeCategory, sortBy]);

  return (
    <div className="flex flex-col w-full">
      {/* Top Hero & Metrics Header */}
      <section className="max-w-7xl mx-auto w-full px-5 sm:px-6 lg:px-10 pt-8 md:pt-14 pb-8 md:pb-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 md:pb-10 border-b border-[#e5e2e1]">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#0050cb]">
              <span>Portfolio</span>
              <span aria-hidden="true">/</span>
              <span className="text-[#424656]">Selected Work · 2024–2026</span>
            </div>
            <h1
              className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] font-bold text-[#1c1b1b] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Websites and digital experiences.
            </h1>
            <p className="text-base sm:text-lg text-[#424656] max-w-2xl leading-relaxed">
              A curation of online flagship stores, interactive 3D platforms, and high-performance digital architectures engineered for ambitious brands worldwide.
            </p>
          </div>

          {/* Quick Metrics Counter Strip */}
          <div className="grid grid-cols-3 gap-4 sm:gap-8 shrink-0 bg-[#f6f3f2] border border-[#e5e2e1] p-4 sm:px-6 rounded-xl">
            <div className="flex flex-col">
              <span className="font-display text-xl sm:text-2xl font-bold text-[#0050cb] tabular-nums">
                100%
              </span>
              <span className="text-[11px] sm:text-xs text-[#424656] uppercase tracking-wider mt-0.5">
                Custom Code
              </span>
            </div>
            <div className="flex flex-col border-l border-[#e5e2e1] pl-4 sm:pl-6">
              <span className="font-display text-xl sm:text-2xl font-bold text-[#1c1b1b] tabular-nums">
                38+
              </span>
              <span className="text-[11px] sm:text-xs text-[#424656] uppercase tracking-wider mt-0.5">
                Awards Won
              </span>
            </div>
            <div className="flex flex-col border-l border-[#e5e2e1] pl-4 sm:pl-6">
              <span className="font-display text-xl sm:text-2xl font-bold text-[#1c1b1b] tabular-nums">
                60fps
              </span>
              <span className="text-[11px] sm:text-xs text-[#424656] uppercase tracking-wider mt-0.5">
                Target Render
              </span>
            </div>
          </div>
        </div>

        {/* Category Filter Bar & Sort */}
        <div className="pt-6 pb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0"
          >
            {CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#18181b] text-white shadow-xs'
                      : 'bg-[#f0edec] text-[#424656] hover:text-[#1c1b1b] hover:bg-[#e5e2e1]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 text-xs text-[#424656] shrink-0">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#727687]" />
            <label htmlFor="portfolio-sort" className="sr-only">
              Sort projects
            </label>
            <select
              id="portfolio-sort"
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as 'curated' | 'newest' | 'az')
              }
              className="bg-transparent text-xs font-medium text-[#1c1b1b] focus:outline-none cursor-pointer"
            >
              <option value="curated">Sort: Curated Priority</option>
              <option value="newest">Sort: Newest First</option>
              <option value="az">Sort: Alphabetical</option>
            </select>
          </div>
        </div>
      </section>

      {/* Main Bento Work Gallery */}
      <section className="max-w-7xl mx-auto w-full px-5 sm:px-6 lg:px-10 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 md:gap-8 items-stretch">
          {filteredProjects.map((project, idx) => {
            const isHeroSplit =
              project.featured && activeCategory === 'all' && sortBy === 'curated';

            if (isHeroSplit) {
              return (
                <Reveal
                  key={`${activeCategory}-${sortBy}-${project.id}`}
                  as="article"
                  variant="scale"
                  className="lg:col-span-12 group bg-white rounded-2xl border border-[#e5e2e1] overflow-hidden flex flex-col lg:flex-row hover:shadow-lg transition-all duration-300"
                >
                  <div className="lg:w-7/12 relative min-h-[300px] sm:min-h-[380px] lg:min-h-[480px] overflow-hidden bg-[#18181b]">
                    <ResilientImage
                      src={project.image}
                      alt={project.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                      fallbackLabel={project.title}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs text-white font-medium">
                      <span className="bg-black/65 backdrop-blur-md px-3 py-1.5 rounded-md font-mono">
                        Realtime 3D Viewport
                      </span>
                      <span className="bg-black/65 backdrop-blur-md px-3 py-1.5 rounded-md font-mono">
                        FW {project.year} Archive
                      </span>
                    </div>
                  </div>

                  <div className="lg:w-5/12 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white">
                    <div className="space-y-5">
                      <div className="flex items-center gap-2 text-xs text-[#424656]">
                        <span className="font-mono font-bold text-[#0050cb] tabular-nums">
                          {project.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium">{project.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.year}</span>
                      </div>

                      <div className="space-y-3">
                        <h2 className="font-display text-3xl lg:text-4xl font-bold text-[#1c1b1b] tracking-tight group-hover:text-[#0050cb] transition-colors">
                          {project.title}
                        </h2>
                        <p className="text-base sm:text-lg font-medium text-[#1c1b1b] leading-snug">
                          “{project.quote}”
                        </p>
                        <p className="text-sm sm:text-base text-[#424656] leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#727687] pt-1">
                        {project.techStack.map((tech, i) => (
                          <span key={tech} className="inline-flex items-center gap-2">
                            <span>{tech}</span>
                            {i < project.techStack.length - 1 && (
                              <span aria-hidden="true">·</span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6 mt-6 border-t border-[#e5e2e1] flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-[#0050cb] hover:text-[#003fa4] transition-colors cursor-pointer"
                      >
                        <span>{project.ctaLabel}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                      <span className="text-xs text-[#727687]">
                        {project.location}
                      </span>
                    </div>
                  </div>
                </Reveal>
              );
            }

            const spanClass =
              activeCategory === 'all' && sortBy === 'curated'
                ? project.colSpanClass
                : 'lg:col-span-6';

            const staggerDelay = (idx % 3) * 80;

            return (
              <Reveal
                key={`${activeCategory}-${sortBy}-${project.id}`}
                as="article"
                delay={staggerDelay}
                className={`${spanClass} group bg-white rounded-2xl border border-[#e5e2e1] overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all duration-300`}
              >
                <div className="relative h-64 sm:h-72 overflow-hidden bg-[#ebe7e7]">
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                    fallbackLabel={project.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                    <span className="font-mono bg-black/60 backdrop-blur-md px-2.5 py-1 rounded">
                      {project.metrics[0].label}: {project.metrics[0].value}
                    </span>
                    <span className="font-mono bg-black/60 backdrop-blur-md px-2.5 py-1 rounded tabular-nums">
                      {project.year}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex flex-col justify-between flex-1 space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs text-[#424656]">
                      <span className="font-mono font-bold text-[#0050cb] tabular-nums">
                        {project.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium">{project.categoryLabel}</span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-[#1c1b1b] tracking-tight group-hover:text-[#0050cb] transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-sm sm:text-base font-medium text-[#1c1b1b]">
                      “{project.quote}”
                    </p>

                    <p className="text-sm text-[#424656] leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#727687] pt-1">
                      {project.techStack.map((tech, i) => (
                        <span key={tech} className="inline-flex items-center gap-2">
                          <span>{tech}</span>
                          {i < project.techStack.length - 1 && (
                            <span aria-hidden="true">·</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[#e5e2e1] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-[#0050cb] hover:text-[#003fa4] transition-colors cursor-pointer"
                    >
                      <span>{project.ctaLabel}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <span className="text-xs text-[#727687]">
                      {project.location}
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Technical Standards Matrix Strip */}
      <section className="w-full bg-[#f6f3f2] border-y border-[#e5e2e1] py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
          <Reveal className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#e5e2e1]">
            <div>
              <span className="text-xs uppercase tracking-widest font-semibold text-[#0050cb] block mb-1">
                Technical Standards
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1c1b1b]">
                Engineered without compromises.
              </h2>
            </div>
            <p className="text-sm text-[#424656] max-w-md leading-relaxed">
              Every project delivered by DevLabs adheres strictly to zero-layout-shift principles, sub-second TTFB, and bespoke WebGL pipelines.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pt-8">
            <Reveal delay={0} className="space-y-1">
              <span className="text-xs uppercase tracking-wider text-[#727687] font-medium">
                Core Stack
              </span>
              <p className="text-sm sm:text-base font-semibold text-[#1c1b1b]">
                Next.js, Vite, GLSL, WebGPU
              </p>
            </Reveal>
            <Reveal delay={80} className="space-y-1">
              <span className="text-xs uppercase tracking-wider text-[#727687] font-medium">
                Ecommerce
              </span>
              <p className="text-sm sm:text-base font-semibold text-[#1c1b1b]">
                Shopify Oxygen, Medusa, Stripe
              </p>
            </Reveal>
            <Reveal delay={160} className="space-y-1">
              <span className="text-xs uppercase tracking-wider text-[#727687] font-medium">
                Performance
              </span>
              <p className="text-sm sm:text-base font-semibold text-[#1c1b1b]">
                99+ Mobile Lighthouse Index
              </p>
            </Reveal>
            <Reveal delay={240} className="space-y-1">
              <span className="text-xs uppercase tracking-wider text-[#727687] font-medium">
                Accessibility
              </span>
              <p className="text-sm sm:text-base font-semibold text-[#1c1b1b]">
                WCAG 2.1 AA Compliant Code
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Bottom Callout Banner */}
      <section className="max-w-7xl mx-auto w-full px-5 sm:px-6 lg:px-10 py-16 lg:py-24">
        <Reveal
          variant="scale"
          className="relative bg-white rounded-2xl border border-[#e5e2e1] p-8 lg:p-14 overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div className="max-w-2xl space-y-3 relative z-10">
            <span className="text-xs uppercase tracking-widest text-[#0050cb] font-semibold block">
              Now booking Q3 / Q4 2026
            </span>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-[#1c1b1b] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Have a project in mind? Let's build something exceptional.
            </h2>
            <p className="text-base text-[#424656] max-w-xl leading-relaxed">
              Whether launching a direct-to-consumer flagship or engineering a bespoke real-time 3D platform, our studio handles concept through production.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#18181b] hover:bg-[#313030] text-white text-sm font-semibold px-7 py-3.5 rounded-full transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Request a quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href="mailto:alex@devlabs.studio"
              className="min-h-[48px] inline-flex items-center justify-center text-sm font-semibold text-[#1c1b1b] hover:text-[#0050cb] px-5 py-3.5 rounded-full border border-[#e5e2e1] hover:border-[#0050cb] transition-colors whitespace-nowrap"
            >
              alex@devlabs.studio
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
