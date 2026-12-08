'use client';

import { X } from 'lucide-react';
import { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { QuestEmbedPreview } from '@/components/sections/QuestEmbedPreview';
import type { UIMessages } from '@/data/i18n';
import type { Locale, ProjectQuest } from '@/types/portfolio';

export interface QuestDetailModalProps {
  quest: ProjectQuest | null;
  locale: Locale;
  labels: UIMessages['quests'];
  onClose: () => void;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

export function QuestDetailModal({
  quest,
  locale,
  labels,
  onClose,
}: QuestDetailModalProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const isOpen = quest !== null;

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousActiveElement =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) {
        return;
      }

      const focusableElements = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((element) => !element.hasAttribute('disabled'));

      if (focusableElements.length === 0) {
        event.preventDefault();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey) {
        if (
          activeElement === firstElement ||
          !dialogRef.current.contains(activeElement)
        ) {
          event.preventDefault();
          lastElement.focus();
        }
      } else if (
        activeElement === lastElement ||
        !dialogRef.current.contains(activeElement)
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousActiveElement && previousActiveElement.isConnected) {
        previousActiveElement.focus();
      }
    };
  }, [isOpen]);

  if (!quest || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div
      data-testid="quest-modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/80 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-md border border-outline-variant bg-surface-container-low p-6 shadow-2xl sm:p-8"
      >
        <header className="mb-6 flex items-start justify-between gap-4 border-b border-outline-variant/60 pb-4">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="rounded border border-outline-variant bg-surface-container px-2 py-0.5 text-primary">
                {quest.domain}
              </span>
              <span className="text-on-surface-variant">
                {quest.company} · {quest.period[locale]}
              </span>
              {quest.featured ? (
                <span className="rounded bg-primary/15 px-2 py-0.5 text-gold-glow">
                  {labels.featuredBadge}
                </span>
              ) : null}
            </div>
            <h2
              id={titleId}
              className="font-display text-xl font-semibold text-primary sm:text-2xl"
            >
              {quest.title[locale]}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={labels.closeModal}
            className="shrink-0 rounded border border-outline-variant bg-surface-container p-2 text-on-surface-variant transition-colors duration-200 hover:border-primary hover:text-primary"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </header>

        <div className="space-y-6">
          <QuestEmbedPreview
            title={quest.title[locale]}
            domain={quest.domain}
            company={quest.company}
            previewImage={
              typeof quest.previewImage === 'string'
                ? quest.previewImage
                : quest.previewImage?.[locale]
            }
            externalUrl={quest.externalUrl}
            unavailableLabel={labels.previewUnavailable}
            visitSiteLabel={labels.visitSite}
          />

          <section className="space-y-2">
            <h3 className="font-mono text-xs tracking-wider text-primary uppercase">
              {labels.overviewHeading}
            </h3>
            <p className="text-sm leading-relaxed text-on-surface sm:text-base">
              {quest.projectOverview[locale]}
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-mono text-xs tracking-wider text-primary uppercase">
              {labels.roleHeading}
            </h3>
            <p className="text-sm leading-relaxed text-on-surface sm:text-base">
              {quest.igorRole[locale]}
            </p>
          </section>

          <section className="space-y-2.5">
            <h3 className="font-mono text-xs tracking-wider text-primary uppercase">
              {labels.stackHeading}
            </h3>
            <div className="flex flex-wrap gap-2">
              {quest.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-outline-variant/80 bg-surface-container px-2.5 py-1 font-mono text-xs text-on-surface-variant"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {quest.impactMetric ? (
            <p className="border-t border-outline-variant/60 pt-4 font-mono text-xs font-medium text-gold-glow">
              {labels.impactLabel}: {quest.impactMetric[locale]}
            </p>
          ) : null}
        </div>
      </div>
    </div>,
    document.body,
  );
}
