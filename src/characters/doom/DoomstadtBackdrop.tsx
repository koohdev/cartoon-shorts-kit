import React from "react";
import { pivot } from "../types";

export interface DoomstadtBackdropProps {
  idPrefix: string;
  animate: boolean;
}

/** Hand-painted volumetric fire plume with curved ember base, distinct silhouettes per role, smooth gradients, and curling flame tongues */
const WindFlame: React.FC<{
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
const LitSmokePlume: React.FC<{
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

const EMBERS = [
  { x: 24, y: 186, r: 1.5, d: 3.3, delay: 0.1, c: "#FFE173" },
  { x: 46, y: 174, r: 1.4, d: 3.6, delay: 0.2, c: "#FFE173" },
  { x: 74, y: 142, r: 1.1, d: 4.1, delay: 1.1, c: "#FF9B38" },
  { x: 96, y: 120, r: 1.2, d: 3.7, delay: 1.5, c: "#FFE994" },
  { x: 356, y: 158, r: 1.5, d: 3.8, delay: 0.6, c: "#FFE680" },
  { x: 382, y: 176, r: 1.0, d: 4.0, delay: 1.2, c: "#FFF2B2" },
  { x: 398, y: 204, r: 1.3, d: 3.3, delay: 1.7, c: "#FFAA36" },
  { x: 432, y: 185, r: 1.1, d: 4.2, delay: 0.9, c: "#FFF2AE" },
  { x: 468, y: 142, r: 1.2, d: 3.9, delay: 1.9, c: "#FFA638" },
  { x: 488, y: 146, r: 1.4, d: 3.5, delay: 1.4, c: "#FFCE54" },
  { x: 514, y: 112, r: 1.0, d: 4.4, delay: 0.7, c: "#FFE182" },
  { x: 525, y: 128, r: 1.1, d: 4.0, delay: 2.1, c: "#FF9230" },
  { x: 562, y: 154, r: 1.3, d: 3.6, delay: 1.0, c: "#FFD466" },
  { x: 590, y: 148, r: 1.5, d: 3.4, delay: 0.4, c: "#FFE47D" },
  { x: 616, y: 132, r: 1.1, d: 4.1, delay: 1.3, c: "#FF9630" },
  { x: 634, y: 168, r: 1.2, d: 3.9, delay: 1.8, c: "#FFB23B" },
  { x: 656, y: 210, r: 1.1, d: 4.4, delay: 0.3, c: "#FFF0A6" },
  { x: 528, y: 288, r: 0.9, d: 3.1, delay: 0.5, c: "#FFDE80" },
];

const WALL_STONES = [
  { x: 8, y: 271, w: 18, h: 7, c: "#433F5D", o: 0.65 },
  { x: 38, y: 280, w: 22, h: 8, c: "#29263D", o: 0.55 },
  { x: 16, y: 299, w: 20, h: 8, c: "#4B4566", o: 0.48 },
  { x: 332, y: 271, w: 19, h: 8, c: "#6B5668", o: 0.62 },
  { x: 358, y: 281, w: 22, h: 7, c: "#3F334C", o: 0.52 },
  { x: 374, y: 298, w: 20, h: 8, c: "#6E586B", o: 0.48 },
  { x: 400, y: 272, w: 21, h: 8, c: "#7B616E", o: 0.6 },
  { x: 620, y: 274, w: 22, h: 8, c: "#70596B", o: 0.62 },
  { x: 648, y: 286, w: 19, h: 7, c: "#3B314A", o: 0.58 },
  { x: 626, y: 304, w: 24, h: 8, c: "#634E63", o: 0.45 },
  { x: 656, y: 318, w: 20, h: 8, c: "#392F47", o: 0.55 },
];

/** Staggered corner quoins down a vertical 3D tower corner */
const QuoinStrip: React.FC<{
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

export const DoomstadtBackdrop: React.FC<DoomstadtBackdropProps> = ({ idPrefix, animate }) => {
  const haloId = `${idPrefix}-flame-halo`;
  const outerFireId = `${idPrefix}-flame-outer`;
  const midFireId = `${idPrefix}-flame-mid`;
  const coreFireId = `${idPrefix}-flame-core`;
  const flameGlowId = `${idPrefix}-flame-glow`;

  const fProps = {
    haloId,
    outerGradId: outerFireId,
    midGradId: midFireId,
    coreGradId: coreFireId,
    glowFilterId: flameGlowId,
  };

  return (
    <g>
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

        {/* Volumetric fire gradients */}
        <linearGradient id={outerFireId} x1="0" y1="1" x2="0.25" y2="0">
          <stop offset="0%" stopColor="#FF921F" />
          <stop offset="48%" stopColor="#F05714" />
          <stop offset="100%" stopColor="#C93310" stopOpacity="0.86" />
        </linearGradient>
        <linearGradient id={midFireId} x1="0" y1="1" x2="0.2" y2="0">
          <stop offset="0%" stopColor="#FFE97A" />
          <stop offset="52%" stopColor="#FFAE26" />
          <stop offset="100%" stopColor="#F26F18" stopOpacity="0.9" />
        </linearGradient>
        <radialGradient id={coreFireId} cx="46%" cy="80%" r="64%">
          <stop offset="0%" stopColor="#FFFBE0" />
          <stop offset="48%" stopColor="#FFE88A" />
          <stop offset="100%" stopColor="#FFB938" stopOpacity="0.6" />
        </radialGradient>
        <filter id={flameGlowId} x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="2.6" />
        </filter>

        {/* Oak barrel curved shading */}
        <linearGradient id={`${idPrefix}-barrel-oak`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#432418" />
          <stop offset="32%" stopColor="#7A482A" />
          <stop offset="68%" stopColor="#9C6036" />
          <stop offset="100%" stopColor="#CA7D42" />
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
        <radialGradient id={haloId} cx="50%" cy="50%" r="50%">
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
          <path
            d="M0,10 H40 M0,20 H40 M20,0 V10 M10,10 V20 M30,10 V20"
            stroke="#1F192E"
            strokeWidth="1.05"
            strokeOpacity="0.38"
            fill="none"
          />
          <rect x="1" y="1" width="18" height="8" fill="#FFFFFF" opacity="0.035" />
          <rect x="21" y="1" width="18" height="8" fill="#000000" opacity="0.05" />
        </pattern>
        <pattern id={`${idPrefix}-stone-tower`} width="26" height="14" patternUnits="userSpaceOnUse">
          <path
            d="M0,7 H26 M0,14 H26 M13,0 V7 M6.5,7 V14 M19.5,7 V14"
            stroke="#1D1628"
            strokeWidth="0.85"
            strokeOpacity="0.38"
            fill="none"
          />
          <line x1="0" y1="0.7" x2="26" y2="0.7" stroke="#FFE4D0" strokeWidth="0.5" opacity="0.09" />
          <rect x="1" y="1" width="11" height="5" fill="#FFFFFF" opacity="0.035" />
          <rect x="7.5" y="8" width="11" height="5" fill="#000000" opacity="0.05" />
        </pattern>
        <pattern id={`${idPrefix}-stone-persp`} width="26" height="14" patternUnits="userSpaceOnUse" patternTransform="skewY(-14)">
          <path
            d="M0,7 H26 M0,14 H26 M13,0 V7 M6.5,7 V14 M19.5,7 V14"
            stroke="#1D1628"
            strokeWidth="0.85"
            strokeOpacity="0.4"
            fill="none"
          />
          <rect x="1" y="1" width="11" height="5" fill="#FFFFFF" opacity="0.04" />
        </pattern>
        <pattern id={`${idPrefix}-stone-persp-r`} width="26" height="14" patternUnits="userSpaceOnUse" patternTransform="skewY(-18)">
          <path
            d="M0,7 H26 M0,14 H26 M13,0 V7 M6.5,7 V14 M19.5,7 V14"
            stroke="#3C1E1C"
            strokeWidth="0.85"
            strokeOpacity="0.34"
            fill="none"
          />
          <rect x="1" y="1" width="11" height="5" fill="#FFE0B0" opacity="0.05" />
        </pattern>
        <pattern id={`${idPrefix}-shingles`} width="14" height="10" patternUnits="userSpaceOnUse">
          <path
            d="M0,0 Q3.5,6 7,0 Q10.5,6 14,0 M-7,5 Q-3.5,11 0,5 Q3.5,11 7,5 Q10.5,11 14,5"
            fill="none"
            stroke="#2B1014"
            strokeWidth="1"
            strokeOpacity="0.52"
          />
          <path
            d="M1,1 Q3.5,4.2 6,1 M8,1 Q10.5,4.2 13,1"
            fill="none"
            stroke="#EA8C5A"
            strokeWidth="0.55"
            strokeOpacity="0.32"
          />
        </pattern>
        <pattern id={`${idPrefix}-shingles-l`} width="14" height="10" patternUnits="userSpaceOnUse" patternTransform="skewY(-12)">
          <path
            d="M0,0 Q3.5,6 7,0 Q10.5,6 14,0 M-7,5 Q-3.5,11 0,5 Q3.5,11 7,5 Q10.5,11 14,5"
            fill="none"
            stroke="#1D0B12"
            strokeWidth="1"
            strokeOpacity="0.55"
          />
        </pattern>
        <pattern id={`${idPrefix}-wood`} width="16" height="12" patternUnits="userSpaceOnUse">
          <path d="M0,3 Q8,2 16,3 M0,7 Q8,8 16,7 M0,11 Q8,10 16,11" fill="none" stroke="#1E100C" strokeWidth="0.7" opacity="0.3" />
        </pattern>

        {/* Subtle Painted Grain */}
        <filter id={`${idPrefix}-grain`} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="3" seed="11" result="noise" />
          <feColorMatrix
            type="matrix"
            values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 0.14 0"
            in="noise"
          />
        </filter>
        <filter id={`${idPrefix}-bg-blur`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6.5" />
        </filter>
        <filter id={`${idPrefix}-smoke-soft`} x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="3.4" />
        </filter>
        <filter id={`${idPrefix}-smoke-crisp`} x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="1.4" />
        </filter>
      </defs>

      {/* ==================== SKY, SUNSET & SCULPTED TWILIGHT CLOUDS ==================== */}
      <rect width="686" height="386" fill={`url(#${idPrefix}-sky)`} />
      <rect width="686" height="386" fill={`url(#${idPrefix}-sun)`} />

      <circle cx="655" cy="236" r="68" fill="#FFE89C" opacity="0.52" filter={`url(#${idPrefix}-bg-blur)`} />
      <circle cx="655" cy="236" r="42" fill="#FFF4C2" opacity="0.78" />

      <g opacity="0.74" filter={`url(#${idPrefix}-smoke-soft)`}>
        <path d="M0,26 Q62,18 128,44 Q188,28 248,58 L248,96 L0,96 Z" fill="#1B1742" />
        <path d="M320,56 Q378,34 446,56 Q506,36 568,62 Q628,44 686,62 L686,108 L320,108 Z" fill="#26204C" opacity="0.76" />
        <path d="M356,88 Q418,70 478,86 Q544,68 614,88 Q656,80 686,86 L686,118 L356,118 Z" fill="#3E2E54" opacity="0.62" />
        <path d="M354,132 Q418,116 488,130 Q552,114 622,132 Q658,122 686,130 L686,143 Q610,134 532,144 Q448,134 354,144 Z" fill="#CC6E4A" opacity="0.82" />
        <path d="M420,154 Q484,142 554,154 Q622,140 686,152 L686,164 Q620,154 554,164 Q486,154 420,164 Z" fill="#F4A054" opacity="0.68" />
      </g>

      {/* Distant watchtower peeking right of Doom's hood */}
      <g opacity="0.94">
        <rect x="348" y="168" width="17" height="90" fill="#635B78" />
        <rect x="348" y="168" width="17" height="90" fill={`url(#${idPrefix}-stone-tower)`} opacity="0.65" />
        <rect x="362" y="168" width="3" height="90" fill="#E8A26C" opacity="0.52" />
        <rect x="344" y="160" width="25" height="9" fill="#736686" stroke="#362C46" strokeWidth="0.7" />
        {[346, 352, 358, 364].map((cx) => (
          <rect key={cx} x={cx} y="169" width="2.5" height="3.5" fill="#463D59" />
        ))}
        <rect x="344" y="154" width="5.5" height="7" fill="#736686" />
        <rect x="353.5" y="154" width="5.5" height="7" fill="#736686" />
        <rect x="363.5" y="154" width="5.5" height="7" fill="#736686" />
        <rect x="354.5" y="176" width="4.5" height="12" rx="2" fill="#2A243C" />
        <rect x="334" y="218" width="16" height="36" fill="#4D4764" />
        <line x1="378" y1="210" x2="378" y2="188" stroke="#3D3148" strokeWidth="1.5" />
        <polygon points="378,188 394,193 378,197" fill="#3C5447" />
        <WindFlame x={357} y={158} w={26} h={28} lean={8} animate={animate} delay={0.3} {...fProps} />
      </g>

      {/* Multi-layered smoke plumes with firelit undersides */}
      <g filter={`url(#${idPrefix}-smoke-soft)`}>
        <LitSmokePlume
          animate={animate}
          puffs={[
            { cx: 34, cy: 178, rx: 24, ry: 18, c: "#3B2426", rim: "#BA5E2E" },
            { cx: 52, cy: 156, rx: 28, ry: 20, c: "#302129", rim: "#8F4A2B" },
            { cx: 76, cy: 132, rx: 30, ry: 22, c: "#251C2E", rim: "#63382E" },
            { cx: 102, cy: 104, rx: 34, ry: 24, c: "#1E192E" },
            { cx: 132, cy: 76, rx: 36, ry: 24, c: "#18142B", o: 0.78 },
          ]}
        />
        <LitSmokePlume
          animate={animate}
          delay={0.9}
          puffs={[
            { cx: 498, cy: 152, rx: 22, ry: 18, c: "#4F2F29", rim: "#DC7A38", o: 0.92 },
            { cx: 514, cy: 128, rx: 28, ry: 20, c: "#3B262B", rim: "#A65630" },
            { cx: 534, cy: 100, rx: 32, ry: 22, c: "#2C202B", rim: "#7A4230" },
            { cx: 558, cy: 70, rx: 36, ry: 24, c: "#221A28", o: 0.84 },
            { cx: 586, cy: 40, rx: 40, ry: 26, c: "#1B1524", o: 0.65 },
          ]}
        />
        <LitSmokePlume
          animate={animate}
          delay={1.6}
          puffs={[
            { cx: 598, cy: 148, rx: 22, ry: 19, c: "#4A2B28", rim: "#D47234", o: 0.92 },
            { cx: 616, cy: 124, rx: 30, ry: 22, c: "#36232B", rim: "#964E30" },
            { cx: 638, cy: 96, rx: 36, ry: 25, c: "#291E2A", rim: "#6E3A2E" },
            { cx: 660, cy: 62, rx: 42, ry: 28, c: "#211926", o: 0.88 },
            { cx: 678, cy: 26, rx: 44, ry: 30, c: "#181320", o: 0.72 },
          ]}
        />
      </g>

      {/* ==================== MIDGROUND BURNING VILLAGE (3/4 PERSPECTIVE) ==================== */}
      {/* Far left burning half-timbered house */}
      <g>
        <rect x="-4" y="234" width="56" height="52" fill="#322B46" />
        <rect x="-4" y="234" width="56" height="52" fill={`url(#${idPrefix}-stone-wall)`} opacity="0.35" />
        <line x1="10" y1="234" x2="10" y2="268" stroke="#1E182B" strokeWidth="2.4" />
        <line x1="28" y1="234" x2="28" y2="268" stroke="#1E182B" strokeWidth="2.4" />
        <line x1="-4" y1="246" x2="52" y2="246" stroke="#1E182B" strokeWidth="2" />
        <polygon points="-14,236 22,198 62,236" fill="#46252E" />
        <polygon points="-14,236 22,198 62,236" fill={`url(#${idPrefix}-shingles)`} opacity="0.72" />
        <polygon points="22,198 62,236 48,236" fill="#BA5B30" opacity="0.65" />
        <rect x="33" y="248" width="13" height="17" fill="#F7B245" stroke="#231622" strokeWidth="1.4" />
        <line x1="39.5" y1="248" x2="39.5" y2="265" stroke="#361E18" strokeWidth="1.2" />
        <line x1="33" y1="256" x2="46" y2="256" stroke="#361E18" strokeWidth="1.2" />
        <WindFlame x={18} y={214} w={54} h={56} lean={18} animate={animate} delay={0.1} {...fProps} />
        <WindFlame x={62} y={248} w={30} h={30} lean={9} alt animate={animate} delay={0.7} {...fProps} />
      </g>

      {/* Central burning town behind left wall */}
      <g>
        <rect x="338" y="214" width="60" height="54" fill="#8B626B" />
        <rect x="338" y="214" width="60" height="54" fill={`url(#${idPrefix}-wood)`} opacity="0.45" />
        <line x1="344" y1="214" x2="344" y2="268" stroke="#462522" strokeWidth="2.4" />
        <line x1="372" y1="214" x2="372" y2="268" stroke="#462522" strokeWidth="2.4" />
        <line x1="338" y1="224" x2="398" y2="224" stroke="#462522" strokeWidth="2" />
        <polygon points="330,218 370,188 410,218" fill="#8C3E32" />
        <polygon points="330,218 370,188 410,218" fill={`url(#${idPrefix}-shingles)`} opacity="0.82" />
        <polygon points="370,188 410,218 396,218" fill="#F08A38" opacity="0.72" />
        <rect x="351" y="226" width="15" height="18" fill="#FFD164" stroke="#46241B" strokeWidth="1.4" />
        <line x1="358.5" y1="226" x2="358.5" y2="244" stroke="#4D291C" strokeWidth="1.4" />
        <line x1="351" y1="235" x2="366" y2="235" stroke="#4D291C" strokeWidth="1.4" />
        <g stroke="#442118" strokeLinecap="round">
          <line x1="378" y1="254" x2="389" y2="209" strokeWidth="2.2" />
          <line x1="385" y1="254" x2="396" y2="209" strokeWidth="2.2" />
          {[216, 224, 232, 240, 248].map((ry, idx) => (
            <line key={ry} x1={387 - idx * 2.1} y1={ry} x2={394 - idx * 2.1} y2={ry} strokeWidth="1.4" />
          ))}
        </g>
        <polygon points="394,226 446,226 446,268 394,268" fill="#684959" />
        <polygon points="386,228 418,200 452,228" fill="#78342C" />
        <polygon points="386,228 418,200 452,228" fill={`url(#${idPrefix}-shingles)`} opacity="0.72" />
        <WindFlame x={386} y={214} w={42} h={32} lean={12} alt animate={animate} delay={0.4} {...fProps} />
        <WindFlame x={388} y={266} w={106} h={46} lean={22} animate={animate} delay={0.2} {...fProps} />
        <WindFlame x={432} y={266} w={52} h={38} lean={14} alt animate={animate} delay={1.0} {...fProps} />
        {/* Far right burning house behind wall */}
        <polygon points="622,238 686,238 686,272 622,272" fill="#4E3F54" />
        <polygon points="616,240 656,214 686,238" fill="#6B342E" />
        <polygon points="616,240 656,214 686,238" fill={`url(#${idPrefix}-shingles)`} opacity="0.68" />
        <WindFlame x={658} y={260} w={50} h={42} lean={16} alt animate={animate} delay={0.8} {...fProps} />
      </g>

      {/* Ambient orange firelight bloom wash */}
      <rect x="290" y="120" width="396" height="220" fill={`url(#${idPrefix}-fire-wash)`} className={animate ? "anim-glow" : undefined} />

      {/* ==================== CONTINUOUS CURTAIN WALL (LEFT & RIGHT OF 3D TOWERS) ==================== */}
      <g>
        {/* Left wall run (receding behind left 3D tower with cast tower shadow!) */}
        <rect x="0" y="264" width="448" height="84" fill="#373450" />
        <rect x="320" y="264" width="128" height="84" fill="#50425C" opacity="0.65" />
        <rect x="0" y="264" width="448" height="84" fill={`url(#${idPrefix}-stone-wall)`} />
        {/* Deep cool shadow cast by the projecting 3D left tower onto the wall */}
        <polygon points="414,264 448,264 448,348 414,348" fill="#1F2442" opacity="0.72" />
        {/* Right wall run (recessed behind right 3D tower!) */}
        <polygon points="604,268 686,262 686,346 604,346" fill="#534966" />
        <polygon points="604,268 686,262 686,346 604,346" fill={`url(#${idPrefix}-stone-wall)`} />
        {WALL_STONES.map((s, i) => (
          <rect key={i} x={s.x} y={s.y} width={s.w} height={s.h} rx="0.8" fill={s.c} opacity={s.o} />
        ))}
        {/* Wall top coping stones */}
        <rect x="0" y="264" width="448" height="3.2" fill="#B57B62" opacity="0.68" />
        <polygon points="604,268 686,262 686,265.2 604,271" fill="#C98D6A" opacity="0.72" />
        {/* Left crenellations */}
        {Array.from({ length: 18 }).map((_, i) => {
          const bx = i * 26 - 4;
          if (bx > 430) return null;
          return (
            <g key={i}>
              <rect x={bx} y="255" width="16" height="10" fill={bx < 310 ? "#373450" : "#56455E"} stroke="#221A30" strokeWidth="0.6" />
              <rect x={bx - 0.8} y="253.8" width="17.6" height="2.4" fill={bx < 310 ? "#4D4564" : "#806778"} />
              <rect x={bx - 0.8} y="253.8" width="17.6" height="1.1" fill="#E39E68" opacity="0.58" />
            </g>
          );
        })}
        {/* Right receding 3D crenellations (angled upward gently toward horizon!) */}
        {[608, 634, 660].map((bx, i) => {
          const by = 259 - i * 1.8;
          return (
            <g key={bx}>
              <polygon points={`${bx - 3},${by + 2} ${bx},${by} ${bx},${by + 10} ${bx - 3},${by + 11}`} fill="#3C344E" />
              <polygon points={`${bx},${by} ${bx + 17},${by - 1.2} ${bx + 17},${by + 8.8} ${bx},${by + 10}`} fill="#5D4F69" stroke="#221A30" strokeWidth="0.6" />
              <polygon points={`${bx},${by} ${bx + 17},${by - 1.2} ${bx + 17},${by + 1} ${bx},${by + 2.2}`} fill="#E39E68" opacity="0.62" />
            </g>
          );
        })}
        {/* Only far-left arrow slit kept visible; removed slits that poked behind notice board */}
        <rect x="56" y="289" width="3.5" height="13" rx="1.2" fill="#181326" />
        {/* Damp darkening & mossy creepers along lower wall */}
        <path d="M326,346 C332,332 340,336 346,326 C352,336 360,334 364,346 Z" fill="#263B32" opacity="0.82" />
        <path d="M372,346 C378,334 388,338 394,328 C400,338 408,334 414,346 Z" fill="#22362D" opacity="0.72" />
      </g>

      {/* ==================== GROUND PLAZA (SMOOTH ATMOSPHERIC, NO STAMPED GRID) ==================== */}
      <g>
        <rect x="0" y="346" width="686" height="40" fill={`url(#${idPrefix}-ground)`} />
        <rect x="0" y="346" width="686" height="40" fill={`url(#${idPrefix}-gate-spill)`} />
        {/* Soft perspective warm light fan sweeping forward out of archway */}
        <polygon points="502,346 560,346 628,386 446,386" fill="#E88636" opacity="0.22" />
        {/* Subtle wall-ground contact shadow */}
        <rect x="0" y="346" width="448" height="4" fill="#181422" opacity="0.45" />
        <rect x="604" y="346" width="82" height="4" fill="#181422" opacity="0.42" />
      </g>

      {/* ==================== 3D OPEN COURTYARD GAP BETWEEN TOWERS ==================== */}
      <g>
        {/* Distant angled castle turret/gable glimpsed inside the gap above DOOMSTADT */}
        <polygon points="502,216 534,198 548,208 548,266 502,266" fill="#59465C" />
        <polygon points="502,216 534,198 534,266 502,266" fill="#A0624C" opacity="0.78" />
        <polygon points="520,210 536,192 544,198 528,216" fill="#C97E52" opacity="0.82" />
        {/* Blazing courtyard inferno rising RIGHT behind the DOOMSTADT plaque! */}
        <WindFlame x={522} y={260} w={50} h={46} lean={10} animate={animate} delay={0.3} {...fProps} />
      </g>

      {/* ==================== DEEP 3D RECESSED ARCHWAY INTERIOR ==================== */}
      <g>
        {/* Back receding courtyard tunnel walls */}
        <polygon points="498,278 564,278 564,346 498,346" fill="#211A30" />
        {/* Inner left lit guardroom wall + dark doorway visible behind torch */}
        <polygon points="500,280 530,284 530,346 500,346" fill="#3D3148" />
        <polygon points="500,280 530,284 530,346 500,346" fill={`url(#${idPrefix}-stone-tower)`} opacity="0.4" />
        <rect x="506" y="315" width="12" height="31" rx="1" fill="#140F1F" stroke="#5A4246" strokeWidth="0.8" />
        {/* Inner right corridor depth + dusk courtyard floor reflection */}
        <polygon points="530,284 560,284 560,346 530,346" fill="#2B243B" />
        <polygon points="524,346 564,346 564,340 530,340" fill="#5D4C64" opacity="0.55" />
        {/* Recessed dark archway ceiling & raised timber/iron portcullis */}
        <rect x="500" y="280" width="60" height="8" fill="#140E1E" opacity="0.7" />
        <line x1="530" y1="284" x2="530" y2="346" stroke="#181222" strokeWidth="2.4" />
        {[522, 529, 536, 543, 550, 557].map((gx) => (
          <line key={gx} x1={gx} y1="282" x2={gx} y2="309" stroke="#181222" strokeWidth="1.9" />
        ))}
        <line x1="518" y1="291" x2="560" y2="291" stroke="#181222" strokeWidth="1.7" />
        <line x1="518" y1="300" x2="560" y2="300" stroke="#181222" strokeWidth="1.6" />
        {/* Iron spikes along bottom of raised portcullis */}
        {[522, 529, 536, 543, 550, 557].map((gx) => (
          <polygon key={`s-${gx}`} points={`${gx - 1.5},308 ${gx + 1.5},308 ${gx},313.5`} fill="#181222" />
        ))}
        {/* Horizontal angled lintel timber beam beneath archway shadow */}
        <polygon points="502,299 532,302 532,307 502,304" fill="#3B2526" />
      </g>

      {/* ==================== TWIN 3D PERSPECTIVE GATEHOUSE TOWERS ==================== */}
      {/* ---------- LEFT 3D TOWER (2 visible vertical faces + 2-plane pyramid roof) ---------- */}
      <g>
        {/* 1) Narrow shaded LEFT receding side face */}
        <polygon points="446,204 468,199 468,346 446,346" fill={`url(#${idPrefix}-tl-side)`} />
        <polygon points="446,204 468,199 468,346 446,346" fill={`url(#${idPrefix}-stone-persp)`} opacity="0.65" />
        {/* 2) Wider sunlit FRONT face */}
        <polygon points="468,199 508,198 508,346 468,346" fill={`url(#${idPrefix}-tl-front)`} />
        <polygon points="468,199 508,198 508,346 468,346" fill={`url(#${idPrefix}-stone-tower)`} opacity="0.72" />
        {/* Crisp vertical 3D corner seam + corner quoins! */}
        <QuoinStrip x={468} yStart={206} count={10} stepY={13} fill="#5C506B" align="right" skewY={0.18} />
        <QuoinStrip x={468} yStart={206} count={10} stepY={13} fill="#887584" align="left" edgeHighlight="#9B8A9C" />
        <QuoinStrip x={508} yStart={206} count={10} stepY={13} fill="#CF8A62" align="right" edgeHighlight="#FFE084" />
        {/* Warm right-corner torchlight wash wrapping 3D edge */}
        <rect x="494" y="264" width="14" height="82" fill={`url(#${idPrefix}-torch-glow)`} opacity="0.88" />
        {/* Subtle shadow cast beneath overhanging eaves */}
        <polygon points="446,204 508,198 508,214 446,220" fill={`url(#${idPrefix}-eave-shadow)`} />
        {/* Front arrow slit (centered on front face!) */}
        <rect x="484" y="216" width="10" height="2.6" fill="#4C3E58" />
        <rect x="486" y="218.5" width="6" height="19" rx="1.5" fill="#181326" />
        <rect x="484" y="237.5" width="10" height="2.2" fill="#9E828A" opacity="0.58" />
        {/* Stepped 3D stone plinth at tower base */}
        <polygon points="444,339 468,339 468,346 444,346" fill="#3B334F" />
        <polygon points="468,339 509,339 509,346 468,346" fill="#5D4C64" stroke="#22192A" strokeWidth="0.6" />
        {/* Hanging green Latverian banner on front face */}
        <g>
          <polygon points="476,252 496,252 496,310 486,320 476,310" fill="#1A1424" opacity="0.38" />
          <rect x="474" y="250" width="21" height="58" fill={`url(#${idPrefix}-banner)`} />
          <polygon points="474,308 484.5,318 495,308" fill="#1A4532" />
          <path d="M476,252 L476,307 L484.5,315 L493,307 L493,252" fill="none" stroke="#E0AC3D" strokeWidth="1.1" opacity="0.82" />
          <line x1="472" y1="250" x2="497" y2="250" stroke="#E8B23C" strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="484.5" cy="279" rx="6.6" ry="8.6" fill="#FFAA38" opacity="0.32" />
          <circle cx="484.5" cy="279" r="4.6" fill="#F2BA3E" stroke="#8F5C1C" strokeWidth="0.8" />
        </g>
        {/* 3D Two-Plane Pyramidal Burning Roof */}
        <g>
          {/* Left shaded receding hip plane */}
          <polygon points="430,200 467,146 457,204" fill="#46222B" />
          <polygon points="430,200 467,146 457,204" fill={`url(#${idPrefix}-shingles-l)`} opacity="0.72" />
          {/* Right blazing front hip plane */}
          <polygon points="457,204 467,146 516,192" fill="#7D352E" />
          <polygon points="457,204 467,146 516,192" fill={`url(#${idPrefix}-shingles)`} opacity="0.82" />
          <polygon points="467,146 516,192 496,196" fill="#F28F3B" opacity="0.46" />
          {/* Crisp diagonal 3D corner hip ridge */}
          <line x1="467" y1="146" x2="457" y2="204" stroke="#2D151D" strokeWidth="1.8" />
          <line x1="467" y1="146" x2="516" y2="192" stroke="#FFC46A" strokeWidth="1.6" opacity="0.85" />
          {/* Eave overhang shadow boards */}
          <polygon points="430,200 457,204 457,208 430,203" fill="#221016" />
          <polygon points="457,204 516,192 516,196 457,208" fill="#32161B" />
          {/* Charred patch & glowing flame ridge */}
          <ellipse cx="484" cy="190" rx="18" ry="6" fill="#2B110E" opacity="0.52" />
          {/* Flag & blazing roof fire */}
          <line x1="467" y1="146" x2="467" y2="126" stroke="#2D2330" strokeWidth="1.6" />
          <circle cx="467" cy="125.5" r="1.4" fill="#E8B84A" />
          <polygon
            points="467,126 483,131 467,136"
            fill="#3D6B4F"
            className={animate ? "anim-flag" : undefined}
            style={pivot(467, 131)}
          />
          <WindFlame x={483} y={193} w={62} h={38} lean={24} tilt={-9} variant="roofL" animate={animate} delay={0.15} {...fProps} />
        </g>
      </g>

      {/* ---------- RIGHT 3D TOWER (dramatic 3/4 view: firelit left side + front face!) ---------- */}
      <g>
        {/* 1) Angled fire-lit LEFT INNER receding side face */}
        <polygon points="532,208 556,199 556,346 532,344" fill={`url(#${idPrefix}-tr-side)`} />
        <polygon points="532,208 556,199 556,346 532,344" fill={`url(#${idPrefix}-stone-persp-r)`} opacity="0.6" />
        {/* 2) Wider cool-slate FRONT face */}
        <polygon points="556,199 606,199 606,346 556,346" fill={`url(#${idPrefix}-tr-front)`} />
        <polygon points="556,199 606,199 606,346 556,346" fill={`url(#${idPrefix}-stone-tower)`} opacity="0.72" />
        {/* Crisp vertical 3D corner seam + corner quoins! */}
        <QuoinStrip x={556} yStart={205} count={10} stepY={13} fill="#D89262" align="right" skewY={0.22} />
        <QuoinStrip x={556} yStart={205} count={10} stepY={13} fill="#A38890" align="left" edgeHighlight="#FFE69A" />
        <QuoinStrip x={606} yStart={205} count={10} stepY={13} fill="#514866" align="right" edgeHighlight="#3D3450" />
        {/* Shadow beneath overhanging eaves */}
        <polygon points="532,208 556,199 606,199 606,214 556,214 532,222" fill={`url(#${idPrefix}-eave-shadow)`} />
        {/* Arrow slit centered on front face */}
        <rect x="578" y="217" width="10" height="2.6" fill="#4B4058" />
        <rect x="580" y="219.5" width="6" height="19" rx="1.5" fill="#181326" />
        <rect x="578" y="238.5" width="10" height="2.2" fill="#8C7E92" opacity="0.55" />
        {/* Stepped 3D stone plinth at tower base */}
        <polygon points="531,338 556,339 556,346 531,344" fill="#9E6856" opacity="0.88" />
        <polygon points="556,339 608,339 608,346 556,346" fill="#524661" stroke="#22192A" strokeWidth="0.6" />
        {/* Hanging green Latverian banner on front face */}
        <g>
          <polygon points="571,252 593,252 593,310 582,320 571,310" fill="#1A1424" opacity="0.38" />
          <rect x="569" y="250" width="22" height="58" fill={`url(#${idPrefix}-banner)`} />
          <polygon points="569,308 580,318 591,308" fill="#1A4532" />
          <path d="M571,252 L571,307 L580,315 L589,307 L589,252" fill="none" stroke="#E0AC3D" strokeWidth="1.1" opacity="0.82" />
          <line x1="567" y1="250" x2="593" y2="250" stroke="#E8B23C" strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="580" cy="279" rx="6.8" ry="8.8" fill="#FFAA38" opacity="0.3" />
          <circle cx="580" cy="279" r="4.8" fill="#F2BA3E" stroke="#8F5C1C" strokeWidth="0.8" />
        </g>
        {/* 3D Two-Plane Pyramidal Burning Roof */}
        <g>
          {/* Left firelit receding hip plane */}
          <polygon points="524,208 566,146 552,200" fill="#6E2E2B" />
          <polygon points="524,208 566,146 552,200" fill={`url(#${idPrefix}-shingles-l)`} opacity="0.72" />
          <polygon points="524,208 566,146 552,200" fill="#C96432" opacity="0.28" />
          {/* Right burning front hip plane */}
          <polygon points="552,200 566,146 620,192" fill="#7D352E" />
          <polygon points="552,200 566,146 620,192" fill={`url(#${idPrefix}-shingles)`} opacity="0.82" />
          <polygon points="566,146 620,192 598,195" fill="#F28F3B" opacity="0.48" />
          {/* Diagonal 3D corner hip ridge */}
          <line x1="566" y1="146" x2="552" y2="200" stroke="#2D151D" strokeWidth="1.8" />
          <line x1="566" y1="146" x2="620" y2="192" stroke="#FFC46A" strokeWidth="1.6" opacity="0.85" />
          {/* Eave overhang shadow boards */}
          <polygon points="524,208 552,200 552,204 524,212" fill="#3B1A1B" />
          <polygon points="552,200 620,192 620,196 552,204" fill="#2A1217" />
          {/* Flag & blazing roof fire */}
          <line x1="566" y1="146" x2="566" y2="126" stroke="#2D2330" strokeWidth="1.6" />
          <circle cx="566" cy="125.5" r="1.4" fill="#E8B84A" />
          <polygon
            points="566,126 582,131 566,136"
            fill="#3D6B4F"
            className={animate ? "anim-flag" : undefined}
            style={pivot(566, 131)}
          />
          <WindFlame x={583} y={191} w={54} h={35} lean={19} tilt={-7} variant="roofR" alt animate={animate} delay={0.85} {...fProps} />
        </g>
      </g>

      {/* ==================== WEATHERED DOOMSTADT GATEHOUSE SIGN & TORCHES ==================== */}
      <g>
        {/* Heavy iron mounting chains/brackets anchoring bridge sign into both stone towers */}
        <line x1="504" y1="262" x2="508" y2="262" stroke="#1E1726" strokeWidth="3.2" />
        <line x1="560" y1="262" x2="564" y2="262" stroke="#1E1726" strokeWidth="3.2" />
        {/* Clean timber & brass rain-cap awning sitting flush over signboard */}
        <polygon points="504.5,256.5 565.5,256.5 563.5,252.5 506.5,252.5" fill="#3B2023" stroke="#221113" strokeWidth="0.6" />
        <line x1="506.5" y1="252.8" x2="563.5" y2="252.8" stroke="#E09E5C" strokeWidth="0.9" opacity="0.7" />
        {/* Deep drop shadow beneath signboard */}
        <rect x="505" y="283.5" width="60" height="6.5" fill="#140E1F" opacity="0.62" />
        {/* Aged timber & forged brass signboard frame */}
        <rect x="505" y="256" width="60" height="27" rx="1.6" fill="#3B1F16" stroke="#D9A343" strokeWidth="2" />
        {/* Subtle horizontal wood plank seams & warm inner backlight */}
        <rect x="507.5" y="258.5" width="55" height="22" rx="0.8" fill="#462519" />
        <rect x="507.5" y="258.5" width="55" height="22" rx="0.8" fill={`url(#${idPrefix}-wood)`} opacity="0.65" />
        <line x1="507.5" y1="269.5" x2="562.5" y2="269.5" stroke="#28130E" strokeWidth="0.7" opacity="0.65" />
        {/* Warm orange fire-edge bounce along top-left lip behind courtyard blaze */}
        <line x1="506" y1="256.5" x2="528" y2="256.5" stroke="#FFE08C" strokeWidth="1" opacity="0.75" />
        {/* Crisp inner antique brass pinstripe */}
        <rect x="508.5" y="259.5" width="53" height="20" rx="0.5" fill="none" stroke="#B88232" strokeWidth="0.7" opacity="0.85" />
        {/* Perfectly fitted DOOMSTADT heraldic serif lettering with generous inner padding */}
        <text
          x="535"
          y="272.2"
          textAnchor="middle"
          textLength="45"
          lengthAdjust="spacingAndGlyphs"
          fontFamily="Georgia, Times New Roman, serif"
          fontWeight="700"
          fontSize="7.4"
          fill="#FFE8AE"
          style={{ filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.85))" }}
        >
          DOOMSTADT
        </text>
        {/* Warm torch bloom pools radiating richly across BOTH 3D tower corners */}
        <circle cx="506" cy="306" r="34" fill={`url(#${idPrefix}-torch-glow)`} />
        <circle cx="559" cy="306" r="36" fill={`url(#${idPrefix}-torch-glow)`} />
        {/* Left wrought-iron wall torch anchored directly into left tower corner */}
        <g transform="translate(506, 304)">
          <rect x="-8" y="6" width="8" height="2.4" fill="#1F1622" />
          <rect x="-9" y="3" width="2.2" height="9" rx="0.6" fill="#2A1E2B" />
          <path d="M-2.2,1.8 L-1.6,11.5 L1.6,11.5 L2.2,1.8 Z" fill="#2A1F2D" />
          <rect x="-4.2" y="0" width="8.4" height="2.6" rx="0.8" fill="#4E383F" />
          <WindFlame x={0} y={0} w={16} h={16} lean={3} variant="torch" animate={animate} delay={0.3} {...fProps} />
        </g>
        {/* Right wrought-iron wall torch anchored directly into right tower face */}
        <g transform="translate(559, 304)">
          <rect x="0" y="6" width="7" height="2.4" fill="#1F1622" />
          <rect x="6" y="3" width="2.2" height="9" rx="0.6" fill="#2A1E2B" />
          <path d="M-2.2,1.8 L-1.6,11.5 L1.6,11.5 L2.2,1.8 Z" fill="#2A1F2D" />
          <rect x="-4.2" y="0" width="8.4" height="2.6" rx="0.8" fill="#4E383F" />
          <WindFlame x={0} y={0} w={16} h={16} lean={3} variant="torch" alt animate={animate} delay={1.0} {...fProps} />
        </g>
      </g>

      {/* ==================== HAND-CRAFTED FOREGROUND PROPS ==================== */}
      {/* Notice Board with shingled cap, tilted decrees, teal proclamation & organic foliage bush */}
      <g transform="translate(388, 294)">
        {/* Soft grounded shadow */}
        <ellipse cx="14" cy="54" rx="22" ry="3.2" fill="#181220" opacity="0.34" />
        {/* Slightly beveled timber support posts + stone collars */}
        <path d="M4.5,24 L8,24 L7.6,53 L4.8,53 Z" fill="#32232B" />
        <path d="M23.5,24 L27,24 L27.3,53 L24.2,53 Z" fill="#2B1D26" />
        {/* Wooden backing board */}
        <path d="M0.5,2 Q16,0.5 31.5,2 L32,25 Q16,26.5 0,25 Z" fill="#3E2A2E" stroke="#1E141C" strokeWidth="1.2" />
        <path d="M0.5,2 Q16,0.5 31.5,2 L32,25 Q16,26.5 0,25 Z" fill={`url(#${idPrefix}-wood)`} opacity="0.55" />
        {/* Dark recessed bulletin interior */}
        <rect x="2.2" y="3.5" width="27.6" height="19.5" fill="#2D1E22" />
        {/* Shingled angled wooden rain-cap */}
        <polygon points="-3.5,2.5 16,-4.5 35.5,2.5 34.5,4.2 -2.5,4.2" fill="#59322C" stroke="#221419" strokeWidth="0.8" />
        <line x1="-2.5" y1="4.2" x2="34.5" y2="4.2" stroke="#1B1016" strokeWidth="1.4" />
        {/* Left pinned cream edict with tiny ruled lines & crimson wax seal */}
        <g transform="translate(4.2, 5.2) rotate(-2.5)">
          <rect width="8.5" height="12" fill="#DFC7A4" />
          <line x1="1.6" y1="3" x2="6.8" y2="3" stroke="#6E5546" strokeWidth="0.65" />
          <line x1="1.6" y1="5" x2="6.4" y2="5" stroke="#6E5546" strokeWidth="0.65" />
          <line x1="1.6" y1="7" x2="6.8" y2="7" stroke="#6E5546" strokeWidth="0.65" />
          <circle cx="4.2" cy="9.6" r="1.2" fill="#9E2F2A" />
        </g>
        {/* Top-right muted green/teal Latverian decree matching reference */}
        <g transform="translate(15.2, 5.5) rotate(1.8)">
          <rect width="12.2" height="8.5" fill="#325E58" />
          <rect x="1.5" y="1.5" width="9.2" height="5.5" fill="none" stroke="#85B0A6" strokeWidth="0.5" opacity="0.55" />
        </g>
        {/* Small torn corner flyer */}
        <g transform="translate(18.5, 15.2) rotate(-3)">
          <path d="M0,0 L8.5,0 L8,6.5 L4,5.8 L0,6.8 Z" fill="#C9B090" />
        </g>
        {/* Tiny brass push-pin glints */}
        <circle cx="8.2" cy="6" r="0.6" fill="#E6C274" />
        <circle cx="21" cy="6.4" r="0.6" fill="#E6C274" />
        {/* Rich multi-lobe organic shrub with warm firelit leaf tops & berry cluster */}
        <path
          d="M-14,55 C-15,49 -10,44 -5,45 C-2,40 4,39 8,42 C13,38 20,40 22,45 C27,45 29,50 28,55 Z"
          fill="#1B322C"
        />
        <path
          d="M-10,53 C-9,48 -4,44 2,46 C6,42 12,42 15,46 C20,44 24,48 24,53 Z"
          fill="#2B4D3F"
          opacity="0.82"
        />
        <path d="M6,43 C9,41 13,42 15,44" fill="none" stroke="#537A4E" strokeWidth="1.4" strokeLinecap="round" opacity="0.72" />
        <circle cx="13" cy="48" r="1.4" fill="#C94A38" />
        <circle cx="15.5" cy="49.5" r="1.1" fill="#E06244" />
        <circle cx="11.5" cy="50" r="1" fill="#A6352A" />
      </g>

      {/* Hand-crafted 3/4 Barrel Cart with bulging curved oak barrels & depth-offset rear wheel */}
      <g transform="translate(442, 310)">
        {/* Soft grounded contact shadow */}
        <ellipse cx="22" cy="39" rx="28" ry="3.2" fill="#181220" opacity="0.34" />
        {/* Rear wheel peeking behind left rim for real 3/4 depth */}
        <g transform="translate(12.5, 29.2)" opacity="0.72">
          <circle r="8.6" fill="none" stroke="#1E1210" strokeWidth="2.3" />
          <circle r="7.2" fill="none" stroke="#4D2D1E" strokeWidth="0.9" />
          <line x1="-7.6" y1="0" x2="7.6" y2="0" stroke="#1E1210" strokeWidth="1" />
          <line x1="0" y1="-7.6" x2="0" y2="7.6" stroke="#1E1210" strokeWidth="1" />
        </g>
        {/* Left BULGING curved oak barrel */}
        <g transform="translate(2, 3)">
          {/* Curved bulging stave body */}
          <path
            d="M3,1 C0,8 0,14 3,21 L15,21 C18,14 18,8 15,1 Z"
            fill={`url(#${idPrefix}-barrel-oak)`}
            stroke="#241512"
            strokeWidth="1.1"
          />
          {/* Subtle recessed oval top lid rim catching warm firelight */}
          <ellipse cx="9" cy="1.2" rx="6" ry="1.8" fill="#5A331F" stroke="#241512" strokeWidth="0.9" />
          {/* Curved vertical oak stave lines */}
          <path d="M6.5,2 C5,8 5,14 6.5,20" fill="none" stroke="#3E2114" strokeWidth="0.7" opacity="0.65" />
          <path d="M11.5,2 C13,8 13,14 11.5,20" fill="none" stroke="#4D2918" strokeWidth="0.7" opacity="0.6" />
          {/* Arched iron hoops wrapping around barrel bulge */}
          <path d="M1.6,6.8 Q9,8.4 16.4,6.8" fill="none" stroke="#281915" strokeWidth="1.9" />
          <path d="M1.4,15 Q9,16.6 16.6,15" fill="none" stroke="#281915" strokeWidth="1.9" />
        </g>
        {/* Right BULGING curved oak barrel (warm firelit side!) */}
        <g transform="translate(20, 1)">
          <path
            d="M3,1 C0,9 0,15 3,23 L16,23 C19,15 19,9 16,1 Z"
            fill={`url(#${idPrefix}-barrel-oak)`}
            stroke="#241512"
            strokeWidth="1.1"
          />
          <ellipse cx="9.5" cy="1.2" rx="6.5" ry="1.9" fill="#6E3D24" stroke="#241512" strokeWidth="0.9" />
          <path d="M6.8,2 C5.2,9 5.2,15 6.8,22" fill="none" stroke="#3E2114" strokeWidth="0.7" opacity="0.65" />
          <path d="M12.2,2 C13.8,9 13.8,15 12.2,22" fill="none" stroke="#D99452" strokeWidth="0.8" opacity="0.45" />
          <path d="M1.6,7.4 Q9.5,9 17.4,7.4" fill="none" stroke="#281915" strokeWidth="1.9" />
          <path d="M1.4,16.2 Q9.5,17.8 17.6,16.2" fill="none" stroke="#281915" strokeWidth="1.9" />
        </g>
        {/* Slatted timber cart frame & rail holding barrels */}
        <path d="M-2,21 L41,21 L41,25 L-2,25 Z" fill="#4E2D1D" stroke="#21120E" strokeWidth="0.9" />
        <line x1="-1" y1="21.5" x2="40" y2="21.5" stroke="#A66A3C" strokeWidth="0.8" opacity="0.58" />
        {/* Vertical side rail stakes & iron bolt heads along cart bed */}
        {[1, 19, 39].map((sx) => (
          <rect key={sx} x={sx} y="15" width="2.2" height="7" fill="#3D2216" />
        ))}
        {[2.5, 19.5, 37.5].map((rx) => (
          <circle key={rx} cx={rx} cy="23.2" r="0.65" fill="#B5855A" opacity="0.78" />
        ))}
        {/* Tapered pull shaft dipping down onto plaza dirt */}
        <path d="M40,22.5 L61,29 L60.2,31.2 L39,25 Z" fill="#3C2117" stroke="#1E110E" strokeWidth="0.7" />
        {/* Front 8-spoke wooden wagon wheels with iron tire rims & brass hubs */}
        {[7.5, 31.5].map((wx) => (
          <g key={wx} transform={`translate(${wx}, 30)`}>
            <circle r="9.4" fill="none" stroke="#221410" strokeWidth="2.8" />
            <circle r="7.9" fill="none" stroke="#754328" strokeWidth="1.1" />
            {[0, 45, 90, 135].map((deg) => (
              <line
                key={deg}
                x1="-7.8"
                y1="0"
                x2="7.8"
                y2="0"
                transform={`rotate(${deg})`}
                stroke="#2E1A12"
                strokeWidth="1.2"
              />
            ))}
            <circle r="2.3" fill="#4C2D1E" stroke="#1A100D" strokeWidth="0.8" />
            <circle r="0.8" fill="#A67448" />
          </g>
        ))}
      </g>

      {/* Right 3D Guard Booth, Striped Post & Fence */}
      <g transform="translate(612, 294)">
        <ellipse cx="20" cy="54" rx="24" ry="3" fill="#181220" opacity="0.34" />
        <rect x="-1" y="48" width="40" height="4" fill="#3D3448" stroke="#1F1826" strokeWidth="0.8" />
        <polygon points="0,16 10,13 10,48 0,48" fill="#352D44" />
        <polygon points="10,13 38,15 38,48 10,48" fill="#4A3D54" stroke="#221928" strokeWidth="0.8" />
        {[18, 25, 32].map((px) => (
          <line key={px} x1={px} y1="14" x2={px} y2="48" stroke="#2A2033" strokeWidth="0.6" opacity="0.45" />
        ))}
        <polygon points="-5,17 19,-4 10,14" fill="#4A2120" />
        <polygon points="10,14 19,-4 44,16" fill="#75362E" />
        <polygon points="10,14 19,-4 44,16" fill={`url(#${idPrefix}-shingles)`} opacity="0.72" />
        <line x1="19" y1="-4" x2="44" y2="16" stroke="#F0AE68" strokeWidth="1.2" opacity="0.7" />
        <rect x="14" y="22" width="18" height="28" fill="#1A1424" />
        <rect x="15" y="22" width="4" height="28" fill="#2D6E4E" />
        <rect x="15" y="27" width="4" height="5" fill="#EDEFF5" />
        <rect x="15" y="38" width="4" height="5" fill="#EDEFF5" />
        <rect x="44" y="34" width="28" height="3.6" fill="#3D2930" />
        <rect x="44" y="42" width="28" height="3" fill="#35232A" />
        <rect x="48" y="30" width="4" height="22" fill="#3D2930" />
        <rect x="64" y="30" width="4" height="22" fill="#3D2930" />
        <rect x="33" y="42" width="6" height="10" rx="1" fill="#6B5A6E" stroke="#261E2E" strokeWidth="0.8" />
      </g>

      {/* Subtle painted paper/film grain overlay over the entire background */}
      <rect width="686" height="386" filter={`url(#${idPrefix}-grain)`} opacity="0.28" pointerEvents="none" />

      {/* Glowing drifting ember sparks & diagonal ash streaks in smoke */}
      {EMBERS.map((e, i) => (
        <ellipse
          key={i}
          cx={e.x}
          cy={e.y}
          rx={e.r * 0.9}
          ry={e.r * 1.45}
          transform={`rotate(24 ${e.x} ${e.y})`}
          fill={e.c}
          opacity={animate ? undefined : 0.85}
          style={animate ? { animation: `ember-rise ${e.d}s ease-in ${e.delay}s infinite` } : undefined}
        />
      ))}
    </g>
  );
};
