import React from "react";
import { type Shot29FrameState } from "../../logic/sotrShot29State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { YOUNG_HAYMITCH_HOME_RIG_DEF } from "./sotrShot10Cast";
import { DRUSILLA_SICKLE_RIG_DEF } from "./sotrShot18Cast";
import { LOUELLA_MCCOY_RIG_DEF, MAYSILEE_DONNER_RIG_DEF } from "./sotrShot19Cast";
import { WYATT_CALLOW_RIG_DEF } from "./sotrShot20Cast";
import { D12_SQUARE_SPECTATOR_DEFS } from "./sotrShot27To32Cast";
import { PeacekeeperGuard } from "./Shot8PeacekeepersStage";
import { DrusillaFascinatorHat } from "./props/Shot18StageProps";
import { GiantBanner50Prop, WeatheredTimberStageDeck } from "./props/Shot27To29StageProps";

interface Shot29LineupLayerProps {
  idPrefix: string;
  frame: Shot29FrameState;
  showFourTributes: boolean;
  showGuardsAndDrusilla: boolean;
  showCrowdSquare: boolean;
  showBannersAndMist: boolean;
}

export const Shot29LineupLayer: React.FC<Shot29LineupLayerProps> = ({
  idPrefix,
  frame,
  showFourTributes,
  showGuardsAndDrusilla,
  showCrowdSquare,
  showBannersAndMist,
}) => (
  <g>
    {showBannersAndMist && (
      <g>
        <GiantBanner50Prop x={122} y={42} swayDeg={frame.bannerSwayDeg} scale={0.96} idPrefix={`${idPrefix}-b1`} />
        <GiantBanner50Prop x={274} y={36} swayDeg={-frame.bannerSwayDeg * 0.85} scale={0.86} idPrefix={`${idPrefix}-b2`} />
        <GiantBanner50Prop x={412} y={36} swayDeg={frame.bannerSwayDeg * 0.9} scale={0.86} idPrefix={`${idPrefix}-b3`} />
        <GiantBanner50Prop x={564} y={42} swayDeg={-frame.bannerSwayDeg} scale={0.96} idPrefix={`${idPrefix}-b4`} />
      </g>
    )}

    <WeatheredTimberStageDeck idPrefix={idPrefix} deckTopY={228} deckBotY={320} />

    {showGuardsAndDrusilla && (
      <g>
        {/* Exactly 4 flanking Peacekeepers on stage */}
        {[72, 154, 514, 584].map((gx, i) => (
          <PeacekeeperGuard
            key={gx}
            x={gx}
            y={284}
            scale={0.78}
            side={i < 2 ? "right" : "left"}
            idPrefix={`${idPrefix}-pk-${i}`}
          />
        ))}
        {/* Smirking Drusilla stepping aside clearly at far stage right */}
        <g transform={`translate(${(636 + frame.drusillaStepX * 0.4).toFixed(1)}, 296)`}>
          <ellipse cx="0" cy="2" rx="18" ry="4.5" fill="#0B0907" opacity="0.52" />
          <CharacterRig
            characterId="magneto"
            definitionOverride={DRUSILLA_SICKLE_RIG_DEF}
            pose="center"
            side="left"
            x={0}
            y={0}
            scale={0.86}
            animate={false}
            hearthGlow={false}
            idPrefix={`${idPrefix}-drusilla`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              eyeState: "smirk-eye",
              mouthShape: "smirk",
              leftArmAngleDelta: 12,
              rightArmAngleDelta: -14,
            }}
          />
          <g transform="scale(0.86)">
            <DrusillaFascinatorHat tiltDeg={frame.bannerSwayDeg * 0.4} />
          </g>
        </g>
      </g>
    )}

    {showFourTributes && (
      <g>
        {/* Four District 12 tributes standing in silence across timber planks */}
        <g transform="translate(238, 294)">
          <ellipse cx="0" cy="2" rx="16" ry="4" fill="#0B0907" opacity="0.52" />
          <CharacterRig
            characterId="peeta"
            definitionOverride={YOUNG_HAYMITCH_HOME_RIG_DEF}
            pose="center"
            side="right"
            x={0}
            y={0}
            scale={0.86}
            animate={false}
            hearthGlow={false}
            idPrefix={`${idPrefix}-haymitch`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              eyeState: "glare",
              mouthShape: "grit",
              leftArmAngleDelta: 6,
              rightArmAngleDelta: -6,
            }}
          />
        </g>

        <g transform="translate(306, 296)">
          <ellipse cx="0" cy="2" rx="13" ry="3.5" fill="#0B0907" opacity="0.5" />
          <CharacterRig
            characterId="katniss"
            definitionOverride={LOUELLA_MCCOY_RIG_DEF}
            pose="center"
            side="right"
            x={0}
            y={0}
            scale={0.72}
            animate={false}
            hearthGlow={false}
            idPrefix={`${idPrefix}-louella`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              eyeState: "terrified",
              mouthShape: "wavy",
              leftArmAngleDelta: 8,
              rightArmAngleDelta: -8,
            }}
          />
        </g>

        <g transform="translate(376, 294)">
          <ellipse cx="0" cy="2" rx="16" ry="4" fill="#0B0907" opacity="0.52" />
          <CharacterRig
            characterId="katniss"
            definitionOverride={MAYSILEE_DONNER_RIG_DEF}
            pose="center"
            side="left"
            x={0}
            y={0}
            scale={0.84}
            animate={false}
            hearthGlow={false}
            idPrefix={`${idPrefix}-maysilee`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              eyeState: "angry",
              mouthShape: "frown",
              leftArmAngleDelta: 10,
              rightArmAngleDelta: -10,
            }}
          />
        </g>

        <g transform="translate(448, 294)">
          <ellipse cx="0" cy="2" rx="18" ry="4.5" fill="#0B0907" opacity="0.52" />
          <CharacterRig
            characterId="peeta"
            definitionOverride={WYATT_CALLOW_RIG_DEF}
            pose="center"
            side="left"
            x={0}
            y={0}
            scale={0.86}
            animate={false}
            hearthGlow={false}
            idPrefix={`${idPrefix}-wyatt`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              eyeState: "downcast",
              mouthShape: "flat",
              leftArmAngleDelta: 5,
              rightArmAngleDelta: -5,
            }}
          />
        </g>
      </g>
    )}

    {showCrowdSquare && (
      <g>
        {/* Row 1: distant atmospheric packed square row standing just below stage apron */}
        {[24, 68, 114, 158, 204, 250, 296, 343, 390, 436, 482, 528, 574, 620, 664].map((baseCx, i) => {
          const def = D12_SQUARE_SPECTATOR_DEFS[(i * 3 + 1) % D12_SQUARE_SPECTATOR_DEFS.length];
          const jx = Math.sin(i * 3.1) * 5;
          const jy = Math.cos(i * 2.3) * 2.8;
          const sc = 0.52 + (i % 3) * 0.024;
          const eyeOpts = ["downcast", "grieving", "side-eye", "terrified", "angry", "squint"] as const;
          const mouthOpts = ["frown", "flat", "wavy", "ooh", "closed"] as const;
          return (
            <g key={`r1-${baseCx}`} transform={`translate(${(baseCx + jx).toFixed(1)}, ${(338 + jy).toFixed(1)})`} opacity="0.88">
              <ellipse cx="0" cy="2" rx="12" ry="3" fill="#090706" opacity="0.45" />
              <CharacterRig
                characterId={def.id}
                definitionOverride={def}
                pose="center"
                side={baseCx < 343 ? "right" : "left"}
                x={0}
                y={0}
                scale={sc}
                animate={false}
                hearthGlow={false}
                idPrefix={`${idPrefix}-cr1-${i}`}
                frameOverride={{
                  ...NEUTRAL_CUTOUT_FRAME,
                  eyeState: eyeOpts[(i * 2 + 1) % eyeOpts.length],
                  mouthShape: mouthOpts[(i * 3) % mouthOpts.length],
                  headTiltDeg: Math.sin(i * 1.9) * 3.5,
                  leftArmAngleDelta: 4 + (i % 3) * 2,
                  rightArmAngleDelta: -4 - (i % 2) * 2,
                }}
              />
            </g>
          );
        })}
        {/* Row 2: dense mid-square packed Seam citizens */}
        {[40, 96, 154, 212, 272, 332, 392, 452, 512, 572, 632].map((baseCx, i) => {
          const def = D12_SQUARE_SPECTATOR_DEFS[(i * 7 + 2) % D12_SQUARE_SPECTATOR_DEFS.length];
          const jx = Math.cos(i * 2.7) * 6;
          const jy = Math.sin(i * 3.5) * 3;
          const sc = 0.60 + (i % 3) * 0.022;
          const eyeOpts = ["grieving", "downcast", "glare", "terrified", "side-eye", "neutral"] as const;
          const mouthOpts = ["frown", "wavy", "flat", "grit", "ooh"] as const;
          return (
            <g key={`r2-${baseCx}`} transform={`translate(${(baseCx + jx).toFixed(1)}, ${(368 + jy).toFixed(1)})`}>
              <ellipse cx="0" cy="2" rx="14" ry="3.6" fill="#090706" opacity="0.52" />
              <CharacterRig
                characterId={def.id}
                definitionOverride={def}
                pose="center"
                side={baseCx < 343 ? "right" : "left"}
                x={0}
                y={0}
                scale={sc}
                animate={false}
                hearthGlow={false}
                idPrefix={`${idPrefix}-cr2-${i}`}
                frameOverride={{
                  ...NEUTRAL_CUTOUT_FRAME,
                  eyeState: eyeOpts[(i * 3 + 2) % eyeOpts.length],
                  mouthShape: mouthOpts[(i * 2 + 1) % mouthOpts.length],
                  headTiltDeg: Math.cos(i * 2.1) * 3.5,
                  leftArmAngleDelta: 3 + (i % 3) * 2,
                  rightArmAngleDelta: -3 - (i % 2) * 2,
                }}
              />
            </g>
          );
        })}
      </g>
    )}

    {showBannersAndMist && (
      <g pointerEvents="none">
        <defs>
          <linearGradient id={`${idPrefix}-sq-mist`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#CBD3DC" stopOpacity="0" />
            <stop offset="55%" stopColor="#CBD3DC" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#9EA9B5" stopOpacity="0.22" />
          </linearGradient>
        </defs>
        <rect x="-120" y={286 + Math.sin(frame.mistDriftX * 0.08) * 4} width="940" height="110" fill={`url(#${idPrefix}-sq-mist)`} />
      </g>
    )}
  </g>
);
