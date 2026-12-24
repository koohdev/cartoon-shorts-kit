import React from "react";
import { type Shot8FrameState } from "../../logic/sotrShot8State";

interface Shot8JusticeBackdropProps {
  idPrefix: string;
  frame: Shot8FrameState;
  showWarmWindows: boolean;
}

/**
 * Reusable arched Justice Building window glowing warmly inside against overcast gloom.
 */
export const JusticeWarmArchWindow: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  idPrefix: string;
  lit: boolean;
}> = ({ x, y, w = 44, h = 84, idPrefix, lit }) => {
  const hw = w / 2;
  const archR = hw;
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Warm golden halo radiating onto brick surround */}
      {lit && <ellipse cx="0" cy={h * 0.35} rx={w * 0.95} ry={h * 0.62} fill="#FFB94D" opacity="0.16" />}
      {/* Recessed stone voussoir arch surround */}
      <path
        d={`M${-hw - 5},${h} L${-hw - 5},${archR} A${archR + 5},${archR + 5} 0 0,1 ${hw + 5},${archR} L${hw + 5},${h} Z`}
        fill="#6F685F"
        stroke="#211C19"
        strokeWidth="1.6"
      />
      {/* Keystone block crowning arch */}
      <polygon points="-6,-6 6,-6 4,6 -4,6" fill="#999186" stroke="#241F1B" strokeWidth="1" />
      {/* Window pane glass */}
      <path
        d={`M${-hw},${h} L${-hw},${archR} A${archR},${archR} 0 0,1 ${hw},${archR} L${hw},${h} Z`}
        fill={lit ? `url(#${idPrefix}-warm-win)` : "#1D2631"}
        stroke="#241A16"
        strokeWidth="1.8"
      />
      {/* Interior mullion grid + soft chandelier silhouette */}
      {lit && (
        <g opacity="0.34">
          <ellipse cx="0" cy={archR * 1.15} rx={w * 0.24} ry="6" fill="#FFF3C4" />
          <line x1="0" y1="6" x2="0" y2={archR * 1.05} stroke="#5E3814" strokeWidth="1.5" />
        </g>
      )}
      <line x1="0" y1="2" x2="0" y2={h} stroke="#2A211B" strokeWidth="2.4" />
      <line x1={-hw} y1={archR} x2={hw} y2={archR} stroke="#2A211B" strokeWidth="2.4" />
      <line x1={-hw} y1={h * 0.56} x2={hw} y2={h * 0.56} stroke="#2A211B" strokeWidth="2.0" />
      <line x1={-hw} y1={h * 0.78} x2={hw} y2={h * 0.78} stroke="#2A211B" strokeWidth="2.0" />
      {/* Subtle diagonal overcast reflection */}
      <polygon
        points={`${-hw + 4},${archR} ${-hw + 14},${archR - 10} ${-hw + 18},${h - 6} ${-hw + 8},${h - 6}`}
        fill="#FFFFFF"
        opacity="0.11"
      />
      {/* Thick protruding limestone window sill */}
      <rect x={-hw - 7} y={h} width={w + 14} height="8" rx="1" fill="#8C857A" stroke="#24201C" strokeWidth="1.3" />
    </g>
  );
};

/**
 * True 2.5D flanking District 12 brick townhouse framing either edge beyond the Justice Building.
 */
const FlankingTownhouse25D: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  idPrefix: string;
  flip?: boolean;
  lit?: boolean;
}> = ({ x, y, w, h, idPrefix, flip = false, lit = true }) => {
  const dx = Math.round(w * 0.30);
  const dy = Math.round(-h * 0.14);
  const peakX = w * 0.5;
  const peakY = -h * 0.34;
  return (
    <g transform={`translate(${x + (flip ? w : 0)}, ${y}) scale(${flip ? -1 : 1}, 1)`}>
      {/* Ground contact shadow */}
      <polygon points={`-4,${h + 4} ${w + dx + 8},${h + dy + 6} ${w + 2},${h + 10} -8,${h + 9}`} fill="#0C0D12" opacity="0.45" />
      {/* 2.5D brick chimney */}
      <rect x={w * 0.65} y={peakY - 14} width="13" height={h * 0.44} fill="#52352D" stroke="#18100E" strokeWidth="1.2" />
      <polygon
        points={`${w * 0.65 + 13},${peakY - 14} ${w * 0.65 + 20},${peakY - 18} ${w * 0.65 + 20},${peakY + h * 0.28} ${w * 0.65 + 13},${peakY + h * 0.44 - 14}`}
        fill="#2B1B17"
        stroke="#140E0C"
        strokeWidth="1.1"
      />
      <polygon
        points={`${w * 0.65 - 2},${peakY - 14} ${w * 0.65 + 15},${peakY - 14} ${w * 0.65 + 22},${peakY - 18.5} ${w * 0.65 + 5},${peakY - 18.5}`}
        fill="#6D493D"
        stroke="#160F0D"
        strokeWidth="1"
      />
      {/* Receding shaded side wall */}
      <polygon points={`${w},0 ${w + dx},${dy} ${w + dx},${h + dy} ${w},${h}`} fill="#2A1F1D" stroke="#130E0D" strokeWidth="1.4" />
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={i} x1={w} y1={i * 14 + 10} x2={w + dx} y2={i * 14 + 10 + dy} stroke="#140F0E" strokeWidth="0.9" opacity="0.55" />
      ))}
      <polygon
        points={`${w + dx * 0.28},${h * 0.28 + dy * 0.28} ${w + dx * 0.72},${h * 0.28 + dy * 0.72} ${w + dx * 0.72},${h * 0.50 + dy * 0.72} ${w + dx * 0.28},${h * 0.50 + dy * 0.28}`}
        fill={lit ? "#825A2A" : "#1B222C"}
        stroke="#140F0E"
        strokeWidth="1.1"
      />
      {/* Front gable brick facade sealed flush to peakY */}
      <polygon
        points={`0,0 ${peakX},${peakY} ${w},0 ${w},${h} 0,${h}`}
        fill={`url(#${idPrefix}-brick-pat)`}
        stroke="#18100F"
        strokeWidth="1.5"
      />
      <rect x="0" y={h - 12} width={w} height="12" fill="#474442" stroke="#1E1C1B" strokeWidth="1.2" />
      {/* 3D pitched slate roof slope & overhang fascia */}
      <polygon
        points={`${peakX},${peakY} ${peakX + dx},${peakY + dy} ${w + dx + 7},${4 + dy} ${w + 7},4`}
        fill="#2A2D36"
        stroke="#12141A"
        strokeWidth="1.4"
      />
      {Array.from({ length: 6 }).map((_, i) => {
        const t = (i + 0.5) / 6;
        const x1 = peakX + (w + 7 - peakX) * t;
        const y1 = peakY + (4 - peakY) * t;
        return <line key={i} x1={x1} y1={y1} x2={x1 + dx} y2={y1 + dy} stroke="#14161D" strokeWidth="1.1" opacity="0.58" />;
      })}
      <polygon
        points={`-8,5 ${peakX},${peakY} ${peakX + dx},${peakY + dy} ${peakX + dx - 5},${peakY + dy - 4} ${peakX},${peakY - 4} -10,0`}
        fill="#52372F"
        stroke="#140D0B"
        strokeWidth="1.2"
      />
      <polygon points={`-8,5 ${peakX},${peakY - 1} ${peakX + 3},${peakY + 4} -5,9`} fill="#241916" stroke="#120C0A" strokeWidth="1.1" />
      {/* Recessed window */}
      <g transform={`translate(${w * 0.2}, ${h * 0.26})`}>
        <rect x="-3" y="-3" width="28" height="32" fill="#2A211D" stroke="#140F0E" strokeWidth="1.2" />
        <rect width="22" height="26" fill={lit ? "#B88135" : "#1F2630"} stroke="#16110E" strokeWidth="1.1" />
        <line x1="11" y1="0" x2="11" y2="26" stroke="#241C16" strokeWidth="1.4" />
        <line x1="0" y1="13" x2="22" y2="13" stroke="#241C16" strokeWidth="1.4" />
        <rect x="-4" y="26" width="30" height="4" rx="0.8" fill="#635B54" stroke="#191614" strokeWidth="1" />
      </g>
    </g>
  );
};

/**
 * Layer 4 — Overcast brick District 12 Justice Building facade with warm lit arched windows,
 * fluted limestone pilasters, gold-and-purple Quarter Quell bunting, and flanking 2.5D houses.
 */
export const Shot8JusticeBackdrop: React.FC<Shot8JusticeBackdropProps> = ({
  idPrefix,
  frame,
  showWarmWindows,
}) => {
  const sway = Math.sin(frame.paperFlutter * 0.35) * 2.2 * Math.min(1.4, frame.windGust);

  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3B4350" />
          <stop offset="56%" stopColor="#586170" />
          <stop offset="100%" stopColor="#303640" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-stone`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9A948A" />
          <stop offset="55%" stopColor="#726C64" />
          <stop offset="100%" stopColor="#46423D" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-warm-win`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF0B8" />
          <stop offset="42%" stopColor="#E6A142" />
          <stop offset="100%" stopColor="#8A4B1C" />
        </linearGradient>
        <pattern id={`${idPrefix}-brick-pat`} width="28" height="14" patternUnits="userSpaceOnUse">
          <rect width="28" height="14" fill="#54312B" />
          <rect x="1" y="1" width="12" height="5.5" fill="#693C34" opacity="0.72" />
          <rect x="15" y="1" width="12" height="5.5" fill="#4B2A25" opacity="0.72" />
          <rect x="-6" y="8" width="12" height="5.5" fill="#59332D" opacity="0.7" />
          <rect x="8" y="8" width="12" height="5.5" fill="#6E4037" opacity="0.64" />
          <rect x="22" y="8" width="12" height="5.5" fill="#4E2B26" opacity="0.68" />
        </pattern>
      </defs>

      {/* Extended overcast background so whip-pan never exposes edges */}
      <rect x="-260" y="-40" width="1206" height="470" fill={`url(#${idPrefix}-sky)`} />

      {/* Distant overcast Appalachian ridges behind flanking houses */}
      <path
        d="M-260,128 Q-80,82 88,118 Q260,72 440,114 Q620,68 780,108 L960,92 L960,260 L-260,260 Z"
        fill="#323945"
        opacity="0.72"
      />

      {/* True 2.5D flanking District 12 houses framing both wide edges & sweeping during whip-pan */}
      <FlankingTownhouse25D x={-72} y={108} w={98} h={146} idPrefix={idPrefix} lit={showWarmWindows} />
      <FlankingTownhouse25D x={660} y={106} w={98} h={148} idPrefix={idPrefix} flip lit={showWarmWindows} />
      {/* Outer continuation row so extreme whip-pan corners stay packed */}
      <FlankingTownhouse25D x={-172} y={118} w={98} h={138} idPrefix={idPrefix} lit={false} />
      <FlankingTownhouse25D x={760} y={118} w={98} h={138} idPrefix={idPrefix} flip lit={false} />

      {/* Main Overcast Brick Justice Building Facade with 2.5D receding side return walls */}
      <g>
        <polygon points="24,26 0,42 0,264 24,266" fill="#2D1917" stroke="#180F0E" strokeWidth="1.8" />
        <polygon points="662,26 686,42 686,264 662,266" fill="#261513" stroke="#180F0E" strokeWidth="1.8" />
        <rect x="24" y="26" width="638" height="240" fill={`url(#${idPrefix}-brick-pat)`} stroke="#1F1211" strokeWidth="2.4" />
        <rect x="24" y="26" width="638" height="36" fill="#181010" opacity="0.44" />
        {/* Molded limestone cornice & upper parapet frieze */}
        <rect x="12" y="6" width="662" height="16" fill={`url(#${idPrefix}-stone)`} stroke="#26221F" strokeWidth="1.8" />
        <rect x="18" y="22" width="650" height="10" fill="#4E4942" stroke="#221F1C" strokeWidth="1.2" />

        {/* Row of 6 Arched Warm Lit Interior Windows behind the four crystal bowls */}
        {[82, 186, 291, 395, 500, 604].map((wx, idx) => (
          <JusticeWarmArchWindow
            key={wx}
            x={wx}
            y={54}
            w={54}
            h={106}
            idPrefix={idPrefix}
            lit={showWarmWindows}
          />
        ))}

        {/* Fluted limestone portico pilasters framing windows */}
        {[34, 134, 238, 343, 448, 552, 652].map((px) => (
          <g key={px}>
            <rect x={px - 10} y="32" width="20" height="214" fill={`url(#${idPrefix}-stone)`} stroke="#2A2622" strokeWidth="1.3" />
            <line x1={px - 4} y1="36" x2={px - 4} y2="240" stroke="#46413B" strokeWidth="1.1" opacity="0.56" />
            <line x1={px + 4} y1="36" x2={px + 4} y2="240" stroke="#C4BEB4" strokeWidth="1.0" opacity="0.42" />
            <rect x={px - 14} y="30" width="28" height="9" rx="1" fill="#8C867C" stroke="#26221F" strokeWidth="1" />
          </g>
        ))}

        {/* Subtle gold-and-purple Quarter Quell wind-taut drapes flanking center columns */}
        {[134, 552].map((bx, i) => (
          <g key={bx} transform={`translate(${bx}, 32)`}>
            <polygon
              points={`-18,0 18,0 ${18 + sway * (i === 0 ? 1 : -1)},152 0,136 ${-18 + sway * (i === 0 ? 1 : -1)},152`}
              fill="#4D1F6B"
              stroke="#1C0A29"
              strokeWidth="1.5"
              opacity="0.92"
            />
            <polygon
              points={`-13,0 -7,0 ${-7 + sway * 0.7 * (i === 0 ? 1 : -1)},142 ${-13 + sway * 0.7 * (i === 0 ? 1 : -1)},145`}
              fill="#D9A32A"
              opacity="0.88"
            />
            <polygon
              points={`7,0 13,0 ${13 + sway * 0.7 * (i === 0 ? 1 : -1)},145 ${7 + sway * 0.7 * (i === 0 ? 1 : -1)},142`}
              fill="#D9A32A"
              opacity="0.88"
            />
            <text x="0" y="64" textAnchor="middle" fill="#FFE28F" fontSize="14" fontWeight="800">50</text>
          </g>
        ))}

        {/* Limestone wainscoting band behind stage deck */}
        <rect x="20" y="198" width="646" height="62" fill="#59534B" stroke="#26221F" strokeWidth="1.5" />
      </g>
    </g>
  );
};
