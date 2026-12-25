import React from "react";
import { type Shot42FrameState } from "../../logic/sotrShot41To45State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { CapitolLoungeNightBackdrop, HoloScoreboardOneProp } from "./props/Shot41To42GymLoungeProps";
import { YOUNG_HAYMITCH_HOME_RIG_DEF } from "./sotrShot10Cast";
import { MAYSILEE_DONNER_RIG_DEF } from "./sotrShot19Cast";
import { WYATT_CALLOW_RIG_DEF } from "./sotrShot20Cast";

interface Shot42LayerProps {
  idPrefix: string;
  frame: Shot42FrameState;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
}

export const Shot42ScoreLayer: React.FC<Shot42LayerProps> = ({
  idPrefix, frame, layerHero, layerSupport, layerFx, layerBackdrop,
}) => (
  <g>
    {layerBackdrop && <CapitolLoungeNightBackdrop idPrefix={idPrefix} />}

    {layerFx && (
      <HoloScoreboardOneProp
        idPrefix={idPrefix}
        x={186 - frame.panT * 12}
        y={162}
        pulse={frame.holoPulse}
        scanOffset={frame.scanOffset}
      />
    )}

    {layerSupport && (
      <g>
        {/* Worried Maysilee crossing arms */}
        <g transform="translate(392, 316)">
          <ellipse cx="0" cy="2" rx="18" ry="4.4" fill="#07050A" opacity="0.52" />
          <CharacterRig
            characterId="katniss"
            definitionOverride={MAYSILEE_DONNER_RIG_DEF}
            pose="center"
            side="left"
            x={0}
            y={0}
            scale={0.86}
            animate={false}
            hearthGlow={false}
            idPrefix={`${idPrefix}-maysilee`}
            frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "squint", mouthShape: "frown", leftArmAngleDelta: 18, rightArmAngleDelta: -18 }}
          />
        </g>
        {/* Stoic Wyatt shaking his head */}
        <g transform="translate(556, 316)">
          <ellipse cx="0" cy="2" rx="20" ry="4.6" fill="#07050A" opacity="0.52" />
          <CharacterRig
            characterId="peeta"
            definitionOverride={WYATT_CALLOW_RIG_DEF}
            pose="center"
            side="left"
            x={0}
            y={0}
            scale={0.9}
            animate={false}
            hearthGlow={false}
            idPrefix={`${idPrefix}-wyatt`}
            frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "downcast", mouthShape: "flat", headTiltDeg: -4 }}
          />
        </g>
      </g>
    )}

    {layerHero && (
      <g transform="translate(470, 318)">
        <ellipse cx="0" cy="2" rx="22" ry="5" fill="#07050A" opacity="0.52" />
        <CharacterRig
          characterId="peeta"
          definitionOverride={YOUNG_HAYMITCH_HOME_RIG_DEF}
          pose="center"
          side="left"
          x={0}
          y={0}
          scale={0.96}
          animate={false}
          hearthGlow={false}
          idPrefix={`${idPrefix}-haymitch`}
          frameOverride={{
            ...NEUTRAL_CUTOUT_FRAME,
            headTiltDeg: frame.smirkHeadDeg,
            eyeState: "smirk-eye",
            mouthShape: "smirk",
            leftArmAngleDelta: -24,
            rightArmAngleDelta: 10,
          }}
        />
        {/* Tossed golden dinner bread roll spinning playfully in hand arc */}
        <g transform={`translate(-28, ${(-38 + frame.rollY).toFixed(1)}) rotate(${frame.rollRotDeg.toFixed(0)})`}>
          <ellipse cx="0" cy="0" rx="8" ry="5.5" fill="#D99B42" stroke="#5C3B10" strokeWidth="1.2" />
          <ellipse cx="-2" cy="-1.5" rx="3.5" ry="1.8" fill="#F5CB7A" opacity="0.8" />
        </g>
      </g>
    )}
  </g>
);
