import React from "react";
import { type Shot59FrameState } from "../../logic/sotrShot55To60State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import {
  FarForestCanopyWall25D,
  MossyBoulder25D,
  SideArenaTree25D,
  WoodlandFernCluster25D,
} from "./props/ArenaForest25DProps";
import { IridescentButterflyMuttProp } from "./props/Shot55To57MuttsProps";
import {
  FlamingTorchProp,
  GnarledOakBranchProp,
  SubAHatch25D,
} from "./props/Shot58To60TechProps";
import { HAYMITCH_ARENA_CLOAK_DEF } from "./sotrShot55To60Cast";

interface Props {
  idPrefix: string;
  frame: Shot59FrameState;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
}

export const Shot59SubAHatchLayer: React.FC<Props> = ({
  idPrefix, frame, layerHero, layerSupport, layerFx, layerBackdrop,
}) => {
  const t = frame.localTimeSec;
  return (
    <g>
      {layerBackdrop && (
        <g>
          <defs>
            <linearGradient id={`${idPrefix}-hill-bg`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4F8A3A" />
              <stop offset="60%" stopColor="#2F5B24" />
              <stop offset="100%" stopColor="#1B3615" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-smoke-sun`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF4C2" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#FFF4C2" stopOpacity="0" />
            </linearGradient>
          </defs>
          <FarForestCanopyWall25D idPrefix={idPrefix} scrollX={12} showOpening={false} />
          <SideArenaTree25D x={44} y={266} scale={1.14} variant="oak" />
          <SideArenaTree25D x={642} y={272} scale={1.16} variant="pine" flip />
          <path d="M-160,248 Q160,188 430,176 Q660,168 860,218 L860,414 L-160,414 Z" fill={`url(#${idPrefix}-hill-bg)`} />
          <path d="M-160,294 Q160,268 424,296 Q680,276 860,308 L860,414 L-160,414 Z" fill="#233D1B" opacity="0.82" />
          <polygon points="82,-20 226,-20 492,386 276,386" fill={`url(#${idPrefix}-smoke-sun)`} pointerEvents="none" />
          <MossyBoulder25D x={122} y={288} scale={0.76} />
          <MossyBoulder25D x={614} y={298} scale={0.82} flip />
        </g>
      )}

      {layerSupport && (
        <g transform={`translate(${frame.doorShake.toFixed(1)}, 0)`}>
          {/* Hero TRUE 2.5D Recessed Steel Hatch with 4 stepped tunnel frames + ladder rungs */}
          <SubAHatch25D
            x={426}
            y={238}
            scale={1.34}
            openAmount={frame.doorOpen}
            sparkLevel={0}
            idPrefix={`${idPrefix}-hatch`}
          />
          {/* Subtle stenciled Capitol SUB-A mark on left steel door leaf */}
          <text x="342" y="218" fill="#E8B93C" fontSize="9.5" fontWeight="800" fontFamily="monospace" opacity="0.58" letterSpacing="1.2">
            SUB-A
          </text>
          {/* Overlapping mossy turf skirt grounding the steel hatch into the hillside */}
          <path d="M276,312 Q350,298 426,310 Q502,298 576,312 L578,334 L274,334 Z" fill="#2B5921" opacity="0.92" />
          {/* Stout gnarled oak branch WEDGED directly between closing steel jaws */}
          <GnarledOakBranchProp
            x={426 - (1 - frame.branchThrust) * 34}
            y={246}
            length={118}
            rotateDeg={-6}
          />
          {/* Bright orange-white steel grinding sparks right where branch jams BOTH yellow door jaws */}
          {frame.sparkLevel > 0.2 && (
            <g opacity={Math.min(1, frame.sparkLevel)}>
              {[
                { cx: 386, cy: 248 },
                { cx: 466, cy: 244 },
              ].map((pt, idx) => (
                <g key={idx} transform={`translate(${pt.cx}, ${pt.cy})`}>
                  {[-20, -8, 12, 22].map((sx, si) => (
                    <line
                      key={si}
                      x1="0"
                      y1="0"
                      x2={sx * frame.sparkLevel * 0.85}
                      y2={(si % 2 === 0 ? -18 : 16) * frame.sparkLevel * 0.85}
                      stroke={si % 2 === 0 ? "#FFFCE0" : "#FFAA2B"}
                      strokeWidth="2.1"
                      strokeLinecap="round"
                    />
                  ))}
                  <circle cx="0" cy="0" r={4 + frame.sparkLevel * 2.5} fill="#FFFBE0" />
                </g>
              ))}
            </g>
          )}
        </g>
      )}

      {layerHero && (
        <g>
          {frame.bugZip < 0.96 && (
            <g opacity={Math.max(0, 1 - frame.bugZip * 1.1)}>
              {[0, 1, 2].map((i) => {
                const bx = 266 + frame.bugZip * 168 + i * 24;
                const by = 166 + frame.bugZip * 68 + Math.sin(t * 9 + i) * 10;
                return (
                  <IridescentButterflyMuttProp
                    key={i}
                    x={bx}
                    y={by}
                    scale={0.62 - frame.bugZip * 0.24}
                    flapPhase={t * 24 + i * 1.4}
                    hueIndex={i}
                    rotateDeg={22}
                    electric
                  />
                );
              })}
            </g>
          )}

          {/* Haymitch braced tightly beside the hatch holding the anchored torch */}
          <g transform={`translate(${(frame.hayX + 18).toFixed(1)}, 318)`}>
            <ellipse cx="4" cy="4" rx="28" ry="6" fill="#0B1C0B" opacity="0.58" />
            <CharacterRig
              characterId="peeta"
              definitionOverride={HAYMITCH_ARENA_CLOAK_DEF}
              pose="center"
              side="right"
              x={0}
              y={0}
              scale={1.06}
              animate={false}
              hearthGlow={true}
              idPrefix={`${idPrefix}-haymitch`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: 18,
                headTiltDeg: 6,
                armPose: "raised",
                eyeState: "glare",
                mouthShape: "grit",
              }}
            />
            {/* Torch anchored right inside Haymitch's raised left hand */}
            <FlamingTorchProp x={-16} y={-46} scale={1.0} phase={t} />
          </g>
        </g>
      )}

      {layerFx && (
        <g pointerEvents="none">
          <WoodlandFernCluster25D x={28} y={392} scale={1.08} swayDeg={Math.sin(t * 2.1) * 3} />
          <WoodlandFernCluster25D x={658} y={392} scale={1.1} swayDeg={-Math.sin(t * 2.1) * 3} />
          <ellipse cx={236 + Math.sin(t * 3) * 14} cy={146 - (t * 22) % 90} rx="4" ry="2.2" fill="#5CA342" opacity="0.72" />
          <ellipse cx={588 + Math.cos(t * 2.7) * 18} cy={196 - (t * 26) % 110} rx="5" ry="2.6" fill="#3B6E2A" opacity="0.68" />
        </g>
      )}
    </g>
  );
};
