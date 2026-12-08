'use client';

import { Check, Copy, ExternalLink, FileDown } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { MoriaDoorsPortal } from '@/components/sections/MoriaDoorsPortal';
import { useLocale } from '@/context/LocaleContext';
import { PROFILE_IDENTITY } from '@/data/portfolio';

export function RiddleFooter() {
  const { dictionary } = useLocale();
  const [riddleInput, setRiddleInput] = useState('');
  const [riddleFeedback, setRiddleFeedback] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isPortalOpen, setIsPortalOpen] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState('');
  const [hasCopied, setHasCopied] = useState(false);

  const handleRiddleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalized = riddleInput.trim().toLowerCase();

    if (normalized === 'mellon') {
      setIsUnlocked(true);
      setIsPortalOpen(true);
      setRiddleFeedback(dictionary.riddle.successMessage);
      return;
    }

    setIsUnlocked(false);
    setRiddleFeedback(dictionary.riddle.errorMessage);
  };

  const handleCopyEmail = async () => {
    try {
      if (
        typeof navigator !== 'undefined' &&
        navigator.clipboard &&
        typeof navigator.clipboard.writeText === 'function'
      ) {
        await navigator.clipboard.writeText(PROFILE_IDENTITY.email);
        setHasCopied(true);
        setCopyFeedback(dictionary.riddle.copiedEmailMessage);
        return;
      }
    } catch {
      // Fallback handled below when clipboard API is blocked or unavailable.
    }

    setHasCopied(false);
    setCopyFeedback(dictionary.riddle.copyFallbackMessage);
  };

  return (
    <footer
      id="riddle"
      className="border-t border-outline-variant/70 bg-surface-container-low md:bg-surface-container-low/90 md:backdrop-blur-md"
    >
      <div className="mx-auto max-w-6xl px-6 py-14 sm:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <p className="font-mono text-xs tracking-widest text-on-surface-variant uppercase">
              {dictionary.riddle.eyebrow}
            </p>
            <h2 className="font-display text-2xl font-semibold text-primary sm:text-3xl">
              {dictionary.riddle.title}
            </h2>
            <p className="max-w-prose text-sm leading-relaxed text-on-surface-variant sm:text-base">
              {dictionary.riddle.subtitle}
            </p>

            <form
              onSubmit={handleRiddleSubmit}
              noValidate
              className="flex max-w-xl flex-col items-stretch gap-3 pt-2 sm:flex-row sm:items-end"
            >
              <div className="flex flex-1 flex-col gap-2">
                <label
                  htmlFor="mellon-input"
                  className="font-mono text-xs text-primary"
                >
                  {dictionary.riddle.promptLabel}
                </label>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="absolute left-3 font-mono text-sm text-primary"
                  >
                    &gt;_
                  </span>
                  <input
                    id="mellon-input"
                    type="text"
                    value={riddleInput}
                    onChange={(event) => setRiddleInput(event.target.value)}
                    placeholder={dictionary.riddle.inputPlaceholder}
                    autoComplete="off"
                    className="w-full rounded border border-outline-variant bg-surface-container py-3 pr-4 pl-10 font-mono text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center rounded border border-outline-variant bg-surface-container px-6 py-3 font-display text-xs font-semibold tracking-widest text-primary uppercase transition-colors duration-200 hover:border-primary hover:bg-surface-container-high"
              >
                {dictionary.riddle.submitLabel}
              </button>
            </form>

            <p
              id="riddle-response"
              role="status"
              aria-live="polite"
              className={`min-h-[20px] font-mono text-xs ${
                isUnlocked ? 'text-gold-glow' : 'text-primary'
              }`}
            >
              {riddleFeedback}
            </p>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
            <span className="font-mono text-xs tracking-wider text-on-surface-variant uppercase">
              {PROFILE_IDENTITY.email}
            </span>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-2 rounded border border-primary bg-primary px-5 py-3 font-display text-xs font-semibold tracking-widest text-on-primary uppercase transition-colors duration-200 hover:bg-gold-glow"
            >
              {hasCopied ? (
                <Check className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{dictionary.riddle.copyEmailLabel}</span>
            </button>

            <p
              aria-live="polite"
              className="min-h-[20px] font-mono text-xs text-gold-glow lg:text-right"
            >
              {copyFeedback}
            </p>

            <div className="flex flex-wrap gap-3 pt-2 font-mono text-xs lg:justify-end">
              <a
                href={PROFILE_IDENTITY.cvPaths.pt}
                download
                className="inline-flex items-center gap-1.5 rounded border border-outline-variant px-3 py-1.5 text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
              >
                <FileDown className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>{dictionary.riddle.cvPtLabel}</span>
              </a>

              <a
                href={PROFILE_IDENTITY.cvPaths.en}
                download
                className="inline-flex items-center gap-1.5 rounded border border-outline-variant px-3 py-1.5 text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
              >
                <FileDown className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>{dictionary.riddle.cvEnLabel}</span>
              </a>
            </div>

            <div className="flex flex-wrap gap-3 font-mono text-xs lg:justify-end">
              <a
                href={PROFILE_IDENTITY.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-on-surface-variant transition-colors hover:text-primary"
              >
                <span>{dictionary.riddle.githubLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE_IDENTITY.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-on-surface-variant transition-colors hover:text-primary"
              >
                <span>{dictionary.riddle.linkedinLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <p className="pt-2 font-mono text-xs text-on-surface-variant lg:text-right">
              {dictionary.riddle.copyright}
            </p>
          </div>
        </div>
      </div>

      <MoriaDoorsPortal
        isOpen={isPortalOpen}
        labels={dictionary.riddle}
        recipientEmail={PROFILE_IDENTITY.email}
        onClose={() => setIsPortalOpen(false)}
      />
    </footer>
  );
}
