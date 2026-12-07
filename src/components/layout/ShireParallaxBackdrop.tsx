'use client';

import { useRef } from 'react';
import { ShireRasterLayers } from '@/components/layout/ShireRasterLayers';
import { useShireParallax } from '@/hooks/useShireParallax';

/**
 * Fixed late-afternoon Shire raster parallax backdrop.
 */
export function ShireParallaxBackdrop() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useShireParallax(containerRef);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      data-parallax-mode="raster"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      <ShireRasterLayers reducedMotion={reducedMotion} />
    </div>
  );
}
