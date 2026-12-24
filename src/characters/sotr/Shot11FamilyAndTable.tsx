import React from "react";
import { shot11CookingKinematics } from "../../logic/shot11CookingKinematics";
import { type Shot11FrameState } from "../../logic/sotrShot11State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import {
  BirthdayBiscuitProp,
  TinMugProp,
  WoodenCutleryProp,
  WoodenStirringLadleProp,
} from "./props/Shot11KitchenProps";
import { YOUNG_HAYMITCH_HOME_RIG_DEF } from "./sotrShot10Cast";
import { MA_ABERNATHY_RIG_DEF, SID_ABERNATHY_RIG_DEF } from "./sotrShot11Cast";

interface Shot11FamilyAndTableProps {
  idPrefix: string;
  frame: Shot11FrameState;
  showFamilyCast: boolean;
  showMugsCutlery: boolean;
  silhouetteMode: boolean;
}

/**
 * Layer 2 (rigged Abernathy family: Ma stirring steaming oats / laughing & wiping
 * flour, Haymitch laughing & ruffling Sid's hair, hopping 10-year-old Sid holding
 * the golden birthday biscuit directly in his raised palm) and Layer 1 (foreground
 * steaming tin mugs & scattered wooden cutlery).
 */
export const Shot11FamilyAndTable: React.FC<Shot11FamilyAndTableProps> = ({
  idPrefix,
  frame,
  showFamilyCast,
  showMugsCutlery,
  silhouetteMode,
}) => {
  // Synchronized kinematics for Ma's visible arms, gripping hand & ladle inside swaying cauldron oats
  const maPose = shot11CookingKinematics.computeMaPose(frame);

  // Exact hand coordinates matching RigBody.tsx renderArm(dir=-1) with armPose="raised"
  // Shoulder = (-19, -50), arm length = 25, leftAngle = 104 + delta
  const sidScale = 0.78;
  const sidY = 330 + frame.sidHopY;
  const sidLeftDelta = 34 + Math.sin(frame.progress * Math.PI * 8) * 10;
  const sidArmDeg = 104 + sidLeftDelta;
  const sidArmRad = (sidArmDeg * Math.PI) / 180;
  const localHandX = -19 - 25 * Math.sin(sidArmRad);
  const localHandY = -50 + 25 * Math.cos(sidArmRad);
  const biscuitHandX = frame.sidX + localHandX * sidScale * frame.sidFacing;
  const biscuitHandY = sidY + localHandY * sidScale - 4;

  // Slightly tuck haymitch closer toward Sid during the playful hair ruffle
  const haymitchX = 416 + frame.haymitchRuffle * 10;

  return (
    <g>
      {/* ==================== LAYER 2: RIGGED ABERNATHY FAMILY ==================== */}
      {showFamilyCast && (
        <g>
          {/* 1. Ma Abernathy — standing right beside the brick hearth stirring steaming cast-iron pot */}
          <g>
            {/* Ma's rigged 2.5D character with clearly visible arms extending from her russet sleeves */}
            <CharacterRig
              characterId="beetee"
              definitionOverride={MA_ABERNATHY_RIG_DEF}
              pose="center"
              side="right"
              facingOverride={maPose.facingFlip}
              x={maPose.maX}
              y={maPose.maY}
              scale={maPose.maScale}
              animate={false}
              hearthGlow={true}
              silhouetteMode={silhouetteMode}
              idPrefix={`${idPrefix}-ma`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: maPose.bodyTiltDeg,
                headTiltDeg: frame.maHeadTiltDeg,
                mouthShape: frame.maFlourWipe > 0.25 ? "wide" : "closed",
                eyeState: frame.maBlinkClosed ? "squint" : "neutral",
                armPose: "down",
                handSwap: frame.maFlourWipe > 0.35 ? "open" : "mitten",
                leftArmAngleDelta: maPose.leftArmAngleDelta,
                rightArmAngleDelta: maPose.rightArmAngleDelta,
              }}
            />

            {/* Fitted flour-dusted waist apron rotating cleanly with Ma's torso */}
            {!silhouetteMode && (
              <g
                pointerEvents="none"
                transform={`translate(${maPose.maX.toFixed(2)}, ${maPose.maY.toFixed(2)}) rotate(${(maPose.bodyTiltDeg * maPose.facingFlip).toFixed(2)}) scale(${maPose.maScale})`}
              >
                {/* Gathered cream linen apron skirt tied neatly below the shawl waist sash */}
                <path
                  d="M-12.5,-32.5 L12.5,-32.5 L16.5,-13.5 Q0,-9.5 -16.5,-13.5 Z"
                  fill="#F0E6D2"
                  stroke="#705F4C"
                  strokeWidth="0.9"
                />
                {/* Soft linen crease lines */}
                <path
                  d="M-5,-30 L-6.5,-14.2 M5,-30 L6.5,-14.2"
                  fill="none"
                  stroke="#C9BA9E"
                  strokeWidth="0.85"
                  opacity="0.7"
                />
                {/* Waistband & side ribbon bow */}
                <path
                  d="M-14,-32.2 Q0,-29.6 14,-32.2"
                  fill="none"
                  stroke="#CBB99B"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <circle cx="10.5" cy="-31.4" r="1.8" fill="#A64B37" />
                {/* Soft flour dust smudges from baking biscuits */}
                <ellipse cx="-3.5" cy="-21.5" rx="6.2" ry="3.6" fill="#FFFFFF" opacity="0.56" />
                <ellipse cx="4.8" cy="-16.5" rx="4.6" ry="2.5" fill="#FFFFFF" opacity="0.44" />
              </g>
            )}

            {/* Stirring oat ripple & submerged wooden ladle dipping directly INTO the cauldron rim */}
            <g pointerEvents="none">
              {!silhouetteMode && (
                <ellipse
                  cx={maPose.ladleTip.x.toFixed(1)}
                  cy={(maPose.ladleTip.y + 0.2).toFixed(1)}
                  rx={maPose.rippleRx.toFixed(1)}
                  ry={maPose.rippleRy.toFixed(1)}
                  fill="none"
                  stroke="#F7E8C6"
                  strokeWidth="1.2"
                  opacity="0.72"
                />
              )}
              <g
                transform={`translate(${maPose.stirHand.x.toFixed(1)}, ${maPose.stirHand.y.toFixed(1)})`}
              >
                <WoodenStirringLadleProp
                  length={maPose.ladleShaftLen}
                  rotateDeg={maPose.ladleAngleDeg}
                  showBowl={false}
                />
              </g>
              {/* Front rim lip highlight right where the shaft enters the simmering oats */}
              {!silhouetteMode && (
                <path
                  d={`M${(maPose.ladleTip.x - 5.5).toFixed(1)},${(maPose.ladleTip.y + 1.0).toFixed(1)} Q${maPose.ladleTip.x.toFixed(1)},${(maPose.ladleTip.y + 3.0).toFixed(1)} ${(maPose.ladleTip.x + 5.5).toFixed(1)},${(maPose.ladleTip.y + 1.0).toFixed(1)}`}
                  fill="none"
                  stroke="#E3CFA3"
                  strokeWidth="2.0"
                  strokeLinecap="round"
                  opacity="0.9"
                />
              )}
              {/* Ma's gripping fingers wrapped seamlessly around the wooden ladle handle */}
              <g
                transform={`translate(${maPose.stirHand.x.toFixed(1)}, ${maPose.stirHand.y.toFixed(1)}) rotate(${(maPose.gripAngleDeg + 90).toFixed(1)})`}
              >
                <rect
                  x="-4.2"
                  y="-2.6"
                  width="8.4"
                  height="5.2"
                  rx="2.6"
                  fill={silhouetteMode ? "#121520" : "#E6B48C"}
                />
                {!silhouetteMode && (
                  <path
                    d="M-1.9,-1.8 L-1.9,1.8 M0.4,-2.0 L0.4,2.0 M2.5,-1.6 L2.5,1.6"
                    stroke="#B88260"
                    strokeWidth="0.7"
                    strokeLinecap="round"
                    opacity="0.72"
                  />
                )}
              </g>
            </g>

            {/* Flour dust puff rising right beside Ma's outer hand during the laughing wipe beat */}
            {!silhouetteMode && frame.maFlourPuff > 0.05 && (
              <g
                pointerEvents="none"
                transform={`translate(${maPose.flourPuffPos.x}, ${maPose.flourPuffPos.y})`}
                opacity={(frame.maFlourPuff * 0.72).toFixed(2)}
              >
                <circle cx="0" cy="0" r={3.2 + frame.maFlourPuff * 4.8} fill="#FFFDF6" />
                <circle cx="6.5" cy="-5.5" r={2.2 + frame.maFlourPuff * 3.2} fill="#FFF9EC" />
                <circle cx="-4.5" cy="-7" r={1.8 + frame.maFlourPuff * 2.4} fill="#FFFFFF" />
              </g>
            )}
          </g>

          {/* 2. Haymitch Abernathy (Age 16) — exact dark curly Seam hair & suspenders from Shot 10 */}
          <g transform={`translate(0, ${frame.haymitchLaughBob.toFixed(2)})`}>
            <CharacterRig
              characterId="beetee"
              definitionOverride={YOUNG_HAYMITCH_HOME_RIG_DEF}
              pose="center"
              side="left"
              facingOverride={1}
              x={haymitchX}
              y={326}
              scale={1.08}
              animate={false}
              hearthGlow={false}
              silhouetteMode={silhouetteMode}
              idPrefix={`${idPrefix}-haymitch`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: 3.0 + frame.haymitchRuffle * 5.0,
                headTiltDeg: frame.haymitchHeadTiltDeg,
                mouthShape: "wide",
                eyeState: frame.haymitchBlinkClosed ? "squint" : "neutral",
                armPose: "down",
                handSwap: frame.haymitchRuffle > 0.35 ? "open" : "mitten",
                leftArmAngleDelta: 22,
                rightArmAngleDelta: -36 - frame.haymitchRuffle * 42,
              }}
            />
          </g>

          {/* 3. Little Brother Sid (Age 10) — smaller rig darting & hopping holding birthday biscuit */}
          <g transform={`translate(${frame.sidX.toFixed(1)}, ${sidY.toFixed(1)})`}>
            {/* Ground contact shadow anchored cleanly to floor plane regardless of hop */}
            <ellipse
              cx="0"
              cy={(-frame.sidHopY + 4).toFixed(1)}
              rx={Math.max(14, 24 + frame.sidHopY * 0.55).toFixed(1)}
              ry="4.8"
              fill="#120B08"
              opacity={(0.46 + frame.sidHopY * 0.015).toFixed(2)}
            />
            <CharacterRig
              characterId="beetee"
              definitionOverride={SID_ABERNATHY_RIG_DEF}
              pose="center"
              side="left"
              facingOverride={frame.sidFacing}
              x={0}
              y={0}
              scale={sidScale}
              animate={false}
              hearthGlow={false}
              silhouetteMode={silhouetteMode}
              idPrefix={`${idPrefix}-sid`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: frame.sidTiltDeg,
                headTiltDeg: -6.0 + Math.sin(frame.progress * Math.PI * 8) * 3.5,
                mouthShape: "wide",
                eyeState: frame.sidBlinkClosed ? "squint" : "wide",
                armPose: "raised",
                handSwap: "open",
                leftArmAngleDelta: sidLeftDelta,
                rightArmAngleDelta: -20 + Math.sin(frame.progress * Math.PI * 8) * 10,
              }}
            />
          </g>

          {/* Waved warm golden birthday biscuit scaled proportionally to Sid's raised palm */}
          <g
            pointerEvents="none"
            transform={`translate(${biscuitHandX.toFixed(1)}, ${(biscuitHandY + 1).toFixed(1)})`}
          >
            <BirthdayBiscuitProp
              idPrefix={`${idPrefix}-sid-biscuit`}
              scale={0.52}
              rotateDeg={frame.sidBiscuitWaveDeg}
              showSteam={!silhouetteMode}
            />
          </g>
        </g>
      )}

      {/* ==================== MID-FOREGROUND SCARRED OAK KITCHEN TABLE ==================== */}
      <g>
        <defs>
          <linearGradient id={`${idPrefix}-oak-top`} x1="0" y1="0" x2="1" y2="0.2">
            <stop offset="0%" stopColor="#805130" />
            <stop offset="48%" stopColor="#633D23" />
            <stop offset="100%" stopColor="#422616" />
          </linearGradient>
        </defs>
        {/* Table floor shadow */}
        <ellipse cx="348" cy="368" rx="146" ry="18" fill="#140C08" opacity="0.54" />
        {/* Wooden kitchen bench tucked behind/left side */}
        <rect x="236" y="314" width="66" height="8" rx="2" fill="#4A2D1B" stroke="#180F0A" strokeWidth="1.2" />
        <rect x="242" y="322" width="7" height="32" fill="#361E11" />
        <rect x="288" y="322" width="7" height="32" fill="#361E11" />

        {/* Scarred oak table heavy legs & stretcher */}
        <rect x="258" y="318" width="14" height="58" fill="#3B2314" stroke="#140C08" strokeWidth="1.2" />
        <rect x="434" y="318" width="14" height="58" fill="#2E1B10" stroke="#140C08" strokeWidth="1.2" />
        <rect x="266" y="352" width="174" height="8" fill="#361E11" />

        {/* Thick scarred oak tabletop (angled 2.5D perspective plane) */}
        <polygon
          points="214,308 492,308 518,334 194,334"
          fill={`url(#${idPrefix}-oak-top)`}
          stroke="#1C1009"
          strokeWidth="1.8"
        />
        <rect x="194" y="332" width="324" height="12" rx="1.5" fill="#472B19" stroke="#1C1009" strokeWidth="1.4" />
        {/* Authentic knife scars & plank seams */}
        <line x1="206" y1="316" x2="500" y2="316" stroke="#2B170D" strokeWidth="1.0" opacity="0.6" />
        <line x1="200" y1="325" x2="510" y2="325" stroke="#2B170D" strokeWidth="1.0" opacity="0.55" />
        <path d="M294,312 L308,320 M312,322 L322,315 M396,314 L410,322" stroke="#9C714E" strokeWidth="0.9" opacity="0.55" />

        {/* Hot oat bowls & patched linen cloth runner on table */}
        <polygon points="316,308 398,308 408,334 306,334" fill="#A84A38" opacity="0.82" />
        <line x1="324" y1="308" x2="316" y2="334" stroke="#EEDFC2" strokeWidth="2.4" opacity="0.5" />
        <line x1="390" y1="308" x2="398" y2="334" stroke="#EEDFC2" strokeWidth="2.4" opacity="0.5" />
        <g transform="translate(356, 314)">
          <ellipse cx="0" cy="4" rx="22" ry="6" fill="#180F0A" opacity="0.45" />
          <path d="M-20,-4 A20,11 0 0,0 20,-4 Z" fill="#C9BEB0" stroke="#3D3127" strokeWidth="1.2" />
          <ellipse cx="0" cy="-4" rx="20" ry="5" fill="#E3D9C5" stroke="#3D3127" strokeWidth="1.1" />
          <ellipse cx="0" cy="-3.6" rx="16.5" ry="3.4" fill="#D4BE92" />
        </g>

        {/* Small wooden plate with spare birthday biscuits */}
        <g transform="translate(426, 318)">
          <ellipse cx="0" cy="3" rx="20" ry="5.5" fill="#8C623D" stroke="#301C0E" strokeWidth="1.1" />
          <g transform="translate(-5, -1.5) scale(0.56)">
            <BirthdayBiscuitProp idPrefix={`${idPrefix}-plate-b1`} showSteam={false} />
          </g>
          <g transform="translate(8, -0.5) scale(0.48)">
            <BirthdayBiscuitProp idPrefix={`${idPrefix}-plate-b2`} showSteam={false} />
          </g>
        </g>
      </g>

      {/* ==================== LAYER 1: FOREGROUND STEAMING TIN MUGS & CUTLERY ==================== */}
      {showMugsCutlery && (
        <g transform="translate(260, 312)">
          <g transform="translate(0, 0)">
            <TinMugProp
              idPrefix={`${idPrefix}-mug-l`}
              tint="steel"
              scale={0.96}
              steamPhase={frame.steamPhase}
              showSteam={!silhouetteMode}
            />
          </g>
          <g transform="translate(204, 4)">
            <TinMugProp
              idPrefix={`${idPrefix}-mug-r`}
              tint="enamel"
              scale={1.06}
              steamPhase={frame.steamPhase + 1.8}
              showSteam={!silhouetteMode}
            />
          </g>
          <g transform="translate(42, 14)">
            <WoodenCutleryProp scale={0.92} rotateDeg={-4} />
          </g>
          {/* Close foreground table-edge vignette mug & wooden spoon for crisp Layer 1 parallax */}
          <g transform="translate(318, 42) scale(1.42)">
            <TinMugProp
              idPrefix={`${idPrefix}-mug-fg`}
              tint="copper"
              scale={1.0}
              steamPhase={frame.steamPhase + 0.9}
              showSteam={!silhouetteMode}
            />
          </g>
          <g transform="translate(266, 52) scale(1.24)">
            <WoodenCutleryProp scale={1.0} rotateDeg={12} />
          </g>
        </g>
      )}
    </g>
  );
};
