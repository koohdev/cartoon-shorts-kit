import React from "react";
import { pivot } from "../types";

export interface FireStyleIds {
  haloId: string;
  outerGradId: string;
  midGradId: string;
  coreGradId: string;
  glowFilterId: string;
}

/** Fallback vector fire plume used in Vector Fire mode and standalone SVG exports */
export const WindFlame: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  lean?: number;
  tilt?: number;
  animate?: boolean;
  delay?: number;
  alt?: boolean;
  variant?: "default" | "roofL" | "roofR" | "torch";
  haloId?: string;
  outerGradId?: string;
  midGradId?: string;
  coreGradId?: string;
  glowFilterId?: string;
}> = ({
  x,
  y,
  w = 54,
  h = 42,
  lean = 14,
  tilt = 0,
  animate = true,
  delay = 0,
  alt = false,
  variant = "default",
  haloId,
  outerGradId,
  midGradId,
  coreGradId,
  glowFilterId,
}) => {
  const hw = w / 2;
  let outerD: string;
  let midD: string;
  let coreD: string;
  let wispD: string;

  if (variant === "roofL") {
    outerD = `M${-hw * 0.94},${-h * 0.02} Q${-hw * 0.36},${h * 0.14} ${hw * 0.24},${h * 0.08} Q${hw * 0.72},${h * 0.04} ${hw * 0.88},${-h * 0.18} C${hw * 1.02},${-h * 0.44} ${hw * 0.76},${-h * 0.68} ${hw * 0.48 + lean * 0.74},${-h * 0.76} C${hw * 0.74},${-h * 0.92} ${hw * 0.56 + lean * 1.02},${-h * 1.28} ${lean * 0.95},${-h * 1.22} C${hw * 0.34},${-h * 0.9} ${hw * 0.18},${-h * 0.7} ${lean * 0.46},${-h * 1.02} C${0},${-h * 0.66} ${-hw * 0.18},${-h * 0.54} ${-hw * 0.34 + lean * 0.24},${-h * 0.76} C${-hw * 0.68},${-h * 0.56} ${-hw * 1.08},${-h * 0.24} ${-hw * 0.94},${-h * 0.02} Z`;
    midD = `M${-hw * 0.72},${-h * 0.02} Q${-hw * 0.22},${h * 0.1} ${hw * 0.24},${h * 0.06} Q${hw * 0.58},${h * 0.02} ${hw * 0.68},${-h * 0.2} C${hw * 0.72},${-h * 0.42} ${hw * 0.46},${-h * 0.58} ${lean * 0.56 + hw * 0.26},${-h * 0.7} C${hw * 0.36},${-h * 0.52} ${hw * 0.12},${-h * 0.6} ${lean * 0.36},${-h * 0.88} C${-hw * 0.04},${-h * 0.52} ${-hw * 0.26},${-h * 0.46} ${-hw * 0.34 + lean * 0.14},${-h * 0.6} C${-hw * 0.58},${-h * 0.4} ${-hw * 0.84},${-h * 0.2} ${-hw * 0.72},${-h * 0.02} Z`;
    coreD = `M${-hw * 0.48},${-h * 0.01} Q${0},${h * 0.08} ${hw * 0.44},${-h * 0.04} C${hw * 0.52},${-h * 0.2} ${hw * 0.32},${-h * 0.36} ${lean * 0.34 + hw * 0.12},${-h * 0.54} C${hw * 0.1},${-h * 0.32} ${-hw * 0.08},${-h * 0.4} ${lean * 0.1 - hw * 0.04},${-h * 0.46} C${-hw * 0.28},${-h * 0.32} ${-hw * 0.56},${-h * 0.18} ${-hw * 0.48},${-h * 0.01} Z`;
    wispD = `M${lean * 0.82 + hw * 0.18},${-h * 1.02} Q${lean * 1.04 + hw * 0.36},${-h * 1.24} ${lean * 1.18 + hw * 0.22},${-h * 1.38} Q${lean * 1.1 + hw * 0.08},${-h * 1.18} ${lean * 0.82 + hw * 0.18},${-h * 1.02} Z`;
  } else if (variant === "roofR") {
    outerD = `M${-hw * 0.86},${-h * 0.02} Q${-hw * 0.28},${h * 0.13} ${hw * 0.22},${h * 0.09} Q${hw * 0.76},${h * 0.04} ${hw * 0.84},${-h * 0.22} C${hw * 0.94},${-h * 0.48} ${hw * 0.62},${-h * 0.68} ${hw * 0.46 + lean * 0.8},${-h * 0.88} C${hw * 0.56},${-h * 1.04} ${lean * 0.92 + hw * 0.28},${-h * 1.24} ${lean * 0.86},${-h * 1.18} C${hw * 0.24},${-h * 0.82} ${hw * 0.1},${-h * 0.68} ${lean * 0.28},${-h * 0.98} C${-hw * 0.12},${-h * 0.68} ${-hw * 0.36},${-h * 0.6} ${-hw * 0.5 + lean * 0.18},${-h * 0.72} C${-hw * 0.78},${-h * 0.5} ${-hw * 1.02},${-h * 0.24} ${-hw * 0.86},${-h * 0.02} Z`;
    midD = `M${-hw * 0.66},${-h * 0.02} Q${-hw * 0.18},${h * 0.09} ${hw * 0.2},${h * 0.06} Q${hw * 0.54},${h * 0.02} ${hw * 0.62},${-h * 0.2} C${hw * 0.66},${-h * 0.42} ${hw * 0.42},${-h * 0.58} ${lean * 0.52 + hw * 0.2},${-h * 0.76} C${hw * 0.22},${-h * 0.52} ${hw * 0.04},${-h * 0.58} ${lean * 0.26},${-h * 0.82} C${-hw * 0.12},${-h * 0.48} ${-hw * 0.32},${-h * 0.42} ${-hw * 0.38 + lean * 0.12},${-h * 0.54} C${-hw * 0.6},${-h * 0.36} ${-hw * 0.78},${-h * 0.18} ${-hw * 0.66},${-h * 0.02} Z`;
    coreD = `M${-hw * 0.44},${-h * 0.01} Q${0.04 * hw},${h * 0.07} ${hw * 0.4},${-h * 0.04} C${hw * 0.46},${-h * 0.2} ${hw * 0.26},${-h * 0.36} ${lean * 0.28 + hw * 0.08},${-h * 0.52} C${hw * 0.06},${-h * 0.3} ${-hw * 0.16},${-h * 0.36} ${lean * 0.04 - hw * 0.08},${-h * 0.42} C${-hw * 0.32},${-h * 0.28} ${-hw * 0.52},${-h * 0.15} ${-hw * 0.44},${-h * 0.01} Z`;
    wispD = `M${lean * 0.72 + hw * 0.12},${-h * 0.96} Q${lean * 0.86 + hw * 0.26},${-h * 1.18} ${lean * 0.98 + hw * 0.16},${-h * 1.32} Q${lean * 0.94 + hw * 0.04},${-h * 1.12} ${lean * 0.72 + hw * 0.12},${-h * 0.96} Z`;
  } else if (variant === "torch") {
    outerD = `M${-hw * 0.58},${0} Q${-hw * 0.88},${-h * 0.36} ${-hw * 0.26},${-h * 0.78} Q${lean * 0.25},${-h * 1.18} ${lean * 0.5},${-h * 1.34} Q${hw * 0.56},${-h * 0.86} ${hw * 0.74},${-h * 0.42} Q${hw * 0.8},${-h * 0.08} ${hw * 0.52},${0} Z`;
    midD = `M${-hw * 0.4},${-h * 0.02} Q${-hw * 0.62},${-h * 0.34} ${-hw * 0.14},${-h * 0.66} Q${lean * 0.22},${-h * 0.96} ${lean * 0.36},${-h * 1.06} Q${hw * 0.42},${-h * 0.72} ${hw * 0.52},${-h * 0.36} Q${hw * 0.54},${-h * 0.08} ${hw * 0.36},${-h * 0.02} Z`;
    coreD = `M${-hw * 0.24},${-h * 0.02} Q${-hw * 0.34},${-h * 0.26} ${lean * 0.12},${-h * 0.62} Q${hw * 0.32},${-h * 0.28} ${hw * 0.22},${-h * 0.02} Z`;
    wispD = `M${lean * 0.46},${-h * 1.24} Q${lean * 0.62},${-h * 1.46} ${lean * 0.54},${-h * 1.56} Q${lean * 0.4},${-h * 1.42} ${lean * 0.46},${-h * 1.24} Z`;
  } else {
    outerD = `M${-hw * 0.88},${-h * 0.04} Q${-hw * 0.35},${h * 0.14} ${hw * 0.18},${h * 0.09} Q${hw * 0.72},${h * 0.05} ${hw * 0.82},${-h * 0.18} C${hw * 0.96},${-h * 0.44} ${hw * 0.72},${-h * 0.66} ${hw * 0.44 + lean * 0.72},${-h * 0.72} C${hw * 0.68},${-h * 0.84} ${hw * 0.48 + lean * 0.95},${-h * 1.18} ${lean * 0.88},${-h * 1.08} C${hw * 0.24},${-h * 0.82} ${hw * 0.12},${-h * 0.66} ${lean * 0.34},${-h * 0.92} C${-hw * 0.14},${-h * 0.64} ${-hw * 0.26},${-h * 0.48} ${-hw * 0.42 + lean * 0.26},${-h * 0.72} C${-hw * 0.74},${-h * 0.56} ${-hw * 1.06},${-h * 0.28} ${-hw * 0.88},${-h * 0.04} Z`;
    midD = `M${-hw * 0.66},${-h * 0.03} Q${-hw * 0.2},${h * 0.1} ${hw * 0.22},${h * 0.05} Q${hw * 0.56},${h * 0.02} ${hw * 0.62},${-h * 0.18} C${hw * 0.68},${-h * 0.38} ${hw * 0.48},${-h * 0.56} ${lean * 0.52 + hw * 0.24},${-h * 0.66} C${hw * 0.34},${-h * 0.46} ${hw * 0.14},${-h * 0.54} ${lean * 0.38},${-h * 0.82} C${-hw * 0.06},${-h * 0.52} ${-hw * 0.24},${-h * 0.42} ${-hw * 0.32 + lean * 0.16},${-h * 0.58} C${-hw * 0.56},${-h * 0.42} ${-hw * 0.78},${-h * 0.22} ${-hw * 0.66},${-h * 0.03} Z`;
    coreD = `M${-hw * 0.42},${-h * 0.02} Q${0},${h * 0.07} ${hw * 0.38},${-h * 0.02} C${hw * 0.48},${-h * 0.18} ${hw * 0.34},${-h * 0.34} ${lean * 0.28 + hw * 0.1},${-h * 0.48} C${hw * 0.06},${-h * 0.28} ${-hw * 0.12},${-h * 0.36} ${lean * 0.08 - hw * 0.08},${-h * 0.44} C${-hw * 0.32},${-h * 0.3} ${-hw * 0.5},${-h * 0.16} ${-hw * 0.42},${-h * 0.02} Z`;
    wispD = `M${lean * 0.68 + hw * 0.18},${-h * 0.88} Q${lean * 0.82 + hw * 0.34},${-h * 1.12} ${lean * 0.96 + hw * 0.22},${-h * 1.24} Q${lean * 0.94 + hw * 0.1},${-h * 1.06} ${lean * 0.68 + hw * 0.18},${-h * 0.88} Z`;
  }

  return (
    <g transform={`translate(${x}, ${y}) rotate(${tilt})`}>
      <g
        className={animate ? (alt ? "anim-flame-alt" : "anim-flame") : undefined}
        style={{ ...pivot(0, 0), animationDelay: `${delay}s` }}
      >
        <ellipse
          cx={lean * 0.18}
          cy={-h * 0.38}
          rx={w * (variant === "torch" ? 0.95 : 0.92)}
          ry={h * (variant === "torch" ? 1.05 : 0.94)}
          fill={haloId ? `url(#${haloId})` : "#FF7A18"}
          opacity={haloId ? 0.62 : 0.16}
        />
        <path
          d={outerD}
          fill={outerGradId ? `url(#${outerGradId})` : "#F05814"}
          filter={glowFilterId ? `url(#${glowFilterId})` : undefined}
          opacity="0.65"
        />
        <path d={outerD} fill={outerGradId ? `url(#${outerGradId})` : "#F05814"} />
        <path d={midD} fill={midGradId ? `url(#${midGradId})` : "#FFAA28"} />
        <path d={coreD} fill={coreGradId ? `url(#${coreGradId})` : "#FFF3B0"} />
        <path d={wispD} fill="#FF8622" opacity="0.86" />
      </g>
    </g>
  );
};

/** Multi-tone billowy smoke plume with warm firelit undersides */
export const LitSmokePlume: React.FC<{
  puffs: { cx: number; cy: number; rx: number; ry: number; c: string; rim?: string; o?: number }[];
  animate?: boolean;
  delay?: number;
}> = ({ puffs, animate = true, delay = 0 }) => (
  <g className={animate ? "anim-smoke" : undefined} style={{ animationDelay: `${delay}s` }}>
    {puffs.map((p, i) => (
      <g key={i}>
        <ellipse cx={p.cx} cy={p.cy} rx={p.rx} ry={p.ry} fill={p.c} opacity={p.o ?? 0.92} />
        {p.rim && (
          <ellipse
            cx={p.cx - p.rx * 0.12}
            cy={p.cy + p.ry * 0.3}
            rx={p.rx * 0.68}
            ry={p.ry * 0.4}
            fill={p.rim}
            opacity={(p.o ?? 0.9) * 0.52}
          />
        )}
      </g>
    ))}
  </g>
);

/** Staggered corner quoins down a vertical 3D tower corner */
export const QuoinStrip: React.FC<{
  x: number;
  yStart: number;
  count: number;
  stepY: number;
  fill: string;
  edgeHighlight?: string;
  align?: "left" | "right";
  skewY?: number;
}> = ({ x, yStart, count, stepY, fill, edgeHighlight, align = "left", skewY = 0 }) => (
  <g>
    {Array.from({ length: count }).map((_, i) => {
      const y = yStart + i * stepY;
      const w = i % 2 === 0 ? 7.5 : 4.8;
      const qx = align === "left" ? x : x - w;
      const dy = skewY * w;
      return (
        <g key={i}>
          <polygon
            points={
              align === "left"
                ? `${qx},${y} ${qx + w},${y + dy} ${qx + w},${y + stepY - 2.2 + dy} ${qx},${y + stepY - 2.2}`
                : `${qx},${y - dy} ${qx + w},${y} ${qx + w},${y + stepY - 2.2} ${qx},${y + stepY - 2.2 - dy}`
            }
            fill={fill}
            stroke="#241C30"
            strokeWidth="0.6"
            opacity="0.78"
          />
          {edgeHighlight && (
            <line
              x1={x}
              y1={y}
              x2={x}
              y2={y + stepY - 2.2}
              stroke={edgeHighlight}
              strokeWidth="1.2"
              opacity="0.75"
            />
          )}
        </g>
      );
    })}
  </g>
);

export const DoomstadtDefs: React.FC<{ idPrefix: string; ids: FireStyleIds }> = ({ idPrefix, ids }) => (
  <defs>
    {/* Sky gradient */}
    <linearGradient id={`${idPrefix}-sky`} x1="0" y1="0" x2="0.25" y2="1">
      <stop offset="0%" stopColor="#120E36" />
      <stop offset="34%" stopColor="#282B5A" />
      <stop offset="66%" stopColor="#6E4A65" />
      <stop offset="100%" stopColor="#D67C46" />
    </linearGradient>

    {/* Warm sunset glow right of twin towers */}
    <radialGradient id={`${idPrefix}-sun`} cx="94%" cy="59%" r="30%">
      <stop offset="0%" stopColor="#FFF7BE" stopOpacity="0.98" />
      <stop offset="30%" stopColor="#FFD15A" stopOpacity="0.86" />
      <stop offset="65%" stopColor="#EA7D34" stopOpacity="0.34" />
      <stop offset="100%" stopColor="#4A3454" stopOpacity="0" />
    </radialGradient>

    {/* Courtyard blaze bloom */}
    <radialGradient id={`${idPrefix}-fire-wash`} cx="56%" cy="58%" r="28%">
      <stop offset="0%" stopColor="#FFA22C" stopOpacity="0.7" />
      <stop offset="50%" stopColor="#E05C22" stopOpacity="0.24" />
      <stop offset="100%" stopColor="#E05C22" stopOpacity="0" />
    </radialGradient>

    {/* Volumetric fire gradients (used in Vector mode) */}
    <linearGradient id={ids.outerGradId} x1="0" y1="1" x2="0.25" y2="0">
      <stop offset="0%" stopColor="#FF921F" />
      <stop offset="48%" stopColor="#F05714" />
      <stop offset="100%" stopColor="#C93310" stopOpacity="0.86" />
    </linearGradient>
    <linearGradient id={ids.midGradId} x1="0" y1="1" x2="0.2" y2="0">
      <stop offset="0%" stopColor="#FFE97A" />
      <stop offset="52%" stopColor="#FFAE26" />
      <stop offset="100%" stopColor="#F26F18" stopOpacity="0.9" />
    </linearGradient>
    <radialGradient id={ids.coreGradId} cx="46%" cy="80%" r="64%">
      <stop offset="0%" stopColor="#FFFBE0" />
      <stop offset="48%" stopColor="#FFE88A" />
      <stop offset="100%" stopColor="#FFB938" stopOpacity="0.6" />
    </radialGradient>
    <filter id={ids.glowFilterId} x="-35%" y="-35%" width="170%" height="170%">
      <feGaussianBlur stdDeviation="2.6" />
    </filter>

    {/* Atmospheric twilight-to-torchlight oak barrel shading (no cartoon outline needed) */}
    <linearGradient id={`${idPrefix}-barrel-oak`} x1="0" y1="0.15" x2="1" y2="0.25">
      <stop offset="0%" stopColor="#261B2A" />
      <stop offset="34%" stopColor="#462B2B" />
      <stop offset="72%" stopColor="#72442D" />
      <stop offset="92%" stopColor="#B86E39" />
      <stop offset="100%" stopColor="#E69B4A" />
    </linearGradient>

    {/* Forged medieval DOOMSTADT gatehouse lintel plaque gradients */}
    <linearGradient id={`${idPrefix}-plaque-plate`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#25161B" />
      <stop offset="52%" stopColor="#381E1A" />
      <stop offset="100%" stopColor="#562B1B" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-plaque-frame`} x1="0.1" y1="0" x2="0.9" y2="1">
      <stop offset="0%" stopColor="#7D5231" />
      <stop offset="38%" stopColor="#A97038" />
      <stop offset="76%" stopColor="#D69244" />
      <stop offset="100%" stopColor="#854B24" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-plaque-text`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#D8A763" />
      <stop offset="48%" stopColor="#F5D38C" />
      <stop offset="100%" stopColor="#FFE9B5" />
    </linearGradient>
    <radialGradient id={`${idPrefix}-plaque-uplight`} cx="50%" cy="108%" r="72%">
      <stop offset="0%" stopColor="#FF9632" stopOpacity="0.46" />
      <stop offset="55%" stopColor="#C9561E" stopOpacity="0.18" />
      <stop offset="100%" stopColor="#1B0E14" stopOpacity="0" />
    </radialGradient>

    {/* Notice board & twilight shrub atmospheric shading */}
    <linearGradient id={`${idPrefix}-kiosk-wood`} x1="0" y1="0.1" x2="1" y2="0.2">
      <stop offset="0%" stopColor="#231D30" />
      <stop offset="58%" stopColor="#352936" />
      <stop offset="100%" stopColor="#543836" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-kiosk-roof`} x1="0" y1="0" x2="1" y2="0.4">
      <stop offset="0%" stopColor="#311D29" />
      <stop offset="62%" stopColor="#522B2B" />
      <stop offset="100%" stopColor="#8F4B34" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-bush-grad`} x1="0" y1="0.2" x2="1" y2="0.8">
      <stop offset="0%" stopColor="#17242D" />
      <stop offset="55%" stopColor="#213938" />
      <stop offset="100%" stopColor="#354B3E" />
    </linearGradient>

    {/* Right sentry kiosk atmospheric twilight & sunset-bounce shading */}
    <linearGradient id={`${idPrefix}-sentry-front`} x1="0" y1="0.1" x2="1" y2="0.2">
      <stop offset="0%" stopColor="#4F4058" />
      <stop offset="52%" stopColor="#3E344B" />
      <stop offset="100%" stopColor="#322C42" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-sentry-side`} x1="0" y1="0" x2="1" y2="0.1">
      <stop offset="0%" stopColor="#7C5452" />
      <stop offset="100%" stopColor="#543D4D" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-sentry-roof`} x1="0" y1="0.1" x2="1" y2="0.8">
      <stop offset="0%" stopColor="#8F4A38" />
      <stop offset="48%" stopColor="#632E2D" />
      <stop offset="100%" stopColor="#3B1D26" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-ground-haze`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#5A454E" stopOpacity="0" />
      <stop offset="100%" stopColor="#463A4B" stopOpacity="0.42" />
    </linearGradient>

    {/* Ground plaza */}
    <linearGradient id={`${idPrefix}-ground`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#6E4F4B" />
      <stop offset="48%" stopColor="#4C424F" />
      <stop offset="100%" stopColor="#2D2E3F" />
    </linearGradient>
    <radialGradient id={`${idPrefix}-gate-spill`} cx="77%" cy="89%" r="17%">
      <stop offset="0%" stopColor="#FF9E3A" stopOpacity="0.7" />
      <stop offset="58%" stopColor="#C85D2A" stopOpacity="0.24" />
      <stop offset="100%" stopColor="#C85D2A" stopOpacity="0" />
    </radialGradient>
    <radialGradient id={`${idPrefix}-torch-glow`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#FFC152" stopOpacity="0.76" />
      <stop offset="45%" stopColor="#EA6E20" stopOpacity="0.3" />
      <stop offset="100%" stopColor="#E66A22" stopOpacity="0" />
    </radialGradient>
    <radialGradient id={ids.haloId} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#FFBA3B" stopOpacity="0.78" />
      <stop offset="42%" stopColor="#F26D1D" stopOpacity="0.32" />
      <stop offset="100%" stopColor="#D64816" stopOpacity="0" />
    </radialGradient>

    {/* 3D Tower Face Lighting Gradients */}
    <linearGradient id={`${idPrefix}-tl-side`} x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stopColor="#353458" />
      <stop offset="100%" stopColor="#584D6E" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-tl-front`} x1="0" y1="0" x2="1" y2="0.1">
      <stop offset="0%" stopColor="#6D637C" />
      <stop offset="68%" stopColor="#8E7986" />
      <stop offset="100%" stopColor="#C88B6E" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-tr-side`} x1="0" y1="0.15" x2="1" y2="0.05">
      <stop offset="0%" stopColor="#EA9A5A" />
      <stop offset="52%" stopColor="#C97E62" />
      <stop offset="100%" stopColor="#946D74" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-tr-front`} x1="0" y1="0" x2="1" y2="0.1">
      <stop offset="0%" stopColor="#9B838E" />
      <stop offset="60%" stopColor="#7C6E86" />
      <stop offset="100%" stopColor="#5D5674" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-eave-shadow`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#1A1224" stopOpacity="0.72" />
      <stop offset="100%" stopColor="#1A1224" stopOpacity="0" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-banner`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#1B4D36" />
      <stop offset="40%" stopColor="#2E7A55" />
      <stop offset="72%" stopColor="#245F42" />
      <stop offset="100%" stopColor="#173D2C" />
    </linearGradient>

    {/* Repeating Textured Patterns */}
    <pattern id={`${idPrefix}-stone-wall`} width="40" height="20" patternUnits="userSpaceOnUse">
      <path d="M0,10 H40 M0,20 H40 M20,0 V10 M10,10 V20 M30,10 V20" stroke="#1F192E" strokeWidth="1.05" strokeOpacity="0.38" fill="none" />
      <rect x="1" y="1" width="18" height="8" fill="#FFFFFF" opacity="0.035" />
      <rect x="21" y="1" width="18" height="8" fill="#000000" opacity="0.05" />
    </pattern>
    <pattern id={`${idPrefix}-stone-tower`} width="26" height="14" patternUnits="userSpaceOnUse">
      <path d="M0,7 H26 M0,14 H26 M13,0 V7 M6.5,7 V14 M19.5,7 V14" stroke="#1D1628" strokeWidth="0.85" strokeOpacity="0.38" fill="none" />
      <line x1="0" y1="0.7" x2="26" y2="0.7" stroke="#FFE4D0" strokeWidth="0.5" opacity="0.09" />
      <rect x="1" y="1" width="11" height="5" fill="#FFFFFF" opacity="0.035" />
      <rect x="7.5" y="8" width="11" height="5" fill="#000000" opacity="0.05" />
    </pattern>
    <pattern id={`${idPrefix}-stone-persp`} width="26" height="14" patternUnits="userSpaceOnUse" patternTransform="skewY(-14)">
      <path d="M0,7 H26 M0,14 H26 M13,0 V7 M6.5,7 V14 M19.5,7 V14" stroke="#1D1628" strokeWidth="0.85" strokeOpacity="0.4" fill="none" />
      <rect x="1" y="1" width="11" height="5" fill="#FFFFFF" opacity="0.04" />
    </pattern>
    <pattern id={`${idPrefix}-stone-persp-r`} width="26" height="14" patternUnits="userSpaceOnUse" patternTransform="skewY(-18)">
      <path d="M0,7 H26 M0,14 H26 M13,0 V7 M6.5,7 V14 M19.5,7 V14" stroke="#3C1E1C" strokeWidth="0.85" strokeOpacity="0.34" fill="none" />
      <rect x="1" y="1" width="11" height="5" fill="#FFE0B0" opacity="0.05" />
    </pattern>
    <pattern id={`${idPrefix}-shingles`} width="14" height="10" patternUnits="userSpaceOnUse">
      <path d="M0,0 Q3.5,6 7,0 Q10.5,6 14,0 M-7,5 Q-3.5,11 0,5 Q3.5,11 7,5 Q10.5,11 14,5" fill="none" stroke="#2B1014" strokeWidth="1" strokeOpacity="0.52" />
      <path d="M1,1 Q3.5,4.2 6,1 M8,1 Q10.5,4.2 13,1" fill="none" stroke="#EA8C5A" strokeWidth="0.55" strokeOpacity="0.32" />
    </pattern>
    <pattern id={`${idPrefix}-shingles-l`} width="14" height="10" patternUnits="userSpaceOnUse" patternTransform="skewY(-12)">
      <path d="M0,0 Q3.5,6 7,0 Q10.5,6 14,0 M-7,5 Q-3.5,11 0,5 Q3.5,11 7,5 Q10.5,11 14,5" fill="none" stroke="#1D0B12" strokeWidth="1" strokeOpacity="0.55" />
    </pattern>
    <pattern id={`${idPrefix}-wood`} width="16" height="12" patternUnits="userSpaceOnUse">
      <path d="M0,3 Q8,2 16,3 M0,7 Q8,8 16,7 M0,11 Q8,10 16,11" fill="none" stroke="#1E100C" strokeWidth="0.7" opacity="0.3" />
    </pattern>

    {/* Subtle Painted Grain & Blurs */}
    <filter id={`${idPrefix}-grain`} x="0%" y="0%" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="3" seed="11" result="noise" />
      <feColorMatrix type="matrix" values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 0.14 0" in="noise" />
    </filter>
    <filter id={`${idPrefix}-bg-blur`} x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="6.5" />
    </filter>
    <filter id={`${idPrefix}-smoke-soft`} x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="3.4" />
    </filter>
  </defs>
);
