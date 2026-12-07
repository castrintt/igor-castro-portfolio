'use client';

import { useEffect, type RefObject } from 'react';
import { SHIRE_SCROLL_PROGRESS_CSS_VAR } from '@/components/layout/shireParallax.types';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export interface UseShireParallaxReturn {
  reducedMotion: boolean;
}

function computeScrollProgress(): number {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  if (maxScroll <= 0) {
    return 0;
  }

  const rawProgress = window.scrollY / maxScroll;
  if (!Number.isFinite(rawProgress)) {
    return 0;
  }

  return Math.min(1, Math.max(0, rawProgress));
}

/**
 * Drives the `--shire-scroll-progress` CSS custom property (`[0, 1]`) directly on
 * `containerRef.current` via passive `scroll`/`resize` listeners and `requestAnimationFrame`,
 * avoiding React re-renders during scroll. Disables listeners and resets progress to `'0'`
 * when `prefers-reduced-motion: reduce` is active.
 */
export function useShireParallax(
  containerRef: RefObject<HTMLElement | null>,
): UseShireParallaxReturn {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;

    if (reducedMotion) {
      if (container) {
        container.style.setProperty(SHIRE_SCROLL_PROGRESS_CSS_VAR, '0');
      }
      return;
    }

    let rafId: number | null = null;

    const applyProgress = () => {
      rafId = null;
      const target = containerRef.current;
      if (!target) {
        return;
      }

      const progress = computeScrollProgress();
      target.style.setProperty(SHIRE_SCROLL_PROGRESS_CSS_VAR, String(progress));
    };

    const scheduleUpdate = () => {
      if (rafId !== null) {
        return;
      }
      rafId = window.requestAnimationFrame(applyProgress);
    };

    applyProgress();

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };
  }, [containerRef, reducedMotion]);

  return { reducedMotion };
}
