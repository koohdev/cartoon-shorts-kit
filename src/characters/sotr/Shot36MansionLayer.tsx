import React from "react";
import { type Shot36FrameState } from "../../logic/sotrShot36State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { PRESIDENT_SNOW_RIG_DEF } from "./sotrCapitolCast";
import { HAYMITCH_MINER_SUIT_DEF, LOUELLA_MINER_SUIT_DEF } from "./sotrShot27To32Cast";
import { PeacekeeperGuard } from "./Shot8PeacekeepersStage";
import { SnowBalconyRailing, SnowMansionBackdrop, WhiteRosePetalsFx, WroughtIronMansionGateProp } from "./props/Shot33To36ParadeMansionProps";

interface Shot36MansionLayerProps {
  idPrefix: string;
  frame: Shot36FrameState;
  showHaymitchAndLouella: boolean;
  showSnowAndGuards: boolean;
  showGateAndPetals: boolean;
  showMansionBackdrop: boolean;
}

export const Shot36MansionLayer: React.FC<Shot36MansionLayerProps> = ({
  idPrefix,
  frame,
  showHaymitchAndLouella,
  showSnowAndGuards,
  showGateAndPetals,
  showMansionBackdrop,
}) => (
  <g>
    {showMansionBackdrop && <SnowMansionBackdrop idPrefix={idPrefix} />}

    {showSnowAndGuards && (
      <g>
        <g transform="translate(343, 126)">
          <CharacterRig characterId={PRESIDENT_SNOW_RIG_DEF.id} definitionOverride={PRESIDENT_SNOW_RIG_DEF} pose="center" side="right" x={0} y={0} scale={0.72} animate={false} hearthGlow={false} hideShadow idPrefix={`${idPrefix}-snow`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "smirk-eye", mouthShape: "smirk", leftArmAngleDelta: 10, rightArmAngleDelta: -10 }} />
          <circle cx="8" cy="-42" r="3.4" fill="#FAF7F0" stroke="#A69F94" strokeWidth="0.6" />
        </g>
        <SnowBalconyRailing />
        <PeacekeeperGuard x={156} y={294} scale={0.78} side="right" idPrefix={`${idPrefix}-pk1`} />
        <PeacekeeperGuard x={218} y={302} scale={0.80} side="right" idPrefix={`${idPrefix}-pk2`} />
        <PeacekeeperGuard x={468} y={302} scale={0.80} side="left" idPrefix={`${idPrefix}-pk3`} />
        <PeacekeeperGuard x={530} y={294} scale={0.78} side="left" idPrefix={`${idPrefix}-pk4`} />
      </g>
    )}

    {showGateAndPetals && (
      <g>
        <WroughtIronMansionGateProp x={0} y={258} width={144} />
        <WroughtIronMansionGateProp x={542} y={258} width={144} />
      </g>
    )}

    {showHaymitchAndLouella && (
      <g>
        <g transform="translate(366, 314)">
          <ellipse cx="0" cy="8" rx="42" ry="7" fill="#4A453E" opacity="0.4" />
          <g transform="rotate(88)">
            <CharacterRig characterId={LOUELLA_MINER_SUIT_DEF.id} definitionOverride={LOUELLA_MINER_SUIT_DEF} pose="center" side="left" x={0} y={0} scale={0.72} animate={false} hearthGlow={false} hideShadow idPrefix={`${idPrefix}-louella`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "closed", mouthShape: "flat" }} />
          </g>
        </g>
        <g transform={`translate(296, ${(330 - frame.riseT * 10).toFixed(1)})`}>
          <ellipse cx="0" cy="3" rx="20" ry="4.6" fill="#3B3530" opacity="0.45" />
          <CharacterRig characterId={HAYMITCH_MINER_SUIT_DEF.id} definitionOverride={HAYMITCH_MINER_SUIT_DEF} pose="center" side="right" x={0} y={0} scale={0.86 + frame.riseT * 0.1} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-haymitch`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "glare", mouthShape: "grit", headTiltDeg: -6 - frame.riseT * 6, leftArmAngleDelta: 10, rightArmAngleDelta: -10 }} />
        </g>
      </g>
    )}

    {showGateAndPetals && <WhiteRosePetalsFx driftY={frame.petalDriftY} count={12} />}
  </g>
);
