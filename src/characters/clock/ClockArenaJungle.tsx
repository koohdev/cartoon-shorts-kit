import React from "react";
import { type ClockHazardMode, type ClockMoodPalette } from "../../logic/clockState";
import { type ClockLandmarkId } from "../../logic/clockLandmarks";

interface PalmSpec {
  x: number;
  y: number;
  s: number;
  lean: number;
  h: number;
  lit?: boolean;
  layer: "back" | "front";
}

// 23 varied tropical palms curving around the entire arena amphitheater
const ARENA_PALMS: PalmSpec[] = [
  // Back canopy layer (smaller, tucked behind dense crowns)
  { x: 34, y: 210, s: 0.62, lean: -9, h: 42, layer: "back" },
  { x: 74, y: 204, s: 0.56, lean: 11, h: 40, layer: "back" },
  { x: 114, y: 199, s: 0.52, lean: -8, h: 38, lit: true, layer: "back" },
  { x: 158, y: 195, s: 0.48, lean: 9, h: 39, layer: "back" },
  { x: 200, y: 192, s: 0.45, lean: -6, h: 36, lit: true, layer: "back" },
  { x: 242, y: 190, s: 0.42, lean: 7, h: 35, layer: "back" },
  { x: 294, y: 188, s: 0.38, lean: -5, h: 34, lit: true, layer: "back" },
  { x: 394, y: 188, s: 0.38, lean: 6, h: 34, lit: true, layer: "back" },
  { x: 446, y: 190, s: 0.42, lean: -7, h: 36, lit: true, layer: "back" },
  { x: 494, y: 193, s: 0.46, lean: 8, h: 38, layer: "back" },
  { x: 540, y: 197, s: 0.5, lean: -9, h: 40, lit: true, layer: "back" },
  { x: 586, y: 202, s: 0.56, lean: 10, h: 41, layer: "back" },
  { x: 632, y: 208, s: 0.62, lean: -10, h: 42, lit: true, layer: "back" },
  // Front hero shoreline palms framing the coral beach
  { x: 12, y: 218, s: 0.9, lean: 15, h: 44, lit: true, layer: "front" },
  { x: 54, y: 212, s: 0.78, lean: -11, h: 40, lit: true, layer: "front" },
  { x: 96, y: 206, s: 0.7, lean: 12, h: 38, layer: "front" },
  { x: 140, y: 201, s: 0.62, lean: -8, h: 37, lit: true, layer: "front" },
  { x: 184, y: 197, s: 0.56, lean: 9, h: 36, layer: "front" },
  { x: 228, y: 194, s: 0.5, lean: -6, h: 35, lit: true, layer: "front" },
  { x: 468, y: 195, s: 0.54, lean: 9, h: 36, lit: true, layer: "front" },
  { x: 516, y: 199, s: 0.6, lean: -9, h: 38, lit: true, layer: "front" },
  { x: 564, y: 204, s: 0.68, lean: 11, h: 40, lit: true, layer: "front" },
  { x: 616, y: 210, s: 0.78, lean: -12, h: 42, lit: true, layer: "front" },
  { x: 668, y: 218, s: 0.92, lean: -15, h: 45, lit: true, layer: "front" },
];

// Dense layered rainforest tree crowns along the curved shoreline
const CANOPY_MOUNDS: Array<{ x: number; y: number; rx: number; ry: number; shade: "dark" | "mid" | "lit" }> = [
  { x: 18, y: 198, rx: 38, ry: 28, shade: "dark" },
  { x: 62, y: 192, rx: 34, ry: 24, shade: "mid" },
  { x: 102, y: 188, rx: 36, ry: 25, shade: "dark" },
  { x: 146, y: 184, rx: 34, ry: 23, shade: "lit" },
  { x: 190, y: 182, rx: 32, ry: 22, shade: "mid" },
  { x: 234, y: 180, rx: 30, ry: 20, shade: "dark" },
  { x: 278, y: 179, rx: 28, ry: 18, shade: "mid" },
  { x: 322, y: 178, rx: 32, ry: 19, shade: "dark" },
  { x: 366, y: 178, rx: 32, ry: 19, shade: "mid" },
  { x: 410, y: 180, rx: 30, ry: 20, shade: "lit" },
  { x: 456, y: 181, rx: 32, ry: 21, shade: "dark" },
  { x: 500, y: 184, rx: 34, ry: 23, shade: "mid" },
  { x: 546, y: 187, rx: 36, ry: 24, shade: "lit" },
  { x: 592, y: 191, rx: 38, ry: 26, shade: "mid" },
  { x: 638, y: 196, rx: 40, ry: 28, shade: "dark" },
  { x: 676, y: 202, rx: 34, ry: 26, shade: "mid" },
];

// Ground-level broadleaf fern & bush clusters tucking palm trunks into the beach rim
const UNDERGROWTH_BUSHES: Array<{ x: number; y: number; s: number; flip?: boolean }> = [
  { x: 26, y: 215, s: 1.05 },
  { x: 78, y: 208, s: 0.9, flip: true },
  { x: 126, y: 202, s: 0.82 },
  { x: 172, y: 198, s: 0.74, flip: true },
  { x: 216, y: 195, s: 0.68 },
  { x: 262, y: 192, s: 0.62, flip: true },
  { x: 308, y: 191, s: 0.56 },
  { x: 378, y: 191, s: 0.56, flip: true },
  { x: 426, y: 193, s: 0.64 },
  { x: 478, y: 196, s: 0.72, flip: true },
  { x: 528, y: 200, s: 0.8 },
  { x: 576, y: 205, s: 0.88, flip: true },
  { x: 626, y: 211, s: 0.98 },
  { x: 668, y: 216, s: 1.06, flip: true },
];

// Curved shoreline basalt rocks & driftwood along the terracotta volcanic sand rim
const SHORE_ROCKS: Array<{ x: number; y: number; rx: number; ry: number; log?: boolean }> = [
  { x: 44, y: 216, rx: 10, ry: 3.6 },
  { x: 108, y: 208, rx: 7, ry: 2.5 },
  { x: 162, y: 202, rx: 12, ry: 2.2, log: true },
  { x: 208, y: 198, rx: 6, ry: 2.2 },
  { x: 282, y: 195, rx: 5.5, ry: 1.8 },
  { x: 416, y: 195, rx: 6, ry: 1.9 },
  { x: 492, y: 199, rx: 11, ry: 2.1, log: true },
  { x: 548, y: 204, rx: 7.5, ry: 2.6 },
  { x: 604, y: 210, rx: 9.5, ry: 3.2 },
  { x: 648, y: 216, rx: 11, ry: 3.5 },
];

// Hanging tropical liana vines draped inside dark canopy pockets
const CANOPY_VINES: Array<{ x: number; y: number; len: number; sway: number }> = [
  { x: 42, y: 184, len: 22, sway: 3 },
  { x: 88, y: 180, len: 18, sway: -2 },
  { x: 138, y: 176, len: 17, sway: 2.5 },
  { x: 198, y: 175, len: 14, sway: -2 },
  { x: 486, y: 177, len: 16, sway: 2.5 },
  { x: 542, y: 180, len: 19, sway: -3 },
  { x: 598, y: 183, len: 22, sway: 3 },
  { x: 650, y: 188, len: 24, sway: -3 },
];

function mkClick(id: ClockLandmarkId, cb?: (id: ClockLandmarkId) => void) {
  return cb ? { className: "cursor-pointer", onClick: () => cb(id) } : {};
}

function ArenaPalm({ p, mood }: { p: PalmSpec; mood: ClockMoodPalette }) {
  const crownMain = p.lit ? mood.jungleLit : mood.midJungle;
  const crownMid = p.layer === "back" ? mood.midJungle : crownMain;
  const trunkW = p.layer === "back" ? 3.2 : 4.4;
  return (
    <g
      transform={`translate(${p.x}, ${p.y}) scale(${p.s})`}
      opacity={p.layer === "back" ? 0.86 : 1}
    >
      {/* Ground contact shadow under palm base */}
      <ellipse cx="0" cy="0" rx="8" ry="2.2" fill={mood.jungleDark} opacity="0.52" />
      {/* Tapered curved palm trunk */}
      <path
        d={`M-2.2,0 Q${p.lean * 0.48 - 1.4},${-p.h * 0.52} ${p.lean - 1.1},${-p.h} L${p.lean + 1.1},${-p.h} Q${p.lean * 0.48 + 1.8},${-p.h * 0.52} 2.6,0 Z`}
        fill={mood.palmTrunk}
      />
      {/* Subtle bark highlight & segmented ring marks */}
      <path
        d={`M0.4,0 Q${p.lean * 0.48 + 0.6},${-p.h * 0.52} ${p.lean + 0.4},${-p.h}`}
        fill="none"
        stroke={mood.rockLit}
        strokeWidth="0.9"
        opacity="0.34"
      />
      <path
        d={`M0,0 Q${p.lean * 0.48},${-p.h * 0.52} ${p.lean},${-p.h}`}
        fill="none"
        stroke={mood.jungleDark}
        strokeWidth={trunkW * 0.72}
        strokeDasharray="2 5.5"
        opacity="0.36"
      />
      {/* Rich multi-layer drooping frond crown + coconuts */}
      <g transform={`translate(${p.lean}, ${-p.h})`}>
        {/* Deep rear/lower drooping fronds */}
        <path d="M0,0 Q-18,-6 -31,9 Q-14,1 0,0" fill={mood.jungleDark} />
        <path d="M0,0 Q18,-5 32,10 Q14,2 0,0" fill={mood.jungleDark} />
        <path d="M0,0 Q-13,-2 -20,16 Q-8,5 0,0" fill={mood.jungleDark} opacity="0.88" />
        <path d="M0,0 Q13,-1 21,15 Q8,5 0,0" fill={mood.jungleDark} opacity="0.88" />
        {/* Mid sweeping fronds */}
        <path d="M0,0 Q-20,-15 -33,-5 Q-16,-7 0,0" fill={crownMid} />
        <path d="M0,0 Q20,-14 33,-4 Q16,-6 0,0" fill={crownMid} />
        <path d="M0,0 Q-15,-22 -24,-18 Q-11,-11 0,0" fill={crownMid} />
        <path d="M0,0 Q16,-21 25,-16 Q11,-10 0,0" fill={crownMid} />
        {/* Sunlit upper crown spikes */}
        <path d="M0,0 Q-5,-23 -12,-30 Q-3,-14 0,0" fill={mood.jungleLit} />
        <path d="M0,0 Q6,-24 14,-29 Q5,-13 0,0" fill={mood.jungleLit} />
        {/* Tiny coconut cluster nestled under the fronds */}
        <circle cx="-2.4" cy="2.6" r="2.1" fill="#4E3524" />
        <circle cx="2.2" cy="2.8" r="2" fill="#3B2619" />
        <circle cx="0" cy="4.2" r="1.9" fill="#5D402C" />
      </g>
    </g>
  );
}

function UndergrowthBush({
  x,
  y,
  s,
  flip,
  mood,
}: {
  x: number;
  y: number;
  s: number;
  flip?: boolean;
  mood: ClockMoodPalette;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${flip ? -s : s}, ${s})`}>
      {/* Dark leafy shrub base */}
      <ellipse cx="0" cy="-2" rx="16" ry="7" fill={mood.jungleDark} />
      {/* Broad tropical banana / monstera leaves */}
      <path d="M-2,0 Q-14,-10 -24,-5 Q-12,-1 -2,0" fill={mood.midJungle} />
      <path d="M0,0 Q-8,-16 -18,-18 Q-7,-8 0,0" fill={mood.jungleLit} />
      <path d="M1,0 Q9,-17 20,-15 Q9,-6 1,0" fill={mood.jungleLit} />
      <path d="M2,0 Q15,-9 24,-3 Q11,0 2,0" fill={mood.midJungle} />
      {/* Crisp fern tips */}
      <path d="M-1,-1 Q-1,-12 2,-19 Q4,-9 0,-1" fill={mood.jungleLit} opacity="0.92" />
    </g>
  );
}

interface ClockArenaJungleProps {
  idPrefix: string;
  mood: ClockMoodPalette;
  hazardMode: ClockHazardMode;
  showTree: boolean;
  showJungle: boolean;
  showMist: boolean;
  animate: boolean;
  onSelectLandmark?: (id: ClockLandmarkId) => void;
}

/**
 * Rich layered tropical rainforest amphitheater & iconic 12 O'Clock Lightning Tree
 * ringing the horizon behind the volcanic terracotta beach.
 */
export const ClockArenaJungle: React.FC<ClockArenaJungleProps> = ({
  idPrefix,
  mood,
  hazardMode,
  showTree,
  showJungle,
  showMist,
  animate,
  onSelectLandmark,
}) => {
  const crownFill = (shade: "dark" | "mid" | "lit") =>
    shade === "dark" ? mood.jungleDark : shade === "mid" ? mood.midJungle : mood.jungleLit;

  const isStorm = mood.id === "storm" || hazardMode === "lightning";

  return (
    <g>
      {/* Distant Misty Amphitheater Mountains with textured rainforest ridge tops */}
      <g opacity={mood.isDaylight ? 0.84 : 0.76}>
        <path
          d="M0,190 Q46,144 96,156 Q138,132 184,158 Q232,126 286,154 Q336,128 388,152 Q442,122 496,148 Q544,118 598,148 Q646,134 686,160 L686,226 L0,226 Z"
          fill={mood.farRidge}
        />
        {/* Sculpted distant treetop bumps along far hills */}
        <path
          d="M0,188 C22,162 42,168 62,154 C84,142 104,156 126,146 C152,136 176,158 202,146 C228,134 252,146 278,150 C306,138 332,148 358,142 C386,136 410,148 438,138 C466,126 496,142 522,134 C548,124 576,138 604,148 C634,138 662,150 686,164 L686,228 L0,228 Z"
          fill={mood.farRidge}
          opacity="0.72"
        />
        {/* Mid rainforest ridge */}
        <path
          d="M0,204 Q56,166 116,178 Q174,156 232,174 Q292,154 352,174 Q414,154 476,176 Q538,152 602,174 Q648,164 686,186 L686,232 L0,232 Z"
          fill={mood.midJungle}
        />
        {/* Subtle far hillside depth shadow bands */}
        <path
          d="M46,164 Q88,156 128,170 M196,158 Q242,148 292,166 M374,156 Q422,146 472,164 M540,148 Q588,142 636,162"
          fill="none"
          stroke={mood.jungleDark}
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.16"
        />
      </g>

      {/* Valley Mist Layer separating hills from hero canopy */}
      {showMist && (
        <g pointerEvents="none">
          <rect
            x="0"
            y="128"
            width="686"
            height="92"
            fill={`url(#${idPrefix}-haze)`}
            filter={`url(#${idPrefix}-soft)`}
            className={animate ? "anim-smoke" : undefined}
          />
          <ellipse cx="148" cy="176" rx="112" ry="12" fill={mood.foam} opacity="0.12" />
          <ellipse cx="526" cy="172" rx="124" ry="14" fill={mood.foam} opacity="0.14" />
        </g>
      )}

      {/* Tiny distant soaring mockingjays / seabirds riding the warm thermal above the ridge */}
      <g
        fill="none"
        stroke={mood.rockDark}
        strokeWidth="1.15"
        strokeLinecap="round"
        opacity="0.46"
        pointerEvents="none"
      >
        <path d="M188,118 Q192,114 196,118 Q200,114 204,118" />
        <path d="M210,126 Q213,123 216,126 Q219,123 222,126" />
        <path d="M562,122 Q566,118 570,122 Q574,118 578,122" />
        <path d="M582,112 Q584.5,109.5 587,112 Q589.5,109.5 592,112" />
      </g>

      {/* Iconic 12 O'Clock Lightning Tree towering organically out of the jungle ridge */}
      {showTree && (
        <g
          transform="translate(464, 174)"
          {...mkClick("clock_lightning_tree", onSelectLandmark)}
        >
          {/* Ambient storm/electric halo behind crown */}
          <circle
            cx="0"
            cy="-36"
            r={isStorm ? 40 : 28}
            fill={`url(#${idPrefix}-hazard-glow)`}
            opacity={mood.id === "storm" ? 0.88 : hazardMode === "lightning" ? 0.42 : 0.16}
            className={animate ? "anim-glow" : undefined}
          />
          {/* Thick mounded hilltop brush anchoring the roots */}
          <ellipse cx="0" cy="4" rx="22" ry="7" fill={mood.jungleDark} />
          <path d="M-24,6 Q-12,-4 0,-2 Q12,-4 24,6 Z" fill={mood.midJungle} />
          {/* Gnarled flared buttress roots + thick tapered trunk */}
          <path
            d="M-12,6 Q-6,-2 -5,-16 L-3.8,-44 Q-2,-58 -1,-68 L1.8,-68 Q2.6,-56 4.4,-42 L5.8,-15 Q7,-1 13,6 Q4,2 0,5 Q-4,2 -12,6 Z"
            fill={mood.rockDark}
          />
          {/* Bark ridge shading & subtle pale lightning-scorch fissure */}
          <path
            d="M1.2,-66 Q2.2,-42 3.8,-16 Q4.8,-4 9,4"
            fill="none"
            stroke={mood.rockLit}
            strokeWidth="1.2"
            opacity="0.45"
          />
          <path
            d="M-0.4,-62 L1.4,-48 L-1.2,-36 L1.2,-24 L-0.8,-10 L0.6,2"
            fill="none"
            stroke={mood.cornRim}
            strokeWidth="0.9"
            opacity={isStorm ? 0.82 : 0.34}
          />
          {/* Sweeping primary gnarled boughs */}
          <path
            d="M-2,-34 Q-14,-44 -26,-52 M-2.6,-42 Q-12,-58 -19,-72 M-1.4,-26 Q-18,-28 -30,-34 M1.6,-36 Q15,-48 28,-58 M2,-46 Q11,-64 18,-78 M2.4,-24 Q19,-26 32,-32 M0,-54 Q-4,-70 -7,-84 M1,-52 Q6,-69 8,-83"
            fill="none"
            stroke={mood.rockDark}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          {/* Secondary forked limbs & razor-sharp dead twigs */}
          <path
            d="M-15,-45 L-20,-58 M-21,-49 L-31,-49 M-14,-59 L-24,-64 M-11,-60 L-8,-74 M-17,-29 L-24,-20 M16,-48 L22,-62 M22,-53 L34,-54 M13,-63 L24,-69 M10,-63 L14,-77 M19,-26 L27,-19 M-5,-71 L-13,-76 M4,-71 L12,-76 M-1,-64 L-3,-79 M1,-64 L4,-78"
            fill="none"
            stroke={mood.rockDark}
            strokeWidth="1.55"
            strokeLinecap="round"
          />
          {/* Sunlit/electric rim glints tracing windward edges of the branches */}
          <path
            d="M2,-46 Q11,-64 18,-78 M1.6,-36 Q15,-48 28,-58 M1,-52 Q6,-69 8,-83"
            fill="none"
            stroke={mood.cornRim}
            strokeWidth="0.9"
            strokeLinecap="round"
            opacity={isStorm ? 0.72 : 0.36}
          />
          {/* Scattered dead gnarled canopy silhouette twigs & scorched knots */}
          <ellipse cx="-19" cy="-51" rx="2.4" ry="1.2" fill={mood.rockDark} />
          <ellipse cx="21" cy="-53" rx="2.4" ry="1.2" fill={mood.rockDark} />
          <circle
            cx="0.5"
            cy="-79"
            r={isStorm ? 3.2 : 2.1}
            fill={mood.cornRim}
            opacity={isStorm ? 0.9 : 0.28}
            className={animate && isStorm ? "anim-glow" : undefined}
          />
          {/* Crisp storm lightning spark when in storm or lightning hazard */}
          {isStorm && (
            <path
              d="M6,-116 L-4,-94 L5,-90 L-2,-68"
              fill="none"
              stroke={mood.cornRim}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={mood.id === "storm" ? 0.92 : 0.45}
              filter={`url(#${idPrefix}-glow-sm)`}
              className={animate ? "anim-glow" : undefined}
            />
          )}
        </g>
      )}

      {/* Dense Curved Tropical Rainforest Canopy Ring */}
      {showJungle && (
        <g {...mkClick("clock_jungle", onSelectLandmark)}>
          {/* Deep shadow jungle wall */}
          <path
            d="M-10,224 Q34,174 78,190 Q124,162 172,182 Q226,158 282,176 Q344,160 406,178 Q464,158 522,180 Q582,160 638,186 Q668,172 698,208 L698,236 L-10,236 Z"
            fill={mood.jungleDark}
          />
          {/* Sculpted overlapping rainforest tree crowns */}
          {CANOPY_MOUNDS.map((c, idx) => (
            <ellipse
              key={idx}
              cx={c.x}
              cy={c.y}
              rx={c.rx}
              ry={c.ry}
              fill={crownFill(c.shade)}
              opacity={c.shade === "lit" ? 0.8 : 0.94}
            />
          ))}
          {/* Mid foliage roll smoothing tree bases */}
          <path
            d="M-10,228 Q42,190 94,198 Q152,178 212,194 Q276,176 344,190 Q414,176 478,192 Q544,176 604,198 Q652,186 698,216 L698,240 L-10,240 Z"
            fill={mood.midJungle}
            opacity="0.88"
          />
          {/* Back-tier palm grove */}
          {ARENA_PALMS.filter((p) => p.layer === "back").map((p, idx) => (
            <ArenaPalm key={`bp-${idx}`} p={p} mood={mood} />
          ))}
          {/* Hanging liana vines inside darker canopy pockets */}
          <g fill="none" stroke={mood.jungleDark} strokeWidth="1.25" strokeLinecap="round" opacity="0.62">
            {CANOPY_VINES.map((v, idx) => (
              <path key={idx} d={`M${v.x},${v.y} Q${v.x + v.sway},${v.y + v.len * 0.5} ${v.x - v.sway * 0.4},${v.y + v.len}`} />
            ))}
          </g>
          {/* Front hero palm grove with coconuts & multi-layer fronds */}
          {ARENA_PALMS.filter((p) => p.layer === "front").map((p, idx) => (
            <ArenaPalm key={`fp-${idx}`} p={p} mood={mood} />
          ))}
          {/* Grounded broadleaf ferns & tropical bushes lining the beach edge */}
          {UNDERGROWTH_BUSHES.map((b, idx) => (
            <UndergrowthBush key={idx} {...b} mood={mood} />
          ))}
        </g>
      )}

      {/* Far Curved Terracotta Volcanic Beach Rim with wet shoreline rocks & driftwood */}
      <g>
        <path
          d="M-10,218 Q165,192 343,192 Q522,192 696,218 L696,246 L-10,246 Z"
          fill={`url(#${idPrefix}-beach)`}
        />
        {/* Subtle treeline cast shadow onto the upper dry coral sand */}
        <path
          d="M-10,218 Q165,192 343,192 Q522,192 696,218"
          fill="none"
          stroke={mood.jungleDark}
          strokeWidth="3.5"
          opacity="0.28"
        />
        {/* Volcanic basalt shoreline boulders & bleached driftwood logs */}
        {SHORE_ROCKS.map((r, idx) =>
          r.log ? (
            <g key={idx} transform={`translate(${r.x}, ${r.y})`}>
              <ellipse cx="0" cy="1.8" rx={r.rx + 1} ry="1.4" fill={mood.rockDark} opacity="0.34" />
              <line
                x1={-r.rx}
                y1="0"
                x2={r.rx}
                y2="0.8"
                stroke={mood.rockLit}
                strokeWidth={r.ry * 1.35}
                strokeLinecap="round"
                opacity="0.72"
              />
            </g>
          ) : (
            <g key={idx} transform={`translate(${r.x}, ${r.y})`}>
              <ellipse cx="0" cy="0" rx={r.rx} ry={r.ry} fill={mood.rockDark} opacity="0.86" />
              <ellipse cx={r.rx * 0.2} cy={-r.ry * 0.35} rx={r.rx * 0.52} ry={r.ry * 0.38} fill={mood.rockLit} opacity="0.38" />
            </g>
          )
        )}
      </g>
    </g>
  );
};
