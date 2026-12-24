import React from "react";
import { type Shot8FrameState } from "../../logic/sotrShot8State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { type CutoutFrameState } from "../system/types";
import { CAPITOL_NPC_DEFS } from "../system/npcRoster";

interface Shot8PeacekeepersStageProps {
  idPrefix: string;
  frame: Shot8FrameState;
  showPeacekeepers: boolean;
  showStage: boolean;
}

const PK_BASE_X = [46, 174, 286, 400, 512, 640];

/**
 * Detailed wooden-stock rifle & steel baton held by white-armored Peacekeepers.
 */
export const PeacekeeperRifleProp: React.FC<{ shiftDeg?: number; mirror?: boolean }> = ({
  shiftDeg = 0,
  mirror = false,
}) => (
  <g transform={`scale(${mirror ? -1 : 1}, 1) rotate(${shiftDeg})`}>
    {/* Wood buttstock & forend */}
    <polygon points="-2,4 4,4 5,28 -3,30" fill="#4F3624" stroke="#18100A" strokeWidth="1.1" />
    {/* Matte steel receiver & long barrel */}
    <rect x="-2" y="-36" width="4.4" height="44" rx="1" fill="#323842" stroke="#101217" strokeWidth="1" />
    <line x1="0.8" y1="-35" x2="0.8" y2="6" stroke="#8592A3" strokeWidth="0.9" opacity="0.65" />
    {/* Steel bayonet/muzzle lug & strap */}
    <polygon points="0,-46 2.6,-36 -2.6,-36" fill="#C7D2DE" stroke="#222933" strokeWidth="0.8" />
    <rect x="-3.4" y="-8" width="7" height="3.2" rx="0.8" fill="#1C2026" />
  </g>
);

/**
 * Single rigid white-armored Peacekeeper using our studio-native CharacterRig.
 */
export const PeacekeeperGuard: React.FC<{
  x: number;
  y: number;
  scale?: number;
  idPrefix: string;
  rifleShiftDeg?: number;
  side?: "left" | "right";
  frameOverride?: Partial<CutoutFrameState>;
  hideRifle?: boolean;
}> = ({
  x,
  y,
  scale = 0.88,
  idPrefix,
  rifleShiftDeg = 0,
  side = "right",
  frameOverride,
  hideRifle = false,
}) => (
  <g transform={`translate(${x}, ${y})`}>
    {/* Soft grounded boot shadow across wooden planks */}
    <ellipse cx="0" cy="2" rx={19 * scale} ry={5 * scale} fill="#100D0B" opacity="0.52" />
    <CharacterRig
      characterId="katniss"
      definitionOverride={CAPITOL_NPC_DEFS.peacekeeper}
      pose="center"
      side={side}
      x={0}
      y={0}
      scale={scale}
      animate={false}
      hearthGlow={false}
      idPrefix={idPrefix}
      frameOverride={{
        ...NEUTRAL_CUTOUT_FRAME,
        eyeState: "angry",
        mouthShape: "closed",
        rightArmAngleDelta: side === "right" ? -10 - rifleShiftDeg * 0.4 : 4,
        leftArmAngleDelta: side === "left" ? 10 + rifleShiftDeg * 0.4 : -4,
        ...frameOverride,
      }}
    />
    {/* Held rifle/baton anchored cleanly outside shoulder so bayonet clears visor */}
    {!hideRifle && (
      <g transform={`translate(${side === "right" ? 19.5 * scale : -19.5 * scale}, ${-36 * scale}) scale(${scale})`}>
        <PeacekeeperRifleProp shiftDeg={rifleShiftDeg + (side === "right" ? 4.5 : -4.5)} mirror={side === "left"} />
      </g>
    )}
  </g>
);

/**
 * Layer 3 — Weathered wooden District 12 reaping stage deck, receding perspective planks,
 * riser fascia, brass stanchions, and line of 6 rigid white-armored Peacekeepers shifting formation.
 */
export const Shot8PeacekeepersStage: React.FC<Shot8PeacekeepersStageProps> = ({
  idPrefix,
  frame,
  showPeacekeepers,
  showStage,
}) => (
  <g>
    <defs>
      <linearGradient id={`${idPrefix}-deck`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#4A382B" />
        <stop offset="45%" stopColor="#664E3B" />
        <stop offset="100%" stopColor="#3B2B20" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-riser`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#38281D" />
        <stop offset="100%" stopColor="#1A120D" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-brass`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFE69A" />
        <stop offset="50%" stopColor="#C49134" />
        <stop offset="100%" stopColor="#61400F" />
      </linearGradient>
    </defs>

    {/* Elevated weathered wooden District 12 stage deck */}
    {showStage && (
      <g>
        {/* Back stage railing & brass stanchions */}
        <line x1="-140" y1="204" x2="826" y2="204" stroke="#2D2017" strokeWidth="5" />
        <line x1="-140" y1="202.5" x2="826" y2="202.5" stroke="#6E543E" strokeWidth="1.2" opacity="0.65" />
        {[-70, 62, 198, 343, 488, 624, 756].map((sx) => (
          <g key={sx} transform={`translate(${sx}, 228)`}>
            <rect x="-3" y="-30" width="6" height="32" fill="#2B1E16" stroke="#120C08" strokeWidth="1" />
            <circle cx="0" cy="-31" r="3.4" fill={`url(#${idPrefix}-brass)`} stroke="#362208" strokeWidth="0.7" />
          </g>
        ))}

        {/* Perspective wooden deck floor spanning wider than 16:9 frame for whip-pan */}
        <polygon
          points="-160,224 846,224 912,350 -226,350"
          fill={`url(#${idPrefix}-deck)`}
          stroke="#1C130D"
          strokeWidth="2.2"
        />
        {/* Horizontal plank seams & subtle weathered grain */}
        {[240, 258, 278, 300, 324].map((py, i) => (
          <line
            key={py}
            x1={-165 - i * 10}
            y1={py}
            x2={851 + i * 10}
            y2={py}
            stroke="#211610"
            strokeWidth="1.35"
            opacity="0.62"
          />
        ))}
        {/* Perspective vertical board joints converging toward center vanishing point */}
        {Array.from({ length: 18 }).map((_, i) => {
          const topX = -130 + i * 56;
          const botX = 343 + (topX - 343) * 1.48;
          return (
            <line
              key={i}
              x1={topX}
              y1="224"
              x2={botX}
              y2="350"
              stroke="#1C130D"
              strokeWidth="1.15"
              opacity="0.46"
            />
          );
        })}
        {/* Warm amber bounce reflections across deck behind bowl row */}
        <ellipse cx="186" cy="242" rx="68" ry="12" fill="#E8A246" opacity="0.16" />
        <ellipse cx="343" cy="242" rx="90" ry="13" fill="#E8A246" opacity="0.18" />
        <ellipse cx="502" cy="242" rx="68" ry="12" fill="#E8A246" opacity="0.16" />

        {/* Front wooden stage riser fascia & subtle nail heads */}
        <rect x="-226" y="348" width="1138" height="44" fill={`url(#${idPrefix}-riser)`} stroke="#140D09" strokeWidth="2" />
        <rect x="-226" y="348" width="1138" height="6" fill="#7D6048" opacity="0.6" />
        {Array.from({ length: 24 }).map((_, i) => (
          <circle key={i} cx={-180 + i * 46} cy="358" r="1.4" fill="#A68C64" opacity="0.6" />
        ))}
      </g>
    )}

    {/* Rigid line of 6 white-armored Peacekeepers shifting subtly into tighter formation */}
    {showPeacekeepers && (
      <g>
        {PK_BASE_X.map((bx, i) => {
          const dirToCenter = bx < 343 ? 1 : -1;
          const shiftX = dirToCenter * frame.pkFormationShift * (8 + (i === 0 || i === 5 ? 6 : 2));
          const stepBob = Math.abs(Math.sin(frame.pkFormationShift * Math.PI * 2 + i * 0.6)) * -1.8 * (1 - frame.pkFormationShift);
          const rifleShift = dirToCenter * (2 + Math.sin(frame.progress * Math.PI * 2 + i) * 3.5);
          return (
            <PeacekeeperGuard
              key={i}
              x={Number((bx + shiftX).toFixed(1))}
              y={Number((228 + stepBob).toFixed(1))}
              scale={0.80}
              side={bx < 343 ? "right" : "left"}
              rifleShiftDeg={Number(rifleShift.toFixed(2))}
              idPrefix={`${idPrefix}-pk-${i}`}
            />
          );
        })}
      </g>
    )}

    {/* Anxious distant crowd heads below front stage edge (styled caps, collars, ears — never flat ovals) */}
    <g opacity="0.92">
      {[-12, 54, 126, 202, 274, 348, 422, 496, 568, 636, 704].map((cx, idx) => {
        const bobY = Math.sin(frame.crowdMurmur * 1.4 + idx * 1.1) * 1.4;
        const coat = idx % 3 === 0 ? "#2D3138" : idx % 3 === 1 ? "#3D322B" : "#2E352B";
        const cap = idx % 2 === 0 ? "#1F2229" : "#3A2C22";
        return (
          <g key={cx} transform={`translate(${cx}, ${(388 + bobY).toFixed(1)})`}>
            <path d="M-21,12 C-21,2 -13,-3 0,-3 C13,-3 21,2 21,12 Z" fill={coat} stroke="#100D0C" strokeWidth="1.2" />
            <path d="M-7,-3 L0,2 L7,-3" fill="none" stroke="#181312" strokeWidth="1" opacity="0.7" />
            <circle cx="-8.5" cy="-9" r="2.2" fill="#B79274" stroke="#181210" strokeWidth="0.7" />
            <circle cx="8.5" cy="-9" r="2.2" fill="#B79274" stroke="#181210" strokeWidth="0.7" />
            <path d="M-9,-7 C-9,-18 9,-18 9,-7 Z" fill={cap} stroke="#100E0E" strokeWidth="1.1" />
            <path d="M-11,-7 L11,-7" stroke="#5E5248" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
          </g>
        );
      })}
    </g>
  </g>
);
