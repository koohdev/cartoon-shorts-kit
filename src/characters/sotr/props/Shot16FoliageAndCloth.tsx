import React from "react";

/**
 * Hand-crafted modular foliage, porch balustrade & heirloom Covey props extracted
 * so Shot16CoveyHouseBackdrop.tsx and Shot16BandAndNeighbors.tsx stay strictly under 24 KB.
 */

export const LushOakTreeProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
}> = ({ x, y, scale = 1, flip = false }) => (
  <g transform={`translate(${x}, ${y}) scale(${flip ? -scale : scale}, ${scale})`}>
    {/* Organic flared bark trunk with forked boughs */}
    <path
      d="M-12,96 C-9,70 -8,42 -6,18 C-14,4 -24,-2 -30,-8 C-22,-10 -12,-3 -5,4 L2,-6 C12,-14 22,-18 28,-22 C24,-12 16,-4 8,6 C10,36 10,66 15,96 Z"
      fill="#473020"
      stroke="#23160D"
      strokeWidth="0.9"
    />
    {/* Bark shadow ridge */}
    <path d="M2,10 C4,40 4,68 7,96" fill="none" stroke="#2D1D13" strokeWidth="2.2" opacity="0.55" />
    {/* Deep shaded lower canopy clusters */}
    <g fill="#264D28">
      <circle cx="-26" cy="-4" r="24" />
      <circle cx="4" cy="4" r="26" />
      <circle cx="28" cy="-8" r="23" />
      <circle cx="-4" cy="-22" r="28" />
    </g>
    {/* Mid-tone leafy bough clusters */}
    <g fill="#3E7437">
      <circle cx="-22" cy="-12" r="20" />
      <circle cx="0" cy="-10" r="23" />
      <circle cx="24" cy="-16" r="19" />
      <circle cx="-12" cy="-30" r="21" />
      <circle cx="14" cy="-30" r="20" />
    </g>
    {/* Golden-hour upper sunlit leaf dapple */}
    <g fill="#74A64A" opacity="0.82">
      <circle cx="-8" cy="-34" r="14" />
      <circle cx="14" cy="-34" r="13" />
      <circle cx="24" cy="-22" r="10" />
      <circle cx="-22" cy="-20" r="10" />
    </g>
    {/* Bright warm sun rim flecks */}
    <g fill="#B3CE6B" opacity="0.58">
      <circle cx="10" cy="-41" r="6.5" />
      <circle cx="-4" cy="-42" r="6" />
      <circle cx="26" cy="-28" r="5" />
    </g>
  </g>
);

export const HangingFernBasket: React.FC<{
  x: number;
  y: number;
  swayDeg?: number;
}> = ({ x, y, swayDeg = 0 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${swayDeg.toFixed(2)})`}>
    {/* Hanging wire chains */}
    <line x1="0" y1="-16" x2="-9" y2="2" stroke="#2B2420" strokeWidth="0.9" />
    <line x1="0" y1="-16" x2="9" y2="2" stroke="#2B2420" strokeWidth="0.9" />
    <line x1="0" y1="-16" x2="0" y2="3" stroke="#2B2420" strokeWidth="0.8" />
    {/* Cascading emerald fern fronds */}
    <path
      d="M-16,-2 Q-20,10 -12,18 Q-10,8 -4,2 Q-8,18 0,24 Q6,14 4,2 Q12,16 18,12 Q14,2 10,-2 Z"
      fill="#2C7D46"
      stroke="#153B21"
      strokeWidth="0.8"
    />
    <path
      d="M-12,-4 Q-18,-10 -8,-14 Q-2,-8 0,-2 Q6,-12 14,-8 Q12,0 4,-2 Z"
      fill="#4DA352"
    />
    {/* Tiny blooming red-gold flecks */}
    <circle cx="-8" cy="4" r="2.2" fill="#E85A4A" />
    <circle cx="6" cy="5" r="2.1" fill="#F2C84B" />
    <circle cx="0" cy="-2" r="2.0" fill="#DE4E78" />
    {/* Woven coconut-coir basket bowl */}
    <path d="M-11,2 Q0,14 11,2 Z" fill="#7D5432" stroke="#2B1A0D" strokeWidth="1" />
    <path d="M-12,2 L12,2" stroke="#4D321C" strokeWidth="1.6" />
  </g>
);

export const LeaningFiddleCase: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y}) rotate(-10)`}>
    <ellipse cx="0" cy="18" rx="9" ry="2.4" fill="#1A110C" opacity="0.38" />
    <path
      d="M-5,-22 C-5,-26 5,-26 5,-22 L6,-4 C9,0 9,14 5,18 L-5,18 C-9,14 -9,0 -6,-4 Z"
      fill="#4A271B"
      stroke="#1E0E09"
      strokeWidth="1.1"
    />
    <path d="M-3,-20 L-3,15" stroke="#75412E" strokeWidth="1.1" opacity="0.55" />
    {/* Brass clasps */}
    <rect x="-6.5" y="1" width="2.4" height="3.2" rx="0.5" fill="#E5B94C" />
    <rect x="-7.2" y="11" width="2.4" height="3.2" rx="0.5" fill="#E5B94C" />
    <path d="M6,2 C10,2 10,9 6,9" fill="none" stroke="#29140E" strokeWidth="1.6" />
  </g>
);

/**
 * Natural foreground curved porch rail edge & trailing ivy framing lower Shot 16 corners.
 */
export const ForegroundPorchBalustrade: React.FC<{ swayRad: number }> = ({ swayRad }) => {
  const leafShift = Math.sin(swayRad * 10) * 2.5;
  return (
    <g pointerEvents="none">
      {/* Left foreground corner rail + soft balusters + climbing ivy */}
      <g opacity="0.88">
        <path
          d="M-16,338 Q48,348 112,374 L106,392 L-16,392 Z"
          fill="#2B1A0F"
          stroke="#140B06"
          strokeWidth="1.1"
        />
        <rect x="6" y="346" width="8" height="44" fill="#3B2516" />
        <rect x="38" y="355" width="8" height="35" fill="#3B2516" />
        <rect x="70" y="366" width="8" height="24" fill="#3B2516" />
        <path
          d={`M-12,332 Q18,${(342 + leafShift).toFixed(1)} 48,354 Q76,${(350 - leafShift).toFixed(1)} 104,370`}
          fill="none"
          stroke="#2E6B32"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle cx="14" cy="340" r="5" fill="#3A803B" />
        <circle cx="44" cy="352" r="4.5" fill="#4D9646" />
        <circle cx="72" cy="356" r="4" fill="#2E6B32" />
      </g>

      {/* Right foreground corner rail + soft balusters + climbing ivy */}
      <g opacity="0.88">
        <path
          d="M702,336 Q638,346 574,374 L580,392 L702,392 Z"
          fill="#2B1A0F"
          stroke="#140B06"
          strokeWidth="1.1"
        />
        <rect x="672" y="346" width="8" height="44" fill="#3B2516" />
        <rect x="640" y="355" width="8" height="35" fill="#3B2516" />
        <rect x="608" y="366" width="8" height="24" fill="#3B2516" />
        <path
          d={`M698,330 Q668,${(340 - leafShift).toFixed(1)} 638,352 Q610,${(348 + leafShift).toFixed(1)} 582,368`}
          fill="none"
          stroke="#2E6B32"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle cx="674" cy="338" r="5" fill="#3A803B" />
        <circle cx="642" cy="350" r="4.5" fill="#4D9646" />
        <circle cx="614" cy="356" r="4" fill="#2E6B32" />
      </g>
    </g>
  );
};
