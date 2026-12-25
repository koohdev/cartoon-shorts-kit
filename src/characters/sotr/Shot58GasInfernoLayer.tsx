import React from "react";
import { type Shot58FrameState } from "../../logic/sotrShot55To60State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { MossyBoulder25D } from "./props/ArenaForest25DProps";
import { BrassFlintStrikerProp } from "./props/SotrSharedProps";
import { IridescentButterflyMuttProp } from "./props/Shot55To57MuttsProps";
import {
  FireproofCloakShieldProp,
  GasInfernoColumnProp,
} from "./props/Shot58To60TechProps";
import { HAYMITCH_ARENA_CLOAK_DEF } from "./sotrShot55To60Cast";

interface Props {
  idPrefix: string;
  frame: Shot58FrameState;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
}

export const Shot58GasInfernoLayer: React.FC<Props> = ({
  idPrefix, frame, layerHero, layerSupport, layerFx, layerBackdrop,
}) => {
  const t = frame.localTimeSec;
  return (
    <g>
      {layerBackdrop && (
        <g>
          <defs>
            <linearGradient id={`${idPrefix}-scorch-rim`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#423528" />
              <stop offset="48%" stopColor="#261E17" />
              <stop offset="100%" stopColor="#120E0B" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-ash-col`} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#2B2424" stopOpacity="0.90" />
              <stop offset="55%" stopColor="#4F4747" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#7A7373" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Billowing dark ash column rising into clear blue afternoon sky */}
          {frame.ashRise > 0.05 && (
            <path
              d={`M252,248 Q186,162 214,58 Q242,-14 344,-16 Q446,-14 476,58 Q502,162 438,248 Z`}
              fill={`url(#${idPrefix}-ash-col)`}
              opacity={Math.min(0.94, frame.ashRise)}
            />
          )}
          {/* Fleeing surviving butterflies scattering high away from blast */}
          {frame.flameHeight > 0.25 && (
            <g opacity={Math.min(0.95, frame.ashRise + 0.3)}>
              {[
                { x: 112 - frame.ashRise * 32, y: 118 - frame.ashRise * 46, h: 0 },
                { x: 542 + frame.ashRise * 44, y: 96 - frame.ashRise * 38, h: 1 },
                { x: 618 + frame.ashRise * 28, y: 146 - frame.ashRise * 52, h: 3 },
                { x: 184 - frame.ashRise * 18, y: 72 - frame.ashRise * 36, h: 2 },
              ].map((b, i) => (
                <IridescentButterflyMuttProp key={i} x={b.x} y={b.y} scale={0.46} flapPhase={t * 24 + i} hueIndex={b.h} rotateDeg={i % 2 === 0 ? -36 : 36} />
              ))}
            </g>
          )}
          {/* Terraced scorched 2.5D pit cliffs & charred boulders */}
          <path d="M-160,224 Q140,188 344,218 Q560,188 860,222 L860,414 L-160,414 Z" fill={`url(#${idPrefix}-scorch-rim)`} />
          <path d="M-160,262 Q160,238 344,254 Q560,238 860,262 L860,276 Q560,252 344,268 Q160,252 -160,276 Z" fill="#1C150F" opacity="0.72" />
          <MossyBoulder25D x={148} y={232} scale={0.72} />
          <MossyBoulder25D x={544} y={234} scale={0.76} flip />
          {/* Charred gas pit bowl floor glowing warm amber from inferno */}
          <ellipse cx="344" cy="336" rx="288" ry="58" fill="#1F140E" stroke="#6E3514" strokeWidth="2.2" />
          <ellipse cx="344" cy="334" rx="196" ry="34" fill="#FF6E1A" opacity={0.22 + frame.flameHeight * 0.28} />
        </g>
      )}

      {layerSupport && frame.flameHeight > 0.05 && (
        <g>
          <GasInfernoColumnProp x={344} y={336} heightScale={frame.flameHeight * 1.12} phase={t} idPrefix={`${idPrefix}-backinf`} />
          {/* Secondary swirling ember streaks climbing the blast column */}
          {[-42, -16, 18, 46].map((ex, i) => (
            <line
              key={i}
              x1={344 + ex}
              y1={284 - ((t * 90 + i * 48) % 160)}
              x2={344 + ex + (i % 2 === 0 ? 8 : -8)}
              y2={266 - ((t * 90 + i * 48) % 160)}
              stroke="#FFE68A"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.82"
            />
          ))}
        </g>
      )}

      {layerHero && (
        <g transform="translate(344, 336)">
          <g transform="scale(1, 0.9)">
            <CharacterRig
              characterId="peeta"
              definitionOverride={HAYMITCH_ARENA_CLOAK_DEF}
              pose="center"
              side="right"
              x={0}
              y={0}
              scale={1.08}
              animate={false}
              hearthGlow={true}
              idPrefix={`${idPrefix}-haymitch`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: 8,
                headTiltDeg: -10,
                armPose: "down",
                eyeState: "squint",
                mouthShape: "grit",
              }}
            />
          </g>
          {frame.cloakShield > 0.08 && (
            <g opacity={frame.cloakShield * 0.62}>
              <FireproofCloakShieldProp x={0} y={-28} scale={1.14} glow={frame.flameHeight} idPrefix={`${idPrefix}-shield`} />
            </g>
          )}
          {/* Properly scaled hand-held Brass Flint Striker right at Haymitch's hand */}
          <g transform="translate(24, -26)">
            <BrassFlintStrikerProp idPrefix={`${idPrefix}-flint`} tapOffset={frame.strikeTap * 0.6} scale={0.62} rotateDeg={-12} />
            {frame.sparkBurst > 0.08 && (
              <g opacity={Math.min(1, frame.sparkBurst * 1.15)}>
                {[
                  [-20, -16], [-10, -24], [14, -20], [24, -10], [18, 8], [-16, 10],
                ].map(([sx, sy], i) => (
                  <line key={i} x1="0" y1="0" x2={sx * frame.sparkBurst} y2={sy * frame.sparkBurst} stroke={i % 2 === 0 ? "#FFF9D1" : "#FFBB3B"} strokeWidth="2.2" strokeLinecap="round" />
                ))}
                <circle cx="0" cy="0" r={4 + frame.sparkBurst * 5} fill="#FFFCE6" />
              </g>
            )}
          </g>
        </g>
      )}

      {layerFx && (
        <g pointerEvents="none">
          {frame.flameHeight > 0.12 && (
            <>
              <g transform={`translate(76, 404) scale(0.72, ${(0.58 * frame.flameHeight).toFixed(2)})`}>
                <GasInfernoColumnProp x={0} y={0} heightScale={1} phase={t + 0.7} idPrefix={`${idPrefix}-fgL`} />
              </g>
              <g transform={`translate(612, 406) scale(0.76, ${(0.62 * frame.flameHeight).toFixed(2)})`}>
                <GasInfernoColumnProp x={0} y={0} heightScale={1} phase={t + 1.9} idPrefix={`${idPrefix}-fgR`} />
              </g>
            </>
          )}
        </g>
      )}
    </g>
  );
};
