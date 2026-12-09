import { act, fireEvent, render, renderHook, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRef } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AmbientAudioControl } from '@/components/layout/AmbientAudioControl';
import { HeaderNav } from '@/components/layout/HeaderNav';
import { ShireAtmosphere } from '@/components/layout/ShireAtmosphere';
import { ArsenalSection } from '@/components/sections/ArsenalSection';
import { QuestsSection } from '@/components/sections/QuestsSection';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { LocaleProvider, useLocale } from '@/context/LocaleContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { useShireParallax } from '@/hooks/useShireParallax';
import { withBasePath } from '@/lib/assetPath';
import { createShireAmbientEngine } from '@/lib/shireAudio';

function mockMatchMedia(matches: boolean) {
  const listeners = new Set<() => void>();
  const mql = {
    matches,
    media: '(prefers-reduced-motion: reduce)',
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn((event: string, cb: () => void) => {
      if (event === 'change') {
        listeners.add(cb);
      }
    }),
    removeEventListener: vi.fn((event: string, cb: () => void) => {
      if (event === 'change') {
        listeners.delete(cb);
      }
    }),
    dispatchEvent: vi.fn(),
  };

  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: vi.fn().mockImplementation(() => mql),
  });

  return {
    mql,
    triggerChange(nextMatches: boolean) {
      mql.matches = nextMatches;
      for (const cb of listeners) {
        cb();
      }
    },
  };
}

describe('assetPath.withBasePath', () => {
  const originalBasePath = process.env.NEXT_PUBLIC_BASE_PATH;

  afterEach(() => {
    if (originalBasePath === undefined) {
      delete process.env.NEXT_PUBLIC_BASE_PATH;
    } else {
      process.env.NEXT_PUBLIC_BASE_PATH = originalBasePath;
    }
  });

  it('normalizes trailing slash in basePath and missing leading slash in path', () => {
    process.env.NEXT_PUBLIC_BASE_PATH = '/igor-castro-portfolio/';
    expect(withBasePath('images/map.webp')).toBe(
      '/igor-castro-portfolio/images/map.webp',
    );
    expect(withBasePath('/images/map.webp')).toBe(
      '/igor-castro-portfolio/images/map.webp',
    );
  });

  it('returns path unchanged when NEXT_PUBLIC_BASE_PATH is empty', () => {
    process.env.NEXT_PUBLIC_BASE_PATH = '';
    expect(withBasePath('/images/map.webp')).toBe('/images/map.webp');
  });
});

describe('useReducedMotion', () => {
  const originalMatchMedia = window.matchMedia;

  afterEach(() => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      configurable: true,
      value: originalMatchMedia,
    });
  });

  it('returns false when window.matchMedia is not a function', () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      configurable: true,
      value: undefined,
    });

    const { result } = renderHook(() => useReducedMotion());
    expect(result.current).toBe(false);
  });

  it('tracks media query changes dynamically', () => {
    const media = mockMatchMedia(false);
    const { result } = renderHook(() => useReducedMotion());
    expect(result.current).toBe(false);

    act(() => {
      media.triggerChange(true);
    });
    expect(result.current).toBe(true);
  });
});

function restorePropertyDescriptor(
  target: object,
  key: PropertyKey,
  descriptor: PropertyDescriptor | undefined,
): void {
  if (descriptor) {
    Object.defineProperty(target, key, descriptor);
  } else {
    delete (target as Record<PropertyKey, unknown>)[key];
  }
}

describe('useScrollProgress', () => {
  const originalMatchMedia = window.matchMedia;
  const originalRaf = window.requestAnimationFrame;
  const originalCancelRaf = window.cancelAnimationFrame;
  const originalInnerHeightDescriptor = Object.getOwnPropertyDescriptor(
    window,
    'innerHeight',
  );
  const originalScrollYDescriptor = Object.getOwnPropertyDescriptor(
    window,
    'scrollY',
  );
  const originalScrollHeightDescriptor = Object.getOwnPropertyDescriptor(
    document.documentElement,
    'scrollHeight',
  );

  beforeEach(() => {
    mockMatchMedia(false);
  });

  afterEach(() => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      configurable: true,
      value: originalMatchMedia,
    });
    window.requestAnimationFrame = originalRaf;
    window.cancelAnimationFrame = originalCancelRaf;
    restorePropertyDescriptor(
      window,
      'innerHeight',
      originalInnerHeightDescriptor,
    );
    restorePropertyDescriptor(window, 'scrollY', originalScrollYDescriptor);
    restorePropertyDescriptor(
      document.documentElement,
      'scrollHeight',
      originalScrollHeightDescriptor,
    );
  });

  it('computes normalized scroll progress, handles zero scrollable height, and cancels pending raf on unmount', () => {
    const rafCallbacks: FrameRequestCallback[] = [];
    window.requestAnimationFrame = vi.fn((cb: FrameRequestCallback) => {
      rafCallbacks.push(cb);
      return rafCallbacks.length;
    });
    const cancelSpy = vi.fn();
    window.cancelAnimationFrame = cancelSpy;

    Object.defineProperty(document.documentElement, 'scrollHeight', {
      writable: true,
      configurable: true,
      value: 1000,
    });
    Object.defineProperty(window, 'innerHeight', {
      writable: true,
      configurable: true,
      value: 1000,
    });

    const { result, unmount } = renderHook(() => useScrollProgress());

    act(() => {
      rafCallbacks.shift()?.(0);
    });
    expect(result.current.progress).toBe(0);

    Object.defineProperty(document.documentElement, 'scrollHeight', {
      writable: true,
      configurable: true,
      value: 2000,
    });
    Object.defineProperty(window, 'scrollY', {
      writable: true,
      configurable: true,
      value: 500,
    });

    act(() => {
      window.dispatchEvent(new Event('scroll'));
      // Second scroll while raf is pending hits early return
      window.dispatchEvent(new Event('scroll'));
    });

    act(() => {
      rafCallbacks.shift()?.(16);
    });
    expect(result.current.progress).toBe(0.5);

    // Schedule another raf and unmount before it runs to test cancelAnimationFrame
    act(() => {
      window.dispatchEvent(new Event('resize'));
    });
    unmount();
    expect(cancelSpy).toHaveBeenCalled();
  });

  it('returns static 0 when reducedMotion is active', () => {
    mockMatchMedia(true);
    const { result } = renderHook(() => useScrollProgress());
    expect(result.current).toEqual({ progress: 0, reducedMotion: true });
  });
});

describe('useShireParallax', () => {
  const originalMatchMedia = window.matchMedia;
  const originalResizeObserver = globalThis.ResizeObserver;
  const originalRaf = window.requestAnimationFrame;
  const originalCancelRaf = window.cancelAnimationFrame;
  const originalInnerWidthDescriptor = Object.getOwnPropertyDescriptor(
    window,
    'innerWidth',
  );
  const originalInnerHeightDescriptor = Object.getOwnPropertyDescriptor(
    window,
    'innerHeight',
  );
  const originalScrollYDescriptor = Object.getOwnPropertyDescriptor(
    window,
    'scrollY',
  );
  const originalScrollHeightDescriptor = Object.getOwnPropertyDescriptor(
    document.documentElement,
    'scrollHeight',
  );

  afterEach(() => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      configurable: true,
      value: originalMatchMedia,
    });
    globalThis.ResizeObserver = originalResizeObserver;
    window.requestAnimationFrame = originalRaf;
    window.cancelAnimationFrame = originalCancelRaf;
    restorePropertyDescriptor(
      window,
      'innerWidth',
      originalInnerWidthDescriptor,
    );
    restorePropertyDescriptor(
      window,
      'innerHeight',
      originalInnerHeightDescriptor,
    );
    restorePropertyDescriptor(window, 'scrollY', originalScrollYDescriptor);
    restorePropertyDescriptor(
      document.documentElement,
      'scrollHeight',
      originalScrollHeightDescriptor,
    );
  });

  it('handles ResizeObserver, resize thresholds, maxScroll <= 0, and raf cancellation', () => {
    mockMatchMedia(false);
    const rafQueue: FrameRequestCallback[] = [];
    window.requestAnimationFrame = vi.fn((cb: FrameRequestCallback) => {
      rafQueue.push(cb);
      return rafQueue.length;
    });
    const cancelSpy = vi.fn();
    window.cancelAnimationFrame = cancelSpy;

    let roCallback: ResizeObserverCallback | null = null;
    class MockResizeObserver {
      constructor(cb: ResizeObserverCallback) {
        roCallback = cb;
      }
      observe = vi.fn();
      disconnect = vi.fn();
      unobserve = vi.fn();
    }
    globalThis.ResizeObserver = MockResizeObserver as unknown as typeof ResizeObserver;

    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1200,
    });
    Object.defineProperty(window, 'innerHeight', {
      writable: true,
      configurable: true,
      value: 1000,
    });
    Object.defineProperty(document.documentElement, 'scrollHeight', {
      writable: true,
      configurable: true,
      value: 1000,
    });

    const el = document.createElement('div');
    const { unmount } = renderHook(() => {
      const ref = useRef<HTMLDivElement | null>(el);
      return useShireParallax(ref);
    });

    // maxScroll <= 0 -> progress '0'
    expect(el.style.getPropertyValue('--shire-scroll-progress')).toBe('0');

    // Small height change (< 120px) on window.resize is ignored
    Object.defineProperty(window, 'innerHeight', {
      writable: true,
      configurable: true,
      value: 1050,
    });
    act(() => {
      window.dispatchEvent(new Event('resize'));
    });
    expect(rafQueue).toHaveLength(0);

    // ResizeObserver with no changes is ignored
    act(() => {
      roCallback?.([], {} as ResizeObserver);
    });
    expect(rafQueue).toHaveLength(0);

    // ResizeObserver with scrollHeight change triggers scheduleUpdate
    Object.defineProperty(document.documentElement, 'scrollHeight', {
      writable: true,
      configurable: true,
      value: 2050,
    });
    Object.defineProperty(window, 'scrollY', {
      writable: true,
      configurable: true,
      value: 500,
    });
    act(() => {
      roCallback?.([], {} as ResizeObserver);
      // Second trigger while raf pending hits early return
      window.dispatchEvent(new Event('scroll'));
    });
    expect(rafQueue).toHaveLength(1);

    act(() => {
      rafQueue.shift()?.(0);
    });
    expect(el.style.getPropertyValue('--shire-scroll-progress')).toBe('0.5');

    // Width change triggers handleResize
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1024,
    });
    act(() => {
      window.dispatchEvent(new Event('resize'));
    });
    expect(rafQueue).toHaveLength(1);

    // Unmount cancels pending raf
    unmount();
    expect(cancelSpy).toHaveBeenCalled();
  });

  it('resets CSS custom property to 0 when reducedMotion is true', () => {
    mockMatchMedia(true);
    const el = document.createElement('div');
    el.style.setProperty('--shire-scroll-progress', '0.75');

    const { result } = renderHook(() => {
      const ref = useRef<HTMLDivElement | null>(el);
      return useShireParallax(ref);
    });

    expect(result.current.reducedMotion).toBe(true);
    expect(el.style.getPropertyValue('--shire-scroll-progress')).toBe('0');
  });
});

describe('ScrollReveal', () => {
  const originalMatchMedia = window.matchMedia;
  const originalIO = globalThis.IntersectionObserver;

  afterEach(() => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      configurable: true,
      value: originalMatchMedia,
    });
    globalThis.IntersectionObserver = originalIO;
  });

  it('reveals children when IntersectionObserver reports intersection and applies delayMs', () => {
    mockMatchMedia(false);
    let ioCallback: IntersectionObserverCallback | null = null;
    const unobserveSpy = vi.fn();
    const disconnectSpy = vi.fn();

    class MockIntersectionObserver {
      constructor(cb: IntersectionObserverCallback) {
        ioCallback = cb;
      }
      observe = vi.fn();
      unobserve = unobserveSpy;
      disconnect = disconnectSpy;
      takeRecords = vi.fn(() => []);
      root = null;
      rootMargin = '';
      thresholds = [];
    }
    globalThis.IntersectionObserver =
      MockIntersectionObserver as unknown as typeof IntersectionObserver;

    const { container, unmount } = render(
      <ScrollReveal delayMs={150} className="custom-reveal">
        <span>Revealed Content</span>
      </ScrollReveal>,
    );

    const wrapper = container.firstElementChild as HTMLElement;
    expect(wrapper.className).toContain('opacity-0');
    expect(wrapper.style.transitionDelay).toBe('150ms');

    act(() => {
      ioCallback?.(
        [{ isIntersecting: false, target: wrapper } as unknown as IntersectionObserverEntry],
        {} as IntersectionObserver,
      );
    });
    expect(wrapper.className).toContain('opacity-0');

    act(() => {
      ioCallback?.(
        [{ isIntersecting: true, target: wrapper } as unknown as IntersectionObserverEntry],
        {} as IntersectionObserver,
      );
    });
    expect(wrapper.className).toContain('opacity-100');
    expect(unobserveSpy).toHaveBeenCalledWith(wrapper);

    unmount();
    expect(disconnectSpy).toHaveBeenCalled();
  });

  it('renders immediately when reducedMotion is enabled', () => {
    mockMatchMedia(true);
    const { container } = render(
      <ScrollReveal>
        <span>Static Content</span>
      </ScrollReveal>,
    );
    const wrapper = container.firstElementChild as HTMLElement;
    expect(wrapper.className).toBe('opacity-100');
  });
});

describe('HeaderNav mobile menu & LocaleContext edge cases', () => {
  it('toggles mobile menu, closes on nav link click, and closes on Escape', async () => {
    const user = userEvent.setup();
    render(
      <LocaleProvider>
        <HeaderNav />
      </LocaleProvider>,
    );

    const menuButton = screen.getByRole('button', { name: /abrir menu/i });
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');

    await user.click(menuButton);
    expect(menuButton).toHaveAttribute('aria-expanded', 'true');
    const mobileMenu = document.getElementById('mobile-nav-menu');
    expect(mobileMenu).toBeInTheDocument();

    // Clicking a link inside mobile menu closes it
    const mobileLink = mobileMenu?.querySelector('a');
    expect(mobileLink).toBeTruthy();
    if (mobileLink) {
      await user.click(mobileLink);
    }
    expect(document.getElementById('mobile-nav-menu')).not.toBeInTheDocument();

    // Re-open and close with Escape
    await user.click(screen.getByRole('button', { name: /abrir menu/i }));
    expect(document.getElementById('mobile-nav-menu')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Enter' });
    expect(document.getElementById('mobile-nav-menu')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(document.getElementById('mobile-nav-menu')).not.toBeInTheDocument();
  });

  it('throws when useLocale is called outside LocaleProvider', () => {
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    expect(() => renderHook(() => useLocale())).toThrow(
      'useLocale must be used within a LocaleProvider',
    );
    consoleErrorSpy.mockRestore();
  });

  it('handles localStorage errors gracefully in LocaleProvider', async () => {
    const user = userEvent.setup();
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const getItemSpy = vi
      .spyOn(Storage.prototype, 'getItem')
      .mockImplementation(() => {
        throw new Error('storage blocked');
      });
    const setItemSpy = vi
      .spyOn(Storage.prototype, 'setItem')
      .mockImplementation(() => {
        throw new Error('storage blocked');
      });

    render(
      <LocaleProvider>
        <HeaderNav />
      </LocaleProvider>,
    );

    const toggleBtn = screen.getByRole('button', {
      name: /alternar idioma|switch language/i,
    });
    await user.click(toggleBtn);
    expect(warnSpy).toHaveBeenCalled();

    getItemSpy.mockRestore();
    setItemSpy.mockRestore();
    warnSpy.mockRestore();
  });
});

describe('ShireAtmosphere & AmbientAudioControl edge cases', () => {
  const originalInnerHeightDescriptor = Object.getOwnPropertyDescriptor(
    window,
    'innerHeight',
  );
  const originalScrollYDescriptor = Object.getOwnPropertyDescriptor(
    window,
    'scrollY',
  );
  const originalDocumentHiddenDescriptor = Object.getOwnPropertyDescriptor(
    document,
    'hidden',
  );

  afterEach(() => {
    restorePropertyDescriptor(
      window,
      'innerHeight',
      originalInnerHeightDescriptor,
    );
    restorePropertyDescriptor(window, 'scrollY', originalScrollYDescriptor);
    restorePropertyDescriptor(
      document,
      'hidden',
      originalDocumentHiddenDescriptor,
    );
  });

  it('pauses ShireAtmosphere on scroll past viewport, resize, and document visibilitychange; returns null on reducedMotion', () => {
    const { rerender, container } = render(
      <ShireAtmosphere reducedMotion={false} />,
    );
    const root = container.querySelector('[data-shire-atmosphere="true"]');
    expect(root).toHaveAttribute('data-paused', 'false');

    Object.defineProperty(window, 'innerHeight', {
      writable: true,
      configurable: true,
      value: 500,
    });
    Object.defineProperty(window, 'scrollY', {
      writable: true,
      configurable: true,
      value: 600,
    });
    act(() => {
      window.dispatchEvent(new Event('resize'));
    });
    expect(root).toHaveAttribute('data-paused', 'true');

    Object.defineProperty(window, 'scrollY', {
      writable: true,
      configurable: true,
      value: 0,
    });
    act(() => {
      window.dispatchEvent(new Event('scroll'));
    });
    expect(root).toHaveAttribute('data-paused', 'false');

    Object.defineProperty(document, 'hidden', {
      writable: true,
      configurable: true,
      value: true,
    });
    act(() => {
      document.dispatchEvent(new Event('visibilitychange'));
    });
    expect(root).toHaveAttribute('data-paused', 'true');

    Object.defineProperty(document, 'hidden', {
      writable: true,
      configurable: true,
      value: false,
    });
    act(() => {
      document.dispatchEvent(new Event('visibilitychange'));
    });
    expect(root).toHaveAttribute('data-paused', 'false');

    rerender(<ShireAtmosphere reducedMotion={true} />);
    expect(
      container.querySelector('[data-shire-atmosphere="true"]'),
    ).toBeNull();
  });

  it('restores default volume when unmuting from 0 and ignores invalid slider input', () => {
    render(
      <LocaleProvider>
        <AmbientAudioControl />
      </LocaleProvider>,
    );

    const slider = screen.getByRole('slider') as HTMLInputElement;
    fireEvent.change(slider, { target: { value: '0' } });

    const muteBtn = screen.getByRole('button', { name: /ativar som|unmute/i });
    fireEvent.click(muteBtn);

    const restoredValue = slider.value;
    expect(Number(restoredValue)).toBeGreaterThan(0);

    // Empty value on range input is sanitized by the browser/jsdom and never produces empty/NaN state
    fireEvent.change(slider, { target: { value: '' } });
    expect(slider.value).not.toBe('');
    expect(Number.isNaN(Number(slider.value))).toBe(false);
  });
});

describe('ArsenalSection & QuestsSection interactions', () => {
  it('supports keyboard navigation (ArrowRight, ArrowLeft, Home, End) across Arsenal tabs', () => {
    render(
      <LocaleProvider>
        <ArsenalSection />
      </LocaleProvider>,
    );

    const tabs = screen.getAllByRole('tab');
    expect(tabs.length).toBeGreaterThan(1);

    fireEvent.keyDown(tabs[0], { key: 'ArrowRight' });
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');

    fireEvent.keyDown(tabs[1], { key: 'End' });
    expect(tabs[tabs.length - 1]).toHaveAttribute('aria-selected', 'true');

    fireEvent.keyDown(tabs[tabs.length - 1], { key: 'Home' });
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');

    fireEvent.keyDown(tabs[0], { key: 'ArrowLeft' });
    expect(tabs[tabs.length - 1]).toHaveAttribute('aria-selected', 'true');

    fireEvent.click(tabs[0]);
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
  });

  it('handles QuestsSection shelf scroll buttons with and without scrollBy', () => {
    render(
      <LocaleProvider>
        <QuestsSection />
      </LocaleProvider>,
    );

    const nextBtn = screen.getByRole('button', {
      name: /rolar estante para a direita|scroll shelf right/i,
    });
    const prevBtn = screen.getByRole('button', {
      name: /rolar estante para a esquerda|scroll shelf left/i,
    });

    const shelf = screen.getByTestId('bookshelf-row');

    if (shelf) {
      Object.defineProperty(shelf, 'scrollWidth', {
        writable: true,
        configurable: true,
        value: 1600,
      });
      Object.defineProperty(shelf, 'clientWidth', {
        writable: true,
        configurable: true,
        value: 600,
      });
      Object.defineProperty(shelf, 'scrollLeft', {
        writable: true,
        configurable: true,
        value: 200,
      });
      fireEvent.scroll(shelf);
    }

    // Exercise fallback when scrollBy is undefined
    if (shelf) {
      Object.defineProperty(shelf, 'scrollBy', {
        writable: true,
        configurable: true,
        value: undefined,
      });
    }
    fireEvent.click(nextBtn);
    expect(shelf.scrollLeft).toBe(632);
    fireEvent.click(prevBtn);
    expect(shelf.scrollLeft).toBe(200);
  });
});

describe('shireAudio WebAudio & HTMLAudioElement paths', () => {
  const originalAudio = globalThis.Audio;
  const originalAudioContext = window.AudioContext;

  afterEach(() => {
    globalThis.Audio = originalAudio;
    window.AudioContext = originalAudioContext;
  });

  it('supports HTMLAudioElement playback, volume updates, pause, and dispose', async () => {
    const playSpy = vi.fn().mockResolvedValue(undefined);
    const pauseSpy = vi.fn();
    const removeAttributeSpy = vi.fn();
    const loadSpy = vi.fn();

    class MockAudio {
      loop = false;
      preload = '';
      volume = 1;
      src = '';
      play = playSpy;
      pause = pauseSpy;
      removeAttribute = removeAttributeSpy;
      load = loadSpy;
    }

    globalThis.Audio = MockAudio as unknown as typeof Audio;

    const engine = createShireAmbientEngine();
    expect(engine.isAvailable()).toBe(true);

    const started = await engine.start(0.4);
    expect(started).toBe(true);
    expect(playSpy).toHaveBeenCalledTimes(1);

    // Calling start while already running in audio mode updates volume
    const restarted = await engine.start(0.6);
    expect(restarted).toBe(true);
    expect(playSpy).toHaveBeenCalledTimes(1);

    engine.setVolume(0.25);
    engine.stop();
    expect(pauseSpy).toHaveBeenCalled();

    engine.dispose();
    expect(removeAttributeSpy).toHaveBeenCalledWith('src');
    expect(loadSpy).toHaveBeenCalled();
  });

  it('falls back to WebAudio without BiquadFilter and handles start/setVolume/stop/dispose', async () => {
    // Force HTMLAudioElement to fail
    class FailingAudio {
      play = vi.fn().mockRejectedValue(new Error('No audio file'));
      pause = vi.fn();
      removeAttribute = vi.fn();
      load = vi.fn();
    }
    globalThis.Audio = FailingAudio as unknown as typeof Audio;

    const makeGain = () => ({
      gain: {
        value: 0,
        cancelScheduledValues: vi.fn(),
        setValueAtTime: vi.fn(),
        linearRampToValueAtTime: vi.fn(),
        exponentialRampToValueAtTime: vi.fn(),
      },
      connect: vi.fn(),
      disconnect: vi.fn(),
    });

    const makeOsc = () => ({
      type: 'sine',
      frequency: { setValueAtTime: vi.fn() },
      connect: vi.fn(),
      start: vi.fn(),
      stop: vi.fn(),
      disconnect: vi.fn(),
    });

    class MockAudioContext {
      state = 'suspended';
      currentTime = 1;
      destination = {};
      resume = vi.fn().mockResolvedValue(undefined);
      close = vi.fn().mockResolvedValue(undefined);
      createGain = vi.fn(makeGain);
      createOscillator = vi.fn(makeOsc);
    }

    window.AudioContext = MockAudioContext as unknown as typeof AudioContext;

    const engine = createShireAmbientEngine();
    // setVolume while not running is a no-op
    engine.setVolume(0.5);

    const started = await engine.start(0.35);
    expect(started).toBe(true);

    // Calling start again while running in webaudio mode updates gain
    const restarted = await engine.start(0.5);
    expect(restarted).toBe(true);

    engine.setVolume(0.2);
    engine.stop();
    engine.dispose();
  });
});
