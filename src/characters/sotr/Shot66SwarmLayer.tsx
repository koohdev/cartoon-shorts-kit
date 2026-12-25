import React from "react";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { type Shot66FrameState } from "../../logic/sotrShot61To66State";
import { AMPERT_ARENA_CLOAK_DEF, HAYMITCH_ARENA_CLOAK_DEF } from "./sotrShot41To50Cast";
import { MoonlitForestBackdrop25D } from "./props/Shot61To66ForestEnv";
import { WoodlandFernCluster25D } from "./props/ArenaForest25DProps";
import { RootBurrow25D } from "./props/Shot61To66Props";
import { ArenaAxeProp, GoldenSquirrelMutt } from "./props/SotrSharedProps";

interface Props {
  idPrefix: string;
  frame: Shot66FrameState;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
}

const VORTEX_SQUIRRELS = Array.from({ length: 12 }).map((_, i) => ({
  angleOffset: (i / 12) * Math.PI * 2,
  radiusX: 32 + (i % 3) * 18,
  radiusY: 16 + (i % 2) * 14,
  scale: 0.56 + (i % 3) * 0.12,
  pose: (i % 3 === 0 ? "snarl" : i % 3 === 1 ? "dive" : "pounce") as "snarl" | "dive" | "pounce",
}));

/**
 * Shot 66 (06:59 - 07:07): Continuous moonlit gnarled oak clearing.
 * Haymitch hacks wildly downward throwing dirt & leaves, yet golden squirrel mutts
 * stream right around his boots untouched—swirling in a terrifying golden storm
 * over Ampert beside the dark 2.5D root burrow before darting back underground.
 */
export const Shot66SwarmLayer: React.FC<Props> = ({
  idPrefix,
  frame,
  layerHero,
  layerSupport,
  layerFx,
  layerBackdrop,
}) => {
  const swirlCenterX = 468 + frame.retreatT * 74;
  const swirlCenterY = 296 + frame.retreatT * 18;
  const tickNow = Math.floor(frame.localTimeSec * 14);

  return (
    <g transform={`translate(${frame.shakeX}, 0)`}>
      {layerBackdrop && (
        <MoonlitForestBackdrop25D
          idPrefix={idPrefix}
          moonX={218}
          moonY={62}
          fernSwayDeg={Math.sin(frame.localTimeSec * 2.1) * 4}
          showBerm={false}
          showClearing
        />
      )}

      {/* Dark 2.5D earthen root burrow where golden pack retreats */}
      {layerBackdrop && (
        <g transform="translate(556, 314)">
          <RootBurrow25D idPrefix={`${idPrefix}-burrow`} scale={1.08} />
        </g>
      )}

      {/* Rear half of liquid-gold squirrel stream ignoring Haymitch's boots */}
      {layerSupport && (
        <g>
          {[0, 1, 2, 3].map((i) => {
            const prog = ((frame.localTimeSec * 0.62 + i * 0.25) % 1);
            const sx = 96 + prog * 360;
            const sy = 324 - Math.abs(Math.sin(prog * Math.PI * 5)) * 12 + (i % 2) * 10;
            return (
              <g key={`rear-${i}`} transform={`translate(${sx.toFixed(1)}, ${sy.toFixed(1)})`}>
                <GoldenSquirrelMutt
                  idPrefix={`${idPrefix}-bypass-r-${i}`}
                  scale={0.62 + (i % 2) * 0.1}
                  pose={i % 2 === 0 ? "dive" : "pounce"}
                  tick={tickNow + i}
                />
              </g>
            );
          })}
        </g>
      )}

      {/* Ampert engulfed safely behind swirling golden storm (fading into shadow as mutts swallow him) */}
      {layerSupport && frame.ampertOpacity > 0.09 && (
        <g opacity={frame.ampertOpacity}>
          <ellipse cx="468" cy="316" rx="18" ry="4.5" fill="#06090D" opacity="0.56" />
          <CharacterRig
            characterId="beetee"
            definitionOverride={AMPERT_ARENA_CLOAK_DEF}
            pose="center"
            side="left"
            facingOverride={-1}
            x={468}
            y={314}
            scale={0.78}
            animate={false}
            idPrefix={`${idPrefix}-ampert`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              bodyTiltDeg: -10,
              rightArmAngleDelta: -112,
              leftArmAngleDelta: 96,
              eyeState: "wide",
              mouthShape: "wide",
            }}
          />
        </g>
      )}

      {/* Desperate Haymitch hacking steel axe wildly down into dirt & ferns */}
      {layerHero && (
        <g>
          <ellipse cx="222" cy="322" rx="28" ry="6" fill="#06090D" opacity="0.62" />
          <CharacterRig
            characterId="beetee"
            definitionOverride={HAYMITCH_ARENA_CLOAK_DEF}
            pose="center"
            side="right"
            facingOverride={1}
            x={222}
            y={318}
            scale={1.06}
            animate={false}
            idPrefix={`${idPrefix}-hay`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              bodyTiltDeg: 8 + Math.max(0, frame.axeSwingDeg * 0.16),
              rightArmAngleDelta: frame.axeSwingDeg * 0.68,
              leftArmAngleDelta: 48 - frame.axeSwingDeg * 0.18,
              leftFootX: -7,
              rightFootX: 9,
              eyeState: "glare",
              mouthShape: "wide",
            }}
          />
          {/* Steel axe sweeping dramatic arc + motion-blur crescent */}
          <g transform={`translate(248, 266) rotate(${frame.axeSwingDeg * 0.72 + 22})`}>
            <ArenaAxeProp idPrefix={`${idPrefix}-axe`} scale={0.86} rimColor="#FFF0B8" />
          </g>
          {layerFx && frame.slashBurst > 0.12 && (
            <g pointerEvents="none" opacity={frame.slashBurst}>
              <path
                d="M226,216 Q304,238 296,314"
                fill="none"
                stroke="#E8F4FF"
                strokeWidth="5.5"
                strokeLinecap="round"
                opacity="0.72"
              />
              {/* Torn dirt clods & fern shreds kicked up by axe impact */}
              {Array.from({ length: 8 }).map((_, i) => (
                <ellipse
                  key={i}
                  cx={286 + (i - 3) * 10}
                  cy={316 - frame.dirtBurst * (16 + (i % 3) * 16)}
                  rx={4 + (i % 2) * 2}
                  ry={2.8}
                  fill={i % 2 === 0 ? "#4D3824" : "#3A7034"}
                />
              ))}
            </g>
          )}
        </g>
      )}

      {/* Golden swirling vortex storm of 12+ articulated Golden Squirrel Mutts around Ampert */}
      {layerSupport && (
        <g>
          {/* Soft eerie golden storm core wash */}
          <ellipse
            cx={swirlCenterX}
            cy={swirlCenterY}
            rx={62 * frame.swarmDensity + 12}
            ry={44 * frame.swarmDensity + 8}
            fill="#F5B942"
            opacity={0.34 * frame.swarmDensity}
            pointerEvents="none"
          />
          {VORTEX_SQUIRRELS.map((vs, i) => {
            const ang = vs.angleOffset + frame.localTimeSec * 4.8;
            const shrink = 1 - frame.retreatT * 0.58;
            const sx = swirlCenterX + Math.cos(ang) * vs.radiusX * shrink;
            const sy = swirlCenterY + Math.sin(ang) * vs.radiusY * shrink;
            const facingLeft = Math.sin(ang) < 0;
            return (
              <g key={i} transform={`translate(${sx.toFixed(1)}, ${sy.toFixed(1)})`}>
                <GoldenSquirrelMutt
                  idPrefix={`${idPrefix}-vx-${i}`}
                  scale={vs.scale * (0.85 + shrink * 0.2)}
                  flipX={facingLeft}
                  pose={vs.pose}
                  tick={tickNow + i}
                />
              </g>
            );
          })}

          {/* Foreground golden squirrel streaming straight past Haymitch's boot heels */}
          <g transform={`translate(${(148 + ((frame.localTimeSec * 165) % 340)).toFixed(1)}, 338)`}>
            <GoldenSquirrelMutt idPrefix={`${idPrefix}-fg-sq`} scale={0.86} pose="snarl" tick={tickNow + 3} />
          </g>
        </g>
      )}

      {/* Foreground moonlit ferns */}
      {layerBackdrop && (
        <g pointerEvents="none">
          <WoodlandFernCluster25D x={38} y={392} scale={1.22} swayDeg={Math.sin(frame.localTimeSec * 2.2) * 4} />
          <WoodlandFernCluster25D x={652} y={392} scale={1.18} swayDeg={-Math.sin(frame.localTimeSec * 2.6) * 4} />
        </g>
      )}
    </g>
  );
};
