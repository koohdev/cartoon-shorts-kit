import React from "react";

interface RealisticWindowProps {
  x: number;
  y: number;
  w: number;
  h: number;
  idPrefix: string;
  variant?: "warm" | "cool" | "dusk";
  arched?: boolean;
  cols?: number;
  rows?: number;
  curtains?: boolean;
  frameColor?: string;
  sillColor?: string;
}

/**
 * Reusable 2.5D recessed architectural window with stone/timber reveal,
 * interior glow gradient, optional curtains, mullions, diagonal glass reflection,
 * beveled sill, and cast under-sill shadow.
 */
export const RealisticMultiPaneWindow: React.FC<RealisticWindowProps> = ({
  x,
  y,
  w,
  h,
  idPrefix,
  variant = "warm",
  arched = false,
  cols = 2,
  rows = 2,
  curtains = true,
  frameColor = "#3A322C",
  sillColor = "#857D74",
}) => {
  const rx = arched ? w / 2 : 1.5;
  const gradId = `${idPrefix}-rw-${Math.round(x)}-${Math.round(y)}`;
  const pathD = arched
    ? `M0,${h} L0,${w / 2} A${w / 2},${w / 2} 0 0,1 ${w},${w / 2} L${w},${h} Z`
    : `M0,0 L${w},0 L${w},${h} L0,${h} Z`;

  const stops =
    variant === "warm"
      ? ["#FFE9AD", "#DF9F42", "#6E431E"]
      : variant === "cool"
        ? ["#6FA6D6", "#2B4A6E", "#132236"]
        : ["#5E4B7D", "#2B3259", "#14182E"];

  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)})`}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor={stops[0]} />
          <stop offset="52%" stopColor={stops[1]} />
          <stop offset="100%" stopColor={stops[2]} />
        </linearGradient>
        <clipPath id={`${gradId}-clip`}>
          <path d={pathD} />
        </clipPath>
      </defs>
      {/* Under-sill shadow on masonry */}
      <rect x="-3" y={h + 3} width={w + 6} height="5" fill="#0E0B0A" opacity="0.34" />
      {/* Recessed outer stone/wood reveal */}
      <path
        d={
          arched
            ? `M-3,${h + 1} L-3,${w / 2} A${w / 2 + 3},${w / 2 + 3} 0 0,1 ${w + 3},${w / 2} L${w + 3},${h + 1} Z`
            : `M-3,-3 L${w + 3},-3 L${w + 3},${h + 1} L-3,${h + 1} Z`
        }
        fill="#1E1815"
        stroke={frameColor}
        strokeWidth="1.2"
      />
      {/* Glass + interior depth */}
      <g clipPath={`url(#${gradId}-clip)`}>
        <rect x="0" y="0" width={w} height={h} fill={`url(#${gradId})`} />
        {variant === "warm" && (
          <ellipse cx={w * 0.5} cy={h * 0.34} rx={w * 0.38} ry={h * 0.34} fill="#FFF3C8" opacity="0.46" />
        )}
        {curtains && (
          <>
            <path d={`M0,0 Q${w * 0.24},${h * 0.45} ${w * 0.08},${h} L0,${h} Z`} fill="#2A1D1B" opacity="0.44" />
            <path d={`M${w},0 Q${w * 0.76},${h * 0.45} ${w * 0.92},${h} L${w},${h} Z`} fill="#2A1D1B" opacity="0.44" />
          </>
        )}
        {/* Diagonal crisp glass specular streaks */}
        <polygon points={`${w * 0.12},0 ${w * 0.28},0 ${w * 0.04},${h} ${-w * 0.08},${h}`} fill="#FFFFFF" opacity="0.22" />
        <polygon points={`${w * 0.46},0 ${w * 0.54},0 ${w * 0.28},${h} ${w * 0.2},${h}`} fill="#FFFFFF" opacity="0.14" />
        {/* Inner shadow along top & sides for 2.5D depth */}
        <rect x="0" y="0" width={w} height="4.5" fill="#0B090C" opacity="0.32" />
        <rect x="0" y="0" width="3.5" height={h} fill="#0B090C" opacity="0.24" />
        {/* Multi-pane mullions */}
        {Array.from({ length: cols - 1 }).map((_, ci) => {
          const mx = ((ci + 1) / cols) * w;
          return <line key={`c-${ci}`} x1={mx} y1="0" x2={mx} y2={h} stroke={frameColor} strokeWidth="1.8" />;
        })}
        {Array.from({ length: rows - 1 }).map((_, ri) => {
          const my = ((ri + 1) / rows) * h;
          return <line key={`r-${ri}`} x1="0" y1={my} x2={w} y2={my} stroke={frameColor} strokeWidth="1.8" />;
        })}
      </g>
      <path d={pathD} fill="none" stroke={frameColor} strokeWidth="1.6" />
      {/* Projecting beveled window sill */}
      <polygon points={`-4,${h} ${w + 4},${h} ${w + 5.5},${h + 4} -5.5,${h + 4}`} fill={sillColor} stroke="#1B1715" strokeWidth="0.9" />
      {!arched && (
        <rect x="-4" y="-5" width={w + 8} height="4.5" rx="0.5" fill={sillColor} stroke="#1B1715" strokeWidth="0.8" />
      )}
      {rx > 0 && arched && (
        <path d={`M-3.5,${w / 2} A${w / 2 + 3.5},${w / 2 + 3.5} 0 0,1 ${w + 3.5},${w / 2}`} fill="none" stroke={sillColor} strokeWidth="2.6" />
      )}
    </g>
  );
};

interface Skyscraper25DProps {
  x: number;
  y: number;
  w: number;
  h: number;
  sideW?: number;
  baseColor: string;
  sideColor: string;
  accentColor: string;
  seed?: number;
  spire?: boolean;
}

/**
 * Extruded 2.5D Capitol glass skyscraper with shaded perspective return wall,
 * curtain-wall window grid, roof mechanical crown, and optional spire.
 */
export const CapitolSkyscraper25D: React.FC<Skyscraper25DProps> = ({
  x,
  y,
  w,
  h,
  sideW = 12,
  baseColor,
  sideColor,
  accentColor,
  seed = 1,
  spire = false,
}) => {
  const cols = Math.max(3, Math.floor((w - 8) / 8));
  const rows = Math.max(4, Math.floor((h - 18) / 11));
  return (
    <g transform={`translate(${x}, ${y})`}>
      {spire && (
        <g>
          <polygon points={`${w * 0.25},0 ${w * 0.5},-26 ${w * 0.75},0`} fill={baseColor} stroke="#110D1C" strokeWidth="0.9" />
          <line x1={w * 0.5} y1="-26" x2={w * 0.5} y2="-44" stroke={accentColor} strokeWidth="1.4" opacity="0.85" />
          <circle cx={w * 0.5} cy="-44" r="1.8" fill={accentColor} />
        </g>
      )}
      {/* Roof penthouse crown */}
      <rect x={w * 0.16} y="-8" width={w * 0.68} height="8" fill={sideColor} stroke="#100C1A" strokeWidth="0.8" />
      {/* Extruded 2.5D shaded side wall */}
      <polygon
        points={`${w},0 ${w + sideW},6 ${w + sideW},${h} ${w},${h}`}
        fill={sideColor}
        stroke="#0F0B18"
        strokeWidth="0.9"
      />
      {/* Main curtain-wall front facade */}
      <rect x="0" y="0" width={w} height={h} fill={baseColor} stroke="#120E1D" strokeWidth="1" />
      {/* Vertical glass edge sheen */}
      <rect x="1.5" y="1" width="3" height={h - 2} fill="#FFFFFF" opacity="0.14" />
      <rect x={w - 3.5} y="1" width="2" height={h - 2} fill={accentColor} opacity="0.32" />
      {/* Curtain-wall mullions & realistic irregularly lit office windows */}
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => {
          const hash = ((r * 17 + c * 31 + seed * 13) % 11);
          const lit = hash < 4;
          const color = hash === 0 ? "#FFE9A8" : hash === 1 ? accentColor : hash === 2 ? "#A8D4FF" : "#5D6E96";
          const wx = 4 + c * ((w - 8) / cols);
          const wy = 10 + r * ((h - 18) / rows);
          return (
            <rect
              key={`${r}-${c}`}
              x={wx.toFixed(1)}
              y={wy.toFixed(1)}
              width={Math.max(3, (w - 8) / cols - 2.2).toFixed(1)}
              height="4.8"
              rx="0.5"
              fill={lit ? color : "#12172B"}
              opacity={lit ? (0.48 + (hash % 3) * 0.16).toFixed(2) : "0.52"}
            />
          );
        })
      )}
      {/* Side return subtle window ticks */}
      {Array.from({ length: Math.floor(rows * 0.7) }).map((_, r) => (
        <line
          key={`sw-${r}`}
          x1={w + 2}
          y1={12 + r * 14}
          x2={w + sideW - 2}
          y2={15 + r * 14}
          stroke={accentColor}
          strokeWidth="1.2"
          opacity={(r + seed) % 3 === 0 ? "0.35" : "0.1"}
        />
      ))}
    </g>
  );
};

/**
 * Soft volumetric radial-gradient steam cloud (replaces flat solid circles).
 */
export const VolumetricSteamPuff: React.FC<{
  x: number;
  y: number;
  idPrefix: string;
  scale?: number;
  opacity?: number;
}> = ({ x, y, idPrefix, scale = 1, opacity = 0.78 }) => {
  const gradId = `${idPrefix}-vsteam`;
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale.toFixed(2)})`} opacity={opacity} pointerEvents="none">
      <defs>
        <radialGradient id={gradId} cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor="#F4F7FC" stopOpacity="0.82" />
          <stop offset="48%" stopColor="#D4DCE6" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#9AA6B5" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="-44" cy="10" rx="58" ry="34" fill={`url(#${gradId})`} />
      <ellipse cx="6" cy="-8" rx="68" ry="44" fill={`url(#${gradId})`} />
      <ellipse cx="52" cy="8" rx="54" ry="32" fill={`url(#${gradId})`} />
    </g>
  );
};
