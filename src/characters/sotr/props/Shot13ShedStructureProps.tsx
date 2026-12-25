import React from "react";

/**
 * Secondary reusable props for Shot 13 (Hattie Meeny's true 2.5D back-shed):
 *   - `OakLiquorBarrelProp` (curved staves, riveted iron hoops, bung plug, brass spigot)
 *   - `HangingShedLanternProp` (swaying chain, iron cage, warm oil glass core & halo)
 *   - `MossyStepsAndWeedsProp` (2.5D beveled mossy cobblestone steps & swaying wild grass tufts)
 */

export const OakLiquorBarrelProp: React.FC<{
  idPrefix: string;
  scale?: number;
  withSpigot?: boolean;
  rotateDeg?: number;
}> = ({ idPrefix, scale = 1, withSpigot = false, rotateDeg = 0 }) => (
  <g transform={`rotate(${rotateDeg}) scale(${scale})`}>
    <defs>
      <linearGradient id={`${idPrefix}-oak`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#26180F" />
        <stop offset="28%" stopColor="#69452C" />
        <stop offset="56%" stopColor="#523522" />
        <stop offset="100%" stopColor="#1D120C" />
      </linearGradient>
    </defs>

    <ellipse cx="0" cy="34" rx="22" ry="5" fill="#0B0807" opacity="0.52" />

    <path
      d="M-19,-30 C-27,-12 -27,12 -19,32 L19,32 C27,12 27,-12 19,-30 Z"
      fill={`url(#${idPrefix}-oak)`}
      stroke="#180F0A"
      strokeWidth="1.4"
    />
    {[-11, -3.5, 4, 11.5].map((sx) => (
      <path
        key={sx}
        d={`M${sx},-29 C${sx * 1.25},-8 ${sx * 1.25},8 ${sx},31`}
        fill="none"
        stroke="#21140C"
        strokeWidth="0.95"
        opacity="0.7"
      />
    ))}
    <ellipse cx="0" cy="-30" rx="19" ry="4.8" fill="#472E1E" stroke="#180F0A" strokeWidth="1.2" />
    <circle cx="5" cy="-30" r="2.2" fill="#2A1B12" stroke="#140C08" strokeWidth="0.7" />

    {[-22, -8, 10, 24].map((hy, hi) => (
      <path
        key={hy}
        d={`M${hi === 0 || hi === 3 ? -21 : -24.5},${hy} Q0,${hy + 4.2} ${hi === 0 || hi === 3 ? 21 : 24.5},${hy}`}
        fill="none"
        stroke="#2F333A"
        strokeWidth="3.8"
      />
    ))}
    <line x1="-18" y1="-20" x2="-15" y2="-20" stroke="#7A7F8A" strokeWidth="0.9" opacity="0.55" />

    {withSpigot && (
      <g transform="translate(8, 22)">
        <rect x="0" y="-2" width="10" height="4" rx="1" fill="#C4923A" stroke="#362208" strokeWidth="0.75" />
        <rect x="8" y="0" width="3" height="6" rx="0.8" fill="#9E7128" stroke="#362208" strokeWidth="0.65" />
        <line x1="4" y1="-5" x2="8" y2="-5" stroke="#E8C272" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    )}
  </g>
);

export const HangingShedLanternProp: React.FC<{
  idPrefix: string;
  swingDeg: number;
  flicker: number;
  chainLen?: number;
  scale?: number;
}> = ({ idPrefix, swingDeg, flicker, chainLen = 28, scale = 1 }) => {
  const glowOpacity = Math.min(0.68, 0.28 * flicker);
  return (
    <g transform={`rotate(${swingDeg}) scale(${scale})`}>
      <defs>
        <radialGradient id={`${idPrefix}-halo`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE18C" stopOpacity={glowOpacity} />
          <stop offset="48%" stopColor="#F59B38" stopOpacity={glowOpacity * 0.42} />
          <stop offset="100%" stopColor="#F58624" stopOpacity="0" />
        </radialGradient>
      </defs>

      <line x1="0" y1="0" x2="0" y2={chainLen} stroke="#1B191C" strokeWidth="2.1" strokeDasharray="4 2" />
      <circle cx="0" cy={chainLen + 2} r="3.4" fill="none" stroke="#242226" strokeWidth="1.4" />

      <g transform={`translate(0, ${chainLen + 18})`}>
        <circle cx="0" cy="0" r={46 + flicker * 8} fill={`url(#${idPrefix}-halo)`} pointerEvents="none" />
        <polygon points="-11,-8 11,-8 6,-15 -6,-15" fill="#292C33" stroke="#111216" strokeWidth="1" />
        <rect x="-6.5" y="-8" width="13" height="16" rx="2.5" fill="#FFE69A" stroke="#4D3316" strokeWidth="1.1" />
        <ellipse cx="0" cy="1" rx="2.6" ry={4.6 * Math.min(1.2, flicker * 0.88)} fill="#FFFDF0" />
        <line x1="-6.8" y1="-8" x2="-7.8" y2="8" stroke="#1D1F24" strokeWidth="1.4" />
        <line x1="6.8" y1="-8" x2="7.8" y2="8" stroke="#1D1F24" strokeWidth="1.4" />
        <line x1="0" y1="-8" x2="0" y2="8" stroke="#1D1F24" strokeWidth="0.9" opacity="0.65" />
        <path d="M-9,8 L9,8 L7,14 L-7,14 Z" fill="#2F3238" stroke="#111216" strokeWidth="1" />
      </g>
    </g>
  );
};

export const MossyStepsAndWeedsProp: React.FC<{
  idPrefix: string;
  swayDeg: number;
  scale?: number;
}> = ({ idPrefix, swayDeg, scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <defs>
      <linearGradient id={`${idPrefix}-stone`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#72786D" />
        <stop offset="50%" stopColor="#4A5049" />
        <stop offset="100%" stopColor="#262A26" />
      </linearGradient>
    </defs>

    {/* 2.5D top tread + front riser face + shaded left return edge */}
    <polygon points="-58,0 60,0 68,8 -64,8" fill="#81877B" stroke="#191C19" strokeWidth="1.1" />
    <rect x="-64" y="8" width="132" height="12" fill={`url(#${idPrefix}-stone)`} stroke="#191C19" strokeWidth="1.2" />
    <polygon points="-68,20 74,20 82,28 -74,28" fill="#6D7369" stroke="#191C19" strokeWidth="1.1" />
    <rect x="-74" y="28" width="156" height="14" fill="#3B3E3A" stroke="#151715" strokeWidth="1.2" />

    <ellipse cx="-34" cy="7" rx="14" ry="3.2" fill="#4E6E3B" opacity="0.88" />
    <ellipse cx="26" cy="24" rx="18" ry="3.6" fill="#3D592E" opacity="0.88" />
    <ellipse cx="-8" cy="27" rx="9" ry="2.4" fill="#5A7A42" opacity="0.72" />

    {[
      { x: -56, h: 42, lean: -12, col: "#2D4726" },
      { x: -46, h: 56, lean: 4, col: "#3F6332" },
      { x: -34, h: 36, lean: 14, col: "#527A40" },
      { x: 34, h: 44, lean: -10, col: "#334F2A" },
      { x: 48, h: 62, lean: 2, col: "#486B38" },
      { x: 58, h: 46, lean: 14, col: "#2A4224" },
    ].map((b, i) => (
      <g key={i} transform={`translate(${b.x}, 24) rotate(${swayDeg * (0.7 + (i % 3) * 0.25) + b.lean})`}>
        <path
          d={`M0,0 Q${i % 2 === 0 ? -4 : 4},${-b.h * 0.55} 0,${-b.h}`}
          fill="none"
          stroke={b.col}
          strokeWidth={i % 2 === 0 ? 3.2 : 2.6}
          strokeLinecap="round"
        />
        {i === 1 && <circle cx="0" cy={-b.h} r="2.6" fill="#D9B84A" />}
        {i === 4 && <circle cx="0" cy={-b.h} r="2.2" fill="#E3D29C" />}
      </g>
    ))}
  </g>
);
