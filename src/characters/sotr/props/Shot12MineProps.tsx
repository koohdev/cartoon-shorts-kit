import React from "react";

/**
 * Standalone reusable 2.5D props for Shot 12 (Coal Mine Fire Flashback).
 * Built to the mandatory 2.5D perspective standard:
 *   - Receding multi-bent timber tunnel shaft with beveled outer posts & rocky cliff facets
 *   - Perspective steel mine rails & 3D wooden ties
 *   - Sleek non-eye-occluding ribbed carbide miner helmet
 *   - Spinning rusted steel winding wheel & wildly swinging iron warning bell
 *   - Subtle drifting dark ash flakes (no goofy orange-outlined stick rectangles or confetti dots)
 */

export const MinerHelmetProp: React.FC<{
  idPrefix: string;
  scale?: number;
  tiltDeg?: number;
  lampOn?: boolean;
}> = ({ idPrefix, scale = 1, tiltDeg = 0, lampOn = true }) => (
  <g transform={`rotate(${tiltDeg}) scale(${scale})`}>
    <defs>
      <radialGradient id={`${idPrefix}-lamp-beam`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFF6B8" stopOpacity="0.88" />
        <stop offset="48%" stopColor="#FFD25E" stopOpacity="0.38" />
        <stop offset="100%" stopColor="#FFA228" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${idPrefix}-dome`} x1="0" y1="0" x2="1" y2="0.4">
        <stop offset="0%" stopColor="#585D66" />
        <stop offset="55%" stopColor="#2E323A" />
        <stop offset="100%" stopColor="#16181D" />
      </linearGradient>
    </defs>
    {/* Sleek ribbed iron dome sitting cleanly ABOVE the character's eyebrows */}
    <path
      d="M-19,2 C-19,-13 -11,-20 0,-20 C11,-20 19,-13 19,2 Z"
      fill={`url(#${idPrefix}-dome)`}
      stroke="#0C0D10"
      strokeWidth="1.35"
    />
    {/* Upward-arched brim so full face, brows, and eyes remain 100% unobstructed */}
    <path
      d="M-23.5,2.5 Q0,-2.5 23.5,2.5 Q0,5.2 -23.5,2.5 Z"
      fill="#262930"
      stroke="#0C0D10"
      strokeWidth="1.15"
    />
    {/* Center steel ridge & brass carbide lamp bezel */}
    <path d="M0,-20 L0,-2.5" stroke="#7A808C" strokeWidth="2.0" strokeLinecap="round" opacity="0.65" />
    <rect x="-4.8" y="-12.5" width="9.6" height="8.5" rx="2.2" fill="#85683C" stroke="#1F160A" strokeWidth="1.0" />
    <circle cx="0" cy="-8.2" r="3.2" fill={lampOn ? "#FFF2A8" : "#4A4E54"} />
    {lampOn && <circle cx="0" cy="-8.2" r="13" fill={`url(#${idPrefix}-lamp-beam)`} pointerEvents="none" />}
  </g>
);

export const SteelMineWheelProp: React.FC<{
  idPrefix: string;
  wheelDeg?: number;
  scale?: number;
  showCable?: boolean;
}> = ({ idPrefix, wheelDeg = 0, scale = 1, showCable = true }) => (
  <g transform={`scale(${scale})`}>
    <defs>
      <linearGradient id={`${idPrefix}-rust`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#854E36" />
        <stop offset="52%" stopColor="#4F3128" />
        <stop offset="100%" stopColor="#261C1B" />
      </linearGradient>
    </defs>
    {showCable && (
      <>
        <line x1="-22" y1="-26" x2="94" y2="92" stroke="#1A181B" strokeWidth="2.3" opacity="0.88" />
        <line x1="-24" y1="4" x2="-48" y2="98" stroke="#1A181B" strokeWidth="2.3" opacity="0.90" />
      </>
    )}
    <g transform={`rotate(${wheelDeg.toFixed(1)})`}>
      <circle cx="0" cy="0" r="34" fill="none" stroke={`url(#${idPrefix}-rust)`} strokeWidth="7.5" />
      <circle cx="0" cy="0" r="37.5" fill="none" stroke="#1C1412" strokeWidth="1.4" />
      <circle cx="0" cy="0" r="30.5" fill="none" stroke="#B8764E" strokeWidth="1.1" opacity="0.50" />
      {[0, 45, 90, 135].map((deg) => (
        <line
          key={deg}
          x1="-31"
          y1="0"
          x2="31"
          y2="0"
          stroke="#4F332A"
          strokeWidth="3.2"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r="8.5" fill="#3B2B26" stroke="#140F0E" strokeWidth="1.6" />
      <circle cx="0" cy="0" r="3.4" fill="#A67A5B" />
    </g>
    <path d="M-26,22 A34,34 0 0,0 24,24" fill="none" stroke="#FF8D38" strokeWidth="2.0" opacity="0.55" />
  </g>
);

export const WarningBellProp: React.FC<{
  idPrefix: string;
  swingDeg?: number;
  clapperDeg?: number;
  ringPulse?: number;
  scale?: number;
}> = ({ idPrefix, swingDeg = 0, clapperDeg = 0, ringPulse = 0, scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <defs>
      <linearGradient id={`${idPrefix}-bell-iron`} x1="0" y1="0" x2="1" y2="0.2">
        <stop offset="0%" stopColor="#69584E" />
        <stop offset="48%" stopColor="#3B312E" />
        <stop offset="100%" stopColor="#1E1818" />
      </linearGradient>
    </defs>
    {/* 2.5D timber gallows bracket */}
    <polygon points="-28,-9 28,-9 25,-1 -25,-1" fill="#462C1E" stroke="#140D0A" strokeWidth="1.1" />
    <rect x="-28" y="-13" width="56" height="4.5" rx="1" fill="#593826" stroke="#140D0A" strokeWidth="1.0" />
    <circle cx="0" cy="-2" r="3.2" fill="#211C1C" />

    <g transform={`rotate(${swingDeg.toFixed(1)}, 0, 0)`}>
      <rect x="-9" y="1" width="18" height="4.5" rx="1" fill="#5E4332" stroke="#140D0A" strokeWidth="0.9" />
      <path
        d="M-9,5 C-11,16 -14,22 -18,28 L18,28 C14,22 11,16 9,5 Z"
        fill={`url(#${idPrefix}-bell-iron)`}
        stroke="#0F0C0C"
        strokeWidth="1.4"
      />
      <path d="M-12,24 L-7,8" stroke="#FFA44D" strokeWidth="2.0" opacity="0.62" strokeLinecap="round" />
      <ellipse cx="0" cy="28" rx="18.2" ry="4.0" fill="#292120" stroke="#0F0C0C" strokeWidth="1.1" />
      <g transform={`rotate(${(clapperDeg - swingDeg * 0.4).toFixed(1)}, 0, 12)`}>
        <line x1="0" y1="12" x2="0" y2="32" stroke="#1A1514" strokeWidth="2.4" />
        <circle cx="0" cy="33" r="3.6" fill="#C97D42" stroke="#1C100A" strokeWidth="0.9" />
      </g>
    </g>

    {ringPulse > 0.08 && (
      <g fill="none" stroke="#FFE082" strokeLinecap="round" opacity={(ringPulse * 0.85).toFixed(2)}>
        <path d="M-24,18 Q-30,26 -24,34" strokeWidth="2.0" />
        <path d="M24,18 Q30,26 24,34" strokeWidth="2.0" />
        <path d="M-31,14 Q-39,26 -31,38" strokeWidth="1.3" opacity="0.7" />
        <path d="M31,14 Q39,26 31,38" strokeWidth="1.3" opacity="0.7" />
      </g>
    )}
  </g>
);

export const TimberMinePortalProp: React.FC<{
  idPrefix: string;
  fireSurge?: number;
  scale?: number;
}> = ({ idPrefix, fireSurge = 1, scale = 1 }) => {
  const op = Math.min(1, 0.86 * fireSurge);
  const rimOp = Math.min(0.85, 0.56 * fireSurge).toFixed(2);
  return (
    <g transform={`scale(${scale})`}>
      <defs>
        <radialGradient id={`${idPrefix}-shaft-glow`} cx="50%" cy="66%" r="60%">
          <stop offset="0%" stopColor="#FFF0B0" stopOpacity="0.98" />
          <stop offset="36%" stopColor="#FF721C" stopOpacity="0.92" />
          <stop offset="74%" stopColor="#4A150B" stopOpacity="0.98" />
          <stop offset="100%" stopColor="#0C0707" />
        </radialGradient>
        <linearGradient id={`${idPrefix}-beam-lit`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#523121" />
          <stop offset="60%" stopColor="#331E15" />
          <stop offset="100%" stopColor="#69341D" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-beam-side`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1E120D" />
          <stop offset="100%" stopColor="#3B1F14" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-rock-face`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#383133" />
          <stop offset="58%" stopColor="#231E20" />
          <stop offset="100%" stopColor="#120F10" />
        </linearGradient>
      </defs>

      {/* 2.5D Angular Rocky Hillside Embankment (layered cliff planes + strata facets) */}
      <polygon
        points="-148,58 -128,-22 -84,-68 -18,-92 48,-82 108,-42 140,14 146,58"
        fill="#191517"
        stroke="#0B090A"
        strokeWidth="1.8"
      />
      {/* Left sunlit rocky facet */}
      <polygon points="-136,56 -116,-14 -74,-58 -36,-72 -58,56" fill={`url(#${idPrefix}-rock-face)`} stroke="#0E0B0C" strokeWidth="1.2" />
      {/* Right deeper shaded rock escarpment */}
      <polygon points="56,-76 104,-38 134,16 140,56 64,56" fill="#1F1A1B" stroke="#0C090A" strokeWidth="1.2" />
      {/* Top horizontal strata brow overhanging the portal */}
      <polygon points="-92,-56 -16,-84 62,-72 96,-44 58,-38 -58,-40" fill="#2E282A" stroke="#100D0E" strokeWidth="1.2" />
      {/* Subtle amber rock-edge bounce lines catching flames */}
      <path d="M-82,-38 L-58,42 M76,-34 L94,40" stroke="#7A442A" strokeWidth="1.8" opacity="0.46" fill="none" />

      {/* Deep recessed 2.5D tunnel cavity */}
      <polygon points="-64,56 -56,-34 56,-34 64,56" fill={`url(#${idPrefix}-shaft-glow)`} stroke="#0D0706" strokeWidth="2.0" />

      {/* Perspective tunnel lagging boards (side walls converging inward) */}
      <g stroke="#29150E" strokeWidth="1.4" opacity="0.72">
        <line x1="-60" y1="-16" x2="-30" y2="-10" />
        <line x1="-61" y1="6" x2="-30" y2="8" />
        <line x1="-63" y1="28" x2="-30" y2="26" />
        <line x1="60" y1="-16" x2="30" y2="-10" />
        <line x1="61" y1="6" x2="30" y2="8" />
        <line x1="63" y1="28" x2="30" y2="26" />
      </g>

      {/* 3 receding inner 2.5D perspective timber bent frames shrinking toward vanishing point */}
      {[
        { x: 46, t: -24, b: 52, w: 9, c: "#3B1F14" },
        { x: 35, t: -16, b: 48, w: 6.5, c: "#542312" },
        { x: 25, t: -9, b: 45, w: 4.5, c: "#782E12" },
      ].map((bent, i) => (
        <g key={i} opacity={0.92 - i * 0.14}>
          <rect x={-bent.x} y={bent.t} width={bent.w} height={bent.b - bent.t} fill={bent.c} stroke="#140906" strokeWidth="0.9" />
          <rect x={bent.x - bent.w} y={bent.t} width={bent.w} height={bent.b - bent.t} fill={bent.c} stroke="#140906" strokeWidth="0.9" />
          <rect x={-bent.x - 2} y={bent.t} width={(bent.x + 2) * 2} height={bent.w} fill={bent.c} stroke="#140906" strokeWidth="0.9" />
        </g>
      ))}

      {/* Roaring layered tongues of fire whipping out of the recessed 2.5D tunnel */}
      <g opacity={op}>
        <path d="M-40,54 Q-46,20 -22,-6 Q-16,14 -6,4 Q-10,-24 6,-36 Q20,-12 14,12 Q28,-2 34,22 Q44,38 38,54 Z" fill="#FF5A14" />
        <path d="M-26,54 Q-30,28 -12,8 Q-4,22 6,-10 Q18,14 22,32 Q28,42 22,54 Z" fill="#FFAE2B" />
        <path d="M-12,54 Q-10,36 0,22 Q8,36 12,54 Z" fill="#FFF0A8" />
      </g>

      {/* Heavy 2.5D beveled outer timber retaining wall wing posts (left & right depth returns) */}
      <polygon points="-92,58 -72,56 -66,-36 -84,-32" fill="#2A1912" stroke="#0F0908" strokeWidth="1.2" />
      <polygon points="92,58 72,56 66,-36 84,-32" fill="#24150F" stroke="#0F0908" strokeWidth="1.2" />

      {/* Heavy 2.5D beveled outer left vertical timber post (front + shaded side return + bolt plates) */}
      <rect x="-74" y="-44" width="18" height="102" fill={`url(#${idPrefix}-beam-lit)`} stroke="#0F0908" strokeWidth="1.6" />
      <polygon points="-56,-44 -48,-38 -48,54 -56,58" fill={`url(#${idPrefix}-beam-side)`} stroke="#0F0908" strokeWidth="1.2" />
      <line x1="-55" y1="-34" x2="-55" y2="54" stroke="#FF9238" strokeWidth="1.6" opacity={rimOp} />
      <circle cx="-65" cy="-24" r="2.2" fill="#1C1818" />
      <circle cx="-65" cy="18" r="2.2" fill="#1C1818" />

      {/* Heavy 2.5D beveled outer right vertical timber post */}
      <rect x="56" y="-40" width="18" height="98" fill={`url(#${idPrefix}-beam-lit)`} stroke="#0F0908" strokeWidth="1.6" />
      <polygon points="56,-40 48,-34 48,54 56,58" fill={`url(#${idPrefix}-beam-side)`} stroke="#0F0908" strokeWidth="1.2" />
      <line x1="55" y1="-32" x2="55" y2="54" stroke="#FF9238" strokeWidth="1.6" opacity={rimOp} />
      <circle cx="65" cy="-20" r="2.2" fill="#1C1818" />
      <circle cx="65" cy="20" r="2.2" fill="#1C1818" />

      {/* Beveled 2.5D collapsed header lintel beam (front + glowing underside soffit + end cap) */}
      <g transform="rotate(-5.2, 0, -36)">
        <rect x="-86" y="-52" width="172" height="18" rx="1.5" fill={`url(#${idPrefix}-beam-lit)`} stroke="#0F0908" strokeWidth="1.7" />
        <polygon points="-84,-34 84,-34 76,-27 -76,-27" fill="#59220F" stroke="#0F0908" strokeWidth="1.2" />
        <polygon points="86,-52 94,-46 94,-30 86,-34" fill="#21120D" stroke="#0F0908" strokeWidth="1.2" />
        <line x1="-74" y1="-33" x2="74" y2="-33" stroke="#FF9436" strokeWidth="2.0" opacity={rimOp} />
        <rect x="-72" y="-48" width="12" height="10" rx="1" fill="#26201E" stroke="#0D0A0A" strokeWidth="0.9" />
        <rect x="60" y="-48" width="12" height="10" rx="1" fill="#26201E" stroke="#0D0A0A" strokeWidth="0.9" />
      </g>

      {/* Collapsed 2.5D splintered diagonal brace with lit side facet */}
      <polygon points="-48,-24 -32,-28 16,56 -2,56" fill="#2E1911" stroke="#0F0806" strokeWidth="1.4" />
      <polygon points="-32,-28 -24,-24 23,56 16,56" fill="#542716" stroke="#0F0806" strokeWidth="1.0" />
      <line x1="-29" y1="-26" x2="17" y2="54" stroke="#FF8D33" strokeWidth="1.6" opacity={rimOp} />

      {/* Perspective converging iron mine-cart rails with 3D wooden ties */}
      <g>
        {[0, 1, 2, 3, 4].map((i) => {
          const y = 50 + i * 9.5;
          const xL = -26 + i * 16;
          const xR = 22 + i * 21;
          return (
            <g key={i}>
              <polygon
                points={`${xL},${y} ${xR},${y - 3} ${xR + 3},${y + 2} ${xL + 2},${y + 5}`}
                fill="#3A241A"
                stroke="#140C09"
                strokeWidth="0.8"
              />
            </g>
          );
        })}
        <path d="M-20,46 Q-6,68 42,92" fill="none" stroke="#181414" strokeWidth="4.6" />
        <path d="M-20,46 Q-6,68 42,92" fill="none" stroke="#6E5A50" strokeWidth="1.6" />
        <path d="M16,46 Q34,68 96,88" fill="none" stroke="#181414" strokeWidth="4.6" />
        <path d="M16,46 Q34,68 96,88" fill="none" stroke="#6E5A50" strokeWidth="1.6" />
      </g>
    </g>
  );
};

export const MudPuddleSplashProp: React.FC<{
  splash?: number;
  width?: number;
  scale?: number;
}> = ({ splash = 0.5, width = 76, scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <ellipse cx="0" cy="0" rx={width / 2} ry="8.5" fill="#1C1513" stroke="#0D0A09" strokeWidth="1.1" />
    <ellipse cx="-6" cy="-1" rx={width * 0.32} ry="4.4" fill="#9E4A24" opacity="0.46" />
    <ellipse cx="8" cy="1" rx={width * 0.18} ry="2.2" fill="#FF983D" opacity="0.34" />
    {splash > 0.1 && (
      <g opacity={Math.min(1, splash).toFixed(2)}>
        <ellipse
          cx="0"
          cy="0"
          rx={(width * 0.28 + splash * 12).toFixed(1)}
          ry={(4 + splash * 2.5).toFixed(1)}
          fill="none"
          stroke="#C98A5E"
          strokeWidth="1.1"
          opacity="0.58"
        />
        <circle cx={(-16 * splash).toFixed(1)} cy={(-18 * splash).toFixed(1)} r="2.2" fill="#4D352B" />
        <circle cx={(19 * splash).toFixed(1)} cy={(-14 * splash).toFixed(1)} r="1.9" fill="#5E4032" />
      </g>
    )}
  </g>
);

/**
 * Subtle dark drifting charred ash flakes replacing the old cartoon orange-outlined sticks.
 */
export const BurningSplintersOverlay: React.FC<{
  phase?: number;
}> = ({ phase = 0 }) => (
  <g pointerEvents="none">
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
      const t = (phase * 0.28 + i * 0.13) % 1;
      const sx = 92 + ((i * 97 + t * 520) % 610);
      const sy = 84 + Math.sin(t * Math.PI * 2.6 + i) * 34 + i * 30;
      const rx = 2.6 + (i % 3) * 0.9;
      return (
        <ellipse
          key={`ash-${i}`}
          cx={sx.toFixed(1)}
          cy={sy.toFixed(1)}
          rx={rx}
          ry={1.3 + (i % 2) * 0.5}
          fill="#171211"
          opacity="0.46"
          transform={`rotate(${(i * 42 + t * 110).toFixed(0)}, ${sx.toFixed(1)}, ${sy.toFixed(1)})`}
        />
      );
    })}
  </g>
);
