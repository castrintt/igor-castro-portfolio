'use client';

import { ExternalLink, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { QuestBook } from '@/components/sections/QuestBook';
import { useLocale } from '@/context/LocaleContext';
import { PROJECT_QUESTS } from '@/data/portfolio';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { isSafeHttpsUrl } from '@/lib/url';
import type { WeightCategory } from '@/types/portfolio';

type QuestFilter = 'all' | WeightCategory;

const WEIGHT_CATEGORIES: WeightCategory[] = [
  'fullstack',
  'architecture-security',
  'mobile-agtech',
  'testing-qa',
];

export function QuestsSection() {
  const { locale, dictionary } = useLocale();
  const isReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<QuestFilter>('all');
  const [selectedQuestId, setSelectedQuestId] = useState<string | null>(
    PROJECT_QUESTS[0]?.id ?? null,
  );
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function'
    ) {
      return;
    }

    const mediaQuery = window.matchMedia('(hover: none)');
    const syncTouchState = () => {
      setIsTouchDevice(mediaQuery.matches);
    };

    syncTouchState();

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', syncTouchState);
      return () => mediaQuery.removeEventListener('change', syncTouchState);
    }

    return;
  }, []);

  const filteredQuests =
    activeFilter === 'all'
      ? PROJECT_QUESTS
      : PROJECT_QUESTS.filter((quest) => quest.weightCategory === activeFilter);

  const activeQuest =
    filteredQuests.find((quest) => quest.id === selectedQuestId) ??
    filteredQuests[0] ??
    null;

  const activeSafeUrl =
    activeQuest && isSafeHttpsUrl(activeQuest.externalUrl)
      ? activeQuest.externalUrl
      : null;

  return (
    <section
      id="quests"
      data-reduced-motion={isReducedMotion ? 'true' : 'false'}
      className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:py-20"
    >
      <header className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="mb-2 font-mono text-xs tracking-widest text-on-surface-variant uppercase">
            {dictionary.quests.eyebrow}
          </p>
          <h2 className="font-display text-2xl font-semibold text-primary sm:text-3xl lg:text-4xl">
            {dictionary.quests.title}
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-on-surface-variant sm:text-base">
          {dictionary.quests.subtitle}
        </p>
      </header>

      <div
        role="group"
        aria-label={dictionary.quests.filterLabel}
        className="mb-8 flex flex-wrap gap-2.5"
      >
        <button
          type="button"
          aria-pressed={activeFilter === 'all'}
          onClick={() => setActiveFilter('all')}
          className={`rounded border px-4 py-2 font-mono text-xs transition-colors duration-200 ${
            activeFilter === 'all'
              ? 'border-primary bg-primary font-semibold text-on-primary'
              : 'border-outline-variant bg-surface-container-low text-on-surface-variant hover:border-primary hover:text-primary'
          }`}
        >
          {dictionary.quests.filterAll}
        </button>

        {WEIGHT_CATEGORIES.map((category) => {
          const isSelected = activeFilter === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActiveFilter(category)}
              className={`rounded border px-4 py-2 font-mono text-xs transition-colors duration-200 ${
                isSelected
                  ? 'border-primary bg-primary font-semibold text-on-primary'
                  : 'border-outline-variant bg-surface-container-low text-on-surface-variant hover:border-primary hover:text-primary'
              }`}
            >
              {dictionary.quests.categories[category]}
            </button>
          );
        })}
      </div>

      {filteredQuests.length === 0 ? (
        <p className="rounded-md border border-outline-variant bg-surface-container-low p-8 text-center text-on-surface-variant">
          {dictionary.quests.emptyState}
        </p>
      ) : (
        <div className="space-y-10">
          <div className="bookshelf-grid">
            {filteredQuests.map((quest) => {
              const isActive = activeQuest?.id === quest.id;
              return (
                <div key={quest.id} className="bookshelf-slot">
                  <QuestBook
                    quest={quest}
                    locale={locale}
                    isActive={isActive}
                    isTouchDevice={isTouchDevice}
                    featuredBadge={dictionary.quests.featuredBadge}
                    onActivate={setSelectedQuestId}
                  />
                  <div className="bookshelf-plank" aria-hidden="true" />
                </div>
              );
            })}
          </div>

          {activeQuest ? (
            <article
              aria-labelledby="quest-panel-title"
              className="rounded-md border border-outline-variant bg-surface-container-low/95 p-6 shadow-2xl sm:p-8 md:bg-surface-container-low/85 md:backdrop-blur-md"
            >
              <header className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-outline-variant/60 pb-5">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                    <span className="rounded border border-outline-variant bg-surface-container px-2 py-0.5 text-primary">
                      {activeQuest.domain}
                    </span>
                    <span className="text-on-surface-variant">
                      {activeQuest.company} · {activeQuest.period[locale]}
                    </span>
                    {activeQuest.featured ? (
                      <span className="rounded bg-primary/15 px-2 py-0.5 text-gold-glow">
                        {dictionary.quests.featuredBadge}
                      </span>
                    ) : null}
                    {activeQuest.impactMetric ? (
                      <span className="font-medium text-gold-glow">
                        {dictionary.quests.impactLabel}:{' '}
                        {activeQuest.impactMetric[locale]}
                      </span>
                    ) : null}
                  </div>
                  <h3
                    id="quest-panel-title"
                    className="font-display text-xl font-semibold text-primary sm:text-2xl"
                  >
                    {activeQuest.title[locale]}
                  </h3>
                </div>

                <div className="flex items-center gap-3">
                  {activeSafeUrl ? (
                    <a
                      href={activeSafeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded border border-primary/60 bg-primary/10 px-3.5 py-2 font-mono text-xs font-medium text-primary transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-on-primary"
                    >
                      <span>{dictionary.quests.visitSite}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                  <ShieldCheck
                    className="h-5 w-5 shrink-0 text-primary/70"
                    aria-hidden="true"
                  />
                </div>
              </header>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="mb-2 font-mono text-xs tracking-wider text-on-surface-variant uppercase">
                    {dictionary.quests.overviewHeading}
                  </h4>
                  <p className="text-sm leading-relaxed text-pretty text-on-surface sm:text-base">
                    {activeQuest.projectOverview[locale]}
                  </p>
                </div>

                <div>
                  <h4 className="mb-2 font-mono text-xs tracking-wider text-on-surface-variant uppercase">
                    {dictionary.quests.roleHeading}
                  </h4>
                  <p className="text-sm leading-relaxed text-pretty text-on-surface sm:text-base">
                    {activeQuest.igorRole[locale]}
                  </p>
                </div>
              </div>

              <footer className="mt-6 border-t border-outline-variant/60 pt-4">
                <h4 className="mb-2.5 font-mono text-xs tracking-wider text-on-surface-variant uppercase">
                  {dictionary.quests.stackHeading}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeQuest.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-outline-variant/60 bg-surface-container/80 px-2.5 py-0.5 font-mono text-[11px] text-on-surface-variant"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </footer>
            </article>
          ) : null}
        </div>
      )}
    </section>
  );
}
