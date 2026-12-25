import React from "react";

/**
 * Reusable standalone 2.5D props, creatures, and industrial structures for Shots 61-66.
 * Every exported component works cleanly in live composite scenes AND centered in Library previews.
 */

export const SubABunkerHatch25D: React.FC<{
  idPrefix: string;
  openAmt?: number;
  floodAmt?: number;
  torchGlow?: number;
  scale?: number;
}> = ({ idPrefix, openAmt = 0.85, floodAmt = 0, torchGlow = 0.7, scale = 1 }) => {
  const gap = 16 + Math.max(0.08, Math.min(1, openAmt)) * 42;
  const leftDoorAng = -18 - openAmt * 42;
  const rightDoorAng = 18 + openAmt * 46;
  return (
    <g transform={`scale(${scale})`}>
      <defs>
        <linearGradient id={`${idPrefix}-conc`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5C6975" />
          <stop offset="55%" stopColor="#38424D" />
          <stop offset="100%" stopColor="#1E252D" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-steel`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6D7B8A" />
          <stop offset="50%" stopColor="#3F4B58" />
          <stop offset="100%" stopColor="#1D242C" />
        </linearGradient>
        <radialGradient id={`${idPrefix}-pit`} cx="50%" cy="62%" r="60%">
          <stop offset="0%" stopColor={floodAmt > 0.2 ? "#6AE0F8" : "#FF8A2B"} stopOpacity={floodAmt > 0.2 ? 0.55 : torchGlow * 0.52} />
          <stop offset="55%" stopColor={floodAmt > 0.2 ? "#1C5A73" : "#2B180E"} stopOpacity="0.92" />
          <stop offset="100%" stopColor="#070A0F" />
        </radialGradient>
      </defs>

      {/* Grounded contact shadow & mud collar */}
      <ellipse cx="0" cy="24" rx="92" ry="18" fill="#070B0E" opacity="0.62" />

      {/* Outer beveled 2.5D concrete bunker rim (lit top + shaded front fascia) */}
      <polygon points="-76,-6 76,-6 92,16 -92,16" fill={`url(#${idPrefix}-conc)`} stroke="#141A21" strokeWidth="1.8" />
      <polygon points="-92,16 92,16 92,28 -92,28" fill="#232B34" stroke="#0F141A" strokeWidth="1.6" />
      {/* Hazard chevron wear strips */}
      <path d="M-74,18 L-64,26 M-54,18 L-44,26 M54,18 L64,26 M34,18 L44,26" stroke="#C99838" strokeWidth="3.2" opacity="0.52" />

      {/* Recessed 3-stepped perspective hatch cavity descending into Sub-A */}
      <polygon points={`${-gap},-2 ${gap},-2 ${gap + 10},12 ${-gap - 10},12`} fill={`url(#${idPrefix}-pit)`} stroke="#0B0F14" strokeWidth="1.5" />
      {[0.25, 0.52, 0.78].map((t, i) => {
        const w = gap * (1 - t * 0.28);
        const yTop = -1 + t * 11;
        return <rect key={i} x={-w} y={yTop} width={w * 2} height="2.4" fill="#18212B" opacity={0.85 - t * 0.2} />;
      })}
      {/* Descending rusted iron ladder rails & rungs peeking out */}
      <line x1="-10" y1="0" x2="-8" y2="12" stroke="#594235" strokeWidth="2.8" />
      <line x1="10" y1="0" x2="8" y2="12" stroke="#594235" strokeWidth="2.8" />
      <line x1="-10" y1="4" x2="10" y2="4" stroke="#8C6750" strokeWidth="1.8" />
      <line x1="-9" y1="8.5" x2="9" y2="8.5" stroke="#6E4E3B" strokeWidth="1.6" />

      {/* Left hinged heavy iron door leaf with rivets & hydraulic piston */}
      <g transform={`translate(${-gap - 4}, 2) rotate(${leftDoorAng})`}>
        <polygon points="0,0 -44,-6 -40,14 4,18" fill={`url(#${idPrefix}-steel)`} stroke="#10161D" strokeWidth="1.6" />
        <line x1="-6" y1="2" x2="-36" y2="-2" stroke="#9CB0C4" strokeWidth="1.1" opacity="0.55" />
        <circle cx="-10" cy="6" r="1.4" fill="#1D232A" />
        <circle cx="-26" cy="4" r="1.4" fill="#1D232A" />
        <circle cx="-36" cy="10" r="1.4" fill="#1D232A" />
      </g>

      {/* Right hinged heavy iron door leaf */}
      <g transform={`translate(${gap + 4}, 2) rotate(${rightDoorAng})`}>
        <polygon points="0,0 44,-6 40,14 -4,18" fill={`url(#${idPrefix}-steel)`} stroke="#10161D" strokeWidth="1.6" />
        <line x1="6" y1="2" x2="36" y2="-2" stroke="#8CA0B5" strokeWidth="1.1" opacity="0.45" />
        <circle cx="10" cy="6" r="1.4" fill="#1D232A" />
        <circle cx="26" cy="4" r="1.4" fill="#1D232A" />
        <circle cx="36" cy="10" r="1.4" fill="#1D232A" />
      </g>

      {/* Gnarled oak wedge jammed along rim for continuity with Shot 59 */}
      <g transform={`translate(${-gap + 2}, 4) rotate(-24)`}>
        <polygon points="-28,-4 8,-2 10,5 -24,7" fill="#593B24" stroke="#1E130B" strokeWidth="1.2" />
        <line x1="-22" y1="-1" x2="4" y2="1" stroke="#8C623D" strokeWidth="1" opacity="0.65" />
      </g>

      {/* Optional foaming floodwater spill erupting out of hatch (Shot 65) */}
      {floodAmt > 0.08 && (
        <g opacity={Math.min(1, floodAmt)}>
          <path
            d={`M${-gap * 0.72},4 Q-16,${-18 - floodAmt * 22} 0,${-8 - floodAmt * 18} Q16,${-24 - floodAmt * 26} ${gap * 0.72},4 L${gap * 1.15},22 Q0,34 ${-gap * 1.15},22 Z`}
            fill="#A8EEFF"
            fillOpacity="0.82"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
          <ellipse cx="0" cy="16" rx={gap * 1.1} ry="10" fill="#E8FCFF" opacity="0.68" />
        </g>
      )}
    </g>
  );
};

export const BatMutt25D: React.FC<{
  idPrefix: string;
  pose?: "dive" | "screech" | "swept";
  flapPhase?: number;
  scale?: number;
  flipX?: boolean;
}> = ({ idPrefix, pose = "dive", flapPhase = 0, scale = 1, flipX = false }) => {
  const flap = Math.sin(flapPhase) * (pose === "swept" ? 18 : 26);
  const mouthOpen = pose === "screech" ? 1 : 0.45;
  return (
    <g transform={`scale(${flipX ? -scale : scale}, ${scale}) rotate(${pose === "swept" ? -38 : pose === "dive" ? 14 : -6})`}>
      <defs>
        <linearGradient id={`${idPrefix}-bat-wing`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3B2B38" />
          <stop offset="55%" stopColor="#211822" />
          <stop offset="100%" stopColor="#0E0A12" />
        </linearGradient>
      </defs>
      {/* Left articulated leathery wing membrane with finger ribs & thumb claw */}
      <path
        d={`M-4,-2 L-22,${-16 + flap * 0.6} L-44,${-6 + flap} C-36,${4 + flap * 0.7} -28,${2 + flap * 0.5} -22,${10 + flap * 0.4} C-16,${4 + flap * 0.3} -10,${6 + flap * 0.2} -4,5 Z`}
        fill={`url(#${idPrefix}-bat-wing)`}
        stroke="#0A070D"
        strokeWidth="1.2"
      />
      <path
        d={`M-22,${-16 + flap * 0.6} L-22,${10 + flap * 0.4} M-22,${-16 + flap * 0.6} L-33,${5 + flap * 0.55}`}
        fill="none"
        stroke="#593F52"
        strokeWidth="0.95"
        opacity="0.72"
      />
      {/* Right wing */}
      <path
        d={`M4,-2 L22,${-16 + flap * 0.6} L44,${-6 + flap} C36,${4 + flap * 0.7} 28,${2 + flap * 0.5} 22,${10 + flap * 0.4} C16,${4 + flap * 0.3} 10,${6 + flap * 0.2} 4,5 Z`}
        fill={`url(#${idPrefix}-bat-wing)`}
        stroke="#0A070D"
        strokeWidth="1.2"
      />
      <path
        d={`M22,${-16 + flap * 0.6} L22,${10 + flap * 0.4} M22,${-16 + flap * 0.6} L33,${5 + flap * 0.55}`}
        fill="none"
        stroke="#593F52"
        strokeWidth="0.95"
        opacity="0.72"
      />
      {/* Clawed thumb spurs */}
      <path d={`M-22,${-16 + flap * 0.6} L-25,${-22 + flap * 0.6} M22,${-16 + flap * 0.6} L25,${-22 + flap * 0.6}`} stroke="#E3D7C3" strokeWidth="1.3" strokeLinecap="round" />

      {/* Muscular furry torso */}
      <ellipse cx="0" cy="3" rx="8.5" ry="11" fill="#2A1F28" stroke="#0C080E" strokeWidth="1.2" />
      <ellipse cx="0" cy="2" rx="4.5" ry="7" fill="#42313F" opacity="0.55" />

      {/* Sculpted tufted ears, fierce snout & glowing amber eyes */}
      <polygon points="-6,-7 -10,-19 -2,-11" fill="#3B2B38" stroke="#0C080E" strokeWidth="1" />
      <polygon points="6,-7 10,-19 2,-11" fill="#3B2B38" stroke="#0C080E" strokeWidth="1" />
      <circle cx="0" cy="-6" r="6.8" fill="#30232E" stroke="#0C080E" strokeWidth="1.1" />
      <ellipse cx="-2.8" cy="-7" rx="2.0" ry="1.5" fill="#120806" />
      <ellipse cx="2.8" cy="-7" rx="2.0" ry="1.5" fill="#120806" />
      <circle cx="-2.7" cy="-7" r="1.05" fill="#FFBE3D" />
      <circle cx="2.7" cy="-7" r="1.05" fill="#FFBE3D" />
      {/* Open snarling jaw + razor fangs */}
      <path d={`M-3.5,-3 L3.5,-3 L2.6,${-1 + mouthOpen * 3.2} L-2.6,${-1 + mouthOpen * 3.2} Z`} fill="#4A1216" />
      <polygon points="-2.4,-3 -1.4,-0.2 -0.6,-3" fill="#FFFDF5" />
      <polygon points="2.4,-3 1.4,-0.2 0.6,-3" fill="#FFFDF5" />
    </g>
  );
};

export const BurningTorchProp: React.FC<{
  idPrefix: string;
  flicker?: number;
  scale?: number;
  rotateDeg?: number;
}> = ({ idPrefix, flicker = 1, scale = 1, rotateDeg = 0 }) => (
  <g transform={`rotate(${rotateDeg}) scale(${scale})`}>
    <defs>
      <radialGradient id={`${idPrefix}-t-glow`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFE88A" stopOpacity={0.78 * Math.min(1.2, flicker)} />
        <stop offset="45%" stopColor="#FF7A21" stopOpacity={0.34 * Math.min(1.2, flicker)} />
        <stop offset="100%" stopColor="#FF5212" stopOpacity="0" />
      </radialGradient>
    </defs>
    {/* Warm radial light halo */}
    <circle cx="0" cy="-34" r={36 * Math.max(0.85, flicker)} fill={`url(#${idPrefix}-t-glow)`} pointerEvents="none" />
    {/* Charred wooden torch branch */}
    <path d="M-3.2,20 L-2.6,-16 Q-4,-24 -5,-28 L5,-28 Q4,-22 2.8,-16 L3.2,20 Z" fill="#472E1B" stroke="#180E08" strokeWidth="1.2" />
    <line x1="-1" y1="-16" x2="-1" y2="16" stroke="#7A5234" strokeWidth="1" opacity="0.55" />
    {/* Oil-soaked burlap wrap */}
    <rect x="-5.5" y="-26" width="11" height="10" rx="2" fill="#2E2018" stroke="#120B07" strokeWidth="1" />
    <path d="M-5.5,-22 L5.5,-20 M-5.5,-18 L5.5,-17" stroke="#6E4E34" strokeWidth="1.2" />
    {/* Layered flickering flames */}
    <path
      d={`M-9,-24 C-13,-38 -5,-48 0,${-56 - flicker * 6} C5,-48 13,-38 9,-24 Z`}
      fill="#FF5B1A"
      opacity="0.92"
    />
    <path
      d={`M-6,-25 C-8,-36 -3,-44 0,${-49 - flicker * 5} C3,-44 8,-36 6,-25 Z`}
      fill="#FFB02E"
    />
    <path
      d={`M-3,-26 C-4,-32 -1,-38 0,${-41 - flicker * 3} C1,-38 4,-32 3,-26 Z`}
      fill="#FFF8C9"
    />
  </g>
);

export const SteelPrySpearProp: React.FC<{
  scale?: number;
  rotateDeg?: number;
}> = ({ scale = 1, rotateDeg = 0 }) => (
  <g transform={`rotate(${rotateDeg}) scale(${scale})`}>
    <rect x="-2.4" y="-58" width="4.8" height="110" rx="1.6" fill="#634229" stroke="#1C120B" strokeWidth="1.1" />
    <line x1="-0.8" y1="-52" x2="-0.8" y2="48" stroke="#9E6E46" strokeWidth="0.9" opacity="0.55" />
    <rect x="-3.4" y="-44" width="6.8" height="6" rx="1" fill="#C99838" stroke="#422E0D" strokeWidth="0.8" />
    <polygon points="0,-78 -7,-44 0,-48 7,-44" fill="#BFD0E0" stroke="#1C2630" strokeWidth="1.2" />
    <polygon points="0,-78 0,-48 7,-44" fill="#708294" />
  </g>
);

export const SubACageLamp25D: React.FC<{
  idPrefix: string;
  swingDeg?: number;
  glow?: number;
  chainLen?: number;
  scale?: number;
}> = ({ idPrefix, swingDeg = 0, glow = 1, chainLen = 30, scale = 1 }) => (
  <g transform={`rotate(${swingDeg}) scale(${scale})`}>
    <defs>
      <linearGradient id={`${idPrefix}-cone`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFE19A" stopOpacity={0.34 * glow} />
        <stop offset="65%" stopColor="#E6B254" stopOpacity={0.08 * glow} />
        <stop offset="100%" stopColor="#E6B254" stopOpacity="0" />
      </linearGradient>
    </defs>
    <rect x="-5" y="-3" width="10" height="5" rx="1" fill="#232B38" />
    <line x1="0" y1="2" x2="0" y2={chainLen} stroke="#4C5D73" strokeWidth="2" strokeDasharray="3 2" />
    <polygon points={`-10,${chainLen + 10} 10,${chainLen + 10} 68,${chainLen + 150} -68,${chainLen + 150}`} fill={`url(#${idPrefix}-cone)`} pointerEvents="none" />
    <path d={`M-14,${chainLen + 8} Q0,${chainLen - 2} 14,${chainLen + 8} Z`} fill="#242E3D" stroke="#667A94" strokeWidth="1" />
    <circle cx="0" cy={chainLen + 12} r="5.5" fill="#FFF4C9" />
    <path d={`M-6,${chainLen + 8} L-5,${chainLen + 19} L5,${chainLen + 19} L6,${chainLen + 8}`} fill="none" stroke="#1E2530" strokeWidth="1.2" />
  </g>
);

export const RootBurrow25D: React.FC<{
  idPrefix: string;
  scale?: number;
}> = ({ idPrefix, scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <defs>
      <radialGradient id={`${idPrefix}-hole`} cx="50%" cy="60%" r="55%">
        <stop offset="0%" stopColor="#04060A" />
        <stop offset="75%" stopColor="#140E0C" />
        <stop offset="100%" stopColor="#2B1F17" />
      </radialGradient>
    </defs>
    <ellipse cx="0" cy="18" rx="46" ry="12" fill="#06090D" opacity="0.65" />
    {/* Earthy bank mound */}
    <path d="M-54,20 Q-48,-24 -8,-30 Q36,-32 52,-6 L56,20 Z" fill="#2A2019" stroke="#110D0A" strokeWidth="1.6" />
    {/* Receding 2.5D dark earthen burrow cavity */}
    <ellipse cx="2" cy="8" rx="28" ry="18" fill={`url(#${idPrefix}-hole)`} stroke="#140F0B" strokeWidth="2.2" />
    <ellipse cx="4" cy="10" rx="18" ry="11" fill="#050608" opacity="0.92" />
    {/* Gnarled twisted oak roots arching across mouth */}
    <path d="M-38,-22 Q-26,-6 -16,-10 Q-10,-2 -18,18" fill="none" stroke="#4D3524" strokeWidth="7" strokeLinecap="round" />
    <path d="M-38,-22 Q-26,-6 -16,-10 Q-10,-2 -18,18" fill="none" stroke="#75553C" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
    <path d="M36,-24 Q22,-10 28,6 Q30,16 38,22" fill="none" stroke="#422D1E" strokeWidth="6.5" strokeLinecap="round" />
    <path d="M-12,-28 Q4,-18 18,-22 Q28,-12 22,-4" fill="none" stroke="#364F2C" strokeWidth="4.5" strokeLinecap="round" />
  </g>
);

export const CatwalkGrate25D: React.FC<{
  x1: number;
  x2: number;
  y: number;
  depth?: number;
}> = ({ x1, x2, y, depth = 16 }) => (
  <g>
    {/* Lit top grated steel deck */}
    <polygon points={`${x1 + 14},${y - depth} ${x2 - 14},${y - depth} ${x2},${y} ${x1},${y}`} fill="#2B3645" stroke="#10161F" strokeWidth="1.5" />
    {Array.from({ length: 14 }).map((_, i) => {
      const t = i / 13;
      const topX = x1 + 14 + (x2 - x1 - 28) * t;
      const botX = x1 + (x2 - x1) * t;
      return <line key={i} x1={topX} y1={y - depth} x2={botX} y2={y} stroke="#4C6078" strokeWidth="1" opacity="0.58" />;
    })}
    {/* Heavy riveted steel front fascia */}
    <rect x={x1} y={y} width={x2 - x1} height="9" fill="#1B232E" stroke="#0C1118" strokeWidth="1.4" />
    <line x1={x1} y1={y + 1.5} x2={x2} y2={y + 1.5} stroke="#7A92AD" strokeWidth="1" opacity="0.45" />
  </g>
);
