import React from "react";
import { type Shot30FrameState } from "../../logic/sotrShot30State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { YOUNG_HAYMITCH_HOME_RIG_DEF } from "./sotrShot10Cast";
import { LOUELLA_MCCOY_RIG_DEF, MAYSILEE_DONNER_RIG_DEF } from "./sotrShot19Cast";
import { WYATT_CALLOW_RIG_DEF } from "./sotrShot20Cast";
import { BroadleafArenaTree } from "./props/Shot0ArenaTrees";
import { PeacekeeperGuard } from "./Shot8PeacekeepersStage";
import { VintageBroadcastCamera } from "./props/Shot18StageProps";
import {
  District12StationFacade,
  SilverCapitolTrainProp,
  SteamPlumeCloudProp,
} from "./props/Shot30To32TrainParadeProps";

interface Shot30StingLayerProps {
  idPrefix: string;
  frame: Shot30FrameState;
  showHaymitchCloseup: boolean;
  showTrainAndStation: boolean;
  showGuardsAndTributes: boolean;
  showSteamWipe: boolean;
}

export const Shot30StingLayer: React.FC<Shot30StingLayerProps> = ({
  idPrefix,
  frame,
  showHaymitchCloseup,
  showTrainAndStation,
  showGuardsAndTributes,
  showSteamWipe,
}) => (
  <g>
    {/* Train & District 12 station platform revealed beneath the steam wipe */}
    {showTrainAndStation && (
      <g opacity={Math.max(0.02, frame.trainRevealT).toFixed(2)}>
        <District12StationFacade idPrefix={idPrefix} />
        <BroadleafArenaTree x={326} y={206} r={54} seed={11} />
        <BroadleafArenaTree x={582} y={198} r={62} seed={17} />
        <SilverCapitolTrainProp
          x={292 + frame.trainSlideX}
          y={202}
          doorOpenT={0.78}
          scale={0.96}
          idPrefix={idPrefix}
        />
      </g>
    )}

    {showGuardsAndTributes && frame.trainRevealT > 0.15 && (
      <g opacity={frame.trainRevealT.toFixed(2)}>
        {/* Exactly 2 Peacekeepers escorting 4 tributes toward open silver train doors */}
        <PeacekeeperGuard x={338} y={322} scale={0.74} side="right" idPrefix={`${idPrefix}-pk1`} />
        <PeacekeeperGuard x={516} y={322} scale={0.74} side="left" idPrefix={`${idPrefix}-pk2`} />
        <g transform="translate(384, 326)">
          <CharacterRig characterId="peeta" definitionOverride={YOUNG_HAYMITCH_HOME_RIG_DEF} pose="center" side="right" x={0} y={0} scale={0.72} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-t1`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "glare", mouthShape: "grit" }} />
        </g>
        <g transform="translate(418, 328)">
          <CharacterRig characterId="katniss" definitionOverride={LOUELLA_MCCOY_RIG_DEF} pose="center" side="right" x={0} y={0} scale={0.62} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-t2`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "terrified", mouthShape: "wavy" }} />
        </g>
        <g transform="translate(450, 326)">
          <CharacterRig characterId="katniss" definitionOverride={MAYSILEE_DONNER_RIG_DEF} pose="center" side="left" x={0} y={0} scale={0.72} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-t3`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "angry", mouthShape: "frown" }} />
        </g>
        <g transform="translate(482, 326)">
          <CharacterRig characterId="peeta" definitionOverride={WYATT_CALLOW_RIG_DEF} pose="center" side="left" x={0} y={0} scale={0.72} animate={false} hearthGlow={false} idPrefix={`${idPrefix}-t4`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "downcast", mouthShape: "flat" }} />
        </g>
      </g>
    )}

    {/* Act 1 close-up: bruised Haymitch glaring fiercely straight into whirring Capitol lens */}
    {showHaymitchCloseup && frame.trainRevealT < 0.96 && (
      <g opacity={(1 - frame.trainRevealT).toFixed(2)}>
        <rect x="-80" y="-40" width="846" height="466" fill="#232830" opacity="0.65" />
        <g transform={`translate(343, 356) scale(${(frame.closeupScale * 1.9).toFixed(3)})`}>
          <CharacterRig
            characterId="peeta"
            definitionOverride={YOUNG_HAYMITCH_HOME_RIG_DEF}
            pose="center"
            side="right"
            x={0}
            y={0}
            scale={1.0}
            animate={false}
            hearthGlow={false}
            idPrefix={`${idPrefix}-cu`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              eyeState: "glare",
              mouthShape: "grit",
              leftArmAngleDelta: 6,
              rightArmAngleDelta: -6,
            }}
          />
          {/* Subtle lip bruise on Haymitch close-up */}
          <ellipse cx="6" cy="-78" rx="3.4" ry="1.8" fill="#7A1D2B" opacity="0.72" />
        </g>
        <g transform="translate(106, 224) scale(1.65)">
          <VintageBroadcastCamera x={0} y={0} reelPhase={frame.reelPhase} />
        </g>
      </g>
    )}

    {/* White locomotive steam wipe carrying seamlessly from Act 1 to Act 2 */}
    {showSteamWipe && (
      <g>
        <SteamPlumeCloudProp x={180} y={294 + frame.steamRiseY} scale={2.4} opacity={frame.steamWipeOpacity} idPrefix={`${idPrefix}-sw1`} />
        <SteamPlumeCloudProp x={360} y={266 + frame.steamRiseY * 0.7} scale={2.8} opacity={frame.steamWipeOpacity} idPrefix={`${idPrefix}-sw2`} />
        <SteamPlumeCloudProp x={540} y={288 + frame.steamRiseY * 0.9} scale={2.5} opacity={frame.steamWipeOpacity} idPrefix={`${idPrefix}-sw3`} />
      </g>
    )}
  </g>
);
