import React from "react";
import { type Shot39FrameState } from "../../logic/sotrShot39State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { AMPERT_RIG_DEF, BEETEE_RIG_DEF } from "./sotrShot33To40Cast";
import { ArenaPipeDiagramProp, CopperWireBenchProp, SecurityWallCamProp, TrainingGymBackdrop } from "./props/Shot37To40QuartersGymProps";

interface Shot39PlanLayerProps {
  idPrefix: string;
  frame: Shot39FrameState;
  showAmpertAndBeetee: boolean;
  showDiagramProp: boolean;
  showSecurityCam: boolean;
  showGymBackdrop: boolean;
}

export const Shot39PlanLayer: React.FC<Shot39PlanLayerProps> = ({
  idPrefix,
  frame,
  showAmpertAndBeetee,
  showDiagramProp,
  showSecurityCam,
  showGymBackdrop,
}) => (
  <g>
    {showGymBackdrop && <TrainingGymBackdrop idPrefix={idPrefix} />}
    {showSecurityCam && <SecurityWallCamProp x={596} y={64} sweepDeg={frame.camSweepDeg} />}

    {showAmpertAndBeetee && (
      <g>
        <g transform="translate(232, 336)">
          <ellipse cx="0" cy="2" rx="18" ry="4.4" fill="#1A1816" opacity="0.48" />
          <CharacterRig characterId="beetee" definitionOverride={AMPERT_RIG_DEF} pose="center" side="right" x={0} y={0} scale={0.88} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-ampert`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "glare", mouthShape: "grit", rightArmAngleDelta: -36, leftArmAngleDelta: 12 }} />
        </g>
        <g transform={`translate(${(438 - frame.beeteeShiftX).toFixed(1)}, 334)`}>
          <ellipse cx="0" cy="2" rx="22" ry="5" fill="#1A1816" opacity="0.48" />
          <CharacterRig characterId="beetee" definitionOverride={BEETEE_RIG_DEF} pose="center" side="left" x={0} y={0} scale={1.0} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-beetee`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "side-eye", mouthShape: "flat", leftArmAngleDelta: 22, rightArmAngleDelta: -18 }} />
        </g>
      </g>
    )}

    <CopperWireBenchProp x={343} y={322} sparkOn={false} />
    {showDiagramProp && <ArenaPipeDiagramProp x={336} y={196} pulse={frame.pulse} />}
  </g>
);
