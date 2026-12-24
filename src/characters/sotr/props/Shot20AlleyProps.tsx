import React from "react";

/**
 * Weathered brick shopfronts with detailed paned windows and narrow shadowed side alley
 * flanking the left edge of District 12's reaping square.
 */
export const Shot20BrickShopfronts: React.FC<{ idPrefix: string }> = React.memo(({ idPrefix }) => (
  <g data-testid="shot20-brick-shopfronts">
    <defs>
      <linearGradient id={`${idPrefix}-alley-dark`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#09080A" />
        <stop offset="55%" stopColor="#121014" />
        <stop offset="100%" stopColor="#1C191F" stopOpacity="0.88" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-brick-a`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#5D443B" />
        <stop offset="100%" stopColor="#3B2B26" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-brick-b`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#4F443E" />
        <stop offset="100%" stopColor="#2F2824" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-pane-glow`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3C4654" />
        <stop offset="100%" stopColor="#1D222B" />
      </linearGradient>
    </defs>

    {/* Far left brick building (left side of narrow escape alley) */}
    <rect x="-195" y="42" width="164" height="238" fill={`url(#${idPrefix}-brick-a)`} stroke="#1B1310" strokeWidth="1.5" />
    <rect x="-199" y="34" width="172" height="12" fill="#2F2420" stroke="#18110E" strokeWidth="1.2" />
    {/* Brick courses */}
    {[72, 100, 128, 156, 184, 212].map((ry) => (
      <line key={ry} x1="-193" y1={ry} x2="-33" y2={ry} stroke="#2C1E1A" strokeWidth="0.9" opacity="0.45" />
    ))}
    {/* Upper paned windows */}
    {[-168, -108].map((wx) => (
      <g key={wx} transform={`translate(${wx}, 64)`}>
        <rect x="0" y="0" width="44" height="58" rx="1" fill={`url(#${idPrefix}-pane-glow)`} stroke="#1B1512" strokeWidth="2.2" />
        <line x1="22" y1="0" x2="22" y2="58" stroke="#241C18" strokeWidth="2" />
        <line x1="0" y1="28" x2="44" y2="28" stroke="#241C18" strokeWidth="2" />
        <rect x="-3" y="56" width="50" height="6" fill="#463832" stroke="#1B1412" strokeWidth="1.1" />
        <rect x="-3" y="-5" width="50" height="6" fill="#463832" stroke="#1B1412" strokeWidth="1.1" />
      </g>
    ))}
    {/* Ground awning & shopfront window */}
    <path d="M-192 162 L-34 162 L-26 178 L-198 178 Z" fill="#2F3B3A" stroke="#161C1B" strokeWidth="1.3" />
    <rect x="-176" y="178" width="128" height="72" fill="#1C2026" stroke="#261C18" strokeWidth="2.5" />
    <line x1="-133" y1="178" x2="-133" y2="250" stroke="#362822" strokeWidth="2.4" />
    <line x1="-90" y1="178" x2="-90" y2="250" stroke="#362822" strokeWidth="2.4" />
    <line x1="-176" y1="214" x2="-48" y2="214" stroke="#362822" strokeWidth="2" />

    {/* Narrow shadowed side alley (escape focal point behind Woodbine) */}
    <g data-testid="shot20-side-alley">
      <rect x="-31" y="52" width="58" height="232" fill={`url(#${idPrefix}-alley-dark)`} />
      {/* Receding cobble/brick floor inside alley */}
      <polygon points="-31,284 27,284 12,218 -14,218" fill="#1E1B1F" />
      <line x1="-14" y1="218" x2="-14" y2="112" stroke="#2A242B" strokeWidth="1" opacity="0.65" />
      <line x1="12" y1="218" x2="12" y2="112" stroke="#2A242B" strokeWidth="1" opacity="0.65" />
      {/* Distant clothesline & warm lantern glint deep in alley */}
      <path d="M-24 128 Q-2 138 22 124" stroke="#2F292F" strokeWidth="1.1" fill="none" />
      <circle cx="-1" cy="186" r="2.6" fill="#C99A4E" opacity="0.48" />
      <circle cx="-1" cy="186" r="9" fill="#C99A4E" opacity="0.1" />
      {/* Alley wooden lintel arch beam */}
      <rect x="-33" y="50" width="62" height="9" fill="#2A221E" stroke="#140F0D" strokeWidth="1.2" />
    </g>

    {/* Right-of-alley taller brick merchant shopfront */}
    <rect x="27" y="28" width="218" height="252" fill={`url(#${idPrefix}-brick-b)`} stroke="#1B1512" strokeWidth="1.5" />
    <rect x="23" y="20" width="226" height="12" fill="#2D2622" stroke="#171311" strokeWidth="1.2" />
    {/* Chimney */}
    <rect x="198" y="-12" width="26" height="36" fill="#463732" stroke="#1A1412" strokeWidth="1.2" />
    <rect x="194" y="-16" width="34" height="6" fill="#2F2522" stroke="#1A1412" strokeWidth="1" />
    {[62, 92, 122, 152, 182, 212, 242].map((ry) => (
      <line key={ry} x1="29" y1={ry} x2="243" y2={ry} stroke="#28211E" strokeWidth="0.9" opacity="0.42" />
    ))}
    {/* Three upper paned windows with shutters */}
    {[48, 114, 180].map((wx) => (
      <g key={wx} transform={`translate(${wx}, 56)`}>
        <rect x="-10" y="2" width="9" height="58" fill="#2F3B36" stroke="#181F1C" strokeWidth="1" />
        <rect x="47" y="2" width="9" height="58" fill="#2F3B36" stroke="#181F1C" strokeWidth="1" />
        <rect x="0" y="0" width="46" height="62" rx="1" fill={`url(#${idPrefix}-pane-glow)`} stroke="#1C1614" strokeWidth="2.2" />
        <line x1="23" y1="0" x2="23" y2="62" stroke="#221B18" strokeWidth="2" />
        <line x1="0" y1="30" x2="46" y2="30" stroke="#221B18" strokeWidth="2" />
        <path d="M2 2 L19 19" stroke="#8CA0B5" strokeWidth="1.2" opacity="0.22" />
        <rect x="-4" y="60" width="54" height="6" fill="#463C37" stroke="#1B1613" strokeWidth="1.1" />
      </g>
    ))}
    {/* Shop signage & paned display window */}
    <rect x="46" y="146" width="178" height="22" rx="2" fill="#25211F" stroke="#141110" strokeWidth="1.3" />
    <text x="135" y="161" textAnchor="middle" fill="#BFA886" fontSize="9.2" fontWeight="700" fontFamily="serif" letterSpacing="1.8">
      {"COAL & PROVISIONS"}
    </text>
    <rect x="52" y="176" width="106" height="72" fill="#1C2229" stroke="#2B221D" strokeWidth="2.6" />
    <line x1="87" y1="176" x2="87" y2="248" stroke="#352923" strokeWidth="2.2" />
    <line x1="122" y1="176" x2="122" y2="248" stroke="#352923" strokeWidth="2.2" />
    <line x1="52" y1="212" x2="158" y2="212" stroke="#352923" strokeWidth="2.0" />
    {/* Weathered timber shop door */}
    <rect x="174" y="176" width="48" height="104" fill="#3B2B22" stroke="#1C140F" strokeWidth="2.0" />
    <rect x="182" y="186" width="32" height="32" fill="#20262E" stroke="#241913" strokeWidth="1.5" />
    <circle cx="212" cy="236" r="2.8" fill="#B59352" />
    {/* Drainpipe down right edge */}
    <rect x="236" y="30" width="5" height="250" fill="#242326" />
  </g>
));

Shot20BrickShopfronts.displayName = "Shot20BrickShopfronts";

/** Tall weathered wooden street lamppost with iron lantern cage. */
export const WoodenLamppostProp: React.FC<{ x: number; y: number; scale?: number }> = React.memo(
  ({ x, y, scale = 1 }) => (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <rect x="-4.5" y="0" width="9" height="186" fill="#2F251E" stroke="#16110D" strokeWidth="1.2" />
      <rect x="-1.5" y="4" width="2.4" height="180" fill="#4B3B30" opacity="0.55" />
      {/* Base plinth */}
      <polygon points="-9,186 9,186 6,162 -6,162" fill="#261E19" stroke="#130E0B" strokeWidth="1.2" />
      {/* Crossbar arm */}
      <path d="M0 18 L24 8 L24 14 L0 26 Z" fill="#241D18" stroke="#120E0B" strokeWidth="1" />
      {/* Lantern cage */}
      <g transform="translate(22, 16)">
        <line x1="0" y1="-4" x2="0" y2="2" stroke="#1A1A1D" strokeWidth="1.8" />
        <polygon points="-9,2 9,2 13,8 -13,8" fill="#1F2124" stroke="#101113" strokeWidth="1.1" />
        <polygon points="-10,8 10,8 7,28 -7,28" fill="#D4C293" fillOpacity="0.34" stroke="#1D1F22" strokeWidth="1.4" />
        <line x1="0" y1="8" x2="0" y2="28" stroke="#1D1F22" strokeWidth="1" />
        <circle cx="0" cy="18" r="3.4" fill="#F7DC94" opacity="0.6" />
        <rect x="-8" y="28" width="16" height="4" rx="1" fill="#1E2023" />
      </g>
    </g>
  )
);

WoodenLamppostProp.displayName = "WoodenLamppostProp";

/** Thick sagging hemp rope barrier spanning weathered wooden stanchion posts. */
export const HempRopeBarrierProp: React.FC<{
  x1?: number;
  x2?: number;
  y?: number;
  postCount?: number;
}> = React.memo(({ x1 = -240, x2 = 960, y = 304, postCount = 7 }) => {
  const step = (x2 - x1) / (postCount - 1);
  const posts = Array.from({ length: postCount }, (_, i) => x1 + i * step);

  return (
    <g data-testid="shot20-hemp-rope-barrier">
      {/* Upper & lower braided sagging hemp ropes */}
      {posts.slice(0, -1).map((px, i) => {
        const nx = posts[i + 1];
        const mx = (px + nx) * 0.5;
        return (
          <g key={`seg-${i}`}>
            <path
              d={`M${px} ${y + 16} Q${mx} ${y + 38} ${nx} ${y + 16}`}
              fill="none"
              stroke="#2C2014"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d={`M${px} ${y + 15} Q${mx} ${y + 37} ${nx} ${y + 15}`}
              fill="none"
              stroke="#9D815B"
              strokeWidth="8.2"
              strokeLinecap="round"
            />
            <path
              d={`M${px} ${y + 14} Q${mx} ${y + 36} ${nx} ${y + 14}`}
              fill="none"
              stroke="#C9AF85"
              strokeWidth="3.2"
              strokeDasharray="6 7"
              strokeLinecap="round"
            />
          </g>
        );
      })}
      {/* Sturdy wooden stanchion posts with coiled rope wraps */}
      {posts.map((px, i) => (
        <g key={`post-${i}`} transform={`translate(${px}, ${y})`}>
          <ellipse cx="0" cy="86" rx="14" ry="4.5" fill="#100C09" opacity="0.45" />
          <rect x="-8.5" y="0" width="17" height="86" rx="2" fill="#4E3B2B" stroke="#1E150E" strokeWidth="1.4" />
          <rect x="-5" y="2" width="4.5" height="82" fill="#6E543E" opacity="0.55" />
          <rect x="-10" y="-3" width="20" height="7" rx="2" fill="#3B2B1F" stroke="#17100B" strokeWidth="1.2" />
          {/* Coiled rope collar */}
          <rect x="-10.5" y="12" width="21" height="5" rx="2" fill="#B5976E" stroke="#362719" strokeWidth="1" />
          <rect x="-10.5" y="18" width="21" height="5" rx="2" fill="#9A7E56" stroke="#362719" strokeWidth="1" />
        </g>
      ))}
    </g>
  );
});

HempRopeBarrierProp.displayName = "HempRopeBarrierProp";
