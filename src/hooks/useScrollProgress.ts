'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export interface ScrollProgressState {
  progress: number;
  reducedMotion: boolean;
}

function calculateScrollProgress(): number {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return 0;
  }

  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  if (scrollableHeight <= 0) {
    return 0;
  }

  const rawProgress = window.scrollY / scrollableHeight;
  return Math.min(1, Math.max(0, rawProgress));
}

/**
 * Tracks normalized vertical scroll progress (0..1) via a passive listener
 * throttled with `requestAnimationFrame`. Returns static 0 when reduced motion
 * is preferred, with zero scroll-jacking.
 */
export function useScrollProgress(): ScrollProgressState {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      return;
    }

    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      setProgress(calculateScrollProgress());
    };

    const scheduleUpdate = () => {
      if (rafId !== null) {
        return;
      }
      rafId = window.requestAnimationFrame(updateProgress);
    };

    scheduleUpdate();

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [reducedMotion]);

  return {
    progress: reducedMotion ? 0 : progress,
    reducedMotion,
  };
}
