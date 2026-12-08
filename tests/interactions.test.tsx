import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AmbientAudioControl } from '@/components/layout/AmbientAudioControl';
import { HeaderNav } from '@/components/layout/HeaderNav';
import { ArsenalSection } from '@/components/sections/ArsenalSection';
import { JourneySection } from '@/components/sections/JourneySection';
import { QuestBook } from '@/components/sections/QuestBook';
import { QuestsSection } from '@/components/sections/QuestsSection';
import { RiddleFooter } from '@/components/sections/RiddleFooter';
import { isSafeHttpsUrl } from '@/lib/url';
import { LocaleProvider } from '@/context/LocaleContext';
import { I18N } from '@/data/i18n';
import {
  JOURNEY_MILESTONES,
  PROFILE_IDENTITY,
  PROJECT_QUESTS,
  TECHNICAL_WEIGHT_GROUPS,
} from '@/data/portfolio';
import { SHIRE_AMBIENT_AUDIO_SRC } from '@/lib/shireAudio';

function renderWithLocale(ui: ReactNode) {
  return render(<LocaleProvider>{ui}</LocaleProvider>);
}

describe('Portfolio US1 interactions', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('switches between PT and EN in HeaderNav and updates document language', async () => {
    const user = userEvent.setup();
    renderWithLocale(<HeaderNav />);

    expect(document.documentElement.lang).toBe('pt-BR');
    expect(
      screen.getByRole('link', { name: I18N.pt.nav.quests }),
    ).toHaveAttribute('href', '#quests');
    expect(
      screen.getByRole('link', { name: I18N.pt.skipLink }),
    ).toHaveAttribute('href', '#main-content');

    const langButton = screen.getByRole('button', {
      name: I18N.pt.nav.languageToggleLabel,
    });
    await user.click(langButton);

    expect(document.documentElement.lang).toBe('en');
    expect(
      screen.getByRole('link', { name: I18N.en.nav.quests }),
    ).toBeInTheDocument();

    const switchBackButton = screen.getByRole('button', {
      name: I18N.en.nav.languageToggleLabel,
    });
    await user.click(switchBackButton);

    expect(document.documentElement.lang).toBe('pt-BR');
    expect(
      screen.getByRole('link', { name: I18N.pt.nav.quests }),
    ).toBeInTheDocument();
  });

  it('filters #quests by technical weight with accessible aria-pressed state', async () => {
    const user = userEvent.setup();
    const { container } = renderWithLocale(<QuestsSection />);

    const allButton = screen.getByRole('button', {
      name: I18N.pt.quests.filterAll,
    });
    const fullstackButton = screen.getByRole('button', {
      name: I18N.pt.quests.categories.fullstack,
    });

    expect(allButton).toHaveAttribute('aria-pressed', 'true');
    expect(fullstackButton).toHaveAttribute('aria-pressed', 'false');
    expect(container.querySelectorAll('[data-quest-book]')).toHaveLength(
      PROJECT_QUESTS.length,
    );

    await user.click(fullstackButton);

    const expectedFullstackCount = PROJECT_QUESTS.filter(
      (quest) => quest.weightCategory === 'fullstack',
    ).length;

    expect(fullstackButton).toHaveAttribute('aria-pressed', 'true');
    expect(allButton).toHaveAttribute('aria-pressed', 'false');
    expect(container.querySelectorAll('[data-quest-book]')).toHaveLength(
      expectedFullstackCount,
    );

    await user.click(allButton);
    expect(allButton).toHaveAttribute('aria-pressed', 'true');
    expect(container.querySelectorAll('[data-quest-book]')).toHaveLength(
      PROJECT_QUESTS.length,
    );
  });

  it('supports WAI-ARIA tabs and ArrowLeft/ArrowRight keyboard navigation in #arsenal', async () => {
    const user = userEvent.setup();
    renderWithLocale(<ArsenalSection />);

    const tablist = screen.getByRole('tablist', {
      name: I18N.pt.arsenal.tabListLabel,
    });
    const tabs = within(tablist).getAllByRole('tab');
    expect(tabs).toHaveLength(TECHNICAL_WEIGHT_GROUPS.length);
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[1]).toHaveAttribute('aria-selected', 'false');

    const initialPanel = screen.getByRole('tabpanel');
    expect(initialPanel).toHaveTextContent(
      TECHNICAL_WEIGHT_GROUPS[0].items[0].name,
    );

    tabs[0].focus();
    await user.keyboard('{ArrowRight}');

    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[1]).toHaveFocus();
    expect(screen.getByRole('tabpanel')).toHaveTextContent(
      TECHNICAL_WEIGHT_GROUPS[1].items[0].name,
    );

    await user.keyboard('{ArrowLeft}');
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[0]).toHaveFocus();

    await user.keyboard('{ArrowLeft}');
    expect(tabs[tabs.length - 1]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[tabs.length - 1]).toHaveFocus();
  });

  it('announces Doors of Durin riddle responses in an aria-live=polite region', async () => {
    const user = userEvent.setup();
    renderWithLocale(<RiddleFooter />);

    const input = screen.getByLabelText(I18N.pt.riddle.promptLabel);
    const submitButton = screen.getByRole('button', {
      name: I18N.pt.riddle.submitLabel,
    });

    await user.type(input, 'Gandalf');
    await user.click(submitButton);

    const statusRegion = screen.getByRole('status');
    expect(statusRegion).toHaveAttribute('aria-live', 'polite');
    expect(statusRegion).toHaveTextContent(I18N.pt.riddle.errorMessage);

    await user.clear(input);
    await user.type(input, 'Mellon');
    await user.click(submitButton);

    expect(statusRegion).toHaveTextContent(I18N.pt.riddle.successMessage);
  });

  it('copies email via navigator.clipboard and handles unavailable clipboard fallback safely', async () => {
    const user = userEvent.setup();
    const writeTextMock = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: writeTextMock },
    });

    renderWithLocale(<RiddleFooter />);

    const copyButton = screen.getByRole('button', {
      name: new RegExp(I18N.pt.riddle.copyEmailLabel, 'i'),
    });
    await user.click(copyButton);

    expect(writeTextMock).toHaveBeenCalledWith(PROFILE_IDENTITY.email);
    expect(
      screen.getByText(I18N.pt.riddle.copiedEmailMessage),
    ).toBeInTheDocument();

    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: undefined,
    });

    await user.click(copyButton);
    expect(
      screen.getByText(I18N.pt.riddle.copyFallbackMessage),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', { name: I18N.pt.riddle.cvPtLabel }),
    ).toHaveAttribute('href', PROFILE_IDENTITY.cvPaths.pt);
    expect(
      screen.getByRole('link', { name: I18N.pt.riddle.cvEnLabel }),
    ).toHaveAttribute('href', PROFILE_IDENTITY.cvPaths.en);
  });
});

function createMockAudioContext(options?: {
  state?: AudioContextState;
  rejectResume?: boolean;
}) {
  const setTargetAtTime = vi.fn();
  const gainNodes: Array<{
    gain: {
      value: number;
      setValueAtTime: ReturnType<typeof vi.fn>;
      setTargetAtTime: ReturnType<typeof vi.fn>;
      linearRampToValueAtTime: ReturnType<typeof vi.fn>;
      exponentialRampToValueAtTime: ReturnType<typeof vi.fn>;
    };
    connect: ReturnType<typeof vi.fn>;
    disconnect: ReturnType<typeof vi.fn>;
  }> = [];

  const mockContext = {
    state: options?.state ?? 'running',
    currentTime: 0,
    destination: {},
    resume: options?.rejectResume
      ? vi.fn().mockRejectedValue(new Error('Autoplay blocked'))
      : vi.fn().mockResolvedValue(undefined),
    close: vi.fn().mockResolvedValue(undefined),
    createGain: vi.fn(() => {
      const node = {
        gain: {
          value: 1,
          setValueAtTime: vi.fn(),
          setTargetAtTime,
          linearRampToValueAtTime: vi.fn(),
          exponentialRampToValueAtTime: vi.fn(),
        },
        connect: vi.fn(),
        disconnect: vi.fn(),
      };
      gainNodes.push(node);
      return node;
    }),
    createOscillator: vi.fn(() => ({
      type: 'sine' as OscillatorType,
      frequency: { setValueAtTime: vi.fn() },
      connect: vi.fn(),
      disconnect: vi.fn(),
      start: vi.fn(),
      stop: vi.fn(),
    })),
    createBiquadFilter: vi.fn(() => ({
      type: 'lowpass' as BiquadFilterType,
      frequency: { setValueAtTime: vi.fn() },
      Q: { setValueAtTime: vi.fn() },
      connect: vi.fn(),
      disconnect: vi.fn(),
    })),
  };

  const AudioContextMock = vi.fn(function () {
    return mockContext;
  });

  return { AudioContextMock, mockContext, setTargetAtTime };
}

function createMockHtmlAudio(options?: { rejectPlay?: boolean }) {
  const instance = {
    src: '',
    loop: false,
    volume: 1,
    play: options?.rejectPlay
      ? vi.fn().mockRejectedValue(new Error('Audio playback blocked'))
      : vi.fn().mockResolvedValue(undefined),
    pause: vi.fn(),
    load: vi.fn(),
    removeAttribute: vi.fn(),
  };

  const AudioMock = vi.fn(function (src?: string) {
    if (src) {
      instance.src = src;
    }
    return instance;
  });

  return { AudioMock, instance };
}

describe('Portfolio US3 ambient audio (WCAG 1.4.2)', () => {
  const originalAudio = window.Audio;
  const originalAudioContext = window.AudioContext;

  beforeEach(() => {
    window.localStorage.clear();
    Object.defineProperty(window, 'Audio', {
      configurable: true,
      writable: true,
      value: undefined,
    });
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    Object.defineProperty(window, 'Audio', {
      configurable: true,
      writable: true,
      value: originalAudio,
    });
    Object.defineProperty(window, 'AudioContext', {
      configurable: true,
      writable: true,
      value: originalAudioContext,
    });
  });

  it('starts paused with low default volume (0.18) and no autoplay', () => {
    const { AudioContextMock } = createMockAudioContext();
    Object.defineProperty(window, 'AudioContext', {
      configurable: true,
      writable: true,
      value: AudioContextMock,
    });

    renderWithLocale(<AmbientAudioControl />);

    const playButton = screen.getByRole('button', {
      name: I18N.pt.audio.play,
    });
    const muteButton = screen.getByRole('button', {
      name: I18N.pt.audio.mute,
    });
    const volumeSlider = screen.getByRole('slider', {
      name: I18N.pt.audio.volumeLabel,
    });

    expect(playButton).toHaveAttribute('aria-pressed', 'false');
    expect(muteButton).toHaveAttribute('aria-pressed', 'false');
    expect(volumeSlider).toHaveValue('0.18');
    expect(AudioContextMock).not.toHaveBeenCalled();
  });

  it('toggles play/pause via click and keyboard with aria-pressed and aria-live updates', async () => {
    const user = userEvent.setup();
    const { AudioContextMock } = createMockAudioContext();
    Object.defineProperty(window, 'AudioContext', {
      configurable: true,
      writable: true,
      value: AudioContextMock,
    });

    renderWithLocale(<AmbientAudioControl />);

    const playButton = screen.getByRole('button', {
      name: I18N.pt.audio.play,
    });
    await user.click(playButton);

    const pauseButton = screen.getByRole('button', {
      name: I18N.pt.audio.pause,
    });
    expect(pauseButton).toHaveAttribute('aria-pressed', 'true');

    const statusRegion = screen.getByRole('status');
    expect(statusRegion).toHaveAttribute('aria-live', 'polite');
    expect(statusRegion).toHaveTextContent(I18N.pt.audio.statusPlaying);

    pauseButton.focus();
    await user.keyboard('{Enter}');

    const resumedPlayButton = screen.getByRole('button', {
      name: I18N.pt.audio.play,
    });
    expect(resumedPlayButton).toHaveAttribute('aria-pressed', 'false');
    expect(statusRegion).toHaveTextContent(I18N.pt.audio.statusPaused);
  });

  it('supports mute toggle and volume slider adjustments', async () => {
    const user = userEvent.setup();
    const { AudioContextMock, setTargetAtTime } = createMockAudioContext();
    Object.defineProperty(window, 'AudioContext', {
      configurable: true,
      writable: true,
      value: AudioContextMock,
    });

    renderWithLocale(<AmbientAudioControl />);

    await user.click(
      screen.getByRole('button', { name: I18N.pt.audio.play }),
    );

    const muteButton = screen.getByRole('button', {
      name: I18N.pt.audio.mute,
    });
    const volumeSlider = screen.getByRole('slider', {
      name: I18N.pt.audio.volumeLabel,
    });

    await user.click(muteButton);
    const unmuteButton = screen.getByRole('button', {
      name: I18N.pt.audio.unmute,
    });
    expect(unmuteButton).toHaveAttribute('aria-pressed', 'true');
    expect(volumeSlider).toHaveValue('0');
    expect(setTargetAtTime).toHaveBeenCalledWith(0, expect.any(Number), 0.08);

    await user.click(unmuteButton);
    expect(
      screen.getByRole('button', { name: I18N.pt.audio.mute }),
    ).toHaveAttribute('aria-pressed', 'false');
    expect(volumeSlider).toHaveValue('0.18');

    fireEvent.change(volumeSlider, { target: { value: '0.35' } });
    expect(volumeSlider).toHaveValue('0.35');
    expect(setTargetAtTime).toHaveBeenCalledWith(0.35, expect.any(Number), 0.08);
  });

  it('falls back safely when AudioContext is unavailable or blocked', async () => {
    const user = userEvent.setup();
    Object.defineProperty(window, 'AudioContext', {
      configurable: true,
      writable: true,
      value: undefined,
    });

    renderWithLocale(<AmbientAudioControl />);

    const playButton = screen.getByRole('button', {
      name: I18N.pt.audio.play,
    });
    await user.click(playButton);

    expect(playButton).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('status')).toHaveTextContent(
      I18N.pt.audio.unavailable,
    );

    cleanup();

    const { AudioContextMock } = createMockAudioContext({
      state: 'suspended',
      rejectResume: true,
    });
    Object.defineProperty(window, 'AudioContext', {
      configurable: true,
      writable: true,
      value: AudioContextMock,
    });

    renderWithLocale(<AmbientAudioControl />);
    const retryPlayButton = screen.getByRole('button', {
      name: I18N.pt.audio.play,
    });
    await user.click(retryPlayButton);

    expect(retryPlayButton).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('status')).toHaveTextContent(
      I18N.pt.audio.unavailable,
    );
  });

  it('prefers local MP3 playback in loop at 0.18 volume without invoking AudioContext', async () => {
    const user = userEvent.setup();
    const { AudioMock, instance } = createMockHtmlAudio();
    const { AudioContextMock } = createMockAudioContext();

    Object.defineProperty(window, 'Audio', {
      configurable: true,
      writable: true,
      value: AudioMock,
    });
    Object.defineProperty(window, 'AudioContext', {
      configurable: true,
      writable: true,
      value: AudioContextMock,
    });

    renderWithLocale(<AmbientAudioControl />);

    expect(AudioMock).not.toHaveBeenCalled();

    await user.click(
      screen.getByRole('button', { name: I18N.pt.audio.play }),
    );

    expect(AudioMock).toHaveBeenCalledWith(SHIRE_AMBIENT_AUDIO_SRC);
    expect(instance.loop).toBe(true);
    expect(instance.volume).toBe(0.18);
    expect(instance.play).toHaveBeenCalledTimes(1);
    expect(AudioContextMock).not.toHaveBeenCalled();
    expect(
      screen.getByRole('button', { name: I18N.pt.audio.pause }),
    ).toHaveAttribute('aria-pressed', 'true');

    const volumeSlider = screen.getByRole('slider', {
      name: I18N.pt.audio.volumeLabel,
    });
    fireEvent.change(volumeSlider, { target: { value: '0.42' } });
    expect(instance.volume).toBe(0.42);

    await user.click(
      screen.getByRole('button', { name: I18N.pt.audio.mute }),
    );
    expect(instance.volume).toBe(0);

    await user.click(
      screen.getByRole('button', { name: I18N.pt.audio.pause }),
    );
    expect(instance.pause).toHaveBeenCalledTimes(1);
  });

  it('falls back to Web Audio API ambient pad when MP3 playback fails', async () => {
    const user = userEvent.setup();
    const { AudioMock, instance } = createMockHtmlAudio({ rejectPlay: true });
    const { AudioContextMock } = createMockAudioContext();

    Object.defineProperty(window, 'Audio', {
      configurable: true,
      writable: true,
      value: AudioMock,
    });
    Object.defineProperty(window, 'AudioContext', {
      configurable: true,
      writable: true,
      value: AudioContextMock,
    });

    renderWithLocale(<AmbientAudioControl />);

    await user.click(
      screen.getByRole('button', { name: I18N.pt.audio.play }),
    );

    expect(AudioMock).toHaveBeenCalledWith(SHIRE_AMBIENT_AUDIO_SRC);
    expect(instance.play).toHaveBeenCalledTimes(1);
    expect(AudioContextMock).toHaveBeenCalledTimes(1);
    expect(
      screen.getByRole('button', { name: I18N.pt.audio.pause }),
    ).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('status')).toHaveTextContent(
      I18N.pt.audio.statusPlaying,
    );
  });

  it('renders JourneySection scrollytelling map stage when motion is enabled and static parchment column under reducedMotion', () => {
    // Arrange & Act: default motion enabled
    const { container: activeContainer, unmount } = renderWithLocale(
      <JourneySection />,
    );

    const scrollyStage = activeContainer.querySelector(
      '[data-journey-mode="scrollytelling"]',
    );
    expect(scrollyStage).toBeInTheDocument();
    expect(scrollyStage).toHaveClass('h-[850vh]');
    expect(
      activeContainer.querySelector('[data-middle-earth-map="true"]'),
    ).toBeInTheDocument();
    expect(
      activeContainer.querySelector('[data-map-camera="true"]'),
    ).toBeInTheDocument();
    expect(activeContainer.querySelectorAll('[data-journey-pin]')).toHaveLength(
      JOURNEY_MILESTONES.length,
    );
    expect(activeContainer.querySelectorAll('[data-journey-legend]')).toHaveLength(
      JOURNEY_MILESTONES.length,
    );
    expect(
      activeContainer.querySelectorAll('[data-parchment-card="true"]'),
    ).toHaveLength(1);

    unmount();

    // Arrange: mock matchMedia for reducedMotion = true
    const originalMatchMedia = window.matchMedia;
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query.includes('prefers-reduced-motion: reduce'),
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });

    try {
      // Act
      const { container } = renderWithLocale(<JourneySection />);

      // Assert static fallback with all 5 parchment cards, route, and pins
      expect(
        container.querySelector('[data-journey-mode="static"]'),
      ).toBeInTheDocument();

      const progressLine = container.querySelector<SVGPathElement>(
        '[data-journey-line="true"]',
      );
      expect(progressLine).toBeInTheDocument();
      expect(progressLine?.style.strokeDashoffset).toBe('0');

      const cards = container.querySelectorAll('[data-parchment-card="true"]');
      expect(cards).toHaveLength(JOURNEY_MILESTONES.length);

      for (const milestone of JOURNEY_MILESTONES) {
        const pin = container.querySelector(
          `[data-journey-pin="${milestone.realm.id}"]`,
        );
        expect(pin).toBeInTheDocument();

        const realmArt = container.querySelector(
          `[data-realm-art="${milestone.realm.id}"]`,
        );
        expect(realmArt).toBeInTheDocument();
        expect(realmArt).toHaveAttribute('data-drawn', 'true');

        const realmHeader = container.querySelector(
          `[data-realm-header="${milestone.realm.id}"]`,
        );
        expect(realmHeader).toHaveTextContent(milestone.realm.name.pt);
        expect(realmHeader).toHaveTextContent(milestone.realm.coordinates);
      }
    } finally {
      Object.defineProperty(window, 'matchMedia', {
        configurable: true,
        writable: true,
        value: originalMatchMedia,
      });
    }
  });

  it('keeps JourneySection map img eager/sync and ignores small mobile URL-bar height shifts on resize', () => {
    const originalInnerWidth = window.innerWidth;
    const originalInnerHeight = window.innerHeight;
    const originalRaf = window.requestAnimationFrame;
    const rafQueue: FrameRequestCallback[] = [];
    const rafSpy = vi.fn((cb: FrameRequestCallback) => {
      rafQueue.push(cb);
      return rafQueue.length;
    });
    const flushRaf = () => {
      while (rafQueue.length > 0) {
        const cb = rafQueue.shift()!;
        cb(0);
      }
    };
    window.requestAnimationFrame = rafSpy as unknown as typeof window.requestAnimationFrame;

    Object.defineProperty(window, 'innerWidth', {
      configurable: true,
      writable: true,
      value: 390,
    });
    Object.defineProperty(window, 'innerHeight', {
      configurable: true,
      writable: true,
      value: 844,
    });

    const rectSpy = vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
      top: 0,
      bottom: 4000,
      left: 0,
      right: 390,
      width: 390,
      height: 4000,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    });

    try {
      const { container } = renderWithLocale(<JourneySection />);

      const mapImg = container.querySelector('img[src*="middle-earth-map.webp"]');
      expect(mapImg).toHaveAttribute('loading', 'eager');
      expect(mapImg).toHaveAttribute('decoding', 'sync');

      const stageLayer = container.querySelector<HTMLElement>('[data-map-stage-layer="true"]')!;
      const mapFrame = container.querySelector<HTMLElement>('[data-map-frame="true"]')!;
      const mapCamera = container.querySelector<HTMLElement>('[data-map-camera="true"]')!;
      const routeLine = container.querySelector<SVGPathElement>('[data-journey-line="true"]')!;

      expect(stageLayer).not.toHaveClass('will-change-[opacity,transform]');
      expect(mapFrame).not.toHaveClass('will-change-transform');
      expect(mapFrame.style.contain).toBe('layout style paint');
      expect(mapFrame.style.boxShadow).toBe('');
      expect(mapCamera).toHaveClass('will-change-transform', 'backface-hidden');

      // On mobile (< 768px), outer stage vars & route draw progress are locked to 1
      expect(stageLayer.style.getPropertyValue('--map-stage-opacity')).toBe('1');
      expect(stageLayer.style.getPropertyValue('--map-stage-scale')).toBe('1');
      expect(stageLayer.style.getPropertyValue('--map-frame-scale')).toBe('1');
      expect(routeLine.style.getPropertyValue('--journey-draw-progress')).toBe('1');

      // Scrolling on mobile updates cameraEl only, without repainting route or outer stage
      Object.defineProperty(window, 'scrollY', {
        configurable: true,
        writable: true,
        value: 1000,
      });
      fireEvent.scroll(window);
      flushRaf();
      expect(routeLine.style.getPropertyValue('--journey-draw-progress')).toBe('1');
      expect(stageLayer.style.getPropertyValue('--map-frame-scale')).toBe('1');
      expect(mapCamera.style.getPropertyValue('--map-scale')).not.toBe('');

      rectSpy.mockClear();
      rafSpy.mockClear();

      // Small URL-bar height shift (same innerWidth, container height unchanged) -> no rAF camera re-schedule
      Object.defineProperty(window, 'innerHeight', {
        configurable: true,
        writable: true,
        value: 780,
      });
      fireEvent(window, new Event('resize'));
      expect(rafSpy).not.toHaveBeenCalled();

      // Width change to desktop (>= 768px) -> re-measures geometry and enables progressive route draw
      Object.defineProperty(window, 'innerWidth', {
        configurable: true,
        writable: true,
        value: 1280,
      });
      fireEvent(window, new Event('resize'));
      expect(rafSpy).toHaveBeenCalledTimes(1);
      flushRaf();
      expect(routeLine.style.getPropertyValue('--journey-draw-progress')).not.toBe('1');
    } finally {
      Object.defineProperty(window, 'scrollY', {
        configurable: true,
        writable: true,
        value: 0,
      });
      Object.defineProperty(window, 'innerWidth', {
        configurable: true,
        writable: true,
        value: originalInnerWidth,
      });
      Object.defineProperty(window, 'innerHeight', {
        configurable: true,
        writable: true,
        value: originalInnerHeight,
      });
      window.requestAnimationFrame = originalRaf;
    }
  });
});

describe('QuestsSection 3D bookshelf & URL safety', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  it('validates HTTPS URLs strictly in isSafeHttpsUrl', () => {
    expect(isSafeHttpsUrl('https://app.whitecoatplanning.com/')).toBe(true);
    expect(isSafeHttpsUrl('https://famenetworkhub.com/l')).toBe(true);
    expect(isSafeHttpsUrl('http://example.com')).toBe(false);
    expect(isSafeHttpsUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeHttpsUrl('data:text/html,<script>alert(1)</script>')).toBe(
      false,
    );
    expect(isSafeHttpsUrl('not-a-valid-url')).toBe(false);
    expect(isSafeHttpsUrl('')).toBe(false);
    expect(isSafeHttpsUrl(undefined)).toBe(false);
  });

  it('renders all books as buttons that activate the description panel and only renders Visit Site link inside the detail card', async () => {
    const user = userEvent.setup();
    const { container } = renderWithLocale(<QuestsSection />);

    const externalQuest = PROJECT_QUESTS.find((q) => isSafeHttpsUrl(q.externalUrl));
    const internalQuest = PROJECT_QUESTS.find((q) => !isSafeHttpsUrl(q.externalUrl));
    expect(externalQuest).toBeDefined();
    expect(internalQuest).toBeDefined();

    const externalBook = container.querySelector<HTMLElement>(
      `[data-quest-book="${externalQuest!.id}"]`,
    )!;
    const internalBook = container.querySelector<HTMLElement>(
      `[data-quest-book="${internalQuest!.id}"]`,
    )!;

    expect(externalBook.tagName).toBe('BUTTON');
    expect(externalBook).toHaveAttribute('type', 'button');
    expect(externalBook).not.toHaveAttribute('href');
    expect(internalBook.tagName).toBe('BUTTON');
    expect(internalBook).toHaveAttribute('type', 'button');

    // Hover internal book -> updates panel and hides visitSite link
    await user.hover(internalBook);
    const panel = screen.getByRole('article');
    expect(panel).toHaveTextContent(internalQuest!.title.pt);
    expect(panel).toHaveTextContent(internalQuest!.projectOverview.pt);
    expect(panel).toHaveTextContent(internalQuest!.igorRole.pt);
    expect(
      within(panel).queryByRole('link', { name: I18N.pt.quests.visitSite }),
    ).not.toBeInTheDocument();

    // Focus external book -> updates panel and renders visitSite link in the detail card
    fireEvent.focus(externalBook);
    expect(panel).toHaveTextContent(externalQuest!.title.pt);
    const visitLink = within(panel).getByRole('link', {
      name: I18N.pt.quests.visitSite,
    });
    expect(visitLink).toHaveAttribute('href', externalQuest!.externalUrl);
    expect(visitLink).toHaveAttribute('target', '_blank');
    expect(visitLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('activates the card on click without rendering an <a> link on books on both touch and desktop, while Visit Site link in detail card works', () => {
    const originalMatchMedia = window.matchMedia;
    const runBookClickCheck = (isTouch: boolean) => {
      window.matchMedia = vi.fn().mockImplementation((query: string) => ({
        matches: isTouch && query === '(hover: none)',
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));

      const { container, unmount } = renderWithLocale(<QuestsSection />);
      const secondExternalQuest = PROJECT_QUESTS.filter((q) =>
        isSafeHttpsUrl(q.externalUrl),
      )[1];
      expect(secondExternalQuest).toBeDefined();

      expect(container.querySelectorAll('a[data-quest-book]')).toHaveLength(0);

      const bookButton = container.querySelector<HTMLButtonElement>(
        `[data-quest-book="${secondExternalQuest.id}"]`,
      )!;
      expect(bookButton.tagName).toBe('BUTTON');
      expect(bookButton).toHaveAttribute('data-active', 'false');

      fireEvent.click(bookButton);
      expect(bookButton).toHaveAttribute('data-active', 'true');
      const panel = screen.getByRole('article');
      expect(panel).toHaveTextContent(secondExternalQuest.title.pt);

      // Second click keeps card active and never navigates from the book
      fireEvent.click(bookButton);
      expect(bookButton).toHaveAttribute('data-active', 'true');

      // Visit Site link inside detail card opens the external URL
      const visitLink = within(panel).getByRole('link', {
        name: I18N.pt.quests.visitSite,
      });
      expect(visitLink).toHaveAttribute('href', secondExternalQuest.externalUrl);
      const visitClick = new MouseEvent('click', {
        bubbles: true,
        cancelable: true,
      });
      fireEvent(visitLink, visitClick);
      expect(visitClick.defaultPrevented).toBe(false);

      unmount();
    };

    try {
      runBookClickCheck(true);
      runBookClickCheck(false);
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });

  it('renders QuestBook as a button and calls onActivate on click for quests with or without externalUrl', () => {
    const externalQuest = PROJECT_QUESTS.find((q) => isSafeHttpsUrl(q.externalUrl))!;
    const internalQuest = PROJECT_QUESTS.find((q) => !isSafeHttpsUrl(q.externalUrl))!;
    const onActivate = vi.fn();

    const { container, rerender } = render(
      <QuestBook
        quest={externalQuest}
        locale="pt"
        isActive={false}
        featuredBadge="Destaque"
        onActivate={onActivate}
      />,
    );

    const externalBook = container.querySelector<HTMLButtonElement>(
      `[data-quest-book="${externalQuest.id}"]`,
    )!;
    expect(externalBook.tagName).toBe('BUTTON');
    expect(externalBook).toHaveAttribute('type', 'button');

    fireEvent.click(externalBook);
    fireEvent.click(externalBook);
    expect(onActivate).toHaveBeenCalledTimes(2);
    expect(onActivate).toHaveBeenLastCalledWith(externalQuest.id);

    rerender(
      <QuestBook
        quest={internalQuest}
        locale="pt"
        isActive={false}
        featuredBadge="Destaque"
        onActivate={onActivate}
      />,
    );

    const internalBook = container.querySelector<HTMLButtonElement>(
      `[data-quest-book="${internalQuest.id}"]`,
    )!;
    expect(internalBook.tagName).toBe('BUTTON');
    fireEvent.click(internalBook);
    expect(onActivate).toHaveBeenCalledTimes(3);
    expect(onActivate).toHaveBeenLastCalledWith(internalQuest.id);
  });

  it('renders typographic book covers and spine variants, panel preview image with error fallback, and updates panel on filter switch', async () => {
    const user = userEvent.setup();
    const { container } = renderWithLocale(<QuestsSection />);

    // Typographic covers & spines: no <img> inside [data-quest-book], external badge only on externalUrl quests
    const bookElements = container.querySelectorAll('[data-quest-book]');
    expect(bookElements).toHaveLength(PROJECT_QUESTS.length);

    const coverBooks = container.querySelectorAll('[data-book-variant="cover"]');
    const spineBooks = container.querySelectorAll('[data-book-variant="spine"]');
    expect(coverBooks.length).toBeGreaterThan(0);
    expect(spineBooks.length).toBeGreaterThan(0);

    for (const [idx, book] of Array.from(bookElements).entries()) {
      expect(book.querySelector('img')).toBeNull();
      const expectedVariant = idx % 3 === 1 ? 'spine' : 'cover';
      expect(book).toHaveAttribute('data-book-variant', expectedVariant);
      if (expectedVariant === 'spine') {
        expect(book).toHaveClass('bookshelf-side-book');
        expect(
          book.querySelector('[data-testid="quest-book-spine"]'),
        ).toBeInTheDocument();
      } else {
        expect(book).toHaveClass('bookshelf-book');
        expect(
          book.querySelector('[data-testid="quest-book-cover"]'),
        ).toBeInTheDocument();
      }
    }

    expect(
      container.querySelectorAll('[data-testid="quest-book-external-badge"]'),
    ).toHaveLength(0);

    // Panel renders activeQuest's previewImage and falls back on error
    const firstQuest = PROJECT_QUESTS[0];
    const panel = screen.getByRole('article');
    const panelImg = within(panel).getByRole('img', {
      name: firstQuest.title.pt,
    });
    expect(panelImg).toBeInTheDocument();

    fireEvent.error(panelImg);

    const fallback = within(panel).getByTestId('quest-panel-preview-fallback');
    expect(fallback).toHaveTextContent(I18N.pt.quests.previewUnavailable);

    // Switch filter -> panel updates to first matching quest
    const mobileFilterButton = screen.getByRole('button', {
      name: I18N.pt.quests.categories['mobile-agtech'],
    });
    await user.click(mobileFilterButton);

    const firstMobileQuest = PROJECT_QUESTS.find(
      (q) => q.weightCategory === 'mobile-agtech',
    )!;
    expect(screen.getByRole('article')).toHaveTextContent(
      firstMobileQuest.title.pt,
    );
  });

  it('activates description panel cleanly from both cover and spine book variants', async () => {
    const user = userEvent.setup();
    const { container } = renderWithLocale(<QuestsSection />);

    const coverQuest = PROJECT_QUESTS[0];
    const spineQuest = PROJECT_QUESTS[1];
    expect(coverQuest).toBeDefined();
    expect(spineQuest).toBeDefined();

    const coverBook = container.querySelector<HTMLElement>(
      `[data-quest-book="${coverQuest.id}"]`,
    )!;
    const spineBook = container.querySelector<HTMLElement>(
      `[data-quest-book="${spineQuest.id}"]`,
    )!;

    expect(coverBook).toHaveAttribute('data-book-variant', 'cover');
    expect(spineBook).toHaveAttribute('data-book-variant', 'spine');

    await user.hover(spineBook);
    expect(spineBook).toHaveAttribute('data-active', 'true');
    expect(coverBook).toHaveAttribute('data-active', 'false');
    expect(screen.getByRole('article')).toHaveTextContent(spineQuest.title.pt);

    fireEvent.focus(coverBook);
    expect(coverBook).toHaveAttribute('data-active', 'true');
    expect(spineBook).toHaveAttribute('data-active', 'false');
    expect(screen.getByRole('article')).toHaveTextContent(coverQuest.title.pt);
  });

  it('updates localized previewImage in the description panel when locale switches', async () => {
    const user = userEvent.setup();
    const { container } = renderWithLocale(
      <>
        <HeaderNav />
        <QuestsSection />
      </>,
    );

    const localizedQuest = PROJECT_QUESTS.find(
      (q) => typeof q.previewImage === 'object',
    )!;
    expect(localizedQuest).toBeDefined();

    const book = container.querySelector<HTMLElement>(
      `[data-quest-book="${localizedQuest.id}"]`,
    )!;
    fireEvent.focus(book);

    const panel = screen.getByRole('article');
    const ptSrc = (localizedQuest.previewImage as { pt: string; en: string }).pt;
    const enSrc = (localizedQuest.previewImage as { pt: string; en: string }).en;

    expect(
      within(panel).getByRole('img', { name: localizedQuest.title.pt }),
    ).toHaveAttribute('src', ptSrc);

    const langButton = screen.getByRole('button', {
      name: I18N.pt.nav.languageToggleLabel,
    });
    await user.click(langButton);

    expect(
      within(panel).getByRole('img', { name: localizedQuest.title.en }),
    ).toHaveAttribute('src', enSrc);
  });

  it('scrolls bookshelf laterally with smooth or auto behavior depending on prefers-reduced-motion', async () => {
    const user = userEvent.setup();
    const originalMatchMedia = window.matchMedia;

    const runScrollCheck = async (reducedMotion: boolean) => {
      window.matchMedia = vi.fn().mockImplementation((query: string) => ({
        matches: reducedMotion && query === '(prefers-reduced-motion: reduce)',
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));

      const { container, unmount } = renderWithLocale(<QuestsSection />);
      const questsSection = container.querySelector('#quests');
      expect(questsSection).toHaveAttribute(
        'data-reduced-motion',
        reducedMotion ? 'true' : 'false',
      );

      const shelfRow = screen.getByTestId('bookshelf-row');
      Object.defineProperty(shelfRow, 'scrollWidth', {
        configurable: true,
        value: 1400,
      });
      Object.defineProperty(shelfRow, 'clientWidth', {
        configurable: true,
        value: 500,
      });
      Object.defineProperty(shelfRow, 'scrollLeft', {
        configurable: true,
        writable: true,
        value: 200,
      });

      const scrollByMock = vi.fn();
      shelfRow.scrollBy = scrollByMock;

      fireEvent(window, new Event('resize'));

      const prevBtn = screen.getByRole('button', {
        name: I18N.pt.quests.scrollPrevLabel,
      });
      const nextBtn = screen.getByRole('button', {
        name: I18N.pt.quests.scrollNextLabel,
      });
      expect(prevBtn).toBeEnabled();
      expect(nextBtn).toBeEnabled();

      await user.click(nextBtn);
      expect(scrollByMock).toHaveBeenCalledWith({
        left: expect.any(Number),
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
      expect(scrollByMock.mock.calls[0][0].left).toBeGreaterThan(0);

      await user.click(prevBtn);
      expect(scrollByMock).toHaveBeenLastCalledWith({
        left: expect.any(Number),
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
      expect(scrollByMock.mock.calls[1][0].left).toBeLessThan(0);

      unmount();
    };

    try {
      await runScrollCheck(false);
      await runScrollCheck(true);
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });
});

describe('MoriaDoorsPortal contact dialog', () => {
  afterEach(() => {
    cleanup();
    document.body.style.overflow = '';
    vi.restoreAllMocks();
  });

  it('opens MoriaDoorsPortal on mellon, validates and submits contact mailto, and closes via Escape, button, and backdrop', async () => {
    const user = userEvent.setup();
    renderWithLocale(<RiddleFooter />);

    const riddleInput = screen.getByLabelText(I18N.pt.riddle.promptLabel);
    const speakButton = screen.getByRole('button', {
      name: I18N.pt.riddle.submitLabel,
    });

    await user.type(riddleInput, 'mellon');
    await user.click(speakButton);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    const labelledBy = dialog.getAttribute('aria-labelledby');
    expect(labelledBy).toBeTruthy();
    expect(document.getElementById(labelledBy!)).toHaveTextContent(
      I18N.pt.riddle.portalTitle,
    );
    expect(document.body.style.overflow).toBe('hidden');

    expect(screen.getByTestId('moria-door-left')).toBeInTheDocument();
    expect(screen.getByTestId('moria-door-right')).toBeInTheDocument();

    const closeButton = within(dialog).getByRole('button', {
      name: I18N.pt.riddle.portalCloseLabel,
    });
    expect(closeButton).toHaveFocus();

    // Submit empty form -> shows validation alert
    const sendButton = within(dialog).getByRole('button', {
      name: I18N.pt.riddle.contactSubmitLabel,
    });
    await user.click(sendButton);
    expect(within(dialog).getByRole('alert')).toHaveTextContent(
      I18N.pt.riddle.contactErrorMessage,
    );

    // Fill form and submit -> constructs mailto and displays confirmation
    await user.type(
      within(dialog).getByLabelText(I18N.pt.riddle.contactNameLabel),
      'Frodo Baggins',
    );
    await user.type(
      within(dialog).getByLabelText(I18N.pt.riddle.contactEmailLabel),
      'frodo@shire.me',
    );
    await user.type(
      within(dialog).getByLabelText(I18N.pt.riddle.contactMessageLabel),
      'Need help with a quest.',
    );
    await user.click(sendButton);

    const confirmation = within(dialog).getByRole('status');
    expect(confirmation).toHaveTextContent(
      I18N.pt.riddle.contactSuccessMessage,
    );
    const mailtoLink = within(confirmation).getByRole('link', {
      name: PROFILE_IDENTITY.email,
    });
    const href = mailtoLink.getAttribute('href') ?? '';
    expect(href).toContain(`mailto:${PROFILE_IDENTITY.email}?subject=`);
    expect(href).toContain(encodeURIComponent('Frodo Baggins'));
    expect(href).toContain(encodeURIComponent('Need help with a quest.'));

    // Focus trap: Tab from submit button wraps to close button
    sendButton.focus();
    await user.keyboard('{Tab}');
    expect(closeButton).toHaveFocus();

    // Close via Escape
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe('');

    // Re-open and close via close button
    await user.click(speakButton);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await user.click(
      screen.getByRole('button', { name: I18N.pt.riddle.portalCloseLabel }),
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // Re-open and close via backdrop click
    await user.click(speakButton);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.click(screen.getByTestId('moria-doors-backdrop'));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('opens Moria door leaves immediately without sliding when prefers-reduced-motion is active', async () => {
    const user = userEvent.setup();
    const originalMatchMedia = window.matchMedia;
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query === '(prefers-reduced-motion: reduce)',
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });

    try {
      renderWithLocale(<RiddleFooter />);
      await user.type(
        screen.getByLabelText(I18N.pt.riddle.promptLabel),
        'mellon',
      );
      await user.click(
        screen.getByRole('button', { name: I18N.pt.riddle.submitLabel }),
      );

      const leftDoor = screen.getByTestId('moria-door-left');
      const rightDoor = screen.getByTestId('moria-door-right');
      expect(leftDoor).toHaveAttribute('data-reduced-motion', 'true');
      expect(rightDoor).toHaveAttribute('data-reduced-motion', 'true');
      expect(leftDoor).toHaveStyle({ transform: 'translateX(-100%)' });
      expect(rightDoor).toHaveStyle({ transform: 'translateX(100%)' });
      expect(document.querySelector('video')).not.toBeInTheDocument();
    } finally {
      Object.defineProperty(window, 'matchMedia', {
        configurable: true,
        writable: true,
        value: originalMatchMedia,
      });
    }
  });

  it('renders moria-doors.webm video with withBasePath and falls back to SVG door leaves on video error', async () => {
    const user = userEvent.setup();
    const { container } = renderWithLocale(<RiddleFooter />);

    await user.type(
      screen.getByLabelText(I18N.pt.riddle.promptLabel),
      'mellon',
    );
    await user.click(
      screen.getByRole('button', { name: I18N.pt.riddle.submitLabel }),
    );

    const video = document.body.querySelector('video');
    expect(video).toBeInTheDocument();
    expect(video).toHaveAttribute('src', expect.stringContaining('/video/moria-doors.webm'));
    expect(video).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByTestId('moria-door-left')).toHaveAttribute('hidden');

    fireEvent.error(video!);

    expect(document.body.querySelector('video')).not.toBeInTheDocument();
    expect(screen.getByTestId('moria-door-left')).not.toHaveAttribute('hidden');
    expect(screen.getByTestId('moria-door-right')).not.toHaveAttribute('hidden');
    expect(container).toBeInTheDocument();
  });
});
