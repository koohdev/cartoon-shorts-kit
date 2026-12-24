import React from "react";
import { type Shot8FrameState } from "../../logic/sotrShot8State";

interface Shot8CrystalBowlsProps {
  idPrefix: string;
  frame: Shot8FrameState;
}

const BOWL_DEFS = [
  { id: "b1", x: 88, plaque: "BOYS · I", seed: 11, fill: "#EBF4FA", dir: 1, liftAmp: 11.5, speedMul: 1, phaseOff: 0.2 },
  { id: "b2", x: 258, plaque: "BOYS · II", seed: 29, fill: "#EBF4FA", dir: -1, liftAmp: 14.5, speedMul: 2, phaseOff: 1.9 },
  { id: "g1", x: 428, plaque: "GIRLS · I", seed: 47, fill: "#F3EEF7", dir: 1, liftAmp: 9.8, speedMul: 1.5, phaseOff: 3.4 },
  { id: "g2", x: 598, plaque: "GIRLS · II", seed: 63, fill: "#F3EEF7", dir: -1, liftAmp: 16.0, speedMul: 2.5, phaseOff: 4.8 },
] as const;

function seeded(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Single reusable oversized crystal reaping bowl on fluted marble & brass pedestal,
 * densely packed with folded white paper slips that rattle & lift in wind gusts.
 */
export const CrystalReapingBowl: React.FC<{
  idPrefix: string;
  plaque: string;
  seed: number;
  windGust: number;
  flutterPhase: number;
  slipDensity: number;
  rimGlintPhase: number;
  scale?: number;
  swirlDir?: number;
  liftAmp?: number;
  speedMul?: number;
  phaseOff?: number;
}> = ({
  idPrefix,
  plaque,
  seed,
  windGust,
  flutterPhase,
  slipDensity,
  rimGlintPhase,
  scale = 1,
  swirlDir = 1,
  liftAmp = 12,
  speedMul = 1,
  phaseOff = 0,
}) => {
  const slipCount = Math.max(26, Math.round(42 * Math.min(1.5, Math.max(0.5, slipDensity))));
  const glintShift = (rimGlintPhase - 0.5) * 32;

  return (
    <g transform={`scale(${scale})`}>
      <defs>
        <linearGradient id={`${idPrefix}-marble`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5C564E" />
          <stop offset="30%" stopColor="#B8B2A6" />
          <stop offset="68%" stopColor="#857E74" />
          <stop offset="100%" stopColor="#423E38" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-brass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF0B8" />
          <stop offset="48%" stopColor="#C99434" />
          <stop offset="100%" stopColor="#5E3E0D" />
        </linearGradient>
        <radialGradient id={`${idPrefix}-glass`} cx="32%" cy="28%" r="74%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.62" />
          <stop offset="38%" stopColor="#C8E6F7" stopOpacity="0.22" />
          <stop offset="76%" stopColor="#5F8FA8" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#1D3647" stopOpacity="0.58" />
        </radialGradient>
        <clipPath id={`${idPrefix}-bowl-clip`}>
          <ellipse cx="0" cy="-90" rx="48" ry="37" />
        </clipPath>
      </defs>

      {/* Soft grounded cast shadow across timber deck */}
      <ellipse cx="4" cy="4" rx="44" ry="8.5" fill="#0F0B08" opacity="0.54" />

      {/* Sculpted stepped marble plinth & fluted pedestal shaft (clearly visible below globe!) */}
      <rect x="-36" y="-8" width="72" height="10" rx="1.5" fill="#635D55" stroke="#24201C" strokeWidth="1.4" />
      <rect x="-29" y="-17" width="58" height="10" rx="1" fill="#8C857A" stroke="#24201C" strokeWidth="1.3" />
      <polygon points="-20,-50 20,-50 24,-17 -24,-17" fill={`url(#${idPrefix}-marble)`} stroke="#26221E" strokeWidth="1.4" />
      {/* Vertical classical flutes flanking engraved brass plaque */}
      {[-15, -10, 10, 15].map((fx) => (
        <line key={fx} x1={fx * 0.92} y1="-48" x2={fx * 1.04} y2="-19" stroke="#3D3933" strokeWidth="1.1" opacity="0.62" />
      ))}
      {/* Prominent brass nameplate plaque indicating double reaping slot */}
      <rect x="-24" y="-40" width="48" height="13" rx="1.6" fill={`url(#${idPrefix}-brass)`} stroke="#382408" strokeWidth="1.25" />
      <text
        x="0"
        y="-31"
        textAnchor="middle"
        fill="#241504"
        fontSize="6.8"
        fontWeight="800"
        letterSpacing="0.85"
        fontFamily="'Plus Jakarta Sans', sans-serif"
      >
        {plaque}
      </text>

      {/* Ornate brass collar & curved claw cradle gripping crystal base */}
      <rect x="-28" y="-56" width="56" height="7" rx="1.6" fill={`url(#${idPrefix}-brass)`} stroke="#382408" strokeWidth="1.2" />
      <path d="M-24,-55 C-34,-66 -26,-78 -18,-80" fill="none" stroke={`url(#${idPrefix}-brass)`} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M24,-55 C34,-66 26,-78 18,-80" fill="none" stroke={`url(#${idPrefix}-brass)`} strokeWidth="2.8" strokeLinecap="round" />

      {/* Thick-walled crystal glass bowl back depth shell */}
      <ellipse cx="0" cy="-90" rx="48" ry="37" fill="#1A2E3D" opacity="0.54" stroke="#D8F0FF" strokeWidth="1.6" />
      {/* Back inner glass rim */}
      <ellipse cx="0" cy="-119" rx="35" ry="8.5" fill="#9BC9E0" fillOpacity="0.22" stroke="#E0F4FF" strokeWidth="1.3" />

      {/* Dense mound of folded white/ivory/cream paper name slips clipped cleanly inside globe */}
      <g clipPath={`url(#${idPrefix}-bowl-clip)`}>
        {/* Deep shaded base mound so zero empty gap sits beneath slips */}
        <path d="M-52,-82 Q0,-102 52,-82 L52,-48 L-52,-48 Z" fill="#B5AB99" />
        <path d="M-48,-86 Q0,-100 48,-86 L48,-66 L-48,-66 Z" fill="#D4CAB8" />
        {Array.from({ length: slipCount }).map((_, i) => {
          const r1 = seeded(seed + i * 3.1);
          const r2 = seeded(seed + i * 7.3);
          const r3 = seeded(seed + i * 11.7);
          const sx = (r1 - 0.5) * 82;
          const sy = -58 - r2 * 40;
          const rot = (r3 - 0.5) * 86;
          const w = 9.5 + (i % 4) * 2.0;
          const h = 4.2 + (i % 3) * 1.0;
          const shade = sy > -70 ? "#CDC3B0" : sy > -86 ? "#E6DEC8" : "#FBF7EC";
          return (
            <g key={i} transform={`translate(${sx.toFixed(1)}, ${sy.toFixed(1)}) rotate(${rot.toFixed(1)})`}>
              <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="0.6" fill={shade} stroke="#8C806D" strokeWidth="0.6" />
              {/* Sharp center fold crease */}
              <line x1={-w * 0.42} y1="0" x2={w * 0.42} y2="0" stroke="#9C907C" strokeWidth="0.45" opacity="0.72" />
            </g>
          );
        })}
        {/* Independent smooth wind-eddy slips unique to each bowl (no Math.abs snaps or lockstep) */}
        {[0, 1, 2, 3, 4, 5, 6].map((idx) => {
          const rA = seeded(seed + idx * 17.3);
          const rB = seeded(seed + idx * 23.7);
          const rC = seeded(seed + idx * 31.1);
          const slipSpeed = speedMul * (idx % 2 === 0 ? 1 : 0.5) * (rA > 0.45 ? 1 : 1.5);
          const ph = flutterPhase * slipSpeed + phaseOff + rB * Math.PI * 2;
          const gustAmp = Math.min(1.35, 0.55 + windGust * 0.45);
          const orbitX = (rA - 0.5) * 58 + Math.sin(ph) * (6.5 + rC * 6) * swirlDir * gustAmp;
          const liftWave = 0.5 - 0.5 * Math.cos(ph * (rC > 0.5 ? 1 : 2) + rA * 4.2);
          const ly = -94 - liftWave * (liftAmp + rB * 7) * gustAmp;
          const lRot = (rB - 0.5) * 32 + Math.sin(ph + rC * 5.0) * 26 * swirlDir * gustAmp;
          return (
            <g key={`lift-${idx}`} transform={`translate(${orbitX.toFixed(1)}, ${ly.toFixed(1)}) rotate(${lRot.toFixed(1)})`}>
              <polygon points="-6.5,-2 6.5,-2.8 7.5,2 -5.5,2.8" fill="#FFFDF5" stroke="#8A7E6B" strokeWidth="0.7" />
              <line x1="-5.5" y1="0.2" x2="6.5" y2="-0.2" stroke="#ADA18C" strokeWidth="0.45" />
            </g>
          );
        })}
      </g>

      {/* Outer glossy refractive crystal glass wall over paper slips */}
      <ellipse cx="0" cy="-90" rx="48" ry="37" fill={`url(#${idPrefix}-glass)`} stroke="#EAF7FF" strokeWidth="2.1" />
      {/* Thick refractive crystal base lens right above brass cradle */}
      <path d="M-24,-58 Q0,-51 24,-58" fill="none" stroke="#E0F4FF" strokeWidth="3.2" strokeLinecap="round" opacity="0.65" />
      {/* Warm amber window reflection band on lower right curve */}
      <path d="M18,-68 A38,28 0 0,0 40,-92" fill="none" stroke="#FFCE78" strokeWidth="2.4" strokeLinecap="round" opacity="0.34" />
      {/* Bold curved specular arc sweeping across glass dome */}
      <path
        d={`M${(-32 + glintShift * 0.14).toFixed(1)},-101 A38,28 0 0,1 ${(-5 + glintShift * 0.22).toFixed(1)},-117`}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3.8"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path d="M-36,-92 A36,26 0 0,1 -30,-99" fill="none" stroke="#FFFFFF" strokeWidth="2.0" strokeLinecap="round" opacity="0.6" />
      {/* Thick beveled crystal top rim opening */}
      <ellipse cx="0" cy="-119" rx="35" ry="8.5" fill="none" stroke="#FFFFFF" strokeWidth="2.3" opacity="0.9" />
      <ellipse cx="0" cy="-118" rx="33.5" ry="7.4" fill="none" stroke="#9EC8DE" strokeWidth="1.2" opacity="0.65" />
      {/* Crisp star glint hugging the top rim edge */}
      <g transform={`translate(${(21 + glintShift * 0.26).toFixed(1)}, -123)`} opacity="0.94">
        <path d="M0,-6 L1.3,-1.3 L6,0 L1.3,1.3 L0,6 L-1.3,1.3 L-6,0 L-1.3,-1.3 Z" fill="#FFFFFF" />
      </g>
    </g>
  );
};

/**
 * Layer 2 — All four oversized crystal reaping bowls lined evenly across the District 12 stage.
 */
export const Shot8CrystalBowlsLayer: React.FC<Shot8CrystalBowlsProps & { slipDensity: number }> = ({
  idPrefix,
  frame,
  slipDensity,
}) => (
  <g>
    {BOWL_DEFS.map((bowl, i) => (
      <g key={bowl.id} transform={`translate(${bowl.x}, 338)`}>
        <CrystalReapingBowl
          idPrefix={`${idPrefix}-${bowl.id}`}
          plaque={bowl.plaque}
          seed={bowl.seed}
          windGust={frame.windGust}
          flutterPhase={frame.paperFlutter}
          slipDensity={slipDensity}
          rimGlintPhase={(frame.rimGlintPhase + i * 0.27) % 1}
          swirlDir={bowl.dir}
          liftAmp={bowl.liftAmp}
          speedMul={bowl.speedMul}
          phaseOff={bowl.phaseOff}
          scale={0.94}
        />
      </g>
    ))}
  </g>
);

/**
 * Layer 1 — Glinting curved foreground crystal edge flares & swirling loose paper slips whipping across lens.
 */
export const Shot8ForegroundSlipsLayer: React.FC<Shot8CrystalBowlsProps> = ({ frame }) => {
  const slips = [
    { bx: -20, by: 112, sp: 1.35, r: -18, s: 1.15 },
    { bx: 94, by: 266, sp: 1.18, r: 24, s: 0.92 },
    { bx: 240, by: 76, sp: 1.48, r: -32, s: 1.05 },
    { bx: 412, by: 186, sp: 1.25, r: 16, s: 0.86 },
    { bx: 580, by: 284, sp: 1.42, r: -28, s: 1.2 },
    { bx: 164, by: 308, sp: 1.12, r: 40, s: 0.78 },
    { bx: 492, by: 94, sp: 1.54, r: -14, s: 0.96 },
  ];

  return (
    <g pointerEvents="none">
      {slips.map((sl, i) => {
        // Strictly monotonic progress loop (never multiply t by oscillating windGust!)
        const t = (frame.progress * sl.sp + i * 0.17) % 1;
        const x = -60 + ((sl.bx + t * 840) % 840);
        const yAmp = 14 + Math.min(12, frame.windGust * 8);
        const y = sl.by + Math.sin(t * Math.PI * 2 + i * 1.3) * yAmp;
        const rot = sl.r + t * 360 * (i % 2 === 0 ? 1 : -1);
        const stretch = 1 + frame.whipVelocity * 0.42;
        return (
          <g
            key={i}
            transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${(sl.s * stretch).toFixed(2)}, ${sl.s.toFixed(2)})`}
            opacity={(0.84 * Math.sin(t * Math.PI)).toFixed(2)}
          >
            <polygon points="-9,-3.2 9,-4 10,3.2 -8,4.2" fill="#FFFDF4" stroke="#8F826E" strokeWidth="0.7" />
            <line x1="-8" y1="0.2" x2="9" y2="-0.2" stroke="#AFA28C" strokeWidth="0.5" />
          </g>
        );
      })}
    </g>
  );
};
