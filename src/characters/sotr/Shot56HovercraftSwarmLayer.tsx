import React from "react";
import { type Shot56FrameState } from "../../logic/sotrShot55To60State";
import { groundedWalkCycle } from "../../logic/sotrWalkCycle";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import {
  FarForestCanopyWall25D,
  SideArenaTree25D,
  WoodlandFernCluster25D,
} from "./props/ArenaForest25DProps";
import {
  CapitolHovercraft25D,
  IridescentButterflyMuttProp,
  ScarletBeeBalmPatch25D,
} from "./props/Shot55To57MuttsProps";
import { SubAHatch25D } from "./props/Shot58To60TechProps";
import { HAYMITCH_ARENA_CLOAK_DEF, LOU_LOU_ARENA_DEF } from "./sotrShot55To60Cast";

interface Props {
  idPrefix: string;
  frame: Shot56FrameState;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
}

const SWARM_COUNT = 26;

export const Shot56HovercraftSwarmLayer: React.FC<Props> = ({
  idPrefix, frame, layerHero, layerSupport, layerFx, layerBackdrop,
}) => {
  const run = groundedWalkCycle.sample(frame.runCycle, 0.96, 13, 6.2, 24, 1.8);
  const t = frame.localTimeSec;
  return (
    <g>
      {layerBackdrop && (
        <g>
          <defs>
            <linearGradient id={`${idPrefix}-md-bg`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5AA649" />
              <stop offset="56%" stopColor="#35732E" />
              <stop offset="100%" stopColor="#1B3E17" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-sun-shaft`} x1="0.1" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#FFF7D6" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#FFF7D6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <FarForestCanopyWall25D idPrefix={idPrefix} scrollX={frame.progress * 44} showOpening={false} />
          <polygon points="40,-20 260,-20 520,386 240,386" fill={`url(#${idPrefix}-sun-shaft)`} opacity="0.6" />
          <path d="M-140,218 Q80,144 260,182 Q440,124 620,170 Q760,148 860,190 L860,295 L-140,295 Z" fill="#467855" opacity="0.54" />
          <path d="M-160,236 Q100,196 340,238 Q560,194 860,232 L860,308 L-160,308 Z" fill="#64A354" />
          {/* Wind-bent tall trees under violent hovercraft thruster wash */}
          <g transform={`translate(566, 266) rotate(${frame.treeBendDeg.toFixed(1)})`}>
            <SideArenaTree25D x={0} y={0} scale={1.12} variant="pine" flip />
          </g>
          <g transform={`translate(646, 272) rotate(${(frame.treeBendDeg * 0.8).toFixed(1)})`}>
            <SideArenaTree25D x={0} y={0} scale={1.24} variant="oak" flip />
          </g>
          <g transform={`translate(34, 268) rotate(${(frame.treeBendDeg * 0.25).toFixed(1)})`}>
            <SideArenaTree25D x={0} y={0} scale={1.1} variant="oak" />
          </g>
          <rect x="-160" y="248" width="1020" height="168" fill={`url(#${idPrefix}-md-bg)`} />
          {/* Thruster dust wash rings rippling across meadow floor */}
          <ellipse cx={frame.craftX - 8} cy="272" rx="92" ry="14" fill="#B8F0FF" opacity="0.18" />
          <ellipse cx={frame.craftX - 8} cy="272" rx="58" ry="8" fill="#E8FBFF" opacity="0.24" />
          {/* True 2.5D Hillside Steel Hatch embedded in earth */}
          <SubAHatch25D x={112} y={248} scale={0.78} openAmount={frame.hatchOpen} sparkLevel={0} idPrefix={`${idPrefix}-hillhatch`} />
          <path d="M26,296 Q68,284 114,296 Q160,286 198,298 L198,320 L26,320 Z" fill="#326B29" />
          <ScarletBeeBalmPatch25D x={212} y={316} scale={0.58} swayDeg={frame.treeBendDeg * 0.7} pollenLevel={0.18} idPrefix={`${idPrefix}-bb`} />
        </g>
      )}

      {layerSupport && (
        <g>
          <CapitolHovercraft25D
            x={frame.craftX}
            y={frame.craftY + frame.craftHoverY}
            scale={1.06}
            clawDrop={frame.clawDrop}
            thrusterPulse={0.85 + Math.sin(t * 14) * 0.15}
            idPrefix={`${idPrefix}-craft`}
          />
          <g>
            {Array.from({ length: SWARM_COUNT }).map((_, i) => {
              const frac = i / (SWARM_COUNT - 1);
              const u = Math.max(0, Math.min(1.08, frame.swarmBurst * 1.18 - frac * 0.62));
              if (u <= 0.01) return null;
              const bx = 112 + u * (frame.hayX - 96) + Math.sin(u * 6.5 + i * 1.7) * 26;
              const by = 236 - Math.sin(u * Math.PI) * 92 + Math.cos(t * 5.2 + i * 2.1) * 18;
              const sc = 0.42 + (i % 4) * 0.14;
              return (
                <IridescentButterflyMuttProp
                  key={i}
                  x={bx}
                  y={by}
                  scale={sc}
                  flapPhase={t * 18 + i * 0.9}
                  hueIndex={i}
                  rotateDeg={-16 + Math.sin(t * 4 + i) * 14}
                  electric={i % 5 === 0}
                />
              );
            })}
          </g>
        </g>
      )}

      {layerHero && (
        <g transform={`translate(${frame.hayX.toFixed(1)}, ${frame.hayY.toFixed(1)})`}>
          <ellipse cx="4" cy={324 - frame.hayY} rx="34" ry="7" fill="#0B1F0B" opacity="0.6" />
          {/* Haymitch sprinting hard left-to-right */}
          <CharacterRig
            characterId="peeta"
            definitionOverride={HAYMITCH_ARENA_CLOAK_DEF}
            pose="center"
            side="right"
            x={0}
            y={0}
            scale={1.02}
            animate={false}
            hearthGlow={false}
            idPrefix={`${idPrefix}-haymitch`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              ...run,
              bodyTiltDeg: 18,
              headTiltDeg: -frame.lookBack * 16,
              armPose: "raised",
              eyeState: "glare",
              mouthShape: "grit",
            }}
          />
          {/* Lou Lou cradled naturally lower across Haymitch's arms & chest */}
          <g transform={`translate(10, -28) rotate(${(72 + Math.sin(frame.runCycle) * 3.0).toFixed(1)})`}>
            <CharacterRig
              characterId="katniss"
              definitionOverride={LOU_LOU_ARENA_DEF}
              pose="center"
              side="left"
              x={0}
              y={0}
              scale={0.72}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-loulou`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: 4,
                headTiltDeg: -10,
                eyeState: "blink",
                mouthShape: "neutral",
              }}
            />
          </g>
        </g>
      )}

      {layerFx && (
        <g pointerEvents="none">
          <IridescentButterflyMuttProp x={86 + Math.sin(t * 2.5) * 18} y={96} scale={1.48} flapPhase={t * 21} hueIndex={1} rotateDeg={24} electric />
          <IridescentButterflyMuttProp x={602 + Math.cos(t * 2.1) * 14} y={326} scale={1.36} flapPhase={t * 19 + 1.2} hueIndex={0} rotateDeg={-22} />
          <WoodlandFernCluster25D x={24} y={392} scale={1.02} swayDeg={frame.treeBendDeg * 0.9} />
          <WoodlandFernCluster25D x={658} y={392} scale={1.06} swayDeg={frame.treeBendDeg * 1.1} />
        </g>
      )}
    </g>
  );
};
