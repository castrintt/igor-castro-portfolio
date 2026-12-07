import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ShireParallaxBackdrop } from '@/components/layout/ShireParallaxBackdrop';
import {
  SHIRE_LAYERS,
  SHIRE_PARALLAX_STORAGE_KEY,
  calculateRequiredWidthPercent,
  hasSafePanoramicCoverage,
  type ShireLayerConfig,
} from '@/components/layout/shireParallax.types';

describe('ShireParallaxBackdrop dual-mode, env gating & panoramic math', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it('mounts only the active renderer when toggling svg <-> raster in development, persists to localStorage, and passes axe', async () => {
    // Arrange
    vi.stubEnv('NODE_ENV', 'development');
    const { container } = render(<ShireParallaxBackdrop />);

    // Assert initial SVG mode
    const toggleButton = screen.getByRole('button', {
      name: /Alternar fundo do Condado/i,
    });
    expect(toggleButton).toHaveAttribute('aria-pressed', 'false');
    expect(container.querySelector('[data-shire-mode="svg"]')).toBeInTheDocument();
    expect(container.querySelector('[data-shire-mode="raster"]')).not.toBeInTheDocument();
    expect(container.querySelectorAll('img')).toHaveLength(0);
    expect(container.querySelectorAll('[data-shire-layer]')).toHaveLength(5);

    const svgAxeResults = await axe(container);
    expect(svgAxeResults).toHaveNoViolations();

    // Act: toggle to raster mode
    fireEvent.click(toggleButton);

    // Assert raster mode active, SVG unmounted, persisted in localStorage
    expect(toggleButton).toHaveAttribute('aria-pressed', 'true');
    expect(window.localStorage.getItem(SHIRE_PARALLAX_STORAGE_KEY)).toBe('raster');
    expect(container.querySelector('[data-shire-mode="raster"]')).toBeInTheDocument();
    expect(container.querySelector('[data-shire-mode="svg"]')).not.toBeInTheDocument();
    expect(container.querySelectorAll('svg')).toHaveLength(0);
    expect(container.querySelectorAll('img')).toHaveLength(5);
    expect(container.querySelectorAll('[data-shire-layer]')).toHaveLength(5);

    const rasterAxeResults = await axe(container);
    expect(rasterAxeResults).toHaveNoViolations();

    // Act: toggle back to svg mode
    fireEvent.click(toggleButton);

    // Assert SVG mode restored and persisted
    expect(toggleButton).toHaveAttribute('aria-pressed', 'false');
    expect(window.localStorage.getItem(SHIRE_PARALLAX_STORAGE_KEY)).toBe('svg');
    expect(container.querySelector('[data-shire-mode="svg"]')).toBeInTheDocument();
    expect(container.querySelectorAll('img')).toHaveLength(0);
  });

  it('falls back to svg mode when localStorage contains an invalid value', () => {
    // Arrange
    vi.stubEnv('NODE_ENV', 'development');
    window.localStorage.setItem(SHIRE_PARALLAX_STORAGE_KEY, 'webgl-unknown');

    // Act
    const { container } = render(<ShireParallaxBackdrop />);

    // Assert
    expect(container.querySelector('[data-parallax-mode="svg"]')).toBeInTheDocument();
    expect(container.querySelector('[data-shire-mode="svg"]')).toBeInTheDocument();
    expect(container.querySelectorAll('img')).toHaveLength(0);
  });

  it('does not render ParallaxModeToggle when NODE_ENV is production', () => {
    // Arrange
    vi.stubEnv('NODE_ENV', 'production');

    // Act
    const { container } = render(<ShireParallaxBackdrop />);

    // Assert
    expect(
      screen.queryByRole('button', { name: /Alternar fundo do Condado/i }),
    ).not.toBeInTheDocument();
    expect(container.querySelector('[data-shire-mode="svg"]')).toBeInTheDocument();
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
});
