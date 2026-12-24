import React from "react";
import { type Shot27FrameState } from "../../logic/sotrShot27State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { CAPITOL_CAMERAMAN_RIG_DEF } from "./sotrCapitolCast";
import { DRUSILLA_SICKLE_RIG_DEF } from "./sotrShot18Cast";
import { MAYSILEE_DONNER_RIG_DEF } from "./sotrShot19Cast";
import { WYATT_CALLOW_RIG_DEF } from "./sotrShot20Cast";
import { D12_SQUARE_SPECTATOR_DEFS } from "./sotrShot27To32Cast";
import {
  DrusillaFascinatorHat,
  ReapingLecternProp,
  VintageBroadcastCamera,
  VintageChromeMicProp,
} from "./props/Shot18StageProps";
import {
  GiantBanner50Prop,
  ScarletGlovePointerProp,
  WeatheredTimberStageDeck,
} from "./props/Shot27To29StageProps";

interface Shot27PointLayerProps {
  idPrefix: string;
  frame: Shot27FrameState;
  showDrusillaAndFinger: boolean;
  showTributesOnStage: boolean;
  showCamerasAndCrowd: boolean;
  showBannersFx: boolean;
}

export const Shot27PointLayer: React.FC<Shot27PointLayerProps> = ({
  idPrefix,
  frame,
  showDrusillaAndFinger,
  showTributesOnStage,
  showCamerasAndCrowd,
  showBannersFx,
}) => (
  <g>
    {showBannersFx && (
      <g>
        <GiantBanner50Prop x={96} y={48} swayDeg={frame.bannerSwayDeg} scale={0.95} idPrefix={`${idPrefix}-l`} />
        <GiantBanner50Prop x={590} y={48} swayDeg={-frame.bannerSwayDeg * 0.9} scale={0.95} idPrefix={`${idPrefix}-r`} />
      </g>
    )}

    <WeatheredTimberStageDeck idPrefix={idPrefix} deckTopY={228} deckBotY={336} />

    {showCamerasAndCrowd && (
      <g>
        {[0, 3, 5, 8].map((defIdx, i) => {
          const def = D12_SQUARE_SPECTATOR_DEFS[defIdx];
          const sx = [68, 178, 514, 618][i];
          const gasp = frame.pointT > 0.35;
          return (
            <g key={def.landmarkId} transform={`translate(${sx}, 346)`}>
              <ellipse cx="0" cy="2" rx="14" ry="3.5" fill="#0B0907" opacity="0.5" />
              <CharacterRig
                characterId={def.id}
                definitionOverride={def}
                pose="center"
                side={sx < 343 ? "right" : "left"}
                x={0}
                y={0}
                scale={0.62}
                animate={false}
                hearthGlow={false}
                idPrefix={`${idPrefix}-spec-${i}`}
                frameOverride={{
                  ...NEUTRAL_CUTOUT_FRAME,
                  eyeState: gasp
                    ? (["terrified", "wide", "grieving", "side-eye"][i % 4] as const)
                    : (["downcast", "side-eye", "neutral", "squint"][i % 4] as const),
                  mouthShape: gasp
                    ? (["gasp", "wavy", "frown", "ooh"][i % 4] as const)
                    : (["frown", "flat", "closed", "wavy"][i % 4] as const),
                  leftArmAngleDelta: gasp ? -12 : 4,
                  rightArmAngleDelta: gasp ? 12 : -4,
                }}
              />
            </g>
          );
        })}

        <g transform={`translate(132, 316)`}>
          <ellipse cx="0" cy="2" rx="16" ry="4" fill="#0C0A08" opacity="0.48" />
          <CharacterRig
            characterId="beetee"
            definitionOverride={CAPITOL_CAMERAMAN_RIG_DEF}
            pose="center"
            side="right"
            x={0}
            y={0}
            scale={0.78}
            animate={false}
            hearthGlow={false}
            idPrefix={`${idPrefix}-camop`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              eyeState: "squint",
              mouthShape: "flat",
              rightArmAngleDelta: -18 - frame.pointT * 10,
              leftArmAngleDelta: -10,
            }}
          />
          <g transform={`translate(34, -36) rotate(${(frame.cameraPanDeg * 0.45).toFixed(1)})`}>
            <VintageBroadcastCamera x={0} y={0} reelPhase={frame.reelPhase} />
          </g>
        </g>

        <g transform="translate(556, 314) scale(-1, 1)">
          <g transform={`rotate(${(frame.cameraPanDeg * -0.4).toFixed(1)})`}>
            <VintageBroadcastCamera x={0} y={-34} reelPhase={frame.reelPhase + 1.2} />
          </g>
          <g transform="scale(-1, 1)">
            <CharacterRig
              characterId="beetee"
              definitionOverride={CAPITOL_CAMERAMAN_RIG_DEF}
              pose="center"
              side="left"
              x={-16}
              y={0}
              scale={0.78}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-camop2`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                eyeState: "side-eye",
                mouthShape: "flat",
                leftArmAngleDelta: 18 + frame.pointT * 10,
                rightArmAngleDelta: 8,
              }}
            />
          </g>
        </g>
      </g>
    )}

    {showTributesOnStage && (
      <g>
        <g transform="translate(238, 290)">
          <ellipse cx="0" cy="2" rx="16" ry="4" fill="#0B0908" opacity="0.52" />
          <CharacterRig
            characterId="katniss"
            definitionOverride={MAYSILEE_DONNER_RIG_DEF}
            pose="center"
            side="right"
            x={0}
            y={0}
            scale={0.80}
            animate={false}
            hearthGlow={false}
            idPrefix={`${idPrefix}-maysilee`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              eyeState: frame.pointT > 0.35 ? "terrified" : "glare",
              mouthShape: frame.pointT > 0.45 ? "gasp" : "grit",
              leftArmAngleDelta: 8,
              rightArmAngleDelta: -10,
            }}
          />
        </g>
        <g transform="translate(462, 292)">
          <ellipse cx="0" cy="2" rx="18" ry="4.5" fill="#0B0908" opacity="0.52" />
          <CharacterRig
            characterId="peeta"
            definitionOverride={WYATT_CALLOW_RIG_DEF}
            pose="center"
            side="left"
            x={0}
            y={0}
            scale={0.82}
            animate={false}
            hearthGlow={false}
            idPrefix={`${idPrefix}-wyatt`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              eyeState: "side-eye",
              mouthShape: "frown",
              leftArmAngleDelta: 6,
              rightArmAngleDelta: -6,
            }}
          />
        </g>
      </g>
    )}

    {showDrusillaAndFinger && (
      <g>
        <g transform="translate(343, 286)">
          <ellipse cx="0" cy="2" rx="22" ry="5" fill="#0D0908" opacity="0.56" />
          <CharacterRig
            characterId="magneto"
            definitionOverride={DRUSILLA_SICKLE_RIG_DEF}
            pose="center"
            side="right"
            x={0}
            y={0}
            scale={1.06}
            animate={false}
            hearthGlow={false}
            idPrefix={`${idPrefix}-drusilla`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              eyeState: frame.pointT > 0.2 ? "glare" : "smirk-eye",
              mouthShape: frame.pointT > 0.2 ? "smirk" : "smirk",
              rightArmAngleDelta: -36 - frame.pointT * 26,
              leftArmAngleDelta: 16,
              headTiltDeg: -3 + frame.pointT * 5,
            }}
          />
          <g transform={`scale(1.06)`}>
            <DrusillaFascinatorHat tiltDeg={frame.hatTiltDeg} />
          </g>
        </g>

        <ReapingLecternProp x={343} y={272} />
        <VintageChromeMicProp x={362} y={214} scale={0.78} />

        {/* Dramatic foreground scarlet-gloved pointing finger slashing across lower-left toward Haymitch */}
        {frame.pointT > 0.04 && (
          <g opacity={Math.min(1, frame.pointT * 3)}>
            <ScarletGlovePointerProp
              x={-88 + frame.pointT * 170}
              y={204 + frame.pointT * 22}
              jabT={frame.pointT}
              scale={1.18}
            />
          </g>
        )}
      </g>
    )}
  </g>
);
