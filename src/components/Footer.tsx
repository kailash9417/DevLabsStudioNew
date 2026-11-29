import { FormEvent, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { LegalModalType, PageRoute } from '../types';
import { DevLabsMark } from './Header';
import { Reveal } from './Reveal';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onOpenLegal: (type: LegalModalType) => void;
}

export function Footer({ onNavigate, onOpenLegal }: FooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    setStatus('success');
    setErrorMsg('');
    setEmail('');
  };

  return (
    <footer className="w-full bg-[#f6f3f2] border-t border-[#e5e2e1] pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 pt-14 md:pt-16">
        {/* Newsletter Band */}
        <Reveal className="bg-white p-6 sm:p-8 lg:p-10 rounded-2xl border border-[#e5e2e1] mb-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-md">
            <h3 className="font-display text-xl font-semibold text-[#1c1b1b] mb-1.5">
              Studio newsletter
            </h3>
            <p className="text-sm text-[#424656] leading-relaxed">
              New websites from the studio, engineering notes, and occasional availability updates. No more than once a month.
            </p>
          </div>

          <div className="w-full lg:max-w-md">
            {status === 'success' ? (
              <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[#cbe3f5]/60 text-[#051e2b] text-sm font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#0050cb] shrink-0" />
                <span>Subscribed. Check your inbox to confirm.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="space-y-2">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  <label htmlFor="footer-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    aria-invalid={status === 'error'}
                    placeholder="you@company.com"
                    className={`flex-1 min-h-[44px] bg-[#f6f3f2] px-4 py-2.5 rounded-full border text-sm text-[#1c1b1b] placeholder:text-[#595d6d] focus:outline-none focus:ring-2 focus:ring-[#0050cb] focus:bg-white transition-colors ${
                      status === 'error'
                        ? 'border-[#ba1a1a]'
                        : 'border-[#e5e2e1]'
                    }`}
                  />
                  <button
                    type="submit"
                    className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#18181b] hover:bg-[#313030] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Subscribe
                  </button>
                </div>
                {status === 'error' && (
                  <p role="alert" className="text-xs text-[#ba1a1a] pl-2">
                    {errorMsg}
                  </p>
                )}
                <p className="text-xs text-[#595d6d] pl-2">
                  Unsubscribe anytime.{' '}
                  <button
                    type="button"
                    onClick={() => onOpenLegal('privacy')}
                    className="underline hover:text-[#1c1b1b] transition-colors cursor-pointer"
                  >
                    Privacy policy
                  </button>
                </p>
              </form>
            )}
          </div>
        </Reveal>

        {/* Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#e5e2e1]">
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2.5 group text-left"
            >
              <DevLabsMark className="w-7 h-7" />
              <span className="font-display text-lg font-bold tracking-tight text-[#1c1b1b]">
                DevLabs
              </span>
            </button>
            <p className="text-sm text-[#424656] max-w-xs leading-relaxed">
              Custom websites and digital platforms for ambitious businesses. Design, technical engineering, and ongoing advisory.
            </p>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1c1b1b]">
              Studio
            </h4>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  { label: 'Portfolio', route: 'portfolio' },
                  { label: 'Process', route: 'process' },
                  { label: 'Services', route: 'services' },
                  { label: 'About', route: 'about' },
                  { label: 'Request a quote', route: 'contact' },
                ] as { label: string; route: PageRoute }[]
              ).map((item) => (
                <li key={item.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.route)}
                    className="text-[#424656] hover:text-[#1c1b1b] transition-colors text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1c1b1b]">
              Legal
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="text-[#424656] hover:text-[#1c1b1b] transition-colors text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="text-[#424656] hover:text-[#1c1b1b] transition-colors text-left"
                >
                  Terms of Service
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('security')}
                  className="text-[#424656] hover:text-[#1c1b1b] transition-colors text-left"
                >
                  Security
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('cookies')}
                  className="text-[#424656] hover:text-[#1c1b1b] transition-colors text-left"
                >
                  Cookie Settings
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1c1b1b]">
              Contact
            </h4>
            <div className="space-y-1.5 text-sm text-[#424656]">
              <p>
                <a
                  href="mailto:alex@devlabs.studio"
                  className="text-[#0050cb] font-medium hover:underline"
                >
                  alex@devlabs.studio
                </a>
              </p>
              <p className="pt-2 text-[#1c1b1b] font-medium">
                DevLabs Studio LLC
              </p>
              <p>Registered in Delaware, USA</p>
              <p>8 The Green, Ste B</p>
              <p>Dover, DE 19901, USA</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#595d6d]">
          <p>© 2026 DevLabs Studio. All rights reserved.</p>
          <p>Independent studio. Working worldwide.</p>
        </div>
      </div>
    </footer>
  );
}
