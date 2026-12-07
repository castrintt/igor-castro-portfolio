import type { ReactElement } from 'react';
import {
  SHIRE_LAYERS,
  SHIRE_SCROLL_PROGRESS_CSS_VAR,
  type ShireLayerConfig,
  type ShireLayerId,
} from '@/components/layout/shireParallax.types';

interface ShireSvgLayersProps {
  reducedMotion: boolean;
}

interface StarPoint {
  cx: number;
  cy: number;
  r: number;
  opacity: number;
}

interface HobbitHoleSpec {
  id: string;
  x: number;
  y: number;
  scale: number;
}

interface OakTreeSpec {
  id: string;
  x: number;
  y: number;
  scale: number;
}

const STARS: readonly StarPoint[] = [
  { cx: 140, cy: 110, r: 1.4, opacity: 0.55 },
  { cx: 290, cy: 170, r: 1.0, opacity: 0.4 },
  { cx: 430, cy: 85, r: 1.6, opacity: 0.65 },
  { cx: 610, cy: 145, r: 1.1, opacity: 0.45 },
  { cx: 780, cy: 70, r: 1.3, opacity: 0.5 },
  { cx: 940, cy: 190, r: 1.0, opacity: 0.35 },
  { cx: 1120, cy: 95, r: 1.5, opacity: 0.6 },
  { cx: 1290, cy: 160, r: 1.1, opacity: 0.4 },
  { cx: 1460, cy: 115, r: 1.4, opacity: 0.55 },
  { cx: 1640, cy: 210, r: 1.0, opacity: 0.45 },
  { cx: 1790, cy: 90, r: 1.3, opacity: 0.5 },
];

const HOBBIT_HOLES: readonly HobbitHoleSpec[] = [
  { id: 'bag-end-west', x: 420, y: 745, scale: 0.92 },
  { id: 'hobbiton-hearth', x: 1030, y: 710, scale: 1.12 },
  { id: 'bywater-nook', x: 1560, y: 760, scale: 0.85 },
];

const OAK_TREES: readonly OakTreeSpec[] = [
  { id: 'oak-west', x: 210, y: 720, scale: 0.95 },
  { id: 'oak-party', x: 820, y: 690, scale: 1.15 },
  { id: 'oak-east', x: 1380, y: 735, scale: 1.0 },
];

function SkyMoonlightLayer() {
  return (
    <svg
      viewBox="0 0 1920 1080"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      fill="none"
    >
      <defs>
        <linearGradient id="shire-sky-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0B0C10" />
          <stop offset="58%" stopColor="#12161E" />
          <stop offset="100%" stopColor="#0F1B16" />
        </linearGradient>
        <radialGradient id="shire-moon-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.28" />
          <stop offset="45%" stopColor="#D4AF37" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#0B0C10" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1920" height="1080" fill="url(#shire-sky-grad)" />

      {STARS.map((star) => (
        <circle
          key={`${star.cx}-${star.cy}`}
          cx={star.cx}
          cy={star.cy}
          r={star.r}
          fill="#D4AF37"
          fillOpacity={star.opacity}
        />
      ))}

      <circle cx="1510" cy="215" r="210" fill="url(#shire-moon-glow)" />
      <path
        d="M1516 154a58 58 0 1 0 54 78 46 46 0 1 1-54-78Z"
        fill="#D4AF37"
        fillOpacity="0.82"
      />
    </svg>
  );
}

function DistantMountainsLayer() {
  return (
    <svg
      viewBox="0 0 1920 1080"
      preserveAspectRatio="xMidYMax slice"
      className="h-full w-full"
      fill="none"
    >
      <path
        d="M0 710 L180 575 L355 645 L560 515 L765 620 L980 485 L1210 610 L1410 520 L1635 615 L1810 540 L1920 595 L1920 1080 L0 1080 Z"
        fill="#12161E"
        fillOpacity="0.88"
      />
      <path
        d="M0 710 L180 575 L355 645 L560 515 L765 620 L980 485 L1210 610 L1410 520 L1635 615 L1810 540 L1920 595"
        stroke="#735C00"
        strokeOpacity="0.35"
        strokeWidth="2"
      />
      <path
        d="M0 760 L250 660 L470 725 L690 615 L910 705 L1140 600 L1350 690 L1575 625 L1785 695 L1920 650 L1920 1080 L0 1080 Z"
        fill="#0B0C10"
        fillOpacity="0.72"
      />
    </svg>
  );
}

function RollingHillsLayer() {
  return (
    <svg
      viewBox="0 0 1920 1080"
      preserveAspectRatio="xMidYMax slice"
      className="h-full w-full"
      fill="none"
    >
      <path
        d="M0 740 C260 645, 520 650, 790 730 C1050 805, 1340 640, 1620 695 C1760 722, 1850 710, 1920 690 L1920 1080 L0 1080 Z"
        fill="#0F1B16"
      />
      <path
        d="M0 795 C310 735, 590 830, 920 770 C1230 712, 1520 790, 1920 735 L1920 1080 L0 1080 Z"
        fill="#16261E"
      />
      <g fill="#0B0C10" fillOpacity="0.78">
        <circle cx="315" cy="685" r="24" />
        <circle cx="342" cy="692" r="19" />
        <circle cx="670" cy="705" r="22" />
        <circle cx="1310" cy="682" r="26" />
        <circle cx="1340" cy="690" r="20" />
        <circle cx="1690" cy="688" r="23" />
      </g>
    </svg>
  );
}

function HobbitHole({ x, y, scale }: HobbitHoleSpec) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path
        d="M-135 55 C-110 -32, 110 -32, 135 55 Z"
        fill="#16261E"
        stroke="#0F1B16"
        strokeWidth="3"
      />
      <rect x="46" y="-28" width="16" height="34" rx="2" fill="#12161E" />
      <rect x="43" y="-32" width="22" height="6" rx="1" fill="#735C00" />
      <circle
        cx="0"
        cy="22"
        r="27"
        fill="#735C00"
        stroke="#D4AF37"
        strokeOpacity="0.7"
        strokeWidth="2.5"
      />
      <circle cx="9" cy="22" r="3" fill="#D4AF37" />
      <circle cx="-58" cy="22" r="18" fill="#D4AF37" fillOpacity="0.18" />
      <circle
        cx="-58"
        cy="22"
        r="11"
        fill="#D4AF37"
        stroke="#735C00"
        strokeWidth="2"
      />
      <circle cx="58" cy="22" r="18" fill="#D4AF37" fillOpacity="0.18" />
      <circle
        cx="58"
        cy="22"
        r="11"
        fill="#D4AF37"
        stroke="#735C00"
        strokeWidth="2"
      />
    </g>
  );
}

function OakTree({ x, y, scale }: OakTreeSpec) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path
        d="M-10 70 L-6 10 L-22 -14 L-12 -18 L0 0 L15 -22 L24 -16 L8 12 L12 70 Z"
        fill="#0B0C10"
      />
      <circle cx="0" cy="-28" r="44" fill="#0F1B16" />
      <circle cx="-34" cy="-12" r="30" fill="#16261E" />
      <circle cx="36" cy="-14" r="32" fill="#0F1B16" />
    </g>
  );
}

function HobbitVillageLayer() {
  return (
    <svg
      viewBox="0 0 1920 1080"
      preserveAspectRatio="xMidYMax slice"
      className="h-full w-full"
      fill="none"
    >
      <path
        d="M0 845 C290 770, 560 800, 880 820 C1210 840, 1520 775, 1920 825 L1920 1080 L0 1080 Z"
        fill="#0F1B16"
      />

      {OAK_TREES.map((tree) => (
        <OakTree key={tree.id} {...tree} />
      ))}

      {HOBBIT_HOLES.map((hole) => (
        <HobbitHole key={hole.id} {...hole} />
      ))}

      <g fill="#12161E" stroke="#735C00" strokeOpacity="0.35" strokeWidth="1.5">
        <rect x="610" y="810" width="38" height="16" rx="4" />
        <rect x="652" y="812" width="34" height="15" rx="4" />
        <rect x="690" y="811" width="40" height="16" rx="4" />
        <rect x="1205" y="805" width="42" height="16" rx="4" />
        <rect x="1252" y="807" width="36" height="15" rx="4" />
      </g>
    </svg>
  );
}

function ForegroundFoliageLayer() {
  return (
    <svg
      viewBox="0 0 1920 1080"
      preserveAspectRatio="xMidYMax slice"
      className="h-full w-full"
      fill="none"
    >
      <path
        d="M0 910 C380 865, 760 955, 1180 895 C1490 850, 1740 900, 1920 885 L1920 1080 L0 1080 Z"
        fill="#0B0C10"
      />
      <path
        d="M120 1080 C440 960, 820 960, 1190 925 C1460 900, 1690 930, 1920 950 L1920 1025 C1630 980, 1340 965, 1020 1005 C760 1038, 520 1065, 360 1080 Z"
        fill="#12161E"
      />
      <path
        d="M440 985 C740 950, 1020 945, 1340 915"
        stroke="#735C00"
        strokeOpacity="0.32"
        strokeWidth="2"
      />

      <g fill="#12161E">
        <ellipse cx="265" cy="975" rx="34" ry="16" />
        <ellipse cx="305" cy="985" rx="22" ry="12" />
        <ellipse cx="1485" cy="952" rx="38" ry="17" />
        <ellipse cx="1532" cy="962" rx="24" ry="12" />
      </g>
      <g fill="#16261E" fillOpacity="0.85">
        <ellipse cx="262" cy="966" rx="20" ry="6" />
        <ellipse cx="1482" cy="942" rx="24" ry="7" />
      </g>

      <path
        d="M0 1080 L0 945 Q28 910 52 965 Q76 895 102 975 Q138 920 164 995 Q195 935 225 1010 L420 1045 Q455 965 480 1038 Q510 955 540 1045 L1640 1030 Q1675 940 1705 1025 Q1745 920 1785 1015 Q1825 900 1865 995 Q1895 925 1920 970 L1920 1080 Z"
        fill="#0B0C10"
      />
    </svg>
  );
}

const LAYER_RENDERERS: Record<ShireLayerId, () => ReactElement> = {
  'sky-moonlight': SkyMoonlightLayer,
  'distant-mountains': DistantMountainsLayer,
  'rolling-hills': RollingHillsLayer,
  'hobbit-village': HobbitVillageLayer,
  'foreground-foliage': ForegroundFoliageLayer,
};

function getLayerTransform(
  layer: ShireLayerConfig,
  reducedMotion: boolean,
): string {
  if (reducedMotion) {
    return 'translate3d(0, 0px, 0)';
  }

  return `translate3d(calc(var(${SHIRE_SCROLL_PROGRESS_CSS_VAR}, 0) * -${layer.maxShiftPercent}%), 0, 0)`;
}

/**
 * Renders the 5 nocturnal Shire vector parallax layers and a contrast-preserving
 * radial/linear scrim so foreground parchment text remains WCAG AA legible.
 */
export function ShireSvgLayers({ reducedMotion }: ShireSvgLayersProps) {
  return (
    <div
      aria-hidden="true"
      data-shire-mode="svg"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {SHIRE_LAYERS.map((layer) => {
        const LayerArtwork = LAYER_RENDERERS[layer.id];

        return (
          <div
            key={layer.id}
            data-shire-layer={layer.id}
            className="absolute inset-y-0 left-0"
            style={{
              width: `${layer.widthPercent}%`,
              zIndex: layer.zIndex,
              transform: getLayerTransform(layer, reducedMotion),
              willChange: reducedMotion ? undefined : 'transform',
            }}
          >
            <LayerArtwork />
          </div>
        );
      })}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          zIndex: 10,
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(11, 12, 16, 0.28) 0%, rgba(11, 12, 16, 0.68) 100%), linear-gradient(180deg, rgba(11, 12, 16, 0.56) 0%, rgba(11, 12, 16, 0.36) 45%, rgba(11, 12, 16, 0.78) 100%)',
        }}
      />
    </div>
  );
}
