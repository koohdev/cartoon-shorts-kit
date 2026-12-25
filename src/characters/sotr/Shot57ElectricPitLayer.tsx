import React from "react";
import { type Shot57FrameState } from "../../logic/sotrShot55To60State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import {
  FarForestCanopyWall25D,
  MossyBoulder25D,
  SideArenaTree25D,
  WoodlandFernCluster25D,
} from "./props/ArenaForest25DProps";
import {
  GasPlantPitProps25D,
  IridescentButterflyMuttProp,
} from "./props/Shot55To57MuttsProps";
import { HAYMITCH_ARENA_CLOAK_DEF } from "./sotrShot55To60Cast";

interface Props {
  idPrefix: string;
  frame: Shot57FrameState;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
}

const ElectricBolt: React.FC<{ x1: number; y1: number; x2: number; y2: number; seed: number; opacity: number }> = ({
  x1, y1, x2, y2, seed, opacity,
}) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const j1x = x1 + dx * 0.30 + Math.sin(seed * 7.3) * 16;
  const j1y = y1 + dy * 0.32 + Math.cos(seed * 5.9) * 10;
  const j2x = x1 + dx * 0.64 - Math.sin(seed * 9.1) * 18;
  const j2y = y1 + dy * 0.66 + Math.cos(seed * 4.3) * 10;
  const d = `M${x1},${y1} L${j1x.toFixed(1)},${j1y.toFixed(1)} L${j2x.toFixed(1)},${j2y.toFixed(1)} L${x2},${y2}`;
  return (
    <g opacity={opacity} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={d} stroke="#28BFFF" strokeWidth="7" opacity="0.38" />
      <path d={d} stroke="#7CE8FF" strokeWidth="3.6" opacity="0.82" />
      <path d={d} stroke="#FFFFFF" strokeWidth="1.6" />
      {/* Fork spark branch */}
      <path d={`M${j1x.toFixed(1)},${j1y.toFixed(1)} L${(j1x + 14).toFixed(1)},${(j1y + 18).toFixed(1)}`} stroke="#7CE8FF" strokeWidth="1.5" opacity="0.8" />
      <circle cx={x2} cy={y2} r="4.5" fill="#EBFBFF" opacity="0.95" />
    </g>
  );
};

export const Shot57ElectricPitLayer: React.FC<Props> = ({
  idPrefix, frame, layerHero, layerSupport, layerFx, layerBackdrop,
}) => {
  const t = frame.localTimeSec;
  return (
    <g>
      {layerBackdrop && (
        <g>
          <defs>
            <linearGradient id={`${idPrefix}-pit-wall`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5C452E" />
              <stop offset="48%" stopColor="#3A2B1C" />
              <stop offset="100%" stopColor="#1A120B" />
            </linearGradient>
            <radialGradient id={`${idPrefix}-gas-mist`} cx="50%" cy="62%" r="54%">
              <stop offset="0%" stopColor="#D6FFF0" stopOpacity="0.58" />
              <stop offset="62%" stopColor="#7AD6B4" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#429E7D" stopOpacity="0" />
            </radialGradient>
          </defs>
          <FarForestCanopyWall25D idPrefix={idPrefix} scrollX={26} showOpening={false} />
          <SideArenaTree25D x={48} y={248} scale={1.08} variant="deep" />
          <SideArenaTree25D x={646} y={252} scale={1.12} variant="pine" flip />
          <path d="M-160,192 L248,226 L160,308 L-160,308 Z" fill="#468236" stroke="#1E4016" strokeWidth="1.6" />
          <path d="M482,216 L860,198 L860,312 L528,312 Z" fill="#3B732D" stroke="#1A3813" strokeWidth="1.6" />
          {/* Layered 2.5D geological earthen pit bowl strata & overhanging roots */}
          <polygon points="-160,248 214,226 520,226 860,248 860,412 -160,412" fill={`url(#${idPrefix}-pit-wall)`} />
          <path d="M-160,282 Q160,264 340,276 Q540,260 860,286 L860,300 Q540,274 340,290 Q160,278 -160,296 Z" fill="#2A1D12" opacity="0.72" />
          <path d="M-160,248 Q120,226 226,232 Q346,248 486,230 Q650,218 860,248 L860,264 Q640,236 486,248 Q340,264 226,248 Q110,244 -160,266 Z" fill="#5D8A3E" />
          {/* Exposed hanging oak roots gripping the earthen pit rim */}
          <g fill="none" stroke="#362314" strokeWidth="2.8" strokeLinecap="round">
            <path d="M168,246 Q178,266 170,282" />
            <path d="M236,244 Q244,264 252,276" />
            <path d="M488,242 Q480,264 490,278" />
            <path d="M542,248 Q530,268 538,284" />
          </g>
          <ellipse cx="348" cy="340" rx="284" ry="56" fill="#212E1F" stroke="#111A10" strokeWidth="1.6" />
          <MossyBoulder25D x={122} y={254} scale={0.78} />
          <MossyBoulder25D x={576} y={256} scale={0.82} flip />
        </g>
      )}

      {layerSupport && (
        <g>
          {Array.from({ length: 24 }).map((_, i) => {
            const ang = t * 2.2 + (i / 24) * Math.PI * 2;
            const r = 46 + (i % 4) * 34 - frame.swarmDive * 18;
            const bx = 338 + Math.cos(ang) * r * 1.45;
            const by = 112 + frame.swarmDive * 68 + Math.sin(ang) * 36 + (i % 3) * 14;
            return (
              <IridescentButterflyMuttProp
                key={i}
                x={bx}
                y={by}
                scale={0.48 + (i % 3) * 0.14}
                flapPhase={t * 22 + i}
                hueIndex={i}
                rotateDeg={Math.sin(ang) * 28}
                electric={i % 2 === 0}
              />
            );
          })}
          <GasPlantPitProps25D x={212} y={328} scale={0.98} ventPulse={0.65 + Math.sin(t * 2.4) * 0.35} idPrefix={`${idPrefix}-gp1`} />
          <GasPlantPitProps25D x={474} y={326} scale={1.06} ventPulse={0.75 + Math.cos(t * 2.8) * 0.25} idPrefix={`${idPrefix}-gp2`} />
        </g>
      )}

      {layerHero && (
        <g transform={`translate(${frame.hayX.toFixed(1)}, ${frame.hayY.toFixed(1)})`}>
          <ellipse cx="0" cy="4" rx="28" ry="6" fill="#0B140C" opacity="0.58" />
          <g transform={`translate(0, ${(frame.hayCrouch * 12).toFixed(1)}) scale(1, ${(1 - frame.hayCrouch * 0.08).toFixed(2)})`}>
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
                headTiltDeg: frame.hayCrouch > 0.5 ? -14 : 8,
                armPose: "raised",
                eyeState: "squint",
                mouthShape: frame.shockPulse > 0.7 ? "open-o" : "grit",
              }}
            />
          </g>
          {/* Jagged multi-forked high-voltage arcs snapping directly onto Haymitch */}
          {frame.shockPulse > 0.22 && (
            <g>
              <ElectricBolt x1={-64} y1={-136} x2={-14} y2={-64} seed={t * 9 + 1} opacity={Math.min(1, frame.shockPulse * 0.95)} />
              <ElectricBolt x1={58} y1={-142} x2={16} y2={-78} seed={t * 11 + 3} opacity={Math.min(1, frame.shockPulse * 0.95)} />
              <ElectricBolt x1={-18} y1={-118} x2={26} y2={-48} seed={t * 13 + 7} opacity={Math.min(0.95, frame.shockPulse * 0.85)} />
            </g>
          )}
        </g>
      )}

      {layerFx && (
        <g pointerEvents="none">
          <ellipse
            cx="346"
            cy="318"
            rx={220}
            ry={64 * Math.min(1.3, frame.gasDensity)}
            fill={`url(#${idPrefix}-gas-mist)`}
            opacity={Math.min(0.86, frame.gasDensity * 0.65)}
          />
          <GasPlantPitProps25D x={122} y={386} scale={1.18} ventPulse={0.8 + Math.sin(t * 3.1) * 0.2} idPrefix={`${idPrefix}-gp3`} />
          <GasPlantPitProps25D x={582} y={390} scale={1.14} ventPulse={0.8 + Math.cos(t * 2.6) * 0.2} idPrefix={`${idPrefix}-gp4`} />
          <IridescentButterflyMuttProp x={604} y={92 + Math.sin(t * 3) * 14} scale={1.38} flapPhase={t * 24} hueIndex={2} rotateDeg={-32} electric />
          <WoodlandFernCluster25D x={24} y={394} scale={0.94} swayDeg={Math.sin(t * 2) * 3} />
        </g>
      )}
    </g>
  );
};
