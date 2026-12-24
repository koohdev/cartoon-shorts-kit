import React from "react";
import { type Shot38FrameState } from "../../logic/sotrShot38State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { YOUNG_HAYMITCH_HOME_RIG_DEF } from "./sotrShot10Cast";
import { AMPERT_RIG_DEF, BEETEE_RIG_DEF, CAREER_GYM_DEFS } from "./sotrShot33To40Cast";
import { CopperWireBenchProp, TrainingGymBackdrop } from "./props/Shot37To40QuartersGymProps";

interface Shot38GymLayerProps {
  idPrefix: string;
  frame: Shot38FrameState;
  showMainTrio: boolean;
  showSparringTributes: boolean;
  showWireBench: boolean;
  showGymBackdrop: boolean;
}

export const Shot38GymLayer: React.FC<Shot38GymLayerProps> = ({
  idPrefix,
  frame,
  showMainTrio,
  showSparringTributes,
  showWireBench,
  showGymBackdrop,
}) => (
  <g transform={`translate(${frame.panX.toFixed(1)}, 0)`}>
    {showGymBackdrop && <TrainingGymBackdrop idPrefix={idPrefix} />}

    {showSparringTributes && (
      <g>
        {CAREER_GYM_DEFS.map((def, i) => {
          const sx = [92, 162, 542][i];
          const swing = Math.sin(frame.sparPhase + i * 2) * 20;
          return (
            <g key={def.landmarkId} transform={`translate(${sx}, 272)`}>
              <ellipse cx="0" cy="2" rx="14" ry="3.5" fill="#1C1A18" opacity="0.4" />
              <CharacterRig characterId={def.id} definitionOverride={def} pose="center" side={i === 0 ? "right" : "left"} x={0} y={0} scale={0.68} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-spar-${i}`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: (["glare", "smirk-eye", "squint"][i] as const), mouthShape: (["grit", "smirk", "flat"][i] as const), rightArmAngleDelta: -24 + swing, leftArmAngleDelta: 12 - swing * 0.5 }} />
            </g>
          );
        })}
      </g>
    )}

    {showMainTrio && (
      <g>
        <g transform="translate(242, 328)">
          <ellipse cx="0" cy="2" rx="18" ry="4.4" fill="#1A1816" opacity="0.46" />
          <CharacterRig characterId="peeta" definitionOverride={YOUNG_HAYMITCH_HOME_RIG_DEF} pose="center" side="right" x={0} y={0} scale={0.90} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-hm`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "side-eye", mouthShape: "flat", rightArmAngleDelta: -16 }} />
        </g>
        <g transform="translate(332, 330)">
          <ellipse cx="0" cy="2" rx="15" ry="3.8" fill="#1A1816" opacity="0.46" />
          <CharacterRig characterId="beetee" definitionOverride={AMPERT_RIG_DEF} pose="center" side="left" x={0} y={0} scale={0.72} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-ampert`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "neutral", mouthShape: "small", leftArmAngleDelta: 18, rightArmAngleDelta: -14 }} />
        </g>
        <g transform="translate(422, 328)">
          <ellipse cx="0" cy="2" rx="18" ry="4.4" fill="#1A1816" opacity="0.46" />
          <CharacterRig characterId="beetee" definitionOverride={BEETEE_RIG_DEF} pose="center" side="left" x={0} y={0} scale={0.88} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-beetee`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "squint", mouthShape: "flat", leftArmAngleDelta: 14, rightArmAngleDelta: -10 }} />
        </g>
      </g>
    )}

    {showWireBench && <CopperWireBenchProp x={358} y={322} sparkOn={frame.sparkOn} />}
  </g>
);
