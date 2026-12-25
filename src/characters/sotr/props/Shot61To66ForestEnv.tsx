import React from "react";
import { MossyBoulder25D, SideArenaTree25D, WoodlandFernCluster25D } from "./ArenaForest25DProps";

/**
 * Shared moonlit 2.5D forest & rocky ridge backdrop for Shots 61, 65 & 66.
 * Reuses SideArenaTree25D, MossyBoulder25D, and WoodlandFernCluster25D tinted
 * with cold midnight silver-blue atmosphere so the live clear-night HDRI sky shines behind.
 */
export const MoonlitForestBackdrop25D: React.FC<{
  idPrefix: string;
  moonX?: number;
  moonY?: number;
  fernSwayDeg?: number;
  showBerm?: boolean;
  showClearing?: boolean;
}> = ({
  idPrefix,
  moonX = 528,
  moonY = 66,
  fernSwayDeg = 0,
  showBerm = true,
  showClearing = false,
}) => (
  <g>
    <defs>
      <radialGradient id={`${idPrefix}-moon-halo`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#E6F2FF" stopOpacity="0.95" />
        <stop offset="26%" stopColor="#9BC4F0" stopOpacity="0.42" />
        <stop offset="100%" stopColor="#3B6294" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${idPrefix}-ridge-far`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1B2A40" />
        <stop offset="100%" stopColor="#0E1724" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-ground`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1A2C27" />
        <stop offset="48%" stopColor="#162620" />
        <stop offset="100%" stopColor="#0B1312" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-berm`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#263B30" />
        <stop offset="55%" stopColor="#182920" />
        <stop offset="100%" stopColor="#0D1613" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-moon-puddle`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#2A4259" stopOpacity="0.3" />
        <stop offset="50%" stopColor="#A6CEF2" stopOpacity="0.48" />
        <stop offset="100%" stopColor="#20354A" stopOpacity="0.25" />
      </linearGradient>
    </defs>

    {/* Full moon glowing softly inside clear-night HDRI sky */}
    <circle cx={moonX} cy={moonY} r="78" fill={`url(#${idPrefix}-moon-halo)`} pointerEvents="none" />
    <circle cx={moonX} cy={moonY} r="22" fill="#EBF4FF" opacity="0.94" />
    <circle cx={moonX + 6} cy={moonY - 4} r="5" fill="#C4D6E8" opacity="0.42" />
    <circle cx={moonX - 7} cy={moonY + 6} r="3.6" fill="#B5C9DE" opacity="0.36" />

    {/* Distant moonlit mountain ridge */}
    <path
      d="M-120,204 L-10,148 L96,174 L214,132 L338,166 L468,128 L602,162 L738,136 L830,196 L830,272 L-120,272 Z"
      fill={`url(#${idPrefix}-ridge-far)`}
      opacity="0.88"
    />
    {/* Fine distant pine treeline silhouettes */}
    <g fill="#0D1924" opacity="0.85">
      {Array.from({ length: 28 }).map((_, i) => {
        const px = -90 + i * 32;
        const h = 22 + ((i * 19) % 24);
        const py = 204 + ((i * 7) % 10);
        return <polygon key={i} points={`${px},${py - h} ${px - 10},${py} ${px + 10},${py}`} />;
      })}
    </g>

    {/* Midground gnarled woodland oaks (dark blue-tinted via opacity) */}
    <g opacity="0.72">
      <SideArenaTree25D x={44} y={258} scale={1.18} variant="deep" />
      <SideArenaTree25D x={156} y={248} scale={0.92} variant="pine" />
      <SideArenaTree25D x={596} y={250} scale={0.96} variant="pine" flip />
      <SideArenaTree25D x={670} y={266} scale={1.24} variant="deep" flip />
    </g>

    {/* Layered mossy terrain bank */}
    <rect x="-120" y="238" width="940" height="170" fill={`url(#${idPrefix}-ground)`} />
    {showBerm && (
      <path
        d="M-100,268 Q80,224 220,236 Q344,218 470,248 Q610,234 780,274 L780,388 L-100,388 Z"
        fill={`url(#${idPrefix}-berm)`}
        stroke="#0A120E"
        strokeWidth="1.6"
      />
    )}
    {showClearing && (
      <g>
        <path
          d="M-100,256 Q160,238 340,246 Q520,234 780,260 L780,388 L-100,388 Z"
          fill={`url(#${idPrefix}-berm)`}
          stroke="#09110E"
          strokeWidth="1.5"
        />
        {/* Reflective moonlit mud trail */}
        <ellipse cx="322" cy="322" rx="146" ry="18" fill={`url(#${idPrefix}-moon-puddle)`} />
        <ellipse cx="196" cy="338" rx="54" ry="8" fill="#A6CEF2" opacity="0.24" />
      </g>
    )}

    {/* Subtle cool midnight wash over far trees */}
    <rect x="-120" y="-40" width="940" height="310" fill="#0B192E" opacity="0.34" pointerEvents="none" />

    {/* Faceted 2.5D mossy boulders & moonlit ferns */}
    <MossyBoulder25D x={94} y={288} scale={0.92} />
    <MossyBoulder25D x={578} y={292} scale={1.06} flip />
    <g opacity="0.82">
      <WoodlandFernCluster25D x={144} y={306} scale={0.72} swayDeg={fernSwayDeg * 0.7} />
      <WoodlandFernCluster25D x={524} y={302} scale={0.78} swayDeg={-fernSwayDeg * 0.8} />
    </g>
  </g>
);
