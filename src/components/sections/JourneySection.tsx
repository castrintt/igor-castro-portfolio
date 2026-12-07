'use client';

import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { useLocale } from '@/context/LocaleContext';
import { JOURNEY_MILESTONES } from '@/data/portfolio';

export function JourneySection() {
  const { locale, dictionary } = useLocale();

  return (
    <section
      id="journey"
      className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:py-20"
    >
      <header className="mb-12">
        <p className="mb-2 font-mono text-xs tracking-widest text-on-surface-variant uppercase">
          {dictionary.journey.eyebrow}
        </p>
        <h2 className="font-display text-2xl font-semibold text-primary sm:text-3xl lg:text-4xl">
          {dictionary.journey.title}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-on-surface-variant sm:text-base">
          {dictionary.journey.subtitle}
        </p>
      </header>

      <div className="relative space-y-10 border-l-2 border-dashed border-outline-variant pl-8 sm:pl-12">
        {JOURNEY_MILESTONES.map((milestone, index) => (
          <ScrollReveal key={milestone.id} delayMs={index * 80}>
            <div className="relative">
              <span
                aria-hidden="true"
                className={`waypoint-glow absolute top-6 -left-[41px] h-4 w-4 rounded-full ring-4 ring-surface sm:-left-[57px] ${
                  milestone.isCurrent ? 'bg-gold-glow' : 'bg-primary'
                }`}
              />

              <article className="rounded-md border border-outline-variant bg-surface-container-low/80 p-6 backdrop-blur-md transition-colors duration-300 hover:border-primary sm:p-8">
                <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-primary sm:text-xl">
                      {milestone.company}
                    </h3>
                    <p className="font-mono text-xs text-gold-glow sm:text-sm">
                      {milestone.role[locale]}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-on-surface-variant">
                    {milestone.isCurrent ? (
                      <span className="rounded bg-primary/15 px-2.5 py-0.5 font-semibold text-primary">
                        {dictionary.journey.currentBadge}
                      </span>
                    ) : null}
                    <span>{milestone.period[locale]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{milestone.location[locale]}</span>
                  </div>
                </div>

                <ul className="mb-5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-on-surface sm:text-base">
                  {milestone.highlights[locale].map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-2 border-t border-outline-variant/60 pt-4">
                  <span className="font-mono text-[11px] tracking-wider text-on-surface-variant uppercase">
                    {dictionary.journey.stackLabel}:
                  </span>
                  {milestone.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-outline-variant/60 bg-surface-container px-2 py-0.5 font-mono text-[11px] text-on-surface-variant"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
