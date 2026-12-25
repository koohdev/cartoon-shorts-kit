import React from "react";
import { type Shot60FrameState } from "../../logic/sotrShot55To60State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import {
  FarForestCanopyWall25D,
  MossyBoulder25D,
  SideArenaTree25D,
  WoodlandFernCluster25D,
} from "./props/ArenaForest25DProps";
import {
  CopperFuseSpoolProp,
  MossyClearingLog25D,
  SunflowerChargeProp,
} from "./props/Shot58To60TechProps";
import { AMPERT_ARENA_CLOAK_DEF, HAYMITCH_ARENA_CLOAK_DEF } from "./sotrShot55To60Cast";

interface Props {
  idPrefix: string;
  frame: Shot60FrameState;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
}

export const Shot60AmpertPlanLayer: React.FC<Props> = ({
  idPrefix, frame, layerHero, layerSupport, layerFx, layerBackdrop,
}) => {
  const t = frame.localTimeSec;
  return (
    <g>
      {layerBackdrop && (
        <g>
          <defs>
            <linearGradient id={`${idPrefix}-clr-floor`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4F8A3A" />
              <stop offset="56%" stopColor="#316127" />
              <stop offset="100%" stopColor="#1A3815" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-clr-sun`} x1="0.8" y1="0" x2="0.2" y2="1">
              <stop offset="0%" stopColor="#FFF6C4" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#FFF6C4" stopOpacity="0" />
            </linearGradient>
          </defs>
          <FarForestCanopyWall25D idPrefix={idPrefix} scrollX={8} showOpening={false} />
          {/* Soft diagonal dappled golden canopy shafts */}
          <polygon points="440,-20 650,-20 436,386 218,386" fill={`url(#${idPrefix}-clr-sun)`} pointerEvents="none" />
          <polygon points="118,-20 264,-20 112,386 -20,386" fill={`url(#${idPrefix}-clr-sun)`} opacity="0.38" pointerEvents="none" />
          <path d="M-160,192 Q60,136 256,166 Q456,118 656,162 Q770,140 860,176 L860,268 L-160,268 Z" fill="#3D6B5A" opacity="0.52" />
          <SideArenaTree25D x={54} y={272} scale={1.18} variant="oak" />
          <SideArenaTree25D x={182} y={258} scale={0.84} variant="pine" />
          <SideArenaTree25D x={526} y={258} scale={0.88} variant="pine" flip />
          <SideArenaTree25D x={644} y={274} scale={1.22} variant="oak" flip />
          <rect x="-160" y="252" width="1020" height="172" fill={`url(#${idPrefix}-clr-floor)`} />
          <path d="M-160,290 Q120,266 344,284 Q580,262 860,288 L860,414 L-160,414 Z" fill="#21461C" opacity="0.7" />
          <MossyBoulder25D x={116} y={288} scale={0.72} />
          <MossyBoulder25D x={584} y={292} scale={0.78} flip />
        </g>
      )}

      {layerHero && (
        <g>
          {/* Ampert standing clearly on left side of the log showing full grounded rig */}
          <g transform="translate(204, 316)">
            <ellipse cx="0" cy="4" rx="24" ry="5.5" fill="#0B1D0B" opacity="0.56" />
            <CharacterRig
              characterId="beetee"
              definitionOverride={AMPERT_ARENA_CLOAK_DEF}
              pose="center"
              side="right"
              x={0}
              y={0}
              scale={0.92}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-ampert`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: 10,
                headTiltDeg: 8,
                armPose: "raised",
                eyeState: "open",
                mouthShape: "smile",
              }}
            />
          </g>

          {/* Haymitch standing clearly on right side checking the coiled copper fuse */}
          <g transform="translate(492, 318)">
            <ellipse cx="0" cy="4" rx="26" ry="6" fill="#0B1D0B" opacity="0.58" />
            <CharacterRig
              characterId="peeta"
              definitionOverride={HAYMITCH_ARENA_CLOAK_DEF}
              pose="center"
              side="left"
              x={0}
              y={0}
              scale={1.04}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-haymitch`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: -8,
                headTiltDeg: -6 + frame.hayNodDeg,
                armPose: frame.fuseLift > 0.2 ? "raised" : "down",
                eyeState: "open",
                mouthShape: "neutral",
              }}
            />
          </g>
        </g>
      )}

      {layerSupport && (
        <g>
          {/* Compact centered 2.5D mossy oak log displaying both golden sunflower charges & copper fuse spool */}
          <MossyClearingLog25D x={346} y={306} scale={0.92} />
          <SunflowerChargeProp
            x={292}
            y={284}
            scale={0.92}
            capOffsetY={(1 - frame.capPress) * -14}
            glowPulse={frame.goldPulse}
            idPrefix={`${idPrefix}-sf1`}
          />
          <SunflowerChargeProp
            x={352}
            y={286}
            scale={0.84}
            capOffsetY={0}
            glowPulse={frame.goldPulse * 0.85}
            idPrefix={`${idPrefix}-sf2`}
          />
          <g transform={`translate(408, ${(284 - frame.fuseLift * 12).toFixed(1)})`}>
            <CopperFuseSpoolProp x={0} y={0} scale={0.92} trailingWire={false} />
          </g>
          {/* Copper fuse wire draping naturally right onto the mossy log */}
          <path
            d={`M418,${(292 - frame.fuseLift * 12).toFixed(1)} Q444,296 468,274`}
            fill="none"
            stroke="#E68B49"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      )}

      {layerFx && (
        <g pointerEvents="none">
          {[96, 152, 232, 342, 466, 546].map((cx, i) => (
            <g key={cx} transform={`translate(${cx}, ${348 + (i % 2) * 14})`}>
              <circle cx="0" cy="0" r="3.4" fill={i % 2 === 0 ? "#FAF6E6" : "#FFE078"} opacity="0.88" />
              <circle cx="6" cy="4" r="2.2" fill="#DCE8D4" opacity="0.78" />
            </g>
          ))}
          <WoodlandFernCluster25D x={28} y={392} scale={1.1} swayDeg={frame.fernSwayDeg} />
          <WoodlandFernCluster25D x={128} y={400} scale={0.86} swayDeg={-frame.fernSwayDeg * 0.8} />
          <WoodlandFernCluster25D x={578} y={400} scale={0.9} swayDeg={frame.fernSwayDeg * 0.9} />
          <WoodlandFernCluster25D x={662} y={392} scale={1.12} swayDeg={-frame.fernSwayDeg} />
        </g>
      )}
    </g>
  );
};
