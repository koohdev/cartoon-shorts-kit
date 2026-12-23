import React from "react";
import { type CampMoodPalette } from "../../logic/studioState";
import { pivot } from "../types";
import { CampPropGradients } from "./props";

export interface CampDefsProps {
  idPrefix: string;
  mood: CampMoodPalette;
  fireIntensity: number;
}

/** Pure vector campfire fallback used when Fire Style = "Vector" or for standalone SVG export */
export const CampVectorFlame: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  lean?: number;
  animate?: boolean;
  delay?: number;
  alt?: boolean;
  idPrefix: string;
}> = ({
  x,
  y,
  w = 60,
  h = 56,
  lean = 8,
  animate = true,
  delay = 0,
  alt = false,
  idPrefix,
}) => {
  const hw = w / 2;
  const outerD = `M${-hw * 0.88},${-h * 0.03} Q${-hw * 0.3},${h * 0.14} ${hw * 0.25},${h * 0.08} Q${hw * 0.78},${h * 0.03} ${hw * 0.84},${-h * 0.22} C${hw * 0.94},${-h * 0.48} ${hw * 0.66},${-h * 0.72} ${hw * 0.38 + lean * 0.65},${-h * 0.82} C${hw * 0.52},${-h * 0.98} ${lean * 0.88 + hw * 0.22},${-h * 1.24} ${lean * 0.75},${-h * 1.18} C${hw * 0.18},${-h * 0.85} ${0},${-h * 0.74} ${lean * 0.2},${-h * 1.05} C${-hw * 0.18},${-h * 0.72} ${-hw * 0.42},${-h * 0.62} ${-hw * 0.52 + lean * 0.15},${-h * 0.78} C${-hw * 0.82},${-h * 0.54} ${-hw * 1.02},${-h * 0.24} ${-hw * 0.88},${-h * 0.03} Z`;
  const midD = `M${-hw * 0.66},${-h * 0.02} Q${-hw * 0.18},${h * 0.09} ${hw * 0.2},${h * 0.06} Q${hw * 0.56},${h * 0.02} ${hw * 0.62},${-h * 0.2} C${hw * 0.66},${-h * 0.42} ${hw * 0.42},${-h * 0.58} ${lean * 0.48 + hw * 0.2},${-h * 0.74} C${hw * 0.22},${-h * 0.52} ${0},${-h * 0.6} ${lean * 0.18},${-h * 0.86} C${-hw * 0.16},${-h * 0.52} ${-hw * 0.36},${-h * 0.46} ${-hw * 0.4 + lean * 0.1},${-h * 0.6} C${-hw * 0.62},${-h * 0.38} ${-hw * 0.78},${-h * 0.18} ${-hw * 0.66},${-h * 0.02} Z`;
  const coreD = `M${-hw * 0.42},${-h * 0.01} Q${0},${h * 0.07} ${hw * 0.38},${-h * 0.02} C${hw * 0.44},${-h * 0.18} ${hw * 0.26},${-h * 0.34} ${lean * 0.22 + hw * 0.08},${-h * 0.52} C${hw * 0.04},${-h * 0.3} ${-hw * 0.14},${-h * 0.38} ${lean * 0.06 - hw * 0.06},${-h * 0.46} C${-hw * 0.28},${-h * 0.3} ${-hw * 0.5},${-h * 0.16} ${-hw * 0.42},${-h * 0.01} Z`;

  return (
    <g transform={`translate(${x}, ${y})`}>
      <g
        className={animate ? (alt ? "anim-flame-alt" : "anim-flame") : undefined}
        style={{ ...pivot(0, 0), animationDelay: `${delay}s` }}
      >
        <ellipse
          cx={lean * 0.15}
          cy={-h * 0.36}
          rx={w * 0.96}
          ry={h * 0.96}
          fill={`url(#${idPrefix}-flame-halo)`}
          opacity="0.72"
        />
        <path
          d={outerD}
          fill={`url(#${idPrefix}-flame-outer)`}
          filter={`url(#${idPrefix}-flame-glow)`}
          opacity="0.6"
        />
        <path d={outerD} fill={`url(#${idPrefix}-flame-outer)`} />
        <path d={midD} fill={`url(#${idPrefix}-flame-mid)`} />
        <path d={coreD} fill={`url(#${idPrefix}-flame-core)`} />
      </g>
    </g>
  );
};

export const WinterCampDefs: React.FC<CampDefsProps> = ({
  idPrefix,
  mood,
  fireIntensity,
}) => {
  const glowScale = Math.min(1.25, 0.65 + fireIntensity * 0.38);

  return (
    <defs>
      {/* Dynamic Mood Sky Gradient */}
      <linearGradient id={`${idPrefix}-sky`} x1="0" y1="0" x2="0.18" y2="1">
        <stop offset="0%" stopColor={mood.skyTop} />
        <stop offset="52%" stopColor={mood.skyMid} />
        <stop offset="100%" stopColor={mood.skyHorizon} />
      </linearGradient>

      {/* Moon Halo */}
      <radialGradient id={`${idPrefix}-moon-halo`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
        <stop offset="28%" stopColor={mood.moonGlow} stopOpacity="0.52" />
        <stop offset="68%" stopColor={mood.moonGlow} stopOpacity="0.14" />
        <stop offset="100%" stopColor={mood.moonGlow} stopOpacity="0" />
      </radialGradient>

      {/* Aurora Borealis Ribbons */}
      <linearGradient id={`${idPrefix}-aurora-a`} x1="0" y1="0" x2="1" y2="0.4">
        <stop offset="0%" stopColor="#2BF2A8" stopOpacity="0" />
        <stop offset="28%" stopColor="#2EE8B5" stopOpacity="0.58" />
        <stop offset="60%" stopColor="#3DA6FF" stopOpacity="0.42" />
        <stop offset="85%" stopColor="#7C5CFF" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#7C5CFF" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-aurora-b`} x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" stopColor="#24D4A0" stopOpacity="0" />
        <stop offset="40%" stopColor="#48F5BE" stopOpacity="0.44" />
        <stop offset="75%" stopColor="#3BC3F0" stopOpacity="0.32" />
        <stop offset="100%" stopColor="#3BC3F0" stopOpacity="0" />
      </linearGradient>

      {/* Moonlit Snowfield Ground Gradient */}
      <linearGradient id={`${idPrefix}-snowfield`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={mood.snowTop} />
        <stop offset="42%" stopColor={mood.snowMid} />
        <stop offset="100%" stopColor={mood.snowShadow} />
      </linearGradient>

      {/* Warm Campfire Spill radiating across Snow & Clearing */}
      <radialGradient id={`${idPrefix}-fire-spill`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFC04D" stopOpacity={Math.min(0.92, 0.76 * glowScale)} />
        <stop offset="32%" stopColor="#F07C28" stopOpacity={Math.min(0.68, 0.52 * glowScale)} />
        <stop offset="68%" stopColor="#B84B22" stopOpacity={Math.min(0.28, 0.2 * glowScale)} />
        <stop offset="100%" stopColor="#6E2D1E" stopOpacity="0" />
      </radialGradient>

      {/* Warm Atmospheric Fire Glow Wash rising into Camp */}
      <radialGradient id={`${idPrefix}-fire-air`} cx="50%" cy="68%" r="50%">
        <stop offset="0%" stopColor="#FF9E34" stopOpacity={Math.min(0.55, 0.42 * glowScale)} />
        <stop offset="48%" stopColor="#E66424" stopOpacity={Math.min(0.22, 0.16 * glowScale)} />
        <stop offset="100%" stopColor="#E66424" stopOpacity="0" />
      </radialGradient>

      {/* Melted Hearth Earth Clearing */}
      <radialGradient id={`${idPrefix}-clearing`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#5C2D1A" />
        <stop offset="52%" stopColor="#3B2420" />
        <stop offset="86%" stopColor="#261C26" />
        <stop offset="100%" stopColor="#261C26" stopOpacity="0" />
      </radialGradient>

      {/* Lantern Glow Halo */}
      <radialGradient id={`${idPrefix}-lantern-glow`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFF0A6" stopOpacity="0.88" />
        <stop offset="38%" stopColor="#FFAE38" stopOpacity="0.44" />
        <stop offset="76%" stopColor="#E06D22" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#E06D22" stopOpacity="0" />
      </radialGradient>

      {/* Patched Canvas Tent Shading (cool moonlit left -> warm firelit right) */}
      <linearGradient id={`${idPrefix}-tent-left`} x1="0" y1="0.2" x2="1" y2="0.4">
        <stop offset="0%" stopColor="#464E6B" />
        <stop offset="45%" stopColor="#7C7778" />
        <stop offset="82%" stopColor="#B8946E" />
        <stop offset="100%" stopColor="#E6A962" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-tent-center`} x1="0" y1="0.1" x2="0.9" y2="0.85">
        <stop offset="0%" stopColor="#5E6075" />
        <stop offset="48%" stopColor="#9E8A72" />
        <stop offset="100%" stopColor="#DF9F59" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-tent-right`} x1="0" y1="0.4" x2="1" y2="0.2">
        <stop offset="0%" stopColor="#D69454" />
        <stop offset="55%" stopColor="#766E76" />
        <stop offset="100%" stopColor="#3E4461" />
      </linearGradient>
      <radialGradient id={`${idPrefix}-tent-door-glow`} cx="50%" cy="68%" r="60%">
        <stop offset="0%" stopColor="#FFE68A" />
        <stop offset="55%" stopColor="#F29E38" />
        <stop offset="100%" stopColor="#8C3D1C" />
      </radialGradient>

      {/* Crimson Sunburst Caravan Gradients (firelit left -> moonlit right!) */}
      <linearGradient id={`${idPrefix}-caravan-red`} x1="0" y1="0.3" x2="1" y2="0.2">
        <stop offset="0%" stopColor="#E87442" />
        <stop offset="22%" stopColor="#BA3932" />
        <stop offset="68%" stopColor="#8C262E" />
        <stop offset="100%" stopColor="#521C2E" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-caravan-green`} x1="0" y1="0.2" x2="1" y2="0.2">
        <stop offset="0%" stopColor="#4E7D4A" />
        <stop offset="35%" stopColor="#2A5740" />
        <stop offset="100%" stopColor="#183333" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-caravan-roof`} x1="0" y1="0" x2="1" y2="0.4">
        <stop offset="0%" stopColor="#D4C7CE" />
        <stop offset="36%" stopColor="#B8C3D9" />
        <stop offset="100%" stopColor="#6D7EA3" />
      </linearGradient>
      <radialGradient id={`${idPrefix}-win-glow`} cx="50%" cy="50%" r="62%">
        <stop offset="0%" stopColor="#FFF7BE" />
        <stop offset="58%" stopColor="#FFBC47" />
        <stop offset="100%" stopColor="#D97326" />
      </radialGradient>
      <radialGradient id={`${idPrefix}-sunburst-door`} cx="50%" cy="50%" r="60%">
        <stop offset="0%" stopColor="#F7C754" />
        <stop offset="52%" stopColor="#C46A2C" />
        <stop offset="100%" stopColor="#6B2B26" />
      </radialGradient>

      {/* Oak Barrel & Supply Crates (exact Doomstadt twilight-to-firelight oak!) */}
      <linearGradient id={`${idPrefix}-barrel-oak`} x1="0" y1="0.15" x2="1" y2="0.25">
        <stop offset="0%" stopColor="#261D30" />
        <stop offset="38%" stopColor="#4F3230" />
        <stop offset="76%" stopColor="#8A5233" />
        <stop offset="94%" stopColor="#D48440" />
        <stop offset="100%" stopColor="#F5B45C" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-crate-wood`} x1="0" y1="0.2" x2="1" y2="0.3">
        <stop offset="0%" stopColor="#3B2B38" />
        <stop offset="54%" stopColor="#6E4636" />
        <stop offset="88%" stopColor="#B86F3B" />
        <stop offset="100%" stopColor="#E6A152" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-burlap`} x1="0" y1="0.2" x2="1" y2="0.25">
        <stop offset="0%" stopColor="#5C4E5A" />
        <stop offset="52%" stopColor="#9C7B5E" />
        <stop offset="88%" stopColor="#DC9D5B" />
        <stop offset="100%" stopColor="#F7C472" />
      </linearGradient>

      {/* Cast-Iron Cauldron & Firelit Rim */}
      <linearGradient id={`${idPrefix}-cauldron`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#292D42" />
        <stop offset="58%" stopColor="#1B1A29" />
        <stop offset="88%" stopColor="#5C2618" />
        <stop offset="100%" stopColor="#F59B38" />
      </linearGradient>

      {/* Vector Fallback Fire Gradients */}
      <radialGradient id={`${idPrefix}-flame-halo`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFBC3B" stopOpacity="0.82" />
        <stop offset="45%" stopColor="#F26C1D" stopOpacity="0.34" />
        <stop offset="100%" stopColor="#D64816" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${idPrefix}-flame-outer`} x1="0" y1="1" x2="0.2" y2="0">
        <stop offset="0%" stopColor="#FF921F" />
        <stop offset="48%" stopColor="#F05714" />
        <stop offset="100%" stopColor="#C93310" stopOpacity="0.88" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-flame-mid`} x1="0" y1="1" x2="0.15" y2="0">
        <stop offset="0%" stopColor="#FFE97A" />
        <stop offset="52%" stopColor="#FFAE26" />
        <stop offset="100%" stopColor="#F26F18" stopOpacity="0.92" />
      </linearGradient>
      <radialGradient id={`${idPrefix}-flame-core`} cx="48%" cy="80%" r="64%">
        <stop offset="0%" stopColor="#FFFBE0" />
        <stop offset="50%" stopColor="#FFE88A" />
        <stop offset="100%" stopColor="#FFB938" stopOpacity="0.65" />
      </radialGradient>

      {/* Subtle Doomstyle Repeating Textures */}
      <pattern id={`${idPrefix}-wood`} width="16" height="10" patternUnits="userSpaceOnUse">
        <path
          d="M0,2.5 Q8,1.6 16,2.5 M0,6.5 Q8,7.4 16,6.5 M0,9.5 Q8,8.8 16,9.5"
          fill="none"
          stroke="#1C0E0C"
          strokeWidth="0.65"
          opacity="0.3"
        />
      </pattern>
      <pattern id={`${idPrefix}-canvas`} width="12" height="12" patternUnits="userSpaceOnUse">
        <path
          d="M0,6 H12 M6,0 V12"
          fill="none"
          stroke="#1C1929"
          strokeWidth="0.5"
          opacity="0.12"
        />
      </pattern>

      {/* Filters (soft smoke, moon blur, flame bloom, Doomstyle film grain) */}
      <filter id={`${idPrefix}-soft`} x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="4.5" />
      </filter>
      <filter id={`${idPrefix}-aurora-blur`} x="-40%" y="-50%" width="180%" height="200%">
        <feGaussianBlur stdDeviation="8" />
      </filter>
      <filter id={`${idPrefix}-flame-glow`} x="-45%" y="-45%" width="190%" height="190%">
        <feGaussianBlur stdDeviation="2.8" />
      </filter>
      <filter id={`${idPrefix}-rim-blur`} x="-35%" y="-35%" width="170%" height="170%">
        <feGaussianBlur stdDeviation="2.2" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id={`${idPrefix}-grain`} x="0%" y="0%" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="3" seed="17" result="noise" />
        <feColorMatrix
          type="matrix"
          values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 0.13 0"
          in="noise"
        />
      </filter>
      <CampPropGradients idPrefix={idPrefix} />
    </defs>
  );
};
