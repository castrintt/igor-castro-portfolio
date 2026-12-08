'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { useLocale } from '@/context/LocaleContext';
import { TECHNICAL_WEIGHT_GROUPS } from '@/data/portfolio';

export function ArsenalSection() {
  const { locale, dictionary } = useLocale();
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeGroup = TECHNICAL_WEIGHT_GROUPS[activeIndex];

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    const total = TECHNICAL_WEIGHT_GROUPS.length;
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % total;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + total) % total;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = total - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveIndex(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="arsenal"
      className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:py-20"
    >
      <header className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="mb-2 font-mono text-xs tracking-widest text-on-surface-variant uppercase">
            {dictionary.arsenal.eyebrow}
          </p>
          <h2 className="font-display text-2xl font-semibold text-primary sm:text-3xl lg:text-4xl">
            {dictionary.arsenal.title}
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-on-surface-variant sm:text-base">
          {dictionary.arsenal.subtitle}
        </p>
      </header>

      <div
        role="tablist"
        aria-label={dictionary.arsenal.tabListLabel}
        className="mb-6 flex flex-wrap gap-2 border-b border-outline-variant/60 pb-4"
      >
        {TECHNICAL_WEIGHT_GROUPS.map((group, index) => {
          const isSelected = index === activeIndex;
          return (
            <button
              key={group.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`arsenal-tab-${group.id}`}
              aria-selected={isSelected}
              aria-controls={`arsenal-panel-${group.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={`rounded border px-4 py-2.5 font-display text-xs font-semibold tracking-wider uppercase transition-colors duration-200 ${
                isSelected
                  ? 'border-primary bg-primary text-on-primary'
                  : 'border-outline-variant bg-surface-container-low text-on-surface-variant hover:border-primary hover:text-primary'
              }`}
            >
              {group.title[locale]}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`arsenal-panel-${activeGroup.id}`}
        aria-labelledby={`arsenal-tab-${activeGroup.id}`}
        tabIndex={0}
        className="rounded-md border border-outline-variant bg-surface-container-low/95 p-6 md:bg-surface-container-low/80 md:backdrop-blur-md sm:p-8"
      >
        <p className="mb-6 font-mono text-xs text-on-surface-variant sm:text-sm">
          {activeGroup.subtitle[locale]}
        </p>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {activeGroup.items.map((item) => (
            <div
              key={item.name}
              className="rounded border border-outline-variant/70 bg-surface-container/70 p-5 transition-colors duration-200 hover:border-primary"
            >
              <div className="mb-2 flex items-start justify-between gap-3">
                <h3 className="font-display text-base font-semibold text-primary">
                  {item.name}
                </h3>
                <span
                  className={`shrink-0 rounded px-2 py-0.5 font-mono text-[11px] uppercase ${
                    item.level === 'core'
                      ? 'bg-primary/15 text-primary'
                      : 'border border-outline-variant text-on-surface-variant'
                  }`}
                >
                  {item.level === 'core'
                    ? dictionary.arsenal.levelCore
                    : dictionary.arsenal.levelSpecialized}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-on-surface">
                {item.proof[locale]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
