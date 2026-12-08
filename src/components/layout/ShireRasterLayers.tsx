import { ShireAtmosphere } from '@/components/layout/ShireAtmosphere';
import {
  SHIRE_LAYERS,
  getShireLayerTransform,
} from '@/components/layout/shireParallax.types';

interface ShireRasterLayersProps {
  reducedMotion: boolean;
}

const MOBILE_HIDDEN_LAYER_IDS = new Set<string>([
  'distant-mountains',
  'rolling-hills',
]);

/**
 * Renders the 5 late-afternoon Shire raster WebP parallax layers, a subtle
 * warm-dusk horizon atmospheric glow, and a twilight scrim so foreground
 * parchment text (`#EAE0C8`) remains WCAG AA legible without crushing the sunset.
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
          className={`absolute inset-y-0 left-0${
            MOBILE_HIDDEN_LAYER_IDS.has(layer.id) ? ' hidden md:block' : ''
          }`}
          style={{
            width: `${layer.widthPercent}%`,
            zIndex: layer.zIndex,
            transform: getShireLayerTransform(layer, reducedMotion),
            transformOrigin: layer.transformOrigin,
            backfaceVisibility: 'hidden',
            willChange: 'transform',
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- Static export requires native <img> for pre-optimized WebP parallax layers */}
          <img
            src={layer.assetPath}
            alt=""
            aria-hidden="true"
            width={1376}
            height={768}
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
          zIndex: 3,
          background:
            'radial-gradient(ellipse 90% 45% at 55% 60%, rgba(217, 138, 72, 0.14) 0%, rgba(176, 96, 68, 0.06) 48%, transparent 78%)',
        }}
      />

      <ShireAtmosphere reducedMotion={reducedMotion} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          zIndex: 10,
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(24, 18, 30, 0.24) 0%, rgba(20, 15, 26, 0.56) 100%), linear-gradient(180deg, rgba(18, 17, 32, 0.42) 0%, rgba(28, 19, 28, 0.34) 48%, rgba(20, 15, 22, 0.58) 100%)',
        }}
      />
    </div>
  );
}
