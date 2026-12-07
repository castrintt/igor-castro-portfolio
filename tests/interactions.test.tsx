import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AmbientAudioControl } from '@/components/layout/AmbientAudioControl';
import { HeaderNav } from '@/components/layout/HeaderNav';
import { ArsenalSection } from '@/components/sections/ArsenalSection';
import { JourneySection } from '@/components/sections/JourneySection';
import { QuestsSection } from '@/components/sections/QuestsSection';
import { RiddleFooter } from '@/components/sections/RiddleFooter';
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
    renderWithLocale(<QuestsSection />);

    const allButton = screen.getByRole('button', {
      name: I18N.pt.quests.filterAll,
    });
    const fullstackButton = screen.getByRole('button', {
      name: I18N.pt.quests.categories.fullstack,
    });

    expect(allButton).toHaveAttribute('aria-pressed', 'true');
    expect(fullstackButton).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getAllByRole('article')).toHaveLength(PROJECT_QUESTS.length);

    await user.click(fullstackButton);

    const expectedFullstackCount = PROJECT_QUESTS.filter(
      (quest) => quest.weightCategory === 'fullstack',
    ).length;

    expect(fullstackButton).toHaveAttribute('aria-pressed', 'true');
    expect(allButton).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getAllByRole('article')).toHaveLength(expectedFullstackCount);

    await user.click(allButton);
    expect(allButton).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByRole('article')).toHaveLength(PROJECT_QUESTS.length);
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
});
