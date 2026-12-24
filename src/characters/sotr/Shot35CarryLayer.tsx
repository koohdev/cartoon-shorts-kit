import React from "react";
import { type Shot35FrameState } from "../../logic/sotrShot35State";
import { groundedWalkCycle } from "../../logic/sotrWalkCycle";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { CAPITOL_ELITE_DEFS } from "./sotrCapitolCast";
import { HAYMITCH_MINER_SUIT_DEF, LOUELLA_MINER_SUIT_DEF } from "./sotrShot27To32Cast";
import { PeacekeeperGuard } from "./Shot8PeacekeepersStage";
import { CapitolAvenueBackdrop } from "./props/Shot33To36ParadeMansionProps";
import { SteamPlumeCloudProp } from "./props/Shot30To32TrainParadeProps";

interface Shot35CarryLayerProps {
  idPrefix: string;
  frame: Shot35FrameState;
  showHaymitchAndLouella: boolean;
  showPeacekeepers: boolean;
  showCrowdBackdrop: boolean;
  showSmokeFx: boolean;
}

export const Shot35CarryLayer: React.FC<Shot35CarryLayerProps> = ({
  idPrefix,
  frame,
  showHaymitchAndLouella,
  showPeacekeepers,
  showCrowdBackdrop,
  showSmokeFx,
}) => {
  const walk = groundedWalkCycle.sample(frame.stridePhase, 0.9, 8.2, 3.8, 6, 1.3);
  return (
    <g>
      <CapitolAvenueBackdrop idPrefix={idPrefix} flareGlow={0.14} />

      {showCrowdBackdrop && (
        <g>
          {[42, 106, 580, 642].map((cx, i) => {
            const def = CAPITOL_ELITE_DEFS[i % CAPITOL_ELITE_DEFS.length];
            return (
              <g key={cx} transform={`translate(${cx}, 268)`}>
                <ellipse cx="0" cy="2" rx="13" ry="3.2" fill="#0B090C" opacity="0.46" />
                <CharacterRig characterId={def.id} definitionOverride={def} pose="center" side={cx < 343 ? "right" : "left"} x={0} y={0} scale={0.64} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-crowd-${i}`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: (["terrified", "side-eye", "downcast", "grieving"][i] as const), mouthShape: (["gasp", "flat", "frown", "wavy"][i] as const), leftArmAngleDelta: 6, rightArmAngleDelta: -6 }} />
              </g>
            );
          })}
        </g>
      )}

      {showPeacekeepers && (
        <g>
          <PeacekeeperGuard x={164 - frame.guardPartX} y={306} scale={0.82} side="right" rifleShiftDeg={28} idPrefix={`${idPrefix}-pk1`} />
          <PeacekeeperGuard x={238 - frame.guardPartX * 0.7} y={310} scale={0.84} side="right" rifleShiftDeg={32} idPrefix={`${idPrefix}-pk2`} />
          <PeacekeeperGuard x={450 + frame.guardPartX * 0.7} y={310} scale={0.84} side="left" rifleShiftDeg={-32} idPrefix={`${idPrefix}-pk3`} />
          <PeacekeeperGuard x={524 + frame.guardPartX} y={306} scale={0.82} side="left" rifleShiftDeg={-28} idPrefix={`${idPrefix}-pk4`} />
        </g>
      )}

      {showHaymitchAndLouella && (
        <g transform={`translate(${frame.marchX.toFixed(1)}, ${(332 + walk.bodyBounceY).toFixed(1)})`}>
          <ellipse cx="0" cy="3" rx="22" ry="5" fill="#0B090C" opacity="0.56" />
          <CharacterRig characterId={HAYMITCH_MINER_SUIT_DEF.id} definitionOverride={HAYMITCH_MINER_SUIT_DEF} pose="center" side="right" x={0} y={0} scale={0.96} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-haymitch`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, ...walk, eyeState: "grieving", mouthShape: "grit", leftArmAngleDelta: -26, rightArmAngleDelta: -32 }} />
          <g transform="translate(4, -36) rotate(86)">
            <CharacterRig characterId={LOUELLA_MINER_SUIT_DEF.id} definitionOverride={LOUELLA_MINER_SUIT_DEF} pose="center" side="right" x={0} y={0} scale={0.62} animate={false} hearthGlow={false} hideShadow idPrefix={`${idPrefix}-louella`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "closed", mouthShape: "flat", leftArmAngleDelta: 6, rightArmAngleDelta: -6 }} />
          </g>
        </g>
      )}

      {showSmokeFx && (
        <g opacity="0.22" pointerEvents="none">
          <SteamPlumeCloudProp x={120 + frame.smokeDriftX} y={346} scale={1.7} opacity={0.65} idPrefix={`${idPrefix}-sm1`} />
          <SteamPlumeCloudProp x={570 - frame.smokeDriftX * 0.6} y={342} scale={1.6} opacity={0.6} idPrefix={`${idPrefix}-sm2`} />
        </g>
      )}
    </g>
  );
};
