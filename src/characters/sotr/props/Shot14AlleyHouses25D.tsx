import React from "react";
import { RealisticMultiPaneWindow } from "./Realistic25DArchitecture";

/**
 * True 2.5D District 12 Seam house for the far dead-end alley backdrop:
 *   - Front weathered clapboard facade with horizontal siding seams
 *   - Shaded 2.5D side return wall (20%–28% darker) showing extruded depth
 *   - Overhanging corrugated tin sloped gable roof (front + shaded side plane + steel ribs)
 *   - Weathered brick chimney with soft multi-puff fading smoke clouds
 *   - Reusable recessed `RealisticMultiPaneWindow` + recessed dark doorway & porch post
 */
export const AlleyHouse25D: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  sideW: number;
  flip?: boolean;
  idPrefix: string;
  smokeDrift: number;
  wallTone?: string;
  sideTone?: string;
  roofTone?: string;
  litWindow?: boolean;
}> = ({
  x,
  y,
  w,
  h,
  sideW,
  flip = false,
  idPrefix,
  smokeDrift,
  wallTone = "#3A3431",
  sideTone = "#25201E",
  roofTone = "#282424",
  litWindow = true,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${flip ? -1 : 1}, 1)`}>
    {/* Soft multi-puff fading chimney smoke clouds */}
    <g opacity="0.46" pointerEvents="none">
      {[0, 1, 2, 3].map((p) => (
        <ellipse
          key={p}
          cx={(w * 0.72 + p * 8 + smokeDrift * (0.35 + p * 0.18)).toFixed(1)}
          cy={(-14 - p * 12).toFixed(1)}
          rx={(7 + p * 6.0).toFixed(1)}
          ry={(4.0 + p * 2.8).toFixed(1)}
          fill="#9B9A9E"
          opacity={(0.42 - p * 0.08).toFixed(2)}
        />
      ))}
    </g>

    {/* Weathered brick chimney + cap */}
    <rect x={w * 0.66} y="-14" width="11" height="24" fill="#4B2F27" stroke="#1B100D" strokeWidth="1.0" />
    <polygon points={`${w * 0.66 + 11},-14 ${w * 0.66 + 15},-11 ${w * 0.66 + 15},10 ${w * 0.66 + 11},10`} fill="#321F19" />
    <rect x={w * 0.66 - 1.5} y="-16" width="14" height="3.2" fill="#2E1D17" stroke="#120B08" strokeWidth="0.8" />

    {/* Shaded 2.5D side return wall (20-28% darker) */}
    <polygon
      points={`${w},18 ${w + sideW},26 ${w + sideW},${18 + h} ${w},${18 + h}`}
      fill={sideTone}
      stroke="#141110"
      strokeWidth="1.1"
    />
    {/* Subtle side clapboard seams */}
    {Array.from({ length: Math.floor(h / 9) }).map((_, i) => (
      <line
        key={`sc-${i}`}
        x1={w}
        y1={24 + i * 9}
        x2={w + sideW}
        y2={31 + i * 9}
        stroke="#130F0E"
        strokeWidth="0.7"
        opacity="0.52"
      />
    ))}

    {/* Front weathered clapboard facade */}
    <rect x="0" y="18" width={w} height={h} fill={wallTone} stroke="#171412" strokeWidth="1.2" />
    {Array.from({ length: Math.floor(h / 8) }).map((_, i) => (
      <line
        key={`fc-${i}`}
        x1="0"
        y1={25 + i * 8}
        x2={w}
        y2={25 + i * 8}
        stroke="#1B1715"
        strokeWidth="0.7"
        opacity="0.48"
      />
    ))}
    {/* Corner trim post highlighting the 2.5D fold edge */}
    <rect x={w - 3} y="18" width="3.5" height={h} fill="#1F1B19" opacity="0.65" />

    {/* Under-eave cast shadow band on facade */}
    <rect x="0" y="18" width={w} height="7" fill="#0B0908" opacity="0.42" />

    {/* Overhanging corrugated tin sloped gable roof (front + shaded side plane) */}
    <polygon points={`-7,20 ${w * 0.5},-6 ${w + 6},20`} fill={roofTone} stroke="#120F0E" strokeWidth="1.2" />
    <polygon
      points={`${w * 0.5},-6 ${w + 6},20 ${w + sideW + 4},28 ${w * 0.5 + sideW * 0.85},1`}
      fill="#1B1818"
      stroke="#0E0C0C"
      strokeWidth="1.1"
    />
    {/* Corrugated steel roof ribs */}
    {[0.2, 0.4, 0.6, 0.8].map((f) => (
      <line
        key={f}
        x1={w * 0.5 + (w * 0.5 + 4) * f}
        y1={-5 + 24 * f}
        x2={w * 0.5 + sideW * 0.82 + (w * 0.5 + 4) * f}
        y2={2 + 25 * f}
        stroke="#3D3836"
        strokeWidth="0.85"
        opacity="0.62"
      />
    ))}
    {/* Crisp 2.5D roof ridge cap & left gable moonlight edge */}
    <line
      x1={w * 0.5}
      y1="-6"
      x2={w * 0.5 + sideW * 0.85}
      y2="1"
      stroke="#5C5654"
      strokeWidth="1.4"
      opacity="0.68"
    />
    <line x1="-7" y1="20" x2={w * 0.5} y2="-6" stroke="#6E6662" strokeWidth="1.1" opacity="0.52" />

    {/* Recessed 2.5D multi-pane glowing window */}
    <RealisticMultiPaneWindow
      x={w * 0.16}
      y={18 + h * 0.22}
      w={Math.max(18, Math.round(w * 0.34))}
      h={Math.max(22, Math.round(h * 0.28))}
      idPrefix={`${idPrefix}-hw`}
      variant={litWindow ? "warm" : "dusk"}
      cols={2}
      rows={2}
      curtains
      frameColor="#28211C"
      sillColor="#5E564E"
    />

    {/* Recessed doorway & tiny timber porch overhang */}
    <rect x={w * 0.58} y={18 + h - 30} width="16" height="30" fill="#18120F" stroke="#100C09" strokeWidth="1.0" />
    <line x1={w * 0.54} y1={18 + h - 34} x2={w * 0.94} y2={18 + h - 34} stroke="#231B16" strokeWidth="3.0" />
    <line x1={w * 0.92} y1={18 + h - 34} x2={w * 0.92} y2={18 + h} stroke="#32261E" strokeWidth="2.0" />
  </g>
);

/**
 * True 2.5D foreground weathered wooden crate (top + front + shaded side planes + iron nails).
 */
export const ForegroundCrate25D: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  d?: number;
}> = ({ x, y, w = 88, h = 58, d = 26 }) => (
  <g transform={`translate(${x}, ${y})`}>
    {/* Top plank lid in perspective */}
    <polygon
      points={`0,0 ${d},${-d * 0.58} ${w + d},${-d * 0.58} ${w},0`}
      fill="#4D392B"
      stroke="#140E0A"
      strokeWidth="1.3"
    />
    <line x1={d * 0.5} y1={-d * 0.29} x2={w + d * 0.5} y2={-d * 0.29} stroke="#261B13" strokeWidth="0.9" opacity="0.65" />
    {/* Shaded right side return */}
    <polygon
      points={`${w},0 ${w + d},${-d * 0.58} ${w + d},${h - d * 0.58} ${w},${h}`}
      fill="#261B14"
      stroke="#120C08"
      strokeWidth="1.2"
    />
    {/* Front slatted crate face */}
    <rect x="0" y="0" width={w} height={h} fill="#3B2B20" stroke="#140E0A" strokeWidth="1.3" />
    <line x1="0" y1={h * 0.34} x2={w} y2={h * 0.34} stroke="#1B130D" strokeWidth="1.1" />
    <line x1="0" y1={h * 0.67} x2={w} y2={h * 0.67} stroke="#1B130D" strokeWidth="1.1" />
    {/* Corner framing battens + iron nails */}
    <rect x="2" y="2" width="7" height={h - 4} fill="#4E3A2B" stroke="#1A120D" strokeWidth="0.9" />
    <rect x={w - 9} y="2" width="7" height={h - 4} fill="#433124" stroke="#1A120D" strokeWidth="0.9" />
    {[10, h - 10].map((ny) => (
      <g key={ny} fill="#141315">
        <circle cx="5.5" cy={ny} r="1.4" />
        <circle cx={w - 5.5} cy={ny} r="1.4" />
      </g>
    ))}
  </g>
);

/**
 * True 2.5D foreground oak barrel rim (curved staves, elliptical top deck, iron hoops).
 */
export const ForegroundBarrel25D: React.FC<{
  x: number;
  y: number;
  rx?: number;
  ry?: number;
  h?: number;
}> = ({ x, y, rx = 46, ry = 13, h = 68 }) => (
  <g transform={`translate(${x}, ${y})`}>
    {/* Tapered barrel cylinder body */}
    <path
      d={`M${-rx},0 Q${-rx - 9},${h * 0.5} ${-rx + 3},${h} L${rx - 3},${h} Q${rx + 9},${h * 0.5} ${rx},0 Z`}
      fill="#3B291D"
      stroke="#140D08"
      strokeWidth="1.4"
    />
    {/* Curved vertical oak staves */}
    {[-0.65, -0.32, 0, 0.32, 0.65].map((f) => (
      <path
        key={f}
        d={`M${(rx * f).toFixed(1)},${ry * 0.6} Q${((rx + 8) * f).toFixed(1)},${h * 0.5} ${((rx - 3) * f).toFixed(1)},${h}`}
        fill="none"
        stroke="#1C130C"
        strokeWidth="1.0"
        opacity="0.7"
      />
    ))}
    {/* Rusted iron hoops following barrel curvature */}
    <path d={`M${-rx - 3},${h * 0.24} Q0,${h * 0.24 + ry * 0.9} ${rx + 3},${h * 0.24}`} fill="none" stroke="#282A2E" strokeWidth="5.2" />
    <path d={`M${-rx - 5},${h * 0.66} Q0,${h * 0.66 + ry * 0.9} ${rx + 5},${h * 0.66}`} fill="none" stroke="#222428" strokeWidth="5.5" />
    {/* Recessed wooden barrel top rim */}
    <ellipse cx="0" cy="0" rx={rx} ry={ry} fill="#57402F" stroke="#160F0A" strokeWidth="1.4" />
    <ellipse cx="0" cy="1.2" rx={rx - 6} ry={ry - 4} fill="#36261B" stroke="#1D140E" strokeWidth="1.0" />
    <line x1={-rx + 10} y1="-2" x2={rx - 10} y2="-2" stroke="#1D140E" strokeWidth="0.8" opacity="0.65" />
    <line x1={-rx + 12} y1="4" x2={rx - 12} y2="4" stroke="#1D140E" strokeWidth="0.8" opacity="0.65" />
  </g>
);
