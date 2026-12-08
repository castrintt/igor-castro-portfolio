import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import HomePage from '@/app/page';
import { ShireParallaxBackdrop } from '@/components/layout/ShireParallaxBackdrop';
import { QuestsSection } from '@/components/sections/QuestsSection';
import { RiddleFooter } from '@/components/sections/RiddleFooter';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { LocaleProvider } from '@/context/LocaleContext';
import { I18N } from '@/data/i18n';
import { PROJECT_QUESTS } from '@/data/portfolio';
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

  it('exposes semantic landmarks (header, nav, main, footer) and decorative aria-hidden Shire raster layers', () => {
    // Arrange & Act
    const { container } = render(
      <LocaleProvider>
        <HomePage />
      </LocaleProvider>,
    );

    // Assert
    expect(container.querySelector('header')).toBeInTheDocument();
    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(container.querySelector('footer#riddle')).toBeInTheDocument();

    const backdropRoot = container.querySelector('[data-parallax-mode="raster"]');
    const rasterRenderer = container.querySelector('[data-shire-mode="raster"]');
    const shireLayers = container.querySelectorAll('[data-shire-layer]');

    expect(backdropRoot).toBeInTheDocument();
    expect(backdropRoot).toHaveAttribute('aria-hidden', 'true');
    expect(rasterRenderer).toBeInTheDocument();
    expect(shireLayers).toHaveLength(5);
  });

  it('suspends scroll parallax and reveal delay when prefers-reduced-motion is active', () => {
    // Arrange
    mockMatchMedia(true);
    const rafSpy = vi.spyOn(window, 'requestAnimationFrame');

    // Act
    const { container } = render(
      <LocaleProvider>
        <ShireParallaxBackdrop />
        <ScrollProgressProbe />
        <ScrollReveal>
          <p>Visible immediately</p>
        </ScrollReveal>
      </LocaleProvider>,
    );

    // Assert
    expect(screen.getByTestId('scroll-probe')).toHaveTextContent('0:true');

    window.dispatchEvent(new Event('scroll'));
    expect(screen.getByTestId('scroll-probe')).toHaveTextContent('0:true');
    expect(rafSpy).not.toHaveBeenCalled();

    const backdrop = container.querySelector('[data-reduced-motion="true"]');
    expect(backdrop).toBeInTheDocument();
    expect(backdrop).toHaveAttribute('aria-hidden', 'true');

    const shireLayers = container.querySelectorAll('[data-shire-layer]');
    expect(shireLayers).toHaveLength(5);
    for (const layer of shireLayers) {
      expect(layer).toHaveStyle({
        transform: 'translate3d(0, 0px, 0) scale(1)',
      });
    }

    const revealText = screen.getByText('Visible immediately');
    expect(revealText.parentElement).toHaveClass('opacity-100');
  });

  it('renders QuestDetailModal open with zero axe accessibility violations', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <LocaleProvider>
        <QuestsSection />
      </LocaleProvider>,
    );

    const quest = PROJECT_QUESTS[0];
    const triggerButton = screen.getByRole('button', {
      name: `${quest.title.pt} — ${I18N.pt.quests.viewDetails}`,
    });

    await user.click(triggerButton);
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('renders MoriaDoorsPortal open with zero axe accessibility violations', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <LocaleProvider>
        <RiddleFooter />
      </LocaleProvider>,
    );

    await user.type(
      screen.getByLabelText(I18N.pt.riddle.promptLabel),
      'mellon',
    );
    await user.click(
      screen.getByRole('button', { name: I18N.pt.riddle.submitLabel }),
    );

    expect(screen.getByRole('dialog')).toBeInTheDocument();

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
