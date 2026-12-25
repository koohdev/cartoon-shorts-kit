import React from "react";

/**
 * True 2.5D receding green hedge maze corridor opening onto a bright sunlit meadow clearing.
 */
export const HedgeMazeCorridor25D: React.FC<{ horizonY?: number }> = ({ horizonY = 236 }) => (
  <g>
    {/* Bright sunlit meadow floor plane receding into maze corridor */}
    <polygon points="-20,386 706,386 706,252 -20,252" fill="#46993E" />
    <polygon points="196,252 490,252 572,386 114,386" fill="#6BB84D" opacity="0.72" />
    {/* Left 2.5D receding leafy wall */}
    <polygon points="-20,22 232,126 232,262 -20,336" fill="#174520" stroke="#0B2410" strokeWidth="1.8" />
    <polygon points="-20,22 232,126 212,118 -20,-6" fill="#327834" />
    {/* Right 2.5D receding leafy wall */}
    <polygon points="706,22 454,126 454,262 706,336" fill="#133B1B" stroke="#091F0E" strokeWidth="1.8" />
    <polygon points="706,22 454,126 474,118 706,-6" fill="#2A6B2D" />
    {/* Organic holly/leaf clusters & thorns lining both corridor faces */}
    {[0.12, 0.34, 0.56, 0.78].map((t, i) => {
      const lx = -10 + t * 228;
      const rx = 696 - t * 228;
      const cy = 110 + t * 102;
      const r = 34 - t * 14;
      return (
        <g key={i}>
          <ellipse cx={lx} cy={cy} rx={r} ry={r * 0.78} fill="#215E2B" opacity="0.8" />
          <ellipse cx={lx + 8} cy={cy + 36 - t * 16} rx={r * 0.85} ry={r * 0.65} fill="#0F3015" opacity="0.72" />
          <ellipse cx={rx} cy={cy} rx={r} ry={r * 0.78} fill="#1C5225" opacity="0.8" />
          <ellipse cx={rx - 8} cy={cy + 36 - t * 16} rx={r * 0.85} ry={r * 0.65} fill="#0C2912" opacity="0.72" />
        </g>
      );
    })}
    {/* Distant sunlit hedge arch lip */}
    <ellipse cx="343" cy={horizonY + 12} rx="112" ry="18" fill="#8CD45F" opacity="0.34" />
  </g>
);

/**
 * Giant bear-sized mutated arena porcupine bristling with forged steel knitting-needle quills.
 */
export const PorcupineMutt25D: React.FC<{
  x: number;
  y: number;
  scale?: number;
  bristleT?: number;
}> = ({ x, y, scale = 1, bristleT = 0.5 }) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`}>
    <ellipse cx="4" cy="46" rx="78" ry="14" fill="#0B1A10" opacity="0.54" />
    {/* Rear dense steel quill fan */}
    {Array.from({ length: 17 }).map((_, i) => {
      const ang = -142 + i * 11.2;
      const len = 48 + (i % 3) * 14 + bristleT * 10;
      const rad = (ang * Math.PI) / 180;
      const tx = Math.cos(rad) * len;
      const ty = -8 + Math.sin(rad) * len;
      return (
        <line
          key={i}
          x1="8"
          y1="-6"
          x2={tx.toFixed(1)}
          y2={ty.toFixed(1)}
          stroke={i % 2 === 0 ? "#DCE8F2" : "#8FA3B5"}
          strokeWidth={i % 3 === 0 ? "3.2" : "2.2"}
          strokeLinecap="round"
        />
      );
    })}
    {/* Hulking dark muscular body */}
    <path d="M-56,16 Q-58,-28 -14,-44 Q38,-50 64,-14 Q74,18 48,38 L-34,38 Q-54,32 -56,16 Z" fill="#3B2E29" stroke="#140F0D" strokeWidth="2.0" />
    <path d="M-40,12 Q-38,-22 -4,-34 Q30,-38 50,-8 Q42,24 12,32 L-28,32 Z" fill="#524038" opacity="0.72" />
    {/* Heavy clawed legs */}
    <path d="M-36,28 L-42,46 L-20,46 L-18,28 Z" fill="#2A201C" stroke="#120D0B" strokeWidth="1.4" />
    <path d="M18,28 L16,46 L38,46 L38,28 Z" fill="#241B18" stroke="#120D0B" strokeWidth="1.4" />
    {/* Snarling bear-like snout facing left toward Maysilee & Haymitch */}
    <path d="M-56,16 Q-78,10 -84,22 Q-76,34 -52,32 Z" fill="#4A3A33" stroke="#140F0D" strokeWidth="1.5" />
    <circle cx="-64" cy="14" r="3.4" fill="#FFE866" stroke="#241404" strokeWidth="0.9" />
    <path d="M-78,24 L-68,26 L-64,22 L-58,27" fill="none" stroke="#F7F5EE" strokeWidth="1.6" />
  </g>
);

/**
 * Taut double canvas tarp shield deflecting whistling metal porcupine quills.
 */
export const CanvasTarpShieldProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flex?: number;
}> = ({ x, y, scale = 1, flex = 0 }) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`}>
    <path
      d={`M-16,-52 Q${12 + flex},-46 18,-48 L22,48 Q${6 + flex},54 -18,46 Q${-4 - flex},2 -16,-52 Z`}
      fill="#C9BA98"
      stroke="#3D3222"
      strokeWidth="2.0"
    />
    <path d="M-10,-46 Q8,-4 12,42" fill="none" stroke="#9C8D6D" strokeWidth="1.8" opacity="0.65" />
    {/* Embedded deflected steel quills sparking off outer right face */}
    {[[-24, 6], [-10, 12], [18, 8]].map(([qy, len], i) => (
      <g key={i}>
        <line x1={8 + flex * 0.6} y1={qy} x2={34 + len} y2={qy - 6} stroke="#E8F3FA" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx={9 + flex * 0.6} cy={qy} r="2.8" fill="#FFE89E" opacity="0.88" />
      </g>
    ))}
  </g>
);

/**
 * Hollow carved wooden blowgun with emerald poison-dipped dart.
 */
export const BlowgunAndDartProp: React.FC<{
  x: number;
  y: number;
  angleDeg?: number;
  scale?: number;
}> = ({ x, y, angleDeg = 0, scale = 1 }) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${angleDeg.toFixed(1)}) scale(${scale})`}>
    <rect x="-34" y="-2.6" width="68" height="5.2" rx="2.4" fill="#6E4A2D" stroke="#26170C" strokeWidth="1.2" />
    <line x1="-32" y1="-1" x2="32" y2="-1" stroke="#A8784E" strokeWidth="1.1" opacity="0.7" />
    {/* Brass mouthpiece & leather wraps */}
    <rect x="-36" y="-3.2" width="5" height="6.4" rx="1" fill="#D4A64A" stroke="#36250B" strokeWidth="0.9" />
    <rect x="8" y="-3" width="6" height="6" fill="#3D2618" />
    {/* Poison dart emerging faintly at tip */}
    <line x1="34" y1="0" x2="46" y2="0" stroke="#42F575" strokeWidth="1.8" strokeLinecap="round" />
  </g>
);

/**
 * Reusable arena steel weapons: axe, trident, broadsword, shortblade, and blue-flame blowtorch.
 */
export const ArenaWeaponProp: React.FC<{
  kind: "axe" | "trident" | "broadsword" | "blade" | "blowtorch";
  x: number;
  y: number;
  angleDeg?: number;
  scale?: number;
  flameScale?: number;
}> = ({ kind, x, y, angleDeg = 0, scale = 1, flameScale = 1 }) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${angleDeg.toFixed(1)}) scale(${scale})`}>
    {kind === "axe" && (
      <g>
        <rect x="-2.4" y="-28" width="4.8" height="44" rx="1.6" fill="#6B472B" stroke="#24150B" strokeWidth="1.2" />
        <path d="M-2,-24 L15,-31 Q20,-18 14,-8 L-2,-13 Z" fill="#DDE7F0" stroke="#1E2833" strokeWidth="1.4" />
        <path d="M11,-28 Q17,-18 11,-10" fill="none" stroke="#FFFFFF" strokeWidth="1.6" />
      </g>
    )}
    {kind === "trident" && (
      <g>
        <rect x="-2.2" y="-34" width="4.4" height="68" rx="1.6" fill="#3C4652" stroke="#14191F" strokeWidth="1.2" />
        <path d="M-12,-34 L-12,-50 M0,-34 L0,-54 M12,-34 L12,-50 M-12,-34 Q0,-26 12,-34" fill="none" stroke="#DDE7F2" strokeWidth="2.8" strokeLinecap="round" />
      </g>
    )}
    {kind === "broadsword" && (
      <g>
        <rect x="-3.2" y="-44" width="6.4" height="42" rx="1.2" fill="#DCE5EE" stroke="#1E2630" strokeWidth="1.3" />
        <polygon points="-3.2,-44 0,-54 3.2,-44" fill="#FFFFFF" stroke="#1E2630" strokeWidth="1.1" />
        <rect x="-11" y="-4" width="22" height="5" rx="2" fill="#C99A3B" stroke="#362407" strokeWidth="1.1" />
        <rect x="-3" y="1" width="6" height="14" rx="2" fill="#3D261A" stroke="#170E09" strokeWidth="1.1" />
      </g>
    )}
    {kind === "blade" && (
      <g>
        <polygon points="-2.5,0 0,-28 3.2,0" fill="#DDE6F0" stroke="#1E2630" strokeWidth="1.2" />
        <rect x="-6" y="0" width="12" height="3.5" rx="1" fill="#8C6E3B" />
        <rect x="-2.2" y="3.5" width="4.4" height="10" rx="1" fill="#2E221B" />
      </g>
    )}
    {kind === "blowtorch" && (
      <g>
        <rect x="-8" y="-8" width="18" height="24" rx="5" fill="#4672B8" stroke="#162845" strokeWidth="1.4" />
        <path d="M2,-8 L18,-18 L24,-12" fill="none" stroke="#C9963A" strokeWidth="3.6" strokeLinecap="round" />
        <g transform={`translate(24, -12) scale(${flameScale.toFixed(2)})`}>
          <path d="M0,0 Q20,-12 48,-2 Q22,12 0,0 Z" fill="#24A8FF" opacity="0.88" />
          <path d="M0,0 Q14,-6 30,-1 Q14,6 0,0 Z" fill="#E8FBFF" opacity="0.95" />
        </g>
      </g>
    )}
  </g>
);

/**
 * Fluffy white arena rabbit leading Haymitch out of the hedge maze.
 */
export const WhiteRabbitArenaProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
}> = ({ x, y, scale = 1, flip = false }) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${flip ? -scale : scale}, ${scale})`}>
    <ellipse cx="0" cy="8" rx="15" ry="4" fill="#0B1F11" opacity="0.46" />
    <ellipse cx="-10" cy="1" rx="5.5" ry="5" fill="#FFFFFF" stroke="#8C99A6" strokeWidth="0.9" />
    <ellipse cx="1" cy="1" rx="12" ry="8.5" fill="#F5F3EE" stroke="#6B7480" strokeWidth="1.1" />
    <circle cx="11" cy="-5" r="7" fill="#FFFFFF" stroke="#6B7480" strokeWidth="1.1" />
    <ellipse cx="8" cy="-16" rx="2.6" ry="7.8" fill="#FFFFFF" stroke="#6B7480" strokeWidth="1.0" />
    <ellipse cx="8.2" cy="-15.5" rx="1.2" ry="5" fill="#F0B9C0" />
    <ellipse cx="13" cy="-14" rx="2.5" ry="7" fill="#F0ECE4" stroke="#6B7480" strokeWidth="0.9" />
    <circle cx="14" cy="-6" r="1.4" fill="#1F242B" />
    <circle cx="17.5" cy="-3.5" r="1.2" fill="#E899A2" />
  </g>
);
