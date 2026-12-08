'use client';

import { Globe, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AmbientAudioControl } from '@/components/layout/AmbientAudioControl';
import { useLocale } from '@/context/LocaleContext';

export function HeaderNav() {
  const { locale, toggleLocale, dictionary } = useLocale();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  const navItems = [
    { href: '#quests', label: dictionary.nav.quests },
    { href: '#arsenal', label: dictionary.nav.arsenal },
    { href: '#journey', label: dictionary.nav.journey },
    { href: '#riddle', label: dictionary.nav.riddle },
  ];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-primary focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:font-semibold focus:text-on-primary"
      >
        {dictionary.skipLink}
      </a>

      <header className="sticky top-0 z-40 border-b border-outline-variant/60 bg-surface/95 md:bg-surface/85 md:backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-6 sm:px-8">
          <a
            href="#hero"
            className="group flex items-center gap-3 rounded focus-visible:outline-2 focus-visible:outline-primary"
          >
            <svg
              className="h-7 w-7 text-primary transition-transform duration-300 group-hover:rotate-45"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M16 2L19.5 12.5L30 16L19.5 19.5L16 30L12.5 19.5L2 16L12.5 12.5L16 2Z"
                stroke="currentColor"
                strokeWidth="1.25"
              />
              <circle
                cx="16"
                cy="16"
                r="3"
                stroke="currentColor"
                strokeWidth="1.25"
              />
            </svg>
            <span className="font-display text-sm font-semibold tracking-widest text-primary uppercase">
              Igor Castro
            </span>
          </a>

          <nav
            aria-label={dictionary.nav.ariaLabel}
            className="hidden items-center gap-7 md:flex"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-display text-xs font-semibold tracking-widest text-on-surface-variant uppercase transition-colors duration-200 hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <AmbientAudioControl />

            <button
              type="button"
              onClick={toggleLocale}
              aria-label={dictionary.nav.languageToggleLabel}
              className="inline-flex items-center gap-1.5 rounded border border-outline-variant bg-surface-container-low px-3 py-1.5 font-mono text-xs font-medium text-on-surface transition-colors duration-200 hover:border-primary hover:text-primary"
            >
              <Globe className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span className={locale === 'pt' ? 'text-primary font-semibold' : 'text-on-surface-variant'}>
                PT
              </span>
              <span className="text-outline" aria-hidden="true">
                /
              </span>
              <span className={locale === 'en' ? 'text-primary font-semibold' : 'text-on-surface-variant'}>
                EN
              </span>
            </button>

            <button
              type="button"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={
                isMobileMenuOpen
                  ? dictionary.nav.menuClose
                  : dictionary.nav.menuOpen
              }
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="inline-flex items-center justify-center rounded border border-outline-variant bg-surface-container-low p-2 text-primary transition-colors duration-200 hover:border-primary md:hidden"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {isMobileMenuOpen ? (
          <nav
            id="mobile-nav-menu"
            aria-label={dictionary.nav.ariaLabel}
            className="border-t border-outline-variant/60 bg-surface-container-low/95 px-6 py-4 md:hidden"
          >
            <ul className="flex flex-col gap-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block rounded py-2 font-display text-sm font-semibold tracking-widest text-on-surface-variant uppercase transition-colors hover:text-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </header>
    </>
  );
}
