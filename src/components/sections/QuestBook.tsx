'use client';

import { BookOpen, ExternalLink } from 'lucide-react';
import type { MouseEvent } from 'react';
import { useState } from 'react';
import { isSafeHttpsUrl } from '@/lib/url';
import type { Locale, ProjectQuest } from '@/types/portfolio';

export interface QuestBookProps {
  quest: ProjectQuest;
  locale: Locale;
  isActive: boolean;
  isTouchDevice: boolean;
  featuredBadge: string;
  onActivate: (questId: string) => void;
}

function resolvePreviewImage(
  previewImage: ProjectQuest['previewImage'],
  locale: Locale,
): string | undefined {
  if (!previewImage) {
    return undefined;
  }
  if (typeof previewImage === 'string') {
    return previewImage;
  }
  return previewImage[locale];
}

export function QuestBook({
  quest,
  locale,
  isActive,
  isTouchDevice,
  featuredBadge,
  onActivate,
}: QuestBookProps) {
  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null);

  const title = quest.title[locale];
  const resolvedImage = resolvePreviewImage(quest.previewImage, locale);
  const hasValidImage =
    Boolean(resolvedImage) && failedImageSrc !== resolvedImage;
  const safeUrl = isSafeHttpsUrl(quest.externalUrl) ? quest.externalUrl : null;
  const accessibleLabel = `${title} — ${quest.domain} (${quest.company})`;

  const bookLayers = (
    <>
      <span className="bookshelf-book-shadow" aria-hidden="true" />
      <span className="bookshelf-book-back" aria-hidden="true" />
      <span className="bookshelf-book-page-1" aria-hidden="true" />
      <span className="bookshelf-book-page-2" aria-hidden="true" />
      <span className="bookshelf-book-page-3" aria-hidden="true" />

      <span className="bookshelf-book-cover block">
        {hasValidImage && resolvedImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={resolvedImage}
            alt={title}
            loading="lazy"
            decoding="async"
            onError={() => setFailedImageSrc(resolvedImage)}
          />
        ) : (
          <span
            data-testid="quest-book-fallback"
            className="flex h-full w-full flex-col justify-between bg-surface-container-low p-3 pl-5 text-left"
          >
            <span className="flex items-center justify-between gap-1">
              <span className="rounded border border-outline-variant bg-surface-container px-1.5 py-0.5 font-mono text-[10px] text-primary">
                {quest.domain}
              </span>
              <BookOpen
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 text-primary/70"
              />
            </span>
            <span className="line-clamp-4 font-display text-xs font-semibold leading-snug text-primary sm:text-sm">
              {title}
            </span>
            <span className="font-mono text-[10px] text-on-surface-variant">
              {quest.company}
            </span>
          </span>
        )}

        <span className="bookshelf-book-effect" aria-hidden="true" />
        <span className="bookshelf-book-light" aria-hidden="true" />

        {quest.featured ? (
          <span className="pointer-events-none absolute top-2 right-2 rounded bg-obsidian/85 px-1.5 py-0.5 font-mono text-[9px] font-medium text-gold-glow ring-1 ring-primary/40">
            {featuredBadge}
          </span>
        ) : null}

        {safeUrl ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2 bottom-2 flex h-5 w-5 items-center justify-center rounded-full bg-obsidian/80 text-primary ring-1 ring-primary/40"
          >
            <ExternalLink className="h-2.5 w-2.5" />
          </span>
        ) : null}
      </span>
    </>
  );

  const handleMouseEnter = () => onActivate(quest.id);
  const handleFocus = () => onActivate(quest.id);

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (isTouchDevice && !isActive) {
      event.preventDefault();
      onActivate(quest.id);
    }
  };

  return (
    <div className="flex flex-col items-center">
      {safeUrl ? (
        <a
          href={safeUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-quest-book={quest.id}
          data-active={isActive ? 'true' : 'false'}
          aria-label={accessibleLabel}
          onMouseEnter={handleMouseEnter}
          onFocus={handleFocus}
          onClick={handleLinkClick}
          className="bookshelf-book"
        >
          {bookLayers}
        </a>
      ) : (
        <button
          type="button"
          data-quest-book={quest.id}
          data-active={isActive ? 'true' : 'false'}
          aria-label={accessibleLabel}
          aria-pressed={isActive}
          onMouseEnter={handleMouseEnter}
          onFocus={handleFocus}
          onClick={() => onActivate(quest.id)}
          className="bookshelf-book"
        >
          {bookLayers}
        </button>
      )}
    </div>
  );
}
