import React from "react";
import { type Shot7FrameState } from "../../logic/sotrShot7State";

interface Shot7SeamBackdropProps {
  idPrefix: string;
  frame: Shot7FrameState;
  showShacks: boolean;
  showSmoke: boolean;
}

/**
 * Reusable 2.5D perspective sagging clapboard Seam house with receding shaded side wall,
 * 3D pitched corrugated rusted-iron roof, stone foundation, crooked brick chimney with flue pot,
 * recessed oil-lamp or boarded windows, front porch stoop, and stacked woodpile.
 */
export const SeamClapboardShack: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  tiltDeg?: number;
  idPrefix: string;
  flip?: boolean;
  litWindow?: boolean;
}> = ({ x, y, w, h, tiltDeg = 0, idPrefix, flip = false, litWindow = false }) => {
  const depthX = Math.round(w * 0.28);
  const depthY = Math.round(-h * 0.14);
  const peakX = w * 0.5;
  const peakY = -h * 0.34;
  const eaveRightX = w + 7;
  const eaveRightY = 5;

  return (
    <g transform={`translate(${x}, ${y}) rotate(${tiltDeg}) scale(${flip ? -1 : 1}, 1)`}>
      {/* Ground ambient occlusion cast shadow beneath 2.5D shack */}
      <polygon points={`-4,${h + 4} ${w + depthX + 6},${h + depthY + 6} ${w + 2},${h + 10} -8,${h + 9}`} fill="#0C0D12" opacity="0.45" />

      {/* Crooked 2.5D brick chimney rising behind right roof slope */}
      <g>
        <rect x={w * 0.66} y={peakY - 12} width="13" height={h * 0.44} fill="#52362D" stroke="#18110F" strokeWidth="1.2" />
        <polygon
          points={`${w * 0.66 + 13},${peakY - 12} ${w * 0.66 + 20},${peakY - 16} ${w * 0.66 + 20},${peakY + h * 0.32} ${w * 0.66 + 13},${peakY + h * 0.44 - 12}`}
          fill="#2D1C18"
          stroke="#18110F"
          strokeWidth="1.1"
        />
        <polygon
          points={`${w * 0.66 - 2},${peakY - 12} ${w * 0.66 + 15},${peakY - 12} ${w * 0.66 + 22},${peakY - 17} ${w * 0.66 + 5},${peakY - 17}`}
          fill="#6E4A3E"
          stroke="#18110F"
          strokeWidth="1"
        />
        <rect x={w * 0.66 + 3} y={peakY - 22} width="7" height="6" rx="1" fill="#3D2A24" stroke="#140E0C" strokeWidth="1" />
      </g>

      {/* RECEDING 2.5D PERSPECTIVE SIDE WALL (darker shadow side) */}
      <polygon
        points={`${w},0 ${w + depthX},${depthY} ${w + depthX},${h + depthY} ${w},${h}`}
        fill="#241E1B"
        stroke="#130F0E"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Perspective-angled horizontal clapboard lines on side wall */}
      {Array.from({ length: Math.floor(h / 9) }).map((_, i) => {
        const yy = i * 9 + 6;
        return (
          <line
            key={`s-${i}`}
            x1={w}
            y1={yy}
            x2={w + depthX}
            y2={yy + depthY}
            stroke="#120E0D"
            strokeWidth="0.9"
            opacity="0.65"
          />
        );
      })}
      {/* Stone foundation footing along receding side wall */}
      <polygon
        points={`${w},${h - 10} ${w + depthX},${h + depthY - 10} ${w + depthX},${h + depthY} ${w},${h}`}
        fill="#323136"
        stroke="#141315"
        strokeWidth="1"
      />
      {/* Small shuttered side wall window in perspective */}
      <polygon
        points={`${w + depthX * 0.3},${h * 0.34 + depthY * 0.3} ${w + depthX * 0.72},${h * 0.34 + depthY * 0.72} ${w + depthX * 0.72},${h * 0.56 + depthY * 0.72} ${w + depthX * 0.3},${h * 0.56 + depthY * 0.3}`}
        fill={litWindow ? "#6E4F27" : "#181A20"}
        stroke="#14100E"
        strokeWidth="1.1"
      />

      {/* FRONT GABLE FACADE with vertical clapboard triangle peak */}
      <polygon
        points={`0,0 ${peakX},${peakY} ${w},0 ${w},${h} 0,${h}`}
        fill={`url(#${idPrefix}-wood)`}
        stroke="#16110F"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Corner vertical wooden trim boards */}
      <rect x="0" y="0" width="4" height={h} fill="#382F29" opacity="0.82" />
      <rect x={w - 4} y="0" width="4" height={h} fill="#2A221E" opacity="0.85" />
      {/* Weathered front horizontal clapboard siding planks */}
      {Array.from({ length: Math.floor(h / 7) }).map((_, i) => (
        <line
          key={`f-${i}`}
          x1="2"
          y1={i * 7 + 5}
          x2={w - 2}
          y2={i * 7 + 5 + (i % 2 === 0 ? 0.5 : -0.4)}
          stroke="#1C1613"
          strokeWidth="0.9"
          opacity="0.58"
        />
      ))}
      {/* Subtle vertical wood grain shadow streaks */}
      <rect x="10" y="6" width="5" height={h - 16} fill="#140F0D" opacity="0.14" />
      <rect x={w * 0.44} y="8" width="6" height={h - 18} fill="#140F0D" opacity="0.12" />
      {/* Stone front foundation strip */}
      <rect x="0" y={h - 9} width={w} height="9" fill="#3D3C42" stroke="#18171A" strokeWidth="1.2" />
      {Array.from({ length: Math.floor(w / 14) }).map((_, i) => (
        <line key={`st-${i}`} x1={i * 14 + 6} y1={h - 9} x2={i * 14 + 6} y2={h} stroke="#222126" strokeWidth="1" />
      ))}
      {/* Small gable attic vent louver */}
      <rect x={peakX - 7} y={peakY * 0.36} width="14" height="10" rx="1" fill="#1E1A18" stroke="#120E0D" strokeWidth="1.1" />
      <line x1={peakX - 5} y1={peakY * 0.36 + 3.5} x2={peakX + 5} y2={peakY * 0.36 + 3.5} stroke="#473C35" strokeWidth="1" />
      <line x1={peakX - 5} y1={peakY * 0.36 + 6.8} x2={peakX + 5} y2={peakY * 0.36 + 6.8} stroke="#473C35" strokeWidth="1" />

      {/* 3D PITCHED CORRUGATED RUSTED-IRON ROOF (side receding plane + front overhang eaves) */}
      <polygon
        points={`${peakX},${peakY} ${peakX + depthX},${peakY + depthY} ${w + depthX + 7},${eaveRightY + depthY} ${eaveRightX},${eaveRightY}`}
        fill={`url(#${idPrefix}-rust)`}
        stroke="#1A110E"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Corrugated sheet metal seam ribs receding across the roof slope */}
      {Array.from({ length: 8 }).map((_, i) => {
        const t = (i + 0.5) / 8;
        const x1 = peakX + (eaveRightX - peakX) * t;
        const y1 = peakY + (eaveRightY - peakY) * t;
        return (
          <line
            key={`rib-${i}`}
            x1={x1}
            y1={y1}
            x2={x1 + depthX}
            y2={y1 + depthY}
            stroke="#2E1A14"
            strokeWidth="1.1"
            opacity="0.58"
          />
        );
      })}
      {/* Left front roof overhang fascia & ridge cap */}
      <polygon
        points={`-8,5 ${peakX},${peakY} ${peakX + depthX},${peakY + depthY} ${peakX + depthX - 5},${peakY + depthY - 4} ${peakX},${peakY - 4} -10,0`}
        fill="#593529"
        stroke="#160F0D"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <polygon
        points={`-8,5 ${peakX},${peakY - 1} ${peakX + 4},${peakY + 4} -5,9`}
        fill="#291A15"
        stroke="#140D0B"
        strokeWidth="1.2"
      />
      {/* Drooping metal gutter downspout along front right corner */}
      <rect x={w - 3} y="4" width="4.5" height={h - 6} fill="#363231" stroke="#141110" strokeWidth="0.9" />

      {/* RECESSED 2.5D FRONT WINDOW with timber sill & mullions or crossed planks */}
      <g transform={`translate(${w * 0.16}, ${h * 0.25})`}>
        <rect x="-3" y="-3" width="26" height="28" rx="1" fill="#2A211C" stroke="#140F0D" strokeWidth="1.2" />
        <rect width="20" height="22" fill={litWindow ? "#A87738" : "#1B1E24"} stroke="#16110E" strokeWidth="1.2" />
        {litWindow ? (
          <>
            <polygon points="0,0 20,0 20,8 0,14" fill="#FFD180" opacity="0.22" />
            <line x1="10" y1="0" x2="10" y2="22" stroke="#2B1E14" strokeWidth="1.6" />
            <line x1="0" y1="11" x2="20" y2="11" stroke="#2B1E14" strokeWidth="1.6" />
          </>
        ) : (
          <>
            <line x1="-2" y1="6" x2="22" y2="9" stroke="#4F3C2C" strokeWidth="3.4" />
            <line x1="-2" y1="16" x2="22" y2="14" stroke="#3D2E22" strokeWidth="3.2" />
          </>
        )}
        {/* Thick protruding wooden sill */}
        <rect x="-4" y="21" width="28" height="4" rx="1" fill="#544438" stroke="#140F0D" strokeWidth="1" />
      </g>

      {/* Recessed sagging wooden plank door + iron hinges + front stoop step */}
      <g transform={`translate(${w * 0.54}, ${h * 0.4})`}>
        <rect x="-2" y="-2" width="25" height={h * 0.6} fill="#1E1613" />
        <rect width="21" height={h * 0.56} fill="#362820" stroke="#140E0C" strokeWidth="1.2" />
        <line x1="7" y1="0" x2="7" y2={h * 0.56} stroke="#1E1612" strokeWidth="0.9" />
        <line x1="14" y1="0" x2="14" y2={h * 0.56} stroke="#1E1612" strokeWidth="0.9" />
        <circle cx="17" cy={h * 0.28} r="1.6" fill="#8C7B63" />
        {/* Wooden porch stoop step in 2.5D */}
        <polygon points={`-4,${h * 0.56} 25,${h * 0.56} 28,${h * 0.56 + 6} -7,${h * 0.56 + 6}`} fill="#4F4035" stroke="#140F0C" strokeWidth="1.1" />
      </g>

      {/* Tiny stacked coal barrel / firewood pile beside foundation */}
      <g transform={`translate(10, ${h - 14})`}>
        <rect x="0" y="0" width="12" height="14" rx="2" fill="#3B312B" stroke="#14100D" strokeWidth="1" />
        <line x1="0" y1="4" x2="12" y2="4" stroke="#1C1614" strokeWidth="1" />
        <line x1="0" y1="10" x2="12" y2="10" stroke="#1C1614" strokeWidth="1" />
      </g>
    </g>
  );
};

/**
 * Layer 4 — Overcast District 12 Seam townscape: Appalachian ridges, distant mine headframe,
 * 2.5D sagging clapboard shacks with rusted corrugated roofs, crooked smoking brick chimneys,
 * telegraph poles & drooping power lines, and the 2.5D weathered brick broadcast building wall.
 */
export const Shot7SeamBackdrop: React.FC<Shot7SeamBackdropProps> = ({
  idPrefix,
  frame,
  showShacks,
  showSmoke,
}) => {
  const drift = frame.smokeDrift;

  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B222B" />
          <stop offset="46%" stopColor="#323C4A" />
          <stop offset="82%" stopColor="#464E59" />
          <stop offset="100%" stopColor="#262930" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-wood`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#594E45" />
          <stop offset="100%" stopColor="#2E2723" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-rust`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#75493A" />
          <stop offset="52%" stopColor="#4A2E26" />
          <stop offset="100%" stopColor="#2E1E1A" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-brick`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#52312B" />
          <stop offset="55%" stopColor="#3B221E" />
          <stop offset="100%" stopColor="#211413" />
        </linearGradient>
        <pattern id={`${idPrefix}-brick-pat`} width="32" height="16" patternUnits="userSpaceOnUse">
          <rect width="32" height="16" fill="#472823" />
          <rect x="1" y="1" width="14" height="6" fill="#5C342D" opacity="0.72" />
          <rect x="17" y="1" width="14" height="6" fill="#4F2D27" opacity="0.65" />
          <rect x="-7" y="9" width="14" height="6" fill="#522F28" opacity="0.68" />
          <rect x="9" y="9" width="14" height="6" fill="#633830" opacity="0.62" />
          <rect x="25" y="9" width="14" height="6" fill="#4A2A24" opacity="0.7" />
        </pattern>
      </defs>

      {/* Overcast Ash-Blue Seam Dusk Sky */}
      <rect width="686" height="386" fill={`url(#${idPrefix}-sky)`} />

      {/* Distant Appalachian Coal Ridges & Mine Headframe Tower */}
      <path
        d="M0,174 Q94,132 184,154 Q282,118 394,148 Q514,112 612,146 L686,136 L686,260 L0,260 Z"
        fill="#262C36"
        opacity="0.9"
      />
      <g transform="translate(86, 98)" opacity="0.78">
        <line x1="0" y1="62" x2="10" y2="8" stroke="#181C22" strokeWidth="3.2" />
        <line x1="22" y1="62" x2="12" y2="8" stroke="#181C22" strokeWidth="3.2" />
        <line x1="2" y1="42" x2="20" y2="42" stroke="#181C22" strokeWidth="2" />
        <line x1="5" y1="24" x2="17" y2="24" stroke="#181C22" strokeWidth="2" />
        <circle cx="11" cy="7" r="7" fill="none" stroke="#181C22" strokeWidth="2.4" />
        <rect x="-42" y="18" width="12" height="44" fill="#20252E" />
        <rect x="-24" y="28" width="9" height="34" fill="#1C2029" />
      </g>

      {/* Animated drifting coal chimney smoke ribbons across overcast sky */}
      {showSmoke && (
        <g pointerEvents="none" opacity="0.34">
          {[
            { bx: 68, by: 96, s: 1.0 },
            { bx: 158, by: 122, s: 0.85 },
            { bx: 598, by: 112, s: 0.95 },
            { bx: 642, by: 90, s: 0.78 },
          ].map((plume, idx) => (
            <g key={idx}>
              {[0, 1, 2, 3].map((p) => {
                const cx = plume.bx + drift * (0.45 + p * 0.25) + p * 18;
                const cy = plume.by - p * 16 - Math.sin(frame.progress * Math.PI * 2 + p + idx) * 4;
                return (
                  <ellipse
                    key={p}
                    cx={cx}
                    cy={cy}
                    rx={(14 + p * 10) * plume.s}
                    ry={(6 + p * 4.5) * plume.s}
                    fill="#9AA4B2"
                    opacity={(0.46 - p * 0.09).toFixed(2)}
                  />
                );
              })}
            </g>
          ))}
        </g>
      )}

      {/* 2.5D Sagging Clapboard Houses flanking left & right edges */}
      {showShacks && (
        <g>
          <SeamClapboardShack x={-16} y={142} w={100} h={98} tiltDeg={-1.4} idPrefix={idPrefix} litWindow />
          <SeamClapboardShack x={74} y={160} w={76} h={84} tiltDeg={1.2} idPrefix={idPrefix} />
          <SeamClapboardShack x={608} y={158} w={78} h={86} tiltDeg={-1.3} idPrefix={idPrefix} flip litWindow />
          <SeamClapboardShack x={700} y={136} w={100} h={104} tiltDeg={1.5} idPrefix={idPrefix} flip />
        </g>
      )}

      {/* Central 2.5D Weathered District 12 Red-Brick Broadcast Building Wall */}
      <g transform="translate(174, 34)">
        {/* Darker recessed perspective side walls giving building real 2.5D mass */}
        <polygon points="0,0 -18,12 -18,242 0,248" fill="#2A1715" stroke="#140C0B" strokeWidth="1.6" />
        <polygon points="338,0 356,12 356,242 338,248" fill="#241312" stroke="#140C0B" strokeWidth="1.6" />
        {/* Main front weathered brick facade */}
        <rect width="338" height="248" fill={`url(#${idPrefix}-brick-pat)`} stroke="#1B100F" strokeWidth="2.4" />
        <rect width="338" height="248" fill={`url(#${idPrefix}-brick)`} opacity="0.58" />
        {/* Cracked 2.5D concrete coping ledge & cornice return */}
        <polygon points="-10,-8 348,-8 358,2 344,6 -6,6 -20,2" fill="#4E5057" stroke="#18191C" strokeWidth="1.5" />
        <rect x="-5" y="6" width="348" height="5" fill="#2A2B2E" />
        {/* Vertical rusted iron gutter drainpipe & brackets */}
        <rect x="8" y="6" width="7" height="240" fill="#2E2624" stroke="#120E0D" strokeWidth="1" />
        <rect x="6" y="42" width="11" height="4" fill="#5C3B2E" />
        <rect x="6" y="138" width="11" height="4" fill="#5C3B2E" />
        {/* Concrete base plinth curb */}
        <rect x="-4" y="228" width="346" height="20" fill="#323034" stroke="#171618" strokeWidth="1.4" />
        {/* Soot staining & rainwater streak patches */}
        <ellipse cx="76" cy="212" rx="48" ry="26" fill="#171211" opacity="0.3" />
        <ellipse cx="268" cy="204" rx="44" ry="28" fill="#171211" opacity="0.28" />
        <rect x="28" y="10" width="8" height="110" fill="#140E0D" opacity="0.24" />
        <rect x="298" y="10" width="12" height="128" fill="#140E0D" opacity="0.22" />
      </g>

      {/* Crooked Wooden Telegraph Poles & Sagging Overhead Power Lines */}
      <g stroke="#1C1818" fill="none">
        <rect x="136" y="64" width="6" height="184" fill="#2B211C" stroke="#14100E" strokeWidth="1" />
        <line x1="122" y1="80" x2="156" y2="78" stroke="#362A24" strokeWidth="3.5" />
        <rect x="544" y="62" width="6" height="186" fill="#2B211C" stroke="#14100E" strokeWidth="1" />
        <line x1="530" y1="78" x2="564" y2="80" stroke="#362A24" strokeWidth="3.5" />
        {/* Drooping lines sweeping across ash sky */}
        <path d="M-8,88 Q68,108 139,80 Q343,104 547,79 Q620,104 694,84" strokeWidth="1.2" opacity="0.7" />
        <path d="M-8,102 Q72,118 139,86 Q343,114 547,85 Q618,114 694,96" strokeWidth="1.0" opacity="0.58" />
      </g>

      {/* Muddy Cinder-Packed District 12 Square Ground */}
      <rect x="0" y="236" width="686" height="150" fill="#232022" />
      <rect x="0" y="236" width="686" height="20" fill="#1A181A" opacity="0.6" />
    </g>
  );
};
