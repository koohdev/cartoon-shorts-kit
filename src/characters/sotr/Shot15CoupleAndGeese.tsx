import React from "react";
import { type Shot15FrameState } from "../../logic/sotrShot15State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { YOUNG_HAYMITCH_HOME_RIG_DEF } from "./sotrShot10Cast";
import { LENORE_DOVE_RIG_DEF } from "./sotrShot16Cast";

/**
 * Reusable standalone 2.5D White District 12 Meadow Goose prop with bobbing neck,
 * flapping sunlit wings, webbed orange feet, and painterly acoustic honk arcs.
 */
export const WhiteMeadowGooseProp: React.FC<{
  scale?: number;
  flipX?: boolean;
  walkPhase?: number;
  wingLift?: number;
  honkPulse?: number;
}> = ({ scale = 1, flipX = false, walkPhase = 0, wingLift = 0.25, honkPulse = 0 }) => {
  const stepSin = Math.sin(walkPhase * Math.PI * 2);
  const waddleDeg = stepSin * 4.2;
  const neckBob = Math.sin(walkPhase * Math.PI * 2 + 0.8) * 2.0 - honkPulse * 3.2;
  const wingRot = -18 - wingLift * 42;

  return (
    <g transform={`scale(${flipX ? -scale : scale}, ${scale})`}>
      <ellipse cx="0" cy="14" rx="18" ry="4.2" fill="#1D3816" opacity="0.42" />
      {/* Small clover tuft nestling webbed feet into meadow ground */}
      <path d="M-14,15 Q-11,8 -7,15 Q-3,10 1,15 Q7,9 12,15 Z" fill="#387024" opacity="0.72" />

      {/* Orange webbed feet */}
      <g stroke="#D96B1F" strokeWidth="2.4" strokeLinecap="round">
        <line x1="-5" y1="6" x2={-6 + stepSin * 4.5} y2="14" />
        <line x1="5" y1="6" x2={6 - stepSin * 4.5} y2="14" />
      </g>
      <ellipse cx={-5 + stepSin * 4.5} cy="14.5" rx="4.5" ry="1.8" fill="#E87D24" stroke="#7A380C" strokeWidth="0.6" />
      <ellipse cx={7 - stepSin * 4.5} cy="14.5" rx="4.5" ry="1.8" fill="#E87D24" stroke="#7A380C" strokeWidth="0.6" />

      <g transform={`rotate(${waddleDeg} 0 2)`}>
        {/* Far flapping wing */}
        <path
          d="M-6,-2 Q-2,-24 14,-18 Q6,-6 -2,2 Z"
          fill="#E4E9EE"
          stroke="#5A6673"
          strokeWidth="0.9"
          transform={`rotate(${wingRot * 0.72} -2 -2)`}
        />
        <polygon points="-14,-3 -24,-9 -19,3" fill="#EEF2F5" stroke="#4D5761" strokeWidth="1" />
        {/* Plump pearly white body catching golden morning rim light */}
        <ellipse cx="0" cy="0" rx="16" ry="10.5" fill="#FBF9F2" stroke="#3F4750" strokeWidth="1.2" />
        <path d="M-12,-4 Q0,-9 12,-4" fill="none" stroke="#FFF2C2" strokeWidth="1.6" opacity="0.85" />

        {/* Curved upright neck & head */}
        <path
          d={`M10,-4 C14,${-14 + neckBob} 15,${-22 + neckBob} 18,${-26 + neckBob}`}
          fill="none"
          stroke="#FBF9F2"
          strokeWidth="7.2"
          strokeLinecap="round"
        />
        <path
          d={`M10,-4 C14,${-14 + neckBob} 15,${-22 + neckBob} 18,${-26 + neckBob}`}
          fill="none"
          stroke="#46505A"
          strokeWidth="1.0"
          strokeLinecap="round"
          opacity="0.42"
        />
        <circle cx={19} cy={-27 + neckBob} r="5.6" fill="#FBF9F2" stroke="#3F4750" strokeWidth="1.15" />

        {/* Orange bill (opens wide when honking) */}
        <polygon
          points={`23,${-28 + neckBob} 32,${-26 + neckBob - honkPulse * 2} 23,${-24.5 + neckBob}`}
          fill="#EB8524"
          stroke="#7A3A0E"
          strokeWidth="0.8"
        />
        {honkPulse > 0.14 && (
          <polygon
            points={`23,${-25 + neckBob} 30,${-21 + neckBob + honkPulse * 2} 23,${-23.5 + neckBob}`}
            fill="#D46B17"
            stroke="#7A3A0E"
            strokeWidth="0.7"
          />
        )}
        <circle cx={20.5} cy={-28.2 + neckBob} r="1.2" fill="#1D2024" />

        {/* Near sunlit wing */}
        <path
          d="M-8,-1 Q2,-18 12,-8 Q4,4 -8,3 Z"
          fill="#FFFFFF"
          stroke="#46505A"
          strokeWidth="1.1"
          transform={`rotate(${wingRot} -2 -1)`}
        />

        {/* Delicate white honking ripple arcs */}
        {honkPulse > 0.25 && (
          <g stroke="#FFF8DC" fill="none" strokeWidth="1.3" strokeLinecap="round" opacity={honkPulse * 0.88}>
            <path d={`M34,${-30 + neckBob} Q38,${-26 + neckBob} 34,${-22 + neckBob}`} />
            <path d={`M38,${-33 + neckBob} Q44,${-26 + neckBob} 38,${-19 + neckBob}`} opacity="0.7" />
          </g>
        )}
      </g>
    </g>
  );
};

/**
 * Reusable standalone spinning Covey Emerald-Indigo Patchwork Skirt prop
 * matching Shot 16 PatchworkSkirtOverlay coordinates (waist at y=-24, hem at y=+2).
 */
export const CoveyPatchworkSkirtProp: React.FC<{
  flare?: number;
  swayDeg?: number;
  scale?: number;
}> = ({ flare = 0.55, swayDeg = 0, scale = 1 }) => {
  const hemW = 24 + flare * 11;
  return (
    <g
      pointerEvents="none"
      transform={`scale(${scale}) rotate(${swayDeg.toFixed(2)}, 0, -24)`}
    >
      {/* Woven crimson-indigo waistband sash */}
      <path
        d="M-15.5,-25.5 Q0,-23.5 15.5,-25.5 L16,-21.5 Q0,-19.5 -16,-21.5 Z"
        fill="#6E2E2B"
        stroke="#2B1414"
        strokeWidth="0.9"
      />
      <circle cx="0" cy="-22.5" r="2.2" fill="#E8B94A" />

      {/* Outer flowing twirl skirt silhouette */}
      <path
        d={`M-16,-22 L16,-22 Q${(hemW * 0.86).toFixed(1)},-10 ${hemW.toFixed(1)},1.5 Q0,6.5 ${(-hemW).toFixed(1)},1.5 Q${(-hemW * 0.86).toFixed(1)},-10 -16,-22 Z`}
        fill="#184366"
        stroke="#0F1C2E"
        strokeWidth="1.2"
      />
      {/* Vibrant book-canon Covey patchwork panels */}
      <polygon points={`-15,-21 -3,-21 -6,-10.5 ${(-hemW + 4.5).toFixed(1)},-10.5`} fill="#1E8F7A" />
      <polygon points="-3,-21 8,-21 10,-10.5 -6,-10.5" fill="#C99432" />
      <polygon points={`8,-21 15,-21 ${(hemW - 4.5).toFixed(1)},-10.5 10,-10.5`} fill="#A83C36" />
      <polygon points={`${(-hemW + 4.5).toFixed(1)},-10.5 -8,-10.5 -11,2.2 ${(-hemW + 1).toFixed(1)},0.8`} fill="#8E3B63" />
      <polygon points="-8,-10.5 7,-10.5 6,3.5 -11,2.2" fill="#1D6478" />
      <polygon points={`7,-10.5 ${(hemW - 4.5).toFixed(1)},-10.5 ${(hemW - 1).toFixed(1)},0.8 6,3.5`} fill="#2A8554" />
      {/* Sunlit morning fold highlights & stitched gold hem */}
      <path d="M-6,-21 L-11,2 M6,-21 L6,3" stroke="#0E1824" strokeWidth="1.5" opacity="0.24" />
      <path d={`M${(-hemW + 5).toFixed(1)},-10.5 L${(hemW - 5).toFixed(1)},-10.5`} stroke="#18202B" strokeWidth="0.85" strokeDasharray="2 1.8" />
      <path d={`M${(-hemW + 1).toFixed(1)},0.8 Q0,5.5 ${(hemW - 1).toFixed(1)},0.8`} fill="none" stroke="#E8C258" strokeWidth="1.4" opacity="0.92" />
    </g>
  );
};

/**
 * Delicate organic curved meadow grass tufts parting swiftly around boots.
 */
const BootGrassSplash: React.FC<{ x: number; y: number; spread: number }> = ({ x, y, spread }) => {
  const s = 6 + spread * 12;
  return (
    <g transform={`translate(${x}, ${y})`} pointerEvents="none">
      {/* Grounded low clover base hiding boot contact seam */}
      <path d="M-18,2 Q-12,-4 -6,2 Q0,-3 6,2 Q12,-4 18,2 Z" fill="#2F611E" opacity="0.78" />
      {/* Tapered outward-parting curved blades */}
      <path d={`M-6,1 C${-s * 0.7},-6 ${-s - 4},-10 ${-s - 10},-16 C${-s - 3},-9 ${-s * 0.5},-3 -3,2 Z`} fill="#4D8F2F" />
      <path d={`M-10,1 C${-s - 2},-4 ${-s - 8},-6 ${-s - 14},-10 C${-s - 7},-4 ${-s * 0.8},-1 -6,2 Z`} fill="#7EC246" />
      <path d={`M6,1 C${s * 0.7},-6 ${s + 4},-10 ${s + 10},-16 C${s + 3},-9 ${s * 0.5},-3 3,2 Z`} fill="#448229" />
      <path d={`M10,1 C${s + 2},-4 ${s + 8},-6 ${s + 14},-10 C${s + 7},-4 ${s * 0.8},-1 6,2 Z`} fill="#90CC52" />
      <path d="M-2,2 C-4,-4 -6,-8 -9,-11 C-5,-6 -3,-2 0,2 Z" fill="#3B7324" />
      <path d="M2,2 C4,-4 6,-8 9,-11 C5,-6 3,-2 0,2 Z" fill="#5FA338" />
      {spread > 0.5 && (
        <>
          <circle cx={-s - 9} cy={-17} r="1.7" fill="#FFFDF4" opacity="0.88" />
          <circle cx={s + 10} cy={-16} r="1.6" fill="#FFE66E" opacity="0.88" />
        </>
      )}
    </g>
  );
};

interface Shot15CoupleAndGeeseProps {
  idPrefix: string;
  frame: Shot15FrameState;
  showCouple: boolean;
  showGeese: boolean;
  silhouetteMode: boolean;
}

/**
 * Layer 2 & 3 — Smiling young Haymitch (reused Shot 10 definition) gripping Lenore Dove's
 * hand (reused Shot 16 definition) beneath the gnarled weeping willows while white geese
 * flap & honk across clover.
 */
export const Shot15CoupleAndGeese: React.FC<Shot15CoupleAndGeeseProps> = ({
  idPrefix,
  frame,
  showCouple,
  showGeese,
  silhouetteMode,
}) => {
  const hayStep = Math.sin(frame.haymitchStridePhase * Math.PI * 2);
  const hayCos = Math.cos(frame.haymitchStridePhase * Math.PI * 2);
  const lenStep = Math.sin(frame.lenoreSpinPhase * Math.PI * 2);
  const rigScale = 1.24;

  const hayRightArmDeg = frame.handsJoined
    ? -54 + frame.armSwingDeg * 0.35
    : -36 - hayStep * 22;
  const lenRightArmDeg = frame.handsJoined
    ? -54 - frame.armSwingDeg * 0.35
    : -24;

  const hayFrame = {
    ...NEUTRAL_CUTOUT_FRAME,
    bodyBounceY: -Math.abs(hayStep) * (frame.handsJoined ? 2.6 : 5.2) + frame.breathY * 0.6,
    bodyTiltDeg: frame.handsJoined ? 3.5 + hayStep * 2.0 : 10.5,
    headTiltDeg: frame.handsJoined ? -3.0 : 2.5,
    armPose: "down" as const,
    handSwap: "open" as const,
    // Haymitch faces right (+1): negative rightArmAngleDelta swings screen-RIGHT toward Lenore Dove
    rightArmAngleDelta: hayRightArmDeg,
    leftArmAngleDelta: frame.handsJoined ? 26 - frame.armSwingDeg * 0.3 : 32 + hayStep * 22,
    leftFootX: hayStep * (frame.handsJoined ? 7.0 : 11.0),
    leftFootY: Math.min(0, -hayCos * 4.0),
    rightFootX: -hayStep * (frame.handsJoined ? 7.0 : 11.0),
    rightFootY: Math.min(0, hayCos * 4.0),
    mouthShape: frame.handsJoined ? ("open" as const) : ("small" as const),
    eyeState: frame.blinkClosed ? ("squint" as const) : ("neutral" as const),
  };

  const lenFrame = {
    ...NEUTRAL_CUTOUT_FRAME,
    bodyBounceY: -Math.abs(lenStep) * (frame.handsJoined ? 3.6 : 2.0) + frame.breathY * 0.6,
    bodyTiltDeg: frame.handsJoined ? -5.0 + lenStep * 3.8 : -2.0,
    headTiltDeg: frame.handsJoined ? 4.5 + lenStep * 2.5 : -2.5,
    armPose: "down" as const,
    handSwap: "open" as const,
    // Lenore Dove is mirrored (-1): negative rightArmAngleDelta swings screen-LEFT toward Haymitch
    rightArmAngleDelta: lenRightArmDeg,
    leftArmAngleDelta: frame.handsJoined ? 52 + frame.armSwingDeg * 0.45 : 30 + lenStep * 14,
    leftFootX: lenStep * 5.8,
    leftFootY: Math.min(0, -Math.abs(lenStep) * 3.2),
    rightFootX: -lenStep * 5.8,
    rightFootY: Math.min(0, -Math.abs(lenStep) * 2.4),
    mouthShape: "open" as const,
    eyeState: frame.blinkClosed ? ("squint" as const) : ("neutral" as const),
  };

  const hayY = 312;
  const lenY = 312;
  // Exact wrist bridge midpoint derived from shoulder pivot (-48px up) & arm angle
  const hayArmRad = (Math.abs(hayRightArmDeg) * Math.PI) / 180;
  const lenArmRad = (Math.abs(lenRightArmDeg) * Math.PI) / 180;
  const hayHandX = frame.haymitchX + (15.2 + Math.sin(hayArmRad) * 24) * rigScale;
  const hayHandY = hayY + hayFrame.bodyBounceY * rigScale + (-48 + Math.cos(hayArmRad) * 24) * rigScale;
  const lenHandX = frame.lenoreX - (15.6 + Math.sin(lenArmRad) * 24) * rigScale;
  const lenHandY = lenY + lenFrame.bodyBounceY * rigScale + (-48 + Math.cos(lenArmRad) * 24) * rigScale;
  const handMidX = (hayHandX + lenHandX) * 0.5;
  const handMidY = (hayHandY + lenHandY) * 0.5;

  return (
    <g>
      {/* Layer 3: White honking District 12 geese waddling across clover beside willow roots */}
      {showGeese && (
        <g>
          <g transform={`translate(${464 + frame.gooseOffsetX * 0.72}, 296)`}>
            <WhiteMeadowGooseProp
              scale={0.76}
              walkPhase={frame.gooseWalkPhase + 0.3}
              wingLift={0.18 + Math.abs(Math.sin(frame.wingFlapPhase + 0.9)) * 0.72}
              honkPulse={frame.honkPulse}
            />
          </g>
          <g transform={`translate(${518 + frame.gooseOffsetX * 0.95}, 306)`}>
            <WhiteMeadowGooseProp
              scale={0.92}
              walkPhase={frame.gooseWalkPhase}
              wingLift={0.32 + Math.abs(Math.sin(frame.wingFlapPhase)) * 0.68}
              honkPulse={Math.max(0, frame.honkPulse - 0.12)}
            />
          </g>
          <g transform={`translate(${146 + frame.gooseOffsetX * 0.45}, 302)`}>
            <WhiteMeadowGooseProp
              scale={0.82}
              flipX
              walkPhase={frame.gooseWalkPhase + 0.62}
              wingLift={0.12 + Math.abs(Math.sin(frame.wingFlapPhase + 2.1)) * 0.56}
              honkPulse={frame.honkPulse * 0.68}
            />
          </g>
        </g>
      )}

      {/* Layer 2: Haymitch & Lenore Dove running & spinning hand-in-hand */}
      {showCouple && (
        <g>
          <ellipse cx={frame.haymitchX} cy={hayY + 2} rx="28" ry="6.2" fill="#1B3615" opacity="0.46" />
          <ellipse cx={frame.lenoreX} cy={lenY + 2} rx="32" ry="7.0" fill="#1B3615" opacity="0.46" />

          {/* Young Haymitch Abernathy — reused directly from Shot 10 */}
          <CharacterRig
            characterId="beetee"
            definitionOverride={YOUNG_HAYMITCH_HOME_RIG_DEF}
            pose="center"
            x={frame.haymitchX}
            y={hayY}
            scale={rigScale}
            side="left"
            facingOverride={1}
            animate={false}
            silhouetteMode={silhouetteMode}
            hearthGlow={false}
            idPrefix={`${idPrefix}-haymitch`}
            frameOverride={hayFrame}
          />

          {/* Sunlit flowing dark hair cascade anchored seamlessly behind Lenore Dove's crown */}
          <g
            transform={`translate(${(frame.lenoreX + 10).toFixed(1)}, ${(lenY - 108 + lenFrame.bodyBounceY * rigScale).toFixed(1)}) rotate(${(8 - frame.hairLiftDeg * 0.45).toFixed(1)})`}
            opacity={silhouetteMode ? 0.65 : 0.96}
          >
            <path d="M-4,0 C16,2 30,20 26,44 C18,52 8,54 2,48 C6,32 4,14 -4,0 Z" fill="#1E1716" stroke="#0C0807" strokeWidth="0.95" />
            <path d="M4,5 C18,10 24,24 20,40" fill="none" stroke="#C99652" strokeWidth="1.6" opacity="0.72" />
            <path d="M0,12 C10,16 14,28 10,44" fill="none" stroke="#3B2D28" strokeWidth="1.1" opacity="0.65" />
          </g>

          {/* Lenore Dove Baird — reused directly from Shot 16 canon cast */}
          <CharacterRig
            characterId="katniss"
            definitionOverride={LENORE_DOVE_RIG_DEF}
            pose="center"
            x={frame.lenoreX}
            y={lenY}
            scale={rigScale}
            side="right"
            facingOverride={-1}
            animate={false}
            silhouetteMode={silhouetteMode}
            hearthGlow={false}
            idPrefix={`${idPrefix}-lenore`}
            frameOverride={lenFrame}
          />

          {/* Flowing emerald-indigo Covey patchwork skirt locked strictly to Lenore Dove's hips */}
          {!silhouetteMode && (
            <g
              transform={`translate(${frame.lenoreX.toFixed(1)}, ${(lenY + lenFrame.bodyBounceY * rigScale).toFixed(1)})`}
              pointerEvents="none"
            >
              <CoveyPatchworkSkirtProp
                flare={frame.skirtFlare}
                swayDeg={lenStep * 8 + frame.hairLiftDeg * 0.35}
                scale={rigScale}
              />
            </g>
          )}

          {/* Connected clasped hand bridge linking Haymitch & Lenore Dove */}
          {frame.handsJoined && !silhouetteMode && (
            <g transform={`translate(${handMidX.toFixed(1)}, ${handMidY.toFixed(1)})`} pointerEvents="none">
              <circle r="5.6" fill="#E6B288" stroke="#5C3D28" strokeWidth="1.1" />
              <circle cx="-1.8" cy="-1.5" r="1.9" fill="#FFE2C4" opacity="0.72" />
              <path d="M-2.8,1 Q0,3.2 2.8,1" fill="none" stroke="#7A4F34" strokeWidth="0.9" />
            </g>
          )}

          {/* Dynamic grass blades parting around both pairs of boots */}
          <BootGrassSplash x={frame.haymitchX} y={hayY + 4} spread={frame.grassPartSpread} />
          <BootGrassSplash x={frame.lenoreX} y={lenY + 5} spread={frame.grassPartSpread * 0.85} />
        </g>
      )}
    </g>
  );
};
