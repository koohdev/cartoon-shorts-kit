import React from "react";
import { type Shot44FrameState } from "../../logic/sotrShot41To45State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import {
  ArenaMeadowHorizonBackdrop,
  IridescentButterflyProp,
  ToxicFlowerRows25D,
} from "./props/Shot43To50ArenaProps";
import { ARENA_TRIBUTE_DEFS, HAYMITCH_ARENA_CLOAK_DEF } from "./sotrShot41To50Cast";

interface Shot44LayerProps {
  idPrefix: string;
  frame: Shot44FrameState;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
}

export const Shot44MeadowLayer: React.FC<Shot44LayerProps> = ({
  idPrefix, frame, layerHero, layerSupport, layerFx, layerBackdrop,
}) => (
  <g>
    {layerBackdrop && (
      <ArenaMeadowHorizonBackdrop
        idPrefix={idPrefix}
        panX={frame.panX}
        cloudDrift={frame.cloudDrift}
        wavePhase={frame.wavePhase}
      />
    )}

    {layerSupport && (
      <g transform={`translate(${(frame.panX * 0.72).toFixed(1)}, 0)`}>
        {[148, 444, 548].map((tx, i) => {
          const def = ARENA_TRIBUTE_DEFS[(i + 1) % ARENA_TRIBUTE_DEFS.length];
          return (
            <g key={tx} transform={`translate(${tx}, 306)`}>
              <ellipse cx="0" cy="2" rx="15" ry="3.8" fill="#0E2613" opacity="0.45" />
              <CharacterRig
                characterId={def.id}
                definitionOverride={def}
                pose="center"
                side={i === 0 ? "right" : "left"}
                x={0}
                y={0}
                scale={0.7}
                animate={false}
                hearthGlow={false}
                idPrefix={`${idPrefix}-daz-${i}`}
                frameOverride={{
                  ...NEUTRAL_CUTOUT_FRAME,
                  eyeState: "wide",
                  mouthShape: "ooh",
                  headTiltDeg: -10,
                }}
              />
            </g>
          );
        })}
      </g>
    )}

    {layerHero && (
      <g transform={`translate(${(274 + frame.panX * 0.86).toFixed(1)}, 316)`}>
        <ellipse cx="0" cy="2" rx="18" ry="4.4" fill="#0E2613" opacity="0.48" />
        <CharacterRig
          characterId="peeta"
          definitionOverride={HAYMITCH_ARENA_CLOAK_DEF}
          pose="center"
          side="right"
          x={0}
          y={0}
          scale={0.82}
          animate={false}
          hearthGlow={false}
          idPrefix={`${idPrefix}-haymitch`}
          frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "squint", mouthShape: "closed" }}
        />
      </g>
    )}

    {/* Lush foreground undulating toxic wildflower rows framing bottom lens edge */}
    <g transform={`translate(${(frame.panX * 1.1).toFixed(1)}, 0)`}>
      <ToxicFlowerRows25D yBase={362} wavePhase={frame.wavePhase + 2.2} count={20} heightScale={1.32} />
    </g>

    {layerFx && (
      <g pointerEvents="none">
        {/* Diagonal warm sunbeams */}
        <polygon points="120,0 248,0 412,386 218,386" fill="#FFF9D6" opacity="0.11" />
        <polygon points="390,0 510,0 640,386 462,386" fill="#FFF9D6" opacity="0.09" />
        {/* Darting iridescent butterfly mutts */}
        {[
          { x: 184, y: 204, c: "#4CE8FF" },
          { x: 348, y: 174, c: "#FF70C8" },
          { x: 486, y: 218, c: "#FFE156" },
        ].map((b, i) => (
          <IridescentButterflyProp
            key={i}
            x={b.x + Math.sin(frame.butterflyT + i * 2.1) * 32}
            y={b.y + Math.cos(frame.butterflyT * 1.7 + i) * 14}
            flap={Math.abs(Math.sin(frame.butterflyT * 9 + i))}
            color={b.c}
          />
        ))}
      </g>
    )}
  </g>
);
