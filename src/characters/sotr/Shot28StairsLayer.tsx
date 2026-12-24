import React from "react";
import { type Shot28FrameState } from "../../logic/sotrShot28State";
import { groundedWalkCycle } from "../../logic/sotrWalkCycle";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { YOUNG_HAYMITCH_HOME_RIG_DEF } from "./sotrShot10Cast";
import { MA_ABERNATHY_RIG_DEF, SID_ABERNATHY_RIG_DEF } from "./sotrShot11Cast";
import { LENORE_DOVE_RIG_DEF } from "./sotrShot16Cast";
import { D12_SQUARE_SPECTATOR_DEFS } from "./sotrShot27To32Cast";
import { PeacekeeperGuard } from "./Shot8PeacekeepersStage";
import {
  GiantBanner50Prop,
  SteelHandcuffsProp,
  TimberStageStepsProp,
} from "./props/Shot27To29StageProps";

interface Shot28StairsLayerProps {
  idPrefix: string;
  frame: Shot28FrameState;
  showHaymitchAndGuards: boolean;
  showFamilyBelow: boolean;
  showCrowdBackdrop: boolean;
  showStepsAndCuffs: boolean;
}

export const Shot28StairsLayer: React.FC<Shot28StairsLayerProps> = ({
  idPrefix,
  frame,
  showHaymitchAndGuards,
  showFamilyBelow,
  showCrowdBackdrop,
  showStepsAndCuffs,
}) => {
  const hayStride = groundedWalkCycle.sample(frame.stridePhase, 0.9, 7.5, 4.4, 10, 1.4);
  const guardAStride = groundedWalkCycle.sample(frame.stridePhase + 0.5, 0.9, 8.0, 4.2, 8, 1.4);
  const guardBStride = groundedWalkCycle.sample(frame.stridePhase + Math.PI + 0.5, 0.9, 8.0, 4.2, 8, 1.4);

  // Climb diagonally upward-left up the wooden steps
  const baseX = 438 - frame.climbT * 108;
  const baseY = 304 - frame.climbT * 52;

  return (
    <g>
      <GiantBanner50Prop x={112} y={36} swayDeg={frame.bannerSwayDeg} scale={0.84} idPrefix={`${idPrefix}-l`} />
      <GiantBanner50Prop x={574} y={36} swayDeg={-frame.bannerSwayDeg} scale={0.84} idPrefix={`${idPrefix}-r`} />

      {showCrowdBackdrop && (
        <g>
          {[1, 4, 6, 9].map((defIdx, i) => {
            const def = D12_SQUARE_SPECTATOR_DEFS[defIdx];
            const sx = [56, 128, 594, 650][i];
            return (
              <g key={def.landmarkId} transform={`translate(${sx}, 338)`}>
                <ellipse cx="0" cy="2" rx="14" ry="3.5" fill="#0B0907" opacity="0.5" />
                <CharacterRig
                  characterId={def.id}
                  definitionOverride={def}
                  pose="center"
                  side={sx < 343 ? "right" : "left"}
                  x={0}
                  y={0}
                  scale={0.68}
                  animate={false}
                  hearthGlow={false}
                  idPrefix={`${idPrefix}-crowd-${i}`}
                  frameOverride={{
                    ...NEUTRAL_CUTOUT_FRAME,
                    eyeState: (["terrified", "grieving", "downcast", "side-eye"][i % 4] as const),
                    mouthShape: (["gasp", "frown", "wavy", "flat"][i % 4] as const),
                    leftArmAngleDelta: 4,
                    rightArmAngleDelta: -4,
                  }}
                />
              </g>
            );
          })}
        </g>
      )}

      {/* Creaking wooden stage deck landing at left */}
      <g>
        <polygon points="-40,192 318,192 318,228 -40,228" fill="#5A4231" stroke="#18100A" strokeWidth="1.8" />
        <line x1="-40" y1="204" x2="318" y2="204" stroke="#362519" strokeWidth="1" />
        <line x1="-40" y1="216" x2="318" y2="216" stroke="#362519" strokeWidth="1" />
        <rect x="-40" y="228" width="358" height="122" fill="#2A1D14" stroke="#100A07" strokeWidth="1.8" />
        {[0, 1, 2, 3, 4, 5].map((r) => (
          <line key={r} x1="-40" y1={248 + r * 18} x2="318" y2={248 + r * 18} stroke="#1B120C" strokeWidth="1.1" />
        ))}
        {[40, 120, 200, 280].map((px) => (
          <line key={px} x1={px} y1="228" x2={px} y2="350" stroke="#1D130D" strokeWidth="1.6" />
        ))}
      </g>

      {showStepsAndCuffs && (
        <g>
          {/* Solid structural timber carriage supporting the wooden steps down to the cobbles */}
          <polygon points="316,228 316,326 558,326 558,308 424,228" fill="#241912" stroke="#100A07" strokeWidth="1.6" />
          <line x1="396" y1="228" x2="396" y2="326" stroke="#17100B" strokeWidth="2.2" />
          <line x1="476" y1="264" x2="476" y2="326" stroke="#17100B" strokeWidth="2.2" />
          <TimberStageStepsProp x={294} y={208} stepCount={6} />
        </g>
      )}

      {showFamilyBelow && (
        <g>
          {/* Crying Ma holding little Sid tightly */}
          <g transform="translate(132, 344)">
            <ellipse cx="0" cy="2" rx="18" ry="4.5" fill="#0B0907" opacity="0.54" />
            <CharacterRig
              characterId="katniss"
              definitionOverride={MA_ABERNATHY_RIG_DEF}
              pose="center"
              side="right"
              x={0}
              y={0}
              scale={0.84}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-ma`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                eyeState: "grieving",
                mouthShape: "scream",
                rightArmAngleDelta: -26,
                leftArmAngleDelta: 12,
              }}
            />
          </g>
          <g transform="translate(166, 350)">
            <ellipse cx="0" cy="2" rx="12" ry="3.2" fill="#0B0907" opacity="0.52" />
            <CharacterRig
              characterId="peeta"
              definitionOverride={SID_ABERNATHY_RIG_DEF}
              pose="center"
              side="right"
              x={0}
              y={0}
              scale={0.58}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-sid`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                eyeState: "terrified",
                mouthShape: "wavy",
                leftArmAngleDelta: -18,
                rightArmAngleDelta: 10,
              }}
            />
          </g>
          {/* Screaming Lenore Dove reaching up toward Haymitch */}
          <g transform="translate(226, 344)">
            <ellipse cx="0" cy="2" rx="17" ry="4.2" fill="#0B0907" opacity="0.54" />
            <CharacterRig
              characterId="katniss"
              definitionOverride={LENORE_DOVE_RIG_DEF}
              pose="center"
              side="right"
              x={0}
              y={0}
              scale={0.82}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-lenore`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                eyeState: "grieving",
                mouthShape: "scream",
                rightArmAngleDelta: -58,
                leftArmAngleDelta: -14,
              }}
            />
          </g>
        </g>
      )}

      {showHaymitchAndGuards && (
        <g>
          {/* Exactly 2 hulking Peacekeepers hauling Haymitch up the creaking wooden stairs */}
          <PeacekeeperGuard
            x={baseX - 46}
            y={baseY - 12 + guardAStride.bodyBounceY}
            scale={0.92}
            side="right"
            hideRifle
            idPrefix={`${idPrefix}-pk1`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              ...guardAStride,
              eyeState: "angry",
              mouthShape: "closed",
              rightArmAngleDelta: -30,
              leftArmAngleDelta: 10,
            }}
          />

          <g transform={`translate(${baseX.toFixed(1)}, ${(baseY + hayStride.bodyBounceY).toFixed(1)})`}>
            <ellipse cx="0" cy="2" rx="18" ry="4.5" fill="#0B0907" opacity="0.56" />
            <CharacterRig
              characterId="peeta"
              definitionOverride={YOUNG_HAYMITCH_HOME_RIG_DEF}
              pose="center"
              side={frame.lookBackT > 0.35 ? "left" : "right"}
              x={0}
              y={0}
              scale={0.90}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-haymitch`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                ...hayStride,
                eyeState: "glare",
                mouthShape: "scream",
                headTiltDeg: -frame.lookBackT * 12,
                leftArmAngleDelta: -22,
                rightArmAngleDelta: 22,
              }}
            />
            {showStepsAndCuffs && (
              <SteelHandcuffsProp x={0} y={-40} swingDeg={frame.cuffSwingDeg} scale={1.1} />
            )}
          </g>

          <PeacekeeperGuard
            x={baseX + 46}
            y={baseY + 8 + guardBStride.bodyBounceY}
            scale={0.92}
            side="left"
            hideRifle
            idPrefix={`${idPrefix}-pk2`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              ...guardBStride,
              eyeState: "angry",
              mouthShape: "closed",
              leftArmAngleDelta: 30,
              rightArmAngleDelta: -10,
            }}
          />
        </g>
      )}
    </g>
  );
};
