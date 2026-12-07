import {
  SHIRE_LAYERS,
  SHIRE_SCROLL_PROGRESS_CSS_VAR,
  type ShireLayerConfig,
} from '@/components/layout/shireParallax.types';

interface ShireRasterLayersProps {
  reducedMotion: boolean;
}

function getLayerTransform(
  layer: ShireLayerConfig,
  reducedMotion: boolean,
): string {
  if (reducedMotion) {
    return 'translate3d(0, 0px, 0)';
  }

  return `translate3d(calc(var(${SHIRE_SCROLL_PROGRESS_CSS_VAR}, 0) * -${layer.maxShiftPercent}%), 0, 0)`;
}

/**
 * Renders the 5 nocturnal Shire raster WebP parallax layers and a
 * contrast-preserving scrim so foreground parchment text remains WCAG AA legible.
 */
export function ShireRasterLayers({ reducedMotion }: ShireRasterLayersProps) {
  return (
    <div
      aria-hidden="true"
      data-shire-mode="raster"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {SHIRE_LAYERS.map((layer) => (
        <div
          key={layer.id}
          data-shire-layer={layer.id}
          className="absolute inset-y-0 left-0"
          style={{
            width: `${layer.widthPercent}%`,
            zIndex: layer.zIndex,
            transform: getLayerTransform(layer, reducedMotion),
            willChange: reducedMotion ? undefined : 'transform',
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- Static export requires native <img> for pre-optimized WebP parallax layers */}
          <img
            src={layer.assetPath}
            alt=""
            aria-hidden="true"
            decoding="async"
            draggable={false}
            className="h-full w-full object-cover object-bottom"
          />
        </div>
      ))}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          zIndex: 10,
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(11, 12, 16, 0.28) 0%, rgba(11, 12, 16, 0.68) 100%), linear-gradient(180deg, rgba(11, 12, 16, 0.56) 0%, rgba(11, 12, 16, 0.36) 45%, rgba(11, 12, 16, 0.78) 100%)',
        }}
      />
    </div>
  );
}
