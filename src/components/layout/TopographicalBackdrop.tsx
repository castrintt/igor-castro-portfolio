'use client';

import { useEffect, useRef } from 'react';
import { useScrollProgress } from '@/hooks/useScrollProgress';

interface EmberParticle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftX: number;
  alpha: number;
}

const EMBER_COUNT = 24;

function createEmber(width: number, height: number): EmberParticle {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    radius: 0.9 + Math.random() * 1.6,
    speedY: 0.18 + Math.random() * 0.35,
    driftX: (Math.random() - 0.5) * 0.22,
    alpha: 0.18 + Math.random() * 0.35,
  };
}

/**
 * Fixed decorative cartographic backdrop with scroll-linked SVG contour
 * parallax and a lightweight `#ember-canvas` particle layer.
 * Suspends all motion and canvas animation when `reducedMotion` is true.
 */
export function TopographicalBackdrop() {
  const { progress, reducedMotion } = useScrollProgress();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      ctx = null;
    }

    if (!ctx) {
      return;
    }

    if (reducedMotion) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId: number | null = null;

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    const embers: EmberParticle[] = Array.from({ length: EMBER_COUNT }, () =>
      createEmber(width, height),
    );

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (const ember of embers) {
        ember.y -= ember.speedY;
        ember.x += ember.driftX;

        if (ember.y < -8) {
          ember.y = height + 8;
          ember.x = Math.random() * width;
        }
        if (ember.x < -8) {
          ember.x = width + 8;
        } else if (ember.x > width + 8) {
          ember.x = -8;
        }

        ctx.beginPath();
        ctx.arc(ember.x, ember.y, ember.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(233, 195, 73, ${ember.alpha})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);
    window.addEventListener('resize', resizeCanvas, { passive: true });

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      ctx.clearRect(0, 0, width, height);
    };
  }, [reducedMotion]);

  const layerOneOffset = reducedMotion ? 0 : Math.round(progress * -36);
  const layerTwoOffset = reducedMotion ? 0 : Math.round(progress * -64);

  return (
    <div
      aria-hidden="true"
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 18%, rgba(212, 175, 55, 0.06), transparent 55%)',
        }}
      />

      <svg
        id="topo-layer-1"
        className="absolute -top-12 left-0 h-[115%] w-full opacity-[0.09] will-change-transform"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        style={{
          transform: `translate3d(0, ${layerOneOffset}px, 0)`,
        }}
      >
        <path
          d="M-60 180 C240 120, 420 260, 720 200 C1020 140, 1210 240, 1500 170"
          stroke="#D4AF37"
          strokeWidth="1"
        />
        <path
          d="M-60 320 C260 250, 460 390, 760 330 C1060 270, 1240 370, 1500 300"
          stroke="#D4AF37"
          strokeWidth="0.9"
        />
        <path
          d="M-60 490 C220 430, 480 560, 780 500 C1080 440, 1260 540, 1500 470"
          stroke="#735C00"
          strokeWidth="0.9"
          strokeDasharray="6 8"
        />
        <path
          d="M-60 670 C280 610, 500 730, 820 670 C1100 615, 1260 700, 1500 640"
          stroke="#D4AF37"
          strokeWidth="0.8"
        />
      </svg>

      <svg
        id="topo-layer-2"
        className="absolute -top-20 left-0 h-[125%] w-full opacity-[0.07] will-change-transform"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        style={{
          transform: `translate3d(0, ${layerTwoOffset}px, 0)`,
        }}
      >
        <ellipse
          cx="1140"
          cy="240"
          rx="260"
          ry="130"
          stroke="#D4AF37"
          strokeWidth="0.9"
        />
        <ellipse
          cx="1140"
          cy="240"
          rx="185"
          ry="90"
          stroke="#735C00"
          strokeWidth="0.8"
          strokeDasharray="4 6"
        />
        <ellipse
          cx="280"
          cy="660"
          rx="310"
          ry="150"
          stroke="#D4AF37"
          strokeWidth="0.9"
        />
        <ellipse
          cx="280"
          cy="660"
          rx="210"
          ry="98"
          stroke="#735C00"
          strokeWidth="0.8"
          strokeDasharray="4 6"
        />
      </svg>

      <canvas
        id="ember-canvas"
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      />
    </div>
  );
}
