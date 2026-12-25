import React from "react";
import { type Shot45FrameState } from "../../logic/sotrShot41To45State";
import { groundedWalkCycle } from "../../logic/sotrWalkCycle";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import {
  ArenaMeadowHorizonBackdrop,
  LaunchPedestalPadProp,
  SideSpikedCornucopia50,
} from "./props/Shot43To50ArenaProps";
import { ARENA_TRIBUTE_DEFS, HAYMITCH_ARENA_CLOAK_DEF } from "./sotrShot41To50Cast";

interface Shot45LayerProps {
  idPrefix: string;
  frame: Shot45FrameState;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
}

export const Shot45CountdownLayer: React.FC<Shot45LayerProps> = ({
  idPrefix, frame, layerHero, layerSupport, layerFx, layerBackdrop,
}) => {
  const sprint = groundedWalkCycle.sample(frame.stridePhase, frame.launchT > 0.05 ? 1 : 0, 11, 5.2, 26, 1.8);
  return (
    <g>
      {layerBackdrop && (
        <g>
          <ArenaMeadowHorizonBackdrop idPrefix={idPrefix} cloudDrift={frame.localTimeSec * 3.5} wavePhase={frame.localTimeSec * 1.9} />
          <SideSpikedCornucopia50 idPrefix={idPrefix} x={156} y={248} scale={0.78} />
        </g>
      )}

      {layerSupport && (
        <g>
          {/* Distracted nearby tributes still gazing up at the sky */}
          {[548, 622].map((tx, i) => {
            const def = ARENA_TRIBUTE_DEFS[i + 2];
            return (
              <g key={tx} transform={`translate(${tx}, 312)`}>
                <LaunchPedestalPadProp x={0} y={2} scale={0.62} />
                <CharacterRig
                  characterId={def.id}
                  definitionOverride={def}
                  pose="center"
                  side="left"
                  x={0}
                  y={0}
                  scale={0.72}
                  animate={false}
                  hearthGlow={false}
                  idPrefix={`${idPrefix}-dist-${i}`}
                  frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "wide", mouthShape: "ooh", headTiltDeg: -14 }}
                />
              </g>
            );
          })}
        </g>
      )}

      {layerHero && (
        <g>
          <LaunchPedestalPadProp x={416} y={328} scale={1.18} />
          <g transform={`translate(${frame.haymitchX.toFixed(1)}, ${(326 + frame.crouchT * 8 * (1 - frame.launchT) + sprint.bodyBounceY).toFixed(1)})`}>
            <ellipse cx="0" cy="3" rx="24" ry="5.5" fill="#0B1E12" opacity="0.54" />
            <CharacterRig
              characterId="peeta"
              definitionOverride={HAYMITCH_ARENA_CLOAK_DEF}
              pose="center"
              side="left"
              x={0}
              y={0}
              scale={1.06}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-haymitch`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                ...sprint,
                bodyTiltDeg: -10 - frame.crouchT * 12 - frame.launchT * 10,
                bodySquashY: 1 - frame.crouchT * 0.08 * (1 - frame.launchT),
                eyeState: "glare",
                mouthShape: "grit",
                leftArmAngleDelta: sprint.leftArmAngleDelta - 28,
                rightArmAngleDelta: sprint.rightArmAngleDelta + 24,
              }}
            />
          </g>
        </g>
      )}

      {layerFx && (
        <g pointerEvents="none">
          {/* Holographic 2.5D ringed countdown clock with radial ticks */}
          <g transform="translate(343, 86)">
            <circle cx="0" cy="4" r="40" fill="#071324" fillOpacity="0.44" />
            <circle cx="0" cy="0" r="39" fill="none" stroke={frame.countdownLabel === "GONG" ? "#FF5C5C" : "#62E8FF"} strokeWidth="1.2" strokeDasharray="4 6" opacity="0.7" />
            <circle cx="0" cy="0" r="35" fill="#0C1F3A" fillOpacity="0.78" stroke={frame.countdownLabel === "GONG" ? "#FF5C5C" : "#62E8FF"} strokeWidth="3" />
            <text
              x="0"
              y={frame.countdownLabel === "GONG" ? 7 : 12}
              textAnchor="middle"
              fill={frame.countdownLabel === "GONG" ? "#FFE066" : "#FFFFFF"}
              fontSize={frame.countdownLabel === "GONG" ? "18" : "34"}
              fontWeight="900"
              fontFamily="'Plus Jakarta Sans', sans-serif"
            >
              {frame.countdownLabel}
            </text>
          </g>
          {/* Gong shockwave ring */}
          {frame.gongRing > 0.02 && (
            <circle
              cx="343"
              cy="86"
              r={42 + (1 - frame.gongRing) * 180}
              fill="none"
              stroke="#FFE380"
              strokeWidth="4"
              opacity={frame.gongRing.toFixed(2)}
            />
          )}
          {/* Kicked dirt & petals behind launch boot */}
          {frame.dustKick > 0.05 && (
            <g opacity={Math.min(1, frame.dustKick * 0.72)}>
              <ellipse cx={frame.haymitchX + 52} cy="342" rx={34 * frame.dustKick} ry={12 * frame.dustKick} fill="#C2A882" />
              <ellipse cx={frame.haymitchX + 76} cy="336" rx={22 * frame.dustKick} ry={9 * frame.dustKick} fill="#E6CFA8" />
            </g>
          )}
        </g>
      )}
    </g>
  );
};
