'use client';

import { ArrowUpRight } from 'lucide-react';
import type { CSSProperties, MouseEvent } from 'react';
import { isSafeHttpsUrl } from '@/lib/url';
import type { Locale, ProjectQuest } from '@/types/portfolio';

export type QuestBookVariant = 'cover' | 'spine';

export interface QuestBookProps {
  quest: ProjectQuest;
  locale: Locale;
  index?: number;
  variant?: QuestBookVariant;
  isActive: boolean;
  isTouchDevice: boolean;
  featuredBadge: string;
  onActivate: (questId: string) => void;
}

interface BookCoverPalette {
  id: string;
  surfaceClass: string;
  spineClass: string;
  accentClass: string;
  ruleClass: string;
  metaClass: string;
}

const BOOK_HEIGHTS = [220, 232, 206] as const;

const COVER_PALETTES: readonly BookCoverPalette[] = [
  {
    id: 'crimson-leather',
    surfaceClass:
      'bg-gradient-to-br from-[#3a1218] via-[#280b10] to-[#150508] border-[#6b2a33]/80',
    spineClass:
      'bg-gradient-to-r from-[#150508] via-[#3a1218] to-[#150508] border-[#6b2a33]/80',
    accentClass: 'text-[#f2d08a]',
    ruleClass: 'bg-[#d4af37]/45',
    metaClass: 'text-[#e3cbb8]',
  },
  {
    id: 'deep-forest',
    surfaceClass:
      'bg-gradient-to-br from-[#10261c] via-[#0b1b14] to-[#06100b] border-[#2c5c43]/75',
    spineClass:
      'bg-gradient-to-r from-[#06100b] via-[#122b20] to-[#06100b] border-[#2c5c43]/75',
    accentClass: 'text-[#e9c349]',
    ruleClass: 'bg-[#94b89f]/45',
    metaClass: 'text-[#cde0d3]',
  },
  {
    id: 'midnight-navy',
    surfaceClass:
      'bg-gradient-to-br from-[#111b2e] via-[#0c1322] to-[#070b14] border-[#2f456e]/80',
    spineClass:
      'bg-gradient-to-r from-[#070b14] via-[#131f36] to-[#070b14] border-[#2f456e]/80',
    accentClass: 'text-[#ebd07a]',
    ruleClass: 'bg-[#89a4d4]/45',
    metaClass: 'text-[#ccd8ec]',
  },
  {
    id: 'antique-bronze',
    surfaceClass:
      'bg-gradient-to-br from-[#2b2011] via-[#1d150b] to-[#110c06] border-[#6e5229]/80',
    spineClass:
      'bg-gradient-to-r from-[#110c06] via-[#2e2212] to-[#110c06] border-[#6e5229]/80',
    accentClass: 'text-[#f0ca65]',
    ruleClass: 'bg-[#d4af37]/50',
    metaClass: 'text-[#dfd0b8]',
  },
  {
    id: 'obsidian-gold',
    surfaceClass:
      'bg-gradient-to-br from-[#1a1820] via-[#121117] to-[#09090d] border-[#594717]/85',
    spineClass:
      'bg-gradient-to-r from-[#09090d] via-[#1e1c26] to-[#09090d] border-[#594717]/85',
    accentClass: 'text-[#e9c349]',
    ruleClass: 'bg-[#d4af37]/55',
    metaClass: 'text-[#d8d0be]',
  },
  {
    id: 'slate-parchment',
    surfaceClass:
      'bg-gradient-to-br from-[#21262c] via-[#171a1f] to-[#0d0f12] border-[#59636e]/75',
    spineClass:
      'bg-gradient-to-r from-[#0d0f12] via-[#252b32] to-[#0d0f12] border-[#59636e]/75',
    accentClass: 'text-[#eae0c8]',
    ruleClass: 'bg-[#c89b3c]/45',
    metaClass: 'text-[#c9cfd6]',
  },
] as const;

const TYPOGRAPHIC_STYLES: readonly string[] = [
  'font-display text-xs sm:text-[13px] font-semibold uppercase tracking-[0.08em] leading-snug',
  'font-[family-name:var(--font-book-editorial)] text-[15px] sm:text-[17px] font-semibold italic leading-tight',
  'font-[family-name:var(--font-book-serif)] text-xs sm:text-[13px] font-bold leading-snug',
  'font-[family-name:var(--font-book-condensed)] text-sm sm:text-base font-semibold uppercase tracking-[0.06em] leading-tight',
  'font-mono text-[11px] sm:text-xs font-semibold tracking-tight leading-snug',
  'font-[family-name:var(--font-book-editorial)] text-[15px] sm:text-[17px] font-bold tracking-normal leading-tight',
] as const;

function hashQuestId(id: string): number {
  let hash = 0;
  for (let i = 0; i < id.length; i += 1) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  }
  return hash;
}

export function QuestBook({
  quest,
  locale,
  index,
  variant,
  isActive,
  isTouchDevice,
  featuredBadge,
  onActivate,
}: QuestBookProps) {
  const title = quest.title[locale];
  const safeUrl = isSafeHttpsUrl(quest.externalUrl) ? quest.externalUrl : null;
  const accessibleLabel = `${title} — ${quest.domain} (${quest.company})`;
  const seed = index ?? hashQuestId(quest.id);
  const bookVariant: QuestBookVariant =
    variant ?? (seed % 3 === 1 ? 'spine' : 'cover');
  const bookHeight = BOOK_HEIGHTS[seed % BOOK_HEIGHTS.length];
  const bookStyle = { '--book-height': `${bookHeight}px` } as CSSProperties;
  const palette = COVER_PALETTES[seed % COVER_PALETTES.length];
  const titleTypography =
    TYPOGRAPHIC_STYLES[(seed + Math.floor(seed / COVER_PALETTES.length)) % TYPOGRAPHIC_STYLES.length];

  const bookLayers = (
    <>
      <span className="bookshelf-book-shadow" aria-hidden="true" />
      <span className="bookshelf-book-back" aria-hidden="true" />
      <span className="bookshelf-book-page-1" aria-hidden="true" />
      <span className="bookshelf-book-page-2" aria-hidden="true" />
      <span className="bookshelf-book-page-3" aria-hidden="true" />

      <span
        data-testid="quest-book-cover"
        data-cover-theme={palette.id}
        className={`bookshelf-book-cover flex flex-col justify-between p-3 pl-5 text-left ${palette.surfaceClass}`}
      >
        <span className="flex items-start justify-between gap-1.5">
          <span
            className={`font-mono text-[9px] tracking-widest uppercase ${palette.metaClass}`}
          >
            {quest.domain}
          </span>
          {quest.featured ? (
            <span className="shrink-0 rounded bg-obsidian/75 px-1.5 py-0.5 font-mono text-[8px] font-medium text-gold-glow ring-1 ring-primary/45">
              {featuredBadge}
            </span>
          ) : null}
        </span>

        <span className="my-auto flex flex-col gap-2 py-1">
          <span
            aria-hidden="true"
            className={`block h-px w-7 ${palette.ruleClass}`}
          />
          <span className={`line-clamp-4 text-balance ${palette.accentClass} ${titleTypography}`}>
            {title}
          </span>
          <span
            aria-hidden="true"
            className={`block h-px w-5 ${palette.ruleClass}`}
          />
        </span>

        <span className="flex flex-col gap-0.5 pr-6">
          <span className={`truncate font-mono text-[9px] font-medium ${palette.metaClass}`}>
            {quest.company}
          </span>
          <span className={`truncate font-mono text-[8px] opacity-80 ${palette.metaClass}`}>
            {quest.period[locale]}
          </span>
        </span>

        <span className="bookshelf-book-effect" aria-hidden="true" />
        <span className="bookshelf-book-light" aria-hidden="true" />

        {safeUrl ? (
          <span
            aria-hidden="true"
            data-testid="quest-book-external-badge"
            className="pointer-events-none absolute right-2 bottom-2 flex h-5 w-5 items-center justify-center rounded-full bg-obsidian/85 text-primary ring-1 ring-primary/45"
          >
            <ArrowUpRight className="h-3 w-3" />
          </span>
        ) : null}
      </span>
    </>
  );

  const spineLayers = (
    <>
      <span className="bookshelf-side-book-shadow" aria-hidden="true" />
      <span
        data-testid="quest-book-spine"
        data-cover-theme={palette.id}
        className={`bookshelf-side-book-spine flex flex-col items-center justify-between px-1.5 py-3 ${palette.spineClass}`}
      >
        <span
          aria-hidden="true"
          className={`block h-[2px] w-full shrink-0 rounded-full ${palette.ruleClass}`}
        />

        <span className="flex min-h-0 flex-1 items-center justify-center py-2">
          <span
            className={`bookshelf-side-book-title font-display text-[11px] font-semibold uppercase tracking-[0.08em] ${palette.accentClass}`}
          >
            {title}
          </span>
        </span>

        <span className="flex w-full shrink-0 flex-col items-center gap-1.5">
          {safeUrl ? (
            <span
              aria-hidden="true"
              data-testid="quest-book-external-badge"
              className="pointer-events-none flex h-4 w-4 items-center justify-center rounded-full bg-obsidian/85 text-primary ring-1 ring-primary/45"
            >
              <ArrowUpRight className="h-2.5 w-2.5" />
            </span>
          ) : null}
          <span
            aria-hidden="true"
            className={`block h-[2px] w-full rounded-full ${palette.ruleClass}`}
          />
        </span>

        <span className="bookshelf-side-book-sheen" aria-hidden="true" />
      </span>
    </>
  );

  const renderedBook = bookVariant === 'spine' ? spineLayers : bookLayers;
  const bookClassName =
    bookVariant === 'spine' ? 'bookshelf-side-book' : 'bookshelf-book';

  const handleMouseEnter = () => onActivate(quest.id);
  const handleFocus = () => onActivate(quest.id);

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (isTouchDevice && !isActive) {
      event.preventDefault();
      onActivate(quest.id);
    }
  };

  return (
    <div className="flex flex-col items-center justify-end">
      {safeUrl ? (
        <a
          href={safeUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-quest-book={quest.id}
          data-book-variant={bookVariant}
          data-active={isActive ? 'true' : 'false'}
          aria-label={accessibleLabel}
          style={bookStyle}
          onMouseEnter={handleMouseEnter}
          onFocus={handleFocus}
          onClick={handleLinkClick}
          className={bookClassName}
        >
          {renderedBook}
        </a>
      ) : (
        <button
          type="button"
          data-quest-book={quest.id}
          data-book-variant={bookVariant}
          data-active={isActive ? 'true' : 'false'}
          aria-label={accessibleLabel}
          aria-pressed={isActive}
          style={bookStyle}
          onMouseEnter={handleMouseEnter}
          onFocus={handleFocus}
          onClick={() => onActivate(quest.id)}
          className={bookClassName}
        >
          {renderedBook}
        </button>
      )}
    </div>
  );
}
