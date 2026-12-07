'use client';

import { useCallback, useSyncExternalStore } from 'react';
import {
  DEFAULT_PARALLAX_MODE,
  SHIRE_PARALLAX_STORAGE_KEY,
  type ParallaxMode,
} from '@/components/layout/shireParallax.types';

const listeners = new Set<() => void>();
let fallbackMode: ParallaxMode = DEFAULT_PARALLAX_MODE;
let useFallbackOnly = false;

function parseParallaxMode(value: string | null): ParallaxMode {
  return value === 'raster' ? 'raster' : 'svg';
}

function emitChange(): void {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(callback: () => void): () => void {
  listeners.add(callback);

  if (typeof window === 'undefined') {
    return () => {
      listeners.delete(callback);
    };
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === SHIRE_PARALLAX_STORAGE_KEY) {
      useFallbackOnly = false;
      callback();
    }
  };

  window.addEventListener('storage', handleStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener('storage', handleStorage);
  };
}

function getSnapshot(): ParallaxMode {
  if (typeof window === 'undefined' || useFallbackOnly) {
    return fallbackMode;
  }

  try {
    return parseParallaxMode(
      window.localStorage.getItem(SHIRE_PARALLAX_STORAGE_KEY),
    );
  } catch {
    return fallbackMode;
  }
}

function getServerSnapshot(): ParallaxMode {
  return DEFAULT_PARALLAX_MODE;
}

export interface UseParallaxModeReturn {
  mode: ParallaxMode;
  setMode: (next: ParallaxMode) => void;
  toggleMode: () => void;
}

/**
 * Persists and synchronizes the active Shire parallax rendering mode (`svg` | `raster`)
 * in `localStorage` without causing SSR/hydration mismatches.
 */
export function useParallaxMode(): UseParallaxModeReturn {
  const mode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setMode = useCallback((next: ParallaxMode) => {
    const validated = parseParallaxMode(next);
    fallbackMode = validated;

    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(SHIRE_PARALLAX_STORAGE_KEY, validated);
        useFallbackOnly = false;
      } catch {
        useFallbackOnly = true;
      }
    }

    emitChange();
  }, []);

  const toggleMode = useCallback(() => {
    const current = getSnapshot();
    setMode(current === 'raster' ? 'svg' : 'raster');
  }, [setMode]);

  return { mode, setMode, toggleMode };
}
