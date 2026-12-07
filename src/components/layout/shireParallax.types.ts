import { withBasePath } from '@/lib/assetPath';

/**
 * Contracts, layer configuration, and panoramic coverage math for the
 * Shire horizontal parallax backdrop.
 */

export type ShireLayerId =
  | 'sky-moonlight'
  | 'distant-mountains'
  | 'rolling-hills'
  | 'hobbit-village'
  | 'foreground-foliage';

export interface ShireLayerConfig {
  readonly id: ShireLayerId;
  readonly label: string;
  /** Relative parallax velocity multiplier (0 = static, 1 = fastest foreground). */
  readonly speedFactor: number;
  /** Maximum horizontal leftward shift as a percentage of the layer's own width (0..100). */
  readonly maxShiftPercent: number;
  /** Layer width as a percentage of the viewport container (>= 100) to prevent edge gaps. */
  readonly widthPercent: number;
  /** Horizontal overscan beyond 100% viewport width (`widthPercent - 100`). */
  readonly overscanPercent: number;
  /** Initial zoom scale at scroll progress 0. */
  readonly initialScale: number;
  /** Final zoom scale at scroll progress 1. */
  readonly finalScale: number;
  /** CSS transform-origin used during zoom-out reveal. */
  readonly transformOrigin: string;
  /** Stacking order inside the fixed backdrop container. */
  readonly zIndex: number;
  /** Public raster WebP asset path. */
  readonly assetPath: string;
}

export const SHIRE_SCROLL_PROGRESS_CSS_VAR = '--shire-scroll-progress' as const;

export const PANORAMIC_VIEWPORT_BOUNDS = {
  minWidthPx: 320,
  maxWidthPx: 2560,
} as const;

export const DEFAULT_PANORAMIC_SAFETY_MARGIN_PERCENT = 2;

/**
 * Computes the minimum layer width (as a percentage of the viewport) required
 * so that shifting left by `maxShiftPercent` (of the layer's own width) at
 * `progress = 1` never exposes a blank right edge across 320px–2560px viewports.
 *
 * Derivation:
 *   visibleRatio = (widthPercent / 100) * (1 - maxShiftPercent / 100) >= 1
 *   => widthPercent >= 100 / (1 - maxShiftPercent / 100)
 */
export function calculateRequiredWidthPercent(
  maxShiftPercent: number,
  safetyMarginPercent: number = DEFAULT_PANORAMIC_SAFETY_MARGIN_PERCENT,
): number {
  if (maxShiftPercent < 0 || maxShiftPercent >= 100) {
    throw new RangeError(
      `maxShiftPercent must be in [0, 100), received ${maxShiftPercent}`,
    );
  }

  const minimumWidth = 100 / (1 - maxShiftPercent / 100);
  return Math.ceil(minimumWidth + Math.max(0, safetyMarginPercent));
}

/**
 * Verifies that a layer's `widthPercent` and `maxShiftPercent` guarantee
 * full horizontal viewport coverage at both `progress = 0` and `progress = 1`.
 */
export function hasSafePanoramicCoverage(layer: ShireLayerConfig): boolean {
  if (
    layer.widthPercent < 100 ||
    layer.maxShiftPercent < 0 ||
    layer.maxShiftPercent >= 100
  ) {
    return false;
  }

  const remainingViewportCoverage =
    (layer.widthPercent / 100) * (1 - layer.maxShiftPercent / 100);

  return remainingViewportCoverage >= 1;
}

/**
 * Builds the GPU-composited transform combining horizontal scroll parallax
 * and zoom-out reveal, or locks to neutral transform when reduced motion is active.
 */
export function getShireLayerTransform(
  layer: ShireLayerConfig,
  reducedMotion: boolean,
): string {
  if (reducedMotion) {
    return 'translate3d(0, 0px, 0) scale(1)';
  }

  const scaleDelta = Number((layer.initialScale - layer.finalScale).toFixed(4));
  return `translate3d(calc(var(${SHIRE_SCROLL_PROGRESS_CSS_VAR}, 0) * -${layer.maxShiftPercent}%), 0, 0) scale(calc(${layer.initialScale} - var(${SHIRE_SCROLL_PROGRESS_CSS_VAR}, 0) * ${scaleDelta}))`;
}

/**
 * Ordered from farthest (`zIndex: 1`) to nearest (`zIndex: 5`).
 * Every layer satisfies `hasSafePanoramicCoverage(layer) === true`.
 */
export const SHIRE_LAYERS: readonly ShireLayerConfig[] = [
  {
    id: 'sky-moonlight',
    label: 'Sky & Moonlight',
    speedFactor: 0.08,
    maxShiftPercent: 2,
    widthPercent: 105,
    overscanPercent: 5,
    initialScale: 1.04,
    finalScale: 1.0,
    transformOrigin: '50% 45%',
    zIndex: 1,
    assetPath: withBasePath('/images/shire/layer-1-sky-moonlight.webp'),
  },
  {
    id: 'distant-mountains',
    label: 'Distant Mountains',
    speedFactor: 0.25,
    maxShiftPercent: 6,
    widthPercent: 110,
    overscanPercent: 10,
    initialScale: 1.08,
    finalScale: 1.0,
    transformOrigin: '45% 80%',
    zIndex: 2,
    assetPath: withBasePath('/images/shire/layer-2-distant-mountains.webp'),
  },
  {
    id: 'rolling-hills',
    label: 'Rolling Hills',
    speedFactor: 0.5,
    maxShiftPercent: 12,
    widthPercent: 118,
    overscanPercent: 18,
    initialScale: 1.14,
    finalScale: 1.0,
    transformOrigin: '42% 82%',
    zIndex: 3,
    assetPath: withBasePath('/images/shire/layer-3-rolling-hills.webp'),
  },
  {
    id: 'hobbit-village',
    label: 'Hobbit Village & Trees',
    speedFactor: 0.78,
    maxShiftPercent: 18,
    widthPercent: 126,
    overscanPercent: 26,
    initialScale: 1.2,
    finalScale: 1.0,
    transformOrigin: '38% 82%',
    zIndex: 4,
    assetPath: withBasePath('/images/shire/layer-4-hobbit-village.webp'),
  },
  {
    id: 'foreground-foliage',
    label: 'Foreground Road & Foliage',
    speedFactor: 1.0,
    maxShiftPercent: 24,
    widthPercent: 136,
    overscanPercent: 36,
    initialScale: 1.32,
    finalScale: 1.0,
    transformOrigin: '35% 88%',
    zIndex: 5,
    assetPath: withBasePath('/images/shire/layer-5-foreground-foliage.webp'),
  },
] as const;

export const SHIRE_LAYERS_BY_ID: Readonly<Record<ShireLayerId, ShireLayerConfig>> =
  {
    'sky-moonlight': SHIRE_LAYERS[0],
    'distant-mountains': SHIRE_LAYERS[1],
    'rolling-hills': SHIRE_LAYERS[2],
    'hobbit-village': SHIRE_LAYERS[3],
    'foreground-foliage': SHIRE_LAYERS[4],
  };

export interface ShireParallaxEngineSpec {
  readonly cssProgressVar: typeof SHIRE_SCROLL_PROGRESS_CSS_VAR;
  readonly layers: readonly ShireLayerConfig[];
}

export const SHIRE_PARALLAX_SPEC: ShireParallaxEngineSpec = {
  cssProgressVar: SHIRE_SCROLL_PROGRESS_CSS_VAR,
  layers: SHIRE_LAYERS,
};
