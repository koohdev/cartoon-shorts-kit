import React from "react";
import { type Shot10FrameState } from "../../logic/sotrShot10State";
import { SHOT10_WIN_CUTOUT_PATH, SHOT10_WIN_RECT } from "./Shot10SeamWindow";

interface Shot10BedroomBackdropProps {
  idPrefix: string;
  frame: Shot10FrameState;
  showRoom: boolean;
}

/**
 * Reusable standalone 2.5D Chipped Enamel Washbasin & Ceramic Pitcher prop.
 */
export const ChippedWashbasinProp: React.FC<{
  idPrefix: string;
  scale?: number;
}> = ({ idPrefix, scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <defs>
      <linearGradient id={`${idPrefix}-basin`} x1="0" y1="0" x2="1" y2="0.4">
        <stop offset="0%" stopColor="#EBF0F2" />
        <stop offset="52%" stopColor="#B8C2C7" />
        <stop offset="100%" stopColor="#6D767D" />
      </linearGradient>
    </defs>
    {/* Contact shadow on wooden washstand */}
    <ellipse cx="0" cy="14" rx="28" ry="5.5" fill="#170E0A" opacity="0.45" />
    {/* Wide enamel washbowl */}
    <path
      d="M-26,0 C-22,14 22,14 26,0 Z"
      fill={`url(#${idPrefix}-basin)`}
      stroke="#252A30"
      strokeWidth="1.3"
    />
    <ellipse cx="0" cy="0" rx="26" ry="5.8" fill="#DCE3E6" stroke="#252A30" strokeWidth="1.2" />
    {/* Still pale morning water meniscus inside bowl */}
    <ellipse cx="0" cy="0.8" rx="21" ry="3.8" fill="#89A8BA" opacity="0.58" />
    <path d="M-12,0.5 Q-3,-1.2 8,0.5" fill="none" stroke="#FFFFFF" strokeWidth="0.9" opacity="0.65" />
    {/* Chipped rust spots along enamel rim */}
    <circle cx="-18" cy="3.5" r="2.1" fill="#52372A" />
    <circle cx="14" cy="-3.4" r="1.7" fill="#3B2922" />
    <circle cx="-8" cy="9" r="1.4" fill="#4A3228" />
    {/* Standing chipped cream pitcher tucked inside bowl */}
    <g transform="translate(8, -14)">
      <path
        d="M-7,15 C-11,6 -9,-2 -4,-8 L4,-8 C9,-2 11,6 7,15 Z"
        fill="#E6DFD1"
        stroke="#2B241E"
        strokeWidth="1.2"
      />
      <path d="M-4,-8 L-8,-12 L4,-11 L4,-8 Z" fill="#EFE9DC" stroke="#2B241E" strokeWidth="1" />
      <path d="M7,-4 C14,-4 14,9 7,10" fill="none" stroke="#D1C7B6" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M-7,2 L-4,4 L-6,7" fill="none" stroke="#523B2E" strokeWidth="0.9" opacity="0.7" />
      <line x1="-4" y1="-2" x2="-4" y2="10" stroke="#FFF8E6" strokeWidth="1.4" opacity="0.6" />
    </g>
    {/* Draped linen hand towel hanging off left rim */}
    <path d="M-24,1 C-28,6 -29,18 -26,28 L-16,25 C-17,15 -18,6 -16,3 Z" fill="#C9BA9E" stroke="#3B2E22" strokeWidth="1" />
    <line x1="-25" y1="22" x2="-17" y2="20" stroke="#8C4838" strokeWidth="1.5" opacity="0.72" />
  </g>
);

/**
 * Layer 3 — Cramped wooden Abernathy bedroom interior:
 *   - Peeling timber plank walls painted cleanly around the crooked window cutout
 *   - Exposed slanted wooden rafters & warm morning bounce on floorboards
 *   - Braided oval Seam rag rug beside the bed
 *   - Crooked hanging wooden shelf with tin candle, folded wool cloth & jars
 *   - Rickety washstand holding the chipped enamel washbasin & pitcher
 *   - Subtle birthday chalk tally ("16 · Reaping") and framed charcoal meadow sketch
 */
export const Shot10BedroomBackdrop: React.FC<Shot10BedroomBackdropProps> = ({
  idPrefix,
  frame,
  showRoom,
}) => {
  if (!showRoom) return null;

  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-wall`} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#694E37" />
          <stop offset="44%" stopColor="#4A3628" />
          <stop offset="100%" stopColor="#261C16" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-floor`} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#3B291E" />
          <stop offset="42%" stopColor="#5C3F28" />
          <stop offset="100%" stopColor="#211610" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-sun-floor`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE1A3" stopOpacity={(0.36 * Math.min(1.3, frame.dawnPulse)).toFixed(2)} />
          <stop offset="65%" stopColor="#E6A95C" stopOpacity={(0.14 * Math.min(1.3, frame.dawnPulse)).toFixed(2)} />
          <stop offset="100%" stopColor="#D98C36" stopOpacity="0" />
        </linearGradient>
        <pattern id={`${idPrefix}-planks`} width="42" height="120" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="120" stroke="#1C130E" strokeWidth="1.5" opacity="0.58" />
          <line x1="21" y1="0" x2="21" y2="120" stroke="#241812" strokeWidth="0.9" opacity="0.38" />
          <path d="M8,16 Q12,38 7,68" fill="none" stroke="#1A120D" strokeWidth="0.7" opacity="0.28" />
          <path d="M31,42 Q36,68 29,98" fill="none" stroke="#1A120D" strokeWidth="0.7" opacity="0.26" />
          <ellipse cx="13" cy="84" rx="2.6" ry="5.4" fill="#1E140E" opacity="0.35" />
        </pattern>
      </defs>

      {/* Solid peeling timber bedroom wall painted AROUND crooked paned window cutout */}
      <path
        fillRule="evenodd"
        d={`M0,0 H686 V386 H0 Z ${SHOT10_WIN_CUTOUT_PATH}`}
        fill={`url(#${idPrefix}-wall)`}
      />
      <path
        fillRule="evenodd"
        d={`M0,0 H686 V386 H0 Z ${SHOT10_WIN_CUTOUT_PATH}`}
        fill={`url(#${idPrefix}-planks)`}
      />

      {/* Horizontal wainscoting trim & ceiling beam */}
      <rect x="0" y="0" width="686" height="24" fill="#211610" stroke="#0F0906" strokeWidth="1.5" />
      <polygon points="0,24 686,24 686,36 0,32" fill="#3B291C" stroke="#140D09" strokeWidth="1.1" />
      <rect x="0" y="256" width="686" height="10" fill="#2E2017" stroke="#120C08" strokeWidth="1.2" />

      {/* Peeling faded wood-paint strips catching warm morning side light */}
      <g fill="#7A6048" stroke="#2B1F16" strokeWidth="0.8" opacity="0.62">
        <path d="M272,26 L296,26 L290,94 Q279,100 274,84 Z" />
        <path d="M274,84 Q285,96 298,108 L280,114 Z" fill="#9E8264" />
        <path d="M562,28 L588,28 L582,82 Q570,86 564,70 Z" />
      </g>

      {/* Slanted perspective wooden floorboards */}
      <polygon points="0,266 686,266 686,386 0,386" fill={`url(#${idPrefix}-floor)`} stroke="#140D09" strokeWidth="1.8" />
      {Array.from({ length: 12 }).map((_, i) => {
        const bx = -60 + i * 74;
        const tx = 30 + i * 54;
        return (
          <line
            key={i}
            x1={tx}
            y1="266"
            x2={bx}
            y2="386"
            stroke="#1A110C"
            strokeWidth="1.3"
            opacity="0.58"
          />
        );
      })}
      {/* Warm dawn rectangle projection cast across the planks & rag rug */}
      <polygon points="44,268 232,268 418,386 154,386" fill={`url(#${idPrefix}-sun-floor)`} pointerEvents="none" />

      {/* Braided oval District 12 rag rug grounded beneath boots */}
      <g transform="translate(324, 344)">
        <ellipse cx="0" cy="4" rx="112" ry="22" fill="#140D09" opacity="0.45" />
        <ellipse cx="0" cy="0" rx="108" ry="20" fill="#5E4638" stroke="#241914" strokeWidth="1.4" />
        <ellipse cx="0" cy="0" rx="88" ry="15.5" fill="none" stroke="#8C6B4E" strokeWidth="4.2" strokeDasharray="10 6" opacity="0.72" />
        <ellipse cx="0" cy="0" rx="64" ry="11" fill="none" stroke="#45544E" strokeWidth="3.6" strokeDasharray="8 5" opacity="0.78" />
        <ellipse cx="0" cy="0" rx="40" ry="7" fill="none" stroke="#9E6244" strokeWidth="3.2" opacity="0.75" />
      </g>

      {/* Crooked wooden sash window frame & bent mullions matching cutout tilt */}
      <g transform={`rotate(${SHOT10_WIN_RECT.tiltDeg} ${SHOT10_WIN_RECT.cx} ${SHOT10_WIN_RECT.cy})`}>
        <rect
          x={SHOT10_WIN_RECT.x}
          y={SHOT10_WIN_RECT.y}
          width={SHOT10_WIN_RECT.w}
          height={SHOT10_WIN_RECT.h}
          fill="none"
          stroke="#2E1F16"
          strokeWidth="9"
          rx="2"
        />
        <line x1="136" y1="44" x2="138" y2="256" stroke="#261A12" strokeWidth="5.2" />
        <line x1="40" y1="118" x2="234" y2="120" stroke="#261A12" strokeWidth="5" />
        <line x1="40" y1="186" x2="234" y2="184" stroke="#261A12" strokeWidth="5" />
        {/* Warm golden dawn inner rim glowing along right window jamb */}
        <line x1="229" y1="48" x2="229" y2="252" stroke="#FFE1A6" strokeWidth="1.9" opacity="0.72" />
        <line x1="44" y1="252" x2="230" y2="252" stroke="#FFE1A6" strokeWidth="1.6" opacity="0.62" />
        {/* Cracked weathered timber windowsill + tiny birthday wildflower jar */}
        <rect x="24" y="254" width="226" height="15" rx="2" fill="#4A3222" stroke="#18100A" strokeWidth="1.4" />
        <line x1="26" y1="256" x2="246" y2="256" stroke="#F5C982" strokeWidth="1.3" opacity="0.52" />
        <g transform="translate(216, 250) scale(0.86)">
          <rect x="-6" y="-14" width="12" height="14" rx="2" fill="#9BC0CC" fillOpacity="0.62" stroke="#2A3A40" strokeWidth="0.9" />
          <line x1="-2" y1="-14" x2="-5" y2="-24" stroke="#4D6E3C" strokeWidth="1.3" />
          <line x1="2" y1="-14" x2="5" y2="-26" stroke="#4D6E3C" strokeWidth="1.3" />
          <circle cx="-5" cy="-25" r="2.8" fill="#F2CA46" />
          <circle cx="5" cy="-27" r="2.6" fill="#FAF6EC" />
        </g>
      </g>

      {/* Faded patchwork side curtain tied loosely beside window */}
      <path d="M12,24 C46,66 32,174 44,270 L0,270 L0,24 Z" fill="#4A3931" stroke="#1C1410" strokeWidth="1.2" opacity="0.94" />
      <path d="M226,24 C252,70 242,158 258,266 L276,266 L276,24 Z" fill="#3B2C25" stroke="#18110E" strokeWidth="1.2" opacity="0.9" />

      {/* ==================== CROOKED WOODEN WALL SHELF ==================== */}
      <g transform="translate(306, 98) rotate(2.6)">
        <rect x="0" y="0" width="186" height="9" rx="1.5" fill="#4F3422" stroke="#1A100A" strokeWidth="1.2" />
        <line x1="2" y1="1.5" x2="184" y2="1.5" stroke="#C9965E" strokeWidth="1.1" opacity="0.45" />
        {/* Iron brackets */}
        <polygon points="18,9 26,9 18,26" fill="#1F2229" />
        <polygon points="158,9 166,9 166,26" fill="#1F2229" />
        {/* Folded worn Seam wool scarf / linen stack */}
        <rect x="18" y="-11" width="40" height="11" rx="2" fill="#4E5B52" stroke="#1F2622" strokeWidth="1" />
        <rect x="21" y="-19" width="34" height="8" rx="2" fill="#8C5942" stroke="#2B1C14" strokeWidth="1" />
        {/* Tin candle holder & stub */}
        <g transform="translate(88, -16)">
          <ellipse cx="0" cy="14" rx="10" ry="2.8" fill="#5C626B" stroke="#1B1E24" strokeWidth="0.9" />
          <rect x="-4" y="0" width="8" height="14" rx="1" fill="#EDE4CE" stroke="#4D4232" strokeWidth="0.9" />
          <line x1="0" y1="0" x2="0" y2="-4" stroke="#2B1F18" strokeWidth="1.2" />
        </g>
        {/* Amber glass salve jar & carved wooden comb */}
        <rect x="116" y="-20" width="16" height="20" rx="2" fill="#8F6338" fillOpacity="0.82" stroke="#24180D" strokeWidth="1" />
        <rect x="118" y="-24" width="12" height="5" fill="#634022" />
        <rect x="144" y="-8" width="26" height="8" rx="1.5" fill="#8C6542" stroke="#2B1D12" strokeWidth="0.9" />
        {[147, 151, 155, 159, 163, 167].map((tx) => (
          <line key={tx} x1={tx} y1="-4" x2={tx} y2="0" stroke="#362415" strokeWidth="1" />
        ))}
      </g>

      {/* Small pinned charcoal paper & birthday chalk tally ("16") */}
      <g transform="translate(526, 78) rotate(-3)">
        <rect x="0" y="0" width="52" height="62" rx="1" fill="#CFC4AE" stroke="#3B2E22" strokeWidth="1.3" />
        <circle cx="26" cy="4" r="2.2" fill="#595D66" />
        <path d="M10,48 Q24,22 42,40" fill="none" stroke="#38302A" strokeWidth="1.4" opacity="0.7" />
        <text x="26" y="25" textAnchor="middle" fill="#4A3426" fontSize="13" fontWeight="700" fontFamily="serif">
          16
        </text>
        <text x="26" y="56" textAnchor="middle" fill="#5E4D3E" fontSize="5.4" fontWeight="600" letterSpacing="0.8">
          REAPING
        </text>
      </g>

      {/* ==================== RICKETY WOODEN WASHSTAND & CHIPPED WASHBASIN ==================== */}
      <g transform="translate(592, 232)">
        {/* Stand legs & lower shelf */}
        <rect x="-32" y="18" width="7" height="68" fill="#3B271B" stroke="#160E09" strokeWidth="1.1" />
        <rect x="25" y="18" width="7" height="68" fill="#2E1E15" stroke="#160E09" strokeWidth="1.1" />
        <rect x="-30" y="58" width="60" height="7" fill="#3D291C" stroke="#160E09" strokeWidth="1" />
        {/* Tabletop */}
        <polygon points="-40,14 40,14 36,22 -36,22" fill="#543824" stroke="#1A100A" strokeWidth="1.2" />
        <polygon points="-44,8 44,8 40,14 -40,14" fill="#6E4A30" stroke="#1A100A" strokeWidth="1.2" />
        {/* Chipped enamel washbasin & pitcher */}
        <g transform="translate(0, 4)">
          <ChippedWashbasinProp idPrefix={`${idPrefix}-wb`} scale={1.06} />
        </g>
      </g>

      {/* Recessed wooden bedroom doorway jamb along far-right edge */}
      <g transform="translate(646, 56)">
        <rect x="0" y="0" width="44" height="224" fill="#1C1410" stroke="#0D0806" strokeWidth="1.4" />
        <rect x="-6" y="-6" width="50" height="10" fill="#38271C" stroke="#140D09" strokeWidth="1.1" />
        <rect x="-6" y="0" width="8" height="226" fill="#422E21" stroke="#140D09" strokeWidth="1.1" />
        <circle cx="12" cy="118" r="3" fill="#B89048" stroke="#36240D" strokeWidth="0.8" />
      </g>
    </g>
  );
};
