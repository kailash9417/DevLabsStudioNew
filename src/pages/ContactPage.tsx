import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  CalendarCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Handshake,
  Info,
  Loader2,
  Mail,
  ShieldCheck,
  Sliders,
  Zap,
} from 'lucide-react';
import { CONTACT_FAQS } from '../data/studioData';
import { Reveal } from '../components/Reveal';

interface ContactPageProps {
  initialService?: string;
  initialBriefPrefix?: string;
}

type ContactField = 'name' | 'email' | 'service' | 'budget' | 'brief' | '';

const SERVICE_OPTIONS = [
  { value: 'business-website', label: 'Business website' },
  { value: 'headless-store', label: 'Headless online store' },
  { value: 'webgl-3d', label: '3D or interactive WebGL experience' },
  { value: 'web-application', label: 'Web application / SaaS platform' },
  { value: 'brand-identity', label: 'Brand identity & design system' },
  { value: 'several-services', label: 'Several services' },
];

const BUDGET_OPTIONS = [
  { value: '2500-5000', label: 'USD 2,500 – 5,000' },
  { value: '5000-10000', label: 'USD 5,000 – 10,000' },
  { value: '10000-25000', label: 'USD 10,000 – 25,000' },
  { value: 'over-25000', label: 'Over USD 25,000' },
];

export function ContactPage({
  initialService = '',
  initialBriefPrefix = '',
}: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(initialService);
  const [budget, setBudget] = useState('');
  const [brief, setBrief] = useState(initialBriefPrefix);
  const [errorMsg, setErrorMsg] = useState('');
  const [invalidField, setInvalidField] = useState<ContactField>('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    email: string;
    serviceLabel: string;
    budgetLabel: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    setService(initialService);
    setBrief(initialBriefPrefix);
  }, [initialService, initialBriefPrefix]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('alex@devlabs.studio').catch(() => {});
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const clearFieldError = (field: ContactField) => {
    if (invalidField === field) {
      setInvalidField('');
      setErrorMsg('');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setInvalidField('name');
      setErrorMsg('Please enter your name or business.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setInvalidField('email');
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!service) {
      setInvalidField('service');
      setErrorMsg('Please select the primary service needed.');
      return;
    }
    if (!budget) {
      setInvalidField('budget');
      setErrorMsg('Please choose an estimated project budget range.');
      return;
    }
    if (!brief.trim()) {
      setInvalidField('brief');
      setErrorMsg(
        'Please share a brief overview of what you would like us to build.',
      );
      return;
    }

    setInvalidField('');
    setErrorMsg('');
    setSubmitting(true);

    const matchedService =
      SERVICE_OPTIONS.find((opt) => opt.value === service)?.label ?? service;
    const matchedBudget =
      BUDGET_OPTIONS.find((opt) => opt.value === budget)?.label ?? budget;

    setTimeout(() => {
      setSubmitting(false);
      setSubmittedRecord({
        name: name.trim(),
        email: email.trim(),
        serviceLabel: matchedService,
        budgetLabel: matchedBudget,
      });
    }, 450);
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setName('');
    setEmail('');
    setService('');
    setBudget('');
    setBrief('');
    setInvalidField('');
    setErrorMsg('');
  };

  return (
    <div className="flex flex-col w-full">
      <section className="w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 py-8 sm:py-12 lg:py-16">
        {/* Top Editorial Header & Direct Contacts */}
        <div className="max-w-4xl space-y-5">
          <p className="text-xs tracking-wider font-semibold text-[#0050cb]">
            Start a Project · Inquiries
          </p>
          <h1
            className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] font-bold text-[#1c1b1b] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            What are you building?
          </h1>
          <p className="text-base sm:text-lg text-[#424656] max-w-2xl leading-relaxed">
            Describe your project below. We review every brief thoroughly and reply by email within 24 hours to discuss scope, timeline, and next steps.
          </p>

          {/* Quick Contact Touchpoints */}
          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#e5e2e1] hover:border-[#1c1b1b] transition-colors text-xs sm:text-sm font-semibold text-[#1c1b1b] cursor-pointer whitespace-nowrap"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-4 h-4 text-[#0050cb]" />
                  <span>Copied alex@devlabs.studio</span>
                </>
              ) : (
                <>
                  <Mail className="w-4 h-4 text-[#0050cb]" />
                  <span>alex@devlabs.studio</span>
                  <Copy className="w-3.5 h-3.5 text-[#595d6d]" />
                </>
              )}
            </button>
            <a
              href="https://linkedin.com"
              rel="noopener noreferrer"
              target="_blank"
              className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#e5e2e1] hover:border-[#1c1b1b] transition-colors text-xs sm:text-sm font-semibold text-[#1c1b1b] whitespace-nowrap"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#595d6d]" />
            </a>
            <a
              href="https://x.com"
              rel="noopener noreferrer"
              target="_blank"
              className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#e5e2e1] hover:border-[#1c1b1b] transition-colors text-xs sm:text-sm font-semibold text-[#1c1b1b] whitespace-nowrap"
            >
              <span>X / Twitter</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#595d6d]" />
            </a>
          </div>
        </div>

        {/* Main Workspace Grid */}
        <div className="mt-10 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Primary Inquiry Form Panel */}
          <Reveal className="lg:col-span-8 bg-white border border-[#e5e2e1] p-6 sm:p-8 lg:p-12 rounded-2xl shadow-xs">
            {submittedRecord ? (
              <div role="status" className="space-y-6 py-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#cbe3f5] flex items-center justify-center text-[#0050cb] shrink-0">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#1c1b1b]">
                      Brief received safely.
                    </h2>
                    <p className="text-sm text-[#424656] mt-1">
                      Thank you, {submittedRecord.name}. Our technical director will review your brief and reply to{' '}
                      <span className="font-semibold text-[#1c1b1b]">
                        {submittedRecord.email}
                      </span>{' '}
                      within 24 hours.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-xl bg-[#f6f3f2] border border-[#e5e2e1] text-sm">
                  <div>
                    <span className="text-xs text-[#595d6d] block">
                      Selected Scope
                    </span>
                    <span className="font-semibold text-[#1c1b1b]">
                      {submittedRecord.serviceLabel}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-[#595d6d] block">
                      Target Budget
                    </span>
                    <span className="font-semibold text-[#1c1b1b] tabular-nums">
                      {submittedRecord.budgetLabel}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#18181b] hover:bg-[#313030] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Submit another project brief
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-7">
                {/* Grid: Name & Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs tracking-wide text-[#424656] font-semibold"
                    >
                      Your name or business{' '}
                      <span className="text-[#0050cb]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      aria-invalid={invalidField === 'name'}
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        clearFieldError('name');
                      }}
                      placeholder="e.g. Acme Corp or Sarah Connor"
                      className={`w-full min-h-[48px] bg-[#f6f3f2] hover:bg-[#f0edec] focus:bg-white px-4 py-3 rounded-xl border text-sm text-[#1c1b1b] placeholder:text-[#595d6d] transition-colors outline-none focus:ring-2 focus:ring-[#0050cb] ${
                        invalidField === 'name'
                          ? 'border-[#ba1a1a]'
                          : 'border-[#e5e2e1]'
                      }`}
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs tracking-wide text-[#424656] font-semibold"
                    >
                      Your email address{' '}
                      <span className="text-[#0050cb]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      aria-invalid={invalidField === 'email'}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearFieldError('email');
                      }}
                      placeholder="you@example.com"
                      className={`w-full min-h-[48px] bg-[#f6f3f2] hover:bg-[#f0edec] focus:bg-white px-4 py-3 rounded-xl border text-sm text-[#1c1b1b] placeholder:text-[#595d6d] transition-colors outline-none focus:ring-2 focus:ring-[#0050cb] ${
                        invalidField === 'email'
                          ? 'border-[#ba1a1a]'
                          : 'border-[#e5e2e1]'
                      }`}
                    />
                  </div>
                </div>

                {/* Grid: Service Needed & Project Budget */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-service"
                      className="block text-xs tracking-wide text-[#424656] font-semibold"
                    >
                      Service needed <span className="text-[#0050cb]">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="contact-service"
                        name="service"
                        required
                        aria-invalid={invalidField === 'service'}
                        value={service}
                        onChange={(e) => {
                          setService(e.target.value);
                          clearFieldError('service');
                        }}
                        className={`w-full min-h-[48px] appearance-none bg-[#f6f3f2] hover:bg-[#f0edec] focus:bg-white px-4 py-3 pr-10 rounded-xl border text-sm text-[#1c1b1b] transition-colors outline-none focus:ring-2 focus:ring-[#0050cb] cursor-pointer ${
                          invalidField === 'service'
                            ? 'border-[#ba1a1a]'
                            : 'border-[#e5e2e1]'
                        }`}
                      >
                        <option value="" disabled>
                          Select a service...
                        </option>
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-[#595d6d] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-budget"
                      className="block text-xs tracking-wide text-[#424656] font-semibold"
                    >
                      Project Budget <span className="text-[#0050cb]">*</span>
                    </label>

                    {/* Desktop Select */}
                    <div className="relative hidden sm:block">
                      <select
                        id="contact-budget"
                        name="budget"
                        required
                        aria-invalid={invalidField === 'budget'}
                        value={budget}
                        onChange={(e) => {
                          setBudget(e.target.value);
                          clearFieldError('budget');
                        }}
                        className={`w-full min-h-[48px] appearance-none bg-[#f6f3f2] hover:bg-[#f0edec] focus:bg-white px-4 py-3 pr-10 rounded-xl border text-sm text-[#1c1b1b] transition-colors outline-none focus:ring-2 focus:ring-[#0050cb] cursor-pointer ${
                          invalidField === 'budget'
                            ? 'border-[#ba1a1a]'
                            : 'border-[#e5e2e1]'
                        }`}
                      >
                        <option value="" disabled>
                          Choose a range
                        </option>
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-[#595d6d] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>

                    {/* Mobile Touch-Friendly Radio Pills */}
                    <div
                      role="radiogroup"
                      aria-label="Project Budget"
                      className="grid grid-cols-2 gap-2 sm:hidden"
                    >
                      {BUDGET_OPTIONS.map((opt) => {
                        const selected = budget === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => {
                              setBudget(opt.value);
                              clearFieldError('budget');
                            }}
                            className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold border transition-colors tabular-nums cursor-pointer ${
                              selected
                                ? 'bg-[#18181b] text-white border-[#18181b]'
                                : invalidField === 'budget'
                                  ? 'bg-[#f6f3f2] text-[#1c1b1b] border-[#ba1a1a]'
                                  : 'bg-[#f6f3f2] text-[#1c1b1b] border-[#e5e2e1]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>

                    <p className="text-xs text-[#424656] pt-1 flex items-center gap-1.5">
                      <Info className="w-3.5 h-3.5 text-[#0050cb] shrink-0" />
                      <span>Projects typically start at USD 2,500.</span>
                    </p>
                  </div>
                </div>

                {/* Brief Description */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="contact-brief"
                      className="block text-xs tracking-wide text-[#424656] font-semibold"
                    >
                      What would you like us to build?{' '}
                      <span className="text-[#0050cb]">*</span>
                    </label>
                    <span className="font-mono text-xs text-[#595d6d] tabular-nums">
                      {brief.length} / 1500
                    </span>
                  </div>
                  <textarea
                    id="contact-brief"
                    name="brief"
                    maxLength={1500}
                    required
                    rows={6}
                    aria-invalid={invalidField === 'brief'}
                    value={brief}
                    onChange={(e) => {
                      setBrief(e.target.value);
                      clearFieldError('brief');
                    }}
                    placeholder="Tell us about your business, the goals of the project, any specific deadlines, and include links to design references or your current site if you have them."
                    className={`w-full bg-[#f6f3f2] hover:bg-[#f0edec] focus:bg-white p-4 rounded-xl border text-sm text-[#1c1b1b] placeholder:text-[#595d6d] transition-colors outline-none focus:ring-2 focus:ring-[#0050cb] resize-y leading-relaxed ${
                      invalidField === 'brief'
                        ? 'border-[#ba1a1a]'
                        : 'border-[#e5e2e1]'
                    }`}
                  />
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="text-xs font-medium text-[#ba1a1a]"
                  >
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 bg-[#18181b] hover:bg-[#313030] disabled:opacity-75 text-white font-display text-base sm:text-lg font-semibold py-3.5 px-8 rounded-full transition-all active:scale-[0.99] cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending project brief...</span>
                    </>
                  ) : (
                    <>
                      <span>Request my quote</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </Reveal>

          {/* Studio Commitments & Legal Entity Column */}
          <Reveal delay={120} className="lg:col-span-4 space-y-6">
            <div className="bg-[#f6f3f2] border border-[#e5e2e1] p-6 lg:p-7 rounded-2xl space-y-5">
              <div className="border-b border-[#e5e2e1] pb-4">
                <h2 className="font-display text-xl font-bold text-[#1c1b1b]">
                  Studio Commitments
                </h2>
                <p className="text-xs text-[#424656] mt-1">
                  Guarantees built into every partnership sprint.
                </p>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-white border border-[#e5e2e1] flex items-center justify-center text-[#0050cb] shrink-0">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#1c1b1b]">
                    Fast response time
                  </h3>
                  <p className="text-xs text-[#424656] mt-0.5 leading-relaxed">
                    Typically within 24 hours with an initial feasibility take and availability window.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-white border border-[#e5e2e1] flex items-center justify-center text-[#0050cb] shrink-0">
                  <Sliders className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#1c1b1b]">
                    Flexible pricing models
                  </h3>
                  <p className="text-xs text-[#424656] mt-0.5 leading-relaxed">
                    Fixed milestone contracts or dedicated studio sprint allocations tailored to your stage.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-white border border-[#e5e2e1] flex items-center justify-center text-[#0050cb] shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#1c1b1b]">
                    Strict NDA &amp; IP security
                  </h3>
                  <p className="text-xs text-[#424656] mt-0.5 leading-relaxed">
                    Your concepts, codebase, and business logic remain strictly confidential and 100% your IP.
                  </p>
                </div>
              </div>
            </div>

            {/* Registered Entity */}
            <div className="bg-white border border-[#e5e2e1] p-6 lg:p-7 rounded-2xl space-y-3">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#0050cb]" />
                <span className="text-xs font-semibold text-[#1c1b1b]">
                  Registered Entity
                </span>
              </div>
              <div className="text-sm text-[#424656] space-y-0.5">
                <p className="font-semibold text-[#1c1b1b]">
                  DevLabs Studio LLC
                </p>
                <p>Registered in Delaware, USA</p>
                <p>8 The Green, Ste B</p>
                <p>Dover, DE 19901, USA</p>
              </div>
              <div className="pt-2 border-t border-[#f0edec] flex items-center gap-2 text-xs font-semibold text-[#0050cb]">
                <CalendarCheck className="w-3.5 h-3.5 shrink-0" />
                <span>Accepting Q2 / Q3 2026 partnerships</span>
              </div>
            </div>

            {/* Founder Collaboration Metric Card */}
            <div className="p-6 rounded-2xl bg-[#0050cb] text-white flex items-center justify-between gap-4">
              <div>
                <div className="font-display text-4xl font-bold leading-none tabular-nums">
                  100%
                </div>
                <div className="text-xs tracking-wide opacity-95 mt-2 font-medium">
                  Founder Direct Collaboration
                </div>
              </div>
              <div className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                <Handshake className="w-5 h-5 text-white" />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Interactive FAQ Accordion */}
        <div className="mt-16 lg:mt-24 max-w-4xl mx-auto space-y-8">
          <Reveal className="text-center space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1c1b1b]">
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base text-[#424656]">
              Everything you need to know about initiating a build with DevLabs.
            </p>
          </Reveal>

          <Reveal delay={80} className="space-y-3">
            {CONTACT_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="bg-white border border-[#e5e2e1] rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full min-h-[56px] p-5 sm:p-6 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0050cb]"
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
                    <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-3 border-t border-[#f0edec] text-sm text-[#424656] leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
