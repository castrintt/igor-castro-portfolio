'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { I18N, type UIMessages } from '@/data/i18n';
import type { Locale } from '@/types/portfolio';

const STORAGE_KEY = 'portfolio-locale';
const LOCALE_CHANGE_EVENT = 'portfolio-locale-change';

interface LocaleContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  dictionary: UIMessages;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

function readStoredLocale(): Locale {
  if (typeof window === 'undefined') {
    return 'pt';
  }
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === 'en' ? 'en' : 'pt';
  } catch (error) {
    console.warn('Unable to read locale from localStorage:', error);
    return 'pt';
  }
}

function subscribeToLocale(callback: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }
  const handleChange = () => callback();
  window.addEventListener('storage', handleChange);
  window.addEventListener(LOCALE_CHANGE_EVENT, handleChange);
  return () => {
    window.removeEventListener('storage', handleChange);
    window.removeEventListener(LOCALE_CHANGE_EVENT, handleChange);
  };
}

function getServerLocaleSnapshot(): Locale {
  return 'pt';
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeToLocale,
    readStoredLocale,
    getServerLocaleSnapshot,
  );
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en';
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch (error) {
        console.warn('Unable to persist locale in localStorage:', error);
      }
      window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
    }
    setAnnouncement(
      next === 'pt' ? I18N.pt.locale.switchedToPt : I18N.en.locale.switchedToEn,
    );
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'pt' ? 'en' : 'pt');
  }, [locale, setLocale]);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      dictionary: I18N[locale],
    }),
    [locale, setLocale, toggleLocale],
  );

  return (
    <LocaleContext.Provider value={value}>
      {children}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>
    </LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return context;
}
