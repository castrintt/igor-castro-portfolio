'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { SHIRE_SCROLL_PROGRESS_CSS_VAR } from '@/components/layout/shireParallax.types';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export interface UseShireParallaxReturn {
  reducedMotion: boolean;
}

function computeScrollProgress(maxScroll: number): number {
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
  const lastViewportRef = useRef<{ width: number; height: number } | null>(null);

  useEffect(() => {
    const container = containerRef.current;

    if (reducedMotion) {
      if (container) {
        container.style.setProperty(SHIRE_SCROLL_PROGRESS_CSS_VAR, '0');
      }
      return;
    }

    let rafId: number | null = null;
    let cachedMaxScroll = 0;
    let lastScrollHeight = document.documentElement.scrollHeight;

    const measureGeometry = () => {
      lastScrollHeight = document.documentElement.scrollHeight;
      cachedMaxScroll = Math.max(
        0,
        lastScrollHeight - window.innerHeight,
      );
    };

    lastViewportRef.current = {
      width: window.innerWidth,
      height: window.innerHeight,
    };
    measureGeometry();

    const applyProgress = () => {
      rafId = null;
      const target = containerRef.current;
      if (!target) {
        return;
      }

      const progress = computeScrollProgress(cachedMaxScroll);
      target.style.setProperty(SHIRE_SCROLL_PROGRESS_CSS_VAR, String(progress));
    };

    const scheduleUpdate = () => {
      if (rafId !== null) {
        return;
      }
      rafId = window.requestAnimationFrame(applyProgress);
    };

    const handleResize = () => {
      const currentWidth = window.innerWidth;
      const currentHeight = window.innerHeight;
      const lastViewport = lastViewportRef.current;

      if (
        lastViewport &&
        currentWidth === lastViewport.width &&
        Math.abs(currentHeight - lastViewport.height) < 120
      ) {
        return;
      }

      lastViewportRef.current = {
        width: currentWidth,
        height: currentHeight,
      };
      measureGeometry();
      scheduleUpdate();
    };

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        const currentScrollHeight = document.documentElement.scrollHeight;
        const currentWidth = window.innerWidth;
        const currentHeight = window.innerHeight;
        const lastViewport = lastViewportRef.current;

        const widthChanged =
          !lastViewport || currentWidth !== lastViewport.width;
        const significantHeightChange =
          !lastViewport ||
          Math.abs(currentHeight - lastViewport.height) >= 120;
        const scrollHeightChanged = currentScrollHeight !== lastScrollHeight;

        if (!widthChanged && !significantHeightChange && !scrollHeightChanged) {
          return;
        }

        lastViewportRef.current = {
          width: currentWidth,
          height: currentHeight,
        };
        measureGeometry();
        scheduleUpdate();
      });
      resizeObserver.observe(document.documentElement);
    }

    applyProgress();

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', handleResize);
      resizeObserver?.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };
  }, [containerRef, reducedMotion]);

  return { reducedMotion };
}
