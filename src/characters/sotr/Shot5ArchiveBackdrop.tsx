import React from "react";
import { type Shot5FrameState } from "../../logic/sotrShot5State";

interface Shot5ArchiveBackdropProps {
  idPrefix: string;
  frame: Shot5FrameState;
  showAirships: boolean;
}

const ARCHIVE_DRAWERS = [
  // Row 0 (top)
  { x: 146, y: 120, num: "XLVI" },
  { x: 278, y: 120, num: "XLVII" },
  { x: 410, y: 120, num: "XLVIII" },
  // Row 1 (center - L slot is hollowed out for sliding hero drawer!)
  { x: 146, y: 194, num: "XLIX" },
  { x: 410, y: 194, num: "LI" },
  // Row 2 (lower)
  { x: 146, y: 268, num: "LII" },
  { x: 278, y: 268, num: "LIII" },
  { x: 410, y: 268, num: "LIV" },
];

/**
 * Reusable Art Deco luxury Capitol dirigible / Zeppelin gliding between marble spires
 * (ribbed tapered hull, cruciform stabilizers, suspended glass gondola & engine nacelles).
 */
export const CapitolAirship: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
}> = ({ x, y, scale = 1, flip = false }) => (
  <g transform={`translate(${x}, ${y}) scale(${flip ? -scale : scale}, ${scale})`}>
    {/* Vertical dorsal & ventral tail stabilizers with gold trim */}
    <polygon points="-18,-3 -27,-9.5 -25,-2 -16,-1.5" fill="#A68F6B" stroke="#4D3D2A" strokeWidth="0.6" />
    <polygon points="-18,3 -26,8.5 -24,2 -16,1.5" fill="#8C7654" stroke="#4D3D2A" strokeWidth="0.6" />
    {/* Horizontal port/starboard stabilizer wing */}
    <polygon points="-17,0 -27,-1.4 -27,1.4 -17,0.8" fill="#DFCEAE" stroke="#5C4932" strokeWidth="0.45" />
    {/* Suspended panoramic glass passenger gondola & support struts */}
    <line x1="-8" y1="5.2" x2="-6" y2="8.8" stroke="#4F402C" strokeWidth="0.6" />
    <line x1="7" y1="5.2" x2="5" y2="8.8" stroke="#4F402C" strokeWidth="0.6" />
    <path d="M-9.5,8.2 L9.5,8.2 L7.2,12.2 L-7.8,12.2 Z" fill="#3B2D22" stroke="#1E150F" strokeWidth="0.6" />
    {/* Glowing amber gondola observation windows */}
    <rect x="-6.2" y="9.1" width="2.1" height="1.8" rx="0.4" fill="#FFE6A3" />
    <rect x="-3.1" y="9.1" width="2.1" height="1.8" rx="0.4" fill="#FFE6A3" />
    <rect x="0" y="9.1" width="2.1" height="1.8" rx="0.4" fill="#FFE6A3" />
    <rect x="3.1" y="9.1" width="2.1" height="1.8" rx="0.4" fill="#FFE6A3" />
    {/* Twin streamlined outboard engine nacelles */}
    <rect x="-12.5" y="5.6" width="5.2" height="2" rx="1" fill="#594734" stroke="#2B2117" strokeWidth="0.4" />
    {/* Tapered Art Deco dirigible hull (sleek flat-bottom cigar, NOT a fish!) */}
    <path
      d="M-24,0 C-22,-5.8 -8,-7.4 10,-6.6 C20,-6.1 26,-3.2 28.5,0 C26,3.2 20,5.6 10,6.1 C-8,6.6 -22,5.0 -24,0 Z"
      fill="#EAE0C8"
      stroke="#5C4A33"
      strokeWidth="0.7"
    />
    {/* Upper sunlit highlight & lower hull shadow band */}
    <path
      d="M-19,-3.2 C-8,-5.8 10,-5.4 22,-3.0"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="1.2"
      opacity="0.55"
    />
    <path
      d="M-21,2.6 C-8,5.0 10,4.8 24,2.0"
      fill="none"
      stroke="#8A7456"
      strokeWidth="1.8"
      opacity="0.55"
    />
    {/* Structural rib seams & gilded Art Deco nose ring */}
    <line x1="-10" y1="-6.4" x2="-10" y2="5.8" stroke="#9C8462" strokeWidth="0.45" opacity="0.55" />
    <line x1="2" y1="-6.9" x2="2" y2="6.0" stroke="#9C8462" strokeWidth="0.45" opacity="0.55" />
    <line x1="14" y1="-6.2" x2="14" y2="5.5" stroke="#9C8462" strokeWidth="0.45" opacity="0.55" />
    <path d="M23.5,-4.0 C24.8,-1.5 24.8,1.5 23.5,3.8" fill="none" stroke="#D9A32A" strokeWidth="1.1" />
    <line x1="-19" y1="0" x2="27.5" y2="0" stroke="#C9963A" strokeWidth="0.85" opacity="0.8" />
    {/* Subtle warm bow navigation light */}
    <circle cx="28.3" cy="0" r="1" fill="#FFF0B8" />
  </g>
);

/**
 * Layer 4 & Layer 3 — Grand recessed arched Capitol windows with radial stone voussoirs,
 * leaded fanlight tracery, golden atmospheric spill, neoclassical marble Capitol skyline
 * & sleek Art Deco dirigibles behind the carved dark mahogany archive cabinet.
 */
export const Shot5ArchiveBackdrop: React.FC<Shot5ArchiveBackdropProps> = ({
  idPrefix,
  frame,
  showAirships,
}) => (
  <g>
    <defs>
      {/* Rich carved dark mahogany wood grain texture */}
      <pattern id={`${idPrefix}-mahogany`} width="36" height="24" patternUnits="userSpaceOnUse">
        <rect width="36" height="24" fill="#2E1510" />
        <path d="M0,4 Q18,2 36,5 M0,12 Q16,15 36,11 M0,20 Q20,18 36,21" stroke="#472017" strokeWidth="1.2" fill="none" opacity="0.72" />
        <path d="M0,8 H36 M0,16 H36" stroke="#1A0B08" strokeWidth="0.8" opacity="0.5" />
      </pattern>
      <linearGradient id={`${idPrefix}-brass`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFE696" />
        <stop offset="48%" stopColor="#C9963A" />
        <stop offset="100%" stopColor="#694612" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-spire`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#F5EAD2" />
        <stop offset="48%" stopColor="#CEBC9A" />
        <stop offset="100%" stopColor="#7C684C" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-gold-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#4F4147" stopOpacity="0.34" />
        <stop offset="36%" stopColor="#D69454" stopOpacity="0.52" />
        <stop offset="76%" stopColor="#F7C572" stopOpacity="0.68" />
        <stop offset="100%" stopColor="#FFE7AE" stopOpacity="0.82" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-win-sheen`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
        <stop offset="32%" stopColor="#FFFFFF" stopOpacity="0.0" />
        <stop offset="68%" stopColor="#FFE6A8" stopOpacity="0.08" />
        <stop offset="100%" stopColor="#FFE6A8" stopOpacity="0.0" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-sun-spill`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F5BE62" stopOpacity="0.24" />
        <stop offset="100%" stopColor="#F5BE62" stopOpacity="0" />
      </linearGradient>
    </defs>

    {/* Grand Dark Mahogany Archive Room Walls */}
    <rect width="686" height="386" fill={`url(#${idPrefix}-mahogany)`} />
    <rect width="686" height="386" fill="#0F0605" opacity="0.34" />

    {/* Tall Arched Neoclassical Capitol Windows framing left & right */}
    {[
      { x: 16, w: 98, side: -1 },
      { x: 572, w: 98, side: 1 },
    ].map((win, wi) => {
      const cx = win.x + win.w / 2;
      const archY = 86;
      const r = win.w / 2;
      return (
        <g key={wi}>
          <defs>
            <clipPath id={`${idPrefix}-win-clip-${wi}`}>
              <path d={`M${win.x},330 L${win.x},${archY} A${r},${r} 0 0,1 ${win.x + win.w},${archY} L${win.x + win.w},330 Z`} />
            </clipPath>
          </defs>

          {/* Deep recessed carved mahogany jamb reveal */}
          <path
            d={`M${win.x - 8},334 L${win.x - 8},${archY} A${r + 8},${r + 8} 0 0,1 ${win.x + win.w + 8},${archY} L${win.x + win.w + 8},334 Z`}
            fill="#1A0B08"
            stroke="#3B2316"
            strokeWidth="2"
          />

          <g clipPath={`url(#${idPrefix}-win-clip-${wi})`}>
            {/* Golden afternoon HDRI sky wash */}
            <rect x={win.x} y="30" width={win.w} height="304" fill={`url(#${idPrefix}-gold-sky)`} />
            {/* Far soft atmospheric cloud bands */}
            <ellipse cx={cx - 12} cy="112" rx="46" ry="8" fill="#FFE6B8" opacity="0.28" />
            <ellipse cx={cx + 18} cy="144" rx="52" ry="7" fill="#FAD292" opacity="0.24" />

            {/* Far hazy Capitol skyline ridge */}
            <path
              d={`M${win.x},330 L${win.x},218 L${win.x + 14},218 L${win.x + 16},184 L${win.x + 28},184 L${win.x + 30},212 L${win.x + 62},212 L${win.x + 66},176 L${win.x + 80},176 L${win.x + 82},224 L${win.x + win.w},224 L${win.x + win.w},330 Z`}
              fill="#B39878"
              opacity="0.62"
            />

            {/* Hero sunlit white-marble Capitol spires, stepped Art Deco towers & domed rotunda */}
            <g>
              {/* Left stepped needle spire */}
              <polygon
                points={`${win.x + 8},330 ${win.x + 12},198 ${win.x + 18},194 ${win.x + 21},138 ${win.x + 25},98 ${win.x + 29},138 ${win.x + 32},194 ${win.x + 38},198 ${win.x + 42},330`}
                fill={`url(#${idPrefix}-spire)`}
              />
              {/* Right Art Deco stepped tower */}
              <polygon
                points={`${win.x + 58},330 ${win.x + 60},186 ${win.x + 65},182 ${win.x + 67},146 ${win.x + 71},112 ${win.x + 75},146 ${win.x + 77},182 ${win.x + 83},186 ${win.x + 86},330`}
                fill={`url(#${idPrefix}-spire)`}
              />
              {/* Classical domed Capitol rotunda & colonnade terrace */}
              <path d={`M${win.x + 24},268 A25,24 0 0,1 ${win.x + 74},268 Z`} fill="#E8DAC0" stroke="#9C8462" strokeWidth="0.6" />
              <line x1={cx} y1="244" x2={cx} y2="232" stroke="#D9A32A" strokeWidth="1.2" />
              <rect x={win.x + 16} y="268" width="66" height="62" fill="#D4C29E" />
              {[22, 30, 38, 46, 54, 62, 70, 76].map((off) => (
                <line key={off} x1={win.x + off} y1="270" x2={win.x + off} y2="330" stroke="#8C7658" strokeWidth="1.2" opacity="0.5" />
              ))}
              {/* Distant warm lit tower windows */}
              {[156, 170, 184, 210, 224].map((wy) => (
                <rect key={wy} x={win.x + 68} y={wy} width="6" height="2" fill="#FFE6A8" opacity="0.68" />
              ))}
            </g>

            {/* Sleek Art Deco Capitol airships gliding across golden panes (NOT fish!) */}
            {showAirships && (
              <>
                <CapitolAirship
                  x={win.x - 24 + ((frame.airshipDrift * 145 + wi * 38) % 148)}
                  y={128 + wi * 18}
                  scale={0.62}
                />
                <CapitolAirship
                  x={win.x + 122 - ((frame.airshipDrift * 95 + wi * 24) % 148)}
                  y={178 - wi * 12}
                  scale={0.44}
                  flip
                />
              </>
            )}

            {/* Diagonal leaded window glass specular sheen */}
            <rect x={win.x} y="30" width={win.w} height="304" fill={`url(#${idPrefix}-win-sheen)`} />
          </g>

          {/* Radial carved stone voussoir blocks & gilded keystone along arch perimeter */}
          {[-72, -54, -36, -18, 0, 18, 36, 54, 72].map((deg) => (
            <g key={deg} transform={`translate(${cx}, ${archY}) rotate(${deg})`}>
              <rect
                x={deg === 0 ? -5.2 : -3.8}
                y={-r - (deg === 0 ? 10 : 7.5)}
                width={deg === 0 ? 10.4 : 7.6}
                height={deg === 0 ? 12 : 8.5}
                rx="0.8"
                fill={deg === 0 ? `url(#${idPrefix}-brass)` : "#5C4738"}
                stroke="#1E120C"
                strokeWidth="0.7"
              />
            </g>
          ))}

          {/* Ornate leaded brass arch fanlight radial spokes */}
          <path
            d={`M${win.x},330 L${win.x},${archY} A${r},${r} 0 0,1 ${win.x + win.w},${archY} L${win.x + win.w},330 Z`}
            fill="none"
            stroke={`url(#${idPrefix}-brass)`}
            strokeWidth="3.6"
          />
          <path
            d={`M${cx - 24},${archY} A24,24 0 0,1 ${cx + 24},${archY}`}
            fill="none"
            stroke="#362216"
            strokeWidth="2.2"
          />
          {[-55, -28, 0, 28, 55].map((deg) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1={cx}
                y1={archY}
                x2={cx + Math.cos(rad) * r}
                y2={archY + Math.sin(rad) * r}
                stroke="#2E1B12"
                strokeWidth="1.6"
              />
            );
          })}
          {/* Fine vertical & horizontal leaded muntins */}
          <line x1={cx} y1={archY} x2={cx} y2="330" stroke="#26160E" strokeWidth="3.2" />
          <line x1={win.x + win.w * 0.25} y1={archY} x2={win.x + win.w * 0.25} y2="330" stroke="#2B1A12" strokeWidth="1.4" opacity="0.85" />
          <line x1={win.x + win.w * 0.75} y1={archY} x2={win.x + win.w * 0.75} y2="330" stroke="#2B1A12" strokeWidth="1.4" opacity="0.85" />
          <line x1={win.x} y1={archY} x2={win.x + win.w} y2={archY} stroke="#24130E" strokeWidth="3.4" />
          <line x1={win.x} y1="168" x2={win.x + win.w} y2="168" stroke="#24130E" strokeWidth="2.6" />
          <line x1={win.x} y1="252" x2={win.x + win.w} y2="252" stroke="#24130E" strokeWidth="2.6" />

          {/* Deep molded mahogany window sill + golden afternoon spill */}
          <polygon
            points={`${win.x - 10},328 ${win.x + win.w + 10},328 ${win.x + win.w + 16},342 ${win.x - 16},342`}
            fill="#47271C"
            stroke="#1C0C08"
            strokeWidth="1.4"
          />
          <line x1={win.x - 6} y1="329" x2={win.x + win.w + 6} y2="329" stroke="#F5CA78" strokeWidth="1.4" opacity="0.55" />
          <polygon
            points={`${win.x + 2},330 ${win.x + win.w - 2},330 ${win.x + win.w + win.side * 58},386 ${win.x + win.side * 18},386`}
            fill={`url(#${idPrefix}-sun-spill)`}
            pointerEvents="none"
          />
        </g>
      );
    })}

    {/* ==================== GRAND CARVED MAHOGANY ARCHIVE CABINET ==================== */}
    <g>
      {/* Heavy pediment cornice crowning vault cabinet */}
      <rect x="120" y="64" width="446" height="32" rx="2" fill="#3B1C14" stroke="#140806" strokeWidth="2" />
      <rect x="126" y="94" width="434" height="8" fill={`url(#${idPrefix}-brass)`} opacity="0.82" />
      <text
        x="343"
        y="82"
        textAnchor="middle"
        fill="#F0CE78"
        fontSize="8.8"
        fontWeight="800"
        letterSpacing="3.4"
        fontFamily="'Plus Jakarta Sans', sans-serif"
      >
        CAPITOL ARCHIVE · QUARTER QUELL
      </text>

      {/* Main carved mahogany cabinet carcass */}
      <rect
        x="132"
        y="104"
        width="422"
        height="252"
        fill="#24100C"
        stroke="#120605"
        strokeWidth="2.4"
      />
      <rect x="132" y="104" width="422" height="252" fill={`url(#${idPrefix}-mahogany)`} opacity="0.52" />

      {/* Ornate fluted pilaster columns flanking cabinet */}
      {[126, 544].map((px) => (
        <g key={px}>
          <rect x={px} y="104" width="16" height="252" fill="#3A1A13" stroke="#140706" strokeWidth="1.4" />
          <line x1={px + 5} y1="112" x2={px + 5} y2="348" stroke="#1D0B08" strokeWidth="1.2" />
          <line x1={px + 11} y1="112" x2={px + 11} y2="348" stroke="#6E3626" strokeWidth="1" opacity="0.55" />
        </g>
      ))}

      {/* Dark hollow cavity recessed behind sliding drawer "L" */}
      <rect x="278" y="194" width="124" height="64" rx="2" fill="#0D0605" stroke="#593B17" strokeWidth="1.8" />
      <line x1="286" y1="204" x2="394" y2="204" stroke="#362210" strokeWidth="2" />

      {/* Surrounding Vault Drawers lined with Roman Numerals */}
      {ARCHIVE_DRAWERS.map((d) => (
        <g key={d.num} transform={`translate(${d.x}, ${d.y})`}>
          <rect x="0" y="0" width="124" height="64" rx="3" fill="#361912" stroke="#140706" strokeWidth="1.8" />
          {/* Inset beveled panel + brass corners */}
          <rect x="6" y="6" width="112" height="52" rx="2" fill="#2A120D" stroke="#6B4A22" strokeWidth="1" />
          {/* Brass Roman numeral plaque */}
          <rect x="38" y="14" width="48" height="17" rx="1.5" fill={`url(#${idPrefix}-brass)`} stroke="#3B2409" strokeWidth="1" />
          <text
            x="62"
            y="26"
            textAnchor="middle"
            fill="#2B1807"
            fontSize="10"
            fontWeight="800"
            letterSpacing="1.2"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            {d.num}
          </text>
          {/* Heavy brass pull handle */}
          <rect x="44" y="42" width="36" height="5.5" rx="2.5" fill={`url(#${idPrefix}-brass)`} stroke="#2E1C07" strokeWidth="0.9" />
          <circle cx="44" cy="44.7" r="3" fill="#8C6220" stroke="#241606" strokeWidth="0.7" />
          <circle cx="80" cy="44.7" r="3" fill="#8C6220" stroke="#241606" strokeWidth="0.7" />
        </g>
      ))}
    </g>

    {/* Dark Polished Mahogany Archive Table Ledge along foreground bottom */}
    <polygon points="0,342 686,342 686,386 0,386" fill="#1F0E0A" stroke="#0C0403" strokeWidth="1.8" />
    <line x1="0" y1="344" x2="686" y2="344" stroke="#B5833B" strokeWidth="1.6" opacity="0.45" />
  </g>
);
