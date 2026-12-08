'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Reveals child content smoothly when entering the viewport via IntersectionObserver.
 * Renders immediately without motion when `prefers-reduced-motion: reduce` is active.
 */
export function ScrollReveal({
  children,
  className = '',
  delayMs = 0,
}: ScrollRevealProps) {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const element = containerRef.current;
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -32px 0px',
      },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [reducedMotion]);

  const isObserverUnavailable =
    typeof window !== 'undefined' && typeof IntersectionObserver === 'undefined';
  const shouldShow = reducedMotion || isVisible || isObserverUnavailable;

  return (
    <div
      ref={containerRef}
      style={
        !reducedMotion && delayMs > 0
          ? { transitionDelay: `${delayMs}ms` }
          : undefined
      }
      className={`${
        reducedMotion
          ? 'opacity-100'
          : `transition-[opacity,transform] duration-700 ease-out ${
              shouldShow
                ? 'translate-y-0 opacity-100'
                : 'translate-y-4 opacity-0 will-change-transform'
            }`
      } ${className}`.trim()}
    >
      {children}
    </div>
  );
}
