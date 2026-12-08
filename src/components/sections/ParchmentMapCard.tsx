import { MiddleEarthRealmArt } from '@/components/sections/MiddleEarthRealmArt';
import type { JourneyMilestone, Locale } from '@/types/portfolio';

interface ParchmentMapCardProps {
  milestone: JourneyMilestone;
  locale: Locale;
  currentBadge: string;
  stackLabel: string;
  reducedMotion: boolean;
  isOpen?: boolean;
  id?: string;
}

/**
 * Renders a career milestone styled as an authentic Middle-earth cartographic parchment card
 * with aged vignette, double bronze border, wax seal badge, and subtle sepia realm watermark.
 */
export function ParchmentMapCard({
  milestone,
  locale,
  currentBadge,
  stackLabel,
  reducedMotion,
  isOpen = true,
  id,
}: ParchmentMapCardProps) {
  return (
    <article
      id={id}
      data-journey-milestone={milestone.id}
      data-parchment-card="true"
      data-card-open={isOpen ? 'true' : 'false'}
      className={`relative overflow-hidden rounded-md border-2 border-[#6B4E26] bg-[#EFE2C6] p-5 text-[#23190E] md:bg-[#EFE2C6]/95 md:backdrop-blur-sm sm:p-7 ${
        reducedMotion
          ? 'opacity-100'
          : `transition-[transform,opacity] duration-500 ease-out ${
              isOpen
                ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
                : 'pointer-events-none translate-y-3 scale-95 opacity-0'
            }`
      }`}
      style={{
        boxShadow:
          'inset 0 0 36px rgba(96, 68, 34, 0.28), 0 20px 45px rgba(11, 12, 16, 0.55)',
      }}
    >
      {/* Inner double-rule cartographic frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-1.5 rounded border border-[#8C6D3F]/55"
      />

      {/* Subtle sepia realm watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-3 bottom-3 opacity-20"
      >
        <MiddleEarthRealmArt
          realmId={milestone.realm.id}
          isDrawn={isOpen || reducedMotion}
          reducedMotion={reducedMotion}
          className="h-24 w-32 sm:h-28 sm:w-40"
        />
      </div>

      <div className="relative z-10">
        <div
          data-realm-header={milestone.realm.id}
          className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#8C6D3F]/45 pb-2 font-mono text-[11px] tracking-wider text-[#5C3D18]"
        >
          <span className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-[#4A2E10] uppercase">
              {milestone.realm.name[locale]}
            </span>
            <span aria-hidden="true">·</span>
            <span className="italic">{milestone.realm.epithet[locale]}</span>
          </span>
          <span>{milestone.realm.coordinates}</span>
        </div>

        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-bold text-[#23190E] sm:text-xl">
              {milestone.company}
            </h3>
            <p className="font-mono text-xs font-semibold text-[#5C3D18] sm:text-sm">
              {milestone.role[locale]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#4A3317]">
            {milestone.isCurrent ? (
              <span className="rounded-full bg-[#7F1D1D] px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#FAF3E3] uppercase shadow-sm">
                {currentBadge}
              </span>
            ) : null}
            <span>{milestone.period[locale]}</span>
            <span aria-hidden="true">·</span>
            <span>{milestone.location[locale]}</span>
          </div>
        </div>

        <ul className="mb-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#23190E]">
          {milestone.highlights[locale].map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-1.5 border-t border-[#8C6D3F]/45 pt-3">
          <span className="font-mono text-[11px] font-semibold tracking-wider text-[#5C3D18] uppercase">
            {stackLabel}:
          </span>
          {milestone.stack.map((tech) => (
            <span
              key={tech}
              className="rounded border border-[#8C6D3F]/65 bg-[#E5D3AE] px-2 py-0.5 font-mono text-[11px] font-medium text-[#23190E]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
