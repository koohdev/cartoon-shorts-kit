import React from "react";
import { type CampLandmarkId } from "../../logic/studioState";
import { pivot } from "../types";

export interface WinterCampTentsProps {
  idPrefix: string;
  animate: boolean;
  onSelectLandmark?: (id: CampLandmarkId) => void;
}

const BUNTING_COLORS = ["#D94336", "#F2B83B", "#2E7D55", "#3C7AB8", "#E67232"];

function quadPoint(
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  t: number
): [number, number] {
  const u = 1 - t;
  return [
    u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
    u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
  ];
}

/**
 * True 2.5D dimensional A-frame winter canvas tents with angled front gables,
 * receding perspective side roof slopes, draped snow blankets along ridge beams,
 * rolled-back entrance flaps casting interior shadows, guy-lines & stakes,
 * festive bunting strands, and shepherd's hook lantern.
 */
export const WinterCampTents: React.FC<WinterCampTentsProps> = ({
  idPrefix,
  animate,
  onSelectLandmark,
}) => {
  const strand1: [[number, number], [number, number], [number, number]] = [
    [134, 166],
    [198, 198],
    [258, 178],
  ];
  const strand2: [[number, number], [number, number], [number, number]] = [
    [258, 178],
    [364, 210],
    [474, 176],
  ];

  const renderPennants = (
    strand: [[number, number], [number, number], [number, number]],
    count: number,
    offset: number
  ) =>
    Array.from({ length: count }, (_, i) => {
      const t = (i + 1) / (count + 1);
      const [px, py] = quadPoint(strand[0], strand[1], strand[2], t);
      const color = BUNTING_COLORS[(i + offset) % BUNTING_COLORS.length];
      return (
        <polygon
          key={`${offset}-${i}`}
          points={`${px - 4.8},${py} ${px + 4.8},${py} ${px},${py + 12.5}`}
          fill={color}
          opacity="0.92"
          className={animate ? "anim-flag" : undefined}
          style={{ ...pivot(px, py), animationDelay: `${(i % 4) * 0.25}s` }}
        />
      );
    });

  return (
    <g
      onClick={() => onSelectLandmark?.("tents")}
      className={onSelectLandmark ? "cursor-pointer" : undefined}
      role={onSelectLandmark ? "button" : undefined}
      aria-label={onSelectLandmark ? "Inspect Patched Canvas Tents" : undefined}
    >
      {/* ==================== 1. RIGHT-BACK 2.5D A-FRAME TENT ==================== */}
      {/* Front gable faces left-front toward fire; receding side roof extends back-right */}
      <g transform="translate(414, 260)">
        {/* Perspective Ground Footprint Shadow */}
        <polygon points="-42,6 16,6 54,-6 6,-12" fill="#13172B" opacity="0.48" />
        {/* Guy-line & stake on receding right */}
        <line x1="48" y1="-8" x2="62" y2="-2" stroke="#2D2736" strokeWidth="1.1" opacity="0.7" />
        <rect x="61" y="-5" width="2.4" height="5" fill="#4A3228" />

        {/* Wooden Ridge Beam protruding slightly at rear */}
        <line x1="-10" y1="-78" x2="26" y2="-84" stroke="#3D2622" strokeWidth="3.6" strokeLinecap="round" />

        {/* 2.5D Receding Right Side Roof Wall (cool moon-shaded depth plane!) */}
        <polygon points="-10,-78 24,-84 52,-6 16,5" fill="#434763" />
        <polygon points="-10,-78 24,-84 52,-6 16,5" fill={`url(#${idPrefix}-canvas)`} />
        {/* Side roof snow overhang */}
        <path
          d="M-10,-78 L24,-84 L38,-48 Q24,-42 14,-52 Q2,-44 -2,-56 Z"
          fill="#B6C6E0"
          opacity="0.92"
        />

        {/* Front Gable Triangular Face (firelit warm left-front plane!) */}
        <polygon points="-38,5 -10,-78 16,5" fill={`url(#${idPrefix}-tent-right)`} />
        <polygon points="-38,5 -10,-78 16,5" fill={`url(#${idPrefix}-canvas)`} />
        {/* Front Gable Snow Eave Cap */}
        <path
          d="M-23,-42 L-10,-78 L3,-40 Q-4,-48 -11,-42 Q-17,-48 -23,-42 Z"
          fill="#CEDBF0"
          opacity="0.95"
        />
        {/* Recessed Dark Interior Doorway & Folded Flaps */}
        <polygon points="-22,5 -10,-42 2,5" fill="#171626" />
        <polygon points="-24,5 -18,5 -10,-42 -14,-34" fill="#C9925A" opacity="0.82" />
        <polygon points="4,5 -2,5 -10,-42 -6,-34" fill="#6F6978" opacity="0.78" />
        {/* Crossed Front Ridge Finial */}
        <line x1="-14" y1="-74" x2="-6" y2="-86" stroke="#3A2422" strokeWidth="2.4" />
        <line x1="-6" y1="-74" x2="-14" y2="-86" stroke="#3A2422" strokeWidth="2.4" />
        {/* Firelit Front Ridge Rim */}
        <line x1="-38" y1="5" x2="-10" y2="-78" stroke="#FFBE66" strokeWidth="1.4" opacity="0.72" />
      </g>

      {/* ==================== 2. CENTER-BACK 2.5D GLOWING A-FRAME TENT ==================== */}
      {/* Front gable faces forward-right toward hearth; receding side wall extends back-left */}
      <g transform="translate(262, 266)">
        {/* Perspective Ground Shadow */}
        <polygon points="-68,-6 -24,6 44,6 10,-12" fill="#13172B" opacity="0.5" />
        {/* Woven Green Entrance Rug in Perspective */}
        <polygon points="-14,5 28,5 36,13 -20,13" fill="#2A5E47" />
        <polygon points="-9,6.5 23,6.5 29,11.5 -13,11.5" fill="#468C68" opacity="0.72" />

        {/* Guy-lines & wooden pegs */}
        <line x1="-62" y1="-6" x2="-76" y2="1" stroke="#2D2736" strokeWidth="1.1" opacity="0.75" />
        <rect x="-78" y="-2" width="2.4" height="5.5" fill="#4A3228" />

        {/* 2.5D Receding Left Side Roof Slope (cool moonlit depth wall!) */}
        <polygon points="-32,-92 8,-86 -24,5 -64,-5" fill="#525775" />
        <polygon points="-32,-92 8,-86 -24,5 -64,-5" fill={`url(#${idPrefix}-canvas)`} />
        {/* Stitched Crimson Patch skewed in 2.5D perspective on side roof! */}
        <polygon points="-46,-36 -28,-33 -34,-16 -52,-19" fill="#9E3B35" opacity="0.88" />
        {/* Side Roof Snow Blanket draping over ridge beam */}
        <path
          d="M-32,-92 L8,-86 L-6,-48 Q-18,-56 -28,-46 Q-38,-56 -48,-46 Z"
          fill="#BCCCE6"
          opacity="0.94"
        />

        {/* Wooden Ridge Beam along top seam */}
        <line x1="-35" y1="-92.5" x2="10" y2="-86" stroke="#3F2722" strokeWidth="3.8" strokeLinecap="round" />

        {/* Front Gable Face (warm firelit canvas triangle!) */}
        <polygon points="-24,5 8,-86 42,5" fill={`url(#${idPrefix}-tent-center)`} />
        <polygon points="-24,5 8,-86 42,5" fill={`url(#${idPrefix}-canvas)`} />
        {/* Front Gable Snow Eave */}
        <path
          d="M-6,-48 L8,-86 L24,-44 Q14,-53 7,-45 Q0,-54 -6,-48 Z"
          fill="#D4E0F4"
          opacity="0.96"
        />
        {/* Stitched Green Patch on Front Gable */}
        <polygon points="18,-26 30,-22 28,-10 16,-14" fill="#3C6B4E" opacity="0.88" />

        {/* Warm Glowing Open Triangular Doorway + Rolled Flaps */}
        <polygon points="-7,5 8,-48 24,5" fill={`url(#${idPrefix}-tent-door-glow)`} />
        {/* Vertical Center Support Pole */}
        <line x1="8" y1="-48" x2="8" y2="5" stroke="#45271E" strokeWidth="2.2" />
        {/* Rolled-Back 2.5D Door Flaps */}
        <polygon points="-10,5 -4,5 8,-48 4,-40" fill="#8C7F78" opacity="0.85" />
        <polygon points="27,5 21,5 8,-48 12,-40" fill="#DE9E5C" opacity="0.88" />
        {/* Crossed Front Apex Poles */}
        <line x1="3" y1="-82" x2="13" y2="-97" stroke="#3F2722" strokeWidth="2.8" />
        <line x1="13" y1="-82" x2="3" y2="-97" stroke="#3F2722" strokeWidth="2.8" />
        {/* Warm Campfire Rim along Right Edge */}
        <line x1="8" y1="-86" x2="42" y2="5" stroke="#FFC46E" strokeWidth="1.6" opacity="0.76" />
      </g>

      {/* ==================== 3. HERO LEFT 2.5D A-FRAME PAVILION TENT ==================== */}
      {/* Large foreground tent: deep receding left roof wall + bold warm firelit front gable */}
      <g transform="translate(116, 294)">
        {/* Perspective Ground Shadow */}
        <polygon points="-98,-12 -28,6 68,6 22,-18" fill="#12162A" opacity="0.54" />
        {/* Woven Crimson Rug in Perspective */}
        <polygon points="-12,4 46,4 58,16 -24,16" fill="#8C2A2E" />
        <polygon points="-6,6 40,6 49,13 -15,13" fill="#C94E3E" opacity="0.78" />

        {/* Guy-lines & Stakes */}
        <line x1="-88" y1="-10" x2="-104" y2="2" stroke="#2D2736" strokeWidth="1.4" opacity="0.78" />
        <rect x="-106" y="-1" width="3" height="6.5" fill="#4A3228" />

        {/* 2.5D Receding Left Side Roof Wall (deep twilight blue-khaki depth plane!) */}
        <polygon points="-46,-132 18,-124 -28,5 -92,-10" fill="#474F6E" />
        <polygon points="-46,-132 18,-124 -28,5 -92,-10" fill={`url(#${idPrefix}-canvas)`} />
        {/* Subtle depth shadow under snow overhang */}
        <polygon points="-46,-132 18,-124 4,-80 -62,-88" fill="#2A314C" opacity="0.34" />
        {/* Stitched Crimson Patch skewed in 2.5D perspective along receding roof wall */}
        <polygon points="-66,-56 -40,-51 -48,-26 -74,-31" fill="#A63B34" opacity="0.9" />
        <polyline
          points="-66,-56 -40,-51 -48,-26 -74,-31 -66,-56"
          fill="none"
          stroke="#4A1A1B"
          strokeWidth="0.9"
          strokeDasharray="3 2.5"
          opacity="0.7"
        />

        {/* Thick 2.5D Draped Snow Blanket along Receding Roof Slope */}
        <path
          d="M-46,-132 L18,-124 L-1,-72 Q-16,-84 -32,-70 Q-48,-84 -66,-72 Z"
          fill="#BCCBE6"
          opacity="0.96"
        />
        <path
          d="M-46,-132 L18,-124 L13,-110 L-50,-118 Z"
          fill="#DCE6F8"
          opacity="0.75"
        />

        {/* Heavy Timber Ridge Beam */}
        <line x1="-50" y1="-132.5" x2="21" y2="-124" stroke="#3D2622" strokeWidth="4.6" strokeLinecap="round" />

        {/* Front Gable Triangular Wall (catches rich golden campfire bounce!) */}
        <polygon points="-28,5 18,-124 64,5" fill={`url(#${idPrefix}-tent-left)`} />
        <polygon points="-28,5 18,-124 64,5" fill={`url(#${idPrefix}-canvas)`} />

        {/* Front Gable Snow Eave Cap with Icicle Drip Wedge */}
        <path
          d="M-2,-72 L18,-124 L40,-68 Q28,-80 18,-66 Q8,-82 -2,-72 Z"
          fill="#D6E1F5"
          opacity="0.97"
        />
        {/* Stitched Forest-Green Patch on Front Gable */}
        <polygon points="32,-42 48,-36 44,-18 28,-22" fill="#3C6B4E" opacity="0.9" />
        <polyline
          points="32,-42 48,-36 44,-18 28,-22 32,-42"
          fill="none"
          stroke="#1B3626"
          strokeWidth="0.9"
          strokeDasharray="3 2.5"
          opacity="0.7"
        />

        {/* Recessed 2.5D Dark Tent Interior + Folded-Back Canvas Door Flaps */}
        <polygon points="-2,5 18,-72 38,5" fill="#151424" />
        {/* Interior floor strip visible inside dark doorway */}
        <polygon points="-2,5 38,5 30,-4 6,-4" fill="#2A2438" opacity="0.85" />
        {/* Center Interior Timber Pole */}
        <line x1="18" y1="-72" x2="18" y2="5" stroke="#422922" strokeWidth="2.6" />
        {/* Pinned-back 2.5D Canvas Flaps with inner thickness */}
        <polygon points="-6,5 2,5 18,-72 13,-64" fill="#8A7E78" opacity="0.9" />
        <polygon points="42,5 34,5 18,-72 23,-64" fill="#DF9F5E" opacity="0.92" />

        {/* Crossed Front Apex Ridge Poles */}
        <line x1="12" y1="-118" x2="25" y2="-140" stroke="#3D2622" strokeWidth="3.4" strokeLinecap="round" />
        <line x1="24" y1="-118" x2="11" y2="-140" stroke="#3D2622" strokeWidth="3.4" strokeLinecap="round" />

        {/* Blazing Campfire Rim Light along Right Front Slope */}
        <line x1="18" y1="-124" x2="64" y2="5" stroke="#FFCE73" strokeWidth="2" opacity="0.84" />

        {/* Soft Snow Drift Mounded Against Left Side Base */}
        <path d="M-104,-4 C-96,-22 -66,-22 -52,-2 L-28,6 L-96,4 Z" fill="#AAB9D6" opacity="0.9" />
      </g>

      {/* ==================== FESTIVE PENNANT BUNTING STRANDS ==================== */}
      <g>
        <path
          d={`M${strand1[0][0]},${strand1[0][1]} Q${strand1[1][0]},${strand1[1][1]} ${strand1[2][0]},${strand1[2][1]}`}
          fill="none"
          stroke="#2B2230"
          strokeWidth="1.3"
        />
        {renderPennants(strand1, 6, 0)}

        <path
          d={`M${strand2[0][0]},${strand2[0][1]} Q${strand2[1][0]},${strand2[1][1]} ${strand2[2][0]},${strand2[2][1]}`}
          fill="none"
          stroke="#2B2230"
          strokeWidth="1.3"
        />
        {renderPennants(strand2, 9, 2)}
      </g>

      {/* ==================== SHEPHERD'S HOOK LANTERN POST (emitter at 184, 211) ==================== */}
      <g>
        <path
          d="M202,298 L202,208 C202,192 184,190 184,204"
          fill="none"
          stroke="#231D2B"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle
          cx="184"
          cy="211"
          r="34"
          fill={`url(#${idPrefix}-lantern-glow)`}
          className={animate ? "anim-glow" : undefined}
        />
        <g transform="translate(184, 211)">
          <polygon points="-6,-6 6,-6 0,-11" fill="#231D2B" />
          <rect x="-4.5" y="-6" width="9" height="12" rx="1.6" fill="#FFE680" stroke="#4D2E1C" strokeWidth="1.1" />
          <rect x="-2.2" y="-3.5" width="4.4" height="7" rx="1" fill="#FFFBE0" />
          <rect x="-5.5" y="6" width="11" height="2.6" rx="1" fill="#B87A35" />
        </g>
      </g>
    </g>
  );
};
