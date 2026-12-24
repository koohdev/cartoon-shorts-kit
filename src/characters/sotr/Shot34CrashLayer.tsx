import React from "react";
import { type Shot34FrameState } from "../../logic/sotrShot34State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { CAPITOL_ELITE_DEFS } from "./sotrCapitolCast";
import { HAYMITCH_MINER_SUIT_DEF, LOUELLA_MINER_SUIT_DEF } from "./sotrShot27To32Cast";
import { PeacekeeperGuard } from "./Shot8PeacekeepersStage";
import { CapitolAvenueBackdrop, WreckedTimberCartProp } from "./props/Shot33To36ParadeMansionProps";

interface Shot34CrashLayerProps {
  idPrefix: string;
  frame: Shot34FrameState;
  showWreckAndTributes: boolean;
  showElitesAndGuards: boolean;
  showConfettiFx: boolean;
  showAvenueBackdrop: boolean;
}

export const Shot34CrashLayer: React.FC<Shot34CrashLayerProps> = ({
  idPrefix,
  frame,
  showWreckAndTributes,
  showElitesAndGuards,
  showConfettiFx,
  showAvenueBackdrop,
}) => (
  <g>
    {showAvenueBackdrop && <CapitolAvenueBackdrop idPrefix={idPrefix} flareGlow={0.22} />}

    {showElitesAndGuards && (
      <g>
        {[58, 122, 566, 630].map((ex, i) => {
          const def = CAPITOL_ELITE_DEFS[i % CAPITOL_ELITE_DEFS.length];
          return (
            <g key={ex} transform={`translate(${ex}, 272)`}>
              <ellipse cx="0" cy="2" rx="14" ry="3.5" fill="#0B090C" opacity="0.48" />
              <CharacterRig
                characterId={def.id}
                definitionOverride={def}
                pose="center"
                side={ex < 343 ? "right" : "left"}
                x={0}
                y={0}
                scale={0.68}
                animate={false}
                hearthGlow={false}
                idPrefix={`${idPrefix}-elite-${i}`}
                frameOverride={{
                  ...NEUTRAL_CUTOUT_FRAME,
                  eyeState: (["terrified", "wide", "side-eye", "grieving"][i] as const),
                  mouthShape: (["gasp", "scream", "wavy", "ooh"][i] as const),
                  leftArmAngleDelta: -18,
                  rightArmAngleDelta: 18,
                }}
              />
            </g>
          );
        })}
        <PeacekeeperGuard x={212} y={266} scale={0.72} side="right" idPrefix={`${idPrefix}-pk1`} />
        <PeacekeeperGuard x={486} y={266} scale={0.72} side="left" idPrefix={`${idPrefix}-pk2`} />
      </g>
    )}

    {showWreckAndTributes && (
      <g>
        <WreckedTimberCartProp x={198} y={306} scale={0.96} />
        <ellipse cx="328" cy="340" rx="11" ry="6" fill="#2A2E36" stroke="#0F1115" strokeWidth="1.2" />
        <circle cx="332" cy="338" r="2.2" fill="#FFF2B2" opacity="0.7" />
        <ellipse cx="478" cy="338" rx="10" ry="5.5" fill="#2A2E36" stroke="#0F1115" strokeWidth="1.2" />

        <g transform="translate(422, 326)">
          <ellipse cx="0" cy="8" rx="44" ry="8" fill="#0B090C" opacity="0.56" />
          <g transform="rotate(86)">
            <CharacterRig
              characterId={LOUELLA_MINER_SUIT_DEF.id}
              definitionOverride={LOUELLA_MINER_SUIT_DEF}
              pose="center"
              side="left"
              x={0}
              y={0}
              scale={0.76}
              animate={false}
              hearthGlow={false}
              hideShadow
              idPrefix={`${idPrefix}-louella`}
              frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "closed", mouthShape: "flat", leftArmAngleDelta: 12, rightArmAngleDelta: -10 }}
            />
          </g>
        </g>

        <g transform={`translate(${frame.haymitchX.toFixed(1)}, 334)`}>
          <ellipse cx="0" cy="4" rx="22" ry="5" fill="#0B090C" opacity="0.54" />
          <g transform="rotate(24)">
            <CharacterRig
              characterId={HAYMITCH_MINER_SUIT_DEF.id}
              definitionOverride={HAYMITCH_MINER_SUIT_DEF}
              pose="center"
              side="right"
              x={0}
              y={0}
              scale={0.88}
              animate={false}
              hearthGlow={false}
              hideShadow
              idPrefix={`${idPrefix}-haymitch`}
              frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "grieving", mouthShape: "scream", rightArmAngleDelta: -64, leftArmAngleDelta: 18 }}
            />
          </g>
        </g>
      </g>
    )}

    {showConfettiFx && (
      <g pointerEvents="none">
        <defs>
          <radialGradient id={`${idPrefix}-crash-dust`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D6CFC4" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#A69F95" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#8A8279" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="220" cy="316" rx="108" ry="30" fill={`url(#${idPrefix}-crash-dust)`} opacity={Math.min(1, frame.dustOpacity * 1.4).toFixed(2)} />
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x={64 + i * 52} y={(30 + i * 38 + frame.confettiDropY) % 330} width="4.5" height="2.8" fill={["#FFE066", "#FF4D8D", "#FFFFFF"][i % 3]} opacity="0.72" />
        ))}
      </g>
    )}
  </g>
);
