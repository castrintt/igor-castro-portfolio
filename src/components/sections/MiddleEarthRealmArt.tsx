import type { CSSProperties } from 'react';
import type { MiddleEarthRealmId } from '@/types/portfolio';

interface MiddleEarthRealmArtProps {
  realmId: MiddleEarthRealmId;
  isDrawn: boolean;
  reducedMotion: boolean;
  className?: string;
}

interface StrokeSpec {
  readonly d: string;
  readonly delayMs: number;
  readonly stroke?: 'gold' | 'sepia';
  readonly strokeWidth?: number;
  readonly opacity?: number;
  readonly dashArray?: string;
}

function getDrawStyle(
  isDrawn: boolean,
  reducedMotion: boolean,
  delayMs: number,
  opacity: number = 0.85,
  dashArray?: string,
): CSSProperties {
  if (dashArray) {
    return {
      opacity: isDrawn || reducedMotion ? opacity : 0,
      strokeDasharray: dashArray,
      transition: reducedMotion
        ? undefined
        : `opacity 650ms var(--ease-durin) ${delayMs}ms`,
    };
  }

  return {
    strokeDasharray: 1,
    strokeDashoffset: isDrawn || reducedMotion ? 0 : 1,
    opacity: isDrawn || reducedMotion ? opacity : 0,
    transition: reducedMotion
      ? undefined
      : `stroke-dashoffset 750ms var(--ease-durin) ${delayMs}ms, opacity 300ms ease-out ${delayMs}ms`,
  };
}

const REALM_STROKES: Record<MiddleEarthRealmId, readonly StrokeSpec[]> = {
  gondor: [
    // Mountain backdrop & Mindolluin ridge
    { d: 'M 10 108 L 42 48 L 64 70 L 92 24 L 118 68 L 148 44 L 170 108', delayMs: 200, stroke: 'sepia', opacity: 0.45 },
    // Stepped citadel walls (7-tier silhouette)
    { d: 'M 24 108 H 156', delayMs: 280, stroke: 'gold', strokeWidth: 1.4 },
    { d: 'M 36 96 H 144 M 48 84 H 132 M 60 72 H 120', delayMs: 420, stroke: 'sepia', opacity: 0.75 },
    // Citadel keep & central White Tower
    { d: 'M 74 72 V 48 L 88 32 L 102 48 V 72', delayMs: 560, stroke: 'gold', strokeWidth: 1.4 },
    { d: 'M 88 32 V 14 M 82 20 H 94', delayMs: 700, stroke: 'gold', strokeWidth: 1.3 },
    // Stylized White Tree / Star emblem above tower
    { d: 'M 88 8 L 89.5 11.5 L 93 12 L 90 14.5 L 91 18 L 88 16 L 85 18 L 86 14.5 L 83 12 L 86.5 11.5 Z', delayMs: 850, stroke: 'gold', opacity: 0.9 },
    // Topographic contour lines
    { d: 'M 18 118 Q 90 112 162 118', delayMs: 960, stroke: 'sepia', opacity: 0.38, dashArray: '3 4' },
  ],
  erebor: [
    // Flanking mountain range
    { d: 'M 8 106 L 34 72 L 54 88 L 90 18 L 126 86 L 146 68 L 172 106', delayMs: 200, stroke: 'gold', strokeWidth: 1.5 },
    // Lonely Mountain interior ridge lines
    { d: 'M 90 18 L 78 62 L 64 106 M 90 18 L 104 60 L 118 106', delayMs: 380, stroke: 'sepia', opacity: 0.6 },
    // Runic gate at the base
    { d: 'M 72 106 V 82 L 90 70 L 108 82 V 106', delayMs: 540, stroke: 'gold', strokeWidth: 1.4 },
    { d: 'M 82 106 V 88 H 98 V 106 M 90 76 V 86', delayMs: 700, stroke: 'gold', opacity: 0.9 },
    // Dwarven geometric rune & anvil lines
    { d: 'M 86 80 L 90 74 L 94 80', delayMs: 840, stroke: 'gold' },
    // Contour lines
    { d: 'M 16 116 Q 60 110 90 114 Q 124 118 164 113', delayMs: 960, stroke: 'sepia', opacity: 0.4, dashArray: '3 4' },
  ],
  rohan: [
    // Rolling plains & Riddermark hills
    { d: 'M 10 98 Q 48 82 90 92 Q 132 102 170 84', delayMs: 200, stroke: 'sepia', opacity: 0.6 },
    { d: 'M 14 78 Q 54 62 90 50 Q 128 62 166 78', delayMs: 360, stroke: 'sepia', opacity: 0.75 },
    // Golden Hall (Meduseld) atop the hill
    { d: 'M 64 58 L 90 40 L 116 58 M 68 58 V 72 H 112 V 58', delayMs: 520, stroke: 'gold', strokeWidth: 1.5 },
    { d: 'M 84 72 V 60 H 96 V 72', delayMs: 680, stroke: 'gold' },
    // Banner standard beside Meduseld
    { d: 'M 124 72 V 42 M 124 43 L 140 48 L 124 53', delayMs: 820, stroke: 'gold', opacity: 0.9 },
    // Wind-swept plains contour lines
    { d: 'M 18 112 Q 90 105 162 114', delayMs: 960, stroke: 'sepia', opacity: 0.4, dashArray: '4 4' },
  ],
  rivendell: [
    // Deep V-shaped valley walls
    { d: 'M 10 24 L 66 78 L 84 96 M 170 24 L 114 78 L 96 96', delayMs: 200, stroke: 'sepia', opacity: 0.7 },
    { d: 'M 24 18 L 70 58 M 156 18 L 110 58', delayMs: 350, stroke: 'sepia', opacity: 0.45 },
    // Arched Elven bridge
    { d: 'M 54 78 Q 90 62 126 78 M 58 82 Q 90 68 122 82', delayMs: 520, stroke: 'gold', strokeWidth: 1.4 },
    // Winding Bruinen river & waterfalls
    { d: 'M 42 48 V 74 M 138 46 V 74', delayMs: 680, stroke: 'gold', opacity: 0.7 },
    { d: 'M 90 74 Q 78 92 94 104 Q 106 112 88 120', delayMs: 820, stroke: 'gold', strokeWidth: 1.3 },
    // Elven spire
    { d: 'M 90 40 V 64 M 84 52 Q 90 42 96 52', delayMs: 960, stroke: 'gold', opacity: 0.85 },
  ],
  shire: [
    // Rounded Bag End hill
    { d: 'M 16 86 Q 90 36 164 86', delayMs: 200, stroke: 'gold', strokeWidth: 1.4 },
    // Hobbit-hole circular door & windows
    { d: 'M 78 86 A 12 12 0 1 1 102 86', delayMs: 380, stroke: 'gold', strokeWidth: 1.5 },
    { d: 'M 62 82 A 4 4 0 1 0 62 81.9 M 118 82 A 4 4 0 1 0 118 81.9', delayMs: 540, stroke: 'gold', opacity: 0.85 },
    // Party Tree atop the hill
    { d: 'M 122 58 V 38 M 110 40 Q 122 22 134 40 Q 122 46 110 40', delayMs: 700, stroke: 'sepia', opacity: 0.85 },
    // Winding Hobbiton road
    { d: 'M 90 86 Q 108 98 84 108 Q 62 116 96 122', delayMs: 860, stroke: 'gold', opacity: 0.8 },
    // Meadow contour
    { d: 'M 18 104 Q 48 96 74 102 M 112 102 Q 140 96 162 104', delayMs: 980, stroke: 'sepia', opacity: 0.4, dashArray: '3 4' },
  ],
};

/**
 * Renders a hand-inked Middle-earth cartographic SVG illustration for a given realm,
 * progressively drawing its strokes when entering the viewport.
 */
export function MiddleEarthRealmArt({
  realmId,
  isDrawn,
  reducedMotion,
  className = '',
}: MiddleEarthRealmArtProps) {
  const strokes = REALM_STROKES[realmId];

  return (
    <svg
      aria-hidden="true"
      data-realm-art={realmId}
      data-drawn={isDrawn || reducedMotion ? 'true' : 'false'}
      viewBox="0 0 180 130"
      fill="none"
      className={`pointer-events-none select-none ${className}`.trim()}
    >
      <rect
        x="4"
        y="4"
        width="172"
        height="122"
        rx="4"
        pathLength={1}
        stroke="#B3AB94"
        strokeWidth="0.75"
        style={getDrawStyle(isDrawn, reducedMotion, 120, 0.25)}
      />

      {strokes.map((spec, index) => (
        <path
          key={`${realmId}-${index}`}
          d={spec.d}
          pathLength={spec.dashArray ? undefined : 1}
          stroke={spec.stroke === 'sepia' ? '#B3AB94' : '#D4AF37'}
          strokeWidth={spec.strokeWidth ?? 1.15}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={getDrawStyle(
            isDrawn,
            reducedMotion,
            spec.delayMs,
            spec.opacity ?? 0.85,
            spec.dashArray,
          )}
        />
      ))}
    </svg>
  );
}
