'use client';

import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { QuestDetailModal } from '@/components/sections/QuestDetailModal';
import { useLocale } from '@/context/LocaleContext';
import { PROJECT_QUESTS } from '@/data/portfolio';
import type { ProjectQuest, WeightCategory } from '@/types/portfolio';

type QuestFilter = 'all' | WeightCategory;

const WEIGHT_CATEGORIES: WeightCategory[] = [
  'fullstack',
  'architecture-security',
  'mobile-agtech',
  'testing-qa',
];

function getBentoSpanClass(index: number, total: number): string {
  if (total === 1) {
    return 'lg:col-span-12';
  }
  const mod = index % 3;
  if (mod === 0) {
    return 'lg:col-span-7';
  }
  if (mod === 1) {
    return 'lg:col-span-5';
  }
  return 'lg:col-span-12';
}

export function QuestsSection() {
  const { locale, dictionary } = useLocale();
  const [activeFilter, setActiveFilter] = useState<QuestFilter>('all');
  const [selectedQuest, setSelectedQuest] = useState<ProjectQuest | null>(null);

  const filteredQuests =
    activeFilter === 'all'
      ? PROJECT_QUESTS
      : PROJECT_QUESTS.filter((quest) => quest.weightCategory === activeFilter);

  return (
    <section
      id="quests"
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
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {filteredQuests.map((quest, index) => (
            <article
              key={quest.id}
              className={`quest-card group relative flex flex-col justify-between overflow-hidden rounded-md border border-outline-variant bg-surface-container-low/95 p-6 hover:border-primary md:bg-surface-container-low/80 md:backdrop-blur-md sm:p-8 ${getBentoSpanClass(
                index,
                filteredQuests.length,
              )}`}
            >
              <svg
                className="pointer-events-none absolute top-2 left-2 h-7 w-7 text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
              >
                <path d="M2 20V2H20" stroke="currentColor" strokeWidth="1.25" />
                <path
                  d="M2 10C6 10 10 6 10 2"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>
              <svg
                className="pointer-events-none absolute top-2 right-2 h-7 w-7 text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
              >
                <path d="M30 20V2H12" stroke="currentColor" strokeWidth="1.25" />
                <path
                  d="M30 10C26 10 22 6 22 2"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>

              <div>
                <header className="mb-4 flex items-start justify-between gap-4">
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
                          {dictionary.quests.featuredBadge}
                        </span>
                      ) : null}
                    </div>
                    <h3 className="font-display text-lg font-semibold text-primary sm:text-xl">
                      {quest.title[locale]}
                    </h3>
                  </div>

                  <ShieldCheck
                    className="h-5 w-5 shrink-0 text-primary/70 transition-colors duration-300 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </header>

                <p className="mb-6 text-sm leading-relaxed text-pretty text-on-surface sm:text-base">
                  {quest.summary[locale]}
                </p>
              </div>

              <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-outline-variant/60 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {quest.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-outline-variant/60 bg-surface-container/80 px-2 py-0.5 font-mono text-[11px] text-on-surface-variant"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {quest.impactMetric ? (
                  <span className="font-mono text-xs font-medium text-gold-glow">
                    {dictionary.quests.impactLabel}: {quest.impactMetric[locale]}
                  </span>
                ) : null}

                <button
                  type="button"
                  onClick={() => setSelectedQuest(quest)}
                  aria-label={`${quest.title[locale]} — ${dictionary.quests.viewDetails}`}
                  className="ml-auto inline-flex items-center gap-1.5 font-mono text-xs font-medium text-primary transition-colors duration-200 after:absolute after:inset-0 after:content-[''] group-hover:text-gold-glow"
                >
                  <span>{dictionary.quests.viewDetails}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </footer>
            </article>
          ))}
        </div>
      )}

      <QuestDetailModal
        quest={selectedQuest}
        locale={locale}
        labels={dictionary.quests}
        onClose={() => setSelectedQuest(null)}
      />
    </section>
  );
}
