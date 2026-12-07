import { cleanup, render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import HomePage from '@/app/page';
import { TopographicalBackdrop } from '@/components/layout/TopographicalBackdrop';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { LocaleProvider } from '@/context/LocaleContext';
import { useScrollProgress } from '@/hooks/useScrollProgress';

function mockMatchMedia(reducedMotion: boolean) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches:
        reducedMotion && query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

function ScrollProgressProbe() {
  const { progress, reducedMotion } = useScrollProgress();
  return (
    <output data-testid="scroll-probe">
      {`${progress}:${String(reducedMotion)}`}
    </output>
  );
}

describe('Portfolio US2 accessibility & reduced-motion', () => {
  beforeEach(() => {
    window.localStorage.clear();
    mockMatchMedia(false);
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('renders HomePage with zero axe accessibility violations', async () => {
    const { container } = render(
      <LocaleProvider>
        <HomePage />
      </LocaleProvider>,
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('exposes semantic landmarks (header, nav, main, footer) and decorative aria-hidden layers', () => {
    const { container } = render(
      <LocaleProvider>
        <HomePage />
      </LocaleProvider>,
    );

    expect(container.querySelector('header')).toBeInTheDocument();
    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(container.querySelector('footer#riddle')).toBeInTheDocument();

    const emberCanvas = container.querySelector('#ember-canvas');
    const topoLayer1 = container.querySelector('#topo-layer-1');
    const topoLayer2 = container.querySelector('#topo-layer-2');

    expect(emberCanvas).toBeInTheDocument();
    expect(emberCanvas).toHaveAttribute('aria-hidden', 'true');
    expect(topoLayer1).toBeInTheDocument();
    expect(topoLayer2).toBeInTheDocument();

    const backdropRoot = emberCanvas?.closest('[aria-hidden="true"]');
    expect(backdropRoot).not.toBeNull();
  });

  it('suspends scroll parallax, ember canvas loop, and reveal delay when prefers-reduced-motion is active', () => {
    mockMatchMedia(true);
    const rafSpy = vi.spyOn(window, 'requestAnimationFrame');

    const { container } = render(
      <LocaleProvider>
        <TopographicalBackdrop />
        <ScrollProgressProbe />
        <ScrollReveal>
          <p>Visible immediately</p>
        </ScrollReveal>
      </LocaleProvider>,
    );

    expect(screen.getByTestId('scroll-probe')).toHaveTextContent('0:true');

    window.dispatchEvent(new Event('scroll'));
    expect(screen.getByTestId('scroll-probe')).toHaveTextContent('0:true');
    expect(rafSpy).not.toHaveBeenCalled();

    const backdrop = container.querySelector('[data-reduced-motion="true"]');
    expect(backdrop).toBeInTheDocument();
    expect(container.querySelector('#topo-layer-1')).toHaveStyle({
      transform: 'translate3d(0, 0px, 0)',
    });

    const revealText = screen.getByText('Visible immediately');
    expect(revealText.parentElement).toHaveClass('opacity-100');
  });
});
