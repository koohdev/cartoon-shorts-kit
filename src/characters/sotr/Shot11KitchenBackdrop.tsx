import React from "react";
import { type Shot11FrameState } from "../../logic/sotrShot11State";
import {
  BrickHearthAndPotProp,
  FlutteringLaundryLine,
  LacedCurtainPanel,
} from "./props/Shot11KitchenProps";

interface Shot11KitchenBackdropProps {
  idPrefix: string;
  frame: Shot11FrameState;
  showHearthAndPot: boolean;
  showWindowAndLaundry: boolean;
}

/**
 * Layer 4 (exterior Seam neighborhood behind paned window) & Layer 3 (warm wooden
 * Abernathy kitchen interior: brick hearth, cast-iron pot, hanging iron skillets,
 * crooked shelves, drying herbs, plank floors & woven rag rug).
 */
export const Shot11KitchenBackdrop: React.FC<Shot11KitchenBackdropProps> = ({
  idPrefix,
  frame,
  showHearthAndPot,
  showWindowAndLaundry,
}) => (
  <g>
    <defs>
      <linearGradient id={`${idPrefix}-plank-wall`} x1="0" y1="0" x2="1" y2="0.18">
        <stop offset="0%" stopColor="#3B231A" />
        <stop offset="34%" stopColor="#523526" />
        <stop offset="70%" stopColor="#422B20" />
        <stop offset="100%" stopColor="#2F1E17" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-floor-grad`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3A251B" />
        <stop offset="50%" stopColor="#4D3122" />
        <stop offset="100%" stopColor="#241610" />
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
        <rect x="266" y="64" width="184" height="148" rx="3" />
      </clipPath>
    </defs>

    {/* Solid wooden kitchen walls framed AROUND the sunlit paned window cutout */}
    <path
      fillRule="evenodd"
      d="M-30,-20 H716 V300 H-30 Z M266,64 V212 H450 V64 Z"
      fill={`url(#${idPrefix}-plank-wall)`}
    />
    <path
      fillRule="evenodd"
      d="M-30,-20 H716 V300 H-30 Z M266,64 V212 H450 V64 Z"
      fill={`url(#${idPrefix}-wood-planks)`}
    />

    {/* Warm timber ceiling rafters & corner framing beams */}
    <rect x="-30" y="-10" width="746" height="30" fill="#2A1A12" stroke="#140C08" strokeWidth="1.5" />
    <line x1="226" y1="18" x2="226" y2="300" stroke="#24150E" strokeWidth="10" />
    <line x1="490" y1="18" x2="490" y2="300" stroke="#24150E" strokeWidth="10" />
    <rect x="-30" y="218" width="746" height="8" fill="#321F16" stroke="#140C08" strokeWidth="1" />
    {/* Lower wood wainscoting */}
    <rect x="226" y="226" width="490" height="74" fill="#2E1D15" stroke="#140C08" strokeWidth="1.2" />

    {/* Warm wide plank kitchen floor + braided oval Seam rag rug */}
    <rect x="-30" y="294" width="746" height="122" fill={`url(#${idPrefix}-floor-grad)`} />
    {[306, 326, 348, 372].map((fy) => (
      <line key={fy} x1="-30" y1={fy} x2="716" y2={fy} stroke="#1B0F0A" strokeWidth="1.2" opacity="0.58" />
    ))}
    {/* Hearth warm bounce across wooden planks */}
    <ellipse cx="148" cy="316" rx="164" ry="38" fill="#FF9838" opacity={(0.22 * Math.min(1.4, frame.fireFlicker)).toFixed(2)} />
    {/* Braided rag rug */}
    <g transform="translate(382, 336)">
      <ellipse cx="0" cy="0" rx="118" ry="22" fill="#4E2A22" stroke="#1E100C" strokeWidth="1.4" />
      <ellipse cx="0" cy="0" rx="96" ry="16" fill="none" stroke="#B8824B" strokeWidth="3.2" strokeDasharray="10 6" opacity="0.72" />
      <ellipse cx="0" cy="0" rx="70" ry="11" fill="none" stroke="#4D6659" strokeWidth="3.4" opacity="0.75" />
      <ellipse cx="0" cy="0" rx="44" ry="6.5" fill="none" stroke="#D4B284" strokeWidth="2.4" opacity="0.6" />
    </g>

    {/* Warm hearth glow sweeping across the kitchen wall planks */}
    <rect x="-30" y="-20" width="746" height="320" fill={`url(#${idPrefix}-hearth-wall-glow)`} pointerEvents="none" />

    {/* ==================== LAYER 4: LIT PANED KITCHEN WINDOW & SEAM NEIGHBORS ==================== */}
    {showWindowAndLaundry && (
      <g>
        <g clipPath={`url(#${idPrefix}-win-clip)`}>
          {/* Soft golden early-morning mist wash over live HDRI sky */}
          <rect x="266" y="64" width="184" height="148" fill="#FFE6B8" opacity="0.18" />

          {/* Distant rolling Appalachian ridge */}
          <path d="M254,154 Q320,126 392,142 T462,134 L462,216 L254,216 Z" fill="#5B6770" opacity="0.72" />
          <path d="M254,174 Q336,158 408,170 T462,160 L462,216 L254,216 Z" fill="#3D4648" opacity="0.88" />

          {/* Neighboring District 12 Seam clapboard shacks */}
          <g transform="translate(274, 152)">
            <rect x="0" y="16" width="56" height="46" fill="#4E4239" stroke="#241C16" strokeWidth="1.2" />
            <polygon points="-5,18 28,-4 61,18" fill="#2F2928" stroke="#181412" strokeWidth="1.1" />
            <rect x="38" y="-12" width="10" height="22" fill="#59362C" stroke="#21130F" strokeWidth="1" />
            {/* Rising morning chimney smoke drifting smoothly */}
            <path
              d={`M43,-14 Q${(50 + frame.smokeDrift * 0.25).toFixed(1)},-32 ${(46 + frame.smokeDrift * 0.55).toFixed(1)},-56`}
              fill="none"
              stroke="#E6DDCF"
              strokeWidth="8"
              strokeLinecap="round"
              opacity="0.32"
            />
            <rect x="14" y="28" width="13" height="14" fill="#FFD982" stroke="#2B211A" strokeWidth="1" />
            <line x1="20.5" y1="28" x2="20.5" y2="42" stroke="#2B211A" strokeWidth="0.9" />
            <line x1="14" y1="35" x2="27" y2="35" stroke="#2B211A" strokeWidth="0.9" />
          </g>

          <g transform="translate(384, 148)">
            <rect x="0" y="18" width="60" height="48" fill="#453C36" stroke="#211B16" strokeWidth="1.2" />
            <polygon points="-6,20 30,-2 66,20" fill="#2B2626" stroke="#171313" strokeWidth="1.1" />
            <rect x="10" y="-14" width="10" height="22" fill="#523228" stroke="#1E120E" strokeWidth="1" />
            <path
              d={`M15,-16 Q${(22 + frame.smokeDrift * 0.3).toFixed(1)},-36 ${(18 + frame.smokeDrift * 0.6).toFixed(1)},-60`}
              fill="none"
              stroke="#EDE4D5"
              strokeWidth="9"
              strokeLinecap="round"
              opacity="0.28"
            />
            <rect x="26" y="30" width="14" height="14" fill="#FFE094" stroke="#241C16" strokeWidth="1" />
            <line x1="33" y1="30" x2="33" y2="44" stroke="#241C16" strokeWidth="0.9" />
          </g>

          {/* Fluttering laundry strung between neighbor clapboard shacks */}
          <g transform="translate(268, 128) scale(0.96)">
            <FlutteringLaundryLine wavePhase={frame.laundryWave} />
          </g>

          {/* Ground wild grass & morning sun glint */}
          <path d="M262,212 Q308,198 358,208 T456,204 L456,218 L262,218 Z" fill="#2F3F2B" />
          <polygon points="282,64 316,64 282,212 266,212" fill="#FFF7D4" opacity="0.10" />
        </g>

        {/* Wooden sash frame & crooked window mullions */}
        <rect x="266" y="64" width="184" height="148" fill="none" stroke="#362218" strokeWidth="9" rx="2" />
        <g stroke="#2C1C14" strokeWidth="4.8">
          <line x1="358" y1="64" x2="358" y2="212" />
          <line x1="266" y1="138" x2="450" y2="138" />
        </g>
        <rect x="252" y="210" width="212" height="13" rx="2" fill="#4D3222" stroke="#180F0A" strokeWidth="1.4" />
        {/* Tiny tin herb pot resting on sunny window sill */}
        <g transform="translate(306, 200)">
          <polygon points="-7,10 7,10 9,0 -9,0" fill="#8C543B" stroke="#2B170E" strokeWidth="0.9" />
          <path d="M-2,0 Q-8,-10 -12,-14 M0,0 Q0,-12 2,-16 M2,0 Q8,-8 12,-12" fill="none" stroke="#538246" strokeWidth="2.2" strokeLinecap="round" />
        </g>

        {/* Wooden curtain rod & gentle breeze laced curtains */}
        <line x1="246" y1="54" x2="470" y2="54" stroke="#261710" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="246" cy="54" r="4" fill="#593B26" />
        <circle cx="470" cy="54" r="4" fill="#593B26" />
        <g transform="translate(254, 56)">
          <LacedCurtainPanel side="left" swayDeg={frame.curtainSwayDeg} />
        </g>
        <g transform="translate(462, 56)">
          <LacedCurtainPanel side="right" swayDeg={frame.curtainSwayDeg} />
        </g>
      </g>
    )}

    {/* ==================== LAYER 3: BRICK HEARTH, POT & HANGING SKILLETS ==================== */}
    {showHearthAndPot && (
      <g>
        {/* Main weathered brick fireplace with crackling logs & steaming cast-iron pot */}
        <g transform="translate(120, 232) scale(1.0)">
          <BrickHearthAndPotProp
            idPrefix={`${idPrefix}-hearth`}
            potSwayDeg={frame.potSwayDeg}
            fireFlicker={frame.fireFlicker}
            sparkPhase={frame.sparkPhase}
          />
        </g>

        {/* Right wall crooked hanging kitchen shelf (matching Shot 3 Seam style!) */}
        <g transform="translate(508, 102) rotate(1.6)">
          <rect x="0" y="0" width="154" height="10" rx="1.5" fill="#4A2F1F" stroke="#180F0A" strokeWidth="1.3" />
          <polygon points="18,10 26,10 18,28" fill="#1E1F26" />
          <polygon points="128,10 136,10 136,28" fill="#1E1F26" />
          {/* Crockery bowls, flour jar & tin loaf pan */}
          <path d="M18,0 A15,10 0 0,0 48,0 Z" fill="#E3D6BF" stroke="#4D3D2D" strokeWidth="1" />
          <rect x="64" y="-26" width="22" height="26" rx="3" fill="#EDE2CA" stroke="#4D3D2D" strokeWidth="1" />
          <text x="75" y="-10" textAnchor="middle" fill="#6E5238" fontSize="6" fontWeight="700" fontFamily="serif">
            FLOUR
          </text>
          <rect x="67" y="-30" width="16" height="5" fill="#8C6239" />
          <rect x="98" y="-18" width="20" height="18" rx="2" fill="#708A7A" fillOpacity="0.82" stroke="#1E2B24" strokeWidth="1" />
          <rect x="101" y="-22" width="14" height="4.5" fill="#7D5432" />
          {/* Hanging cast-iron skillets & ladles beneath shelf */}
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

        {/* Dried herb bundle hanging beside right ceiling beam */}
        <g transform="translate(626, 20) rotate(2.5)">
          <line x1="0" y1="0" x2="0" y2="16" stroke="#8C6E4A" strokeWidth="1.6" />
          <path d="M0,16 L-12,48 M0,16 L-4,54 M0,16 L5,52 M0,16 L13,46" stroke="#4D6642" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M0,16 L-8,42 M0,16 L2,46 M0,16 L9,40" stroke="#7A8E54" strokeWidth="2.0" strokeLinecap="round" />
        </g>

        {/* Split firewood basket tucked right beside brick hearth */}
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
