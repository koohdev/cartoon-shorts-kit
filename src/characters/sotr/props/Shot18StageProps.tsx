import React from "react";

/**
 * Hand-crafted props for Shot 18 (Drusilla Sickle Reaping Stage):
 *   - DrusillaFascinatorHat: sculpted scarlet-and-gold feather fascinator crowning Drusilla
 *   - VintageBroadcastCamera: spinning steel film reels, brass lens turret, oak tripod
 *   - VintageChromeMicProp: gleaming foreground ribbon microphone & heavy stand
 *   - ReapingLecternProp: carved mahogany podium with District 12 gold crest
 */

export const DrusillaFascinatorHat: React.FC<{ tiltDeg?: number }> = ({ tiltDeg = 0 }) => (
  <g transform={`translate(0, -106) rotate(${(-8 + tiltDeg).toFixed(1)})`} pointerEvents="none">
    {/* Sculpted wide-brim crimson velvet tilt hat */}
    <ellipse cx="0" cy="4" rx="28" ry="6.5" fill="#6E121B" stroke="#240508" strokeWidth="1.2" />
    <path d="M-16,3 C-16,-14 14,-16 17,3 Z" fill="#9E1E2B" stroke="#240508" strokeWidth="1.2" />
    {/* Gold braided hatband */}
    <path d="M-16,2 Q0,6 16,2" fill="none" stroke="#F2C452" strokeWidth="2.8" />
    {/* Dramatic gold & crimson pheasant feathers */}
    <path d="M10,-8 Q24,-28 38,-22 Q26,-12 14,-2 Z" fill="#D93843" stroke="#3B0D12" strokeWidth="0.9" />
    <path d="M6,-10 Q18,-32 28,-32 Q20,-16 10,-4 Z" fill="#F2C452" stroke="#593F0D" strokeWidth="0.8" />
    <circle cx="10" cy="-2" r="3.4" fill="#FFE082" stroke="#4D350A" strokeWidth="0.8" />
  </g>
);

export const VintageBroadcastCamera: React.FC<{
  x: number;
  y: number;
  reelPhase: number;
  flip?: boolean;
}> = ({ x, y, reelPhase, flip = false }) => {
  const rotDeg = ((reelPhase * 110) % 360).toFixed(1);
  return (
    <g transform={`translate(${x}, ${y}) scale(${flip ? -1 : 1}, 1)`}>
      {/* Ground shadow */}
      <ellipse cx="0" cy="34" rx="22" ry="4" fill="#100D0B" opacity="0.45" />
      {/* Heavy wood & steel tripod legs */}
      <line x1="-4" y1="-2" x2="-18" y2="34" stroke="#2B2422" strokeWidth="3.2" />
      <line x1="4" y1="-2" x2="18" y2="34" stroke="#211C1A" strokeWidth="3.2" />
      <line x1="0" y1="0" x2="0" y2="35" stroke="#383230" strokeWidth="2.6" />
      {/* Camera housing body */}
      <rect x="-15" y="-18" width="26" height="17" rx="2" fill="#2A2F38" stroke="#101217" strokeWidth="1.2" />
      {/* Red live broadcast tally light */}
      <circle cx="-11" cy="-14" r="2.2" fill="#FF3B30" />
      {/* Twin spinning steel film reels */}
      <g transform={`translate(-8, -26) rotate(${rotDeg})`}>
        <circle r="7.2" fill="#3B414D" stroke="#12141A" strokeWidth="1.1" />
        <line x1="-5" y1="0" x2="5" y2="0" stroke="#9AA4B2" strokeWidth="1.1" />
        <line x1="0" y1="-5" x2="0" y2="5" stroke="#9AA4B2" strokeWidth="1.1" />
      </g>
      <g transform={`translate(6, -26) rotate(${rotDeg})`}>
        <circle r="7.2" fill="#3B414D" stroke="#12141A" strokeWidth="1.1" />
        <line x1="-5" y1="0" x2="5" y2="0" stroke="#9AA4B2" strokeWidth="1.1" />
        <line x1="0" y1="-5" x2="0" y2="5" stroke="#9AA4B2" strokeWidth="1.1" />
      </g>
      {/* Prominent brass telephoto lens barrel */}
      <polygon points="11,-14 25,-18 25,-2 11,-6" fill="#20242B" stroke="#0E1014" strokeWidth="1.1" />
      <ellipse cx="25" cy="-10" rx="2.6" ry="7.8" fill="#5D84A8" stroke="#C49A42" strokeWidth="1.4" />
    </g>
  );
};

export const VintageChromeMicProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
}> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} pointerEvents="none">
    {/* Vertical stand pole */}
    <rect x="-2.2" y="14" width="4.4" height="140" fill="#2D323A" stroke="#12141A" strokeWidth="1" />
    {/* Pill-shaped vintage chrome ribbon mic head */}
    <rect x="-11" y="-18" width="22" height="32" rx="11" fill="#B8C0CC" stroke="#22262E" strokeWidth="1.5" />
    {/* Specular highlight */}
    <rect x="-7.5" y="-13" width="4" height="22" rx="2" fill="#FFFFFF" opacity="0.62" />
    {/* Horizontal acoustic grille slats */}
    {[-10, -5, 0, 5, 10].map((gy) => (
      <line key={gy} x1="-9.5" y1={gy} x2="9.5" y2={gy} stroke="#363C47" strokeWidth="1.25" />
    ))}
    {/* Yoke mount & brass bolt */}
    <path d="M-15,-2 L-15,10 Q0,22 15,10 L15,-2" fill="none" stroke="#474E59" strokeWidth="2.6" />
    <circle cx="-15" cy="-2" r="2.2" fill="#D9A842" />
    <circle cx="15" cy="-2" r="2.2" fill="#D9A842" />
  </g>
);

export const ReapingLecternProp: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    <ellipse cx="0" cy="44" rx="34" ry="6" fill="#0E0A08" opacity="0.48" />
    {/* Stepped walnut base */}
    <rect x="-26" y="34" width="52" height="9" rx="1" fill="#3B2418" stroke="#170E09" strokeWidth="1.2" />
    {/* Tapered carved timber pedestal body */}
    <polygon points="-18,-18 18,-18 22,34 -22,34" fill="#543522" stroke="#1B100A" strokeWidth="1.4" />
    <rect x="-12" y="-10" width="24" height="36" fill="#3F2617" stroke="#7A5236" strokeWidth="1" />
    {/* Slanted velvet-trimmed reading top */}
    <polygon points="-24,-28 24,-28 28,-16 -28,-16" fill="#6E442A" stroke="#1B100A" strokeWidth="1.3" />
    <rect x="-22" y="-26" width="44" height="6" fill="#8C1D2A" />
    {/* Gold Capitol District 12 crest medallion */}
    <circle cx="0" cy="6" r="8" fill="#E3B34C" stroke="#4D350A" strokeWidth="1.1" />
    <text x="0" y="9" textAnchor="middle" fill="#2E1B06" fontSize="6.5" fontWeight="800">50</text>
  </g>
);
