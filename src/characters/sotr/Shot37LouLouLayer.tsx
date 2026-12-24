import React from "react";
import { type Shot37FrameState } from "../../logic/sotrShot37State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { YOUNG_HAYMITCH_HOME_RIG_DEF } from "./sotrShot10Cast";
import { DRUSILLA_SICKLE_RIG_DEF } from "./sotrShot18Cast";
import { MAYSILEE_DONNER_RIG_DEF } from "./sotrShot19Cast";
import { WYATT_CALLOW_RIG_DEF } from "./sotrShot20Cast";
import { LOU_LOU_RIG_DEF } from "./sotrShot33To40Cast";
import { PeacekeeperGuard } from "./Shot8PeacekeepersStage";
import { DrusillaFascinatorHat } from "./props/Shot18StageProps";
import { TributeQuartersBackdrop } from "./props/Shot37To40QuartersGymProps";

interface Shot37LouLouLayerProps {
  idPrefix: string;
  frame: Shot37FrameState;
  showLouLouAndDrusilla: boolean;
  showD12Tributes: boolean;
  showHallwayGuards: boolean;
  showQuartersBackdrop: boolean;
}

export const Shot37LouLouLayer: React.FC<Shot37LouLouLayerProps> = ({
  idPrefix,
  frame,
  showLouLouAndDrusilla,
  showD12Tributes,
  showHallwayGuards,
  showQuartersBackdrop,
}) => (
  <g>
    {showQuartersBackdrop && <TributeQuartersBackdrop idPrefix={idPrefix} doorOpenT={frame.doorOpenT} />}

    {showHallwayGuards && (
      <g>
        <PeacekeeperGuard x={238} y={292} scale={0.78} side="right" idPrefix={`${idPrefix}-pk1`} />
        <PeacekeeperGuard x={450} y={292} scale={0.78} side="left" idPrefix={`${idPrefix}-pk2`} />
      </g>
    )}

    {showLouLouAndDrusilla && (
      <g>
        <g transform="translate(382, 304)">
          <ellipse cx="0" cy="2" rx="18" ry="4.5" fill="#0A080C" opacity="0.55" />
          <CharacterRig characterId="magneto" definitionOverride={DRUSILLA_SICKLE_RIG_DEF} pose="center" side="left" x={0} y={0} scale={0.86} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-drusilla`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "smirk-eye", mouthShape: "smirk", leftArmAngleDelta: 16, rightArmAngleDelta: -14 }} />
          <g transform="scale(0.86)">
            <DrusillaFascinatorHat tiltDeg={-2} />
          </g>
        </g>

        <g transform={`translate(${(322 + frame.trembleX).toFixed(1)}, 310)`}>
          <ellipse cx="0" cy="2" rx="15" ry="3.8" fill="#0A080C" opacity="0.55" />
          <CharacterRig characterId="katniss" definitionOverride={LOU_LOU_RIG_DEF} pose="center" side="left" x={0} y={0} scale={0.74} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-loulou`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "terrified", mouthShape: "wavy", leftArmAngleDelta: -18, rightArmAngleDelta: 18 }} />
        </g>
      </g>
    )}

    {showD12Tributes && (
      <g>
        <g transform="translate(108, 326)">
          <ellipse cx="0" cy="2" rx="17" ry="4.2" fill="#0A080C" opacity="0.56" />
          <CharacterRig characterId="peeta" definitionOverride={YOUNG_HAYMITCH_HOME_RIG_DEF} pose="center" side="right" x={0} y={0} scale={0.88} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-hm`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "grieving", mouthShape: "gasp", leftArmAngleDelta: 8, rightArmAngleDelta: -8 }} />
        </g>
        <g transform="translate(166, 330)">
          <ellipse cx="0" cy="2" rx="16" ry="4" fill="#0A080C" opacity="0.56" />
          <CharacterRig characterId="katniss" definitionOverride={MAYSILEE_DONNER_RIG_DEF} pose="center" side="right" x={0} y={0} scale={0.84} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-mm`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "glare", mouthShape: "frown", leftArmAngleDelta: 10, rightArmAngleDelta: -10 }} />
        </g>
        <g transform="translate(566, 326)">
          <ellipse cx="0" cy="2" rx="18" ry="4.4" fill="#0A080C" opacity="0.56" />
          <CharacterRig characterId="peeta" definitionOverride={WYATT_CALLOW_RIG_DEF} pose="center" side="left" x={0} y={0} scale={0.86} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-wm`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "side-eye", mouthShape: "flat", leftArmAngleDelta: 6, rightArmAngleDelta: -6 }} />
        </g>
      </g>
    )}
  </g>
);
