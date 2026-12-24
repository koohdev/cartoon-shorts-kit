import React from "react";
import { type Shot16FrameState } from "../../logic/sotrShot16State";
import { DenseGrassBank } from "./props/SotrTextureDefs";
import {
  CoveyPorchClutterProps,
  DandelionWildflowerCluster,
  HangingRibbonsProp,
  RockingChairProp,
} from "./props/Shot16PorchProps";
import {
  HangingFernBasket,
  LeaningFiddleCase,
} from "./props/Shot16FoliageAndCloth";
import { BroadleafArenaTree } from "./props/Shot0ArenaTrees";

interface Shot16CoveyHouseBackdropProps {
  idPrefix: string;
  frame: Shot16FrameState;
  showPorchClutter: boolean;
}

/**
 * Layer 4 — MASTERPIECE 2.5D Covey Wooden House & Porch at Golden Hour:
 *   - Sunlit rolling Appalachian hills & distant District 12 treetops
 *   - True 2.5D perspective wooden Covey shack with receding shaded side gable wall,
 *     pitched cedar-shingle roof, brick chimney with gentle curling hearth smoke,
 *     exposed rafter tails, sagging gutter, painted teal-blue louvered shutters,
 *     warm lit paned windows with lace curtains & overflowing flower boxes,
 *     front door with stained-glass transom & woven wreath
 *   - Elevated 2.5D timber porch deck with stone piers, diagonal lattice skirting,
 *     turned posts, ornate brackets, railings, draped patchwork quilt, front steps,
 *     picket fence, packed dirt path, and wildflower borders.
 */
export const Shot16CoveyHouseBackdrop: React.FC<Shot16CoveyHouseBackdropProps> = ({
  idPrefix,
  frame,
  showPorchClutter,
}) => {
  const smokeDrift = frame.chimneySmokePhase;

  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-sky-wash`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6BA3CC" stopOpacity="0.28" />
          <stop offset="48%" stopColor="#F5C97B" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FCE1A2" stopOpacity="0.52" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-wall-front`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A67A52" />
          <stop offset="56%" stopColor="#855E3D" />
          <stop offset="100%" stopColor="#5C3F28" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-wall-side`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#61442B" />
          <stop offset="100%" stopColor="#3B2718" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-shingle`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6E4E3D" />
          <stop offset="50%" stopColor="#4F362B" />
          <stop offset="100%" stopColor="#2E1E18" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-porch-deck`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9E6E42" />
          <stop offset="100%" stopColor="#664326" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-win-glow`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE8A3" />
          <stop offset="60%" stopColor="#F5B454" />
          <stop offset="100%" stopColor="#BD7328" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-dirt`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8F6E4C" />
          <stop offset="50%" stopColor="#705337" />
          <stop offset="100%" stopColor="#4A3623" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-grass-hill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5B8C46" />
          <stop offset="100%" stopColor="#33572A" />
        </linearGradient>
      </defs>

      {/* Soft golden-hour atmospheric tint over HDRI sky */}
      <rect width="686" height="386" fill={`url(#${idPrefix}-sky-wash)`} />

      {/* Distant golden sunlit Appalachian hills & tree clusters */}
      <path
        d="M-20,214 Q92,156 210,186 Q340,142 470,174 Q588,144 712,172 L712,300 L-20,300 Z"
        fill="#4F7054"
        opacity="0.72"
      />
      <path
        d="M-20,236 Q116,184 268,214 Q418,176 562,208 L712,190 L712,320 L-20,320 Z"
        fill={`url(#${idPrefix}-grass-hill)`}
      />

      {/* Exact Scene 0 broadleaf gnarled trees framing both sides of the Covey yard */}
      <BroadleafArenaTree x={44} y={180} r={52} seed={3} />
      <BroadleafArenaTree x={112} y={196} r={34} seed={11} />
      <BroadleafArenaTree x={578} y={194} r={38} seed={7} />
      <BroadleafArenaTree x={644} y={176} r={56} seed={19} />

      {/* Cozy ground yard lawn + packed golden-brown dirt path curving past porch steps */}
      <rect x="-20" y="246" width="726" height="150" fill="#467035" />
      <path
        d="M-20,282 Q160,262 343,274 Q520,284 712,268 L712,356 Q510,368 336,356 Q160,348 -20,364 Z"
        fill={`url(#${idPrefix}-dirt)`}
      />
      {/* Warm sunlit dirt stepping stones leading down from front steps */}
      {[
        { cx: 332, cy: 294, rx: 16, ry: 5.5 },
        { cx: 356, cy: 308, rx: 18, ry: 6 },
        { cx: 382, cy: 324, rx: 15, ry: 5 },
      ].map((s, i) => (
        <ellipse key={i} cx={s.cx} cy={s.cy} rx={s.rx} ry={s.ry} fill="#9C8D78" stroke="#4D4032" strokeWidth="1" opacity="0.85" />
      ))}

      {/* Weathered whitewashed picket fence stretching behind left and right yard */}
      <g>
        {Array.from({ length: 10 }).map((_, i) => {
          const px = 12 + i * 11;
          return (
            <polygon
              key={`pl-${i}`}
              points={`${px},218 ${px + 3.5},212 ${px + 7},218 ${px + 7},252 ${px},252`}
              fill={i % 2 === 0 ? "#D8CFB8" : "#C9BEA6"}
              stroke="#5C4D3B"
              strokeWidth="0.9"
            />
          );
        })}
        <rect x="8" y="226" width="112" height="4" fill="#BFB39A" stroke="#5C4D3B" strokeWidth="0.8" />
        <rect x="8" y="242" width="112" height="4" fill="#BFB39A" stroke="#5C4D3B" strokeWidth="0.8" />

        {Array.from({ length: 12 }).map((_, i) => {
          const px = 548 + i * 11.5;
          return (
            <polygon
              key={`pr-${i}`}
              points={`${px},216 ${px + 3.5},210 ${px + 7},216 ${px + 7},250 ${px},250`}
              fill={i % 2 === 0 ? "#D8CFB8" : "#C9BEA6"}
              stroke="#5C4D3B"
              strokeWidth="0.9"
            />
          );
        })}
        <rect x="544" y="224" width="144" height="4" fill="#BFB39A" stroke="#5C4D3B" strokeWidth="0.8" />
        <rect x="544" y="240" width="144" height="4" fill="#BFB39A" stroke="#5C4D3B" strokeWidth="0.8" />
      </g>

      {/* ==================== 2.5D COVEY WOODEN HOUSE ==================== */}
      <g>
        {/* Ground cast shadow behind house side wall */}
        <polygon points="150,248 564,248 588,232 518,220 150,224" fill="#21180E" opacity="0.34" />

        {/* Brick chimney rising above roof ridge with drifting hearth smoke */}
        <g>
          <rect x="408" y="18" width="24" height="62" fill="#7D4334" stroke="#29140E" strokeWidth="1.4" />
          <polygon points="432,18 446,10 446,68 432,80" fill="#4D271E" stroke="#29140E" strokeWidth="1.3" />
          <polygon points="404,18 436,18 450,9 418,9" fill="#9E5B48" stroke="#29140E" strokeWidth="1.2" />
          <rect x="415" y="1" width="10" height="9" rx="1" fill="#5E3328" stroke="#24120C" strokeWidth="1" />
          {/* Gentle white hearth smoke curling skyward */}
          {[0, 1, 2, 3].map((si) => {
            const p = (smokeDrift + si * 0.25) % 1;
            const cx = 424 + p * 44 + Math.sin(p * 6 + si) * 6;
            const cy = 2 - p * 38;
            return (
              <ellipse
                key={si}
                cx={cx.toFixed(1)}
                cy={cy.toFixed(1)}
                rx={(8 + p * 14).toFixed(1)}
                ry={(4.5 + p * 7).toFixed(1)}
                fill="#FFF8EC"
                opacity={((1 - p) * 0.36).toFixed(2)}
              />
            );
          })}
        </g>

        {/* RECEDING 2.5D PERSPECTIVE RIGHT SIDE WALL (shadow side) */}
        <polygon
          points="490,98 548,74 548,224 490,238"
          fill={`url(#${idPrefix}-wall-side)`}
          stroke="#21140C"
          strokeWidth="1.6"
        />
        {Array.from({ length: 12 }).map((_, i) => {
          const yy = 104 + i * 11;
          return (
            <line
              key={`sw-${i}`}
              x1="490"
              y1={yy}
              x2="548"
              y2={yy - 22}
              stroke="#291A10"
              strokeWidth="1"
              opacity="0.65"
            />
          );
        })}
        {/* Shuttered small side gable window in 2.5D perspective */}
        <polygon
          points="508,136 534,126 534,162 508,172"
          fill="#E8AA4B"
          opacity="0.72"
          stroke="#21140C"
          strokeWidth="1.3"
        />
        <line x1="521" y1="131" x2="521" y2="167" stroke="#362216" strokeWidth="1.5" />
        <line x1="508" y1="154" x2="534" y2="144" stroke="#362216" strokeWidth="1.5" />
        {/* Teal side shutters in perspective */}
        <polygon points="498,140 508,136 508,172 498,176" fill="#296E78" stroke="#18383E" strokeWidth="1" />
        <polygon points="534,126 544,122 544,158 534,162" fill="#296E78" stroke="#18383E" strokeWidth="1" />

        {/* MAIN FRONT HOUSE WALL (warm weathered plank siding) */}
        <rect x="164" y="98" width="326" height="140" fill={`url(#${idPrefix}-wall-front)`} stroke="#24160D" strokeWidth="1.8" />
        {Array.from({ length: 14 }).map((_, i) => (
          <line
            key={`fw-${i}`}
            x1="164"
            y1={106 + i * 9.6}
            x2="490"
            y2={106 + i * 9.6}
            stroke="#4A321F"
            strokeWidth="1"
            opacity="0.58"
          />
        ))}
        {/* Painted cream vertical corner trim boards */}
        <rect x="164" y="98" width="7" height="140" fill="#D4C7AD" stroke="#4D3D2D" strokeWidth="1" />
        <rect x="483" y="98" width="7" height="140" fill="#BFB298" stroke="#4D3D2D" strokeWidth="1" />

        {/* UPPER PITCHED 2.5D CEDAR-SHINGLE MAIN ROOF */}
        <polygon
          points="146,102 326,38 504,102 560,76 384,18 202,78"
          fill={`url(#${idPrefix}-shingle)`}
          stroke="#1E130D"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Shingle courses & ridge cap */}
        {Array.from({ length: 5 }).map((_, ri) => {
          const t = (ri + 1) / 6;
          const x1 = 326 + (504 - 326) * t;
          const y1 = 38 + (102 - 38) * t;
          return (
            <line
              key={`sh-${ri}`}
              x1={x1}
              y1={y1}
              x2={x1 + 56}
              y2={y1 - 26}
              stroke="#241712"
              strokeWidth="1.15"
              opacity="0.65"
            />
          );
        })}
        {/* Front gable triangle wall & small lit attic window */}
        <polygon points="154,100 326,40 498,100" fill="#996F49" stroke="#24160D" strokeWidth="1.6" />
        <polygon points="146,102 326,36 504,102 496,108 326,46 154,108" fill="#5E402B" stroke="#1E130D" strokeWidth="1.4" />
        <circle cx="326" cy="74" r="16" fill="#705136" stroke="#2B1A0E" strokeWidth="1.1" />
        <circle cx="326" cy="74" r="12.5" fill={`url(#${idPrefix}-win-glow)`} stroke="#E3D7BE" strokeWidth="2.2" />
        <path d="M314,72 Q322,64 326,64 L326,74 Z" fill="#FFF8E8" opacity="0.55" />
        <line x1="326" y1="61.5" x2="326" y2="86.5" stroke="#4D3422" strokeWidth="1.5" />
        <line x1="313.5" y1="74" x2="338.5" y2="74" stroke="#4D3422" strokeWidth="1.5" />
        <circle cx="326" cy="74" r="18.5" fill="none" stroke="#FFE9A8" strokeWidth="2.5" opacity="0.22" />

        {/* Cozy LIT PANED WINDOW (Left) with teal painted shutters, lace curtains & flower box */}
        <g transform="translate(200, 146)">
          {/* Painted teal louvered shutters slightly ajar */}
          <rect x="-15" y="0" width="14" height="52" rx="1" fill="#2A7A85" stroke="#163E45" strokeWidth="1.2" />
          <rect x="53" y="0" width="14" height="52" rx="1" fill="#2A7A85" stroke="#163E45" strokeWidth="1.2" />
          {Array.from({ length: 7 }).map((_, li) => (
            <React.Fragment key={li}>
              <line x1="-13" y1={6 + li * 6.5} x2="-3" y2={6 + li * 6.5} stroke="#1B4F57" strokeWidth="1.1" />
              <line x1="55" y1={6 + li * 6.5} x2="65" y2={6 + li * 6.5} stroke="#1B4F57" strokeWidth="1.1" />
            </React.Fragment>
          ))}
          {/* Outer frame & warm glowing glass */}
          <rect x="-2" y="-2" width="56" height="56" rx="1.5" fill="#DFD2B8" stroke="#36281C" strokeWidth="1.4" />
          <rect x="2" y="2" width="48" height="48" fill={`url(#${idPrefix}-win-glow)`} />
          {/* Soft cream lace curtains pulled back */}
          <path d="M2,2 L20,2 Q14,22 2,34 Z" fill="#FFF8E8" opacity="0.58" />
          <path d="M50,2 L32,2 Q38,22 50,34 Z" fill="#FFF8E8" opacity="0.58" />
          {/* Window mullions */}
          <line x1="26" y1="2" x2="26" y2="50" stroke="#4F3826" strokeWidth="2.2" />
          <line x1="2" y1="26" x2="50" y2="26" stroke="#4F3826" strokeWidth="2.2" />
          {/* Overflowing wooden flower box */}
          <polygon points="-6,50 58,50 55,63 -3,63" fill="#6E4A2C" stroke="#24160C" strokeWidth="1.2" />
          <path d="M-2,50 Q8,38 22,46 Q34,36 48,46 Q56,42 54,50 Z" fill="#2F783C" />
          <circle cx="8" cy="45" r="3.6" fill="#E64A3E" />
          <circle cx="20" cy="43" r="3.2" fill="#F5C438" />
          <circle cx="34" cy="44" r="3.6" fill="#DE3C5E" />
          <circle cx="46" cy="43" r="3.1" fill="#F29E38" />
        </g>

        {/* Cozy LIT PANED WINDOW (Right) with teal shutters & flower box */}
        <g transform="translate(402, 146)">
          <rect x="-15" y="0" width="14" height="52" rx="1" fill="#2A7A85" stroke="#163E45" strokeWidth="1.2" />
          <rect x="53" y="0" width="14" height="52" rx="1" fill="#2A7A85" stroke="#163E45" strokeWidth="1.2" />
          {Array.from({ length: 7 }).map((_, li) => (
            <React.Fragment key={li}>
              <line x1="-13" y1={6 + li * 6.5} x2="-3" y2={6 + li * 6.5} stroke="#1B4F57" strokeWidth="1.1" />
              <line x1="55" y1={6 + li * 6.5} x2="65" y2={6 + li * 6.5} stroke="#1B4F57" strokeWidth="1.1" />
            </React.Fragment>
          ))}
          <rect x="-2" y="-2" width="56" height="56" rx="1.5" fill="#DFD2B8" stroke="#36281C" strokeWidth="1.4" />
          <rect x="2" y="2" width="48" height="48" fill={`url(#${idPrefix}-win-glow)`} />
          <path d="M2,2 L18,2 Q12,24 2,36 Z" fill="#FFF8E8" opacity="0.52" />
          <path d="M50,2 L34,2 Q40,24 50,36 Z" fill="#FFF8E8" opacity="0.52" />
          <line x1="26" y1="2" x2="26" y2="50" stroke="#4F3826" strokeWidth="2.2" />
          <line x1="2" y1="26" x2="50" y2="26" stroke="#4F3826" strokeWidth="2.2" />
          <polygon points="-6,50 58,50 55,63 -3,63" fill="#6E4A2C" stroke="#24160C" strokeWidth="1.2" />
          <path d="M-2,50 Q10,38 24,45 Q38,37 52,48 Z" fill="#2B7038" />
          <circle cx="10" cy="44" r="3.4" fill="#F29E38" />
          <circle cx="24" cy="43" r="3.6" fill="#E64A3E" />
          <circle cx="40" cy="45" r="3.2" fill="#9B66D6" />
        </g>

        {/* Paneled Front Door with stained glass transom & floral welcome wreath */}
        <g transform="translate(302, 134)">
          <rect x="-4" y="-4" width="56" height="106" rx="1" fill="#D9CCB2" stroke="#36281C" strokeWidth="1.5" />
          {/* Stained glass transom window above door */}
          <rect x="2" y="2" width="44" height="14" fill="#2A8C7A" stroke="#36281C" strokeWidth="1" />
          <polygon points="10,2 24,16 14,16 2,2" fill="#F2BE42" opacity="0.82" />
          <polygon points="34,2 46,16 32,16 24,2" fill="#DE4B43" opacity="0.82" />
          {/* Rich teal-emerald painted wooden door */}
          <rect x="2" y="20" width="44" height="82" fill="#25636E" stroke="#18383E" strokeWidth="1.4" />
          <rect x="8" y="26" width="32" height="32" rx="1" fill="#1C4E57" stroke="#133338" strokeWidth="1.1" />
          <rect x="8" y="64" width="32" height="32" rx="1" fill="#1C4E57" stroke="#133338" strokeWidth="1.1" />
          <circle cx="40" cy="60" r="2.6" fill="#E8BA54" stroke="#4D3510" strokeWidth="0.8" />
          {/* Wildflower welcome wreath */}
          <circle cx="24" cy="42" r="9.5" fill="none" stroke="#388542" strokeWidth="3.6" />
          <circle cx="24" cy="33" r="2.2" fill="#E64A3E" />
          <circle cx="16" cy="46" r="2.1" fill="#F5C438" />
          <circle cx="32" cy="44" r="2.1" fill="#DE4B8C" />
        </g>

        {/* ==================== 2.5D ELEVATED PORCH AWNING, DECK & STEPS ==================== */}
        {/* Porch slanted shingle awning roof with exposed wooden rafters */}
        <polygon
          points="146,118 508,118 564,96 492,98 164,98"
          fill="#54382A"
          stroke="#1E130D"
          strokeWidth="1.6"
        />
        <rect x="144" y="116" width="368" height="9" rx="1" fill="#7D5636" stroke="#21140C" strokeWidth="1.4" />
        {/* Exposed eave rafter tails */}
        {Array.from({ length: 13 }).map((_, i) => (
          <rect key={`rf-${i}`} x={156 + i * 28.5} y="124" width="7" height="6" fill="#3D2618" />
        ))}

        {/* Hanging Covey porch ribbons stretched across upper rafters */}
        <g transform="translate(174, 124)">
          <HangingRibbonsProp width={310} wavePhase={frame.ribbonWavePhase} density={13} />
        </g>

        {/* Elevated 2.5D wooden porch deck & lattice skirting beneath */}
        <polygon
          points="148,236 508,236 544,218 184,218"
          fill={`url(#${idPrefix}-porch-deck)`}
          stroke="#21140C"
          strokeWidth="1.5"
        />
        {/* Perspective deck plank seams */}
        {Array.from({ length: 14 }).map((_, i) => {
          const x = 160 + i * 26;
          return (
            <line key={`dk-${i}`} x1={x} y1="236" x2={x + 28} y2="218" stroke="#3D2616" strokeWidth="1" opacity="0.58" />
          );
        })}
        {/* Porch front fascia & dark under-porch lattice skirting */}
        <rect x="148" y="236" width="360" height="28" fill="#3B2418" stroke="#1E120B" strokeWidth="1.4" />
        {/* Stone foundation piers under posts */}
        {[156, 266, 386, 494].map((px) => (
          <rect key={`sp-${px}`} x={px - 6} y="250" width="18" height="16" rx="1.5" fill="#7D7870" stroke="#2B2723" strokeWidth="1.2" />
        ))}
        {/* Diagonal wood lattice crisscross */}
        {Array.from({ length: 18 }).map((_, i) => (
          <React.Fragment key={`lt-${i}`}>
            <line x1={154 + i * 20} y1="237" x2={172 + i * 20} y2="262" stroke="#5C3D26" strokeWidth="1.5" opacity="0.7" />
            <line x1={172 + i * 20} y1="237" x2={154 + i * 20} y2="262" stroke="#5C3D26" strokeWidth="1.5" opacity="0.7" />
          </React.Fragment>
        ))}

        {/* Wooden porch steps leading right down to the dirt path */}
        <g transform="translate(290, 236)">
          <polygon points="0,0 74,0 82,12 -8,12" fill="#8C603B" stroke="#24160D" strokeWidth="1.2" />
          <polygon points="-8,12 82,12 90,24 -16,24" fill="#7D5432" stroke="#24160D" strokeWidth="1.2" />
          <polygon points="-16,24 90,24 98,38 -24,38" fill="#6E492A" stroke="#24160D" strokeWidth="1.3" />
          <rect x="-24" y="38" width="122" height="6" fill="#472E1B" stroke="#1E130B" strokeWidth="1.1" />
        </g>

        {/* Porch wooden support columns, ornate brackets & balustrades */}
        {[158, 268, 388, 496].map((px) => (
          <g key={`col-${px}`}>
            <rect x={px} y="122" width="10" height="114" fill="#C9BCA0" stroke="#36281C" strokeWidth="1.3" />
            <rect x={px + 6} y="122" width="4" height="114" fill="#8C7E66" opacity="0.65" />
            {/* Decorative corner scroll brackets */}
            <path d={`M${px - 10},125 L${px},125 L${px},138 Q${px - 2},127 ${px - 10},125 Z`} fill="#D4C7AD" stroke="#36281C" strokeWidth="0.9" />
            <path d={`M${px + 20},125 L${px + 10},125 L${px + 10},138 Q${px + 12},127 ${px + 20},125 Z`} fill="#BFB298" stroke="#36281C" strokeWidth="0.9" />
          </g>
        ))}

        {/* Left Porch Railing + Draped Covey Patchwork Quilt */}
        <g>
          <rect x="166" y="198" width="104" height="6" rx="1" fill="#D4C7AD" stroke="#36281C" strokeWidth="1.1" />
          <rect x="166" y="226" width="104" height="4" fill="#BFB298" stroke="#36281C" strokeWidth="0.9" />
          {Array.from({ length: 8 }).map((_, bi) => (
            <rect key={`bl-${bi}`} x={174 + bi * 12} y="204" width="4.5" height="22" fill="#C9BCA0" stroke="#4D3D2D" strokeWidth="0.8" />
          ))}
          {/* Colorful draped Covey patchwork quilt over left porch railing */}
          <g transform="translate(182, 196)">
            <rect x="0" y="0" width="44" height="28" rx="2" fill="#1F8572" stroke="#182C28" strokeWidth="1.1" />
            <rect x="0" y="0" width="14" height="14" fill="#D94B43" />
            <rect x="14" y="0" width="16" height="14" fill="#F2BE42" />
            <rect x="30" y="14" width="14" height="14" fill="#3B5D9E" />
            <rect x="14" y="14" width="16" height="14" fill="#C84B8C" />
            <line x1="0" y1="14" x2="44" y2="14" stroke="#241B14" strokeWidth="0.9" strokeDasharray="2 2" />
            <line x1="14" y1="0" x2="14" y2="28" stroke="#241B14" strokeWidth="0.9" strokeDasharray="2 2" />
          </g>
        </g>

        {/* Right Porch Railing */}
        <g>
          <rect x="396" y="198" width="102" height="6" rx="1" fill="#D4C7AD" stroke="#36281C" strokeWidth="1.1" />
          <rect x="396" y="226" width="102" height="4" fill="#BFB298" stroke="#36281C" strokeWidth="0.9" />
          {Array.from({ length: 8 }).map((_, bi) => (
            <rect key={`br-${bi}`} x={404 + bi * 11.8} y="204" width="4.5" height="22" fill="#C9BCA0" stroke="#4D3D2D" strokeWidth="0.8" />
          ))}
        </g>

        {/* Leaning vintage leather fiddle case resting against front house wall */}
        <LeaningFiddleCase x={372} y={208} />
        {/* Lush hanging fern baskets suspended gently from porch rafters */}
        <HangingFernBasket x={184} y={140} swayDeg={frame.rockingChairDeg * 0.65} />
        <HangingFernBasket x={480} y={140} swayDeg={-frame.rockingChairDeg * 0.55} />
        {/* Rocking chair resting peacefully on the left side of the porch */}
        <g transform="translate(198, 212)">
          <RockingChairProp tiltDeg={frame.rockingChairDeg} scale={0.96} />
        </g>
      </g>

      {/* Packed Authentic Porch & Yard Clutter */}
      {showPorchClutter && (
        <CoveyPorchClutterProps idPrefix={idPrefix} lanternGlow={frame.lanternGlow} />
      )}

      {/* Midground wildflower border hugging the house foundation & path */}
      <DenseGrassBank
        yBase={268}
        xStart={-10}
        xEnd={290}
        count={16}
        maxHeight={22}
        swayOffset={frame.flowerSwayRad * 14}
        palette={["#24542B", "#3B7D3E", "#70A84C"]}
        includeWildflowers
        seed={16}
      />
      <DenseGrassBank
        yBase={266}
        xStart={392}
        xEnd={700}
        count={16}
        maxHeight={22}
        swayOffset={frame.flowerSwayRad * 14 + 1.2}
        palette={["#24542B", "#3B7D3E", "#70A84C"]}
        includeWildflowers
        seed={24}
      />
      <DandelionWildflowerCluster x={118} y={286} swayRad={frame.flowerSwayRad} scale={0.92} seed={3} />
      <DandelionWildflowerCluster x={576} y={284} swayRad={frame.flowerSwayRad} scale={0.95} seed={7} />
    </g>
  );
};
