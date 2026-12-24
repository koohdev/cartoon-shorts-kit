import React from "react";
import { type Shot10FrameState } from "../../logic/sotrShot10State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { SeamClapboardShack } from "./Shot7SeamBackdrop";
import { DISTRICT_12_NPC_DEFS } from "./sotrDistrictNpcs";
import { SHOT10_DAWN_MINERS, type DawnMinerSpec } from "./sotrShot10Cast";

/** Exact shared window cutout polygon so timber wall & crooked frame align pixel-for-pixel. */
export const SHOT10_WIN_RECT = { x: 40, y: 44, w: 194, h: 212, cx: 137, cy: 150, tiltDeg: -1.4 };
export const SHOT10_WIN_CUTOUT_PATH = `M39,46 L233,41 L238,253 L44,258 Z`;

/**
 * Reusable standalone 2.5D Metal Miner Lunchbox prop (brushed tin dome + clasp + wire bail).
 */
export const MetalLunchboxProp: React.FC<{
  color?: string;
  scale?: number;
  tiltDeg?: number;
}> = ({ color = "#7D8B99", scale = 1, tiltDeg = 0 }) => (
  <g transform={`rotate(${tiltDeg}) scale(${scale})`}>
    {/* Rounded riveted metal pail body */}
    <rect x="-10" y="-4" width="20" height="12" rx="1.8" fill={color} stroke="#1B222A" strokeWidth="1.2" />
    {/* Domed lunchbox lid catching pale morning dawn light */}
    <path d="M-10.5,-4 C-10.5,-11.5 10.5,-11.5 10.5,-4 Z" fill="#A6B4C2" stroke="#1B222A" strokeWidth="1.15" />
    <line x1="-7" y1="-7.5" x2="6" y2="-7.5" stroke="#FFF1D0" strokeWidth="1.1" opacity="0.72" />
    {/* Side brass latch clasps */}
    <rect x="-6.5" y="-4.8" width="2.6" height="3.2" rx="0.4" fill="#D4A654" />
    <rect x="3.9" y="-4.8" width="2.6" height="3.2" rx="0.4" fill="#D4A654" />
    {/* Top wire carry handle */}
    <path d="M-4,-9.5 C-4,-15 4,-15 4,-9.5" fill="none" stroke="#222930" strokeWidth="1.4" />
    {/* Subtle embossed dent & rim gleam */}
    <line x1="-8" y1="6" x2="8" y2="6" stroke="#3B4552" strokeWidth="1.1" opacity="0.7" />
  </g>
);

/**
 * Reusable rigged District 12 early-shift miner trudging along a morning alley
 * carrying a metal lunchbox — uses the universal 2.5D CharacterRig (zero box/flat NPCs).
 */
export const DawnMinerActor: React.FC<{
  spec: DawnMinerSpec;
  idPrefix: string;
  x: number;
  y: number;
  walkPhase: number;
  facing: 1 | -1;
  silhouetteMode: boolean;
}> = ({ spec, idPrefix, x, y, walkPhase, facing, silhouetteMode }) => {
  const stepSin = Math.sin(walkPhase * Math.PI * 2);
  const stepCos = Math.cos(walkPhase * Math.PI * 2);
  const frameOverride = {
    ...NEUTRAL_CUTOUT_FRAME,
    bodyBounceY: -Math.abs(stepSin) * 1.9,
    bodyTiltDeg: facing * 3.8 + stepSin * 1.2,
    leftFootX: stepSin * 6.5,
    leftFootY: Math.min(0, -stepCos * 2.2),
    rightFootX: -stepSin * 6.5,
    rightFootY: Math.min(0, stepCos * 2.2),
    armPose: "down" as const,
    handSwap: "mitten" as const,
    leftArmAngleDelta: -stepSin * 16,
    rightArmAngleDelta: 12 + stepSin * 6,
    headTiltDeg: 3 + Math.sin(walkPhase * Math.PI * 2) * 1.5,
  };
  const handOffsetX = facing * 13 * spec.scale;
  const handOffsetY = -17 * spec.scale + frameOverride.bodyBounceY * spec.scale;

  return (
    <g>
      <CharacterRig
        characterId="beetee"
        definitionOverride={DISTRICT_12_NPC_DEFS[spec.defIndex]}
        pose="center"
        x={x}
        y={y}
        scale={spec.scale}
        side={facing === 1 ? "left" : "right"}
        facingOverride={facing}
        animate={false}
        silhouetteMode={silhouetteMode}
        hearthGlow={false}
        idPrefix={`${idPrefix}-${spec.id}`}
        frameOverride={frameOverride}
      />
      {/* Metal lunchbox swinging smoothly at miner's side */}
      <g transform={`translate(${(x + handOffsetX).toFixed(1)}, ${(y + handOffsetY).toFixed(1)})`}>
        <MetalLunchboxProp
          color={spec.lunchboxColor}
          scale={spec.scale * 0.78}
          tiltDeg={stepSin * 8}
        />
      </g>
      {/* Optional warm brass carbide helmet lamp glinting in dawn mist */}
      {spec.helmetLamp && (
        <g transform={`translate(${(x + facing * 3.5 * spec.scale).toFixed(1)}, ${(y - 68 * spec.scale + frameOverride.bodyBounceY * spec.scale).toFixed(1)})`}>
          <circle r={5 * spec.scale} fill="#FFE296" opacity="0.45" />
          <circle r={2 * spec.scale} fill="#FFF8D8" />
        </g>
      )}
    </g>
  );
};

interface Shot10SeamWindowProps {
  idPrefix: string;
  frame: Shot10FrameState;
  silhouetteMode: boolean;
}

/**
 * Layer 4 — Misty District 12 Seam alley seen through the crooked paned bedroom window:
 *   - Pale golden-peach morning glaze over the HDRI dawn sky
 *   - Appalachian ridge silhouettes & rising coal chimney smoke ribbons
 *   - Reused `SeamClapboardShack` houses lining the alley
 *   - 3 rigged District 12 miners trudging to the early shift with metal lunchboxes
 *   - Swaying wild weeds & dandelions right outside the lower sill
 */
export const Shot10SeamWindow: React.FC<Shot10SeamWindowProps> = ({
  idPrefix,
  frame,
  silhouetteMode,
}) => {
  const drift = frame.smokeDrift;

  return (
    <g>
      <defs>
        <clipPath id={`${idPrefix}-clip`}>
          <path d={SHOT10_WIN_CUTOUT_PATH} />
        </clipPath>
        <linearGradient id={`${idPrefix}-mist`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE0B5" stopOpacity="0.18" />
          <stop offset="52%" stopColor="#F0C7A8" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#5C626E" stopOpacity="0.52" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-wood`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#695A4C" />
          <stop offset="100%" stopColor="#382F29" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-rust`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8A5742" />
          <stop offset="100%" stopColor="#3D261D" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-alley-fog`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5CFA6" stopOpacity="0.0" />
          <stop offset="55%" stopColor="#D9C4B4" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#7C828C" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      <g clipPath={`url(#${idPrefix}-clip)`}>
        {/* Pale rose-amber dawn glaze unifying exterior over HdriSkyCanvas */}
        <rect x="34" y="38" width="212" height="226" fill={`url(#${idPrefix}-mist)`} />

        {/* Distant layered Appalachian ridges bathed in misty sunrise */}
        <path d="M28,154 Q88,122 146,138 T248,126 L248,266 L28,266 Z" fill="#6D7280" opacity="0.62" />
        <path d="M28,176 Q102,150 172,164 T248,152 L248,266 L28,266 Z" fill="#4E535E" opacity="0.78" />

        {/* Rising pale chimney smoke plumes drifting lazily across the morning sky */}
        <g pointerEvents="none" opacity="0.46">
          {[
            { bx: 84, by: 122, s: 0.72 },
            { bx: 158, by: 132, s: 0.65 },
            { bx: 214, by: 118, s: 0.78 },
          ].map((plume, idx) => (
            <g key={idx}>
              {[0, 1, 2, 3].map((p) => (
                <ellipse
                  key={p}
                  cx={plume.bx + drift * (0.35 + p * 0.18) + p * 10}
                  cy={plume.by - p * 14 - Math.sin(frame.dustPhase + p + idx) * 2.5}
                  rx={(11 + p * 8) * plume.s}
                  ry={(5 + p * 3.5) * plume.s}
                  fill="#F2E2D0"
                  opacity={(0.48 - p * 0.09).toFixed(2)}
                />
              ))}
            </g>
          ))}
        </g>

        {/* Neighboring District 12 Seam shacks (reusing Shot 7's 2.5D SeamClapboardShack!) */}
        <g transform="scale(0.66) translate(46, 178)">
          <SeamClapboardShack x={-4} y={40} w={86} h={84} tiltDeg={-1.2} idPrefix={idPrefix} litWindow />
          <SeamClapboardShack x={96} y={56} w={74} h={74} tiltDeg={1.4} idPrefix={idPrefix} flip />
          <SeamClapboardShack x={198} y={36} w={88} h={92} tiltDeg={-0.8} idPrefix={idPrefix} litWindow />
        </g>

        {/* Misty morning alleyway ground */}
        <rect x="28" y="218" width="222" height="48" fill="#463E3A" />
        <path d="M28,224 Q138,216 248,228 L248,266 L28,266 Z" fill="#59504A" opacity="0.65" />

        {/* Low morning fog veil softening shacks behind foreground miners */}
        <rect x="28" y="168" width="222" height="90" fill={`url(#${idPrefix}-alley-fog)`} />

        {/* Rigged District 12 Early-Shift Miners trudging past carrying metal lunchboxes */}
        {SHOT10_DAWN_MINERS.map((spec) => {
          const walkT = (frame.minerWalk + spec.phaseOffset) % 1;
          const curX = spec.startX + (spec.endX - spec.startX) * walkT;
          const facing: 1 | -1 = spec.endX >= spec.startX ? 1 : -1;
          return (
            <DawnMinerActor
              key={spec.id}
              spec={spec}
              idPrefix={`${idPrefix}-m`}
              x={curX}
              y={spec.y}
              walkPhase={walkT * 4.5}
              facing={facing}
              silhouetteMode={silhouetteMode}
            />
          );
        })}

        {/* Swaying wild grass tufts & dandelions along outdoor sill bank */}
        <g transform="translate(0, 256)">
          {[48, 66, 92, 118, 152, 178, 206, 224].map((wx, idx) => (
            <g
              key={wx}
              transform={`translate(${wx}, 0) rotate(${(frame.weedSwayDeg * (0.7 + (idx % 3) * 0.25)).toFixed(2)})`}
            >
              <path
                d={`M0,2 Q${idx % 2 === 0 ? -4 : 4},-12 ${idx % 2 === 0 ? -7 : 8},-22`}
                fill="none"
                stroke="#3A472C"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <path
                d={`M2,2 Q${idx % 2 === 0 ? 5 : -3},-9 ${idx % 2 === 0 ? 9 : -5},-17`}
                fill="none"
                stroke="#5A6E3C"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              {idx % 3 === 1 && (
                <circle cx={idx % 2 === 0 ? -7 : 8} cy="-23" r="2.2" fill="#F2CA46" />
              )}
            </g>
          ))}
        </g>

        {/* Diagonal frosted morning sunlight reflections across crooked panes */}
        <polygon points="50,42 104,40 62,258 38,258" fill="#FFF2D6" opacity="0.16" />
        <polygon points="164,42 188,41 142,256 122,256" fill="#FFE8BC" opacity="0.11" />
      </g>
    </g>
  );
};
