import React from "react";
import { type Shot40FrameState } from "../../logic/sotrShot40State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { YOUNG_HAYMITCH_HOME_RIG_DEF } from "./sotrShot10Cast";
import { AMPERT_RIG_DEF, CAREER_GYM_DEFS } from "./sotrShot33To40Cast";
import { TrainingGymBackdrop } from "./props/Shot37To40QuartersGymProps";

interface Shot40PactLayerProps {
  idPrefix: string;
  frame: Shot40FrameState;
  showHaymitchAndAmpert: boolean;
  showCareersBackdrop: boolean;
  showChalkFx: boolean;
  showGymBackdrop: boolean;
}

export const Shot40PactLayer: React.FC<Shot40PactLayerProps> = ({
  idPrefix,
  frame,
  showHaymitchAndAmpert,
  showCareersBackdrop,
  showChalkFx,
  showGymBackdrop,
}) => (
  <g>
    {showGymBackdrop && <TrainingGymBackdrop idPrefix={idPrefix} />}

    {showCareersBackdrop && (
      <g>
        {CAREER_GYM_DEFS.map((def, i) => (
          <g key={def.landmarkId} transform={`translate(${[506, 560, 616][i]}, 274)`}>
            <ellipse cx="0" cy="2" rx="13" ry="3.2" fill="#1A1816" opacity="0.4" />
            <CharacterRig characterId={def.id} definitionOverride={def} pose="center" side={i === 0 ? "right" : "left"} x={0} y={0} scale={0.64} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-career-${i}`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: (["side-eye", "glare", "squint"][i] as const), mouthShape: (["smirk", "frown", "flat"][i] as const), leftArmAngleDelta: 10, rightArmAngleDelta: -10 }} />
          </g>
        ))}
      </g>
    )}

    {showHaymitchAndAmpert && (
      <g>
        <g transform={`translate(${(292 + frame.claspT * 10).toFixed(1)}, 334)`}>
          <ellipse cx="0" cy="2" rx="22" ry="5" fill="#1A1816" opacity="0.5" />
          <CharacterRig characterId="peeta" definitionOverride={YOUNG_HAYMITCH_HOME_RIG_DEF} pose="center" side="right" x={0} y={0} scale={1.0} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-haymitch`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "glare", mouthShape: "grit", headTiltDeg: frame.nodDeg, rightArmAngleDelta: -36 - frame.claspT * 14, leftArmAngleDelta: 8 }} />
        </g>
        <g transform={`translate(${(374 - frame.claspT * 10).toFixed(1)}, 336)`}>
          <ellipse cx="0" cy="2" rx="18" ry="4.4" fill="#1A1816" opacity="0.5" />
          <CharacterRig characterId="beetee" definitionOverride={AMPERT_RIG_DEF} pose="center" side="left" x={0} y={0} scale={0.82} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-ampert`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "neutral", mouthShape: "small", leftArmAngleDelta: 38 + frame.claspT * 14, rightArmAngleDelta: -8 }} />
        </g>
      </g>
    )}

    {showChalkFx && (
      <g pointerEvents="none">
        <defs>
          <radialGradient id={`${idPrefix}-chalk`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.48" />
            <stop offset="60%" stopColor="#F0ECE4" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#E6E0D6" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="333" cy={304 - frame.chalkDriftY * 0.25} rx={14 + frame.claspT * 8} ry={8 + frame.claspT * 4} fill={`url(#${idPrefix}-chalk)`} />
      </g>
    )}
  </g>
);
