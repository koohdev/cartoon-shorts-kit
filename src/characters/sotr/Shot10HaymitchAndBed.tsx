import React from "react";
import { type Shot10FrameState } from "../../logic/sotrShot10State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { YOUNG_HAYMITCH_HOME_RIG_DEF } from "./sotrShot10Cast";

/**
 * Reusable standalone 2.5D Laced Leather Seam Boots prop with brass eyelets
 * and dynamically tightening crisscrossing hemp laces.
 */
export const LacedLeatherBootsProp: React.FC<{
  idPrefix: string;
  laceTightness?: number; // 0 = loose trailing laces, 1 = tied snug bow
  scale?: number;
  yankPulse?: number;
}> = ({ idPrefix, laceTightness = 0.65, scale = 1, yankPulse = 0 }) => {
  const loopSpread = (1 - laceTightness) * 8 + yankPulse * 2.5;
  const knotY = -20 + laceTightness * 3;
  return (
    <g transform={`scale(${scale})`}>
      <defs>
        <linearGradient id={`${idPrefix}-boot-l`} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#6E462B" />
          <stop offset="52%" stopColor="#422818" />
          <stop offset="100%" stopColor="#1F120A" />
        </linearGradient>
      </defs>
      {/* Ground contact shadows */}
      <ellipse cx="-14" cy="10" rx="18" ry="4.5" fill="#120B07" opacity="0.52" />
      <ellipse cx="16" cy="11" rx="18" ry="4.5" fill="#120B07" opacity="0.52" />

      {[-14, 15].map((bx, idx) => (
        <g key={bx} transform={`translate(${bx}, ${idx}) scale(${idx === 0 ? -1 : 1}, 1)`}>
          {/* Boot shaft & rounded worn toe */}
          <path
            d="M-8,-20 L7,-20 L8,-3 C15,-2 19,2 18,8 L-10,8 L-9,-18 Z"
            fill={`url(#${idPrefix}-boot-l)`}
            stroke="#140C07"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          {/* Thick scuffed rubber/leather heel & welt sole */}
          <path d="M-10,6 L18,6 L18,9 L-10,9 Z" fill="#1C1410" stroke="#0C0806" strokeWidth="0.9" />
          <line x1="-6" y1="-16" x2="-6" y2="2" stroke="#A66D42" strokeWidth="1.4" opacity="0.55" />
          {/* Brass lace eyelets & crisscrossing hemp laces */}
          {[-14, -9, -4].map((ey, ei) => (
            <g key={ey}>
              <circle cx="-1" cy={ey} r="1.2" fill="#D9A844" />
              <circle cx="5.5" cy={ey} r="1.2" fill="#D9A844" />
              <line
                x1="-1"
                y1={ey}
                x2="5.5"
                y2={ey + (ei < 2 ? 4.8 : 2.5)}
                stroke="#D9C5A0"
                strokeWidth="1.25"
              />
            </g>
          ))}
          {/* Animated bow knot & dangling lace tails */}
          <path
            d={`M2.2,${knotY} C${-6 - loopSpread * 0.6},${knotY - 7} ${-8 - loopSpread * 0.4},${knotY + 3} 2.2,${knotY}`}
            fill="none"
            stroke="#E3D2B0"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d={`M2.2,${knotY} C${10 + loopSpread * 0.8},${knotY - 6} ${12 + loopSpread * 0.5},${knotY + 4} 2.2,${knotY}`}
            fill="none"
            stroke="#E3D2B0"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d={`M2,${knotY} Q${-4 - loopSpread * 0.4},${knotY + 7} ${-6 - loopSpread * 0.6},${knotY + 12}`}
            fill="none"
            stroke="#C9B48C"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </g>
      ))}
    </g>
  );
};

/**
 * Reusable standalone 2.5D Patched Heirloom Quilt & Sagging Timber Bed prop.
 */
export const PatchedQuiltBedProp: React.FC<{
  idPrefix: string;
  quiltToss?: number;
  scale?: number;
}> = ({ idPrefix, quiltToss = 0.65, scale = 1 }) => {
  const slideX = quiltToss * 58;
  const bunchH = quiltToss * 14;
  return (
    <g transform={`scale(${scale})`}>
      <defs>
        <linearGradient id={`${idPrefix}-bed-wood`} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#634028" />
          <stop offset="60%" stopColor="#42291A" />
          <stop offset="100%" stopColor="#21140C" />
        </linearGradient>
      </defs>
      {/* Ground contact shadow under bed frame */}
      <ellipse cx="0" cy="48" rx="146" ry="14" fill="#120B07" opacity="0.52" />

      {/* Slatted headboard rising on left */}
      <g transform="translate(-128, -56)">
        <rect x="-8" y="0" width="12" height="104" rx="2" fill={`url(#${idPrefix}-bed-wood)`} stroke="#140C07" strokeWidth="1.4" />
        <rect x="-4" y="6" width="38" height="10" rx="2" fill="#593A25" stroke="#140C07" strokeWidth="1.2" />
        <rect x="-4" y="24" width="34" height="32" fill="#3B2518" stroke="#140C07" strokeWidth="1.1" />
        <line x1="8" y1="24" x2="8" y2="56" stroke="#1D120B" strokeWidth="1.2" />
        <line x1="20" y1="24" x2="20" y2="56" stroke="#1D120B" strokeWidth="1.2" />
      </g>

      {/* Recessed sagging mattress + faded off-white sheet */}
      <polygon
        points="-120,-8 124,-10 138,16 -110,18"
        fill="#B5A68E"
        stroke="#2E241C"
        strokeWidth="1.4"
      />
      <line x1="-112" y1="-6" x2="122" y2="-8" stroke="#FFE8B8" strokeWidth="2.1" opacity="0.58" />

      {/* Lumpy linen pillow resting against headboard */}
      <path
        d="M-116,-14 C-112,-34 -68,-34 -62,-12 C-66,-2 -112,-2 -116,-14 Z"
        fill="#DED5C2"
        stroke="#4A3E30"
        strokeWidth="1.3"
      />
      <path d="M-104,-24 Q-88,-18 -72,-22" fill="none" stroke="#9E8F79" strokeWidth="1.1" opacity="0.65" />

      {/* Solid timber side rails & footposts */}
      <rect x="-126" y="12" width="260" height="16" rx="2" fill={`url(#${idPrefix}-bed-wood)`} stroke="#140C07" strokeWidth="1.5" />
      <rect x="-124" y="26" width="12" height="24" fill="#2B1A10" stroke="#120A06" strokeWidth="1.1" />
      <rect x="118" y="24" width="13" height="26" fill="#2B1A10" stroke="#120A06" strokeWidth="1.1" />

      {/* Footboard rail */}
      <rect x="122" y="-18" width="11" height="62" rx="2" fill="#3D2618" stroke="#140C07" strokeWidth="1.4" />

      {/* Dynamic tossed-back Patched Heirloom Quilt */}
      <g transform={`translate(${slideX.toFixed(1)}, 0)`}>
        <path
          d={`M-78,${-12 - bunchH * 0.25} Q${-18},${-28 - bunchH} 46,${-14 - bunchH * 0.5} L62,${26 - bunchH * 0.2} C26,38 -28,36 -66,24 Z`}
          fill="#7D4232"
          stroke="#261410"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* Hand-stitched Seam patchwork quilt squares */}
        <polygon points="-58,-12 -24,-18 -20,4 -54,8" fill="#465E56" opacity="0.92" />
        <polygon points="-24,-18 12,-18 16,2 -20,4" fill="#B58A4A" opacity="0.9" />
        <polygon points="12,-18 44,-12 46,6 16,2" fill="#4A4E69" opacity="0.9" />
        <polygon points="-54,8 -20,4 -16,24 -52,22" fill="#9E6244" opacity="0.88" />
        <polygon points="-20,4 16,2 20,26 -16,24" fill="#596E52" opacity="0.9" />
        <polygon points="16,2 46,6 52,22 20,26" fill="#C49A5E" opacity="0.88" />
        {/* Warm dawn highlight crest along quilt fold */}
        <path
          d={`M-74,${-12 - bunchH * 0.25} Q-18,${-26 - bunchH} 44,${-13 - bunchH * 0.5}`}
          fill="none"
          stroke="#FFE6B0"
          strokeWidth="1.9"
          opacity="0.65"
        />
      </g>
    </g>
  );
};

interface Shot10HaymitchAndBedProps {
  idPrefix: string;
  frame: Shot10FrameState;
  silhouetteMode: boolean;
}

/**
 * Layer 2 — Young 16-year-old Haymitch Abernathy on the edge of his sagging timber bed:
 *   - Uses the universal 2.5D `CharacterRig` (`YOUNG_HAYMITCH_HOME_RIG_DEF`)
 *   - Smooth 60 fps sequence: wakes & tosses quilt -> yawns/stretches arms ->
 *     bends forward lacing leather boots fast and yanking knots tight!
 */
export const Shot10HaymitchAndBed: React.FC<Shot10HaymitchAndBedProps> = ({
  idPrefix,
  frame,
  silhouetteMode,
}) => {
  const leaningForBoots = frame.bootLaceProgress > 0.05 && frame.stretchAmount < 0.2;
  const armReach = leaningForBoots ? 20 + frame.laceYankPulse * 14 : 6;
  const armStretch = frame.stretchAmount * 124;

  const rigFrame = {
    ...NEUTRAL_CUTOUT_FRAME,
    bodyBounceY: frame.breathY + (leaningForBoots ? 4 : 0),
    bodyTiltDeg: leaningForBoots ? 5 + frame.laceYankPulse * 2 : -4 * frame.stretchAmount,
    headTiltDeg: frame.headTiltDeg,
    armPose: frame.stretchAmount > 0.35 ? ("raised" as const) : ("down" as const),
    handSwap: frame.stretchAmount > 0.35 ? ("open" as const) : ("mitten" as const),
    leftArmAngleDelta: frame.stretchAmount > 0.35 ? armStretch * 0.22 : armReach,
    rightArmAngleDelta: frame.stretchAmount > 0.35 ? -armStretch * 0.22 : -armReach,
    leftFootX: -1.5,
    leftFootY: 0,
    rightFootX: 1.5,
    rightFootY: 0,
    mouthShape: frame.stretchAmount > 0.55 ? ("ooh" as const) : ("closed" as const),
    eyeState: frame.blinkClosed ? ("squint" as const) : ("neutral" as const),
  };

  return (
    <g>
      {/* Sagging wooden bed frame & dynamic patched heirloom quilt */}
      <g transform="translate(362, 260)">
        <PatchedQuiltBedProp idPrefix={`${idPrefix}-bed`} quiltToss={frame.quiltToss} scale={1.08} />
      </g>

      {/* Universal 2.5D CharacterRig — Young Haymitch (Age 16, District 12 Home) */}
      <CharacterRig
        characterId="beetee"
        definitionOverride={YOUNG_HAYMITCH_HOME_RIG_DEF}
        pose="center"
        x={344}
        y={316}
        scale={1.36}
        side="right"
        facingOverride={-1}
        animate={false}
        silhouetteMode={silhouetteMode}
        hearthGlow={false}
        idPrefix={`${idPrefix}-haymitch16`}
        frameOverride={rigFrame}
      />

      {/* Grounded laced leather boots at Haymitch's feet (scaled cleanly below belt & legs) */}
      <g transform="translate(344, 319)">
        <LacedLeatherBootsProp
          idPrefix={`${idPrefix}-boots`}
          laceTightness={frame.bootLaceProgress}
          yankPulse={frame.laceYankPulse}
          scale={0.78}
        />
      </g>
    </g>
  );
};
