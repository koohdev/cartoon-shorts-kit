import React from "react";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { type Shot7FrameState } from "../../logic/sotrShot7State";
import { type CutoutEyeState, type CutoutMouthShape } from "../system/types";
import { PRESIDENT_SNOW_RIG_DEF } from "./sotrCapitolCast";

interface Shot7BroadcastScreenProps {
  idPrefix: string;
  frame: Shot7FrameState;
}

const SNOW_MONO_DEF = {
  ...PRESIDENT_SNOW_RIG_DEF,
  palette: {
    ...PRESIDENT_SNOW_RIG_DEF.palette,
    skinLit: "#DCE4EC",
    skinMid: "#B6C2CC",
    skinShadow: "#697785",
    suitLit: "#3A4450",
    suitMid: "#242C36",
    suitShadow: "#11161C",
    hair: "#EDF2F7",
    hairHighlight: "#FFFFFF",
    eyeIris: "#567085",
    rimLight: "#CBE8FF",
  },
};

const SnowProjection: React.FC<{
  idPrefix: string;
  mouthShape: CutoutMouthShape;
  eyeState: CutoutEyeState;
  headTiltDeg: number;
}> = ({ idPrefix, mouthShape, eyeState, headTiltDeg }) => (
  <CharacterRig
    characterId="magneto"
    definitionOverride={SNOW_MONO_DEF}
    pose="center"
    side="left"
    x={0}
    y={0}
    scale={1.85}
    animate={false}
    hearthGlow={false}
    idPrefix={idPrefix}
    frameOverride={{
      ...NEUTRAL_CUTOUT_FRAME,
      eyeState,
      mouthShape,
      headTiltDeg,
    }}
  />
);

/**
 * Reusable riveted rusted-iron outdoor broadcast wall screen projecting Snow's stern talking face
 * with PA megaphone horn speakers, hanging cables, CRT scanlines, and rolling static bars.
 */
export const Shot7BroadcastWallScreenProp: React.FC<{
  idPrefix: string;
  staticFlicker?: number;
  scanOffsetY?: number;
  scale?: number;
  mouthShape?: CutoutMouthShape;
  eyeState?: CutoutEyeState;
  headTiltDeg?: number;
}> = ({
  idPrefix,
  staticFlicker = 0.25,
  scanOffsetY = 48,
  scale = 1,
  mouthShape = "open",
  eyeState = "angry",
  headTiltDeg = 0,
}) => {
  const clipId = `${idPrefix}-scr-clip`;
  const glowOpacity = (0.28 + staticFlicker * 0.26).toFixed(2);

  return (
    <g transform={`scale(${scale})`}>
      <defs>
        <clipPath id={clipId}>
          <rect x="-132" y="-70" width="264" height="140" rx="4" />
        </clipPath>
        <linearGradient id={`${idPrefix}-iron`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5C504A" />
          <stop offset="50%" stopColor="#332D2B" />
          <stop offset="100%" stopColor="#1B1716" />
        </linearGradient>
        <radialGradient id={`${idPrefix}-crt`} cx="50%" cy="46%" r="62%">
          <stop offset="0%" stopColor="#BFD9EE" />
          <stop offset="55%" stopColor="#6D8CA6" />
          <stop offset="100%" stopColor="#263645" />
        </radialGradient>
        <linearGradient id={`${idPrefix}-spill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9EC8EB" stopOpacity={glowOpacity} />
          <stop offset="100%" stopColor="#9EC8EB" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Drooping heavy black rubber power cables anchored to brick wall */}
      <path d="M-142,26 Q-168,80 -148,142" fill="none" stroke="#151417" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M-128,74 Q-92,102 -78,148" fill="none" stroke="#1A191C" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M142,22 Q170,74 152,140" fill="none" stroke="#151417" strokeWidth="4.2" strokeLinecap="round" />

      {/* Outer ambient CRT glow halo bleeding onto District 12 bricks */}
      <rect x="-148" y="-86" width="296" height="172" rx="10" fill="#89B8DE" opacity={(0.12 + staticFlicker * 0.14).toFixed(2)} />

      {/* Twin flared PA megaphone speaker horns bolted to top corners */}
      {[-114, 114].map((sx, idx) => (
        <g key={sx} transform={`translate(${sx}, -82) rotate(${idx === 0 ? -18 : 18})`}>
          <rect x="-6" y="0" width="12" height="10" fill="#3B3533" stroke="#141110" strokeWidth="1" />
          <polygon
            points="-12,-14 12,-14 6,0 -6,0"
            fill="#5C534E"
            stroke="#1A1514"
            strokeWidth="1.2"
          />
          <ellipse cx="0" cy="-14" rx="12" ry="3.5" fill="#1F1B1A" stroke="#756860" strokeWidth="1" />
        </g>
      ))}

      {/* Heavy riveted rusted-iron screen housing bezel */}
      <rect
        x="-144"
        y="-80"
        width="288"
        height="160"
        rx="6"
        fill={`url(#${idPrefix}-iron)`}
        stroke="#120E0D"
        strokeWidth="2.4"
      />
      {/* Corner rivets & rust drips */}
      {[-134, -90, -45, 0, 45, 90, 134].map((rx) => (
        <React.Fragment key={rx}>
          <circle cx={rx} cy="-74" r="2" fill="#7D6C62" stroke="#1C1614" strokeWidth="0.6" />
          <circle cx={rx} cy="74" r="2" fill="#7D6C62" stroke="#1C1614" strokeWidth="0.6" />
        </React.Fragment>
      ))}
      <rect x="-94" y="78" width="6" height="16" fill="#6E3B27" opacity="0.55" />
      <rect x="64" y="78" width="8" height="22" fill="#6E3B27" opacity="0.48" />

      {/* Warm caged corner floodlight bulbs */}
      {[-136, 136].map((lx) => (
        <g key={lx} transform={`translate(${lx}, -78)`}>
          <circle r="5" fill="#FFE09E" stroke="#362412" strokeWidth="1.1" />
          <circle r="11" fill="#FFBE5C" opacity="0.22" />
        </g>
      ))}

      {/* ==================== CLIPPED CRT PROJECTION CONTENT ==================== */}
      <g clipPath={`url(#${clipId})`}>
        {/* Cool desaturated Panem broadcast backdrop */}
        <rect x="-132" y="-70" width="264" height="140" fill={`url(#${idPrefix}-crt)`} />
        <rect x="-86" y="-70" width="172" height="140" fill="#465E75" opacity="0.42" />

        {/* Subtle Panem "50" watermark behind Snow's head */}
        <circle cx="0" cy="-22" r="36" fill="none" stroke="#DCEEFF" strokeWidth="2" opacity="0.22" />
        <text
          x="0"
          y="-13"
          textAnchor="middle"
          fill="#DCEEFF"
          fontSize="24"
          fontWeight="800"
          opacity="0.16"
          fontFamily="'Plus Jakarta Sans', sans-serif"
        >
          50
        </text>

        {/* Huge stern talking close-up projection of President Snow */}
        <g transform="translate(0, 128)">
          <SnowProjection
            idPrefix={`${idPrefix}-snow-proj`}
            mouthShape={mouthShape}
            eyeState={eyeState}
            headTiltDeg={headTiltDeg}
          />
        </g>

        {/* Broadcast header bar: LIVE · PANEM BROADCAST */}
        <rect x="-132" y="-70" width="264" height="16" fill="#15202B" fillOpacity="0.86" />
        <circle cx="-118" cy="-62" r="3" fill="#FF4238" opacity={(0.65 + (1 - staticFlicker) * 0.35).toFixed(2)} />
        <text
          x="-110"
          y="-59"
          fill="#EBF5FF"
          fontSize="7.4"
          fontWeight="800"
          letterSpacing="1.2"
          fontFamily="'Plus Jakarta Sans', sans-serif"
        >
          LIVE · PANEM BROADCAST
        </text>
        <text
          x="122"
          y="-59"
          textAnchor="end"
          fill="#A9C6DE"
          fontSize="7"
          fontWeight="700"
          letterSpacing="1"
          fontFamily="'Plus Jakarta Sans', sans-serif"
        >
          CH-12 · 50TH
        </text>

        {/* Lower-third ticker strip */}
        <rect x="-132" y="50" width="264" height="20" fill="#0F1821" fillOpacity="0.86" />
        <line x1="-132" y1="50" x2="132" y2="50" stroke="#A6CBE6" strokeWidth="1" opacity="0.58" />
        <text
          x="0"
          y="63"
          textAnchor="middle"
          fill="#E8F3FC"
          fontSize="7.8"
          fontWeight="800"
          letterSpacing="1.5"
          fontFamily="'Plus Jakarta Sans', sans-serif"
        >
          THE SECOND QUARTER QUELL
        </text>

        {/* Horizontal CRT scanlines */}
        {Array.from({ length: 24 }).map((_, i) => (
          <line
            key={i}
            x1="-132"
            y1={-68 + i * 6}
            x2="132"
            y2={-68 + i * 6}
            stroke="#0A141E"
            strokeWidth="1.2"
            opacity="0.22"
          />
        ))}

        {/* Rolling phosphor interference bar + horizontal static glitches */}
        <rect
          x="-132"
          y={-70 + scanOffsetY}
          width="264"
          height="14"
          fill="#E8F6FF"
          opacity={(0.08 + staticFlicker * 0.22).toFixed(2)}
        />
        <line
          x1="-132"
          y1={-66 + scanOffsetY}
          x2="132"
          y2={-66 + scanOffsetY}
          stroke="#FFFFFF"
          strokeWidth="1.4"
          opacity={(0.22 + staticFlicker * 0.45).toFixed(2)}
        />
        {staticFlicker > 0.35 && (
          <rect
            x="-132"
            y={-42 + ((scanOffsetY * 2) % 90)}
            width="264"
            height="3"
            fill="#FFFFFF"
            opacity={(staticFlicker * 0.36).toFixed(2)}
          />
        )}

        {/* Diagonal glass screen sheen */}
        <polygon points="-132,-70 -56,-70 -106,70 -132,70" fill="#FFFFFF" opacity="0.06" />
      </g>

      {/* Soft light beam falling across crowd heads directly below screen */}
      <polygon points="-126,80 126,80 198,162 -198,162" fill={`url(#${idPrefix}-spill)`} pointerEvents="none" />
    </g>
  );
};

export const Shot7BroadcastScreen: React.FC<Shot7BroadcastScreenProps> = ({ idPrefix, frame }) => (
  <g transform="translate(343, 116)">
    <Shot7BroadcastWallScreenProp
      idPrefix={idPrefix}
      staticFlicker={frame.staticFlicker}
      scanOffsetY={frame.scanOffsetY}
      mouthShape={frame.snowMouthShape}
      eyeState={frame.snowEyeState}
      headTiltDeg={frame.snowHeadTiltDeg}
      scale={1}
    />
  </g>
);
