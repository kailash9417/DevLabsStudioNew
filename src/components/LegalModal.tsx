import { useEffect, useState } from 'react';
import { Check, ShieldCheck, X } from 'lucide-react';
import { LegalModalType } from '../types';

interface LegalModalProps {
  type: LegalModalType;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  const [analyticsEnabled, setAnalyticsEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem('devlabs_analytics') === 'true';
    } catch {
      return false;
    }
  });
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (!type) return;
    setSavedNotice(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [type, onClose]);

  if (!type) return null;

  const saveCookies = (acceptAll: boolean) => {
    const val = acceptAll ? true : analyticsEnabled;
    if (acceptAll) setAnalyticsEnabled(true);
    try {
      localStorage.setItem('devlabs_analytics', String(val));
    } catch {
      // ignore storage failure
    }
    setSavedNotice(true);
    setTimeout(() => {
      onClose();
    }, 500);
  };

  const titles: Record<Exclude<LegalModalType, null>, string> = {
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    security: 'Security & IP Protection',
    cookies: 'Your Privacy & Cookie Choices',
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#18181b]/55 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#e5e2e1] rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#0050cb]" />
            <h2
              id="legal-modal-title"
              className="font-display text-xl font-bold text-[#1c1b1b]"
            >
              {titles[type]}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="min-h-[40px] min-w-[40px] rounded-full hover:bg-[#f0edec] flex items-center justify-center text-[#424656]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {type === 'cookies' ? (
          <div className="space-y-5">
            <p className="text-sm text-[#424656] leading-relaxed">
              Essential cookies keep navigation preferences active. Optional analytics stay disabled unless you choose to enable them.
            </p>
            <div className="p-4 rounded-xl bg-[#f6f3f2] flex items-center justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-[#1c1b1b]">
                  Essential Preferences
                </div>
                <div className="text-xs text-[#424656]">
                  Required for routing and form state. Always active.
                </div>
              </div>
              <span className="text-xs font-mono font-medium text-[#0050cb]">
                Active
              </span>
            </div>

            <label className="p-4 rounded-xl bg-[#f6f3f2] flex items-center justify-between gap-4 cursor-pointer">
              <div>
                <div className="text-sm font-semibold text-[#1c1b1b]">
                  Performance Analytics
                </div>
                <div className="text-xs text-[#424656]">
                  Privacy-preserving page speed and interaction metrics.
                </div>
              </div>
              <input
                type="checkbox"
                checked={analyticsEnabled}
                onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                className="w-5 h-5 accent-[#0050cb] rounded cursor-pointer"
              />
            </label>

            {savedNotice ? (
              <div className="flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-[#0050cb]">
                <Check className="w-4 h-4" />
                <span>Preferences saved</span>
              </div>
            ) : (
              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => saveCookies(false)}
                  className="flex-1 min-h-[44px] px-4 py-2 rounded-full bg-[#f0edec] hover:bg-[#e5e2e1] text-[#1c1b1b] text-sm font-semibold transition-colors"
                >
                  Save preferences
                </button>
                <button
                  type="button"
                  onClick={() => saveCookies(true)}
                  className="flex-1 min-h-[44px] px-4 py-2 rounded-full bg-[#18181b] hover:bg-[#313030] text-white text-sm font-semibold transition-colors"
                >
                  Accept all
                </button>
              </div>
            )}
          </div>
        ) : type === 'privacy' ? (
          <div className="space-y-3 text-sm text-[#424656] leading-relaxed">
            <p>
              DevLabs Studio LLC collects only the information you explicitly submit in project inquiry forms or newsletter signups.
            </p>
            <p>
              Submitted project briefs, attachments, and email correspondence are kept strictly confidential and never sold or shared with third-party brokers.
            </p>
            <p className="text-xs text-[#727687]">
              To request deletion of inquiry records, write to alex@devlabs.studio.
            </p>
          </div>
        ) : type === 'terms' ? (
          <div className="space-y-3 text-sm text-[#424656] leading-relaxed">
            <p>
              All studio engagements are governed by written fixed-milestone statements of work executed between DevLabs Studio LLC (Delaware) and the client.
            </p>
            <p>
              Full intellectual property, source repositories, and custom visual assets transfer 100% to the client upon final milestone settlement.
            </p>
          </div>
        ) : (
          <div className="space-y-3 text-sm text-[#424656] leading-relaxed">
            <p>
              All client staging environments run behind encrypted TLS and access-controlled preview URLs. Mutual NDAs are executed prior to reviewing proprietary specifications or repositories.
            </p>
            <p>
              Production deployments follow strict least-privilege credential hygiene and automated dependency vulnerability audits.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
