import React from "react";
import { type Shot11FrameState } from "../../../logic/sotrShot11State";
import { FlutteringLaundryLine } from "./Shot11KitchenProps";

/**
 * Realistic atmospheric District 12 Seam neighborhood seen outside Shot 11's
 * recessed 2.5D paned kitchen window:
 *   - Layered hazy Appalachian ridges & distant pine tree silhouettes
 *   - Multi-depth 2.5D weathered clapboard shacks (front + side return wall,
 *     corrugated sloped roofs, siding boards, porches, shuttered lit windows)
 *   - Soft multi-puff fading chimney smoke clouds drifting in the morning breeze
 *   - Winding muddy Seam lane, split-rail wooden fence, fluttering laundry & weeds
 */

const SeamHouse25D: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  sideW: number;
  flip?: boolean;
  smokeDrift: number;
  litWindow?: boolean;
  roofTone: string;
  wallTone: string;
  sideTone: string;
}> = ({ x, y, w, h, sideW, flip = false, smokeDrift, litWindow = true, roofTone, wallTone, sideTone }) => (
  <g transform={`translate(${x}, ${y}) scale(${flip ? -1 : 1}, 1)`}>
    {/* Soft multi-puff fading chimney smoke cloud */}
    <g opacity="0.54">
      {[0, 1, 2, 3].map((p) => (
        <ellipse
          key={p}
          cx={(w * 0.72 + p * 8 + smokeDrift * (0.28 + p * 0.16)).toFixed(1)}
          cy={(-14 - p * 11).toFixed(1)}
          rx={(6 + p * 5.2).toFixed(1)}
          ry={(3.4 + p * 2.4).toFixed(1)}
          fill="#EDE0CF"
          opacity={(0.46 - p * 0.09).toFixed(2)}
        />
      ))}
    </g>

    {/* Recessed weathered brick chimney */}
    <rect x={w * 0.65} y="-12" width="8.5" height="22" fill="#59352A" stroke="#24140F" strokeWidth="0.9" />
    <rect x={w * 0.65 - 1.2} y="-13.5" width="11" height="3" fill="#42261E" />

    {/* Shaded 2.5D side return wall */}
    <polygon
      points={`${w},14 ${w + sideW},20 ${w + sideW},${14 + h} ${w},${14 + h}`}
      fill={sideTone}
      stroke="#1C1512"
      strokeWidth="1.0"
    />
    {/* Front weathered clapboard wall */}
    <rect x="0" y="14" width={w} height={h} fill={wallTone} stroke="#211A15" strokeWidth="1.1" />
    {/* Subtle horizontal clapboard siding seams */}
    {Array.from({ length: Math.floor(h / 7) }).map((_, i) => (
      <line
        key={i}
        x1="0"
        y1={20 + i * 7}
        x2={w}
        y2={20 + i * 7}
        stroke="#241C17"
        strokeWidth="0.65"
        opacity="0.45"
      />
    ))}

    {/* Overhanging corrugated tin sloped gable roof (front + shaded side plane) */}
    <polygon points={`-6,16 ${w * 0.5},-5 ${w + 5},16`} fill={roofTone} stroke="#171312" strokeWidth="1.1" />
    <polygon
      points={`${w * 0.5},-5 ${w + 5},16 ${w + sideW + 3},22 ${w * 0.5 + sideW * 0.85},0`}
      fill="#262221"
      stroke="#141111"
      strokeWidth="1.0"
    />
    {/* Corrugated roof ribs */}
    {[0.25, 0.45, 0.65, 0.82].map((f) => (
      <line
        key={f}
        x1={w * 0.5 + (w * 0.5 + 4) * (f - 0.15)}
        y1={-4 + 19 * (f - 0.15)}
        x2={w * 0.5 + sideW * 0.8 + (w * 0.5 + 4) * (f - 0.15)}
        y2={1 + 21 * (f - 0.15)}
        stroke="#3E3938"
        strokeWidth="0.7"
        opacity="0.5"
      />
    ))}

    {/* Shuttered paned window catching warm early-morning lantern light */}
    <g transform={`translate(${w * 0.22}, ${14 + h * 0.28})`}>
      <rect x="-4" y="0" width="3.5" height="14" fill="#2B332C" stroke="#181B18" strokeWidth="0.6" />
      <rect x="13.5" y="0" width="3.5" height="14" fill="#2B332C" stroke="#181B18" strokeWidth="0.6" />
      <rect
        x="0"
        y="0"
        width="13"
        height="14"
        fill={litWindow ? "#F2C679" : "#2D3338"}
        stroke="#211914"
        strokeWidth="0.9"
      />
      <line x1="6.5" y1="0" x2="6.5" y2="14" stroke="#261D17" strokeWidth="0.8" />
      <line x1="0" y1="7" x2="13" y2="7" stroke="#261D17" strokeWidth="0.8" />
    </g>

    {/* Wooden front doorway + tiny porch post awning */}
    <rect x={w * 0.62} y={14 + h - 22} width="12" height="22" fill="#2A1F18" stroke="#17110D" strokeWidth="0.8" />
    <line x1={w * 0.56} y1={14 + h - 25} x2={w * 0.88} y2={14 + h - 25} stroke="#2B211A" strokeWidth="2.4" />
    <line x1={w * 0.86} y1={14 + h - 25} x2={w * 0.86} y2={14 + h} stroke="#362A22" strokeWidth="1.5" />
  </g>
);

export const Shot11WindowExterior: React.FC<{
  idPrefix: string;
  frame: Shot11FrameState;
}> = ({ idPrefix, frame }) => (
  <g>
    <defs>
      <linearGradient id={`${idPrefix}-dawn-mist`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFE6BC" stopOpacity="0.14" />
        <stop offset="52%" stopColor="#EBC6A6" stopOpacity="0.24" />
        <stop offset="100%" stopColor="#5C6470" stopOpacity="0.38" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-valley-fog`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F5D7B6" stopOpacity="0.0" />
        <stop offset="55%" stopColor="#DBC6B4" stopOpacity="0.32" />
        <stop offset="100%" stopColor="#6E737D" stopOpacity="0.46" />
      </linearGradient>
    </defs>

    {/* Soft pale morning dawn glaze unifying exterior over live HdriSkyCanvas */}
    <rect x="258" y="60" width="200" height="158" fill={`url(#${idPrefix}-dawn-mist)`} />

    {/* Far hazy Appalachian ridge + distant misty mountain layer */}
    <path d="M254,142 Q314,114 378,130 T462,120 L462,216 L254,216 Z" fill="#6B727D" opacity="0.64" />
    {/* Soft pine ridge silhouette band along mid-distant crest */}
    <path
      d="M256,158 L264,148 L272,157 L282,144 L290,155 L302,142 L312,154 L326,143 L338,156 L352,145 L364,158 L378,144 L390,155 L404,142 L418,154 L432,143 L446,156 L460,148 L460,216 L256,216 Z"
      fill="#3F4B47"
      opacity="0.72"
    />
    <path d="M254,166 Q336,152 412,162 T462,154 L462,216 L254,216 Z" fill="#323C38" opacity="0.88" />

    {/* Low morning valley haze separating distant ridges from Seam neighborhood */}
    <rect x="258" y="130" width="200" height="58" fill={`url(#${idPrefix}-valley-fog)`} />

    {/* Tiny distant background Seam shack tucked between the ridges */}
    <SeamHouse25D
      x={344}
      y={152}
      w={26}
      h={28}
      sideW={8}
      roofTone="#363231"
      wallTone="#595049"
      sideTone="#3A3430"
      smokeDrift={frame.smokeDrift * 0.6}
      litWindow={false}
    />

    {/* Left midground 2.5D weathered District 12 clapboard house */}
    <SeamHouse25D
      x={258}
      y={142}
      w={48}
      h={56}
      sideW={12}
      roofTone="#332C2A"
      wallTone="#5B4D42"
      sideTone="#382F29"
      smokeDrift={frame.smokeDrift}
      litWindow
    />

    {/* Right midground 2.5D weathered District 12 clapboard house */}
    <SeamHouse25D
      x={448}
      y={138}
      w={50}
      h={58}
      sideW={12}
      flip
      roofTone="#2F2928"
      wallTone="#52463D"
      sideTone="#332B26"
      smokeDrift={frame.smokeDrift * 1.15}
      litWindow
    />

    {/* Fluttering morning laundry strung neatly between neighbor yards */}
    <g transform="translate(274, 134) scale(0.84)">
      <FlutteringLaundryLine wavePhase={frame.laundryWave} />
    </g>

    {/* Winding dirt Seam alley & grassy verge */}
    <path d="M256,204 Q326,192 384,198 T460,194 L460,218 L256,218 Z" fill="#3B4230" />
    <path d="M320,216 Q344,196 364,192 Q378,198 394,216 Z" fill="#635345" opacity="0.88" />

    {/* Weathered split-rail wooden Seam fence running along neighbor yard */}
    <g stroke="#36271C" strokeWidth="1.9" strokeLinecap="round">
      <line x1="262" y1="196" x2="326" y2="193" />
      <line x1="262" y1="203" x2="326" y2="200" />
      {[272, 290, 308, 324].map((fx) => (
        <line key={fx} x1={fx} y1="190" x2={fx} y2="209" strokeWidth="2.3" />
      ))}
      <line x1="392" y1="193" x2="454" y2="196" />
      <line x1="392" y1="200" x2="454" y2="203" />
      {[396, 414, 432, 448].map((fx) => (
        <line key={fx} x1={fx} y1="190" x2={fx} y2="209" strokeWidth="2.3" />
      ))}
    </g>

    {/* Swaying wild grass tufts & tiny morning dandelion specks outside sill */}
    <g transform="translate(0, 212)">
      {[274, 292, 316, 342, 376, 404, 428, 444].map((wx, i) => (
        <path
          key={wx}
          d={`M${wx},2 Q${wx + (i % 2 === 0 ? -3 : 3)},-7 ${wx + (i % 2 === 0 ? -5 : 5)},-13`}
          fill="none"
          stroke={i % 2 === 0 ? "#2E4026" : "#4A6035"}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      ))}
    </g>

    {/* Diagonal frosted morning sunlight reflections on glass panes */}
    <polygon points="274,64 314,64 278,212 264,212" fill="#FFF4D8" opacity="0.14" />
    <polygon points="396,64 418,64 382,212 366,212" fill="#FFE8BC" opacity="0.09" />
  </g>
);
