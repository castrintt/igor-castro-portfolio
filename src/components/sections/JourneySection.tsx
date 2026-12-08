'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ParchmentMapCard } from '@/components/sections/ParchmentMapCard';
import { useLocale } from '@/context/LocaleContext';
import { JOURNEY_MILESTONES } from '@/data/portfolio';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { withBasePath } from '@/lib/assetPath';

const DESKTOP_MAX_ZOOM_SCALE = 2.8;
const MOBILE_MAX_ZOOM_SCALE = 1.6;
const DESKTOP_BREAKPOINT_PX = 768;

function getMaxZoomScale(): number {
  if (typeof window === 'undefined') {
    return DESKTOP_MAX_ZOOM_SCALE;
  }
  return window.innerWidth >= DESKTOP_BREAKPOINT_PX
    ? DESKTOP_MAX_ZOOM_SCALE
    : MOBILE_MAX_ZOOM_SCALE;
}

interface ActiveSlotState {
  index: number;
  isOpen: boolean;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function buildRoutePath(): string {
  return JOURNEY_MILESTONES.map((milestone, index) => {
    const x = (milestone.realm.mapPosition.xPercent / 100) * 800;
    const y = (milestone.realm.mapPosition.yPercent / 100) * 450;
    return `${index === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' ');
}

const ROUTE_SVG_PATH = buildRoutePath();

export function JourneySection() {
  const { locale, dictionary } = useLocale();
  const reducedMotion = useReducedMotion();
  const stageContainerRef = useRef<HTMLDivElement | null>(null);
  const stageLayerRef = useRef<HTMLDivElement | null>(null);
  const cameraRef = useRef<HTMLDivElement | null>(null);
  const routeLineRef = useRef<SVGPathElement | null>(null);
  const geometryRef = useRef({
    containerTop: 0,
    scrollableDistance: 1,
    viewportHeight: 800,
    maxZoomScale: DESKTOP_MAX_ZOOM_SCALE,
    isMobile: false,
  });
  const [activeSlot, setActiveSlot] = useState<ActiveSlotState>({
    index: 0,
    isOpen: false,
  });

  useEffect(() => {
    const containerEl = stageContainerRef.current;
    const stageLayerEl = stageLayerRef.current;
    const cameraEl = cameraRef.current;
    const routeEl = routeLineRef.current;

    if (!containerEl || !cameraEl) {
      return;
    }

    if (reducedMotion) {
      if (stageLayerEl) {
        stageLayerEl.style.setProperty('--map-stage-opacity', '1');
        stageLayerEl.style.setProperty('--map-stage-scale', '1');
      }
      cameraEl.style.setProperty('--map-scale', '1');
      cameraEl.style.setProperty('--map-tx', '0%');
      cameraEl.style.setProperty('--map-ty', '0%');
      if (routeEl) {
        routeEl.style.setProperty('--journey-draw-progress', '1');
      }
      return;
    }

    let rafId = 0;
    let lastMeasuredWidth = window.innerWidth;
    let lastMeasuredContainerHeight = containerEl.getBoundingClientRect().height;

    const measureGeometry = (measuredRect?: DOMRect) => {
      const rect = measuredRect ?? containerEl.getBoundingClientRect();
      const viewportHeight =
        window.innerHeight || document.documentElement.clientHeight || 800;
      const isMobile = window.innerWidth < DESKTOP_BREAKPOINT_PX;
      geometryRef.current = {
        containerTop: window.scrollY + rect.top,
        viewportHeight,
        scrollableDistance: Math.max(rect.height - viewportHeight, 1),
        maxZoomScale: getMaxZoomScale(),
        isMobile,
      };

      if (isMobile) {
        if (stageLayerEl) {
          stageLayerEl.style.setProperty('--map-stage-opacity', '1');
          stageLayerEl.style.setProperty('--map-stage-scale', '1');
          stageLayerEl.style.setProperty('--map-frame-scale', '1');
        }
        if (routeEl) {
          routeEl.style.setProperty('--journey-draw-progress', '1');
        }
      }
    };

    const updateCamera = () => {
      rafId = 0;
      const {
        containerTop,
        scrollableDistance,
        viewportHeight,
        maxZoomScale,
        isMobile,
      } = geometryRef.current;
      const rectTop = containerTop - window.scrollY;
      const progress = Math.min(1, Math.max(0, -rectTop / scrollableDistance));

      if (stageLayerEl && !isMobile) {
        const enterRaw = Math.min(
          1,
          Math.max(
            0,
            (viewportHeight * 0.75 - rectTop) / (viewportHeight * 0.9),
          ),
        );
        const enterOpacity = smoothstep(0, 1, enterRaw);
        const exitOpacity =
          progress >= 0.94 ? 1 - smoothstep(0.94, 1, progress) : 1;
        const stageOpacity = enterOpacity * exitOpacity;
        const stageScale = 0.97 + 0.03 * stageOpacity;

        stageLayerEl.style.setProperty(
          '--map-stage-opacity',
          stageOpacity.toFixed(4),
        );
        stageLayerEl.style.setProperty(
          '--map-stage-scale',
          stageScale.toFixed(4),
        );
      }

      const totalSlots = JOURNEY_MILESTONES.length;
      const scaled = progress * totalSlots;
      const index = Math.min(totalSlots - 1, Math.floor(scaled));
      const local = Math.min(1, Math.max(0, scaled - index));

      let zoomFactor = 1;
      if (local < 0.32) {
        zoomFactor = smoothstep(0, 0.32, local);
      } else if (local > 0.7) {
        zoomFactor = 1 - smoothstep(0.7, 1, local);
      }

      if (stageLayerEl && !isMobile) {
        const frameScale = 0.92 + 0.08 * zoomFactor;
        stageLayerEl.style.setProperty(
          '--map-frame-scale',
          frameScale.toFixed(4),
        );
      }

      const scale = 1 + zoomFactor * (maxZoomScale - 1);
      const { xPercent, yPercent } = JOURNEY_MILESTONES[index].realm.mapPosition;
      const tx = -50 + zoomFactor * scale * (50 - xPercent);
      const ty = -50 + zoomFactor * scale * (50 - yPercent);

      cameraEl.style.setProperty('--map-scale', scale.toFixed(4));
      cameraEl.style.setProperty('--map-tx', `${tx.toFixed(3)}%`);
      cameraEl.style.setProperty('--map-ty', `${ty.toFixed(3)}%`);

      if (routeEl && !isMobile) {
        routeEl.style.setProperty('--journey-draw-progress', progress.toFixed(4));
      }

      const isOpen = local >= 0.24 && local <= 0.78;
      setActiveSlot((prev) =>
        prev.index === index && prev.isOpen === isOpen
          ? prev
          : { index, isOpen },
      );
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) {
        return;
      }
      rafId = window.requestAnimationFrame(updateCamera);
    };

    const handleResize = () => {
      const currentWidth = window.innerWidth;
      const rect = containerEl.getBoundingClientRect();
      const currentContainerHeight = rect.height;
      const widthChanged = currentWidth !== lastMeasuredWidth;
      const heightChangedSignificantly =
        Math.abs(currentContainerHeight - lastMeasuredContainerHeight) > 150;

      if (!widthChanged && !heightChangedSignificantly) {
        return;
      }

      lastMeasuredWidth = currentWidth;
      lastMeasuredContainerHeight = currentContainerHeight;
      measureGeometry(rect);
      scheduleUpdate();
    };

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(containerEl);
    }

    measureGeometry();
    updateCamera();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', handleResize);
      resizeObserver?.disconnect();
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [reducedMotion]);

  const scrollToMilestone = useCallback(
    (index: number) => {
      if (reducedMotion) {
        const targetId = `journey-card-${JOURNEY_MILESTONES[index].id}`;
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'auto' });
        return;
      }

      const containerEl = stageContainerRef.current;
      if (!containerEl) {
        return;
      }

      const { containerTop, scrollableDistance } = geometryRef.current;
      const targetProgress = (index + 0.5) / JOURNEY_MILESTONES.length;

      window.scrollTo({
        top: containerTop + targetProgress * scrollableDistance,
        behavior: 'smooth',
      });
    },
    [reducedMotion],
  );

  const activeMilestone = JOURNEY_MILESTONES[activeSlot.index];

  const staticMapLayers = useMemo(
    () => (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element -- Static export requires native <img> for full-bleed WebP cartography */}
        <img
          src={withBasePath('/images/middle-earth-map.webp')}
          alt=""
          aria-hidden="true"
          width={2560}
          height={1440}
          loading="eager"
          decoding="sync"
          draggable={false}
          className="h-full w-full object-fill opacity-90 select-none"
        />

        <svg
          aria-hidden="true"
          viewBox="0 0 800 450"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <path
            d={ROUTE_SVG_PATH}
            fill="none"
            stroke="#5C3D18"
            strokeOpacity="0.45"
            strokeWidth="2.2"
            strokeDasharray="7 5"
          />
          <path
            ref={routeLineRef}
            data-journey-line="true"
            d={ROUTE_SVG_PATH}
            pathLength={1}
            fill="none"
            stroke="#9A6B16"
            strokeWidth="2.6"
            strokeLinecap="round"
            style={{
              strokeDasharray: 1,
              strokeDashoffset: reducedMotion
                ? 0
                : 'calc(1 - var(--journey-draw-progress, 0))',
            }}
          />
        </svg>
      </>
    ),
    [reducedMotion],
  );

  const mapPins = useMemo(
    () =>
      JOURNEY_MILESTONES.map((milestone, index) => {
        const isCurrentFocus = !reducedMotion && activeSlot.index === index;
        return (
          <button
            key={milestone.id}
            type="button"
            data-journey-pin={milestone.realm.id}
            aria-label={`${index + 1}. ${milestone.realm.name[locale]} — ${milestone.company}`}
            aria-pressed={isCurrentFocus}
            onClick={() => scrollToMilestone(index)}
            className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 transition-transform duration-300 focus-visible:outline-2 focus-visible:outline-[#7F1D1D] ${
              isCurrentFocus
                ? 'z-20 scale-125 bg-[#7F1D1D] text-[#FAF3E3] shadow-[0_0_16px_rgba(127,29,29,0.7)]'
                : 'z-10 scale-100 bg-[#EFE2C6] text-[#4A2E10] ring-2 ring-[#6B4E26] hover:scale-110'
            }`}
            style={{
              left: `${milestone.realm.mapPosition.xPercent}%`,
              top: `${milestone.realm.mapPosition.yPercent}%`,
            }}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 sm:h-4 sm:w-4"
              fill="currentColor"
            >
              <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6Z" />
            </svg>
          </button>
        );
      }),
    [locale, reducedMotion, activeSlot.index, scrollToMilestone],
  );

  const realmLegend = (
    <div
      role="group"
      aria-label={dictionary.journey.title}
      className="flex flex-wrap items-center justify-center gap-2"
    >
      {JOURNEY_MILESTONES.map((milestone, index) => {
        const isActive = !reducedMotion && activeSlot.index === index;
        return (
          <button
            key={milestone.id}
            type="button"
            data-journey-legend={milestone.realm.id}
            aria-pressed={isActive}
            onClick={() => scrollToMilestone(index)}
            className={`cursor-pointer rounded border px-2.5 py-1 font-mono text-[11px] transition-colors md:backdrop-blur-sm ${
              isActive
                ? 'border-[#D4AF37] bg-[#23190E] font-semibold text-[#E9C349] md:bg-[#23190E]/90'
                : 'border-[#6B4E26]/70 bg-[#EFE2C6] text-[#23190E] hover:border-[#7F1D1D] hover:bg-[#EFE2C6] md:bg-[#EFE2C6]/90'
            }`}
          >
            {index + 1}. {milestone.realm.name[locale].split('·')[0].trim()}
          </button>
        );
      })}
    </div>
  );

  return (
    <section id="journey" className="w-full py-16 lg:py-20">
      <header className="mx-auto mb-10 max-w-6xl px-6 sm:px-8">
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

      {reducedMotion ? (
        <div
          ref={stageContainerRef}
          data-journey-mode="static"
          className="mx-auto max-w-6xl space-y-8 px-6 sm:px-8"
        >
          <div className="space-y-4">
            <div
              data-middle-earth-map="true"
              className="relative aspect-[16/9] w-full overflow-hidden rounded-md border-2 border-[#6B4E26] bg-[#E5D3AE] shadow-2xl"
              style={{
                boxShadow:
                  'inset 0 0 48px rgba(78, 52, 24, 0.42), 0 24px 60px rgba(0, 0, 0, 0.55)',
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-1.5 z-20 rounded border border-[#8C6D3F]/55"
              />
              <div
                ref={cameraRef}
                data-map-camera="true"
                className="relative h-full w-full origin-center"
              >
                {staticMapLayers}
                {mapPins}
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10"
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 50%, transparent 58%, rgba(78, 52, 24, 0.34) 100%)',
                }}
              />
            </div>
            {realmLegend}
          </div>

          <div className="space-y-6">
            {JOURNEY_MILESTONES.map((milestone) => (
              <ParchmentMapCard
                key={milestone.id}
                id={`journey-card-${milestone.id}`}
                milestone={milestone}
                locale={locale}
                currentBadge={dictionary.journey.currentBadge}
                stackLabel={dictionary.journey.stackLabel}
                reducedMotion
                isOpen
              />
            ))}
          </div>
        </div>
      ) : (
        <div
          ref={stageContainerRef}
          data-journey-mode="scrollytelling"
          className="relative h-[850vh] w-full"
        >
          <div className="sticky top-0 flex h-[100lvh] w-full items-center justify-center overflow-hidden">
            <div
              ref={stageLayerRef}
              data-map-stage-layer="true"
              className="relative flex h-full w-full items-center justify-center"
              style={{
                opacity: 'var(--map-stage-opacity, 0)',
                transform: 'scale(var(--map-stage-scale, 0.97))',
              }}
            >
              <div
                data-middle-earth-map="true"
                data-map-frame="true"
                className="relative h-full w-full overflow-hidden rounded-lg border-2 border-[#6B4E26] bg-[#E5D3AE] md:shadow-[inset_0_0_48px_rgba(78,52,24,0.42),0_24px_60px_rgba(0,0,0,0.55)]"
                style={{
                  contain: 'layout style paint',
                  transform: 'scale(var(--map-frame-scale, 0.92))',
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-1.5 z-20 rounded border border-[#8C6D3F]/55"
                />

                <div
                  ref={cameraRef}
                  data-map-camera="true"
                  className="absolute top-1/2 left-1/2 aspect-[16/9] origin-center will-change-transform backface-hidden"
                  style={{
                    width: 'max(100vw, calc(100lvh * 16 / 9))',
                    transform:
                      'translate3d(var(--map-tx, -50%), var(--map-ty, -50%), 0) scale(var(--map-scale, 1))',
                  }}
                >
                  {staticMapLayers}
                  {mapPins}
                </div>

                {/* Aged parchment edge vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10"
                  style={{
                    background:
                      'radial-gradient(ellipse at 50% 50%, transparent 58%, rgba(78, 52, 24, 0.34) 100%)',
                  }}
                />

                <div className="pointer-events-none absolute inset-x-4 top-20 bottom-16 z-30 flex items-end justify-center sm:inset-x-8">
                  <div className="w-full max-w-2xl">
                    <ParchmentMapCard
                      milestone={activeMilestone}
                      locale={locale}
                      currentBadge={dictionary.journey.currentBadge}
                      stackLabel={dictionary.journey.stackLabel}
                      reducedMotion={false}
                      isOpen={activeSlot.isOpen}
                    />
                  </div>
                </div>
              </div>

              <div className="absolute inset-x-4 bottom-4 z-30 flex justify-center sm:inset-x-8">
                {realmLegend}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
