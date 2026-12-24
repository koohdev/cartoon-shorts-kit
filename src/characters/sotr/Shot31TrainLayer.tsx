import React from "react";
import { type Shot31FrameState } from "../../logic/sotrShot31State";
import { groundedWalkCycle } from "../../logic/sotrWalkCycle";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { YOUNG_HAYMITCH_HOME_RIG_DEF } from "./sotrShot10Cast";
import { MA_ABERNATHY_RIG_DEF, SID_ABERNATHY_RIG_DEF } from "./sotrShot11Cast";
import { LENORE_DOVE_RIG_DEF } from "./sotrShot16Cast";
import { LOUELLA_MCCOY_RIG_DEF, MAYSILEE_DONNER_RIG_DEF } from "./sotrShot19Cast";
import { WYATT_CALLOW_RIG_DEF } from "./sotrShot20Cast";
import { D12_SQUARE_SPECTATOR_DEFS } from "./sotrShot27To32Cast";
import { BroadleafArenaTree } from "./props/Shot0ArenaTrees";
import { PeacekeeperGuard } from "./Shot8PeacekeepersStage";
import {
  District12StationFacade,
  IronStationGateFence,
  SilverCapitolTrainProp,
  SteamPlumeCloudProp,
} from "./props/Shot30To32TrainParadeProps";

interface Shot31TrainLayerProps {
  idPrefix: string;
  frame: Shot31FrameState;
  showTributesAndGuards: boolean;
  showStationCrowd: boolean;
  showTrainAndDepot: boolean;
  showSteamFx: boolean;
}

export const Shot31TrainLayer: React.FC<Shot31TrainLayerProps> = ({
  idPrefix,
  frame,
  showTributesAndGuards,
  showStationCrowd,
  showTrainAndDepot,
  showSteamFx,
}) => {
  const walkA = groundedWalkCycle.sample(frame.stridePhase, 0.9, 8.0, 4.0, 12, 1.4);
  const walkB = groundedWalkCycle.sample(frame.stridePhase + Math.PI * 0.65, 0.9, 7.6, 3.8, 12, 1.4);
  const stepX = frame.boardT * 58;
  const boardingOpacity = Math.max(0, 1 - Math.max(0, (frame.boardT - 0.86) / 0.14));

  return (
    <g>
      {showTrainAndDepot && (
        <g>
          <District12StationFacade idPrefix={idPrefix} />
          <BroadleafArenaTree x={312} y={204} r={54} seed={19} />
          <BroadleafArenaTree x={604} y={196} r={62} seed={23} />
          <SilverCapitolTrainProp
            x={268 + frame.trainDepartX}
            y={188}
            doorOpenT={frame.doorOpenT}
            scale={0.96}
            idPrefix={idPrefix}
          />
        </g>
      )}

      {showStationCrowd && (
        <g>
          {/* Weeping Seam crowd, Ma, Sid, and Lenore behind iron station gate fence */}
          {[32, 74, 174, 212].map((cx, i) => {
            const def = D12_SQUARE_SPECTATOR_DEFS[(i * 2 + 4) % D12_SQUARE_SPECTATOR_DEFS.length];
            const eOpts = ["grieving", "terrified", "downcast", "grieving"] as const;
            const mOpts = ["scream", "wavy", "frown", "gasp"] as const;
            return (
              <g key={cx} transform={`translate(${cx}, 322)`}>
                <ellipse cx="0" cy="2" rx="13" ry="3.4" fill="#0B0907" opacity="0.5" />
                <CharacterRig
                  characterId={def.id}
                  definitionOverride={def}
                  pose="center"
                  side="right"
                  x={0}
                  y={0}
                  scale={0.68}
                  animate={false}
                  hearthGlow={false}
                  idPrefix={`${idPrefix}-crowd-${i}`}
                  frameOverride={{
                    ...NEUTRAL_CUTOUT_FRAME,
                    eyeState: eOpts[i],
                    mouthShape: mOpts[i],
                    rightArmAngleDelta: -28 - (i % 2) * 14,
                    leftArmAngleDelta: 8,
                  }}
                />
              </g>
            );
          })}
          <g transform="translate(106, 326)">
            <CharacterRig characterId="katniss" definitionOverride={MA_ABERNATHY_RIG_DEF} pose="center" side="right" x={0} y={0} scale={0.74} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-ma`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "grieving", mouthShape: "scream", rightArmAngleDelta: -30 }} />
          </g>
          <g transform="translate(128, 330)">
            <CharacterRig characterId="peeta" definitionOverride={SID_ABERNATHY_RIG_DEF} pose="center" side="right" x={0} y={0} scale={0.54} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-sid`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "grieving", mouthShape: "wavy" }} />
          </g>
          <g transform="translate(152, 326)">
            <CharacterRig characterId="katniss" definitionOverride={LENORE_DOVE_RIG_DEF} pose="center" side="right" x={0} y={0} scale={0.74} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-lenore`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "grieving", mouthShape: "scream", rightArmAngleDelta: -42 }} />
          </g>
          <IronStationGateFence x={8} y={336} width={228} />
        </g>
      )}

      {showTributesAndGuards && (
        <g>
          {/* Exactly 2 Peacekeepers ushering 4 tributes aboard the gleaming silver Capitol train */}
          <PeacekeeperGuard
            x={268 + stepX * 0.45}
            y={316}
            scale={0.78}
            side="right"
            idPrefix={`${idPrefix}-pk1`}
            frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, ...walkA, eyeState: "angry", mouthShape: "closed" }}
          />
          <g opacity={boardingOpacity.toFixed(2)}>
            <g transform={`translate(${(342 + stepX * 0.92).toFixed(1)}, ${(312 + walkA.bodyBounceY).toFixed(1)})`}>
              <ellipse cx="0" cy="2" rx="15" ry="3.8" fill="#0B0907" opacity="0.5" />
              <CharacterRig characterId="peeta" definitionOverride={YOUNG_HAYMITCH_HOME_RIG_DEF} pose="center" side="right" x={0} y={0} scale={0.78} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-haymitch`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, ...walkA, eyeState: "glare", mouthShape: "grit", rightArmAngleDelta: -18 }} />
            </g>
            <g transform={`translate(${(374 + stepX * 0.98).toFixed(1)}, ${(314 + walkB.bodyBounceY).toFixed(1)})`}>
              <ellipse cx="0" cy="2" rx="13" ry="3.4" fill="#0B0907" opacity="0.5" />
              <CharacterRig characterId="katniss" definitionOverride={LOUELLA_MCCOY_RIG_DEF} pose="center" side="right" x={0} y={0} scale={0.66} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-louella`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, ...walkB, eyeState: "terrified", mouthShape: "wavy" }} />
            </g>
            <g transform={`translate(${(412 + stepX * 0.85).toFixed(1)}, ${(312 + walkA.bodyBounceY).toFixed(1)})`}>
              <ellipse cx="0" cy="2" rx="15" ry="3.8" fill="#0B0907" opacity="0.5" />
              <CharacterRig characterId="katniss" definitionOverride={MAYSILEE_DONNER_RIG_DEF} pose="center" side="right" x={0} y={0} scale={0.78} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-maysilee`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, ...walkA, eyeState: "angry", mouthShape: "frown" }} />
            </g>
            <g transform={`translate(${(448 + stepX * 0.78).toFixed(1)}, ${(312 + walkB.bodyBounceY).toFixed(1)})`}>
              <ellipse cx="0" cy="2" rx="16" ry="4" fill="#0B0907" opacity="0.5" />
              <CharacterRig characterId="peeta" definitionOverride={WYATT_CALLOW_RIG_DEF} pose="center" side="right" x={0} y={0} scale={0.78} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-wyatt`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, ...walkB, eyeState: "downcast", mouthShape: "flat" }} />
            </g>
          </g>
          <PeacekeeperGuard
            x={504 + frame.trainDepartX * 0.05}
            y={316}
            scale={0.78}
            side="left"
            idPrefix={`${idPrefix}-pk2`}
            frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, ...walkB, eyeState: "angry", mouthShape: "closed" }}
          />
        </g>
      )}

      {showSteamFx && (
        <g>
          <SteamPlumeCloudProp x={110 + frame.steamShiftX} y={336} scale={1.75} opacity={frame.steamOpacity * 0.72} idPrefix={`${idPrefix}-sa`} />
          <SteamPlumeCloudProp x={500 - frame.steamShiftX * 0.45} y={332} scale={1.65} opacity={frame.steamOpacity * 0.78} idPrefix={`${idPrefix}-sb`} />
        </g>
      )}
    </g>
  );
};
