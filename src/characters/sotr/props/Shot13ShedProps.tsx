import React from "react";

/**
 * Standalone reusable Shot 13 props for Hattie Meeny's true 2.5D back-shed:
 *   - `CopperLiquorStillProp` (2.5D brick firebox w/ shaded side return facet, riveted copper boiler,
 *     swan-neck lyne arm, coiled copper condenser worm inside banded oak tub)
 *   - `MoonshineJugProp` (clear/green gallon glass jug, liquid meniscus, wooden cork, twine tag)
 *   - `CorkMalletProp` (turned hardwood grip + iron-banded oak mallet head)
 *   - `BurlapLiquorSatchelProp` (heavy bulging jute sack w/ peeking glass necks & leather shoulder strap)
 */

export const MoonshineJugProp: React.FC<{
  idPrefix: string;
  tint?: "clear" | "green";
  fillLevel?: number;
  corked?: boolean;
  corkDropPx?: number;
  scale?: number;
  rotateDeg?: number;
  clinkGlow?: number;
  labelText?: string;
}> = ({
  idPrefix,
  tint = "clear",
  fillLevel = 0.80,
  corked = true,
  corkDropPx = 0,
  scale = 1,
  rotateDeg = 0,
  clinkGlow = 0,
  labelText,
}) => {
  const glassEdge = tint === "green" ? "#6EA38C" : "#B8D8DE";
  const glassTint = tint === "green" ? "#8FD1B3" : "#D6EFF5";
  const liqTop = -8 - fillLevel * 12;
  const corkY = -36 + corkDropPx;

  return (
    <g transform={`rotate(${rotateDeg}) scale(${scale})`}>
      <defs>
        <linearGradient id={`${idPrefix}-gl`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={glassEdge} stopOpacity="0.88" />
          <stop offset="28%" stopColor="#FFFFFF" stopOpacity="0.58" />
          <stop offset="68%" stopColor={glassTint} stopOpacity="0.34" />
          <stop offset="100%" stopColor="#42626E" stopOpacity="0.72" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-liq`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5FCFF" stopOpacity="0.78" />
          <stop offset="100%" stopColor="#B4DAE3" stopOpacity="0.58" />
        </linearGradient>
      </defs>

      <ellipse cx="0" cy="0.5" rx="10.5" ry="2.2" fill="#0B0908" opacity="0.48" />

      <path d="M5,-27 C13,-28 14,-16 8.5,-13.5" fill="none" stroke={glassEdge} strokeWidth="2.8" strokeLinecap="round" opacity="0.86" />
      <path d="M5.4,-27 C11.8,-27.4 12.6,-16.8 8.4,-14.4" fill="none" stroke="#FFFFFF" strokeWidth="0.9" strokeLinecap="round" opacity="0.58" />

      <path
        d="M-3.5,-32 L3.5,-32 L4,-26.5 C9.5,-24 11.2,-17 10.6,-3 C10.4,0 6.5,1 0,1 C-6.5,1 -10.4,0 -10.6,-3 C-11.2,-17 -9.5,-24 -4,-26.5 Z"
        fill={`url(#${idPrefix}-gl)`}
        stroke="#274049"
        strokeWidth="1.05"
      />
      <path
        d={`M-9.6,${liqTop} L9.6,${liqTop} C10,${liqTop + 6} 10,-2.6 9.6,-1.6 C6.5,-0.2 -6.5,-0.2 -9.6,-1.6 C-10,-2.6 -10,${liqTop + 6} -9.6,${liqTop} Z`}
        fill={`url(#${idPrefix}-liq)`}
      />
      <ellipse cx="0" cy={liqTop} rx="9.4" ry="1.8" fill="#FFFFFF" fillOpacity="0.62" stroke="#88B5BF" strokeWidth="0.45" />

      <path d="M-4.2,-27.5 Q0,-25.5 4.2,-27.5" fill="none" stroke="#9E7E52" strokeWidth="1.1" />
      {labelText && (
        <g transform="translate(0, -10)">
          <rect x="-6.8" y="-3.8" width="13.6" height="7.6" rx="0.8" fill="#E3D2AD" stroke="#5E4629" strokeWidth="0.5" opacity="0.88" />
          <text y="1.6" textAnchor="middle" fill="#3B2917" fontSize="4.6" fontWeight="800" fontFamily="monospace">
            {labelText}
          </text>
        </g>
      )}

      <ellipse cx="0" cy="-32" rx="4.2" ry="1.25" fill="#DFF5FA" stroke="#2D4A54" strokeWidth="0.85" />

      {corked && (
        <g transform={`translate(0, ${corkY})`}>
          <polygon points="-3.6,0 3.6,0 2.9,6.2 -2.9,6.2" fill="#B88B58" stroke="#3D2612" strokeWidth="0.85" />
          <ellipse cx="0" cy="0" rx="3.6" ry="1.1" fill="#D4A974" stroke="#3D2612" strokeWidth="0.6" />
          <line x1="-1.5" y1="2.2" x2="-0.2" y2="4.6" stroke="#6B4723" strokeWidth="0.55" opacity="0.7" />
        </g>
      )}

      <path d="M-6.8,-22.5 C-8.2,-17.5 -8.2,-9.5 -7.2,-3.5" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" opacity="0.78" />
      <circle cx="-5.6" cy="-24.6" r="1.1" fill="#FFFFFF" opacity="0.85" />

      {clinkGlow > 0.1 && (
        <g transform="translate(6.5, -24)" opacity={clinkGlow}>
          <path d="M0,-6 L1.3,-1.3 L6,0 L1.3,1.3 L0,6 L-1.3,1.3 L-6,0 L-1.3,-1.3 Z" fill="#FFF8DE" />
        </g>
      )}
    </g>
  );
};

export const CorkMalletProp: React.FC<{
  idPrefix: string;
  scale?: number;
  rotateDeg?: number;
}> = ({ idPrefix, scale = 1, rotateDeg = 0 }) => (
  <g transform={`rotate(${rotateDeg}) scale(${scale})`}>
    <defs>
      <linearGradient id={`${idPrefix}-head`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#9E6E42" />
        <stop offset="50%" stopColor="#6E4625" />
        <stop offset="100%" stopColor="#3B2311" />
      </linearGradient>
    </defs>
    <path d="M-2.2,4 L2.2,4 L2.8,-22 L-2.8,-22 Z" fill="#875933" stroke="#24140A" strokeWidth="0.95" />
    <line x1="-0.8" y1="2" x2="-0.8" y2="-20" stroke="#C28D59" strokeWidth="0.9" opacity="0.7" />
    <rect x="-13.5" y="-31" width="27" height="12.5" rx="2.4" fill={`url(#${idPrefix}-head)`} stroke="#1F120A" strokeWidth="1.2" />
    <rect x="-13.5" y="-31" width="3.8" height="12.5" rx="1" fill="#464A52" stroke="#181A1E" strokeWidth="0.75" />
    <rect x="9.7" y="-31" width="3.8" height="12.5" rx="1" fill="#464A52" stroke="#181A1E" strokeWidth="0.75" />
    <line x1="-9" y1="-28.8" x2="9" y2="-28.8" stroke="#D9A874" strokeWidth="1.1" opacity="0.7" />
  </g>
);

export const BurlapLiquorSatchelProp: React.FC<{
  idPrefix: string;
  scale?: number;
  rotateDeg?: number;
  showStrap?: boolean;
  clinkGlow?: number;
}> = ({ idPrefix, scale = 1, rotateDeg = 0, showStrap = true, clinkGlow = 0 }) => (
  <g transform={`rotate(${rotateDeg}) scale(${scale})`}>
    <defs>
      <radialGradient id={`${idPrefix}-jute`} cx="35%" cy="32%" r="72%">
        <stop offset="0%" stopColor="#B89362" />
        <stop offset="60%" stopColor="#85633A" />
        <stop offset="100%" stopColor="#4A341C" />
      </radialGradient>
    </defs>

    <g transform="translate(-8, -14) rotate(-14)">
      <rect x="-3.4" y="-12" width="6.8" height="14" rx="1" fill="#C4E6ED" stroke="#2D4A54" strokeWidth="0.9" />
      <rect x="-2.8" y="-16" width="5.6" height="4.8" rx="0.6" fill="#C4935E" stroke="#3D2612" strokeWidth="0.7" />
    </g>
    <g transform="translate(6, -15) rotate(12)">
      <rect x="-3.4" y="-12" width="6.8" height="14" rx="1" fill="#9ED1BA" stroke="#244034" strokeWidth="0.9" />
      <rect x="-2.8" y="-16" width="5.6" height="4.8" rx="0.6" fill="#B58350" stroke="#3D2612" strokeWidth="0.7" />
    </g>

    {showStrap && (
      <path d="M-16,-6 C-26,-28 18,-36 22,-8" fill="none" stroke="#4F3019" strokeWidth="4.2" strokeLinecap="round" />
    )}

    <path
      d="M-14,-14 C-18,-6 -24,6 -22,22 C-20,30 -10,34 0,34 C12,34 22,30 23,20 C24,4 17,-8 13,-14 Z"
      fill={`url(#${idPrefix}-jute)`}
      stroke="#2B1C0E"
      strokeWidth="1.35"
    />
    <path d="M-16,10 Q-10,20 -12,28 M12,4 Q16,18 10,29" fill="none" stroke="#3E2A15" strokeWidth="1.1" opacity="0.55" />
    <path d="M-14,0 L14,0 M-18,12 L18,12 M-16,24 L16,24" stroke="#5E4224" strokeWidth="0.6" strokeDasharray="3 3" opacity="0.48" />
    <path d="M-15,-12 Q0,-7 14,-12" fill="none" stroke="#3D2914" strokeWidth="3.6" strokeLinecap="round" />
    <path d="M-15,-12 Q0,-7 14,-12" fill="none" stroke="#D1B284" strokeWidth="1.2" strokeDasharray="3 2" />
    <path d="M12,-10 L18,-2 M10,-10 L12,1" stroke="#B8986A" strokeWidth="1.6" strokeLinecap="round" />
    <rect x="-7" y="14" width="11" height="8" rx="1" fill="#6E4E2B" stroke="#3B2713" strokeWidth="0.7" opacity="0.78" />
    {clinkGlow > 0.12 && (
      <g transform="translate(0, -24)" opacity={clinkGlow}>
        <path d="M0,-7 L1.5,-1.5 L7,0 L1.5,1.5 L0,7 L-1.5,1.5 L-7,0 L-1.5,-1.5 Z" fill="#FFF7D6" />
      </g>
    )}
  </g>
);

export const CopperLiquorStillProp: React.FC<{
  idPrefix: string;
  fireFlicker: number;
  steamPhase: number;
  scale?: number;
}> = ({ idPrefix, fireFlicker, steamPhase, scale = 1 }) => {
  const fH = 14 + fireFlicker * 8;
  return (
    <g transform={`scale(${scale})`}>
      <defs>
        <linearGradient id={`${idPrefix}-copper`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4A2112" />
          <stop offset="26%" stopColor="#C46E3A" />
          <stop offset="46%" stopColor="#F5B278" />
          <stop offset="72%" stopColor="#9C4D24" />
          <stop offset="100%" stopColor="#3B190C" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-pipe`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F7BE86" />
          <stop offset="50%" stopColor="#B55D2B" />
          <stop offset="100%" stopColor="#4A2210" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-tub`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#261A12" />
          <stop offset="38%" stopColor="#5C3D28" />
          <stop offset="74%" stopColor="#3F2A1B" />
          <stop offset="100%" stopColor="#1E130D" />
        </linearGradient>
      </defs>

      {/* Ground contact shadow */}
      <ellipse cx="18" cy="50" rx="86" ry="8.5" fill="#0B0807" opacity="0.58" />

      {/* 2.5D brick firebox furnace: lit front face + shaded right side return facet + top hearth ledge */}
      <polygon points="30,6 42,1 42,42 30,48" fill="#261712" stroke="#120B09" strokeWidth="1.2" />
      <polygon points="-54,6 -42,1 42,1 30,6" fill="#593B30" stroke="#180F0C" strokeWidth="1.1" />
      <rect x="-54" y="6" width="84" height="42" rx="1.5" fill="#3D261F" stroke="#180F0C" strokeWidth="1.5" />
      {[14, 24, 34, 42].map((by, ri) => (
        <line key={by} x1="-54" y1={by} x2="30" y2={by} stroke="#1F130F" strokeWidth="1" opacity={ri % 2 === 0 ? 0.72 : 0.56} />
      ))}
      <path d="M-28,48 L-28,26 A16,14 0 0,1 4,26 L4,48 Z" fill="#170C08" stroke="#24150F" strokeWidth="1.2" />
      <path d={`M-24,47 Q-22,${44 - fH * 0.8} -12,${44 - fH} Q-2,${44 - fH * 0.75} 0,47 Z`} fill="#FF621A" opacity={0.92} />
      <path d={`M-19,47 Q-16,${45 - fH * 0.55} -12,${45 - fH * 0.72} Q-7,${45 - fH * 0.5} -5,47 Z`} fill="#FFD25A" />
      <line x1="-22" y1="22" x2="-22" y2="48" stroke="#1A1412" strokeWidth="1.6" />
      <line x1="-12" y1="18" x2="-12" y2="48" stroke="#1A1412" strokeWidth="1.6" />
      <line x1="-2" y1="22" x2="-2" y2="48" stroke="#1A1412" strokeWidth="1.6" />

      {/* Main hammered copper boiler pot */}
      <path
        d="M-48,8 C-56,-26 -44,-54 -12,-58 C20,-54 32,-26 24,8 Z"
        fill={`url(#${idPrefix}-copper)`}
        stroke="#2B1208"
        strokeWidth="1.6"
      />
      <path d="M-50,-16 Q-12,-10 26,-16" fill="none" stroke="#3E1A0C" strokeWidth="3.2" />
      {[-42, -28, -12, 4, 18].map((rx) => (
        <circle key={rx} cx={rx} cy={-14} r="1.4" fill="#F2B87E" stroke="#3B1A0C" strokeWidth="0.4" />
      ))}
      <circle cx="8" cy="-36" r="8.5" fill="#D9A84C" stroke="#382208" strokeWidth="1.2" />
      <circle cx="8" cy="-36" r="6.2" fill="#F2E9D2" />
      <line x1="8" y1="-36" x2={8 + Math.cos(steamPhase * 2) * 4.5} y2={-36 + Math.sin(steamPhase * 2) * 4.5} stroke="#8F221A" strokeWidth="1.3" strokeLinecap="round" />

      <path d="M-30,-56 C-30,-78 6,-78 6,-56 Z" fill={`url(#${idPrefix}-copper)`} stroke="#2B1208" strokeWidth="1.4" />
      <rect x="-32" y="-58" width="40" height="5" rx="1.5" fill="#7D3E1C" stroke="#240F06" strokeWidth="1" />

      {/* Graceful swan-neck copper lyne arm */}
      <path d="M-12,-74 C-12,-112 28,-112 52,-76 C62,-62 66,-44 68,-28" fill="none" stroke="#261006" strokeWidth="12" strokeLinecap="round" />
      <path d="M-12,-74 C-12,-112 28,-112 52,-76 C62,-62 66,-44 68,-28" fill="none" stroke={`url(#${idPrefix}-pipe)`} strokeWidth="9" strokeLinecap="round" />
      <rect x="26" y="-102" width="6" height="12" rx="1.5" fill="#D9A84C" stroke="#3B2408" strokeWidth="0.8" transform="rotate(24 29 -96)" />

      {/* 2.5D oak cooling condenser worm tub */}
      <path d="M40,-24 L96,-24 L90,46 L46,46 Z" fill={`url(#${idPrefix}-tub)`} stroke="#140C08" strokeWidth="1.5" />
      <ellipse cx="68" cy="-24" rx="28" ry="6.2" fill="#2A4047" stroke="#18120E" strokeWidth="1.3" />
      <path d="M52,-21 Q68,-14 84,-21 M50,-13 Q68,-6 86,-13" fill="none" stroke="#C46B38" strokeWidth="3.6" strokeLinecap="round" opacity="0.88" />
      <path d="M41.5,-8 Q68,-2 94.5,-8" fill="none" stroke="#363A42" strokeWidth="4.2" />
      <path d="M43.5,18 Q68,24 92.5,18" fill="none" stroke="#363A42" strokeWidth="4.2" />
      <path d="M45,38 Q68,43 91,38" fill="none" stroke="#363A42" strokeWidth="4.2" />

      {/* Condenser outlet spout dripping clear liquor */}
      <path d="M88,24 L106,24 L106,28" fill="none" stroke="#C46E3A" strokeWidth="4" strokeLinecap="round" />
      <circle cx="106" cy={30 + (steamPhase * 22) % 10} r="1.6" fill="#E8FAFF" opacity="0.86" />

      {/* Curled soft steam puffs right off the coil rim */}
      {[0, 1, 2].map((i) => {
        const p = (steamPhase * 0.45 + i * 0.33) % 1;
        return (
          <ellipse
            key={i}
            cx={64 + Math.sin(p * 6 + i) * 10}
            cy={-28 - p * 46}
            rx={8 + p * 12}
            ry={4 + p * 7}
            fill="#F2EFE8"
            opacity={(1 - p) * 0.28}
          />
        );
      })}
    </g>
  );
};
