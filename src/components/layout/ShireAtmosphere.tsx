'use client';

import { useEffect, useState, type CSSProperties } from 'react';

interface ShireAtmosphereProps {
  reducedMotion: boolean;
}

interface DuskMoteConfig {
  readonly id: string;
  readonly left: string;
  readonly top: string;
  readonly sizePx: number;
  readonly duration: string;
  readonly delay: string;
  readonly color: string;
}

interface ChimneyPlumeConfig {
  readonly id: string;
  readonly left: string;
  readonly top: string;
  readonly widthPx: number;
  readonly heightPx: number;
  readonly duration: string;
  readonly delay: string;
}

interface WindowGlowConfig {
  readonly id: string;
  readonly left: string;
  readonly top: string;
  readonly sizePx: number;
  readonly duration: string;
  readonly delay: string;
}

const DUSK_MOTES: readonly DuskMoteConfig[] = [
  { id: 'mote-1', left: '14%', top: '52%', sizePx: 3, duration: '8.5s', delay: '-1.2s', color: '#E9C349' },
  { id: 'mote-2', left: '22%', top: '66%', sizePx: 2, duration: '10.2s', delay: '-4.1s', color: '#D4AF37' },
  { id: 'mote-3', left: '31%', top: '58%', sizePx: 4, duration: '9.4s', delay: '-2.6s', color: '#E9C349' },
  { id: 'mote-4', left: '39%', top: '72%', sizePx: 2, duration: '11.0s', delay: '-6.3s', color: '#D4AF37' },
  { id: 'mote-5', left: '46%', top: '49%', sizePx: 3, duration: '8.8s', delay: '-0.8s', color: '#E9C349' },
  { id: 'mote-6', left: '54%', top: '64%', sizePx: 3, duration: '10.6s', delay: '-5.4s', color: '#D4AF37' },
  { id: 'mote-7', left: '61%', top: '55%', sizePx: 4, duration: '9.1s', delay: '-3.0s', color: '#E9C349' },
  { id: 'mote-8', left: '68%', top: '70%', sizePx: 2, duration: '11.4s', delay: '-7.2s', color: '#D4AF37' },
  { id: 'mote-9', left: '75%', top: '59%', sizePx: 3, duration: '8.9s', delay: '-1.9s', color: '#E9C349' },
  { id: 'mote-10', left: '83%', top: '67%', sizePx: 2, duration: '10.0s', delay: '-4.7s', color: '#D4AF37' },
  { id: 'mote-11', left: '19%', top: '44%', sizePx: 2, duration: '12.0s', delay: '-3.5s', color: '#E9C349' },
  { id: 'mote-12', left: '71%', top: '46%', sizePx: 3, duration: '9.7s', delay: '-6.1s', color: '#D4AF37' },
];

const CHIMNEY_PLUMES: readonly ChimneyPlumeConfig[] = [
  { id: 'smoke-west', left: '28%', top: '38%', widthPx: 26, heightPx: 48, duration: '11s', delay: '-2s' },
  { id: 'smoke-central', left: '52%', top: '44%', widthPx: 22, heightPx: 44, duration: '12.5s', delay: '-6.5s' },
  { id: 'smoke-east', left: '28.5%', top: '37%', widthPx: 18, heightPx: 38, duration: '10s', delay: '-7.5s' },
];

const WINDOW_GLOWS: readonly WindowGlowConfig[] = [
  { id: 'glow-1', left: '26%', top: '66%', sizePx: 68, duration: '6.5s', delay: '-1.5s' },
  { id: 'glow-2', left: '47%', top: '68%', sizePx: 60, duration: '7.8s', delay: '-4.0s' },
  { id: 'glow-3', left: '29%', top: '52%', sizePx: 44, duration: '7.2s', delay: '-2.8s' },
];

type MotionVarsStyle = CSSProperties & {
  '--shire-dur': string;
  '--shire-delay': string;
};

/**
 * Renders lightweight GPU-composited late-afternoon atmospheric micro-animations:
 * drifting golden motes, subtle chimney smoke plumes, and warm hobbit-hole window glows.
 */
export function ShireAtmosphere({ reducedMotion }: ShireAtmosphereProps) {
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    let cachedInnerHeight = window.innerHeight || 800;

    const updatePausedState = () => {
      const shouldPause = document.hidden || window.scrollY > cachedInnerHeight;
      setIsPaused((prev) => (prev === shouldPause ? prev : shouldPause));
    };

    const handleResize = () => {
      cachedInnerHeight = window.innerHeight || 800;
      updatePausedState();
    };

    updatePausedState();

    window.addEventListener('scroll', updatePausedState, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    document.addEventListener('visibilitychange', updatePausedState);

    return () => {
      window.removeEventListener('scroll', updatePausedState);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', updatePausedState);
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      data-shire-atmosphere="true"
      data-paused={isPaused ? 'true' : 'false'}
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ zIndex: 6 }}
    >
      {WINDOW_GLOWS.map((glow, index) => {
        const style: MotionVarsStyle = {
          left: glow.left,
          top: glow.top,
          width: `${glow.sizePx}px`,
          height: `${glow.sizePx}px`,
          background:
            'radial-gradient(circle, rgba(233, 195, 73, 0.28) 0%, rgba(212, 175, 55, 0.1) 45%, transparent 72%)',
          '--shire-dur': glow.duration,
          '--shire-delay': glow.delay,
        };

        return (
          <span
            key={glow.id}
            className={`shire-window-glow absolute rounded-full ${
              index > 0 ? 'hidden md:block' : ''
            }`}
            style={style}
          />
        );
      })}

      {CHIMNEY_PLUMES.map((plume, index) => {
        const style: MotionVarsStyle = {
          left: plume.left,
          top: plume.top,
          width: `${plume.widthPx}px`,
          height: `${plume.heightPx}px`,
          background:
            'radial-gradient(ellipse at 50% 60%, rgba(234, 224, 200, 0.22) 0%, rgba(234, 224, 200, 0.08) 52%, transparent 78%)',
          '--shire-dur': plume.duration,
          '--shire-delay': plume.delay,
        };

        return (
          <span
            key={plume.id}
            className={`shire-smoke absolute -translate-x-1/2 rounded-full ${
              index > 0 ? 'hidden md:block' : ''
            }`}
            style={style}
          />
        );
      })}

      {DUSK_MOTES.map((mote, index) => {
        const style: MotionVarsStyle = {
          left: mote.left,
          top: mote.top,
          width: `${mote.sizePx}px`,
          height: `${mote.sizePx}px`,
          background: `radial-gradient(circle, ${mote.color} 0%, transparent 72%)`,
          '--shire-dur': mote.duration,
          '--shire-delay': mote.delay,
        };

        return (
          <span
            key={mote.id}
            className={`shire-mote absolute rounded-full ${
              index >= 4 ? 'hidden md:block' : ''
            }`}
            style={style}
          />
        );
      })}
    </div>
  );
}
