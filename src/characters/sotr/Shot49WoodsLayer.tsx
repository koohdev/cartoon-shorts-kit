import React from "react";
import { type Shot49FrameState } from "../../logic/sotrShot46To50State";
import { groundedWalkCycle } from "../../logic/sotrWalkCycle";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import {
  FarForestCanopyWall25D,
  SideArenaTree25D,
  WoodlandFernCluster25D,
} from "./props/ArenaForest25DProps";
import { HAYMITCH_ARENA_CLOAK_DEF } from "./sotrShot41To50Cast";

interface Shot49LayerProps {
  idPrefix: string;
  frame: Shot49FrameState;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
}

export const Shot49WoodsLayer: React.FC<Shot49LayerProps> = ({
  idPrefix, frame, layerHero, layerSupport, layerFx, layerBackdrop,
}) => {
  const run = groundedWalkCycle.sample(frame.stridePhase, 0.92, 12, 5.6, 26, 1.8);
  return (
    <g>
      {layerBackdrop && (
        <g>
          <defs>
            <linearGradient id={`${idPrefix}-wd-sun`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF7C9" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#FFF7C9" stopOpacity="0" />
            </linearGradient>
          </defs>
          <FarForestCanopyWall25D idPrefix={idPrefix} scrollX={frame.scrollX} openingX={48} showOpening />
          {/* Layered side-view 2.5D parallax forest oaks & pines */}
          <g transform={`translate(${(-frame.scrollX * 0.42).toFixed(1)}, 0)`}>
            <SideArenaTree25D x={88} y={296} scale={1.18} variant="deep" />
            <SideArenaTree25D x={216} y={294} scale={1.06} variant="pine" />
            <SideArenaTree25D x={356} y={298} scale={1.24} variant="oak" flip />
            <SideArenaTree25D x={498} y={294} scale={1.12} variant="pine" flip />
            <SideArenaTree25D x={626} y={296} scale={1.2} variant="deep" flip />
            <SideArenaTree25D x={764} y={296} scale={1.08} variant="oak" />
          </g>
          {/* Mossy woodland floor & 2.5D hollow fallen log with cut end-grain ring */}
          <rect x="-160" y="294" width="1020" height="120" fill="#1C3D1F" />
          <path d="M-160,308 Q180,290 460,318 Q680,296 860,312 L860,400 L-160,400 Z" fill="#132B15" />
          <g transform={`translate(${(432 - frame.scrollX * 0.72).toFixed(1)}, 334) rotate(-4)`}>
            <ellipse cx="4" cy="14" rx="70" ry="7" fill="#09170B" opacity="0.56" />
            <rect x="-64" y="-10" width="128" height="22" rx="10" fill="#473222" stroke="#1E140C" strokeWidth="1.8" />
            <ellipse cx="62" cy="1" rx="7" ry="11" fill="#8C6A4A" stroke="#1E140C" strokeWidth="1.4" />
            <ellipse cx="62" cy="1" rx="3.4" ry="5.5" fill="#5C4028" />
            <ellipse cx="-6" cy="-10" rx="48" ry="6" fill="#428538" opacity="0.88" />
          </g>
          {/* Dappled golden sunbeams slicing through deep canopy */}
          <polygon points="120,0 240,0 380,386 196,386" fill={`url(#${idPrefix}-wd-sun)`} pointerEvents="none" />
          <polygon points="410,0 520,0 640,386 476,386" fill={`url(#${idPrefix}-wd-sun)`} pointerEvents="none" />
        </g>
      )}

      {layerHero && (
        <g transform={`translate(${frame.haymitchX.toFixed(1)}, ${(332 + run.bodyBounceY).toFixed(1)})`}>
          <ellipse cx="0" cy="3" rx="24" ry="5.4" fill="#09170B" opacity="0.58" />
          <rect x="-22" y="-66" width="18" height="28" rx="4" fill="#4D6646" stroke="#1C2618" strokeWidth="1.6" />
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
            heldProp="axe"
            idPrefix={`${idPrefix}-haymitch`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              ...run,
              bodyTiltDeg: 14,
              headTiltDeg: frame.lookBackDeg,
              eyeState: "glare",
              mouthShape: "grit",
            }}
          />
        </g>
      )}

      {layerSupport && (
        <g transform={`translate(${(-frame.scrollX * 1.15).toFixed(1)}, 0)`}>
          {/* Foreground feathered 2.5D woodland fern clusters framing bottom edge */}
          {[32, 168, 366, 548, 694, 836].map((fx, i) => (
            <WoodlandFernCluster25D
              key={i}
              x={fx}
              y={390}
              scale={0.86 + (i % 2) * 0.16}
              swayDeg={frame.fernSway * (i % 2 === 0 ? 4 : -4)}
            />
          ))}
        </g>
      )}

      {layerFx && (
        <g pointerEvents="none">
          {/* Drifting floating canopy dust motes */}
          {[[194, 146], [318, 212], [446, 158], [552, 224]].map(([x, y], i) => (
            <circle key={i} cx={x + Math.sin(frame.localTimeSec + i) * 14} cy={y} r="2.2" fill="#FFF7BD" opacity="0.58" />
          ))}
        </g>
      )}
    </g>
  );
};
