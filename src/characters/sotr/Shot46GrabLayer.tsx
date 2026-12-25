import React from "react";
import { type Shot46FrameState } from "../../logic/sotrShot46To50State";
import { groundedWalkCycle } from "../../logic/sotrWalkCycle";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { SupplyCrate25D } from "./props/ArenaForest25DProps";
import {
  ArenaMeadowHorizonBackdrop,
  SideSpikedCornucopia50,
  ToxicFlowerRows25D,
} from "./props/Shot43To50ArenaProps";
import { ARENA_TRIBUTE_DEFS, HAYMITCH_ARENA_CLOAK_DEF } from "./sotrShot41To50Cast";

interface Shot46LayerProps {
  idPrefix: string;
  frame: Shot46FrameState;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
}

export const Shot46GrabLayer: React.FC<Shot46LayerProps> = ({
  idPrefix, frame, layerHero, layerSupport, layerFx, layerBackdrop,
}) => {
  const sprint = groundedWalkCycle.sample(frame.stridePhase, 0.96, 12, 5.2, 24, 1.8);
  return (
    <g>
      {layerBackdrop && (
        <g>
          <ArenaMeadowHorizonBackdrop idPrefix={idPrefix} panX={-frame.escapeT * 42} cloudDrift={frame.localTimeSec * 4} wavePhase={frame.localTimeSec * 2.2} />
          <SideSpikedCornucopia50 idPrefix={idPrefix} x={312} y={248} scale={0.94} />
        </g>
      )}

      {layerSupport && (
        <g>
          {/* Isometric 2.5D wooden supply crate & dropped pack on ground before grab */}
          <g transform="translate(274, 320)">
            <SupplyCrate25D x={0} y={0} scale={1.08} />
            {!frame.hasPack && (
              <rect x="-10" y="-28" width="22" height="16" rx="4" fill="#526B4A" stroke="#1E291A" strokeWidth="1.4" />
            )}
          </g>
          {/* Scrambling rival tributes spaced clearly apart */}
          {[474, 548].map((tx, i) => {
            const def = ARENA_TRIBUTE_DEFS[i];
            return (
              <g key={tx} transform={`translate(${tx}, 314)`}>
                <ellipse cx="0" cy="2" rx="16" ry="3.8" fill="#0E2613" opacity="0.48" />
                <CharacterRig
                  characterId={def.id}
                  definitionOverride={def}
                  pose="center"
                  side="left"
                  x={0}
                  y={0}
                  scale={0.78}
                  animate={false}
                  hearthGlow={false}
                  heldProp="spear"
                  idPrefix={`${idPrefix}-riv-${i}`}
                  frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "angry", mouthShape: "scream", leftArmAngleDelta: 32, rightArmAngleDelta: -24 }}
                />
              </g>
            );
          })}
        </g>
      )}

      {layerHero && (
        <g transform={`translate(${frame.haymitchX.toFixed(1)}, ${(326 + sprint.bodyBounceY).toFixed(1)})`}>
          <ellipse cx="0" cy="3" rx="24" ry="5.4" fill="#0B1E12" opacity="0.54" />
          {/* Grabbed canvas backpack slung on back */}
          {frame.hasPack && (
            <rect x="-24" y="-66" width="18" height="28" rx="4" fill="#4D6646" stroke="#1C2618" strokeWidth="1.6" />
          )}
          <CharacterRig
            characterId="peeta"
            definitionOverride={HAYMITCH_ARENA_CLOAK_DEF}
            pose="center"
            side="right"
            x={0}
            y={0}
            scale={1.0}
            animate={false}
            hearthGlow={false}
            heldProp={frame.hasPack ? "axe" : "none"}
            idPrefix={`${idPrefix}-haymitch`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              ...sprint,
              bodyTiltDeg: 14 + frame.slideT * (1 - frame.escapeT) * 14,
              eyeState: "glare",
              mouthShape: "grit",
            }}
          />
        </g>
      )}

      {/* Foreground crushed wildflowers */}
      <ToxicFlowerRows25D yBase={368} wavePhase={frame.localTimeSec * 2.5} count={18} heightScale={1.08} />

      {layerFx && (
        <g pointerEvents="none">
          {/* Streaking rival steel spear zipping just over Haymitch's head */}
          <g transform={`translate(${frame.spearX.toFixed(1)}, 244) rotate(-6)`}>
            <line x1="-58" y1="0" x2="54" y2="0" stroke="#5E4026" strokeWidth="4" strokeLinecap="round" />
            <polygon points="-76,0 -52,-6 -52,6" fill="#E8F3FF" stroke="#2D3D4F" strokeWidth="1.2" />
            <line x1="20" y1="-2" x2="96" y2="-2" stroke="#FFFFFF" strokeWidth="2" opacity="0.45" />
          </g>
          {/* Bursting crushed red & gold flower petals */}
          {[
            [-36, 12, "#F04438"], [-14, -8, "#FFB82E"], [18, 6, "#FF3B8D"], [42, -14, "#F04438"], [24, 18, "#FFE36E"],
          ].map(([dx, dy, c], i) => (
            <ellipse
              key={i}
              cx={frame.haymitchX + Number(dx) * frame.petalBurst}
              cy={312 + Number(dy) * frame.petalBurst}
              rx="4.8"
              ry="2.6"
              fill={String(c)}
              transform={`rotate(${i * 42} ${frame.haymitchX + Number(dx)} ${312 + Number(dy)})`}
              opacity={0.85}
            />
          ))}
        </g>
      )}
    </g>
  );
};
