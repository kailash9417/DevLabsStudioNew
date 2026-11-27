import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Globe,
  MapPin,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { LEADERSHIP_TEAM, STUDIO_INTERIOR_IMAGE } from '../data/studioData';
import { PageRoute } from '../types';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

const OPERATING_PILLARS = [
  {
    number: '01',
    title: 'Purity of craft',
    description:
      'We sweat every interaction, micro-animation, and millisecond of latency. Form and function must coexist seamlessly.',
    footer: 'Obsessive QA',
    accent: true,
  },
  {
    number: '02',
    title: 'Engineering rigor',
    description:
      'Clean, maintainable code architectures that scale seamlessly without rewrites. Modular systems designed to last years.',
    footer: 'Scalable Stacks',
    accent: false,
  },
  {
    number: '03',
    title: 'Radical transparency',
    description:
      'Clear communication, honest timelines, fixed pricing, and shared Slack channels. Zero agency mystery or billing drift.',
    footer: 'Open Channels',
    accent: false,
  },
  {
    number: '04',
    title: 'Speed without compromise',
    description:
      'Rapid prototyping cycles coupled with strict QA standards. Fast momentum without leaving technical debt in the wake.',
    footer: 'Weekly Drops',
    accent: true,
  },
];

const UPTIME_BARS = ['h-4', 'h-5', 'h-6', 'h-5', 'h-7', 'h-6', 'h-8'];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <div className="relative w-full overflow-hidden">
        <div className="absolute -top-32 right-1/4 w-96 h-96 bg-[#cbe3f5]/40 rounded-full blur-3xl pointer-events-none" />
        <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 pt-10 pb-14 md:pt-16 md:pb-20 relative">
          <div className="flex flex-col max-w-4xl">
            <p className="text-xs tracking-widest text-[#0050cb] font-semibold uppercase mb-4">
              About DevLabs · The Studio
            </p>
            <h1
              className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] font-bold text-[#1c1b1b] tracking-tight mb-6"
              style={{ textWrap: 'balance' }}
            >
              Independent studio.
              <br className="hidden sm:inline" /> Obsessed with craft.
            </h1>
            <p className="text-base sm:text-lg text-[#424656] max-w-2xl leading-relaxed">
              DevLabs is a boutique design and software engineering practice based in San Francisco and Dover, collaborating with ambitious companies, founders, and creators worldwide.
            </p>

            {/* Unboxed Coordinates Metadata */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-7 pt-5 border-t border-[#e5e2e1] text-xs sm:text-sm text-[#424656]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#1c1b1b]">
                <MapPin className="w-3.5 h-3.5 text-[#0050cb]" />
                San Francisco, CA
              </span>
              <span aria-hidden="true" className="text-[#c2c6d8]">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-[#424656]" />
                Dover, DE (HQ)
              </span>
              <span aria-hidden="true" className="text-[#c2c6d8]">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#424656]" />
                Global Timezone Distribution
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* Hero Visual / Studio Atmosphere */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 w-full pb-16">
        <Reveal
          variant="scale"
          className="relative w-full h-[300px] sm:h-[380px] md:h-[460px] rounded-2xl overflow-hidden border border-[#e5e2e1] bg-[#f0edec]"
        >
          <ResilientImage
            src={STUDIO_INTERIOR_IMAGE}
            alt="Architectural minimalist design studio interior in soft daylight with oak worktables and dual monitors"
            className="w-full h-full object-cover"
            fallbackLabel="DevLabs Studio Space"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#18181b]/70 via-[#18181b]/15 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 text-white">
            <p className="font-mono text-xs uppercase tracking-wider text-[#ebe7e7] mb-1">
              Studio Environment · 01
            </p>
            <p className="font-display text-xl sm:text-2xl font-semibold">
              Where precision engineering meets pure typography
            </p>
          </div>
        </Reveal>
      </section>

      {/* Studio Narrative & Fast Facts */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 w-full py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Narrative Left Column */}
          <Reveal className="lg:col-span-7 flex flex-col space-y-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0050cb]">
              Core Principle
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1c1b1b] tracking-tight">
              Small team, direct impact.
            </h2>
            <p className="text-base sm:text-lg text-[#424656] leading-relaxed">
              We intentionally remain independent and lean. When you work with DevLabs, you deal directly with the senior designers and engineers executing your product — no account managers, no junior handoffs, and no bloated agency hierarchies.
            </p>
            <p className="text-sm sm:text-base text-[#424656] leading-relaxed">
              We believe high-impact digital artifacts cannot be mass-produced in factory pipelines. Every interaction token, schema relation, and layout proportion is built with obsessive attention by makers with skin in the game.
            </p>

            {/* Studio Manifesto Quote */}
            <blockquote className="mt-4 p-6 sm:p-7 rounded-2xl bg-[#f6f3f2] border border-[#e5e2e1]">
              <p className="font-display text-lg sm:text-xl text-[#1c1b1b] italic font-medium leading-snug">
                “Eliminate unnecessary layers. Speak directly in prototypes, code, and provable latency metrics.”
              </p>
              <footer className="text-xs text-[#424656] mt-3 uppercase tracking-wider font-medium">
                — Studio Standard Operating Procedure
              </footer>
            </blockquote>
          </Reveal>

          {/* Studio Metrics & Track Record Right Column */}
          <Reveal delay={120} className="lg:col-span-5">
            <div className="bg-white border border-[#e5e2e1] p-7 sm:p-8 rounded-2xl">
              <h3 className="text-xs uppercase tracking-wider text-[#1c1b1b] mb-6 font-semibold">
                Studio Metrics &amp; Track Record
              </h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <span className="font-display text-4xl font-bold text-[#1c1b1b] tracking-tight tabular-nums">
                    2021
                  </span>
                  <p className="text-xs uppercase tracking-wider text-[#424656]">
                    Founded
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="font-display text-4xl font-bold text-[#0050cb] tracking-tight tabular-nums">
                    40+
                  </span>
                  <p className="text-xs uppercase tracking-wider text-[#424656]">
                    Products Shipped
                  </p>
                </div>

                <div className="space-y-1 pt-2">
                  <span className="font-display text-4xl font-bold text-[#1c1b1b] tracking-tight tabular-nums">
                    100%
                  </span>
                  <p className="text-xs uppercase tracking-wider text-[#424656]">
                    In-House Execution
                  </p>
                </div>

                <div className="space-y-1 pt-2">
                  <span className="font-display text-3xl sm:text-4xl font-bold text-[#1c1b1b] tracking-tight">
                    Global
                  </span>
                  <p className="text-xs uppercase tracking-wider text-[#424656]">
                    US, Europe &amp; Asia
                  </p>
                </div>
              </div>

              {/* Technical Health Sparkline */}
              <div className="mt-8 pt-6 border-t border-[#e5e2e1]">
                <div className="flex justify-between items-center mb-3 text-xs">
                  <span className="text-[#424656]">Deployment Reliability</span>
                  <span className="font-semibold text-[#0050cb] tabular-nums">
                    99.98% Uptime
                  </span>
                </div>
                <div className="w-full h-8 flex items-end gap-1.5">
                  {UPTIME_BARS.map((heightClass, idx) => (
                    <div
                      key={idx}
                      className={`flex-1 rounded-sm ${heightClass} ${
                        idx === UPTIME_BARS.length - 1
                          ? 'bg-[#0066ff]'
                          : 'bg-[#cbe3f5]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Operating Pillars */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 w-full py-12 md:py-20">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#0050cb] font-semibold mb-2">
              Philosophy
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1c1b1b] tracking-tight">
              Our Operating Pillars
            </h2>
          </div>
          <p className="text-sm text-[#424656] max-w-sm">
            Principles codified over dozens of production releases across high-stress market environments.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {OPERATING_PILLARS.map((pillar, idx) => (
            <Reveal
              key={pillar.number}
              delay={idx * 80}
              className="bg-white border border-[#e5e2e1] p-7 rounded-2xl flex flex-col justify-between transition-all hover:shadow-md"
            >
              <div>
                <span
                  className={`font-display text-3xl font-bold tracking-tight block mb-5 tabular-nums ${
                    pillar.accent ? 'text-[#0050cb]' : 'text-[#1c1b1b]'
                  }`}
                >
                  {pillar.number}
                </span>
                <h3 className="font-display text-xl font-bold text-[#1c1b1b] mb-2.5">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#424656] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
              <div
                className={`pt-6 mt-6 border-t border-[#f0edec] text-xs font-semibold ${
                  pillar.accent ? 'text-[#0050cb]' : 'text-[#1c1b1b]'
                }`}
              >
                {pillar.footer}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Studio Leadership & Team */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 w-full py-12 md:py-20">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#0050cb] font-semibold mb-2">
              People
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1c1b1b] tracking-tight">
              Studio Leadership
            </h2>
          </div>
          <p className="text-sm text-[#424656] max-w-sm">
            Direct partner access. You partner directly with the leaders executing the work.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {LEADERSHIP_TEAM.map((member, idx) => (
            <Reveal
              key={member.name}
              as="article"
              delay={idx * 100}
              className="group flex flex-col bg-white border border-[#e5e2e1] rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-md"
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#ebe7e7] relative">
                <ResilientImage
                  src={member.image}
                  alt={member.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] grayscale contrast-115"
                  fallbackLabel={member.name}
                />
                <div className="absolute top-4 left-4">
                  <span className="px-2.5 py-1 rounded bg-[#18181b]/85 backdrop-blur-sm text-white text-xs font-medium">
                    {member.badge}
                  </span>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#1c1b1b]">
                    {member.name}
                  </h3>
                  <p className="text-xs text-[#0050cb] uppercase tracking-wider font-semibold mt-1">
                    {member.role}
                  </p>
                  <p className="text-sm text-[#424656] mt-3 leading-relaxed">
                    {member.bio}
                  </p>
                </div>
                <div className="pt-5 mt-5 border-t border-[#f0edec] flex items-center justify-between text-xs text-[#424656]">
                  <span>{member.focus}</span>
                  <span className="text-[#1c1b1b] font-semibold">
                    {member.hub}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Studio Coordinates & Legal Presence */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 w-full py-12 md:py-16">
        <div className="bg-[#f0edec] border border-[#e5e2e1] p-6 sm:p-10 lg:p-12 rounded-2xl">
          <Reveal className="max-w-2xl mb-8">
            <p className="text-xs uppercase tracking-widest text-[#0050cb] font-semibold mb-2">
              Geography &amp; Jurisdiction
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1c1b1b]">
              Studio Coordinates
            </h2>
            <p className="text-sm sm:text-base text-[#424656] mt-2">
              Structured for seamless international collaboration with frictionless legal, invoicing, and intellectual property compliance.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Reveal delay={0} className="bg-white border border-[#e5e2e1] p-6 rounded-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3 text-[#1c1b1b]">
                  <MapPin className="w-4 h-4 text-[#0050cb]" />
                  <h3 className="font-display text-lg font-bold">
                    San Francisco, CA
                  </h3>
                </div>
                <p className="text-sm text-[#424656] leading-relaxed mb-4">
                  Design &amp; Engineering Studio
                  <br />
                  Pacific Time (PST / UTC-8)
                  <br />
                  Product discovery, systems design, and core client syncs.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#0050cb]">
                Studio Hub
              </span>
            </Reveal>

            <Reveal delay={100} className="bg-white border border-[#e5e2e1] p-6 rounded-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3 text-[#1c1b1b]">
                  <ShieldCheck className="w-4 h-4 text-[#0050cb]" />
                  <h3 className="font-display text-lg font-bold">Dover, DE</h3>
                </div>
                <p className="text-sm text-[#424656] leading-relaxed mb-4">
                  DevLabs Studio LLC
                  <br />
                  Registered in Delaware, USA
                  <br />
                  Full US legal entity with international contracting standards.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#424656]">
                Legal HQ
              </span>
            </Reveal>

            <Reveal delay={200} className="bg-white border border-[#e5e2e1] p-6 rounded-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3 text-[#1c1b1b]">
                  <Globe className="w-4 h-4 text-[#0050cb]" />
                  <h3 className="font-display text-lg font-bold">
                    Worldwide Delivery
                  </h3>
                </div>
                <p className="text-sm text-[#424656] leading-relaxed mb-4">
                  Asynchronous &amp; Live Cadence
                  <br />
                  Coordinated across Americas, EMEA, APAC.
                  <br />
                  Dedicated shared Slack channels for constant visibility.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#424656]">
                24h Response SLA
              </span>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Process Link Bar */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 w-full py-6">
        <Reveal className="bg-white border border-[#e5e2e1] p-6 sm:p-8 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#0050cb] flex items-center justify-center text-white shrink-0">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-[#1c1b1b]">
                Curious about how we ship?
              </h3>
              <p className="text-sm text-[#424656]">
                Review our four-stage sprint playbook from architecture blueprint to deployment.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('process')}
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f0edec] hover:bg-[#e5e2e1] text-[#1c1b1b] text-sm font-semibold transition-colors cursor-pointer shrink-0"
          >
            <span>Explore Studio Process</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </Reveal>
      </section>

      {/* Closing CTA Section */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 w-full py-14 md:py-20">
        <Reveal
          variant="scale"
          className="bg-white border border-[#e5e2e1] p-8 sm:p-12 md:p-16 rounded-2xl text-center flex flex-col items-center"
        >
          <span className="text-xs font-semibold text-[#0050cb] mb-4 uppercase tracking-wider">
            Currently Booking Q2 / Q3 2026
          </span>
          <h2
            className="font-display text-3xl sm:text-5xl font-bold text-[#1c1b1b] tracking-tight max-w-3xl mb-5"
            style={{ textWrap: 'balance' }}
          >
            Have an ambitious project? Let&apos;s talk.
          </h2>
          <p className="text-base sm:text-lg text-[#424656] max-w-xl mb-8 leading-relaxed">
            We take on a limited number of engagements each quarter to guarantee partner-level involvement and uncompromising execution quality.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#18181b] text-white hover:bg-[#313030] text-sm font-semibold px-8 py-3.5 rounded-full transition-colors cursor-pointer"
            >
              <span>Request a quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href="mailto:alex@devlabs.studio"
              className="min-h-[48px] inline-flex items-center justify-center bg-[#f6f3f2] hover:bg-[#ebe7e7] text-[#1c1b1b] text-sm font-semibold px-8 py-3.5 rounded-full transition-colors"
            >
              alex@devlabs.studio
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
