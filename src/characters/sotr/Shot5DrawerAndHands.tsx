import React from "react";
import { type Shot5FrameState } from "../../logic/sotrShot5State";

interface Shot5DrawerAndHandsProps {
  idPrefix: string;
  frame: Shot5FrameState;
  showHands: boolean;
  showWaxFlakes: boolean;
  showDustMotes: boolean;
}

const WAX_FLAKES = [
  { x: -18, vx: -42, vy: 58, r: -28, s: 4.5 },
  { x: -8, vx: -18, vy: 76, r: 44, s: 3.6 },
  { x: 4, vx: 12, vy: 82, r: -56, s: 4.8 },
  { x: 14, vx: 38, vy: 64, r: 24, s: 3.8 },
  { x: 24, vx: 56, vy: 52, r: 68, s: 3.2 },
  { x: -24, vx: -58, vy: 46, r: -14, s: 3.4 },
  { x: 0, vx: -6, vy: 92, r: 84, s: 4.2 },
];

const DUST_MOTES = [
  [184, 96, 1.8], [228, 134, 1.2], [292, 108, 2.0], [368, 146, 1.5],
  [426, 98, 1.3], [488, 162, 1.9], [254, 212, 1.4], [436, 224, 1.6],
  [338, 256, 2.1], [198, 268, 1.3], [516, 246, 1.5], [142, 178, 1.7],
];

/**
 * Reusable Yellowing Capitol Wax-Sealed Envelope + Crimson Seal (also used in prop library preview).
 */
export const WaxSealedEnvelopeProp: React.FC<{
  idPrefix: string;
  sealCrack?: number;
  cardReveal?: number;
  scale?: number;
}> = ({ idPrefix, sealCrack = 0, cardReveal = 0, scale = 1 }) => {
  const crackSplit = sealCrack * 10;
  const cardLift = cardReveal * 44;

  return (
    <g transform={`scale(${scale})`}>
      <defs>
        <linearGradient id={`${idPrefix}-parchment`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5E8C4" />
          <stop offset="65%" stopColor="#E0CC99" />
          <stop offset="100%" stopColor="#B89E68" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-wax`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D62E2E" />
          <stop offset="55%" stopColor="#8E161A" />
          <stop offset="100%" stopColor="#4A090C" />
        </linearGradient>
      </defs>

      {/* Thick yellowing inner Quarter Quell decree card sliding out upward */}
      {cardReveal > 0.02 && (
        <g transform={`translate(0, ${-cardLift})`}>
          <rect
            x="-46"
            y="-44"
            width="92"
            height="68"
            rx="2"
            fill="#F7EBD0"
            stroke="#8C7144"
            strokeWidth="1.2"
          />
          <rect x="-40" y="-38" width="80" height="56" fill="none" stroke="#B8913D" strokeWidth="1" />
          <text
            x="0"
            y="-22"
            textAnchor="middle"
            fill="#5C3D12"
            fontSize="11"
            fontWeight="800"
            letterSpacing="1.8"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            L
          </text>
          <text
            x="0"
            y="-10"
            textAnchor="middle"
            fill="#3B2410"
            fontSize="5.4"
            fontWeight="800"
            letterSpacing="0.9"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            50TH QUARTER QUELL
          </text>
          <line x1="-28" y1="-2" x2="28" y2="-2" stroke="#8C6E3B" strokeWidth="0.9" opacity="0.65" />
          <line x1="-24" y1="5" x2="24" y2="5" stroke="#8C6E3B" strokeWidth="0.7" opacity="0.55" />
          <line x1="-20" y1="11" x2="20" y2="11" stroke="#8C6E3B" strokeWidth="0.7" opacity="0.55" />
        </g>
      )}

      {/* Yellowing parchment envelope body */}
      <rect
        x="-54"
        y="-32"
        width="108"
        height="64"
        rx="2.5"
        fill={`url(#${idPrefix}-parchment)`}
        stroke="#6B532E"
        strokeWidth="1.4"
      />
      {/* Creased inner flap edges */}
      <path d="M-54,32 L-10,-4 M54,32 L10,-4" stroke="#8A6E42" strokeWidth="0.9" opacity="0.6" />
      {/* Top triangular envelope flap lifting open as seal cracks */}
      <path
        d={`M-54,-32 L0,${-2 - sealCrack * 38} L54,-32 Z`}
        fill="#E8D6A5"
        stroke="#6B532E"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />

      {/* Crimson embossed wax seal (splits cleanly down crack seam!) */}
      <g transform="translate(0, -2)">
        <g transform={`translate(${-crackSplit * 0.55}, ${-crackSplit * 0.25}) rotate(${-sealCrack * 18})`}>
          <path
            d="M0,-13 C-8,-13 -13,-7 -13,0 C-13,8 -7,13 0,13 L-2,4 L2,-2 Z"
            fill={`url(#${idPrefix}-wax)`}
            stroke="#360507"
            strokeWidth="1"
          />
        </g>
        <g transform={`translate(${crackSplit * 0.55}, ${-crackSplit * 0.15}) rotate(${sealCrack * 22})`}>
          <path
            d="M0,-13 C8,-13 13,-7 13,0 C13,8 7,13 0,13 L-2,4 L2,-2 Z"
            fill={`url(#${idPrefix}-wax)`}
            stroke="#360507"
            strokeWidth="1"
          />
        </g>
        {sealCrack < 0.25 && (
          <text
            y="4"
            textAnchor="middle"
            fill="#F0B5A5"
            fontSize="9.5"
            fontWeight="800"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            opacity={(1 - sealCrack * 4).toFixed(2)}
          >
            L
          </text>
        )}
      </g>
    </g>
  );
};

/**
 * Reusable White-Gloved Capitol Hand (matching sleek gloved hand silhouette + gold cufflink).
 */
export const WhiteGlovedHand: React.FC<{ flip?: boolean; scale?: number }> = ({
  flip = false,
  scale = 1,
}) => (
  <g transform={`scale(${flip ? -scale : scale}, ${scale})`}>
    {/* Tailored dark Capitol velvet cuff & gold cufflink */}
    <rect x="-56" y="-13" width="28" height="26" rx="2" fill="#1C141A" stroke="#0C070A" strokeWidth="1.2" />
    <circle cx="-38" cy="6" r="3" fill="#E6BC5A" stroke="#4D340C" strokeWidth="0.8" />
    {/* Crisp starched white archival glove palm + sculpted fingers */}
    <path
      d="M-30,-11 L-8,-12 L8,-10 C12,-9 12,-4 8,-3 L-2,-2 L10,-1 C14,0 14,5 9,5.5 L-2,5.5 L6,6.5 C10,7.5 9,11.5 5,11.5 L-8,11 L-30,11 Z"
      fill="#F2EFE8"
      stroke="#5C5852"
      strokeWidth="1.15"
      strokeLinejoin="round"
    />
    {/* Delicate stitched glove gusset lines */}
    <path d="M-20,-7 L-10,-7 M-20,0 L-10,0 M-20,6 L-10,6" stroke="#B8B2A6" strokeWidth="0.9" />
  </g>
);

/**
 * Layer 2 & Layer 1 — Heavy brass-trimmed drawer "L" sliding smoothly out with metallic clink,
 * white-gloved hands cracking the crimson wax seal (scattering tumbling red flakes onto mahogany),
 * shifting golden light across the open card, and foreground sunlit dust motes.
 */
export const Shot5DrawerAndHands: React.FC<Shot5DrawerAndHandsProps> = ({
  idPrefix,
  frame,
  showHands,
  showWaxFlakes,
  showDustMotes,
}) => {
  const slideY = frame.drawerOpen * 54 + frame.drawerClinkImpulse;
  const slideScale = 1 + frame.drawerOpen * 0.24;
  const envY = 228 + slideY * 0.45 - frame.envelopeLift * 54;
  const envScale = 0.72 + frame.envelopeLift * 0.46;

  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-drawer-brass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE9A3" />
          <stop offset="50%" stopColor="#C9963A" />
          <stop offset="100%" stopColor="#5E3E10" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-card-sheen`} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#FFE89C" stopOpacity="0" />
          <stop offset="50%" stopColor="#FFE89C" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#FFE89C" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* ==================== SLIDING BRASS VAULT DRAWER "L" ==================== */}
      <g transform={`translate(340, ${226 + slideY}) scale(${slideScale})`}>
        {/* Open perspective side rails of heavy brass-lined drawer tray */}
        <polygon points="-58,-28 -68,-54 68,-54 58,-28" fill="#1E0E0A" stroke="#7A5220" strokeWidth="1.4" />
        <rect x="-58" y="-50" width="116" height="24" fill="#2A140F" stroke="#593B17" strokeWidth="1" />
        {/* Dark red velvet interior liner peeking inside drawer */}
        <polygon points="-52,-30 -60,-46 60,-46 52,-30" fill="#4A1216" />

        {/* Drawer front mahogany panel with ornate brass frame */}
        <rect x="-62" y="-32" width="124" height="64" rx="3" fill="#421C14" stroke="#140705" strokeWidth="2" />
        <rect x="-56" y="-26" width="112" height="52" rx="2" fill="#2E130D" stroke={`url(#${idPrefix}-drawer-brass)`} strokeWidth="1.8" />

        {/* Engraved gleaming brass plaque marked "L" */}
        <rect x="-26" y="-18" width="52" height="20" rx="1.8" fill={`url(#${idPrefix}-drawer-brass)`} stroke="#362007" strokeWidth="1.1" />
        <text
          x="0"
          y="-3.5"
          textAnchor="middle"
          fill="#261305"
          fontSize="13.5"
          fontWeight="800"
          letterSpacing="1.6"
          fontFamily="'Plus Jakarta Sans', sans-serif"
        >
          L
        </text>

        {/* Gleaming foreground brass lock handle & keyhole */}
        <circle cx="0" cy="14" r="5" fill="#1B0E07" stroke={`url(#${idPrefix}-drawer-brass)`} strokeWidth="1.4" />
        <rect x="-1.2" y="12.5" width="2.4" height="4" rx="0.5" fill="#0B0503" />
        <rect x="-22" y="18" width="44" height="6.5" rx="3" fill={`url(#${idPrefix}-drawer-brass)`} stroke="#2E1B06" strokeWidth="1" />
        <circle cx="-22" cy="21.2" r="3.6" fill="#A67628" stroke="#241505" strokeWidth="0.8" />
        <circle cx="22" cy="21.2" r="3.6" fill="#A67628" stroke="#241505" strokeWidth="0.8" />
      </g>

      {/* ==================== YELLOWING WAX-SEALED ENVELOPE & CARD ==================== */}
      <g transform={`translate(340, ${envY})`}>
        <WaxSealedEnvelopeProp
          idPrefix={`${idPrefix}-env`}
          sealCrack={frame.sealCrack}
          cardReveal={frame.cardReveal}
          scale={envScale}
        />
        {/* Golden afternoon light sweep gliding dynamically across open parchment card */}
        {frame.cardReveal > 0.25 && (
          <rect
            x={-54 * envScale + frame.lightShift * 36}
            y={-88 * envScale}
            width={34 * envScale}
            height={110 * envScale}
            fill={`url(#${idPrefix}-card-sheen)`}
            transform="skewX(-18)"
            pointerEvents="none"
          />
        )}
      </g>

      {/* Scattering crimson wax flakes tumbling onto dark mahogany table */}
      {showWaxFlakes && frame.waxScatterT > 0.02 && (
        <g pointerEvents="none">
          {WAX_FLAKES.map((fk, idx) => {
            const fx = 340 + fk.x + fk.vx * frame.waxScatterT;
            const fy = Math.min(350 + (idx % 3) * 4, envY + 6 + fk.vy * frame.waxScatterT * frame.waxScatterT * 2.2);
            const rot = fk.r + frame.waxScatterT * 190;
            return (
              <polygon
                key={idx}
                points={`${-fk.s},0 0,${-fk.s * 0.7} ${fk.s},${fk.s * 0.3} ${-fk.s * 0.3},${fk.s * 0.8}`}
                fill="#A6191D"
                stroke="#420608"
                strokeWidth="0.6"
                transform={`translate(${fx.toFixed(1)}, ${fy.toFixed(1)}) rotate(${rot.toFixed(1)})`}
              />
            );
          })}
        </g>
      )}

      {/* White-Gloved Capitol Hands sliding drawer & breaking the crimson wax seal */}
      {showHands && (
        <g pointerEvents="none">
          {/* Left gloved hand approaching from left cuff */}
          <g
            transform={`translate(${282 - frame.sealCrack * 16 + frame.envelopeLift * 14}, ${envY + 8 + frame.drawerOpen * 12}) rotate(${-10 - frame.sealCrack * 8})`}
          >
            <WhiteGlovedHand scale={1.12} />
          </g>
          {/* Right gloved hand breaking the crimson wax seal */}
          <g
            transform={`translate(${398 + frame.sealCrack * 16 - frame.envelopeLift * 14}, ${envY + 8 + frame.drawerOpen * 12}) rotate(${10 + frame.sealCrack * 8})`}
          >
            <WhiteGlovedHand flip scale={1.12} />
          </g>
        </g>
      )}

      {/* Layer 1: Foreground swirling sunlit golden dust motes */}
      {showDustMotes && (
        <g pointerEvents="none">
          {DUST_MOTES.map(([dx, dy, r], idx) => (
            <circle
              key={idx}
              cx={dx + Math.sin(frame.progress * Math.PI * 3 + idx * 1.1) * 14}
              cy={dy - ((frame.progress * 62 + idx * 17) % 44)}
              r={r}
              fill="#FFEAA3"
              opacity={(0.36 + (idx % 3) * 0.16).toFixed(2)}
            />
          ))}
        </g>
      )}
    </g>
  );
};
