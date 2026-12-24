import React, { forwardRef, useRef } from "react";
import { REEL_SHOT_DURATIONS_MS } from "../../logic/sotrReelController";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { SpikedCornucopia50 } from "./Shot9CornucopiaAndFlowers";

export interface HaymitchShot0StageProps {
  playbackTick: number;
  resetKey?: number;
  showCaptions: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot0StageHandle = Stage25DHandle;

const SHOT0_TOTAL_TICKS = 312;
const SHOT0_VO_TEXT =
  "In the 50th Hunger Games, Haymitch Abernathy did not just fight to live.";

function seeded(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function buildPuffyCanopy(r: number, lobes: number, seed: number, wobble = 0.22): string {
  const anchors: { x: number; y: number }[] = [];
  for (let i = 0; i < lobes; i++) {
    const a = (i / lobes) * Math.PI * 2;
    const rad = r * (0.82 + seeded(seed + i * 5.3) * wobble);
    anchors.push({ x: Math.cos(a) * rad, y: Math.sin(a) * rad * 0.84 });
  }
  const pts: string[] = [`M${anchors[0].x.toFixed(1)},${anchors[0].y.toFixed(1)}`];
  for (let i = 0; i < lobes; i++) {
    const p1 = anchors[(i + 1) % lobes];
    const midA = ((i + 0.5) / lobes) * Math.PI * 2;
    const puff = r * (0.98 + seeded(seed + i * 9.7) * (wobble * 1.15));
    pts.push(
      `Q${(Math.cos(midA) * puff).toFixed(1)},${(Math.sin(midA) * puff * 0.84).toFixed(1)} ${p1.x.toFixed(1)},${p1.y.toFixed(1)}`
    );
  }
  return pts.join(" ") + " Z";
}

/**
 * Broadleaf gnarled woodland tree matching Shot 9's `OverheadGnarledTree` silhouette & palette.
 */
const BroadleafArenaTree: React.FC<{
  x: number;
  y: number;
  r: number;
  seed: number;
}> = ({ x, y, r, seed }) => {
  const palette = [
    { dark: "#12341C", mid: "#1F502A", hi: "#3C7D3A", leaf: "#68AF4C" },
    { dark: "#173C1F", mid: "#285B2D", hi: "#4A873D", leaf: "#7FBC50" },
    { dark: "#0F2F1D", mid: "#1B482B", hi: "#2F6C3D", leaf: "#569A53" },
  ][seed % 3];
  const outerD = buildPuffyCanopy(r, 9, seed * 5.3, 0.24);
  const midD = buildPuffyCanopy(r * 0.72, 8, seed * 8.9, 0.26);
  const hiD = buildPuffyCanopy(r * 0.44, 6, seed * 13.1, 0.24);
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)})`}>
      {/* Dark gnarled trunk & spreading roots */}
      <path
        d={`M${(-r * 0.14).toFixed(1)},${(r * 0.78).toFixed(1)} Q${(-r * 0.1).toFixed(1)},${(r * 0.35).toFixed(1)} ${(-r * 0.12).toFixed(1)},0 L${(r * 0.12).toFixed(1)},0 Q${(r * 0.1).toFixed(1)},${(r * 0.35).toFixed(1)} ${(r * 0.16).toFixed(1)},${(r * 0.78).toFixed(1)} Z`}
        fill="#2B1E14"
        stroke="#100A06"
        strokeWidth="1.0"
      />
      <g transform={`translate(0, ${(-r * 0.22).toFixed(1)})`}>
        <path d={outerD} fill={palette.dark} stroke="#0B1F11" strokeWidth="1.2" />
        <path d={midD} fill={palette.mid} transform={`translate(${(-r * 0.1).toFixed(1)}, ${(-r * 0.08).toFixed(1)})`} />
        <path d={hiD} fill={palette.hi} opacity="0.92" transform={`translate(${(-r * 0.2).toFixed(1)}, ${(-r * 0.18).toFixed(1)})`} />
        <ellipse cx={-r * 0.24} cy={-r * 0.22} rx={r * 0.18} ry={r * 0.12} fill={palette.leaf} opacity="0.68" />
        <ellipse cx={-r * 0.04} cy={-r * 0.34} rx={r * 0.13} ry={r * 0.09} fill={palette.leaf} opacity="0.54" />
      </g>
    </g>
  );
};

/**
 * Grounded swaying emerald grass blade tuft cluster.
 */
const GrassTuft: React.FC<{
  x: number;
  y: number;
  scale: number;
  sway: number;
  color: string;
}> = ({ x, y, scale, sway, color }) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale.toFixed(2)})`}>
    <path
      d={`M-7,0 Q${(-9 + sway).toFixed(1)},-9 ${(-12 + sway * 1.4).toFixed(1)},-15 M-2,0 Q${(-3 + sway).toFixed(1)},-12 ${(sway * 1.3).toFixed(1)},-20 M3,0 Q${(4 + sway).toFixed(1)},-10 ${(8 + sway * 1.2).toFixed(1)},-16 M7,0 Q${(10 + sway).toFixed(1)},-7 ${(13 + sway).toFixed(1)},-11`}
      fill="none"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </g>
);

/**
 * Rooted toxic meadow flower with curving green stem, paired leaves & tilted 5-petal blossom.
 */
const StemmedToxicFlower: React.FC<{
  x: number;
  y: number;
  scale: number;
  height: number;
  sway: number;
  color: string;
  hi: string;
  ctr: string;
}> = ({ x, y, scale, height, sway, color, hi, ctr }) => {
  const tipX = sway;
  const tipY = -height;
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale.toFixed(2)})`}>
      <ellipse cx="0" cy="1" rx="6" ry="1.8" fill="#0B2412" opacity="0.4" />
      <path
        d={`M0,0 Q${(sway * 0.4).toFixed(1)},${(-height * 0.55).toFixed(1)} ${tipX.toFixed(1)},${tipY.toFixed(1)}`}
        fill="none"
        stroke="#1C5B27"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d={`M${(sway * 0.25).toFixed(1)},${(-height * 0.38).toFixed(1)} Q-8,${(-height * 0.54).toFixed(1)} -12,${(-height * 0.40).toFixed(1)} Q-6,${(-height * 0.30).toFixed(1)} ${(sway * 0.25).toFixed(1)},${(-height * 0.38).toFixed(1)} Z`}
        fill="#2E7D34"
        stroke="#123A19"
        strokeWidth="0.6"
      />
      <path
        d={`M${(sway * 0.32).toFixed(1)},${(-height * 0.48).toFixed(1)} Q9,${(-height * 0.64).toFixed(1)} 13,${(-height * 0.50).toFixed(1)} Q6,${(-height * 0.38).toFixed(1)} ${(sway * 0.32).toFixed(1)},${(-height * 0.48).toFixed(1)} Z`}
        fill="#3F9A3D"
        stroke="#123A19"
        strokeWidth="0.6"
      />
      <g transform={`translate(${tipX.toFixed(1)}, ${tipY.toFixed(1)}) rotate(${(sway * 2.2).toFixed(1)}) scale(1, 0.72)`}>
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-5.6"
            rx="3.8"
            ry="5.6"
            fill={color}
            stroke={hi}
            strokeWidth="0.55"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle r="3.0" fill={ctr} />
      </g>
    </g>
  );
};

/**
 * Distant soaring bird silhouette flapping gently across the alpine sky.
 */
const SoaringBird: React.FC<{ x: number; y: number; flap: number; scale: number }> = ({
  x,
  y,
  flap,
  scale,
}) => (
  <path
    d={`M${(-10).toFixed(1)},${(flap * 3).toFixed(1)} Q-4,${(-4 - flap * 2.5).toFixed(1)} 0,0 Q4,${(-4 - flap * 2.5).toFixed(1)} 10,${(flap * 3).toFixed(1)}`}
    transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale.toFixed(2)})`}
    fill="none"
    stroke="#1E2F42"
    strokeWidth="1.9"
    strokeLinecap="round"
    opacity="0.72"
  />
);

/**
 * Scene 0 — Opening Ground-Level B-Roll (00:00.0 - 00:05.2):
 * Eye-level 2.5D view of the 50th Hunger Games arena alive with golden volumetric sunbeams,
 * misty valley fog bands, soaring birds, tall layered alpine pines, snowcapped smoking volcano,
 * full-scale spiked Cornucopia on its gray circular limestone base, swaying grass tufts,
 * rooted toxic flower stripes, ZERO NPC tributes — only Young Haymitch matched verbatim to
 * Shot 1 (`HaymitchLadderHero.tsx`: woven wool cloak, cross-strap tunic, brass clasp,
 * thick leather safety belt, curly swept Seam hair, and double-beveled steel arena axe).
 */
export const HaymitchShot0Stage = forwardRef<
  HaymitchShot0StageHandle,
  HaymitchShot0StageProps
>(
  (
    {
      playbackTick,
      resetKey = 0,
      showCaptions,
      animate,
      silhouetteMode = false,
      grainEnabled = true,
      grainIntensity = 0.26,
      idPrefix,
      className = "",
    },
    ref
  ) => {
    const skyRef = useRef<HdriSkyCanvasHandle | null>(null);
    const liveFrame = useShotPlayback60(
      playbackTick,
      SHOT0_TOTAL_TICKS,
      REEL_SHOT_DURATIONS_MS.shot0 / 1000,
      animate,
      false,
      resetKey
    );

    const activeFrame = animate ? liveFrame : playbackTick;
    const progress = Math.max(0, Math.min(1, activeFrame / (SHOT0_TOTAL_TICKS - 1)));
    const t = progress * Math.PI * 2;
    const durationSec = REEL_SHOT_DURATIONS_MS.shot0 / 1000;

    // Cinematic slow push-in + layered parallax drift
    const camZoom = 1.0 + progress * 0.12;
    const panBack = -progress * 16;
    const panMid = -progress * 38;
    const panFore = -progress * 80;

    // Young Haymitch striding briskly across the meadow (EXACT Shot 1 character!)
    const haymitchX = 162 + progress * 158;
    const stridePhase = progress * Math.PI * 8.5;
    const strideSwing = Math.sin(stridePhase);
    const strideBounce = Math.abs(Math.cos(stridePhase)) * 4.8;
    const haymitchY = 304 - strideBounce;
    const cloakBillow = Math.sin(t * 2.5) * 14 + Math.cos(t * 1.3) * 7;
    const headTurnDeg = Math.sin(progress * Math.PI * 2.2 - 0.35) * 7.5;
    const axeSwingDeg = -18 + strideSwing * 14;

    // Doomstadt title overlay fade & settle
    const titleT = Math.max(0, Math.min(1, progress / 0.18));
    const titleEase = 1 - Math.pow(1 - titleT, 3);
    const titleY = 100 - (1 - titleEase) * 16;

    const flowerRows = [
      { baseY: 328, color: "#FF3B8D", hi: "#FF9EC7", ctr: "#FFE36E", count: 14, h: 18, sc: 0.72 },
      { baseY: 345, color: "#FFB82E", hi: "#FFE68A", ctr: "#9E2A1C", count: 15, h: 22, sc: 0.84 },
      { baseY: 363, color: "#9B4DFF", hi: "#D7B3FF", ctr: "#FFF08A", count: 16, h: 25, sc: 0.96 },
      { baseY: 382, color: "#2E90FA", hi: "#9AD0FF", ctr: "#FFF5A8", count: 18, h: 28, sc: 1.08 },
    ];

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot0-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Scene 0 50th Hunger Games arena ground-level B-roll at ${(progress * durationSec).toFixed(2)}s`}
        foregroundLabel="Eye-level 2.5D B-roll of living 50th meadow arena with golden sunbeams, misty forest pines, soaring birds, smoking snowcapped volcano, large Cornucopia on gray stone base, grass tufts, stemmed flowers, and Shot 1 Young Haymitch striding with his forged steel axe"
        skyLayer={
          <HdriSkyCanvas
            ref={skyRef}
            preset="alpine-afternoon"
            showClouds
            animate={animate}
            silhouetteMode={false}
            className="absolute inset-0 z-0 h-full w-full"
          />
        }
        captureSkyCanvas={() => skyRef.current?.captureCanvas() ?? null}
        captureShaderCanvas={() => null}
        shaderBehindBackdrop={false}
        backdropContent={
          <>
            <defs>
              <SilhouetteFilterDef id={`${idPrefix}-back-sil`} preset="architecture" />
              <linearGradient id={`${idPrefix}-hill-far`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B8A50" />
                <stop offset="100%" stopColor="#1B4D30" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-hill-mid`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#58B844" />
                <stop offset="100%" stopColor="#266E2E" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-hill-near`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6EC94B" />
                <stop offset="58%" stopColor="#3E9635" />
                <stop offset="100%" stopColor="#174920" />
              </linearGradient>
              <radialGradient id={`${idPrefix}-center-stone`} cx="45%" cy="40%" r="58%">
                <stop offset="0%" stopColor="#ECE7DB" />
                <stop offset="68%" stopColor="#BAB4A6" />
                <stop offset="100%" stopColor="#7C776B" />
              </radialGradient>
              <linearGradient id={`${idPrefix}-volc-left`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#7A86A3" />
                <stop offset="100%" stopColor="#32394C" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-volc-right`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3B4256" />
                <stop offset="100%" stopColor="#181C26" />
              </linearGradient>
              <radialGradient id={`${idPrefix}-volc-glow`} cx="50%" cy="60%" r="55%">
                <stop offset="0%" stopColor="#FF9442" stopOpacity="0.65" />
                <stop offset="60%" stopColor="#FF4818" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#FF4818" stopOpacity="0" />
              </radialGradient>
              <linearGradient id={`${idPrefix}-sunbeam`} x1="0" y1="0" x2="0.4" y2="1">
                <stop offset="0%" stopColor="#FFF0B8" stopOpacity="0.26" />
                <stop offset="65%" stopColor="#FFE18A" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#FFE18A" stopOpacity="0" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-mist`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#DCEBF7" stopOpacity="0" />
                <stop offset="55%" stopColor="#DCEBF7" stopOpacity="0.30" />
                <stop offset="100%" stopColor="#DCEBF7" stopOpacity="0" />
              </linearGradient>
              {/* Shot 1 EXACT Young Haymitch Gradients & Woven Wool Pattern */}
              <linearGradient id={`${idPrefix}-hay-skin`} x1="1" y1="0.2" x2="0" y2="0.45">
                <stop offset="0%" stopColor="#FFD29E" />
                <stop offset="38%" stopColor="#E4AD82" />
                <stop offset="100%" stopColor="#9A6C56" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-hay-tunic`} x1="1" y1="0.1" x2="0" y2="0.6">
                <stop offset="0%" stopColor="#69503B" />
                <stop offset="45%" stopColor="#3B3A38" />
                <stop offset="100%" stopColor="#1D222C" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-hay-cloak`} x1="1" y1="0.15" x2="0" y2="0.55">
                <stop offset="0%" stopColor="#995D32" />
                <stop offset="28%" stopColor="#4A4234" />
                <stop offset="72%" stopColor="#2A302C" />
                <stop offset="100%" stopColor="#161C20" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-hay-hair`} x1="1" y1="0.1" x2="0" y2="0.5">
                <stop offset="0%" stopColor="#695446" />
                <stop offset="46%" stopColor="#261D19" />
                <stop offset="100%" stopColor="#120E0C" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-axe-steel`} x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F5FAFF" />
                <stop offset="50%" stopColor="#A6B4C4" />
                <stop offset="100%" stopColor="#4C5866" />
              </linearGradient>
              <pattern id={`${idPrefix}-wool`} width="8" height="8" patternUnits="userSpaceOnUse">
                <path d="M0,4 H8 M4,0 V8" stroke="#0C0D12" strokeWidth="0.65" opacity="0.32" />
                <circle cx="2" cy="2" r="0.6" fill="#FFFFFF" opacity="0.06" />
              </pattern>
            </defs>

            <g
              filter={silhouetteMode ? `url(#${idPrefix}-back-sil)` : undefined}
              transform={`translate(343, 210) scale(${camZoom.toFixed(4)}) translate(-343, -210)`}
            >
              {/* Soft alpine sun glow upper-left */}
              <circle cx="88" cy="46" r="145" fill="#FFF0B8" opacity="0.22" />

              {/* Golden-hour volumetric god-rays sweeping down across arena */}
              <g pointerEvents="none" opacity={(0.8 + Math.sin(t) * 0.12).toFixed(2)}>
                <polygon points="-20,-20 130,-20 340,340 160,340" fill={`url(#${idPrefix}-sunbeam)`} />
                <polygon points="160,-20 270,-20 510,340 360,340" fill={`url(#${idPrefix}-sunbeam)`} opacity="0.65" />
                <polygon points="330,-20 400,-20 690,340 580,340" fill={`url(#${idPrefix}-sunbeam)`} opacity="0.4" />
              </g>

              {/* Soaring distant birds gliding across the real HDRI sky & clouds */}
              <g pointerEvents="none">
                <SoaringBird x={140 + progress * 110} y={74 - progress * 12} flap={Math.sin(t * 5.2)} scale={0.78} />
                <SoaringBird x={172 + progress * 104} y={64 - progress * 10} flap={Math.sin(t * 5.2 + 1.4)} scale={0.58} />
                <SoaringBird x={470 - progress * 82} y={88 - progress * 8} flap={Math.sin(t * 4.8 + 0.6)} scale={0.64} />
              </g>

              {/* Distant Snowcapped Stratovolcano */}
              <g transform={`translate(${(526 + panBack).toFixed(1)}, 214)`}>
                <g opacity="0.52">
                  <ellipse cx={16 + progress * 24} cy={-114 - progress * 8} rx="32" ry="13" fill="#E3EAF2" />
                  <ellipse cx={58 + progress * 36} cy={-124 - progress * 12} rx="46" ry="17" fill="#EEF3F9" opacity="0.76" />
                  <ellipse cx={112 + progress * 48} cy={-132 - progress * 16} rx="54" ry="18" fill="#FFFFFF" opacity="0.46" />
                </g>
                <ellipse cx="0" cy="-98" rx="50" ry="22" fill={`url(#${idPrefix}-volc-glow)`} />
                <polygon points="-182,30 -24,-96 2,-94 -12,30" fill={`url(#${idPrefix}-volc-left)`} />
                <polygon points="2,-94 24,-96 186,30 -12,30" fill={`url(#${idPrefix}-volc-right)`} />
                <path d="M-4,-94 L-12,30 M12,-95 L44,30 M-18,-95 L-68,30" stroke="#181C26" strokeWidth="2.2" opacity="0.48" />
                <path
                  d="M-24,-96 L24,-96 L64,-56 L42,-46 L26,-62 L8,-40 L-10,-58 L-28,-42 L-46,-54 L-66,-44 Z"
                  fill="#F2F6FC"
                  opacity="0.96"
                />
                <path d="M2,-94 L24,-96 L64,-56 L42,-46 L26,-62 L8,-40 Z" fill="#B4C6DE" opacity="0.6" />
                <path d="M-24,-96 Q0,-90 24,-96" fill="none" stroke="#FF7A2E" strokeWidth="2.8" strokeLinecap="round" opacity="0.86" />
              </g>

              {/* Soft valley mist separating volcano from treeline */}
              <rect x="-80" y="168" width="846" height="86" fill={`url(#${idPrefix}-mist)`} pointerEvents="none" />

              {/* Distant Rolling Hills & Multi-layered Tall Alpine Pine Woods */}
              <g transform={`translate(${panBack.toFixed(1)}, 0)`}>
                <path
                  d="M-90,236 Q120,192 340,214 T790,202 L790,300 L-90,300 Z"
                  fill={`url(#${idPrefix}-hill-far)`}
                />
                {/* Back broadleaf gnarled forest row (matching Shot 9!) */}
                {[-32, 16, 64, 114, 162, 212, 260, 310, 360, 410, 460, 512, 562, 612, 662, 712, 760].map((tx, i) => (
                  <BroadleafArenaTree
                    key={`fp-${i}`}
                    x={tx}
                    y={216 + Math.sin(i * 1.4) * 6}
                    r={24 + seeded(i * 2.1) * 10}
                    seed={i + 1}
                  />
                ))}
                {/* Closer framing broadleaf woods flanking left & right edges */}
                {[-16, 38, 92, 146, 562, 616, 670, 724].map((tx, i) => (
                  <BroadleafArenaTree
                    key={`mp-${i}`}
                    x={tx}
                    y={236 + Math.cos(i * 1.8) * 6}
                    r={28 + seeded(i * 3.7) * 10}
                    seed={i + 30}
                  />
                ))}
              </g>

              {/* Mid-ground mist wisp drifting across forest floor */}
              <rect x="-80" y="216" width="846" height="58" fill={`url(#${idPrefix}-mist)`} opacity="0.58" pointerEvents="none" />

              {/* Mid-ground Emerald Meadow Slope + Large Spiked Cornucopia ON GRAY STONE BASE */}
              <g transform={`translate(${panMid.toFixed(1)}, 0)`}>
                <path
                  d="M-90,256 Q200,222 440,248 T800,236 L800,390 L-90,390 Z"
                  fill={`url(#${idPrefix}-hill-mid)`}
                />
                <path d="M-90,278 Q220,244 790,274" fill="none" stroke="#8CE062" strokeWidth="18" opacity="0.16" />
                <path d="M-90,304 Q280,272 790,298" fill="none" stroke="#A6F075" strokeWidth="14" opacity="0.15" />

                {Array.from({ length: 24 }).map((_, i) => (
                  <GrassTuft
                    key={`mg-${i}`}
                    x={-40 + i * 36 + seeded(i * 3.1) * 14}
                    y={252 + seeded(i * 7.3) * 44}
                    scale={0.55 + seeded(i * 5.9) * 0.35}
                    sway={Math.sin(t * 1.6 + i) * 2.2}
                    color={i % 2 === 0 ? "#24662A" : "#3E9236"}
                  />
                ))}

                {/* Gray Circular Limestone Clearing Base (matching Shot 9!) */}
                <g transform="translate(454, 272)">
                  <ellipse cx="0" cy="7" rx="112" ry="26" fill="#3B3832" stroke="#1F1D19" strokeWidth="1.5" />
                  <ellipse cx="0" cy="2" rx="112" ry="26" fill={`url(#${idPrefix}-center-stone)`} stroke="#4C4840" strokeWidth="2.0" />
                  <ellipse cx="0" cy="2" rx="96" ry="21" fill="none" stroke="#EFECE4" strokeWidth="1.2" opacity="0.72" />
                  <ellipse cx="0" cy="2" rx="76" ry="16" fill="none" stroke="#6E695E" strokeWidth="1.2" strokeDasharray="9 6" opacity="0.58" />
                  <ellipse cx="0" cy="4" rx="64" ry="12" fill="#2A2722" opacity="0.38" />
                  <g transform="translate(0, -28) scale(1.42)">
                    <SpikedCornucopia50 idPrefix={`${idPrefix}-corn`} scale={1} />
                  </g>
                </g>
              </g>
            </g>
          </>
        }
        foregroundContent={
          <>
            <defs>
              <linearGradient id={`${idPrefix}-caption-scrim`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#07080D" stopOpacity="0" />
                <stop offset="100%" stopColor="#07080D" stopOpacity="0.88" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-top-scrim`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#07080D" stopOpacity="0.58" />
                <stop offset="100%" stopColor="#07080D" stopOpacity="0" />
              </linearGradient>
            </defs>

            <g transform={`translate(343, 210) scale(${camZoom.toFixed(4)}) translate(-343, -210)`}>
              {/* Near Meadow Ground Plane */}
              <path
                d="M-90,316 Q240,286 490,306 T820,298 L820,410 L-90,410 Z"
                fill={`url(#${idPrefix}-hill-near)`}
              />

              {/* Mid-near grass tufts behind Haymitch */}
              <g transform={`translate(${(panFore * 0.5).toFixed(1)}, 0)`}>
                {Array.from({ length: 22 }).map((_, i) => (
                  <GrassTuft
                    key={`ng-${i}`}
                    x={-50 + i * 40 + seeded(i * 11.3) * 14}
                    y={312 + seeded(i * 4.7) * 20}
                    scale={0.75 + seeded(i * 2.9) * 0.3}
                    sway={Math.sin(t * 2.0 + i * 0.9) * 3.0}
                    color={i % 2 === 0 ? "#1D5623" : "#4EA83E"}
                  />
                ))}
              </g>

              {/* ==================== HERO: EXACT SHOT 1 YOUNG HAYMITCH (HaymitchLadderHero.tsx) ==================== */}
              <g
                transform={`translate(${haymitchX.toFixed(1)}, ${haymitchY.toFixed(1)}) scale(1.22)`}
                filter={silhouetteMode ? `url(#${idPrefix}-back-sil)` : undefined}
              >
                {/* Ground contact shadow */}
                <ellipse cx="0" cy="4" rx="26" ry="6" fill="#0C2412" opacity="0.48" />

                {/* Calm natural draped arena cloak hanging behind shoulders (NOT blown by Sub-A bomb!) */}
                <path
                  d={`M-16,-57 Q${(-28 - cloakBillow * 0.22).toFixed(1)},-36 ${(-34 - cloakBillow * 0.35).toFixed(1)},-6 Q${(-18 - cloakBillow * 0.2).toFixed(1)},-2 4,-6 L10,-52 Z`}
                  fill={`url(#${idPrefix}-hay-cloak)`}
                  stroke="#0C1014"
                  strokeWidth="1.4"
                />
                <path
                  d={`M-16,-57 Q${(-28 - cloakBillow * 0.22).toFixed(1)},-36 ${(-34 - cloakBillow * 0.35).toFixed(1)},-6 Q${(-18 - cloakBillow * 0.2).toFixed(1)},-2 4,-6 L10,-52 Z`}
                  fill={`url(#${idPrefix}-wool)`}
                />
                <path
                  d={`M-17,-55 Q${(-26 - cloakBillow * 0.2).toFixed(1)},-35 ${(-31 - cloakBillow * 0.32).toFixed(1)},-8`}
                  fill="none"
                  stroke="#5E5648"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  opacity="0.58"
                />

                {/* Sturdy laced District 12 leather boots & striding legs */}
                <g transform={`translate(-9, -28) rotate(${(strideSwing * 28).toFixed(1)})`}>
                  <path d="M-5.5,0 L-7,28 L4,28 L5.5,0 Z" fill="#23262E" stroke="#0C0F14" strokeWidth="1.2" />
                  <ellipse cx="-0.5" cy="29" rx="8.5" ry="4.4" fill="#3B261C" stroke="#0C0F14" strokeWidth="1.2" />
                  <line x1="-4.5" y1="26.5" x2="3.5" y2="26.5" stroke="#855A3C" strokeWidth="1" />
                </g>
                <g transform={`translate(9, -28) rotate(${(-strideSwing * 28).toFixed(1)})`}>
                  <path d="M-5,0 L-4,28 L7,28 L5,0 Z" fill="#2D2C30" stroke="#0C0F14" strokeWidth="1.2" />
                  <ellipse cx="2.5" cy="29" rx="8.8" ry="4.5" fill="#4B2F22" stroke="#0C0F14" strokeWidth="1.2" />
                  <line x1="-2" y1="26.5" x2="7" y2="26.5" stroke="#A8744B" strokeWidth="1" />
                </g>

                {/* Thick worn leather safety belt + brass buckle (EXACT Shot 1!) */}
                <g>
                  <path d="M-20,-33 L20,-33 C25,-33 25,-25 20,-25 L-20,-25 Z" fill="#5C361E" stroke="#180D07" strokeWidth="1.5" />
                  <rect x="-5.5" y="-34.4" width="11" height="10.4" rx="1.6" fill="#D9A844" stroke="#422B12" strokeWidth="1.1" />
                  <rect x="-2.4" y="-31.4" width="4.8" height="4.4" rx="0.6" fill="#4A2B16" />
                </g>

                {/* Left & Right arms rendered BEHIND torso so shoulder roots sit cleanly underneath */}
                <g transform={`translate(-17, -51) rotate(${(-strideSwing * 22 + 12).toFixed(1)})`}>
                  <path d="M0,0 L-10,20" fill="none" stroke="#32353B" strokeWidth="11" strokeLinecap="round" />
                  <circle cx="-10" cy="21" r="5.2" fill="#CFA484" stroke="#2B1C14" strokeWidth="1.1" />
                </g>

                <g transform={`translate(18, -51) rotate(${axeSwingDeg.toFixed(1)})`}>
                  <path d="M0,0 L16,20" fill="none" stroke="#4D4238" strokeWidth="11" strokeLinecap="round" />
                  <path d="M1,0 L17,20" fill="none" stroke="#FFAA4D" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
                  <g transform="translate(18, 22) rotate(36)">
                    <rect x="-2.4" y="-36" width="4.8" height="52" rx="1.6" fill="#6E4427" stroke="#211208" strokeWidth="1" />
                    <path d="M-2.5,2 L2.5,4 M-2.5,7 L2.5,9 M-2.5,12 L2.5,14" stroke="#1E1816" strokeWidth="1.5" />
                    <path
                      d="M-3,-34 L-12,-36 L-11,-24 L-3,-26 L8,-22 C16,-25 18,-39 10,-43 L-3,-34 Z"
                      fill={`url(#${idPrefix}-axe-steel)`}
                      stroke="#18202B"
                      strokeWidth="1.2"
                    />
                    <path d="M10,-42 C16,-38 15,-27 8,-23" fill="none" stroke="#FFE99E" strokeWidth="2.2" strokeLinecap="round" />
                    <rect x="-3.4" y="-27" width="6.8" height="4" rx="1" fill="#C9963A" />
                  </g>
                  <circle cx="17" cy="21" r="5.5" fill="#E4AD82" stroke="#2B1C14" strokeWidth="1.1" />
                </g>

                {/* Tattered dark District 12 arena tunic torso + cross-harness + brass clasp (EXACT Shot 1!) */}
                <path d="M-19,-58 Q0,-62 19,-58 L17,-32 L-17,-32 Z" fill={`url(#${idPrefix}-hay-tunic)`} stroke="#0C1016" strokeWidth="1.4" />
                <path d="M-19,-58 Q0,-62 19,-58 L17,-32 L-17,-32 Z" fill={`url(#${idPrefix}-wool)`} />
                <path d="M-12,-58 L12,-32 M12,-58 L-8,-32" stroke="#241D18" strokeWidth="3.2" opacity="0.72" />
                <path d="M-12,-58 L12,-32" stroke="#D9983A" strokeWidth="1" opacity="0.62" />
                <path d="M-22,-57 Q0,-47 22,-57 L19,-63 Q0,-56 -19,-63 Z" fill="#3A362E" stroke="#0E1216" strokeWidth="1.2" />
                <circle cx="-2" cy="-54.5" r="3.6" fill="#D9A844" stroke="#4A2F10" strokeWidth="0.9" />
                <circle cx="-1" cy="-55.2" r="1.3" fill="#FFF2B8" />
                <rect x="-6.5" y="-66" width="13" height="12" rx="3" fill={`url(#${idPrefix}-hay-skin)`} />
                <path d="M17.5,-56 L16,-33" stroke="#FFAD4D" strokeWidth="2.4" strokeLinecap="round" opacity="0.9" />

                {/* EXACT Shot 1 Young Haymitch Head & Wild Curly Seam Hair */}
                <g transform={`translate(0, -61) rotate(${headTurnDeg.toFixed(1)})`}>
                  <g fill={`url(#${idPrefix}-hay-hair)`} stroke="#0E0A08" strokeWidth="1.1">
                    <circle cx="-18" cy="-28" r="8.5" />
                    <circle cx="-25" cy="-18" r="7.5" />
                    <circle cx="-22" cy="-8" r="6.2" />
                    <circle cx="16" cy="-29" r="7.2" />
                    <circle cx="0" cy="-40" r="9.5" />
                  </g>
                  <ellipse cx="-20.5" cy="-19" rx="3.4" ry="4.8" fill="#B88264" />
                  <ellipse cx="20.5" cy="-19" rx="3.4" ry="4.8" fill="#F2B888" />
                  <path
                    d="M0,-40 C13.5,-40 21.5,-32 21.5,-19.5 C21.5,-7 13.5,2 0,2 C-13.5,2 -21.5,-7 -21.5,-19.5 C-21.5,-32 -13.5,-40 0,-40 Z"
                    fill={`url(#${idPrefix}-hay-skin)`}
                    stroke="#2E1C14"
                    strokeWidth="1.2"
                  />
                  <ellipse cx="-9" cy="-10" rx="6.5" ry="3.2" fill="#2A1D18" opacity="0.24" transform="rotate(-14 -9 -10)" />
                  <path d="M15,-33 C20,-26 21,-14 14,-4" fill="none" stroke="#FFE08A" strokeWidth="2.4" strokeLinecap="round" opacity="0.82" />
                  {/* Fierce determined eyes looking ahead */}
                  <ellipse cx="-7.5" cy="-19" rx="4.4" ry="3.1" fill="#FFFFFF" stroke="#181214" strokeWidth="1" />
                  <ellipse cx="8.5" cy="-19" rx="4.4" ry="3.1" fill="#FFFFFF" stroke="#181214" strokeWidth="1" />
                  <circle cx="-6" cy="-18.6" r="1.9" fill="#3B4952" />
                  <circle cx="10" cy="-18.6" r="1.9" fill="#3B4952" />
                  <path d="M-13,-25 L-3,-22.5 M14,-25 L4,-22.5" stroke="#1F1714" strokeWidth="2.2" strokeLinecap="round" />
                  <path d="M-5.5,-7.5 Q0,-6.5 6,-7.5" fill="none" stroke="#36221C" strokeWidth="1.7" strokeLinecap="round" />
                  {/* Swept crown + wild left cowlick matching Shot 1 screenshot verbatim */}
                  <path
                    d="M-21,-22 C-23,-38 -11,-45 0,-44 C11,-45 23,-38 21,-22 C15,-31 7,-33 0,-30 C-7,-33 -15,-31 -21,-22 Z"
                    fill={`url(#${idPrefix}-hay-hair)`}
                    stroke="#0F0B0A"
                    strokeWidth="1.1"
                  />
                  <path d="M-12,-41 Q-27,-48 -35,-36 Q-23,-36 -16,-28" fill="#261D19" stroke="#0E0A08" strokeWidth="1" />
                  <path d="M-9,-40 Q-22,-47 -30,-39" fill="none" stroke="#8C7462" strokeWidth="1.4" strokeLinecap="round" opacity="0.65" />
                </g>
              </g>

              {/* Foreground Rooted Toxic Flower Stripes + Lush Grass Tufts */}
              <g transform={`translate(${panFore.toFixed(1)}, 0)`}>
                {flowerRows.map((row, ri) => (
                  <g key={ri}>
                    {Array.from({ length: row.count }).map((_, xi) => {
                      const fx = -50 + xi * (890 / row.count) + (ri % 2 === 0 ? 0 : 18);
                      const sway = Math.sin(t * 1.9 + xi * 0.8 + ri * 1.2) * 4.5;
                      const fy = row.baseY + Math.sin(xi * 1.5 + ri) * 5;
                      return (
                        <StemmedToxicFlower
                          key={`fl-${ri}-${xi}`}
                          x={fx}
                          y={fy}
                          scale={row.sc}
                          height={row.h}
                          sway={sway}
                          color={row.color}
                          hi={row.hi}
                          ctr={row.ctr}
                        />
                      );
                    })}
                  </g>
                ))}
                {Array.from({ length: 28 }).map((_, i) => (
                  <GrassTuft
                    key={`fg-${i}`}
                    x={-60 + i * 32 + seeded(i * 6.1) * 10}
                    y={356 + seeded(i * 9.7) * 32}
                    scale={0.85 + seeded(i * 3.3) * 0.45}
                    sway={Math.sin(t * 2.2 + i * 0.6) * 4.0}
                    color={i % 2 === 0 ? "#184F1F" : "#6EC94B"}
                  />
                ))}
              </g>

              {/* Drifting golden arena pollen */}
              {[
                { x: 90, y: 175, r: 2.3 },
                { x: 240, y: 235, r: 1.9 },
                { x: 390, y: 192, r: 2.5 },
                { x: 520, y: 262, r: 2.1 },
                { x: 610, y: 168, r: 1.8 },
                { x: 155, y: 282, r: 2.0 },
              ].map((p, i) => (
                <circle
                  key={i}
                  cx={(p.x + progress * 95 + Math.sin(t + i) * 14).toFixed(1)}
                  cy={(p.y + Math.cos(t * 1.4 + i) * 12).toFixed(1)}
                  r={p.r}
                  fill="#FFF5B8"
                  opacity="0.72"
                />
              ))}
            </g>

            {/* Doomstadt-style bold Title Overlay */}
            <g
              pointerEvents="none"
              data-testid="shot0-title-overlay"
              opacity={titleEase.toFixed(2)}
            >
              <text
                x="343"
                y={(titleY - 40).toFixed(1)}
                textAnchor="middle"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontWeight="800"
                fontSize="14"
                letterSpacing="0.28em"
                fill="#F5D37A"
                style={{ filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.52))" }}
              >
                THE 50TH
              </text>
              <text
                x="343"
                y={titleY.toFixed(1)}
                textAnchor="middle"
                fontFamily="Bricolage Grotesque, Plus Jakarta Sans, sans-serif"
                fontWeight="800"
                fontSize="58"
                letterSpacing="-0.03em"
                fill="#FFFFFF"
                style={{ filter: "drop-shadow(0 6px 16px rgba(0,0,0,0.55))" }}
              >
                Hunger Games
              </text>
            </g>

            {showCaptions && (
              <g pointerEvents="none" data-testid="shot0-caption-overlay">
                <rect x="0" y="0" width="686" height="44" fill={`url(#${idPrefix}-top-scrim)`} />
                <rect x="0" y="316" width="686" height="70" fill={`url(#${idPrefix}-caption-scrim)`} />
                <text
                  x="20"
                  y="23"
                  fill="#F5D37A"
                  fontSize="8.8"
                  fontWeight="700"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="0.45"
                >
                  {`Scene 0 · ${(progress * durationSec).toFixed(2)}s / ${durationSec.toFixed(1)}s · 50th Arena B-Roll`}
                </text>
                <text
                  x="343"
                  y="362"
                  textAnchor="middle"
                  fill="#F7F2E8"
                  fontSize="12.2"
                  fontWeight="600"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                >
                  {SHOT0_VO_TEXT}
                </text>
                <rect x="20" y="374" width="646" height="2.4" rx="1.2" fill="#FFFFFF" fillOpacity="0.18" />
                <rect
                  x="20"
                  y="374"
                  width={Math.max(8, Math.round(progress * 646))}
                  height="2.4"
                  rx="1.2"
                  fill="#F5B942"
                />
              </g>
            )}
          </>
        }
      />
    );
  }
);

HaymitchShot0Stage.displayName = "HaymitchShot0Stage";
