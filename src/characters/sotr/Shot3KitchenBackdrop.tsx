import React from "react";
import { type Shot3FrameState } from "../../logic/sotrShot3State";

interface Shot3KitchenBackdropProps {
  idPrefix: string;
  frame: Shot3FrameState;
  showShelves: boolean;
}

/**
 * Layer 3 & 4 — Moody Victors' Village kitchen interior:
 *   - Peeling damask wallpapered walls, damp ceiling stains & dark wainscot paneling
 *   - Tall paned window overlooking stormy District 12 sky, swaying multi-tier pines
 *     (reused Winter Camp silhouette style!) & glowing distant coal mine lights
 *   - Crooked hanging shelves holding reused camp mugs, tin kettle, chipped plates & jars
 *   - Vintage brass wall clock, cast-iron skillet, draped curtains & heavy timber sill
 */
export const Shot3KitchenBackdrop: React.FC<Shot3KitchenBackdropProps> = ({
  idPrefix,
  frame,
  showShelves,
}) => (
  <g>
    <defs>
      <linearGradient id={`${idPrefix}-wall-grad`} x1="0" y1="0" x2="1" y2="0.3">
        <stop offset="0%" stopColor="#1A2633" />
        <stop offset="46%" stopColor="#262428" />
        <stop offset="100%" stopColor="#3B2B1E" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-window-storm`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#182738" stopOpacity="0.65" />
        <stop offset="52%" stopColor="#2C445C" stopOpacity="0.48" />
        <stop offset="100%" stopColor="#1A2936" stopOpacity="0.88" />
      </linearGradient>
      <pattern id={`${idPrefix}-damask`} width="36" height="36" patternUnits="userSpaceOnUse">
        <path d="M18,4 Q26,12 18,20 Q10,12 18,4 Z" fill="#FFFFFF" opacity="0.035" />
        <path d="M0,22 Q8,30 0,36 M36,22 Q28,30 36,36" stroke="#C9B89A" strokeWidth="0.6" opacity="0.06" fill="none" />
      </pattern>
      <clipPath id={`${idPrefix}-win-clip`}>
        <rect x="34" y="38" width="210" height="228" rx="3" />
      </clipPath>
    </defs>

    {/* Solid kitchen walls painted AROUND the paned window cutout */}
    <path
      fillRule="evenodd"
      d="M0,0 H686 V386 H0 Z M34,38 V266 H244 V38 Z"
      fill={`url(#${idPrefix}-wall-grad)`}
    />
    <path
      fillRule="evenodd"
      d="M0,0 H686 V386 H0 Z M34,38 V266 H244 V38 Z"
      fill={`url(#${idPrefix}-damask)`}
    />

    {/* Lower dark painted wainscoting paneling */}
    <rect x="244" y="218" width="442" height="168" fill="#1C191A" stroke="#100D0E" strokeWidth="1.5" />
    {[276, 336, 396, 456, 516, 576, 636].map((wx) => (
      <rect
        key={wx}
        x={wx}
        y="230"
        width="48"
        height="110"
        rx="2"
        fill="#241F1E"
        stroke="#120F0E"
        strokeWidth="1.2"
      />
    ))}
    {/* Chair rail molding */}
    <rect x="244" y="212" width="442" height="9" fill="#3B2E26" stroke="#140F0B" strokeWidth="1" />

    {/* Peeling damp wallpaper strips */}
    <g fill="#4F443A" stroke="#1E1814" strokeWidth="0.9" opacity="0.72">
      <path d="M276,0 L306,0 L302,66 Q290,74 282,58 Z" />
      <path d="M282,58 Q296,68 308,82 L288,88 Z" fill="#6E5F50" />
      <path d="M618,22 L646,16 L640,94 Q626,90 618,74 Z" />
    </g>

    {/* Subtle warm water-stain streaks below ceiling */}
    <path d="M380,0 L398,74 L412,52 L428,96 L444,0 Z" fill="#140F0D" opacity="0.22" />

    {/* ==================== DETAILED PANED WINDOW & DISTRICT 12 STORM ==================== */}
    <g clipPath={`url(#${idPrefix}-win-clip)`}>
      {/* Stormy translucent glaze over HDRI sky backdrop */}
      <rect x="34" y="38" width="210" height="228" fill={`url(#${idPrefix}-window-storm)`} />

      {/* Distant dark Appalachian District 12 ridge */}
      <path d="M24,186 Q88,154 152,172 T262,164 L262,272 L24,272 Z" fill="#182633" />
      <path d="M24,210 Q104,192 176,204 T262,196 L262,272 L24,272 Z" fill="#0E1821" />

      {/* Distant coal mine tower lights & warm tiny Seam house windows */}
      <g opacity={frame.distantMinePulse.toFixed(2)}>
        <circle cx="96" cy="182" r="2.2" fill="#FFCE6B" />
        <circle cx="96" cy="182" r="7" fill="#FFAE42" opacity="0.24" />
        <circle cx="118" cy="185" r="1.8" fill="#FFE08C" />
        <circle cx="192" cy="176" r="2.4" fill="#FFA842" />
        <circle cx="192" cy="176" r="8" fill="#FF8C2E" opacity="0.28" />
        <rect x="136" y="196" width="4" height="4" fill="#FFD678" opacity="0.7" />
        <rect x="148" y="198" width="3.5" height="3.5" fill="#FFBC5C" opacity="0.58" />
      </g>

      {/* Swaying multi-tier jagged pine trees (reusing Winter Camp pine silhouette style!) */}
      <g transform={`translate(76, 266) rotate(${frame.pineSwayDeg})`}>
        <rect x="-3" y="-12" width="6" height="16" fill="#070E14" />
        <polygon points="0,-116 -14,-82 -7,-84 -24,-52 -12,-54 -34,-18 -16,-20 -38,6 38,6 16,-20 34,-18 12,-54 24,-52 7,-84 14,-82" fill="#0C1720" />
      </g>
      <g transform={`translate(212, 268) rotate(${(frame.pineSwayDeg * 1.25).toFixed(2)})`}>
        <rect x="-3.5" y="-14" width="7" height="18" fill="#060B11" />
        <polygon points="0,-130 -16,-92 -8,-94 -28,-58 -14,-60 -38,-22 -18,-24 -42,8 42,8 18,-24 38,-22 14,-60 28,-58 8,-94 16,-92" fill="#09131C" />
      </g>
      <g transform={`translate(144, 270) rotate(${(frame.pineSwayDeg * 0.72).toFixed(2)})`}>
        <polygon points="0,-84 -12,-56 -5,-58 -20,-30 -10,-32 -28,2 28,2 10,-32 20,-30 5,-58 12,-56" fill="#12212D" />
      </g>
      {/* Rain glass reflection sheen & trickling droplets strictly inside window pane */}
      <polygon points="48,38 96,38 56,266 34,266" fill="#A6D9FF" opacity="0.06" />
      <polygon points="154,38 176,38 136,266 116,266" fill="#C4E6FF" opacity="0.05" />
      {[56, 84, 118, 162, 198, 224].map((dx, i) => (
        <ellipse
          key={dx}
          cx={dx}
          cy={52 + ((frame.tick * 11 + i * 37) % 198)}
          rx="1.2"
          ry="3.2"
          fill="#CFEBFF"
          opacity="0.46"
        />
      ))}
    </g>

    {/* Wooden sash window frame & cross mullions */}
    <g fill="none" stroke="#2D231C" strokeWidth="9">
      <rect x="34" y="38" width="210" height="228" rx="2" />
    </g>
    <g stroke="#241C17" strokeWidth="5.5">
      <line x1="139" y1="38" x2="139" y2="266" />
      <line x1="34" y1="126" x2="244" y2="126" />
      <line x1="34" y1="196" x2="244" y2="196" />
    </g>
    {/* Subtle blue wet rim glinting along inner wood window edge */}
    <line x1="240" y1="42" x2="240" y2="262" stroke="#6FB8E0" strokeWidth="1.6" opacity="0.48" />
    {/* Thick weathered windowsill holding tiny dust & rain ring */}
    <rect x="18" y="264" width="242" height="16" rx="2" fill="#3D2C20" stroke="#140E0A" strokeWidth="1.4" />
    <line x1="20" y1="266" x2="256" y2="266" stroke="#85B8D4" strokeWidth="1.4" opacity="0.42" />

    {/* Draped faded linen side curtain */}
    <path d="M10,20 C42,60 28,174 44,284 L4,284 L4,20 Z" fill="#2A2624" stroke="#120F0E" strokeWidth="1.2" opacity="0.92" />
    <path d="M236,20 C268,68 242,162 256,284 L274,284 L274,20 Z" fill="#231D1A" stroke="#120F0E" strokeWidth="1.2" opacity="0.88" />

    {/* ==================== CROOKED HANGING SHELVES & REUSED CAMP COOKWARE ==================== */}
    {showShelves && (
      <g>
        {/* Upper crooked kitchen shelf */}
        <g transform="translate(362, 108) rotate(-2.4)">
          <rect x="0" y="0" width="232" height="10" rx="1.5" fill="#473020" stroke="#1A100A" strokeWidth="1.2" />
          {/* Iron wall brackets */}
          <polygon points="24,10 32,10 24,28" fill="#1F2229" />
          <polygon points="196,10 204,10 204,28" fill="#1F2229" />
          {/* Stacked chipped plates */}
          <ellipse cx="44" cy="-2" rx="18" ry="3.5" fill="#B8B0A0" stroke="#423A30" strokeWidth="1" />
          <ellipse cx="44" cy="-6" rx="17" ry="3.2" fill="#CFC6B5" stroke="#423A30" strokeWidth="1" />
          <ellipse cx="44" cy="-10" rx="15" ry="2.8" fill="#DED7C8" stroke="#423A30" strokeWidth="0.9" />
          {/* Enamel kettle adapted from Winter Camp! */}
          <g transform="translate(106, -18)">
            <ellipse cx="0" cy="4" rx="15" ry="12.5" fill="#24313D" stroke="#0D1218" strokeWidth="1.2" />
            <path d="M-11,-6 C-11,-18 11,-18 11,-6" fill="none" stroke="#1B2129" strokeWidth="2.4" />
            <path d="M13,0 L24,-8" stroke="#2D3B47" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M-7,12 A10,8 0 0,0 8,12" fill="none" stroke="#D9A844" strokeWidth="1.4" opacity="0.65" />
          </g>
          {/* Dusty glass spice & moonshine jars */}
          <rect x="148" y="-22" width="16" height="22" rx="2" fill="#6E8278" fillOpacity="0.68" stroke="#1B2420" strokeWidth="1" />
          <rect x="150" y="-26" width="12" height="5" fill="#8C6239" />
          <rect x="172" y="-30" width="20" height="30" rx="3" fill="#8C7454" fillOpacity="0.62" stroke="#241C14" strokeWidth="1" />
          <rect x="175" y="-34" width="14" height="5" fill="#7D5432" />
        </g>

        {/* Lower skewed wooden shelf with hanging cast-iron skillet & tin mugs */}
        <g transform="translate(418, 174) rotate(1.8)">
          <rect x="0" y="0" width="184" height="9" rx="1.5" fill="#3D281B" stroke="#160D08" strokeWidth="1.2" />
          {/* Tin camping mugs reused from Camp aesthetic */}
          <g transform="translate(34, -14)">
            <rect x="-8" y="0" width="16" height="14" rx="2" fill="#8E9EB0" stroke="#232A33" strokeWidth="1" />
            <path d="M8,3 C14,3 14,11 8,11" fill="none" stroke="#8E9EB0" strokeWidth="2.2" />
            <line x1="-6" y1="2" x2="-6" y2="12" stroke="#FFE4A6" strokeWidth="1.2" opacity="0.55" />
          </g>
          <g transform="translate(74, -14)">
            <rect x="-8" y="0" width="16" height="14" rx="2" fill="#A68262" stroke="#302116" strokeWidth="1" />
            <path d="M8,3 C13,3 13,11 8,11" fill="none" stroke="#A68262" strokeWidth="2.2" />
          </g>
          {/* Hanging cast-iron skillet beneath shelf */}
          <g transform="translate(132, 10)">
            <line x1="0" y1="0" x2="0" y2="24" stroke="#1B1B1F" strokeWidth="4.2" strokeLinecap="round" />
            <circle cx="0" cy="40" r="18" fill="#1C1C22" stroke="#0C0C0F" strokeWidth="1.5" />
            <circle cx="0" cy="40" r="13.5" fill="#2A2629" />
            <path d="M8,28 A14,14 0 0,1 14,44" fill="none" stroke="#F0A854" strokeWidth="1.3" opacity="0.45" />
          </g>
        </g>

        {/* Vintage District 12 round wall clock stopped near midnight */}
        <g transform="translate(302, 102)">
          <circle cx="0" cy="0" r="24" fill="#362418" stroke="#140D09" strokeWidth="2" />
          <circle cx="0" cy="0" r="19" fill="#CFC4A9" stroke="#59472E" strokeWidth="1.2" />
          <line x1="0" y1="0" x2="-3" y2="-12" stroke="#1A1512" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="0" y1="0" x2="9" y2="-7" stroke="#1A1512" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="0" cy="0" r="2.2" fill="#8C5824" />
        </g>
      </g>
    )}
  </g>
);
