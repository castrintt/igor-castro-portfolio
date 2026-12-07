'use client';

import { useRef } from 'react';
import { ParallaxModeToggle } from '@/components/layout/ParallaxModeToggle';
import { ShireRasterLayers } from '@/components/layout/ShireRasterLayers';
import { ShireSvgLayers } from '@/components/layout/ShireSvgLayers';
import { useParallaxMode } from '@/hooks/useParallaxMode';
import { useShireParallax } from '@/hooks/useShireParallax';

/**
 * Fixed dual-mode nocturnal Shire parallax backdrop.
 * Strictly mounts only the active renderer (`svg` or `raster`) so inactive mode assets are never fetched.
 */
export function ShireParallaxBackdrop() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { mode, toggleMode } = useParallaxMode();
  const { reducedMotion } = useShireParallax(containerRef);

  return (
    <>
      <div
        ref={containerRef}
        aria-hidden="true"
        data-reduced-motion={reducedMotion ? 'true' : 'false'}
        data-parallax-mode={mode}
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      >
        {mode === 'svg' ? (
          <ShireSvgLayers reducedMotion={reducedMotion} />
        ) : (
          <ShireRasterLayers reducedMotion={reducedMotion} />
        )}
      </div>
      {process.env.NODE_ENV === 'development' ? (
        <ParallaxModeToggle mode={mode} onToggle={toggleMode} />
      ) : null}
    </>
  );
}
