import React from "react";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { type Shot6FrameState } from "../../logic/sotrShot6State";
import { CAPITOL_CAMERAMAN_RIG_DEF, PRESIDENT_SNOW_RIG_DEF } from "./sotrCapitolCast";

interface Shot6SnowProps {
  idPrefix: string;
  frame: Shot6FrameState;
}

interface Shot6CrewProps {
  idPrefix: string;
  frame: Shot6FrameState;
}

interface Shot6FgProps {
  idPrefix: string;
  frame: Shot6FrameState;
  showMics: boolean;
  showFlares: boolean;
}

const StaticCrewRig = React.memo<{ side: "left" | "right"; idPrefix: string }>(
  ({ side, idPrefix }) => (
    <CharacterRig
      characterId="beetee"
      definitionOverride={CAPITOL_CAMERAMAN_RIG_DEF}
      pose="center"
      side={side}
      x={0}
      y={0}
      scale={0.78}
      animate={false}
      idPrefix={idPrefix}
      frameOverride={{
        ...NEUTRAL_CUTOUT_FRAME,
        armPose: "down",
        leftArmAngleDelta: side === "left" ? 28 : -10,
        rightArmAngleDelta: side === "left" ? 10 : -28,
      }}
    />
  )
);
StaticCrewRig.displayName = "StaticCrewRig";

const StaticSnowRig = React.memo<{ idPrefix: string }>(({ idPrefix }) => (
  <CharacterRig
    characterId="magneto"
    definitionOverride={PRESIDENT_SNOW_RIG_DEF}
    pose="center"
    side="left"
    x={0}
    y={0}
    scale={1.36}
    animate={false}
    idPrefix={idPrefix}
    frameOverride={{
      ...NEUTRAL_CUTOUT_FRAME,
      eyeState: "neutral",
      mouthShape: "closed",
      armPose: "down",
      leftArmAngleDelta: 24,
      rightArmAngleDelta: -28,
    }}
  />
));
StaticSnowRig.displayName = "StaticSnowRig";

/**
 * Vintage Capitol Brass Ribbon Microphone Grille with dual shock rings & stand.
 */
export const VintageBrassMic: React.FC<{ idPrefix: string; scale?: number; tiltDeg?: number }> = ({
  idPrefix,
  scale = 1,
  tiltDeg = 0,
}) => (
  <g transform={`scale(${scale}) rotate(${tiltDeg})`}>
    <defs>
      <linearGradient id={`${idPrefix}-br`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFF0B8" />
        <stop offset="48%" stopColor="#C9963A" />
        <stop offset="100%" stopColor="#694612" />
      </linearGradient>
    </defs>
    {/* Heavy stand mast */}
    <rect x="-2.4" y="14" width="4.8" height="72" rx="1.5" fill="#2A201A" stroke="#0E0A08" strokeWidth="1" />
    {/* U-yoke brass gimbal mount */}
    <path d="M-15,0 C-15,16 15,16 15,0" fill="none" stroke={`url(#${idPrefix}-br)`} strokeWidth="2.8" />
    <circle cx="-15" cy="0" r="2.4" fill={`url(#${idPrefix}-br)`} />
    <circle cx="15" cy="0" r="2.4" fill={`url(#${idPrefix}-br)`} />
    {/* Sculpted pill-shaped vintage ribbon mic capsule */}
    <rect x="-10" y="-20" width="20" height="32" rx="10" fill={`url(#${idPrefix}-br)`} stroke="#362208" strokeWidth="1.2" />
    <rect x="-7.4" y="-16" width="14.8" height="24" rx="7.4" fill="#2A1D12" />
    {/* Horizontal acoustic brass grille louvers */}
    {[-11, -7, -3, 1, 5].map((gy) => (
      <line key={gy} x1="-6.8" y1={gy} x2="6.8" y2={gy} stroke={`url(#${idPrefix}-br)`} strokeWidth="1.35" />
    ))}
    {/* Subtle vertical metallic glint */}
    <line x1="-4.5" y1="-16" x2="-4.5" y2="8" stroke="#FFF4CC" strokeWidth="0.9" opacity="0.48" />
  </g>
);

/**
 * Sculpted vintage Art Deco 3-lens turret Capitol live-TV broadcast studio camera
 * on a pneumatic wheeled tripod dolly (shared between Shot 6 stage and Library preview).
 */
export const CapitolStudioCameraRig: React.FC<{
  idPrefix: string;
  dir: 1 | -1;
  tiltDeg?: number;
}> = ({ idPrefix, dir, tiltDeg = -10 }) => (
  <g transform={`scale(${dir}, 1)`}>
    <defs>
      <linearGradient id={`${idPrefix}-cam-body`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#4A414A" />
        <stop offset="45%" stopColor="#2A232C" />
        <stop offset="100%" stopColor="#141016" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-cam-brass`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFF0B8" />
        <stop offset="50%" stopColor="#C9963A" />
        <stop offset="100%" stopColor="#694612" />
      </linearGradient>
      <radialGradient id={`${idPrefix}-cam-lens`} cx="35%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#D6F0FF" />
        <stop offset="45%" stopColor="#3B82B8" />
        <stop offset="100%" stopColor="#0D1F33" />
      </radialGradient>
    </defs>

    {/* Coiled broadcast cable descending to floor */}
    <path
      d="M-8,-40 C-18,-26 -6,-18 -14,-4"
      fill="none"
      stroke="#141014"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    {/* Heavy triangular pneumatic dolly spreader base */}
    <polygon points="-28,-1 28,-1 0,-8" fill="#231D22" stroke="#0C080A" strokeWidth="1.2" />
    <rect x="-24" y="-5" width="48" height="3.2" rx="1" fill="#3B3138" />
    {/* Dual-ring rubber-tired dolly casters with brass hubs */}
    {[-22, 22].map((wx) => (
      <g key={wx} transform={`translate(${wx}, 1)`}>
        <circle r="5.6" fill="#161318" stroke="#09070A" strokeWidth="1" />
        <circle r="3.4" fill="#2A242B" stroke={`url(#${idPrefix}-cam-brass)`} strokeWidth="1" />
        <circle r="1.4" fill="#E6BC5A" />
      </g>
    ))}
    {/* Telescoping dual-tube tripod legs with brass locking collars */}
    <line x1="-18" y1="-3" x2="-3" y2="-44" stroke="#473E45" strokeWidth="3.8" />
    <line x1="-18" y1="-3" x2="-3" y2="-44" stroke="#786A75" strokeWidth="1" opacity="0.6" />
    <line x1="18" y1="-3" x2="3" y2="-44" stroke="#362E35" strokeWidth="3.8" />
    <line x1="0" y1="-6" x2="0" y2="-44" stroke="#241E23" strokeWidth="2.8" />
    <rect x="-13" y="-22" width="6" height="3" rx="0.8" fill={`url(#${idPrefix}-cam-brass)`} />
    <rect x="7" y="-22" width="6" height="3" rx="0.8" fill={`url(#${idPrefix}-cam-brass)`} />

    {/* Sculpted brass pan-tilt fluid head & panning arm */}
    <rect x="-8" y="-48" width="16" height="7" rx="1.6" fill={`url(#${idPrefix}-cam-brass)`} stroke="#2E1C07" strokeWidth="0.9" />
    <line x1="-7" y1="-44" x2="-24" y2="-36" stroke="#B88B36" strokeWidth="2.2" strokeLinecap="round" />
    <rect x="-28" y="-38" width="6" height="3.2" rx="1.5" fill="#1A161A" />

    {/* Multi-depth sculpted vintage broadcast turret camera body */}
    <g transform={`translate(0, -56) rotate(${tiltDeg})`}>
      {/* Rear CRT viewfinder hood & subtle blue phosphor screen */}
      <polygon points="-24,-6 -13,-8 -13,6 -24,4" fill="#1D181E" stroke="#7D6234" strokeWidth="1" />
      <rect x="-25" y="-5" width="3" height="8" rx="1" fill="#4C7EA6" opacity="0.7" />
      {/* Top carrying handle */}
      <path d="M-8,-14 L-6,-19 L8,-19 L10,-14" fill="none" stroke={`url(#${idPrefix}-cam-brass)`} strokeWidth="2.2" strokeLinejoin="round" />
      {/* Curved beveled main camera housing */}
      <path
        d="M-15,-11 Q-15,-14 -11,-14 L12,-14 Q16,-14 16,-10 L16,8 Q16,12 12,12 L-11,12 Q-15,12 -15,8 Z"
        fill={`url(#${idPrefix}-cam-body)`}
        stroke={`url(#${idPrefix}-cam-brass)`}
        strokeWidth="1.5"
      />
      {/* Gold Art Deco horizontal trim & recessed cooling louvers */}
      <line x1="-13" y1="-6" x2="13" y2="-6" stroke={`url(#${idPrefix}-cam-brass)`} strokeWidth="1.1" opacity="0.82" />
      {[-10, -6, -2, 2].map((lx) => (
        <line key={lx} x1={lx} y1="-1" x2={lx} y2="7" stroke="#110E12" strokeWidth="1.6" />
      ))}
      <circle cx="9" cy="3" r="3" fill="#2E262E" stroke="#C9963A" strokeWidth="0.9" />
      {/* Side turret faceplate disc */}
      <ellipse cx="16.5" cy="-1" rx="3.4" ry="11.5" fill="#3D343D" stroke={`url(#${idPrefix}-cam-brass)`} strokeWidth="1.2" />
      {/* Secondary upper turret lens */}
      <rect x="17" y="-10" width="6" height="4.5" rx="1" fill="#262028" stroke="#9C7A3C" strokeWidth="0.8" />
      <ellipse cx="23" cy="-7.7" rx="1.6" ry="2.2" fill={`url(#${idPrefix}-cam-lens)`} />
      {/* Primary stepped telephoto lens barrel & sun hood */}
      <rect x="17" y="-5" width="9" height="8" rx="1" fill="#1F1A20" stroke="#C9963A" strokeWidth="1" />
      <polygon points="26,-5 31,-7.2 31,5.2 26,3" fill="#151217" stroke="#C9963A" strokeWidth="0.9" />
      <ellipse cx="31" cy="-1" rx="2.2" ry="5.8" fill={`url(#${idPrefix}-cam-lens)`} stroke="#0A090C" strokeWidth="0.8" />
      <circle cx="30.8" cy="-2.8" r="1.4" fill="#FFFFFF" opacity="0.85" />
      {/* Lower turret wide-angle lens */}
      <rect x="17" y="4" width="5" height="4" rx="1" fill="#262028" stroke="#9C7A3C" strokeWidth="0.8" />
      <ellipse cx="22" cy="6" rx="1.4" ry="1.8" fill={`url(#${idPrefix}-cam-lens)`} />
      {/* Recessed glowing red ON-AIR tally dome with brass bezel */}
      <rect x="-4" y="-16" width="8" height="2.4" rx="1" fill={`url(#${idPrefix}-cam-brass)`} />
      <path d="M-3,-16 A3,3 0 0,1 3,-16 Z" fill="#FF3A30" />
      <circle cx="0" cy="-17.5" r="7" fill="#FF3A30" opacity="0.28" />
    </g>
  </g>
);

/**
 * Layer 3 — Grounded, stationary uniformed Capitol cameramen operating sculpted 3-lens
 * turret studio cameras on wheeled dollies (no awkward sliding across the carpet).
 */
export const Shot6CameraCrew: React.FC<Shot6CrewProps> = ({ idPrefix, frame }) => {
  const crewPositions = [
    { x: 112, y: 342, side: "left" as const, dir: 1 as const },
    { x: 574, y: 342, side: "right" as const, dir: -1 as const },
  ];
  const lensPan = -10 + frame.boomTiltDeg * 0.7;

  return (
    <g>
      {crewPositions.map((c, idx) => (
        <g key={idx} transform={`translate(${c.x}, ${c.y})`}>
          <StaticCrewRig side={c.side} idPrefix={`${idPrefix}-cr-${idx}`} />

          {/* Sculpted Vintage Studio Camera on Pneumatic Dolly */}
          <g transform={`translate(${c.dir * 44}, 0)`}>
            <CapitolStudioCameraRig idPrefix={`${idPrefix}-cam-${idx}`} dir={c.dir} tiltDeg={lensPan} />
          </g>

          {/* Overhead Telescoping Microphone Boom gently tracking Snow */}
          <g transform={`translate(${c.dir * -8}, -78) rotate(${c.dir * (-16 + frame.boomTiltDeg * 0.6)})`}>
            <line x1="0" y1="0" x2={c.dir * 124} y2="0" stroke="#2A2426" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="0" y1="0" x2={c.dir * 124} y2="0" stroke="#C9963A" strokeWidth="0.9" opacity="0.7" />
            <ellipse cx={c.dir * 126} cy="5" rx="7" ry="4" fill="#1E1C20" stroke="#6E5934" strokeWidth="0.9" />
          </g>
        </g>
      ))}
    </g>
  );
};

/**
 * Layer 2 — President Coriolanus Snow standing calmly behind the carved dark podium
 * draped in gold-tasseled crimson velvet, turning the stiff Quarter Quell card cleanly.
 */
export const Shot6PresidentSnowHero: React.FC<Shot6SnowProps> = ({ idPrefix, frame }) => {
  // Stiff card pivots smoothly open to face camera as Snow reads without blinking
  const cardFlipScale = Math.max(0.28, 0.35 + frame.cardTurnProgress * 0.65);
  const cardLift = frame.cardTurnProgress * 12;

  return (
    <g transform="translate(343, 304)">
      <defs>
        <linearGradient id={`${idPrefix}-pod-wood`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1B0D09" />
          <stop offset="32%" stopColor="#4A261C" />
          <stop offset="68%" stopColor="#331811" />
          <stop offset="100%" stopColor="#140906" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-pod-velvet`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#380915" />
          <stop offset="48%" stopColor="#7D182F" />
          <stop offset="100%" stopColor="#2B0610" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-pod-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF0B8" />
          <stop offset="50%" stopColor="#D9A32A" />
          <stop offset="100%" stopColor="#694612" />
        </linearGradient>
      </defs>

      {/* President Snow full CharacterRig standing tall above podium desk */}
      <g transform="translate(0, -10)">
        <StaticSnowRig idPrefix={`${idPrefix}-snow`} />
      </g>

      {/* Stiff Cream Quarter Quell Card lifted cleanly above podium ledge (face, rose & '50TH GAMES' all unobstructed) */}
      <g
        transform={`translate(${38 + frame.cardTurnProgress * 10}, ${-74 - cardLift * 0.25}) rotate(${-6 + frame.cardTurnProgress * 6}) scale(${cardFlipScale}, 1)`}
      >
        <rect
          x="-21"
          y="-13"
          width="42"
          height="26"
          rx="1.4"
          fill="#F5EBD2"
          stroke="#694B1C"
          strokeWidth="1.2"
        />
        <rect x="-18" y="-10" width="36" height="20" fill="none" stroke="#C9963A" strokeWidth="0.7" />
        <text
          y="-1.5"
          textAnchor="middle"
          fill="#3B1A12"
          fontSize="6.8"
          fontWeight="800"
          letterSpacing="1.1"
          fontFamily="'Plus Jakarta Sans', sans-serif"
        >
          L
        </text>
        <text
          y="6.2"
          textAnchor="middle"
          fill="#5C3620"
          fontSize="3.4"
          fontWeight="700"
          letterSpacing="0.5"
          fontFamily="'Plus Jakarta Sans', sans-serif"
        >
          50TH GAMES
        </text>
      </g>

      {/* Carved Dark Mahogany Broadcast Podium draped in Gold-Tasseled Crimson Velvet */}
      <g transform="translate(0, 14)">
        <ellipse cx="0" cy="48" rx="74" ry="8" fill="#060204" opacity="0.65" />
        {/* Stepped dark podium carcass */}
        <polygon points="-58,-72 58,-72 68,44 -68,44" fill={`url(#${idPrefix}-pod-wood)`} stroke="#140805" strokeWidth="1.8" />
        <rect x="-74" y="40" width="148" height="10" rx="1.5" fill="#1C0C08" stroke="#0C0403" strokeWidth="1.4" />
        {/* Angled reading ledge */}
        <polygon points="-68,-78 68,-78 60,-68 -60,-68" fill="#522B20" stroke="#180A07" strokeWidth="1.6" />
        {/* Draped crimson velvet banner with gold scalloped fringe & Panem crest */}
        <polygon points="-46,-68 46,-68 42,24 0,34 -42,24" fill={`url(#${idPrefix}-pod-velvet)`} stroke={`url(#${idPrefix}-pod-gold)`} strokeWidth="2.2" />
        <path d="M-42,22 Q-21,30 0,32 Q21,30 42,22" fill="none" stroke={`url(#${idPrefix}-pod-gold)`} strokeWidth="3.2" strokeDasharray="3 2" />
        {/* Corner & center gold tassels */}
        {[{ x: -42, y: 24 }, { x: 0, y: 34 }, { x: 42, y: 24 }].map((t) => (
          <g key={t.x} transform={`translate(${t.x}, ${t.y})`}>
            <circle cy="2" r="2.2" fill={`url(#${idPrefix}-pod-gold)`} />
            <polygon points="-2.5,3.5 2.5,3.5 3.6,10 -3.6,10" fill="#D9A32A" stroke="#5C3B0C" strokeWidth="0.6" />
          </g>
        ))}
        {/* Embossed gold Capitol "50" crest */}
        <circle cx="0" cy="-24" r="19" fill="none" stroke={`url(#${idPrefix}-pod-gold)`} strokeWidth="2.4" />
        <circle cx="0" cy="-24" r="14.5" fill="#3B0B17" stroke="#FFE49E" strokeWidth="0.9" />
        <text
          y="-18.5"
          textAnchor="middle"
          fill="#FFE89E"
          fontSize="14.5"
          fontWeight="800"
          fontFamily="'Plus Jakarta Sans', sans-serif"
        >
          50
        </text>
      </g>
    </g>
  );
};

/**
 * Layer 1 — Foreground vintage brass microphone grilles framing Snow & flashing
 * starburst camera lens flares synchronized to `frame.flashBurst`.
 */
export const Shot6ForegroundMicsAndFlares: React.FC<Shot6FgProps> = ({
  idPrefix,
  frame,
  showMics,
  showFlares,
}) => {
  const flareCoords = [
    { x: 182, y: 182 }, // Left press balcony railing flashbulb
    { x: 504, y: 182 }, // Right press balcony railing flashbulb
    { x: 224, y: 120 }, // Upper-left press gallery strobe
  ];
  const activeFlare = flareCoords[frame.flashIndex] ?? flareCoords[0];
  const b = frame.flashBurst;

  return (
    <g>
      <defs>
        <radialGradient id={`${idPrefix}-flare-halo`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="22%" stopColor="#FFF0C4" stopOpacity="0.58" />
          <stop offset="56%" stopColor="#FFE18C" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#FFE18C" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${idPrefix}-flare-beam-h`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFF5D6" stopOpacity="0" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#FFF5D6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-flare-beam-v`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF5D6" stopOpacity="0" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#FFF5D6" stopOpacity="0" />
        </linearGradient>
      </defs>

      {showMics && (
        <g>
          <g transform="translate(268, 260)">
            <VintageBrassMic idPrefix={`${idPrefix}-ml`} scale={0.92} tiltDeg={12} />
          </g>
          <g transform="translate(418, 260)">
            <VintageBrassMic idPrefix={`${idPrefix}-mr`} scale={0.92} tiltDeg={-12} />
          </g>
        </g>
      )}

      {showFlares && b > 0.08 && (
        <g
          transform={`translate(${activeFlare.x}, ${activeFlare.y})`}
          opacity={Math.min(1, b)}
          pointerEvents="none"
        >
          {/* Soft atmospheric bulb bloom halo */}
          <circle r={66 * b} fill={`url(#${idPrefix}-flare-halo)`} />
          {/* Tapered anamorphic lens streak & starburst diamond rays */}
          <polygon
            points={`${-140 * b},0 0,${-4.2 * b} ${140 * b},0 0,${4.2 * b}`}
            fill={`url(#${idPrefix}-flare-beam-h)`}
          />
          <polygon
            points={`${-3.4 * b},0 0,${-78 * b} ${3.4 * b},0 0,${78 * b}`}
            fill={`url(#${idPrefix}-flare-beam-v)`}
          />
          <polygon
            points={`${-46 * b},${-46 * b} ${2.2 * b},${-2.2 * b} ${46 * b},${46 * b} ${-2.2 * b},${2.2 * b}`}
            fill="#FFEBB8"
            opacity="0.46"
          />
          <polygon
            points={`${-46 * b},${46 * b} ${-2.2 * b},${-2.2 * b} ${46 * b},${-46 * b} ${2.2 * b},${2.2 * b}`}
            fill="#FFEBB8"
            opacity="0.46"
          />
          <circle r={11 * b} fill="#FFFFFF" opacity="0.96" />
        </g>
      )}
    </g>
  );
};
