'use client';

import {
  ArrowDownRight,
  ExternalLink,
  FileDown,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { useLocale } from '@/context/LocaleContext';
import { PROFILE_IDENTITY } from '@/data/portfolio';

export function HeroSection() {
  const { locale, dictionary } = useLocale();

  return (
    <section
      id="hero"
      className="relative mx-auto max-w-6xl px-6 pt-14 pb-20 sm:px-8 lg:pt-20 lg:pb-24"
    >
      <div className="durin-fade relative overflow-hidden rounded-lg border border-outline-variant/80 bg-surface-container-low/75 px-6 py-14 backdrop-blur-md sm:px-12 lg:px-16 lg:py-20">
        <svg
          className="pointer-events-none absolute inset-x-0 top-0 h-full w-full opacity-20"
          viewBox="0 0 1100 520"
          fill="none"
          preserveAspectRatio="xMidYMin slice"
          aria-hidden="true"
        >
          <path
            d="M180 520 V260 C180 110, 340 36, 550 36 C760 36, 920 110, 920 260 V520"
            stroke="#D4AF37"
            strokeWidth="1"
          />
          <path
            d="M210 520 V265 C210 132, 355 64, 550 64 C745 64, 890 132, 890 265 V520"
            stroke="#735C00"
            strokeWidth="0.75"
            strokeDasharray="4 6"
          />
          <g transform="translate(550, 96)" stroke="#D4AF37" strokeWidth="1">
            <line x1="0" y1="-26" x2="0" y2="26" />
            <line x1="-26" y1="0" x2="26" y2="0" />
            <line x1="-16" y1="-16" x2="16" y2="16" />
            <line x1="-16" y1="16" x2="16" y2="-16" />
            <circle cx="0" cy="0" r="7" fill="#0B0C10" />
          </g>
        </svg>

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
          <span
            role="status"
            className="inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface-container px-4 py-1.5 font-mono text-xs text-primary"
          >
            <span
              className="h-2 w-2 rounded-full bg-primary"
              aria-hidden="true"
            />
            {dictionary.hero.statusBadge}
          </span>

          <p className="font-mono text-xs tracking-widest text-on-surface-variant uppercase">
            {dictionary.hero.eyebrow}
          </p>

          <h1 className="font-display text-3xl leading-tight font-bold text-balance text-primary sm:text-4xl lg:text-5xl">
            {PROFILE_IDENTITY.name}
            <span className="mt-2 block text-xl font-semibold text-parchment sm:text-2xl lg:text-3xl">
              {PROFILE_IDENTITY.role[locale]}
            </span>
          </h1>

          <p className="font-display text-lg font-medium text-gold-glow sm:text-xl">
            {dictionary.hero.headline}
          </p>

          <p className="max-w-2xl text-base leading-relaxed text-pretty text-on-surface sm:text-lg">
            {dictionary.hero.subheadline}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="#quests"
              className="inline-flex items-center justify-center gap-2 rounded border border-primary bg-primary px-6 py-3 font-display text-xs font-semibold tracking-widest text-on-primary uppercase transition-colors duration-200 hover:bg-gold-glow"
            >
              <span>{dictionary.hero.ctaQuests}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#riddle"
              className="inline-flex items-center justify-center gap-2 rounded border border-outline-variant bg-surface-container-low px-6 py-3 font-display text-xs font-semibold tracking-widest text-primary uppercase transition-colors duration-200 hover:border-primary hover:bg-surface-container"
            >
              <span>{dictionary.hero.ctaRiddle}</span>
            </a>
          </div>

          <ScrollReveal delayMs={100} className="w-full max-w-3xl">
            <div className="mt-4 grid w-full grid-cols-1 gap-3 border-t border-outline-variant/60 pt-6 text-left sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-md border border-outline-variant/60 bg-surface-container/60 px-4 py-3">
                <GraduationCap
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-[11px] tracking-wider text-on-surface-variant uppercase">
                    {dictionary.hero.educationLabel}
                  </p>
                  <p className="text-sm text-on-surface">
                    {PROFILE_IDENTITY.education[locale]}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-md border border-outline-variant/60 bg-surface-container/60 px-4 py-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-[11px] tracking-wider text-on-surface-variant uppercase">
                    {dictionary.hero.locationLabel}
                  </p>
                  <p className="text-sm text-on-surface">
                    {PROFILE_IDENTITY.location[locale]}
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2 font-mono text-xs">
            <a
              href={PROFILE_IDENTITY.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded border border-outline-variant/70 px-3 py-1.5 text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
            >
              <span>{dictionary.hero.githubLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={PROFILE_IDENTITY.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded border border-outline-variant/70 px-3 py-1.5 text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
            >
              <span>{dictionary.hero.linkedinLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={PROFILE_IDENTITY.cvPaths.pt}
              download
              className="inline-flex items-center gap-1.5 rounded border border-outline-variant/70 px-3 py-1.5 text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
            >
              <FileDown className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>{dictionary.hero.downloadCvPt}</span>
            </a>

            <a
              href={PROFILE_IDENTITY.cvPaths.en}
              download
              className="inline-flex items-center gap-1.5 rounded border border-outline-variant/70 px-3 py-1.5 text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
            >
              <FileDown className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>{dictionary.hero.downloadCvEn}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
