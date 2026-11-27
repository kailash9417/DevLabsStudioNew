import { FormEvent, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  Mail,
} from 'lucide-react';
import { HERO_ARTWORK_IMAGE, PORTFOLIO_PROJECTS } from '../data/studioData';
import { PageRoute, ProjectItem } from '../types';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function HomePage({ onNavigate, onSelectProject }: HomePageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [budget, setBudget] = useState('');
  const [description, setDescription] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const cielProject = PORTFOLIO_PROJECTS[0];
  const kinetixProject = PORTFOLIO_PROJECTS[4];
  const vesperProject = PORTFOLIO_PROJECTS[5];

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('alex@devlabs.studio').catch(() => {});
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleHomeFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setFormError('Please enter your name or business.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!description.trim()) {
      setFormError('Please share a brief description of your project.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative pt-8 md:pt-16 pb-14 md:pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Hero Text Column */}
            <div className="lg:col-span-7 z-10">
              <p className="text-xs sm:text-sm font-semibold tracking-tight text-[#0050cb] mb-4 md:mb-6">
                Independent web design &amp; engineering studio
              </p>

              <h1
                className="font-display text-4xl sm:text-6xl lg:text-[4.75rem] leading-[1.04] font-bold text-[#1c1b1b] tracking-tight mb-6 max-w-2xl"
                style={{ textWrap: 'balance' }}
              >
                Web design and development.
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-[#424656] leading-relaxed max-w-xl mb-8 md:mb-10">
                Websites, digital platforms, and interactive experiences, crafted with precision for businesses of every kind.
              </p>

              {/* Action CTAs */}
              <div className="flex flex-wrap items-center gap-5 sm:gap-8">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="min-h-[48px] inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#18181b] text-white text-sm md:text-base font-semibold hover:bg-[#313030] transition-all shadow-sm active:scale-[0.98] cursor-pointer"
                >
                  <span>Request a quote</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <a
                  href="#selected-work"
                  className="min-h-[44px] inline-flex items-center gap-2 text-sm md:text-base font-semibold text-[#1c1b1b] hover:text-[#0050cb] border-b border-[#1c1b1b]/30 hover:border-[#0050cb] pb-1 transition-all"
                >
                  <span>Explore the work</span>
                  <ArrowDown className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Hero Artwork Column */}
            <div className="lg:col-span-5 relative flex justify-center items-center lg:justify-end">
              <div className="absolute -right-12 -top-12 w-72 h-72 sm:w-96 sm:h-96 bg-gradient-to-tr from-[#cbe3f5]/60 via-[#dae1ff]/50 to-transparent rounded-full blur-3xl pointer-events-none" />
              <div className="floating-hero-asset relative z-10 w-full max-w-[380px] lg:max-w-[460px]">
                <div className="relative aspect-[4/3] lg:aspect-square rounded-2xl overflow-hidden bg-[#f6f3f2] border border-[#e5e2e1] shadow-md">
                  <ResilientImage
                    src={HERO_ARTWORK_IMAGE}
                    alt="Iridescent 3D holographic origami hummingbird sculpture suspended in an alabaster studio"
                    fallbackLabel="DevLabs Studio"
                  />
                  <div className="lg:hidden absolute bottom-3 left-3 right-3 flex items-center justify-between px-3.5 py-2 rounded-lg bg-[#fcf9f8]/90 backdrop-blur-md text-xs">
                    <span className="font-medium text-[#1c1b1b]">
                      Q3 Available Slots: 02
                    </span>
                    <span className="font-mono text-[#424656]">
                      SF · NYC · LON
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Studio Metrics Row (below split) */}
          <div className="mt-12 md:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <Reveal delay={0} className="p-5 rounded-xl bg-white border border-[#e5e2e1]">
              <div className="text-xs font-medium uppercase tracking-wider text-[#727687]">
                Performance Avg
              </div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-[#1c1b1b] mt-1 tabular-nums">
                99.4 <span className="text-sm font-medium text-[#0050cb]">Lighthouse</span>
              </div>
              <div className="text-xs text-[#424656] mt-1">
                Zero-bloat engineering
              </div>
            </Reveal>
            <Reveal delay={80} className="p-5 rounded-xl bg-white border border-[#e5e2e1]">
              <div className="text-xs font-medium uppercase tracking-wider text-[#727687]">
                Global Reach
              </div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-[#1c1b1b] mt-1 tabular-nums">
                14 <span className="text-sm font-medium text-[#0050cb]">Countries</span>
              </div>
              <div className="text-xs text-[#424656] mt-1">
                High-velocity startups &amp; brands
              </div>
            </Reveal>
            <Reveal delay={160} className="p-5 rounded-xl bg-white border border-[#e5e2e1]">
              <div className="text-xs font-medium uppercase tracking-wider text-[#727687]">
                Products Shipped
              </div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-[#1c1b1b] mt-1 tabular-nums">
                40+ <span className="text-sm font-medium text-[#0050cb]">Launches</span>
              </div>
              <div className="text-xs text-[#424656] mt-1">
                Since founding in 2021
              </div>
            </Reveal>
            <Reveal delay={240} className="p-5 rounded-xl bg-white border border-[#e5e2e1]">
              <div className="text-xs font-medium uppercase tracking-wider text-[#727687]">
                Execution Model
              </div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-[#1c1b1b] mt-1 tabular-nums">
                100% <span className="text-sm font-medium text-[#0050cb]">In-House</span>
              </div>
              <div className="text-xs text-[#424656] mt-1">
                Direct partner collaboration
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Selected Work Section */}
      <section
        id="selected-work"
        className="py-16 md:py-28 border-t border-[#e5e2e1]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
          {/* Header Row */}
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 md:mb-16">
            <div>
              <span className="text-xs font-semibold tracking-wider uppercase text-[#0050cb] mb-2 block">
                Selected work
              </span>
              <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-[#1c1b1b]">
                Selected websites.
              </h2>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="min-h-[44px] inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-[#c2c6d8] hover:border-[#1c1b1b] bg-white text-xs sm:text-sm font-medium text-[#1c1b1b] transition-all group cursor-pointer whitespace-nowrap"
              >
                <Eye className="w-4 h-4 text-[#727687] group-hover:text-[#1c1b1b] transition-colors" />
                <span>View full portfolio</span>
              </button>
            </div>
          </Reveal>

          <div className="space-y-10 md:space-y-16">
            {/* Project 01: CIEL Featured Horizontal Card */}
            <Reveal
              as="article"
              variant="scale"
              className="group bg-white rounded-2xl border border-[#e5e2e1] overflow-hidden transition-all duration-300 hover:shadow-lg"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                {/* Left Lookbook Panel */}
                <div className="lg:col-span-4 bg-[#18181b] relative min-h-[200px] lg:min-h-full overflow-hidden flex items-center justify-center p-8">
                  <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]" />
                  <div className="relative z-10 text-center">
                    <span className="text-xs uppercase tracking-widest text-[#b3c5ff] font-mono block mb-2">
                      Lookbook 2026
                    </span>
                    <div className="text-2xl font-light text-white tracking-widest uppercase">
                      Atelier CIEL
                    </div>
                  </div>
                </div>

                {/* Right Mockup Viewport */}
                <div className="lg:col-span-8 bg-[#ece9e6] p-5 sm:p-8 md:p-12 flex items-center justify-center relative">
                  <div className="w-full bg-white rounded-xl shadow-md overflow-hidden border border-black/5 transition-transform duration-500 group-hover:scale-[1.01]">
                    {/* Browser Chrome */}
                    <div className="px-4 py-2.5 bg-[#f8f8f8] border-b border-[#e5e2e1] flex items-center justify-between text-xs text-[#727687]">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#dcd9d9]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#dcd9d9]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#dcd9d9]" />
                      </div>
                      <span className="font-mono text-[11px] text-[#424656]">
                        ciel-studios.com
                      </span>
                      <div className="w-8" />
                    </div>

                    {/* Mockup Content */}
                    <div className="p-6 md:p-10 bg-[#f6f3f2] flex flex-col md:flex-row items-center justify-between gap-6 min-h-[280px]">
                      <div className="space-y-3 max-w-xs">
                        <span className="text-[11px] tracking-wider uppercase font-semibold text-[#727687]">
                          Autumn / Winter Edition
                        </span>
                        <h4 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#1c1b1b] leading-snug">
                          The Modular Trench &amp; Harrington Series
                        </h4>
                        <p className="text-xs text-[#424656] leading-relaxed">
                          Custom 3D rotatable wardrobe browser built with WebGL &amp; headless Shopify integration.
                        </p>
                      </div>

                      <div className="bg-white p-4 rounded-xl shadow-sm border border-[#e5e2e1] flex flex-col items-center w-full max-w-[220px]">
                        <div className="w-full aspect-[4/3] rounded-lg overflow-hidden mb-3 bg-[#ebe7e7]">
                          <ResilientImage
                            src={cielProject.image}
                            alt={cielProject.imageAlt}
                            fallbackLabel="CIEL Outerwear"
                          />
                        </div>
                        <span className="text-xs font-semibold text-[#1c1b1b]">
                          Modular Wool Trench
                        </span>
                        <span className="text-[11px] text-[#727687] font-mono tabular-nums mt-0.5">
                          $380 USD
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Meta Footer */}
              <div className="p-6 md:p-8 bg-white border-t border-[#e5e2e1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#424656] mb-1">
                    <span className="font-bold text-[#0050cb] font-mono tabular-nums">
                      01
                    </span>
                    <span aria-hidden="true">/</span>
                    <span className="font-medium">Fashion &amp; Commerce</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#1c1b1b]">
                    CIEL
                  </h3>
                  <p className="text-sm text-[#424656] mt-1">
                    A collection you can turn around in real-time interactive 3D.
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectProject(cielProject)}
                    className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#1c1b1b] hover:text-[#0050cb] border-b border-[#1c1b1b] hover:border-[#0050cb] pb-0.5 transition-all cursor-pointer"
                  >
                    <span>Visit website</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Reveal>

            {/* Split 2-Column Projects: KINETIX & VESPER */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Project 02: KINETIX */}
              <Reveal
                as="article"
                delay={0}
                className="group bg-white rounded-2xl border border-[#e5e2e1] overflow-hidden transition-all duration-300 hover:shadow-lg flex flex-col"
              >
                <div className="bg-[#0f172a] p-6 sm:p-10 aspect-[16/10] flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0050cb]/25 via-transparent to-[#4b6170]/20" />
                  <div className="w-full max-w-sm bg-[#18181b]/95 rounded-xl p-5 border border-white/10 shadow-xl relative z-10">
                    <div className="flex items-center justify-between pb-3 border-b border-white/10 text-[11px] font-mono text-neutral-300">
                      <span>Global Edge Mesh</span>
                      <span className="tabular-nums text-[#b3c5ff]">99.98% SLA</span>
                    </div>
                    <div className="py-5 space-y-2.5">
                      <div className="h-2 w-4/5 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-[#0066ff] w-4/5 rounded-full" />
                      </div>
                      <div className="h-2 w-3/5 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-[#cbe3f5] w-3/5 rounded-full" />
                      </div>
                    </div>
                    <div className="flex justify-between items-center text-xs font-mono text-neutral-200 tabular-nums">
                      <span>Latency: 1.2ms p99</span>
                      <span className="text-[#b3c5ff]">Kinetix Edge</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between border-t border-[#e5e2e1] bg-white">
                  <div className="mb-6">
                    <div className="flex items-center gap-2 text-xs text-[#424656] mb-1">
                      <span className="font-bold text-[#0050cb] font-mono tabular-nums">
                        02
                      </span>
                      <span aria-hidden="true">/</span>
                      <span className="font-medium">Autonomous Infrastructure</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#1c1b1b]">
                      KINETIX
                    </h3>
                    <p className="text-sm text-[#424656] mt-1">
                      Real-time edge compute dashboard with ultra-low latency visualization.
                    </p>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectProject(kinetixProject)}
                      className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#1c1b1b] hover:text-[#0050cb] border-b border-[#1c1b1b] hover:border-[#0050cb] pb-0.5 transition-all cursor-pointer"
                    >
                      <span>Visit website</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </Reveal>

              {/* Project 03: VESPER */}
              <Reveal
                as="article"
                delay={120}
                className="group bg-white rounded-2xl border border-[#e5e2e1] overflow-hidden transition-all duration-300 hover:shadow-lg flex flex-col"
              >
                <div className="bg-[#18181b] p-6 sm:p-10 aspect-[16/10] flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(203,227,245,0.16),transparent_65%)]" />
                  <div className="w-full max-w-sm bg-[#27272a] p-6 rounded-xl border border-white/10 shadow-xl relative z-10 text-white">
                    <span className="text-[11px] uppercase font-mono tracking-widest text-[#b3c5ff]">
                      Spatial Interface
                    </span>
                    <div className="font-display text-xl sm:text-2xl font-bold tracking-tight mt-1.5 mb-4">
                      Vesper Spatial OS
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                        <div className="text-neutral-400 text-[11px]">
                          Viewport FPS
                        </div>
                        <div className="text-lg font-bold font-mono tabular-nums text-[#cbe3f5]">
                          120.0
                        </div>
                      </div>
                      <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                        <div className="text-neutral-400 text-[11px]">
                          Spatial Nodes
                        </div>
                        <div className="text-lg font-bold font-mono tabular-nums text-white">
                          1,420
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between border-t border-[#e5e2e1] bg-white">
                  <div className="mb-6">
                    <div className="flex items-center gap-2 text-xs text-[#424656] mb-1">
                      <span className="font-bold text-[#0050cb] font-mono tabular-nums">
                        03
                      </span>
                      <span aria-hidden="true">/</span>
                      <span className="font-medium">Spatial Computing</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#1c1b1b]">
                      VESPER
                    </h3>
                    <p className="text-sm text-[#424656] mt-1">
                      Spatial design system and browser platform for vision-native apps.
                    </p>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectProject(vesperProject)}
                      className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#1c1b1b] hover:text-[#0050cb] border-b border-[#1c1b1b] hover:border-[#0050cb] pb-0.5 transition-all cursor-pointer"
                    >
                      <span>Visit website</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Process Summary Section (From brief to launch) */}
      <section className="py-20 md:py-28 border-t border-[#e5e2e1] bg-[#fcf9f8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 md:mb-16">
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#1c1b1b]">
              From brief to launch.
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('process')}
              className="self-start sm:self-auto min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#0050cb] hover:text-[#003fa4] transition-colors cursor-pointer"
            >
              <span>View full 4-stage methodology</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
            <Reveal delay={0} className="space-y-3">
              <div className="h-0.5 w-full bg-[#1c1b1b] mb-5" />
              <span className="text-sm font-bold font-mono text-[#0050cb] tabular-nums">
                01.
              </span>
              <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight text-[#1c1b1b]">
                Share your brief.
              </h3>
              <p className="text-sm md:text-base text-[#424656] leading-relaxed">
                Describe your business, what the website needs to do and any deadline. Share a website link and design references if available.
              </p>
            </Reveal>

            <Reveal delay={100} className="space-y-3">
              <div className="h-0.5 w-full bg-[#1c1b1b] mb-5" />
              <span className="text-sm font-bold font-mono text-[#0050cb] tabular-nums">
                02.
              </span>
              <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight text-[#1c1b1b]">
                Agree the details.
              </h3>
              <p className="text-sm md:text-base text-[#424656] leading-relaxed">
                Receive a written proposal with the work included, total price, schedule and revisions. Hosting, domain and any ongoing costs are listed separately.
              </p>
            </Reveal>

            <Reveal delay={200} className="space-y-3">
              <div className="h-0.5 w-full bg-[#1c1b1b] mb-5" />
              <span className="text-sm font-bold font-mono text-[#0050cb] tabular-nums">
                03.
              </span>
              <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight text-[#1c1b1b]">
                Build, review, launch.
              </h3>
              <p className="text-sm md:text-base text-[#424656] leading-relaxed">
                We design and build. You review the work, request the agreed changes and approve it before it goes live.
              </p>
            </Reveal>
          </div>

          <Reveal variant="fade" delay={120} className="mt-14 pt-6 border-t border-[#e5e2e1]">
            <p className="text-xs sm:text-sm text-[#727687]">
              Work begins once you approve the proposal and pay the project fee. Any additional work is quoted for your approval first.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Inline Scoping Form Section (What are you building?) */}
      <section
        id="home-contact"
        className="py-20 md:py-28 border-t border-[#e5e2e1] bg-[#f6f3f2]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Editorial Column */}
            <Reveal className="lg:col-span-5 space-y-6">
              <div>
                <h2
                  className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#1c1b1b] leading-[1.06]"
                  style={{ textWrap: 'balance' }}
                >
                  What are you building?
                </h2>
                <p className="text-base md:text-lg text-[#424656] mt-5 leading-relaxed">
                  Describe your project below. We'll reply by email within 24 hours to discuss the scope and next steps.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#e5e2e1] text-xs font-medium text-[#1c1b1b] hover:border-[#1c1b1b] transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#0050cb]" />
                      <span>Copied alex@devlabs.studio</span>
                    </>
                  ) : (
                    <>
                      <Mail className="w-3.5 h-3.5 text-[#0050cb]" />
                      <span>alex@devlabs.studio</span>
                      <Copy className="w-3 h-3 text-[#727687]" />
                    </>
                  )}
                </button>
                <a
                  href="https://linkedin.com"
                  rel="noopener noreferrer"
                  target="_blank"
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#e5e2e1] text-xs font-medium text-[#1c1b1b] hover:border-[#1c1b1b] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#727687]" />
                </a>
              </div>

              <div className="pt-4 text-xs text-[#424656] space-y-2">
                <p>· Fast response time (typically within 24 hours).</p>
                <p>· Fixed milestone pricing or dedicated weekly sprints.</p>
                <p>· 100% IP transfer &amp; mutual NDA available.</p>
              </div>
            </Reveal>

            {/* Right Scoping Form */}
            <Reveal delay={120} className="lg:col-span-7">
              {submitted ? (
                <div className="bg-white p-8 rounded-2xl border border-[#e5e2e1] space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#cbe3f5] flex items-center justify-center text-[#0050cb]">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#1c1b1b]">
                        Brief received safely.
                      </h3>
                      <p className="text-xs text-[#424656]">
                        Confirmation dispatched to {email}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-[#424656] leading-relaxed">
                    Thank you, {name}. Our technical director will review your project details and follow up within 24 hours with scope thoughts and scheduling.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setService('');
                      setBudget('');
                      setDescription('');
                    }}
                    className="min-h-[44px] px-5 py-2 rounded-full bg-[#f0edec] hover:bg-[#e5e2e1] text-xs font-semibold text-[#1c1b1b] transition-colors cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleHomeFormSubmit}
                  noValidate
                  className="bg-white p-6 sm:p-8 rounded-2xl border border-[#e5e2e1] space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="home-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#424656]"
                      >
                        Your name or business *
                      </label>
                      <input
                        id="home-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Acme Corp or Sarah Connor"
                        className="w-full min-h-[46px] px-4 py-3 bg-[#f6f3f2] rounded-xl border border-[#e5e2e1] text-sm text-[#1c1b1b] placeholder:text-[#727687] focus:outline-none focus:ring-2 focus:ring-[#0050cb] focus:bg-white transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="home-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#424656]"
                      >
                        Your email *
                      </label>
                      <input
                        id="home-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full min-h-[46px] px-4 py-3 bg-[#f6f3f2] rounded-xl border border-[#e5e2e1] text-sm text-[#1c1b1b] placeholder:text-[#727687] focus:outline-none focus:ring-2 focus:ring-[#0050cb] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="home-service"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#424656]"
                      >
                        Service (optional)
                      </label>
                      <select
                        id="home-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full min-h-[46px] px-4 py-3 bg-[#f6f3f2] rounded-xl border border-[#e5e2e1] text-sm text-[#1c1b1b] focus:outline-none focus:ring-2 focus:ring-[#0050cb] focus:bg-white transition-colors cursor-pointer"
                      >
                        <option value="">Not sure yet</option>
                        <option value="website">New custom business website</option>
                        <option value="ecommerce">Online store &amp; headless commerce</option>
                        <option value="3d-interactive">3D, WebGL &amp; interactive experience</option>
                        <option value="design-system">Full brand design system &amp; engineering</option>
                      </select>
                      <p className="text-[11px] text-[#727687]">
                        Business websites from USD 2,500. Online stores from USD 4,000.
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="home-budget"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#424656]"
                      >
                        Budget
                      </label>
                      <select
                        id="home-budget"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full min-h-[46px] px-4 py-3 bg-[#f6f3f2] rounded-xl border border-[#e5e2e1] text-sm text-[#1c1b1b] focus:outline-none focus:ring-2 focus:ring-[#0050cb] focus:bg-white transition-colors cursor-pointer"
                      >
                        <option value="">Choose a range</option>
                        <option value="2.5k-5k">USD 2,500 – 5,000</option>
                        <option value="5k-10k">USD 5,000 – 10,000</option>
                        <option value="10k-25k">USD 10,000 – 25,000</option>
                        <option value="25k+">Over USD 25,000</option>
                      </select>
                      <p className="text-[11px] text-[#727687]">
                        Projects start at USD 2,500.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="home-description"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#424656]"
                    >
                      What would you like us to build? *
                    </label>
                    <textarea
                      id="home-description"
                      rows={4}
                      required
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Tell us about your business and what you need. Include a website link or references if you have them."
                      className="w-full px-4 py-3 bg-[#f6f3f2] rounded-xl border border-[#e5e2e1] text-sm text-[#1c1b1b] placeholder:text-[#727687] focus:outline-none focus:ring-2 focus:ring-[#0050cb] focus:bg-white transition-colors resize-y"
                    />
                  </div>

                  {formError && (
                    <p className="text-xs font-medium text-[#ba1a1a]">
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full min-h-[48px] py-3.5 px-6 rounded-full bg-[#18181b] hover:bg-[#313030] text-white font-semibold text-sm transition-all active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Request my quote</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
