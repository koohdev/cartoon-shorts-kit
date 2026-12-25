import React from "react";
import { CapitolSkyscraper25D } from "./Realistic25DArchitecture";

/**
 * Raised 2.5D cantilevered Gamemaker observation gallery shell & underside brackets (Shot 41).
 * Characters stand on the deck between this back shell and GamemakerGlassFrontOverlay.
 */
export const GamemakerBalconyOverlay: React.FC<{ idPrefix: string }> = ({ idPrefix }) => (
  <g pointerEvents="none">
    <defs>
      <linearGradient id={`${idPrefix}-gm-back`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#141923" />
        <stop offset="100%" stopColor="#273042" />
      </linearGradient>
    </defs>
    {/* Deep structural ceiling steel piers anchoring balcony cleanly to upper gym wall */}
    <rect x="86" y="-8" width="22" height="122" fill="#2B303B" stroke="#101318" strokeWidth="1.6" />
    <rect x="104" y="-8" width="8" height="114" fill="#464E5E" opacity="0.6" />
    <rect x="578" y="-8" width="22" height="122" fill="#2B303B" stroke="#101318" strokeWidth="1.6" />
    <rect x="574" y="-8" width="8" height="114" fill="#181C24" opacity="0.7" />
    {/* Diagonal 2.5D underside steel I-beam brackets */}
    {[146, 276, 410, 540].map((bx) => (
      <polygon key={bx} points={`${bx - 8},122 ${bx + 8},122 ${bx + 5},144 ${bx - 5},134`} fill="#1D222B" stroke="#0D1014" strokeWidth="1.2" />
    ))}
    {/* Recessed dark observation booth interior back wall */}
    <rect x="108" y="18" width="470" height="78" fill={`url(#${idPrefix}-gm-back)`} stroke="#364052" strokeWidth="2" />
    {/* Subtle warm interior downlight cones inside booth */}
    {[172, 286, 400, 514].map((lx) => (
      <polygon key={lx} points={`${lx - 10},18 ${lx + 10},18 ${lx + 30},96 ${lx - 30},96`} fill="#FFE5A8" opacity="0.16" />
    ))}
    {/* 2.5D angled steel floor soffit slab with lit lip + underside recessed downlights */}
    <polygon points="104,96 582,96 600,114 86,114" fill="#2E333E" stroke="#12141A" strokeWidth="1.6" />
    <rect x="86" y="114" width="514" height="11" fill="#1B1E26" stroke="#0E1014" strokeWidth="1.4" />
    {[164, 280, 406, 522].map((dx) => (
      <ellipse key={dx} cx={dx} cy="119" rx="9" ry="2.2" fill="#FFE7A6" opacity="0.48" />
    ))}
  </g>
);

/**
 * Translucent tinted observation glass front, mullions, console sill, and brass rail
 * rendered in front of watching Gamemakers so they genuinely stand behind glass.
 */
export const GamemakerGlassFrontOverlay: React.FC<{ idPrefix: string }> = ({ idPrefix }) => (
  <g pointerEvents="none">
    <defs>
      <linearGradient id={`${idPrefix}-gm-glass`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#A6DCFF" stopOpacity="0.22" />
        <stop offset="68%" stopColor="#3B5C8A" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#1B2A42" stopOpacity="0.34" />
      </linearGradient>
    </defs>
    {/* Dark waist-high observation parapet console hiding legs */}
    <rect x="108" y="76" width="470" height="20" fill="#212630" stroke="#0E1016" strokeWidth="1.5" />
    <rect x="108" y="74" width="470" height="4" fill="#515B6E" />
    {/* Tinted glass pane front */}
    <rect x="108" y="18" width="470" height="58" fill={`url(#${idPrefix}-gm-glass)`} stroke="#3D4657" strokeWidth="2.2" />
    {[226, 343, 460].map((mx) => (
      <g key={mx}>
        <rect x={mx - 2.5} y="18" width="5" height="78" fill="#28303D" stroke="#11151C" strokeWidth="0.9" />
      </g>
    ))}
    {/* Diagonal glass specular glints */}
    <polygon points="134,20 162,20 130,74 114,74" fill="#FFFFFF" opacity="0.14" />
    <polygon points="354,20 374,20 344,74 330,74" fill="#FFFFFF" opacity="0.11" />
    {/* Gleaming brass safety top rail */}
    <line x1="100" y1="74" x2="586" y2="74" stroke="#E0B052" strokeWidth="2.6" />
    <line x1="100" y1="73" x2="586" y2="73" stroke="#FFF0B8" strokeWidth="0.8" opacity="0.7" />
  </g>
);

/**
 * Crackling electric blue stun baton arc prop used by Peacekeepers in Shot 41.
 */
export const ElectricStunArcProp: React.FC<{ x: number; y: number; scale?: number; intensity?: number }> = ({
  x,
  y,
  scale = 1,
  intensity = 1,
}) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`} opacity={Math.min(1, 0.2 + intensity * 0.85)} pointerEvents="none">
    <circle cx="0" cy="0" r="22" fill="#3CC8FF" opacity="0.32" />
    <circle cx="0" cy="0" r="10" fill="#B8F3FF" opacity="0.78" />
    <path d="M-24,-10 L-10,-4 L-14,4 L0,0 L12,-10 L8,2 L24,8" fill="none" stroke="#8CEBFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M-18,12 L-4,4 L2,14 L18,-14" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
  </g>
);

/**
 * Opulent night-time Capitol lounge with panoramic skyline windows & leather couch (Shot 42).
 */
export const CapitolLoungeNightBackdrop: React.FC<{ idPrefix: string }> = ({ idPrefix }) => (
  <g>
    <defs>
      <linearGradient id={`${idPrefix}-lg-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#080B1A" />
        <stop offset="55%" stopColor="#1D1A42" />
        <stop offset="100%" stopColor="#5C2E59" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-lg-floor`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#261C24" />
        <stop offset="100%" stopColor="#0E0A0E" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-lg-couch`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#6E2233" />
        <stop offset="60%" stopColor="#42121D" />
        <stop offset="100%" stopColor="#21080E" />
      </linearGradient>
    </defs>
    {/* Deep charcoal-burgundy walls */}
    <rect x="-120" y="-40" width="940" height="330" fill="#17121E" />
    {/* Panoramic tall Capitol window bay */}
    <clipPath id={`${idPrefix}-lg-wclip`}>
      <rect x="28" y="24" width="630" height="224" rx="6" />
    </clipPath>
    <rect x="22" y="18" width="642" height="236" rx="8" fill="#0B0912" stroke="#7A5F36" strokeWidth="4.5" />
    <g clipPath={`url(#${idPrefix}-lg-wclip)`}>
      <rect x="28" y="24" width="630" height="224" fill={`url(#${idPrefix}-lg-sky)`} />
      {/* Subtle twinkling stars */}
      {[
        [72, 48], [134, 62], [218, 42], [312, 56], [420, 38], [516, 68], [598, 44], [642, 74],
      ].map(([sx, sy], i) => (
        <circle key={i} cx={sx} cy={sy} r={i % 2 === 0 ? 1.5 : 1} fill="#FFF8E3" opacity="0.72" />
      ))}
      <CapitolSkyscraper25D x={44} y={102} w={48} h={150} sideW={14} baseColor="#2A214E" sideColor="#16112B" accentColor="#FF6BC4" seed={3} spire />
      <CapitolSkyscraper25D x={118} y={66} w={62} h={186} sideW={18} baseColor="#1C3059" sideColor="#101B36" accentColor="#54E8FF" seed={7} spire />
      <CapitolSkyscraper25D x={208} y={120} w={54} h={132} sideW={14} baseColor="#3B2352" sideColor="#1E122C" accentColor="#FFD86B" seed={11} />
      <CapitolSkyscraper25D x={380} y={88} w={58} h={164} sideW={16} baseColor="#22345E" sideColor="#111C36" accentColor="#5CF0D8" seed={14} spire />
      <CapitolSkyscraper25D x={462} y={54} w={70} h={198} sideW={20} baseColor="#341E4A" sideColor="#1A0F26" accentColor="#FF88D1" seed={18} spire />
      <CapitolSkyscraper25D x={558} y={110} w={72} h={142} sideW={18} baseColor="#29264F" sideColor="#15132B" accentColor="#FFE27A" seed={21} />
      {/* Glass sheen lines */}
      <polygon points="84,24 128,24 44,248 16,248" fill="#FFFFFF" opacity="0.09" />
      <polygon points="486,24 514,24 432,248 412,248" fill="#FFFFFF" opacity="0.07" />
    </g>
    {[184, 343, 502].map((mx) => (
      <line key={mx} x1={mx} y1="22" x2={mx} y2="250" stroke="#4D3D2A" strokeWidth="4.5" />
    ))}
    <line x1="26" y1="138" x2="660" y2="138" stroke="#4D3D2A" strokeWidth="3.2" />
    {/* Recessed 2.5D window reveal jambs (top, left, right, deep marble sill) */}
    <polygon points="14,12 672,12 658,24 28,24" fill="#3B2E22" stroke="#17110C" strokeWidth="1.2" />
    <polygon points="14,12 28,24 28,248 14,258" fill="#2A2017" stroke="#140F0A" strokeWidth="1.2" />
    <polygon points="672,12 658,24 658,248 672,258" fill="#4B3B2B" stroke="#140F0A" strokeWidth="1.2" />
    <polygon points="28,248 658,248 672,258 14,258" fill="#594633" stroke="#17110C" strokeWidth="1.4" />
    {/* Polished dark marble lounge floor + gold trim strip */}
    <rect x="-120" y="258" width="940" height="12" fill="#3E3024" stroke="#1A130D" strokeWidth="1.2" />
    <polygon points="-120,270 806,270 860,398 -174,398" fill={`url(#${idPrefix}-lg-floor)`} />
    <polygon points="62,270 296,270 274,398 18,398" fill="#4CE8FF" opacity="0.09" pointerEvents="none" />
    {/* Plush 2.5D tufted burgundy leather couch with side depth planes & seat bevels */}
    <g transform="translate(466, 286)">
      <ellipse cx="0" cy="48" rx="144" ry="12" fill="#07050A" opacity="0.68" />
      {/* Back top thickness plane */}
      <polygon points="-124,-22 124,-22 134,-12 -114,-12" fill="#8A2D42" stroke="#17060B" strokeWidth="1.6" />
      {/* Back tufted cushion face */}
      <rect x="-126" y="-18" width="252" height="46" rx="10" fill={`url(#${idPrefix}-lg-couch)`} stroke="#17060B" strokeWidth="2.2" />
      {/* Seat top depth plane */}
      <polygon points="-126,18 126,18 136,30 -136,30" fill="#7D273A" stroke="#17060B" strokeWidth="1.6" />
      <rect x="-136" y="28" width="272" height="18" rx="6" fill="#4B1522" stroke="#17060B" strokeWidth="1.8" />
      {/* Left & right angled 2.5D armrests */}
      <polygon points="-144,0 -122,0 -116,-8 -134,-8" fill="#852B3F" stroke="#17060B" strokeWidth="1.4" />
      <rect x="-144" y="0" width="24" height="46" rx="7" fill="#3D101B" stroke="#17060B" strokeWidth="2" />
      <polygon points="122,0 144,0 134,-8 116,-8" fill="#852B3F" stroke="#17060B" strokeWidth="1.4" />
      <rect x="120" y="0" width="24" height="46" rx="7" fill="#4F1624" stroke="#17060B" strokeWidth="2" />
      {/* Subtle vertical brass couch feet */}
      <rect x="-126" y="46" width="8" height="6" fill="#B89146" />
      <rect x="118" y="46" width="8" height="6" fill="#B89146" />
      <line x1="-112" y1="6" x2="112" y2="6" stroke="#24080E" strokeWidth="1.6" />
      {[-74, -24, 24, 74].map((bx) => (
        <circle key={bx} cx={bx} cy="-5" r="2.2" fill="#21070D" />
      ))}
    </g>
    {/* 2.5D angled glass side table with beveled edge thickness & wine glasses */}
    <g transform="translate(274, 326)">
      <ellipse cx="0" cy="19" rx="38" ry="6.5" fill="#06040A" opacity="0.6" />
      <polygon points="-32,0 32,0 40,-9 -24,-9" fill="#9AE8FF" fillOpacity="0.34" stroke="#D2F5FF" strokeWidth="1.2" />
      <rect x="-32" y="0" width="64" height="4.5" fill="#5CB6D6" fillOpacity="0.65" stroke="#D2F5FF" strokeWidth="0.9" />
      <rect x="-4" y="4" width="8" height="15" fill="#9E7C40" stroke="#4F3B1B" strokeWidth="0.9" />
      <ellipse cx="0" cy="18.5" rx="18" ry="3.5" fill="#C49C54" stroke="#4F3B1B" strokeWidth="0.9" />
      <path d="M-16,-17 L-10,-17 L-11,-7 L-15,-7 Z" fill="#D9F5FF" fillOpacity="0.7" stroke="#FFFFFF" strokeWidth="0.9" />
      <line x1="-13" y1="-7" x2="-13" y2="-2" stroke="#D9F5FF" strokeWidth="1.2" />
      <path d="M12,-16 L18,-16 L17,-6 L13,-6 Z" fill="#D9F5FF" fillOpacity="0.7" stroke="#FFFFFF" strokeWidth="0.9" />
      <line x1="15" y1="-6" x2="15" y2="-2" stroke="#D9F5FF" strokeWidth="1.2" />
    </g>
  </g>
);

/**
 * Giant glowing holographic Capitol training scoreboard flashing "1" (Shot 42).
 */
export const HoloScoreboardOneProp: React.FC<{
  idPrefix: string;
  x: number;
  y: number;
  pulse?: number;
  scanOffset?: number;
}> = ({ idPrefix, x, y, pulse = 0.9, scanOffset = 0 }) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)})`}>
    <defs>
      <radialGradient id={`${idPrefix}-hs-glow`} cx="50%" cy="50%" r="55%">
        <stop offset="0%" stopColor="#52E8FF" stopOpacity="0.42" />
        <stop offset="70%" stopColor="#1D6ED9" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#0E2C59" stopOpacity="0" />
      </radialGradient>
    </defs>
    {/* Hologram projection aura */}
    <ellipse cx="0" cy="0" rx="142" ry="104" fill={`url(#${idPrefix}-hs-glow)`} opacity={pulse.toFixed(2)} />
    {/* Outer beveled frame */}
    <rect x="-112" y="-76" width="224" height="152" rx="10" fill="#0B1F3A" fillOpacity="0.82" stroke="#68E8FF" strokeWidth="2.6" />
    <rect x="-102" y="-66" width="204" height="132" rx="6" fill="none" stroke="#9EF4FF" strokeWidth="0.9" strokeDasharray="6 4" opacity="0.65" />
    {/* Moving cyan CRT scan bar */}
    <rect x="-102" y={-62 + scanOffset} width="204" height="8" fill="#8CF2FF" opacity="0.12" />
    {/* Header bar */}
    <rect x="-102" y="-66" width="204" height="22" fill="#184C82" fillOpacity="0.72" />
    <text x="0" y="-51" textAnchor="middle" fill="#DDF8FF" fontSize="9.2" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="1.6">
      TRAINING SCORE · D12
    </text>
    {/* Stylized tribute portrait badge left */}
    <g transform="translate(-52, 8)">
      <rect x="-32" y="-36" width="64" height="72" rx="5" fill="#102945" stroke="#5CE1FF" strokeWidth="1.4" />
      <circle cx="0" cy="-10" r="14" fill="#D4AA86" />
      <path d="M-15,-14 Q-12,-28 2,-26 Q15,-26 16,-12 Q10,-20 0,-18 Q-9,-20 -15,-14 Z" fill="#241B17" />
      <path d="M-20,30 Q-18,8 0,8 Q18,8 20,30 Z" fill="#2D333B" />
      <text x="0" y="50" textAnchor="middle" fill="#B5E8FF" fontSize="7.4" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif">
        ABERNATHY
      </text>
    </g>
    {/* Colossal glowing "1" */}
    <text
      x="42"
      y="40"
      textAnchor="middle"
      fill="#FFE173"
      stroke="#FF8C2E"
      strokeWidth="2.5"
      fontSize="94"
      fontWeight="900"
      fontFamily="'Plus Jakarta Sans', sans-serif"
      opacity={Math.min(1, 0.72 + pulse * 0.28).toFixed(2)}
    >
      1
    </text>
  </g>
);
