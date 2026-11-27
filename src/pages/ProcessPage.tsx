import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  MessageSquare,
  Receipt,
  ShieldCheck,
} from 'lucide-react';
import { PROCESS_FAQS, PROCESS_STAGES } from '../data/studioData';
import { PageRoute } from '../types';
import { Reveal } from '../components/Reveal';

interface ProcessPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function ProcessPage({ onNavigate }: ProcessPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto w-full px-5 sm:px-6 lg:px-10 pt-8 pb-14 lg:pt-16 lg:pb-20">
        <div className="max-w-4xl">
          <p className="text-xs uppercase tracking-widest text-[#0050cb] font-semibold mb-4">
            Our Process · How We Work
          </p>
          <h1
            className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] font-bold tracking-tight text-[#1c1b1b] mb-5"
            style={{ textWrap: 'balance' }}
          >
            From brief to launch.
          </h1>
          <p className="text-base sm:text-lg text-[#424656] max-w-2xl leading-relaxed">
            A transparent, milestone-driven workflow engineered to deliver high-craft digital products on time, with zero friction and no unnecessary agency overhead.
          </p>

          {/* 3-Metric Strip */}
          <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-8 bg-white border border-[#e5e2e1] p-4 sm:p-6 rounded-xl max-w-3xl">
            <div>
              <div className="text-[11px] sm:text-xs uppercase tracking-wider text-[#727687] mb-1">
                Pacing
              </div>
              <div className="font-display text-base sm:text-2xl font-bold text-[#1c1b1b] tabular-nums">
                3–6 Weeks
              </div>
            </div>
            <div className="border-l border-[#e5e2e1] pl-3 sm:pl-6">
              <div className="text-[11px] sm:text-xs uppercase tracking-wider text-[#727687] mb-1">
                Pricing Model
              </div>
              <div className="font-display text-base sm:text-2xl font-bold text-[#1c1b1b]">
                Fixed Milestone
              </div>
            </div>
            <div className="border-l border-[#e5e2e1] pl-3 sm:pl-6">
              <div className="text-[11px] sm:text-xs uppercase tracking-wider text-[#727687] mb-1">
                Ownership
              </div>
              <div className="font-display text-base sm:text-2xl font-bold text-[#0050cb] tabular-nums">
                100% IP Transfer
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Methodology Breakdown */}
      <section className="max-w-7xl mx-auto w-full px-5 sm:px-6 lg:px-10 py-10 md:py-16">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs text-[#0050cb] font-semibold tracking-wider uppercase block mb-2">
              Linear Execution
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1c1b1b] tracking-tight">
              Structured in four distinct stages
            </h2>
          </div>
          <p className="text-sm text-[#424656] max-w-md leading-relaxed">
            Every project follows this deterministic sequence. You always know current status, upcoming milestones, and explicit deliverables.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {PROCESS_STAGES.map((stage, idx) => (
            <Reveal
              key={stage.number}
              delay={(idx % 2) * 100}
              className="bg-white border border-[#e5e2e1] p-6 sm:p-8 lg:p-10 rounded-2xl flex flex-col justify-between transition-all hover:shadow-md relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-[#f0edec] group-hover:bg-[#0050cb] transition-colors" />
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2 text-xs text-[#424656]">
                    <span className="font-display text-2xl font-bold text-[#0050cb] tabular-nums">
                      {stage.number}
                    </span>
                    <span aria-hidden="true" className="text-[#c2c6d8]">
                      /
                    </span>
                    <span className="font-semibold text-[#1c1b1b]">
                      {stage.badge}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#727687] tabular-nums">
                    {stage.timeline}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1c1b1b] mb-3">
                  {stage.title}
                </h3>
                <p className="text-sm sm:text-base text-[#424656] leading-relaxed mb-8">
                  {stage.description}
                </p>
              </div>

              <div className="bg-[#f6f3f2] p-5 rounded-xl">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#1c1b1b] mb-3">
                  Milestone Deliverables
                </div>
                <ul className="space-y-2.5 text-sm text-[#424656]">
                  {stage.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0050cb] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Studio Guarantees & Principles */}
      <section className="max-w-7xl mx-auto w-full px-5 sm:px-6 lg:px-10 py-12 md:py-20">
        <div className="bg-[#f0edec] p-6 sm:p-10 lg:p-14 rounded-2xl">
          <Reveal className="max-w-3xl mb-10">
            <span className="text-xs uppercase tracking-wider text-[#0050cb] font-semibold block mb-2">
              Our Commitments
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1c1b1b] tracking-tight">
              Studio guarantees &amp; principles
            </h2>
            <p className="text-sm sm:text-base text-[#424656] mt-3 leading-relaxed">
              We operate as an unbundled, high-velocity engineering and design studio. Here is how we safeguard your time and investment.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Reveal delay={0} className="bg-white p-7 rounded-xl border border-[#e5e2e1] flex flex-col">
              <div className="w-11 h-11 rounded-full bg-[#cbe3f5] flex items-center justify-center mb-5 text-[#051e2b]">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl font-semibold text-[#1c1b1b] mb-2.5">
                Direct communication
              </h3>
              <p className="text-sm text-[#424656] leading-relaxed">
                Work directly with senior designers and engineers. No account managers, junior proxies, or middle layers diluting your feedback.
              </p>
            </Reveal>

            <Reveal delay={100} className="bg-white p-7 rounded-xl border border-[#e5e2e1] flex flex-col">
              <div className="w-11 h-11 rounded-full bg-[#cbe3f5] flex items-center justify-center mb-5 text-[#051e2b]">
                <Receipt className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl font-semibold text-[#1c1b1b] mb-2.5">
                Fixed scope &amp; price
              </h3>
              <p className="text-sm text-[#424656] leading-relaxed">
                All quotes are fixed-fee milestone based. Any additional out-of-scope work requires your explicit prior approval and clear estimates.
              </p>
            </Reveal>

            <Reveal delay={200} className="bg-white p-7 rounded-xl border border-[#e5e2e1] flex flex-col">
              <div className="w-11 h-11 rounded-full bg-[#cbe3f5] flex items-center justify-center mb-5 text-[#051e2b]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl font-semibold text-[#1c1b1b] mb-2.5">
                Full IP ownership
              </h3>
              <p className="text-sm text-[#424656] leading-relaxed">
                100% of code, design files, component libraries, animations, and assets belong to you upon final payment with unencumbered licensing.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="max-w-7xl mx-auto w-full px-5 sm:px-6 lg:px-10 py-12">
        <div className="max-w-3xl mx-auto">
          <Reveal className="text-center mb-10">
            <span className="text-xs uppercase tracking-wider text-[#0050cb] font-semibold block mb-2">
              Common Inquiries
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1c1b1b] tracking-tight">
              Frequently asked questions
            </h2>
          </Reveal>

          <Reveal delay={80} className="space-y-3">
            {PROCESS_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="bg-white rounded-xl border border-[#e5e2e1] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full min-h-[56px] text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0050cb]"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-[#1c1b1b]">
                      {faq.question}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full bg-[#f0edec] flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      <ChevronDown className="w-4 h-4 text-[#1c1b1b]" />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-sm sm:text-base text-[#424656] leading-relaxed border-t border-[#f0edec] pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* Closing CTA Banner */}
      <section className="max-w-7xl mx-auto w-full px-5 sm:px-6 lg:px-10 py-14 lg:py-20">
        <Reveal
          variant="scale"
          className="bg-[#18181b] text-[#f3f0ef] rounded-2xl p-8 sm:p-12 lg:p-16 relative overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div className="absolute -right-20 -bottom-20 w-72 h-72 bg-[#0050cb]/25 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-2xl relative z-10">
            <span className="text-xs uppercase tracking-wider text-[#cee6f8] font-semibold block mb-3">
              Initiate Project
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
              Ready to start?
            </h2>
            <p className="text-base sm:text-lg text-[#dcd9d9] max-w-xl leading-relaxed">
              Tell us about your timeline, targets, and scope. We will review your materials and respond within 24 hours with an initial estimation.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#0066ff] hover:bg-[#0050cb] text-white text-sm font-semibold px-7 py-3.5 rounded-full transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Request your quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="mailto:alex@devlabs.studio"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold px-6 py-3.5 rounded-full transition-colors whitespace-nowrap"
            >
              <span>Email studio directly</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
