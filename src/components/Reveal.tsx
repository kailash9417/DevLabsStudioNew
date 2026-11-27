import { ReactNode, useEffect, useRef, useState } from 'react';

export type RevealVariant = 'up' | 'fade' | 'scale';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
  threshold?: number;
  as?: 'div' | 'section' | 'article' | 'header' | 'aside';
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  variant = 'up',
  threshold = 0.08,
  as: Tag = 'div',
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
      return true;
    }
    return false;
  });

  const [settled, setSettled] = useState<boolean>(visible);

  useEffect(() => {
    if (!visible || settled) return;
    const timer = window.setTimeout(() => setSettled(true), 700 + delay);
    return () => window.clearTimeout(timer);
  }, [visible, settled, delay]);

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node) return;

    // Immediately reveal if already within or above the viewport on mount
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
            break;
          }
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -40px 0px',
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible, threshold]);

  const hiddenClass =
    variant === 'fade'
      ? 'reveal-hidden-fade'
      : variant === 'scale'
        ? 'reveal-hidden-scale'
        : 'reveal-hidden-up';

  const delayClass =
    delay === 60
      ? 'delay-[60ms]'
      : delay === 80
        ? 'delay-[80ms]'
        : delay === 100
          ? 'delay-[100ms]'
          : delay === 120
            ? 'delay-[120ms]'
            : delay === 150
              ? 'delay-[150ms]'
              : delay === 160
                ? 'delay-[160ms]'
                : delay === 180
                  ? 'delay-[180ms]'
                  : delay === 200
                    ? 'delay-[200ms]'
                    : delay === 240
                      ? 'delay-[240ms]'
                      : '';

  return (
    <Tag
      ref={ref as never}
      className={`reveal-base ${delayClass} ${
        visible ? 'reveal-visible' : hiddenClass
      } ${settled ? 'reveal-settled' : ''} ${className}`}
    >
      {children}
    </Tag>
  );
}
