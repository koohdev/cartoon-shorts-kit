import React from "react";
import { type Shot11FrameState } from "../../logic/sotrShot11State";
import {
  BrickHearthAndPotProp,
  LacedCurtainPanel,
} from "./props/Shot11KitchenProps";
import { Shot11WindowExterior } from "./props/Shot11WindowExterior";

interface Shot11KitchenBackdropProps {
  idPrefix: string;
  frame: Shot11FrameState;
  showHearthAndPot: boolean;
  showWindowAndLaundry: boolean;
}

const KITCHEN_DUST_MOTES: Array<[number, number, number]> = [
  [292, 108, 1.3], [324, 148, 1.1], [358, 126, 1.5], [392, 174, 1.2],
  [416, 144, 1.4], [344, 196, 1.1], [378, 224, 1.3], [434, 212, 1.1],
];

/**
 * 2.5D Perspective Wooden House Interior for Shot 11 (Abernathy Seam Kitchen):
 *   - Back wall inset with angled shaded left/right perspective return walls
 *   - Receding ceiling rafters & converging perspective wide-plank floorboards
 *   - Real recessed 2.5D paned window jambs & sill looking out onto realistic
 *     District 12 Seam neighborhood (Shot11WindowExterior)
 *   - 2.5D protruding brick hearth & chimney breast with right return wall & mantel depth
 *   - Beveled hanging shelf with cast wall shadow & sunlit floating dust motes
 */
export const Shot11KitchenBackdrop: React.FC<Shot11KitchenBackdropProps> = ({
  idPrefix,
  frame,
  showHearthAndPot,
  showWindowAndLaundry,
}) => (
  <g>
    <defs>
      <linearGradient id={`${idPrefix}-back-wall`} x1="0" y1="0" x2="1" y2="0.16">
        <stop offset="0%" stopColor="#3B231A" />
        <stop offset="36%" stopColor="#563828" />
        <stop offset="72%" stopColor="#452C20" />
        <stop offset="100%" stopColor="#321F17" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-side-wall-l`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#24150E" />
        <stop offset="100%" stopColor="#362016" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-side-wall-r`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#332017" />
        <stop offset="100%" stopColor="#1F120C" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-floor-grad`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#382319" />
        <stop offset="48%" stopColor="#4F3223" />
        <stop offset="100%" stopColor="#22140E" />
      </linearGradient>
      <radialGradient id={`${idPrefix}-hearth-wall-glow`} cx="18%" cy="62%" r="48%">
        <stop offset="0%" stopColor="#FF9E3D" stopOpacity={(0.36 * Math.min(1.4, frame.fireFlicker)).toFixed(2)} />
        <stop offset="55%" stopColor="#E66E24" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#E66E24" stopOpacity="0" />
      </radialGradient>
      <pattern id={`${idPrefix}-wood-planks`} width="64" height="32" patternUnits="userSpaceOnUse">
        <line x1="0" y1="0" x2="0" y2="32" stroke="#1E110B" strokeWidth="1.2" opacity="0.45" />
        <line x1="32" y1="0" x2="32" y2="32" stroke="#1E110B" strokeWidth="1.0" opacity="0.38" />
        <path d="M4,12 Q16,10 28,14 M36,24 Q48,22 60,26" stroke="#85583B" strokeWidth="0.9" opacity="0.22" fill="none" />
      </pattern>
      <clipPath id={`${idPrefix}-win-clip`}>
        <rect x="266" y="64" width="184" height="148" rx="2" />
      </clipPath>
    </defs>

    {/* ==================== 2.5D PERSPECTIVE ROOM SHELL ==================== */}
    {/* Central back wall framed AROUND the open window cutout so live HDRI sky shines through */}
    <path
      fillRule="evenodd"
      d="M78,18 H608 V292 H78 Z M266,64 V212 H450 V64 Z"
      fill={`url(#${idPrefix}-back-wall)`}
    />
    <path
      fillRule="evenodd"
      d="M78,18 H608 V292 H78 Z M266,64 V212 H450 V64 Z"
      fill={`url(#${idPrefix}-wood-planks)`}
    />

    {/* Angled shaded 2.5D left & right return side walls converging inward */}
    <polygon points="-30,-20 78,18 78,292 -30,330" fill={`url(#${idPrefix}-side-wall-l)`} stroke="#140C08" strokeWidth="1.4" />
    <polygon points="716,-20 608,18 608,292 716,330" fill={`url(#${idPrefix}-side-wall-r)`} stroke="#140C08" strokeWidth="1.4" />
    {/* Subtle vertical plank seams along perspective side walls */}
    {[16, 46].map((x) => (
      <line key={`sl-${x}`} x1={x} y1={-4 + x * 0.3} x2={x} y2={316 - x * 0.3} stroke="#140B07" strokeWidth="1.1" opacity="0.52" />
    ))}
    {[640, 676].map((x) => (
      <line key={`sr-${x}`} x1={x} y1={-4 + (716 - x) * 0.3} x2={x} y2={316 - (716 - x) * 0.3} stroke="#120A07" strokeWidth="1.1" opacity="0.52" />
    ))}

    {/* Angled 2.5D wooden ceiling & receding rafters */}
    <polygon points="-30,-20 716,-20 608,18 78,18" fill="#21140E" stroke="#120A07" strokeWidth="1.3" />
    <line x1="78" y1="18" x2="78" y2="292" stroke="#1E110B" strokeWidth="9" />
    <line x1="608" y1="18" x2="608" y2="292" stroke="#1E110B" strokeWidth="9" />
    {/* Heavy angled ceiling beams converging toward back vanishing point */}
    <line x1="150" y1="-20" x2="212" y2="18" stroke="#160D09" strokeWidth="12" />
    <line x1="343" y1="-20" x2="343" y2="18" stroke="#160D09" strokeWidth="10" />
    <line x1="536" y1="-20" x2="474" y2="18" stroke="#160D09" strokeWidth="12" />
    {/* Corner wainscoting & angled chair rails */}
    <line x1="78" y1="218" x2="608" y2="218" stroke="#26160E" strokeWidth="7" />
    <line x1="-30" y1="242" x2="78" y2="218" stroke="#1E110B" strokeWidth="7" />
    <line x1="608" y1="218" x2="716" y2="242" stroke="#1E110B" strokeWidth="7" />
    <rect x="226" y="222" width="382" height="70" fill="#2E1D15" stroke="#140C08" strokeWidth="1.2" opacity="0.88" />
    {/* Subtle vertical structural timber posts framing center window bay */}
    <rect x="222" y="18" width="12" height="274" fill="#26160F" stroke="#140C08" strokeWidth="1.2" />
    <rect x="486" y="18" width="12" height="274" fill="#26160F" stroke="#140C08" strokeWidth="1.2" />

    {/* 2.5D Perspective plank floor converging toward center vanishing point (343, 162) */}
    <polygon points="-30,330 78,292 608,292 716,330 716,416 -30,416" fill={`url(#${idPrefix}-floor-grad)`} />
    {[304, 322, 344, 368].map((fy) => (
      <line key={fy} x1="-30" y1={fy} x2="716" y2={fy} stroke="#1B0F0A" strokeWidth="1.15" opacity="0.52" />
    ))}
    {/* Converging perspective floorboard seams */}
    {[-80, 48, 162, 260, 343, 426, 524, 638, 766].map((bx) => {
      const tx = 343 + (bx - 343) * 0.62;
      return (
        <line
          key={bx}
          x1={tx.toFixed(1)}
          y1="292"
          x2={bx}
          y2="416"
          stroke="#190E09"
          strokeWidth="1.1"
          opacity="0.48"
        />
      );
    })}
    {/* Hearth warm bounce across wooden planks */}
    <ellipse cx="148" cy="316" rx="164" ry="38" fill="#FF9838" opacity={(0.22 * Math.min(1.4, frame.fireFlicker)).toFixed(2)} />
    {/* Braided oval rag rug */}
    <g transform="translate(382, 336)">
      <ellipse cx="0" cy="0" rx="118" ry="22" fill="#4E2A22" stroke="#1E100C" strokeWidth="1.4" />
      <ellipse cx="0" cy="0" rx="96" ry="16" fill="none" stroke="#B8824B" strokeWidth="3.2" strokeDasharray="10 6" opacity="0.72" />
      <ellipse cx="0" cy="0" rx="70" ry="11" fill="none" stroke="#4D6659" strokeWidth="3.4" opacity="0.75" />
      <ellipse cx="0" cy="0" rx="44" ry="6.5" fill="none" stroke="#D4B284" strokeWidth="2.4" opacity="0.6" />
    </g>

    {/* Warm hearth glow sweeping across the kitchen wall planks */}
    <rect x="-30" y="-20" width="746" height="320" fill={`url(#${idPrefix}-hearth-wall-glow)`} pointerEvents="none" />

    {/* ==================== LAYER 4: RECESSED 2.5D WINDOW & REALISTIC SEAM VISTA ==================== */}
    {showWindowAndLaundry && (
      <g>
        <g clipPath={`url(#${idPrefix}-win-clip)`}>
          <Shot11WindowExterior idPrefix={`${idPrefix}-ext`} frame={frame} />
        </g>

        {/* 2.5D Recessed window inner jambs (left/right bevels + header reveal shadow) */}
        <polygon points="266,64 275,70 275,206 266,212" fill="#2A1A12" opacity="0.88" />
        <polygon points="450,64 441,70 441,206 450,212" fill="#1F130D" opacity="0.88" />
        <polygon points="266,64 450,64 441,70 275,70" fill="#1A0F0A" opacity="0.92" />

        {/* Wooden sash frame & beveled mullions */}
        <rect x="266" y="64" width="184" height="148" fill="none" stroke="#3B251A" strokeWidth="8.5" rx="2" />
        <g stroke="#2B1B13" strokeWidth="4.4">
          <line x1="358" y1="64" x2="358" y2="212" />
          <line x1="266" y1="138" x2="450" y2="138" />
        </g>
        <line x1="356" y1="68" x2="356" y2="208" stroke="#85583B" strokeWidth="0.9" opacity="0.45" />
        {/* Deep projecting 2.5D sunlit wooden windowsill + underside shadow */}
        <polygon points="254,209 462,209 468,218 248,218" fill="#5E3D2A" stroke="#180F0A" strokeWidth="1.2" />
        <rect x="248" y="218" width="220" height="7" rx="1.2" fill="#2F1C13" stroke="#140C08" strokeWidth="1.1" />
        <polygon points="252,225 464,225 456,232 260,232" fill="#140B07" opacity="0.42" />

        {/* Small terracotta herb pot resting cleanly on sunlit windowsill */}
        <g transform="translate(306, 200)">
          <polygon points="-7,10 7,10 9,0 -9,0" fill="#8C543B" stroke="#2B170E" strokeWidth="0.9" />
          <path d="M-2,0 Q-8,-10 -12,-14 M0,0 Q0,-12 2,-16 M2,0 Q8,-8 12,-12" fill="none" stroke="#538246" strokeWidth="2.2" strokeLinecap="round" />
        </g>

        {/* Wooden curtain rod & gentle breeze laced curtains */}
        <line x1="244" y1="54" x2="472" y2="54" stroke="#261710" strokeWidth="4.6" strokeLinecap="round" />
        <circle cx="244" cy="54" r="4" fill="#593B26" />
        <circle cx="472" cy="54" r="4" fill="#593B26" />
        <g transform="translate(254, 56)">
          <LacedCurtainPanel side="left" swayDeg={frame.curtainSwayDeg} />
        </g>
        <g transform="translate(462, 56)">
          <LacedCurtainPanel side="right" swayDeg={frame.curtainSwayDeg} />
        </g>

        {/* Subtle sunlit atmospheric dust motes drifting inside window sunbeam (Shot 10 style) */}
        <g pointerEvents="none">
          {KITCHEN_DUST_MOTES.map(([dx, dy, r], idx) => (
            <circle
              key={idx}
              cx={(dx + Math.sin(frame.steamPhase * 0.45 + idx * 1.3) * 6).toFixed(1)}
              cy={(dy - ((frame.progress * 18 + idx * 5) % 16)).toFixed(1)}
              r={r}
              fill="#FFF2C8"
              opacity={(0.26 + 0.22 * Math.sin(frame.steamPhase * 0.65 + idx)).toFixed(2)}
            />
          ))}
        </g>
      </g>
    )}

    {/* ==================== LAYER 3: 2.5D PROJECTING BRICK HEARTH & SHELF ==================== */}
    {showHearthAndPot && (
      <g>
        {/* 2.5D shaded side return depth plane of protruding brick chimney breast */}
        <polygon points="206,20 226,34 226,286 206,294" fill="#321A14" stroke="#1C0E0A" strokeWidth="1.2" />
        <polygon points="224,134 240,141 240,154 224,148" fill="#2B1A12" stroke="#140C08" strokeWidth="1.0" />
        <g transform="translate(120, 232) scale(1.0)">
          <BrickHearthAndPotProp
            idPrefix={`${idPrefix}-hearth`}
            potSwayDeg={frame.potSwayDeg}
            fireFlicker={frame.fireFlicker}
            sparkPhase={frame.sparkPhase}
          />
        </g>

        {/* 2.5D hanging kitchen shelf (top bevel, front lip, underside shadow & skillets) */}
        <g transform="translate(502, 102) rotate(1.4)">
          <polygon points="4,10 156,10 148,17 12,17" fill="#180E0A" opacity="0.48" />
          <polygon points="-4,0 154,0 148,-5 4,-5" fill="#63402A" stroke="#1C1009" strokeWidth="1.0" />
          <rect x="0" y="0" width="154" height="10" rx="1.2" fill="#4A2F1F" stroke="#180F0A" strokeWidth="1.3" />
          <polygon points="18,10 26,10 18,28" fill="#1E1F26" />
          <polygon points="128,10 136,10 136,28" fill="#1E1F26" />
          <path d="M18,0 A15,10 0 0,0 48,0 Z" fill="#E3D6BF" stroke="#4D3D2D" strokeWidth="1" />
          <rect x="64" y="-26" width="22" height="26" rx="3" fill="#EDE2CA" stroke="#4D3D2D" strokeWidth="1" />
          <text x="75" y="-10" textAnchor="middle" fill="#6E5238" fontSize="6" fontWeight="700" fontFamily="serif">
            FLOUR
          </text>
          <rect x="67" y="-30" width="16" height="5" fill="#8C6239" />
          <rect x="98" y="-18" width="20" height="18" rx="2" fill="#708A7A" fillOpacity="0.82" stroke="#1E2B24" strokeWidth="1" />
          <rect x="101" y="-22" width="14" height="4.5" fill="#7D5432" />
          {[
            { x: 32, r: 16, h: 24 },
            { x: 76, r: 12.5, h: 19 },
            { x: 118, r: 19, h: 28 },
          ].map((sk, i) => (
            <g key={i} transform={`translate(${sk.x}, 10)`}>
              <line x1="0" y1="0" x2="0" y2={sk.h} stroke="#1B1B20" strokeWidth="4" strokeLinecap="round" />
              <circle cx="0" cy={sk.h + sk.r - 1} r={sk.r} fill="#1C1C23" stroke="#0C0C10" strokeWidth="1.4" />
              <circle cx="0" cy={sk.h + sk.r - 1} r={sk.r * 0.72} fill="#2A262B" />
              <path
                d={`M${-sk.r * 0.55},${sk.h + sk.r - 8} A${sk.r * 0.75},${sk.r * 0.75} 0 0,0 ${-sk.r * 0.25},${sk.h + sk.r + 8}`}
                fill="none"
                stroke="#F29E48"
                strokeWidth="1.3"
                opacity="0.48"
              />
            </g>
          ))}
        </g>

        {/* Dried herb bundle hanging beside right ceiling rafter */}
        <g transform="translate(612, 20) rotate(2.5)">
          <line x1="0" y1="0" x2="0" y2="16" stroke="#8C6E4A" strokeWidth="1.6" />
          <path d="M0,16 L-12,48 M0,16 L-4,54 M0,16 L5,52 M0,16 L13,46" stroke="#4D6642" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M0,16 L-8,42 M0,16 L2,46 M0,16 L9,40" stroke="#7A8E54" strokeWidth="2.0" strokeLinecap="round" />
        </g>

        {/* Split firewood basket tucked beside 2.5D brick hearth */}
        <g transform="translate(216, 274)">
          <ellipse cx="14" cy="24" rx="22" ry="5" fill="#140C08" opacity="0.52" />
          <path d="M-8,6 L36,6 L32,24 L-4,24 Z" fill="#6E4B32" stroke="#24150C" strokeWidth="1.2" />
          {[0, 10, 20, 28].map((lx, i) => (
            <circle key={i} cx={lx} cy="4" r="5" fill="#C98A54" stroke="#361E14" strokeWidth="0.9" />
          ))}
        </g>
      </g>
    )}
  </g>
);
