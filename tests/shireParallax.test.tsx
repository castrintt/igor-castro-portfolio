import { cleanup, render } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ShireParallaxBackdrop } from '@/components/layout/ShireParallaxBackdrop';
import { ShireRasterLayers } from '@/components/layout/ShireRasterLayers';
import {
  SHIRE_LAYERS,
  SHIRE_SCROLL_PROGRESS_CSS_VAR,
  calculateRequiredWidthPercent,
  getShireLayerTransform,
  hasSafePanoramicCoverage,
  type ShireLayerConfig,
} from '@/components/layout/shireParallax.types';

describe('ShireParallaxBackdrop raster mode & panoramic math', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('renders raster mode directly with 5 WebP layers, no SVG toggle, and passes axe', async () => {
    // Arrange & Act
    const { container } = render(<ShireParallaxBackdrop />);

    // Assert
    expect(container.querySelector('[data-parallax-mode="raster"]')).toBeInTheDocument();
    expect(container.querySelector('[data-shire-mode="raster"]')).toBeInTheDocument();
    expect(container.querySelector('[data-shire-mode="svg"]')).not.toBeInTheDocument();
    expect(container.querySelectorAll('img')).toHaveLength(5);
    expect(container.querySelectorAll('[data-shire-layer]')).toHaveLength(5);
    expect(container.querySelector('button')).not.toBeInTheDocument();

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('validates safe panoramic coverage for all 5 SHIRE_LAYERS', () => {
    // Arrange & Act & Assert
    expect(SHIRE_LAYERS).toHaveLength(5);
    for (const layer of SHIRE_LAYERS) {
      expect(hasSafePanoramicCoverage(layer)).toBe(true);
    }
  });

  it('rejects unsafe panoramic layer configurations and out-of-range shift percentages', () => {
    // Arrange
    const baseLayer: ShireLayerConfig = SHIRE_LAYERS[0];
    const narrowLayer: ShireLayerConfig = { ...baseLayer, widthPercent: 99 };
    const insufficientOverscanLayer: ShireLayerConfig = {
      ...baseLayer,
      widthPercent: 110,
      maxShiftPercent: 20,
    };
    const negativeShiftLayer: ShireLayerConfig = {
      ...baseLayer,
      maxShiftPercent: -1,
    };
    const fullShiftLayer: ShireLayerConfig = {
      ...baseLayer,
      maxShiftPercent: 100,
    };

    // Act & Assert
    expect(hasSafePanoramicCoverage(narrowLayer)).toBe(false);
    expect(hasSafePanoramicCoverage(insufficientOverscanLayer)).toBe(false);
    expect(hasSafePanoramicCoverage(negativeShiftLayer)).toBe(false);
    expect(hasSafePanoramicCoverage(fullShiftLayer)).toBe(false);

    expect(() => calculateRequiredWidthPercent(-1)).toThrow(RangeError);
    expect(() => calculateRequiredWidthPercent(100)).toThrow(RangeError);
    expect(calculateRequiredWidthPercent(24)).toBeGreaterThanOrEqual(132);
  });

  it('configures zoom-out reveal scales and transformOrigins for all 5 layers and locks to scale(1) under reducedMotion', () => {
    // Arrange
    const expectedScales: Record<
      ShireLayerConfig['id'],
      { initial: number; final: number; origin: string }
    > = {
      'sky-moonlight': { initial: 1.04, final: 1.0, origin: '50% 45%' },
      'distant-mountains': { initial: 1.08, final: 1.0, origin: '45% 80%' },
      'rolling-hills': { initial: 1.14, final: 1.0, origin: '42% 82%' },
      'hobbit-village': { initial: 1.2, final: 1.0, origin: '38% 82%' },
      'foreground-foliage': { initial: 1.32, final: 1.0, origin: '35% 88%' },
    };

    // Act & Assert
    for (const layer of SHIRE_LAYERS) {
      const spec = expectedScales[layer.id];
      expect(layer.initialScale).toBe(spec.initial);
      expect(layer.finalScale).toBe(spec.final);
      expect(layer.transformOrigin).toBe(spec.origin);

      const activeTransform = getShireLayerTransform(layer, false);
      expect(activeTransform).toContain(`var(${SHIRE_SCROLL_PROGRESS_CSS_VAR}, 0)`);
      expect(activeTransform).toContain(
        `scale(calc(${spec.initial} - var(${SHIRE_SCROLL_PROGRESS_CSS_VAR}, 0) *`,
      );

      expect(getShireLayerTransform(layer, true)).toBe(
        'translate3d(0, 0px, 0) scale(1)',
      );
    }
  });

  it('renders raster zoom-out transforms and atmosphere when reducedMotion is false, and disables both when reducedMotion is true', () => {
    // Arrange & Act: motion enabled
    const { container: activeContainer, unmount } = render(
      <ShireRasterLayers reducedMotion={false} />,
    );

    // Assert motion enabled
    const foregroundLayer = activeContainer.querySelector<HTMLElement>(
      '[data-shire-layer="foreground-foliage"]',
    );
    expect(foregroundLayer?.style.transform).toContain('scale(calc(1.32 -');
    expect(foregroundLayer?.style.transformOrigin).toBe('35% 88%');
    expect(
      activeContainer.querySelector('[data-shire-atmosphere="true"]'),
    ).toBeInTheDocument();

    unmount();

    // Arrange & Act: reduced motion
    const { container: reducedContainer } = render(
      <ShireRasterLayers reducedMotion={true} />,
    );

    // Assert reduced motion
    const reducedForeground = reducedContainer.querySelector<HTMLElement>(
      '[data-shire-layer="foreground-foliage"]',
    );
    expect(reducedForeground?.style.transform).toBe(
      'translate3d(0, 0px, 0) scale(1)',
    );
    expect(
      reducedContainer.querySelector('[data-shire-atmosphere="true"]'),
    ).not.toBeInTheDocument();
  });
});
