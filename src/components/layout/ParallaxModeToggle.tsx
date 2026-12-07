'use client';

import type { ParallaxMode } from '@/components/layout/shireParallax.types';

export interface ParallaxModeToggleProps {
  mode: ParallaxMode;
  onToggle: () => void;
}

/**
 * Dev-only floating button for toggling the Shire parallax backdrop between
 * procedural SVG and raster WebP modes.
 */
export function ParallaxModeToggle({
  mode,
  onToggle,
}: ParallaxModeToggleProps) {
  const modeLabel = mode === 'raster' ? 'Raster' : 'SVG';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={mode === 'raster'}
      aria-label={`Alternar fundo do Condado (atual: ${modeLabel})`}
      className="fixed bottom-4 left-4 z-50 cursor-pointer rounded border border-pale-gold/50 bg-obsidian/90 px-3 py-1.5 font-mono text-xs font-medium tracking-wide text-parchment shadow-lg backdrop-blur-sm transition-colors duration-200 hover:border-pale-gold hover:bg-obsidian focus-visible:ring-2 focus-visible:ring-gold-glow focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian focus-visible:outline-none"
    >
      BG: {modeLabel}
    </button>
  );
}
