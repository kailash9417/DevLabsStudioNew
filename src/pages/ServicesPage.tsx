import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Code2,
  Gauge,
  PackageCheck,
  ShieldCheck,
} from 'lucide-react';
import { SERVICE_PILLARS } from '../data/studioData';
import { PageRoute } from '../types';
import { Reveal } from '../components/Reveal';

interface ServicesPageProps {
  onNavigate: (page: PageRoute) => void;
  onInitiateSprint: (serviceFormValue: string, serviceTitle: string) => void;
}

const TOOLING_STACK = [
  { name: 'React', layer: 'UI Runtime' },
  { name: 'Next.js', layer: 'Edge SSR' },
  { name: 'TypeScript', layer: 'Strict Typing' },
  { name: 'Tailwind CSS', layer: 'Design Tokens' },
  { name: 'Three.js', layer: '3D Engine' },
  { name: 'WebGL', layer: 'Custom Shaders' },
  { name: 'Shopify', layer: 'Headless Store' },
  { name: 'Node.js', layer: 'API Runtime' },
  { name: 'PostgreSQL', layer: 'Relational DB' },
  { name: 'Figma', layer: 'Design Systems' },
];

export function ServicesPage({
  onNavigate,
  onInitiateSprint,
}: ServicesPageProps) {
  return (
    <div className="flex flex-col w-full">
      {/* Editorial Hero Section */}
      <div className="relative w-full overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-gradient-to-b from-[#0050cb]/8 via-[#cbe3f5]/25 to-transparent blur-3xl pointer-events-none rounded-full" />
        <section className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 pt-8 pb-14 lg:pt-16 lg:pb-20 w-full">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-3xl space-y-5">
              <p className="text-xs tracking-wider text-[#0050cb] font-semibold">
                Capabilities &amp; Expertise
              </p>
              <h1
                className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold text-[#1c1b1b] tracking-tight leading-[1.06]"
                style={{ textWrap: 'balance' }}
              >
                Design, engineering and digital craft.
              </h1>
              <p className="text-base sm:text-lg text-[#424656] max-w-2xl leading-relaxed">
                Full-service digital execution from bespoke brand websites and headless commerce to custom 3D web experiences and scalable SaaS platforms.
              </p>
            </div>

            {/* Studio Metric Card */}
            <div className="bg-white border border-[#e5e2e1] p-6 rounded-2xl flex flex-col gap-4 min-w-[270px] shadow-xs">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#595d6d] font-medium">
                  Engineering SLA
                </span>
                <span className="font-semibold text-[#0050cb]">
                  Verified Benchmarks
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-4xl font-bold text-[#1c1b1b] tabular-nums">
                  99.4
                </span>
                <span className="text-sm font-semibold text-[#424656]">
                  / 100 Lighthouse Avg
                </span>
              </div>
              <div className="w-full bg-[#ebe7e7] h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-[#0050cb] h-full rounded-full"
                  style={{ width: '96%' }}
                />
              </div>
              <div className="flex justify-between items-center text-xs pt-1">
                <span className="text-[#424656]">Next Available Intake</span>
                <span className="text-[#1c1b1b] font-semibold tabular-nums">
                  Q3 2026 · 2 Slots
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Primary Services Pillars Editorial List */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 pb-20 w-full">
        <Reveal className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 mb-6 border-b border-[#e5e2e1]">
          <div className="flex items-baseline gap-3">
            <h2 className="font-display text-2xl font-bold text-[#1c1b1b]">
              Core Disciplines
            </h2>
            <span className="font-mono text-xs font-semibold text-[#0050cb] tabular-nums">
              05 Pillars
            </span>
          </div>
          <span className="text-xs text-[#424656]">
            Transparent Pricing · No Ambiguity
          </span>
        </Reveal>

        <div className="space-y-6">
          {SERVICE_PILLARS.map((pillar) => (
            <Reveal
              key={pillar.id}
              as="article"
              className="group bg-white hover:bg-[#f6f3f2]/70 rounded-2xl border border-[#e5e2e1] p-6 sm:p-8 lg:p-10 relative overflow-hidden"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
                <div className="space-y-4 max-w-2xl">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-sm font-bold text-[#0050cb] tabular-nums shrink-0">
                      {pillar.number}.
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1c1b1b] tracking-tight">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base text-[#424656] leading-relaxed">
                    {pillar.description}
                  </p>

                  {/* Clean Checklist Deliverables (Zero-Pill) */}
                  <div className="pt-4 border-t border-[#f0edec]">
                    <span className="text-xs text-[#595d6d] block mb-3 font-semibold">
                      Included Deliverables
                    </span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#1c1b1b]">
                      {pillar.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#0050cb] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Pricing & Action Column */}
                <div className="flex flex-col lg:items-end justify-between self-stretch pt-5 lg:pt-0 lg:pl-8 border-t lg:border-t-0 lg:border-l border-[#e5e2e1] shrink-0 lg:min-w-[230px]">
                  <div className="lg:text-right mb-6 lg:mb-0">
                    <span className="text-xs text-[#595d6d] block">
                      Starting from
                    </span>
                    <div className="font-display text-3xl sm:text-4xl font-bold text-[#1c1b1b] mt-1 tabular-nums">
                      {pillar.startingPrice}
                    </div>
                    <span className="text-xs text-[#595d6d] block mt-1">
                      {pillar.typicalSprint}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onInitiateSprint(pillar.formValue, pillar.title)
                    }
                    className="min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#18181b] hover:bg-[#313030] text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors w-full sm:w-auto cursor-pointer whitespace-nowrap"
                  >
                    <span>Request sprint quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Editorial Visual Break: Engineering Standards */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 pb-20 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Reveal
            delay={0}
            className="bg-white border border-[#e5e2e1] p-7 rounded-2xl flex flex-col justify-between min-h-[240px]"
          >
            <div className="flex items-center justify-between text-[#424656]">
              <Code2 className="w-6 h-6 text-[#0050cb]" />
              <span className="text-xs text-[#595d6d] font-semibold">
                Stack Core
              </span>
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-[#1c1b1b] mb-2">
                Modern TypeScript
              </h3>
              <p className="text-sm text-[#424656] leading-relaxed">
                Strict end-to-end typing from database models to frontend components for zero-drift reliability.
              </p>
            </div>
            <div className="text-xs font-mono text-[#595d6d]">
              Strict Schema · Zero Any
            </div>
          </Reveal>

          <Reveal
            delay={100}
            className="bg-white border border-[#e5e2e1] p-7 rounded-2xl flex flex-col justify-between min-h-[240px]"
          >
            <div className="flex items-center justify-between text-[#424656]">
              <Gauge className="w-6 h-6 text-[#0050cb]" />
              <span className="text-xs text-[#595d6d] font-semibold">
                Measurement
              </span>
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-[#1c1b1b] mb-2">
                Lighthouse &amp; Vitals
              </h3>
              <p className="text-sm text-[#424656] leading-relaxed">
                Continuous automated profiling ensuring sub-100ms INP and pristine cumulative layout stability.
              </p>
            </div>
            <div className="text-sm font-display font-bold text-[#0050cb] tabular-nums">
              100% Green Targets
            </div>
          </Reveal>

          <Reveal
            delay={200}
            className="bg-white border border-[#e5e2e1] p-7 rounded-2xl flex flex-col justify-between min-h-[240px]"
          >
            <div className="flex items-center justify-between text-[#424656]">
              <PackageCheck className="w-6 h-6 text-[#0050cb]" />
              <span className="text-xs text-[#595d6d] font-semibold">
                Delivery
              </span>
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-[#1c1b1b] mb-2">
                Clean Handoff
              </h3>
              <p className="text-sm text-[#424656] leading-relaxed">
                Full code ownership, automated CI/CD deployment pipelines, and zero vendor lock-in guarantees.
              </p>
            </div>
            <span className="text-xs font-semibold text-[#1c1b1b]">
              Self-hosted or Edge
            </span>
          </Reveal>
        </div>
      </section>

      {/* Tech Stack & Tooling Grid */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 pb-20 w-full">
        <Reveal className="bg-white border border-[#e5e2e1] rounded-2xl p-7 sm:p-10 lg:p-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#e5e2e1]">
            <div>
              <span className="text-xs text-[#595d6d] block font-semibold mb-2">
                Tooling Architecture
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1c1b1b]">
                Battle-tested Technologies
              </h2>
            </div>
            <p className="text-sm text-[#424656] max-w-md leading-relaxed">
              We intentionally curate our toolkit to maximize performance, developer velocity, and maintainability over decades—not weeks.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 pt-8">
            {TOOLING_STACK.map((tool) => (
              <div
                key={tool.name}
                className="flex flex-col gap-0.5 p-4 rounded-xl bg-[#f6f3f2] border border-[#e5e2e1]/70"
              >
                <span className="text-sm font-semibold text-[#1c1b1b]">
                  {tool.name}
                </span>
                <span className="text-xs text-[#595d6d]">{tool.layer}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Transparent Pricing Philosophy Box */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 pb-20 w-full">
        <Reveal className="bg-[#f0edec] border border-[#e5e2e1] rounded-2xl p-7 sm:p-10 lg:p-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[#0050cb] text-xs font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>Honest Scope Discipline</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1c1b1b]">
                Clear pricing, zero guesswork.
              </h2>
              <p className="text-sm sm:text-base text-[#424656] leading-relaxed">
                Every project receives an itemized quote before work starts. No surprise invoices, no hidden retainer tiers, and no shifting milestones. If the scope changes, we pause and re-estimate together.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-3 w-full md:w-auto shrink-0">
              <div className="bg-white border border-[#e5e2e1] px-5 py-4 rounded-xl">
                <span className="text-xs text-[#595d6d] block">
                  Payment Structure
                </span>
                <span className="font-display text-lg font-bold text-[#1c1b1b] mt-0.5 block">
                  50% upfront / 50% launch
                </span>
              </div>
              <div className="bg-white border border-[#e5e2e1] px-5 py-4 rounded-xl">
                <span className="text-xs text-[#595d6d] block">
                  Contract Terms
                </span>
                <span className="font-display text-lg font-bold text-[#1c1b1b] mt-0.5 block">
                  Fixed Milestone Quotes
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Closing CTA Banner */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 pb-16 w-full">
        <Reveal
          variant="scale"
          className="bg-[#18181b] text-[#f3f0ef] rounded-2xl p-8 sm:p-12 lg:p-16 relative overflow-hidden"
        >
          <div className="absolute -right-24 -bottom-24 w-72 h-72 bg-[#0050cb]/25 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl space-y-5">
            <span className="text-xs text-[#cee6f8] font-semibold block">
              Direct Founder Access
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              What are you building?
            </h2>
            <p className="text-base sm:text-lg text-[#dcd9d9] leading-relaxed">
              Tell us about your product roadmap, impending launch, or replatforming goals. We review new specs within 24 business hours.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="min-h-[48px] inline-flex items-center gap-2 bg-[#0066ff] hover:bg-[#0050cb] text-white text-sm font-semibold px-7 py-3.5 rounded-full transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Request an Itemized Quote</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="min-h-[48px] inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold px-6 py-3.5 rounded-full transition-colors cursor-pointer whitespace-nowrap"
              >
                <CheckCircle2 className="w-4 h-4 text-[#cee6f8]" />
                <span>Explore Work Archive</span>
              </button>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
