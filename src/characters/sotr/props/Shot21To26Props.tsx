import React from "react";

/**
 * Shared District 12 square/alley props for Shots 21–26:
 * snapped swinging hemp ropes, mud splashes & ripples, sniper rifle w/ scope & gunsmoke,
 * steel Peacekeeper baton, wooden crowd barricade, riot shield, and cracked brick alley wall.
 */

export const MudSplashBurstProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  intensity?: number;
  color?: string;
}> = React.memo(({ x, y, scale = 1, intensity = 1, color = "#4F3B2B" }) => {
  const op = Math.max(0.15, Math.min(1, intensity));
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={op}>
      <ellipse cx="0" cy="4" rx="26" ry="6.5" fill="#2B1F17" opacity="0.6" />
      <ellipse cx="0" cy="4" rx="18" ry="4.2" fill="#3B2B20" stroke="#7E6750" strokeWidth="0.9" opacity="0.72" />
      <path d="M-16,2 Q-22,-10 -28,-16 Q-20,-6 -11,0 Z" fill={color} />
      <path d="M-7,1 Q-10,-14 -14,-22 Q-5,-11 -2,0 Z" fill={color} />
      <path d="M6,1 Q10,-13 15,-20 Q8,-8 2,0 Z" fill={color} />
      <path d="M16,2 Q23,-9 28,-14 Q19,-4 12,0 Z" fill={color} />
      <circle cx="-24" cy="-22" r="2.2" fill={color} />
      <circle cx="-11" cy="-27" r="1.8" fill="#6E5440" />
      <circle cx="14" cy="-26" r="2.1" fill={color} />
      <circle cx="25" cy="-19" r="1.7" fill="#6E5440" />
      <circle cx="3" cy="-20" r="1.4" fill="#2A1E16" />
    </g>
  );
});
MudSplashBurstProp.displayName = "MudSplashBurstProp";

export const MudPuddleRipplesProp: React.FC<{
  x: number;
  y: number;
  rx?: number;
  ry?: number;
  ripplePhase?: number;
}> = React.memo(({ x, y, rx = 74, ry = 18, ripplePhase = 0 }) => {
  const r1 = 0.45 + (ripplePhase % 1) * 0.48;
  const r2 = 0.25 + ((ripplePhase + 0.5) % 1) * 0.62;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx="0" cy="0" rx={rx} ry={ry} fill="#2A211B" stroke="#18120E" strokeWidth="1.2" opacity="0.86" />
      <ellipse cx="-8" cy="-2" rx={rx * 0.72} ry={ry * 0.64} fill="#3F3630" opacity="0.48" />
      <ellipse cx="-14" cy="-3" rx={rx * 0.42} ry={ry * 0.34} fill="#76818C" opacity="0.22" />
      <ellipse cx="0" cy="1" rx={rx * r1} ry={ry * r1} fill="none" stroke="#8F8272" strokeWidth="1.2" opacity={0.58 * (1 - r1 * 0.75)} />
      <ellipse cx="0" cy="1" rx={rx * r2} ry={ry * r2} fill="none" stroke="#A89A86" strokeWidth="1.0" opacity={0.44 * (1 - r2 * 0.75)} />
    </g>
  );
});
MudPuddleRipplesProp.displayName = "MudPuddleRipplesProp";

export const SnappedHempRopeProp: React.FC<{
  leftX: number;
  rightX: number;
  y: number;
  swingDeg?: number;
  gapWidth?: number;
}> = React.memo(({ leftX, rightX, y, swingDeg = 12, gapWidth = 92 }) => {
  const midL = (leftX + rightX) * 0.5 - gapWidth * 0.5;
  const midR = (leftX + rightX) * 0.5 + gapWidth * 0.5;
  return (
    <g data-testid="snapped-hemp-rope">
      {/* Intact outer stanchion posts */}
      {[leftX, midL, midR, rightX].map((px, idx) => (
        <g key={idx} transform={`translate(${px}, ${y})`}>
          <ellipse cx="0" cy="76" rx="13" ry="4" fill="#100C09" opacity="0.45" />
          <rect x="-8" y="0" width="16" height="76" rx="2" fill="#4E3B2B" stroke="#1E150E" strokeWidth="1.4" />
          <rect x="-4.5" y="2" width="4" height="72" fill="#6E543E" opacity="0.55" />
          <rect x="-9.5" y="-3" width="19" height="6.5" rx="1.8" fill="#3B2B1F" stroke="#17100B" strokeWidth="1.2" />
          <rect x="-10" y="12" width="20" height="5" rx="2" fill="#B5976E" stroke="#362719" strokeWidth="1" />
        </g>
      ))}
      {/* Left intact rope segment */}
      <path d={`M${leftX} ${y + 15} Q${(leftX + midL) * 0.5} ${y + 34} ${midL} ${y + 15}`} fill="none" stroke="#2C2014" strokeWidth="10.5" strokeLinecap="round" />
      <path d={`M${leftX} ${y + 14} Q${(leftX + midL) * 0.5} ${y + 33} ${midL} ${y + 14}`} fill="none" stroke="#A68960" strokeWidth="7.2" strokeLinecap="round" />
      {/* Right intact rope segment */}
      <path d={`M${midR} ${y + 15} Q${(midR + rightX) * 0.5} ${y + 34} ${rightX} ${y + 15}`} fill="none" stroke="#2C2014" strokeWidth="10.5" strokeLinecap="round" />
      <path d={`M${midR} ${y + 14} Q${(midR + rightX) * 0.5} ${y + 33} ${rightX} ${y + 14}`} fill="none" stroke="#A68960" strokeWidth="7.2" strokeLinecap="round" />
      {/* Snapped left dangling frayed end */}
      <g transform={`translate(${midL}, ${y + 15}) rotate(${swingDeg})`}>
        <path d="M0 0 Q14 26 24 48" fill="none" stroke="#2C2014" strokeWidth="9.5" strokeLinecap="round" />
        <path d="M0 0 Q14 26 24 48" fill="none" stroke="#A68960" strokeWidth="6.4" strokeLinecap="round" />
        <path d="M24 48 L31 59 M24 48 L22 62 M24 48 L15 56" stroke="#C9AF85" strokeWidth="2.1" strokeLinecap="round" />
      </g>
      {/* Snapped right dangling frayed end */}
      <g transform={`translate(${midR}, ${y + 15}) rotate(${-swingDeg * 0.85})`}>
        <path d="M0 0 Q-16 22 -26 44" fill="none" stroke="#2C2014" strokeWidth="9.5" strokeLinecap="round" />
        <path d="M0 0 Q-16 22 -26 44" fill="none" stroke="#A68960" strokeWidth="6.4" strokeLinecap="round" />
        <path d="M-26 44 L-33 55 M-26 44 L-23 58 M-26 44 L-17 52" stroke="#C9AF85" strokeWidth="2.1" strokeLinecap="round" />
      </g>
    </g>
  );
});
SnappedHempRopeProp.displayName = "SnappedHempRopeProp";

export const SteelBatonProp: React.FC<{
  x: number;
  y: number;
  rotDeg?: number;
  scale?: number;
}> = React.memo(({ x, y, rotDeg = -28, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotDeg}) scale(${scale})`} data-testid="steel-baton-prop">
    <rect x="-3.4" y="-28" width="6.8" height="42" rx="3" fill="#2A303A" stroke="#101318" strokeWidth="1.2" />
    <line x1="-1.2" y1="-25" x2="-1.2" y2="10" stroke="#9AA8BA" strokeWidth="1.2" opacity="0.7" />
    <rect x="-4.8" y="4" width="9.6" height="4" rx="1" fill="#17191E" />
    <rect x="-3.8" y="8" width="7.6" height="16" rx="1.6" fill="#15171C" stroke="#090A0D" strokeWidth="1" />
    <line x1="-4" y1="12" x2="4" y2="12" stroke="#363B45" strokeWidth="0.9" />
    <line x1="-4" y1="16" x2="4" y2="16" stroke="#363B45" strokeWidth="0.9" />
  </g>
));
SteelBatonProp.displayName = "SteelBatonProp";

export const PeacekeeperRiotShieldProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  tiltDeg?: number;
}> = React.memo(({ x, y, scale = 1, tiltDeg = 0 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${tiltDeg}) scale(${scale})`} data-testid="peacekeeper-riot-shield">
    <path d="M-20,-34 L20,-34 L22,28 Q22,38 0,44 Q-22,38 -22,28 Z" fill="#DDE3EC" stroke="#1F242C" strokeWidth="2.0" />
    <path d="M-16,-30 L16,-30 L18,25 Q18,33 0,38 Q-18,33 -18,25 Z" fill="#B6C0CE" opacity="0.45" />
    {/* Reinforced viewport slit */}
    <rect x="-14" y="-20" width="28" height="11" rx="2" fill="#232B36" stroke="#11151B" strokeWidth="1.4" />
    <path d="M-12,-18 L8,-18 L-2,-11 L-12,-11 Z" fill="#8AA0BA" opacity="0.32" />
    {/* Vertical rib & bolts */}
    <rect x="-3" y="-6" width="6" height="40" rx="1" fill="#8C97A8" opacity="0.7" />
    <circle cx="-13" cy="-28" r="1.4" fill="#3A424E" />
    <circle cx="13" cy="-28" r="1.4" fill="#3A424E" />
    <circle cx="-13" cy="24" r="1.4" fill="#3A424E" />
    <circle cx="13" cy="24" r="1.4" fill="#3A424E" />
  </g>
));
PeacekeeperRiotShieldProp.displayName = "PeacekeeperRiotShieldProp";

export const WoodenBarricadeProp: React.FC<{
  x: number;
  y: number;
  width?: number;
  tiltDeg?: number;
}> = React.memo(({ x, y, width = 128, tiltDeg = 0 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${tiltDeg})`} data-testid="wooden-barricade-prop">
    <ellipse cx="0" cy="40" rx={width * 0.52} ry="6" fill="#100C09" opacity="0.4" />
    {/* A-frame sawhorse legs */}
    <polygon points={`${-width * 0.36},0 ${-width * 0.31},0 ${-width * 0.27},40 ${-width * 0.42},40`} fill="#3E2D20" stroke="#1A120C" strokeWidth="1.2" />
    <polygon points={`${width * 0.31},0 ${width * 0.36},0 ${width * 0.42},40 ${width * 0.27},40`} fill="#3E2D20" stroke="#1A120C" strokeWidth="1.2" />
    {/* Upper & lower plank rails */}
    <rect x={-width * 0.5} y="-2" width={width} height="13" rx="1.2" fill="#5D4532" stroke="#1F150E" strokeWidth="1.4" />
    <rect x={-width * 0.5} y="16" width={width} height="10" rx="1.2" fill="#4E3929" stroke="#1F150E" strokeWidth="1.3" />
    <line x1={-width * 0.46} y1="2" x2={width * 0.46} y2="2" stroke="#85654B" strokeWidth="1.1" opacity="0.55" />
    <circle cx={-width * 0.34} cy="4.5" r="1.4" fill="#231D18" />
    <circle cx={width * 0.34} cy="4.5" r="1.4" fill="#231D18" />
    <circle cx={-width * 0.34} cy="21" r="1.3" fill="#231D18" />
    <circle cx={width * 0.34} cy="21" r="1.3" fill="#231D18" />
  </g>
));
WoodenBarricadeProp.displayName = "WoodenBarricadeProp";

export const SniperRifleSmokeProp: React.FC<{
  x: number;
  y: number;
  rotDeg?: number;
  recoilPx?: number;
  muzzleFlash?: number;
  shellProgress?: number;
  scale?: number;
}> = React.memo(({ x, y, rotDeg = 28, recoilPx = 0, muzzleFlash = 0, shellProgress = 0, scale = 1 }) => {
  const sx = -recoilPx * Math.cos((rotDeg * Math.PI) / 180);
  const sy = -recoilPx * Math.sin((rotDeg * Math.PI) / 180);
  const shellX = 12 + shellProgress * 44;
  const shellY = -12 - Math.sin(shellProgress * Math.PI) * 28 + shellProgress * 34;

  return (
    <g transform={`translate(${x + sx}, ${y + sy}) scale(${scale})`} data-testid="sniper-rifle-smoke">
      <g transform={`rotate(${rotDeg})`}>
        {/* Wooden tactical stock & forend */}
        <polygon points="-44,-2 -12,-5 -10,6 -42,10 -48,14 -50,-4" fill="#2A2624" stroke="#0F0E0D" strokeWidth="1.4" />
        {/* Long matte cold steel barrel */}
        <rect x="-12" y="-5.5" width="112" height="7" rx="1" fill="#2A3038" stroke="#0E1115" strokeWidth="1.3" />
        <line x1="-10" y1="-3.5" x2="96" y2="-3.5" stroke="#8C9BAE" strokeWidth="1.2" opacity="0.72" />
        {/* Muzzle brake */}
        <rect x="98" y="-7.5" width="12" height="11" rx="1.2" fill="#1C2026" stroke="#0A0C0F" strokeWidth="1.2" />
        {/* Optical scope */}
        <rect x="-8" y="-17" width="44" height="8" rx="2" fill="#1F242C" stroke="#0C0E12" strokeWidth="1.2" />
        <rect x="34" y="-19" width="10" height="12" rx="1.5" fill="#161A20" stroke="#0A0C0F" strokeWidth="1" />
        <line x1="4" y1="-15" x2="32" y2="-15" stroke="#9EB4CC" strokeWidth="1" opacity="0.65" />
        <rect x="0" y="-9" width="4" height="5" fill="#242930" />
        <rect x="24" y="-9" width="4" height="5" fill="#242930" />
        {/* Bipod resting forward */}
        <line x1="68" y1="2" x2="82" y2="26" stroke="#22262C" strokeWidth="3" strokeLinecap="round" />
        <line x1="68" y1="2" x2="58" y2="26" stroke="#181B20" strokeWidth="2.6" strokeLinecap="round" />
        {/* Muzzle flash & bursting white gunsmoke */}
        {muzzleFlash > 0.04 && (
          <g transform="translate(114, -2)" opacity={Math.min(1, muzzleFlash)}>
            <polygon points="0,0 32,-18 22,-5 52,0 22,5 32,18" fill="#FFF3C2" stroke="#F59E0B" strokeWidth="1.2" />
            <ellipse cx="14" cy="0" rx="16" ry="8" fill="#FFFFFF" opacity="0.88" />
          </g>
        )}
        {/* Drifting gunsmoke plumes */}
        <g transform="translate(116, -4)" opacity={Math.min(0.88, 0.25 + muzzleFlash * 0.65 + shellProgress * 0.4)}>
          <circle cx={14 + shellProgress * 18} cy={-6 - shellProgress * 14} r={10 + shellProgress * 12} fill="#E6EAEF" opacity="0.68" />
          <circle cx={26 + shellProgress * 28} cy={-2 - shellProgress * 20} r={12 + shellProgress * 16} fill="#CFD6DE" opacity="0.52" />
          <circle cx={8 + shellProgress * 10} cy={6 - shellProgress * 8} r={8 + shellProgress * 9} fill="#F2F4F7" opacity="0.6" />
        </g>
      </g>
      {/* Spinning ejected brass shell casing */}
      {shellProgress > 0.02 && shellProgress < 0.98 && (
        <g transform={`translate(${shellX.toFixed(1)}, ${shellY.toFixed(1)}) rotate(${(shellProgress * 760).toFixed(0)})`}>
          <rect x="-4" y="-1.8" width="8" height="3.6" rx="0.8" fill="#F0C75E" stroke="#6E4E14" strokeWidth="0.7" />
          <rect x="-4" y="-1.8" width="2" height="3.6" fill="#B88724" />
        </g>
      )}
    </g>
  );
});
SniperRifleSmokeProp.displayName = "SniperRifleSmokeProp";

export const CrackedAlleyWallBackdrop: React.FC<{ idPrefix: string }> = React.memo(({ idPrefix }) => (
  <g data-testid="cracked-alley-wall">
    <defs>
      <linearGradient id={`${idPrefix}-wall-brick`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#56443B" />
        <stop offset="65%" stopColor="#3B2E28" />
        <stop offset="100%" stopColor="#261D19" />
      </linearGradient>
    </defs>
    {/* Main brick alley building facade */}
    <rect x="-120" y="18" width="926" height="254" fill={`url(#${idPrefix}-wall-brick)`} stroke="#1B1310" strokeWidth="1.5" />
    {/* Horizontal mortar lines */}
    {[48, 76, 104, 132, 160, 188, 216, 244].map((ry) => (
      <line key={ry} x1="-120" y1={ry} x2="806" y2={ry} stroke="#281E1A" strokeWidth="1.0" opacity="0.52" />
    ))}
    {/* Jagged masonry cracks */}
    <path d="M126 56 L138 92 L130 124 L144 168 L138 202" fill="none" stroke="#18120F" strokeWidth="1.8" opacity="0.75" />
    <path d="M562 42 L548 86 L556 128 L540 164 L548 216" fill="none" stroke="#18120F" strokeWidth="1.6" opacity="0.7" />
    {/* Darkened side alley opening */}
    <rect x="278" y="48" width="132" height="224" fill="#121014" />
    <polygon points="278,272 410,272 374,200 314,200" fill="#211C1D" />
    <rect x="272" y="40" width="144" height="12" fill="#2E2420" stroke="#150F0C" strokeWidth="1.2" />
    {/* Flaking painted shutters & dim paned windows */}
    {[56, 168, 464, 578].map((wx, i) => (
      <g key={wx} transform={`translate(${wx}, 76)`}>
        <rect x="-12" y="2" width="11" height="68" fill={i % 2 === 0 ? "#31403B" : "#44372E"} stroke="#161210" strokeWidth="1.1" />
        <rect x="57" y="2" width="11" height="68" fill={i % 2 === 0 ? "#31403B" : "#44372E"} stroke="#161210" strokeWidth="1.1" />
        <rect x="0" y="0" width="56" height="72" fill="#1E252E" stroke="#171210" strokeWidth="2.4" />
        <line x1="28" y1="0" x2="28" y2="72" stroke="#241C18" strokeWidth="2" />
        <line x1="0" y1="36" x2="56" y2="36" stroke="#241C18" strokeWidth="2" />
        <path d="M4 4 L24 24" stroke="#859AB2" strokeWidth="1.3" opacity="0.2" />
        <rect x="-4" y="70" width="64" height="7" fill="#463B34" stroke="#191411" strokeWidth="1.1" />
      </g>
    ))}
    {/* Weathered iron drainpipes */}
    <rect x="266" y="18" width="6" height="254" fill="#252427" />
    <rect x="416" y="18" width="6" height="254" fill="#252427" />
  </g>
));
CrackedAlleyWallBackdrop.displayName = "CrackedAlleyWallBackdrop";
