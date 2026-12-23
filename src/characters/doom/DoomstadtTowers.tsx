import React from "react";
import { pivot } from "../types";
import { QuoinStrip, WindFlame, type FireStyleIds } from "./DoomstadtDefs";

export interface DoomstadtTowersProps {
  idPrefix: string;
  animate: boolean;
  hideVectorFire: boolean;
  fProps: FireStyleIds;
}

export const DoomstadtTowers: React.FC<DoomstadtTowersProps> = ({
  idPrefix,
  animate,
  hideVectorFire,
  fProps,
}) => (
  <g>
    {/* ==================== 3D OPEN COURTYARD GAP BETWEEN TOWERS ==================== */}
    <g>
      <polygon points="502,216 534,198 548,208 548,266 502,266" fill="#59465C" />
      <polygon points="502,216 534,198 534,266 502,266" fill="#A0624C" opacity="0.78" />
      <polygon points="520,210 536,192 544,198 528,216" fill="#C97E52" opacity="0.82" />
      {!hideVectorFire && (
        <WindFlame x={522} y={260} w={50} h={46} lean={10} animate={animate} delay={0.3} {...fProps} />
      )}
    </g>

    {/* ==================== DEEP 3D RECESSED ARCHWAY INTERIOR ==================== */}
    <g>
      <polygon points="498,278 564,278 564,346 498,346" fill="#211A30" />
      <polygon points="500,280 530,284 530,346 500,346" fill="#3D3148" />
      <polygon points="500,280 530,284 530,346 500,346" fill={`url(#${idPrefix}-stone-tower)`} opacity="0.4" />
      <rect x="506" y="315" width="12" height="31" rx="1" fill="#140F1F" stroke="#5A4246" strokeWidth="0.8" />
      <polygon points="530,284 560,284 560,346 530,346" fill="#2B243B" />
      <polygon points="524,346 564,346 564,340 530,340" fill="#5D4C64" opacity="0.55" />
      <rect x="500" y="280" width="60" height="8" fill="#140E1E" opacity="0.7" />
      <line x1="530" y1="284" x2="530" y2="346" stroke="#181222" strokeWidth="2.4" />
      {[522, 529, 536, 543, 550, 557].map((gx) => (
        <line key={gx} x1={gx} y1="282" x2={gx} y2="309" stroke="#181222" strokeWidth="1.9" />
      ))}
      <line x1="518" y1="291" x2="560" y2="291" stroke="#181222" strokeWidth="1.7" />
      <line x1="518" y1="300" x2="560" y2="300" stroke="#181222" strokeWidth="1.6" />
      {[522, 529, 536, 543, 550, 557].map((gx) => (
        <polygon key={`s-${gx}`} points={`${gx - 1.5},308 ${gx + 1.5},308 ${gx},313.5`} fill="#181222" />
      ))}
      <polygon points="502,299 532,302 532,307 502,304" fill="#3B2526" />
    </g>

    {/* ==================== TWIN 3D PERSPECTIVE GATEHOUSE TOWERS ==================== */}
    {/* ---------- LEFT 3D TOWER ---------- */}
    <g>
      <polygon points="446,204 468,199 468,346 446,346" fill={`url(#${idPrefix}-tl-side)`} />
      <polygon points="446,204 468,199 468,346 446,346" fill={`url(#${idPrefix}-stone-persp)`} opacity="0.65" />
      <polygon points="468,199 508,198 508,346 468,346" fill={`url(#${idPrefix}-tl-front)`} />
      <polygon points="468,199 508,198 508,346 468,346" fill={`url(#${idPrefix}-stone-tower)`} opacity="0.72" />
      <QuoinStrip x={468} yStart={206} count={10} stepY={13} fill="#5C506B" align="right" skewY={0.18} />
      <QuoinStrip x={468} yStart={206} count={10} stepY={13} fill="#887584" align="left" edgeHighlight="#9B8A9C" />
      <QuoinStrip x={508} yStart={206} count={10} stepY={13} fill="#CF8A62" align="right" edgeHighlight="#FFE084" />
      <rect x="494" y="264" width="14" height="82" fill={`url(#${idPrefix}-torch-glow)`} opacity="0.88" />
      <polygon points="446,204 508,198 508,214 446,220" fill={`url(#${idPrefix}-eave-shadow)`} />
      <rect x="484" y="216" width="10" height="2.6" fill="#4C3E58" />
      <rect x="486" y="218.5" width="6" height="19" rx="1.5" fill="#181326" />
      <rect x="484" y="237.5" width="10" height="2.2" fill="#9E828A" opacity="0.58" />
      <polygon points="444,339 468,339 468,346 444,346" fill="#3B334F" />
      <polygon points="468,339 509,339 509,346 468,346" fill="#5D4C64" stroke="#22192A" strokeWidth="0.6" />
      <g>
        <polygon points="476,252 496,252 496,310 486,320 476,310" fill="#1A1424" opacity="0.38" />
        <rect x="474" y="250" width="21" height="58" fill={`url(#${idPrefix}-banner)`} />
        <polygon points="474,308 484.5,318 495,308" fill="#1A4532" />
        <path d="M476,252 L476,307 L484.5,315 L493,307 L493,252" fill="none" stroke="#E0AC3D" strokeWidth="1.1" opacity="0.82" />
        <line x1="472" y1="250" x2="497" y2="250" stroke="#E8B23C" strokeWidth="2.6" strokeLinecap="round" />
        <ellipse cx="484.5" cy="279" rx="6.6" ry="8.6" fill="#FFAA38" opacity="0.32" />
        <circle cx="484.5" cy="279" r="4.6" fill="#F2BA3E" stroke="#8F5C1C" strokeWidth="0.8" />
      </g>
      <g>
        <polygon points="430,200 467,146 457,204" fill="#46222B" />
        <polygon points="430,200 467,146 457,204" fill={`url(#${idPrefix}-shingles-l)`} opacity="0.72" />
        <polygon points="457,204 467,146 516,192" fill="#7D352E" />
        <polygon points="457,204 467,146 516,192" fill={`url(#${idPrefix}-shingles)`} opacity="0.82" />
        <polygon points="467,146 516,192 496,196" fill="#F28F3B" opacity="0.46" />
        <line x1="467" y1="146" x2="457" y2="204" stroke="#2D151D" strokeWidth="1.8" />
        <line x1="467" y1="146" x2="516" y2="192" stroke="#FFC46A" strokeWidth="1.6" opacity="0.85" />
        <polygon points="430,200 457,204 457,208 430,203" fill="#221016" />
        <polygon points="457,204 516,192 516,196 457,208" fill="#32161B" />
        <ellipse cx="484" cy="190" rx="18" ry="6" fill="#2B110E" opacity="0.52" />
        <line x1="467" y1="146" x2="467" y2="126" stroke="#2D2330" strokeWidth="1.6" />
        <circle cx="467" cy="125.5" r="1.4" fill="#E8B84A" />
        <polygon
          points="467,126 483,131 467,136"
          fill="#3D6B4F"
          className={animate ? "anim-flag" : undefined}
          style={pivot(467, 131)}
        />
        {!hideVectorFire && (
          <WindFlame x={483} y={193} w={62} h={38} lean={24} tilt={-9} variant="roofL" animate={animate} delay={0.15} {...fProps} />
        )}
      </g>
    </g>

    {/* ---------- RIGHT 3D TOWER ---------- */}
    <g>
      <polygon points="532,208 556,199 556,346 532,344" fill={`url(#${idPrefix}-tr-side)`} />
      <polygon points="532,208 556,199 556,346 532,344" fill={`url(#${idPrefix}-stone-persp-r)`} opacity="0.6" />
      <polygon points="556,199 606,199 606,346 556,346" fill={`url(#${idPrefix}-tr-front)`} />
      <polygon points="556,199 606,199 606,346 556,346" fill={`url(#${idPrefix}-stone-tower)`} opacity="0.72" />
      <QuoinStrip x={556} yStart={205} count={10} stepY={13} fill="#D89262" align="right" skewY={0.22} />
      <QuoinStrip x={556} yStart={205} count={10} stepY={13} fill="#A38890" align="left" edgeHighlight="#FFE69A" />
      <QuoinStrip x={606} yStart={205} count={10} stepY={13} fill="#514866" align="right" edgeHighlight="#3D3450" />
      <polygon points="532,208 556,199 606,199 606,214 556,214 532,222" fill={`url(#${idPrefix}-eave-shadow)`} />
      <rect x="578" y="217" width="10" height="2.6" fill="#4B4058" />
      <rect x="580" y="219.5" width="6" height="19" rx="1.5" fill="#181326" />
      <rect x="578" y="238.5" width="10" height="2.2" fill="#8C7E92" opacity="0.55" />
      <polygon points="531,338 556,339 556,346 531,344" fill="#9E6856" opacity="0.88" />
      <polygon points="556,339 608,339 608,346 556,346" fill="#524661" stroke="#22192A" strokeWidth="0.6" />
      <g>
        <polygon points="571,252 593,252 593,310 582,320 571,310" fill="#1A1424" opacity="0.38" />
        <rect x="569" y="250" width="22" height="58" fill={`url(#${idPrefix}-banner)`} />
        <polygon points="569,308 580,318 591,308" fill="#1A4532" />
        <path d="M571,252 L571,307 L580,315 L589,307 L589,252" fill="none" stroke="#E0AC3D" strokeWidth="1.1" opacity="0.82" />
        <line x1="567" y1="250" x2="593" y2="250" stroke="#E8B23C" strokeWidth="2.6" strokeLinecap="round" />
        <ellipse cx="580" cy="279" rx="6.8" ry="8.8" fill="#FFAA38" opacity="0.3" />
        <circle cx="580" cy="279" r="4.8" fill="#F2BA3E" stroke="#8F5C1C" strokeWidth="0.8" />
      </g>
      <g>
        <polygon points="524,208 566,146 552,200" fill="#6E2E2B" />
        <polygon points="524,208 566,146 552,200" fill={`url(#${idPrefix}-shingles-l)`} opacity="0.72" />
        <polygon points="524,208 566,146 552,200" fill="#C96432" opacity="0.28" />
        <polygon points="552,200 566,146 620,192" fill="#7D352E" />
        <polygon points="552,200 566,146 620,192" fill={`url(#${idPrefix}-shingles)`} opacity="0.82" />
        <polygon points="566,146 620,192 598,195" fill="#F28F3B" opacity="0.48" />
        <line x1="566" y1="146" x2="552" y2="200" stroke="#2D151D" strokeWidth="1.8" />
        <line x1="566" y1="146" x2="620" y2="192" stroke="#FFC46A" strokeWidth="1.6" opacity="0.85" />
        <polygon points="524,208 552,200 552,204 524,212" fill="#3B1A1B" />
        <polygon points="552,200 620,192 620,196 552,204" fill="#2A1217" />
        <line x1="566" y1="146" x2="566" y2="126" stroke="#2D2330" strokeWidth="1.6" />
        <circle cx="566" cy="125.5" r="1.4" fill="#E8B84A" />
        <polygon
          points="566,126 582,131 566,136"
          fill="#3D6B4F"
          className={animate ? "anim-flag" : undefined}
          style={pivot(566, 131)}
        />
        {!hideVectorFire && (
          <WindFlame x={583} y={191} w={54} h={35} lean={19} tilt={-7} variant="roofR" alt animate={animate} delay={0.85} {...fProps} />
        )}
      </g>
    </g>

    {/* ==================== FORGED MEDIEVAL DOOMSTADT GATEHOUSE LINTEL & TORCHES ==================== */}
    <g>
      {/* Heavy forged iron mounting bolts anchoring lintel physically into both stone towers */}
      <rect x="502" y="259" width="6" height="4" fill="#231926" />
      <rect x="502" y="274" width="6" height="4" fill="#231926" />
      <rect x="560" y="259" width="6" height="4" fill="#231926" />
      <rect x="560" y="274" width="6" height="4" fill="#231926" />

      {/* Deep cast shadow under gatehouse lintel */}
      <polygon points="505,282 563,282 563,290 505,289" fill="#120C1C" opacity="0.68" />

      {/* Stepped stone & weathered iron overhang cornice above plaque */}
      <polygon points="503.5,257 564.5,257 562,253 506,253" fill="#321F24" />
      <polygon points="506,253 562,253 560,254.2 508,254.2" fill="#C97F46" opacity="0.58" />
      {/* Subtle iron crenel brackets along cornice */}
      <rect x="506" y="255.2" width="56" height="2" fill="#24151B" />

      {/* Heavy beveled forged-bronze outer frame (no sharp rounded-rect UI stroke!) */}
      <polygon
        points="505.5,257 562.5,257 563.5,281.5 504.5,281.5"
        fill={`url(#${idPrefix}-plaque-frame)`}
      />
      {/* Top inner shadow bevel & bottom warm torchlit metallic lip */}
      <polygon points="505.5,257 562.5,257 560.5,259 507.5,259" fill="#462619" opacity="0.82" />
      <polygon points="504.5,281.5 563.5,281.5 561.5,279.6 506.5,279.6" fill="#F4B258" opacity="0.72" />

      {/* Dark hammered iron & charred oak faceplate */}
      <polygon
        points="507.5,259 560.5,259 561,279.5 507,279.5"
        fill={`url(#${idPrefix}-plaque-plate)`}
      />
      <polygon
        points="507.5,259 560.5,259 561,279.5 507,279.5"
        fill={`url(#${idPrefix}-wood)`}
        opacity="0.55"
      />
      {/* Warm flickering torchlight wash rising up onto lower face of plaque */}
      <polygon
        points="507.5,259 560.5,259 561,279.5 507,279.5"
        fill={`url(#${idPrefix}-plaque-uplight)`}
      />
      {/* Aged horizontal iron seam & recessed chiseled inner groove */}
      <line x1="508" y1="269.2" x2="560" y2="269.2" stroke="#1C0D0E" strokeWidth="0.65" opacity="0.55" />
      <rect x="509" y="260.4" width="50" height="17.6" fill="none" stroke="#8C592C" strokeWidth="0.6" opacity="0.55" />

      {/* Four forged bronze corner rivets */}
      {[
        [508.8, 260.5],
        [559.2, 260.5],
        [508.5, 278],
        [559.5, 278],
      ].map(([rx, ry], idx) => (
        <g key={idx}>
          <circle cx={rx} cy={ry + 0.4} r="1.05" fill="#1C0E10" opacity="0.75" />
          <circle cx={rx} cy={ry} r="0.95" fill="#C78A42" opacity="0.88" />
        </g>
      ))}

      {/* Subtle engraved dark backing + gilded antique serif DOOMSTADT lettering */}
      <text
        x="534"
        y="272.6"
        textAnchor="middle"
        textLength="45"
        lengthAdjust="spacingAndGlyphs"
        fontFamily="Georgia, Times New Roman, serif"
        fontWeight="700"
        fontSize="7.3"
        fill="#190B0A"
        opacity="0.78"
      >
        DOOMSTADT
      </text>
      <text
        x="534"
        y="272"
        textAnchor="middle"
        textLength="45"
        lengthAdjust="spacingAndGlyphs"
        fontFamily="Georgia, Times New Roman, serif"
        fontWeight="700"
        fontSize="7.3"
        fill={`url(#${idPrefix}-plaque-text)`}
      >
        DOOMSTADT
      </text>

      {/* Warm torch bloom pools radiating richly across BOTH 3D tower corners */}
      <circle cx="506" cy="306" r="34" fill={`url(#${idPrefix}-torch-glow)`} />
      <circle cx="559" cy="306" r="36" fill={`url(#${idPrefix}-torch-glow)`} />

      {/* Left wrought-iron wall torch anchored into left tower corner */}
      <g transform="translate(506, 304)">
        <rect x="-8" y="6" width="8" height="2.4" fill="#1F1622" />
        <rect x="-9" y="3" width="2.2" height="9" rx="0.6" fill="#2A1E2B" />
        <path d="M-2.2,1.8 L-1.6,11.5 L1.6,11.5 L2.2,1.8 Z" fill="#2A1F2D" />
        <rect x="-4.2" y="0" width="8.4" height="2.6" rx="0.8" fill="#5A3C3C" />
        <rect x="-3.4" y="0" width="6.8" height="0.9" fill="#E89A4E" opacity="0.55" />
        {!hideVectorFire && (
          <WindFlame x={0} y={0} w={16} h={16} lean={3} variant="torch" animate={animate} delay={0.3} {...fProps} />
        )}
      </g>

      {/* Right wrought-iron wall torch anchored into right tower face */}
      <g transform="translate(559, 304)">
        <rect x="0" y="6" width="7" height="2.4" fill="#1F1622" />
        <rect x="6" y="3" width="2.2" height="9" rx="0.6" fill="#2A1E2B" />
        <path d="M-2.2,1.8 L-1.6,11.5 L1.6,11.5 L2.2,1.8 Z" fill="#2A1F2D" />
        <rect x="-4.2" y="0" width="8.4" height="2.6" rx="0.8" fill="#5A3C3C" />
        <rect x="-3.4" y="0" width="6.8" height="0.9" fill="#E89A4E" opacity="0.55" />
        {!hideVectorFire && (
          <WindFlame x={0} y={0} w={16} h={16} lean={3} variant="torch" alt animate={animate} delay={1.0} {...fProps} />
        )}
      </g>
    </g>
  </g>
);
