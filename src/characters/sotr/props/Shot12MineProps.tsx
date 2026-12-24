import React from "react";

/**
 * Standalone reusable 2.5D props for Shot 12 (Coal Mine Fire Flashback).
 * Every prop renders identically inside the composite Shot 12 stage AND
 * isolated inside the Prop Library Preview Inspector.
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
        <stop offset="0%" stopColor="#FFF6B8" stopOpacity="0.92" />
        <stop offset="45%" stopColor="#FFD25E" stopOpacity="0.48" />
        <stop offset="100%" stopColor="#FFA228" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${idPrefix}-dome`} x1="0" y1="0" x2="1" y2="0.4">
        <stop offset="0%" stopColor="#52565E" />
        <stop offset="55%" stopColor="#2C2F36" />
        <stop offset="100%" stopColor="#14161A" />
      </linearGradient>
    </defs>
    {/* Dark ribbed iron dome & protective brow rim */}
    <path
      d="M-19,4 C-19,-14 -11,-21 0,-21 C11,-21 19,-14 19,4 Z"
      fill={`url(#${idPrefix}-dome)`}
      stroke="#0C0D10"
      strokeWidth="1.4"
    />
    <path d="M-23,4 Q0,-1 23,4 Q0,9 -23,4 Z" fill="#23252A" stroke="#0C0D10" strokeWidth="1.2" />
    {/* Center steel ridge & brass lamp bezel */}
    <path d="M0,-21 L0,-3" stroke="#6E737D" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
    <rect x="-5" y="-12" width="10" height="9" rx="2.5" fill="#7D6238" stroke="#1F160A" strokeWidth="1.0" />
    <circle cx="0" cy="-7.5" r="3.4" fill={lampOn ? "#FFF2A8" : "#4A4E54"} />
    {lampOn && <circle cx="0" cy="-7.5" r="14" fill={`url(#${idPrefix}-lamp-beam)`} pointerEvents="none" />}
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
        <stop offset="0%" stopColor="#7D4933" />
        <stop offset="52%" stopColor="#4A2E26" />
        <stop offset="100%" stopColor="#261C1B" />
      </linearGradient>
    </defs>
    {showCable && (
      <>
        {/* Diagonal steel hoist cable stretching toward hoist house & shaft */}
        <line x1="-22" y1="-26" x2="88" y2="86" stroke="#1A181B" strokeWidth="2.4" opacity="0.86" />
        <line x1="-24" y1="4" x2="-46" y2="96" stroke="#1A181B" strokeWidth="2.4" opacity="0.9" />
      </>
    )}
    <g transform={`rotate(${wheelDeg.toFixed(1)})`}>
      {/* Outer rusted pulley rim */}
      <circle cx="0" cy="0" r="34" fill="none" stroke={`url(#${idPrefix}-rust)`} strokeWidth="7.5" />
      <circle cx="0" cy="0" r="37.5" fill="none" stroke="#1C1412" strokeWidth="1.4" />
      <circle cx="0" cy="0" r="30.5" fill="none" stroke="#B06F4A" strokeWidth="1.1" opacity="0.48" />
      {/* 8 riveted steel spokes */}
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
      {/* Center cast-iron axle hub */}
      <circle cx="0" cy="0" r="8.5" fill="#3B2B26" stroke="#140F0E" strokeWidth="1.6" />
      <circle cx="0" cy="0" r="3.4" fill="#A67A5B" />
    </g>
    {/* Warm orange fire rim glint on bottom wheel arc */}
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
        <stop offset="0%" stopColor="#63534A" />
        <stop offset="48%" stopColor="#3B312E" />
        <stop offset="100%" stopColor="#1E1818" />
      </linearGradient>
    </defs>
    {/* Timber gallows arm bracket */}
    <rect x="-26" y="-8" width="52" height="7" rx="1.5" fill="#3B251A" stroke="#140D0A" strokeWidth="1.2" />
    <circle cx="0" cy="-2" r="3.2" fill="#211C1C" />

    {/* Swinging iron warning bell assembly */}
    <g transform={`rotate(${swingDeg.toFixed(1)}, 0, 0)`}>
      {/* Yoke bar */}
      <rect x="-9" y="1" width="18" height="4.5" rx="1" fill="#5E4332" stroke="#140D0A" strokeWidth="0.9" />
      {/* Bell flare body */}
      <path
        d="M-9,5 C-11,16 -14,22 -18,28 L18,28 C14,22 11,16 9,5 Z"
        fill={`url(#${idPrefix}-bell-iron)`}
        stroke="#0F0C0C"
        strokeWidth="1.4"
      />
      {/* Fiery highlight reflecting shaft flames */}
      <path d="M-12,24 L-7,8" stroke="#FFA44D" strokeWidth="2.0" opacity="0.62" strokeLinecap="round" />
      {/* Rim */}
      <ellipse cx="0" cy="28" rx="18.2" ry="4.0" fill="#292120" stroke="#0F0C0C" strokeWidth="1.1" />
      {/* Lagging clapper */}
      <g transform={`rotate(${(clapperDeg - swingDeg * 0.4).toFixed(1)}, 0, 12)`}>
        <line x1="0" y1="12" x2="0" y2="32" stroke="#1A1514" strokeWidth="2.4" />
        <circle cx="0" cy="33" r="3.6" fill="#C97D42" stroke="#1C100A" strokeWidth="0.9" />
      </g>
    </g>

    {/* Crisp amber sound shockwave arcs when bell strikes peak */}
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
  const op = Math.min(1, 0.85 * fireSurge);
  return (
    <g transform={`scale(${scale})`}>
      <defs>
        <radialGradient id={`${idPrefix}-shaft-glow`} cx="50%" cy="68%" r="58%">
          <stop offset="0%" stopColor="#FFF0A8" stopOpacity="0.96" />
          <stop offset="38%" stopColor="#FF6B1A" stopOpacity="0.92" />
          <stop offset="76%" stopColor="#52160D" stopOpacity="0.98" />
          <stop offset="100%" stopColor="#0E0808" />
        </radialGradient>
        <linearGradient id={`${idPrefix}-beam`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3B241A" />
          <stop offset="50%" stopColor="#261712" />
          <stop offset="100%" stopColor="#522B1A" />
        </linearGradient>
      </defs>

      {/* Dark rocky hillside embankment surrounding the mine entrance */}
      <path
        d="M-136,56 Q-122,-42 -68,-74 Q0,-92 68,-68 Q116,-36 134,56 Z"
        fill="#211D1E"
        stroke="#0D0B0C"
        strokeWidth="2.0"
      />
      <path d="M-116,42 Q-76,-46 -12,-58 M34,-54 Q88,-34 114,42" stroke="#362F30" strokeWidth="4" opacity="0.55" fill="none" />

      {/* Roaring recessed tunnel cavity */}
      <path
        d="M-58,56 L-50,-32 L50,-32 L58,56 Z"
        fill={`url(#${idPrefix}-shaft-glow)`}
        stroke="#0D0706"
        strokeWidth="2.4"
      />

      {/* Roaring layered tongues of fire whipping out of collapsed portal */}
      <g opacity={op}>
        <path d="M-44,54 Q-52,18 -26,-8 Q-20,16 -8,6 Q-12,-28 6,-42 Q22,-14 14,12 Q32,-2 38,24 Q48,40 42,54 Z" fill="#FF5A14" />
        <path d="M-30,54 Q-34,26 -14,6 Q-6,22 6,-12 Q20,14 26,34 Q32,44 26,54 Z" fill="#FFAE2B" />
        <path d="M-14,54 Q-12,34 -2,20 Q10,34 14,54 Z" fill="#FFF0A8" />
      </g>

      {/* Heavy charred vertical timber posts & snapped diagonal collapsed lintel */}
      <rect x="-66" y="-42" width="18" height="98" fill={`url(#${idPrefix}-beam)`} stroke="#0F0908" strokeWidth="1.8" />
      <rect x="48" y="-36" width="18" height="92" fill={`url(#${idPrefix}-beam)`} stroke="#0F0908" strokeWidth="1.8" />
      <g transform="rotate(-6.5, 0, -34)">
        <rect x="-78" y="-48" width="156" height="19" rx="2" fill={`url(#${idPrefix}-beam)`} stroke="#0F0908" strokeWidth="1.8" />
        <line x1="-68" y1="-32" x2="68" y2="-32" stroke="#FF8D33" strokeWidth="1.9" opacity="0.68" />
      </g>
      {/* Collapsed jagged splintered cross-brace falling diagonally across mouth */}
      <polygon points="-46,-26 -30,-30 16,56 -2,56" fill="#2A1710" stroke="#0F0806" strokeWidth="1.6" />
      <line x1="-30" y1="-28" x2="14" y2="54" stroke="#FF7824" strokeWidth="1.6" opacity="0.72" />

      {/* Iron mine-cart rails curving out into the muddy yard */}
      <g stroke="#292324" strokeWidth="2.8" fill="none">
        <path d="M-24,52 Q-10,72 34,90" />
        <path d="M18,52 Q36,70 86,86" />
      </g>
      {/* Rotten wooden rail ties */}
      {[0, 1, 2, 3].map((i) => (
        <line
          key={i}
          x1={-28 + i * 18}
          y1={56 + i * 9}
          x2={22 + i * 20}
          y2={52 + i * 9}
          stroke="#362218"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      ))}
    </g>
  );
};

export const MudPuddleSplashProp: React.FC<{
  splash?: number;
  width?: number;
  scale?: number;
}> = ({ splash = 0.5, width = 76, scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    {/* Dark wet mud puddle catching fiery orange sky reflection */}
    <ellipse cx="0" cy="0" rx={width / 2} ry="8.5" fill="#1C1513" stroke="#0D0A09" strokeWidth="1.1" />
    <ellipse cx="-6" cy="-1" rx={width * 0.32} ry="4.4" fill="#9E4A24" opacity="0.46" />
    <ellipse cx="8" cy="1" rx={width * 0.18} ry="2.2" fill="#FF983D" opacity="0.34" />
    {/* Expanding ripple & muddy splash droplets timed with running boots */}
    {splash > 0.1 && (
      <g opacity={Math.min(1, splash).toFixed(2)}>
        <ellipse
          cx="0"
          cy="0"
          rx={(width * 0.28 + splash * 14).toFixed(1)}
          ry={(4 + splash * 3).toFixed(1)}
          fill="none"
          stroke="#C98A5E"
          strokeWidth="1.1"
          opacity="0.65"
        />
        {[
          [-14, -10, -20, -22],
          [-6, -12, -10, -26],
          [10, -10, 18, -22],
          [18, -8, 28, -16],
        ].map(([x1, y1, x2, y2], idx) => (
          <path
            key={idx}
            d={`M${x1},0 Q${x1},${(y1 * splash).toFixed(1)} ${(x2 * (0.65 + splash * 0.35)).toFixed(1)},${(y2 * splash).toFixed(1)}`}
            fill="none"
            stroke="#3B2922"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        ))}
        <circle cx={(-18 * splash).toFixed(1)} cy={(-24 * splash).toFixed(1)} r="2.2" fill="#4D352B" />
        <circle cx={(22 * splash).toFixed(1)} cy={(-20 * splash).toFixed(1)} r="1.9" fill="#5E4032" />
      </g>
    )}
  </g>
);

export const BurningSplintersOverlay: React.FC<{
  phase?: number;
}> = ({ phase = 0 }) => {
  const splinters = [
    { x0: 120, y0: 250, vx: 380, vy: -110, rot: 22, len: 20, offset: 0.0 },
    { x0: 165, y0: 215, vx: 430, vy: -145, rot: -32, len: 16, offset: 0.28 },
    { x0: 140, y0: 265, vx: 480, vy: -60, rot: 14, len: 24, offset: 0.56 },
    { x0: 190, y0: 205, vx: 360, vy: -170, rot: -18, len: 14, offset: 0.78 },
    { x0: 110, y0: 225, vx: 520, vy: -95, rot: 40, len: 18, offset: 0.42 },
  ];
  return (
    <g pointerEvents="none">
      {splinters.map((sp, idx) => {
        const t = (phase * 0.55 + sp.offset) % 1;
        const x = sp.x0 + sp.vx * t;
        const y = sp.y0 + sp.vy * t + 74 * t * t;
        const deg = sp.rot + t * 240;
        const op = Math.sin(t * Math.PI);
        return (
          <g
            key={idx}
            transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${deg.toFixed(1)})`}
            opacity={op.toFixed(2)}
          >
            <rect
              x={-sp.len / 2}
              y="-1.8"
              width={sp.len}
              height="3.6"
              rx="1"
              fill="#24140D"
              stroke="#FF7B24"
              strokeWidth="0.9"
            />
            <circle cx={sp.len / 2} cy="0" r="2.6" fill="#FFD966" />
          </g>
        );
      })}
      {/* Thick drifting soot flakes across foreground */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const t = (phase * 0.34 + i * 0.14) % 1;
        const sx = 60 + ((i * 117 + t * 560) % 660);
        const sy = 54 + Math.sin(t * Math.PI * 3 + i) * 48 + i * 38;
        return (
          <ellipse
            key={`soot-${i}`}
            cx={sx.toFixed(1)}
            cy={sy.toFixed(1)}
            rx={3.4 + (i % 3)}
            ry={1.9 + (i % 2)}
            fill="#141110"
            opacity="0.58"
            transform={`rotate(${(i * 38 + t * 140).toFixed(0)}, ${sx.toFixed(1)}, ${sy.toFixed(1)})`}
          />
        );
      })}
    </g>
  );
};
