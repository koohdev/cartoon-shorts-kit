import React from "react";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { type Shot65FrameState } from "../../logic/sotrShot61To66State";
import { AMPERT_ARENA_CLOAK_DEF, HAYMITCH_ARENA_CLOAK_DEF } from "./sotrShot41To50Cast";
import { MoonlitForestBackdrop25D } from "./props/Shot61To66ForestEnv";
import { WoodlandFernCluster25D } from "./props/ArenaForest25DProps";
import { SubABunkerHatch25D } from "./props/Shot61To66Props";
import { ArenaAxeProp, GoldenSquirrelMutt } from "./props/SotrSharedProps";

interface Props {
  idPrefix: string;
  frame: Shot65FrameState;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
}

const SQUIRREL_PACK = [
  { ox: 0, oy: 2, s: 0.72, pose: "dive" as const, ph: 0.0 },
  { ox: 34, oy: -18, s: 0.64, pose: "pounce" as const, ph: 1.1 },
  { ox: 56, oy: 12, s: 0.78, pose: "snarl" as const, ph: 2.0 },
  { ox: 82, oy: -8, s: 0.58, pose: "dive" as const, ph: 2.9 },
  { ox: 108, oy: 18, s: 0.74, pose: "pounce" as const, ph: 3.7 },
  { ox: 128, oy: -24, s: 0.62, pose: "snarl" as const, ph: 4.5 },
  { ox: 158, oy: 6, s: 0.80, pose: "dive" as const, ph: 5.2 },
  { ox: 186, oy: -14, s: 0.66, pose: "pounce" as const, ph: 0.8 },
  { ox: 214, oy: 20, s: 0.70, pose: "snarl" as const, ph: 1.9 },
  { ox: 242, oy: -4, s: 0.60, pose: "dive" as const, ph: 3.2 },
  { ox: 268, oy: 14, s: 0.76, pose: "pounce" as const, ph: 4.1 },
  { ox: 298, oy: -18, s: 0.62, pose: "snarl" as const, ph: 5.5 },
];

/**
 * Shot 65 (06:51 - 06:59): Continuous moonlit hillside hatch from Shot 61.
 * Foaming floodwater pours out of the blown Sub-A hatch as drenched Haymitch hauls himself
 * out grabbing his steel axe, hearing panicked Ampert as a liquid-gold wave of
 * articulated Golden Squirrel Mutts surges straight across the mossy roots!
 */
export const Shot65OutbreakLayer: React.FC<Props> = ({
  idPrefix,
  frame,
  layerHero,
  layerSupport,
  layerFx,
  layerBackdrop,
}) => {
  const footSwing = Math.sin(frame.stridePhase);

  return (
    <g>
      {layerBackdrop && (
        <MoonlitForestBackdrop25D
          idPrefix={idPrefix}
          moonX={168}
          moonY={64}
          fernSwayDeg={Math.sin(frame.localTimeSec * 2.2) * 4}
          showBerm
        />
      )}

      {/* Continuous Shot 61 recessed 2.5D steel hatch foaming with floodwater! */}
      {layerBackdrop && (
        <g transform="translate(154, 292)">
          <SubABunkerHatch25D
            idPrefix={`${idPrefix}-hatch`}
            openAmt={1.0}
            floodAmt={0.85 * frame.foamPulse}
            scale={1.04}
          />
        </g>
      )}

      {/* Splashing puddles across wet moonlit earth */}
      {layerFx && (
        <g pointerEvents="none" opacity="0.62">
          <ellipse cx="154" cy="328" rx={116 + frame.foamPulse * 14} ry="16" fill="#7ED8F2" opacity="0.45" />
          <ellipse cx="154" cy="328" rx={78 + frame.foamPulse * 10} ry="9" fill="#E8FCFF" opacity="0.62" />
        </g>
      )}

      {/* Panicked 12-year-old Ampert (distinct face/hair/D3 trim) backing near mossy boulder */}
      {layerSupport && (
        <g>
          <ellipse cx="428" cy="316" rx="18" ry="4.5" fill="#06090D" opacity="0.58" />
          <CharacterRig
            characterId="beetee"
            definitionOverride={AMPERT_ARENA_CLOAK_DEF}
            pose="center"
            side="left"
            facingOverride={-1}
            x={428 - frame.ampertPanic * 18}
            y={314}
            scale={0.78}
            animate={false}
            idPrefix={`${idPrefix}-ampert`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              bodyTiltDeg: -8 - frame.ampertPanic * 4,
              rightArmAngleDelta: -58 - Math.sin(frame.localTimeSec * 12) * 14,
              leftArmAngleDelta: 46 + Math.sin(frame.localTimeSec * 11) * 10,
              leftFootX: -3,
              rightFootX: 5,
              eyeState: "wide",
              mouthShape: "wide",
            }}
          />
        </g>
      )}

      {/* Drenched Haymitch hauling himself up, water droplets flying, raising steel axe! */}
      {layerHero && (
        <g>
          <ellipse cx={frame.haymitchX} cy={frame.haymitchY + 3} rx="24" ry="5" fill="#06090D" opacity="0.6" />
          <CharacterRig
            characterId="beetee"
            definitionOverride={HAYMITCH_ARENA_CLOAK_DEF}
            pose="center"
            side="right"
            facingOverride={frame.haymitchFacing}
            x={frame.haymitchX}
            y={frame.haymitchY - Math.abs(footSwing) * 2.5}
            scale={1.02}
            animate={false}
            idPrefix={`${idPrefix}-hay`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              bodyTiltDeg: 9.5,
              rightArmAngleDelta: -84 + footSwing * 14,
              leftArmAngleDelta: 36 - footSwing * 12,
              leftFootX: footSwing * 8.5,
              rightFootX: -footSwing * 8.5,
              leftFootY: -Math.max(0, Math.cos(frame.stridePhase)) * 5,
              rightFootY: -Math.max(0, -Math.cos(frame.stridePhase)) * 5,
              eyeState: "wide",
              mouthShape: "wide",
            }}
          />
          {/* Steel hand axe gripped high as he spins toward Ampert */}
          <g transform={`translate(${frame.haymitchX + 30}, ${frame.haymitchY - 46})`}>
            <ArenaAxeProp idPrefix={`${idPrefix}-axe`} scale={0.72} rotateDeg={-22} rimColor="#CFE8FF" />
          </g>
          {/* Flying soaked water droplets whipping off cloak */}
          {layerFx && Array.from({ length: 7 }).map((_, i) => (
            <circle
              key={i}
              cx={frame.haymitchX - 24 - i * 8 - ((frame.localTimeSec * 40) % 14)}
              cy={frame.haymitchY - 12 - ((i * 17 + frame.localTimeSec * 36) % 44)}
              r="2.2"
              fill="#D2F5FF"
              opacity="0.78"
            />
          ))}
        </g>
      )}

      {/* Surging liquid-gold pack of articulated Golden Squirrel Mutts racing left! */}
      {layerSupport && (
        <g>
          {SQUIRREL_PACK.map((sq, i) => {
            const hop = Math.abs(Math.sin(frame.localTimeSec * 10.5 + sq.ph)) * 18;
            const x = frame.squirrelWaveX + sq.ox;
            const y = 312 + sq.oy - hop;
            return (
              <g key={i} transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)})`}>
                <ellipse cx="0" cy={hop + 14} rx={20 * sq.s} ry="4" fill="#070A0D" opacity="0.45" />
                <GoldenSquirrelMutt
                  idPrefix={`${idPrefix}-sq-${i}`}
                  scale={sq.s}
                  flipX
                  pose={sq.pose}
                  tick={Math.floor(frame.localTimeSec * 12) + i}
                />
              </g>
            );
          })}
        </g>
      )}

      {/* Foreground moonlit ferns */}
      {layerBackdrop && (
        <g pointerEvents="none">
          <WoodlandFernCluster25D x={42} y={388} scale={1.16} swayDeg={Math.sin(frame.localTimeSec * 2.5) * 4.5} />
          <WoodlandFernCluster25D x={644} y={390} scale={1.18} swayDeg={-Math.sin(frame.localTimeSec * 2.8) * 4.5} />
        </g>
      )}
    </g>
  );
};
