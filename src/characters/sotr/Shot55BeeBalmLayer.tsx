import React from "react";
import { type Shot55FrameState } from "../../logic/sotrShot55To60State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import {
  FarForestCanopyWall25D,
  MossyBoulder25D,
  SideArenaTree25D,
  WoodlandFernCluster25D,
} from "./props/ArenaForest25DProps";
import { ScarletBeeBalmPatch25D } from "./props/Shot55To57MuttsProps";
import { HAYMITCH_ARENA_CLOAK_DEF, LOU_LOU_ARENA_DEF } from "./sotrShot55To60Cast";

interface Props {
  idPrefix: string;
  frame: Shot55FrameState;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
}

export const Shot55BeeBalmLayer: React.FC<Props> = ({
  idPrefix, frame, layerHero, layerSupport, layerFx, layerBackdrop,
}) => {
  const dropDeg = -frame.louDrop * 62;
  const hayArmPose = frame.haySlide > 0.55 ? "raised" : "down";
  const t = frame.localTimeSec;
  return (
    <g>
      {layerBackdrop && (
        <g>
          <defs>
            <linearGradient id={`${idPrefix}-md-grass`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5B9E44" />
              <stop offset="52%" stopColor="#3B7A31" />
              <stop offset="100%" stopColor="#1B3D18" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-md-hill`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#72A86B" />
              <stop offset="100%" stopColor="#366337" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-sun-shaft`} x1="0.85" y1="0" x2="0.2" y2="1">
              <stop offset="0%" stopColor="#FFEFA8" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#FFEFA8" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-toxic-plume`} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#FF334C" stopOpacity="0.52" />
              <stop offset="60%" stopColor="#FF7A78" stopOpacity="0.20" />
              <stop offset="100%" stopColor="#FFD2C8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <FarForestCanopyWall25D idPrefix={idPrefix} scrollX={18} showOpening={false} />
          {/* Soft diagonal golden afternoon rays replacing flat arch */}
          <polygon points="480,-20 690,-20 420,386 196,386" fill={`url(#${idPrefix}-sun-shaft)`} opacity="0.72" />
          <polygon points="220,-20 350,-20 140,386 24,386" fill={`url(#${idPrefix}-sun-shaft)`} opacity="0.34" />
          {/* Layered misty distant ridges */}
          <path d="M-140,224 Q40,148 210,186 Q390,126 570,174 Q710,142 860,192 L860,290 L-140,290 Z" fill="#467554" opacity="0.56" />
          <path d="M-140,248 Q120,204 356,238 Q560,192 860,228 L860,312 L-140,312 Z" fill={`url(#${idPrefix}-md-hill)`} />
          {/* Side 2.5D woodland oaks framing the poison paradise */}
          <SideArenaTree25D x={42} y={266} scale={1.16} variant="oak" />
          <SideArenaTree25D x={156} y={258} scale={0.86} variant="pine" />
          <SideArenaTree25D x={596} y={262} scale={0.94} variant="pine" flip />
          <SideArenaTree25D x={682} y={272} scale={1.18} variant="deep" flip />
          {/* Foreground rolling meadow floor */}
          <rect x="-160" y="252" width="1020" height="170" fill={`url(#${idPrefix}-md-grass)`} />
          <path d="M-160,278 Q120,256 350,282 Q570,258 860,284 L860,410 L-160,410 Z" fill="#2A6125" opacity="0.72" />
          {/* Clearer shadowed mossy earthen berm foreshadowing Sub-A steel hatch seam */}
          <g transform="translate(572, 232)">
            <path d="M-78,56 Q-68,-44 16,-50 Q92,-42 108,56 Z" fill="#2E4D27" stroke="#182B14" strokeWidth="1.6" />
            <path d="M-66,-10 Q-30,-44 24,-44 Q68,-34 86,-6 Q36,-18 -18,-18 Z" fill="#4A7338" />
            <rect x="-24" y="-8" width="66" height="50" rx="2" fill="#2B3234" opacity="0.74" stroke="#627370" strokeWidth="1.4" />
            <line x1="9" y1="-8" x2="9" y2="42" stroke="#131819" strokeWidth="2" opacity="0.82" />
            <line x1="5" y1="-4" x2="5" y2="38" stroke="#E0B64B" strokeWidth="1" opacity="0.45" />
            <circle cx="-16" cy="0" r="1.6" fill="#8C9E9A" opacity="0.8" />
            <circle cx="34" cy="0" r="1.6" fill="#8C9E9A" opacity="0.8" />
            <circle cx="-16" cy="34" r="1.6" fill="#8C9E9A" opacity="0.8" />
            <circle cx="34" cy="34" r="1.6" fill="#8C9E9A" opacity="0.8" />
          </g>
          <MossyBoulder25D x={122} y={294} scale={0.78} />
        </g>
      )}

      {layerSupport && (
        <g>
          {/* Mid-back dense Scarlet Bee-Balm poison bloom meadow */}
          <ScarletBeeBalmPatch25D x={256} y={294} scale={0.86} swayDeg={frame.flowerSwayDeg * 0.8} pollenLevel={frame.pollenLevel * 0.7} idPrefix={`${idPrefix}-bb1`} />
          <ScarletBeeBalmPatch25D x={388} y={288} scale={1.08} swayDeg={frame.flowerSwayDeg} pollenLevel={frame.pollenLevel} idPrefix={`${idPrefix}-bb2`} />
          <ScarletBeeBalmPatch25D x={476} y={302} scale={0.90} swayDeg={-frame.flowerSwayDeg * 0.9} pollenLevel={frame.pollenLevel * 0.85} idPrefix={`${idPrefix}-bb3`} />
          <ScarletBeeBalmPatch25D x={164} y={322} scale={0.78} swayDeg={frame.flowerSwayDeg * 0.7} pollenLevel={frame.pollenLevel * 0.5} idPrefix={`${idPrefix}-bb4`} />
        </g>
      )}

      {layerHero && (
        <g>
          {/* Lou Lou grounded into the meadow grass collapsing in the crimson patch */}
          <g transform={`translate(${frame.louX.toFixed(1)}, ${(frame.louY + frame.louDrop * 12).toFixed(1)})`}>
            <ellipse cx="-8" cy={4 - frame.louDrop * 6} rx={36 + frame.louDrop * 18} ry="8" fill="#0E220D" opacity="0.62" />
            <g transform={`rotate(${dropDeg.toFixed(1)} 0 -8)`}>
              <CharacterRig
                characterId="katniss"
                definitionOverride={LOU_LOU_ARENA_DEF}
                pose="center"
                side="left"
                x={0}
                y={0}
                scale={0.92}
                animate={false}
                hearthGlow={false}
                idPrefix={`${idPrefix}-loulou`}
                frameOverride={{
                  ...NEUTRAL_CUTOUT_FRAME,
                  bodyTiltDeg: frame.louLeanDeg,
                  headTiltDeg: -10 - frame.louDrop * 12,
                  armPose: frame.louDrop > 0.2 ? "raised" : "down",
                  eyeState: frame.louDrop > 0.45 ? "squint" : "blink",
                  mouthShape: frame.louDrop > 0.25 ? "open-o" : "neutral",
                }}
              />
            </g>
            {/* Foreground meadow grass tufts nestling Lou Lou into the ground */}
            <path d="M-38,2 Q-34,-12 -28,2 M-18,4 Q-12,-14 -8,4 M12,4 Q18,-10 22,4" fill="none" stroke="#2D7028" strokeWidth="3" strokeLinecap="round" />
          </g>

          {/* Haymitch sliding hard through the grass kicking turf ribbons */}
          <g transform={`translate(${(frame.hayX + frame.haySlide * 18).toFixed(1)}, ${frame.hayY.toFixed(1)})`}>
            <ellipse cx="-6" cy="4" rx={32 + frame.haySlide * 14} ry="7" fill="#0F220D" opacity="0.6" />
            {frame.haySlide > 0.15 && (
              <g opacity={Math.min(0.95, frame.haySlide * 0.95)}>
                <path d="M-22,2 Q-52,-14 -78,-2" fill="none" stroke="#75B54E" strokeWidth="3.6" strokeLinecap="round" />
                <path d="M-16,4 Q-42,-4 -64,8" fill="none" stroke="#3D6B2A" strokeWidth="2.8" strokeLinecap="round" />
              </g>
            )}
            <CharacterRig
              characterId="peeta"
              definitionOverride={HAYMITCH_ARENA_CLOAK_DEF}
              pose="center"
              side="right"
              x={0}
              y={0}
              scale={1.04}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-haymitch`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: frame.hayLeanDeg,
                headTiltDeg: 10,
                armPose: hayArmPose,
                eyeState: "glare",
                mouthShape: "grit",
                leftFootX: -12,
                rightFootX: 16 * frame.haySlide,
              }}
            />
          </g>
        </g>
      )}

      {layerFx && (
        <g pointerEvents="none">
          <ellipse
            cx={frame.louX - 6}
            cy={246 - frame.pollenLevel * 18}
            rx={92 + frame.pollenLevel * 18}
            ry={48 + frame.pollenLevel * 12}
            fill={`url(#${idPrefix}-toxic-plume)`}
          />
          <ellipse
            cx="438"
            cy={238 - Math.sin(t * 1.6) * 8}
            rx="76"
            ry="36"
            fill={`url(#${idPrefix}-toxic-plume)`}
            opacity="0.72"
          />
        </g>
      )}

      {layerSupport && (
        <g>
          <WoodlandFernCluster25D x={26} y={392} scale={1.04} swayDeg={frame.flowerSwayDeg * 1.1} />
          <ScarletBeeBalmPatch25D x={94} y={398} scale={1.22} swayDeg={frame.flowerSwayDeg * 1.3} pollenLevel={0.45} idPrefix={`${idPrefix}-fg1`} />
          <ScarletBeeBalmPatch25D x={614} y={404} scale={1.18} swayDeg={-frame.flowerSwayDeg * 1.2} pollenLevel={0.5} idPrefix={`${idPrefix}-fg2`} />
          <WoodlandFernCluster25D x={662} y={392} scale={1.08} swayDeg={-frame.flowerSwayDeg} />
        </g>
      )}
    </g>
  );
};
