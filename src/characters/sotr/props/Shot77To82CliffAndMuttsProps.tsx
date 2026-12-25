import React from "react";

/**
 * Sleek matte-black 2.5D Capitol hovercraft with glowing twin downward jet thrusters.
 */
export const CapitolHovercraft25D: React.FC<{
  x: number;
  y: number;
  scale?: number;
  thrustPulse?: number;
}> = ({ x, y, scale = 1, thrustPulse = 1 }) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`}>
    {/* Twin turquoise-white jet wash cones bending trees below */}
    <polygon points="-74,24 -36,24 -12,130 -96,130" fill="#B8F0FF" opacity={(0.18 * thrustPulse).toFixed(2)} />
    <polygon points="36,24 74,24 96,130 12,130" fill="#B8F0FF" opacity={(0.18 * thrustPulse).toFixed(2)} />
    {/* Wing fins & recessed underbelly shadow */}
    <polygon points="-118,4 -54,-18 54,-18 118,4 94,22 -94,22" fill="#1B1F29" stroke="#080A0F" strokeWidth="1.8" />
    <polygon points="-104,4 -50,-14 50,-14 104,4 64,12 -64,12" fill="#32394A" />
    {/* Sleek angular canopy cockpit */}
    <polygon points="-32,-16 0,-28 32,-16 24,-4 -24,-4" fill="#0F141F" stroke="#5A7294" strokeWidth="1.4" />
    <polygon points="-24,-14 0,-23 12,-14 -8,-8" fill="#5CA8E6" opacity="0.55" />
    {/* Glowing thruster ports */}
    <ellipse cx="-55" cy="21" rx="18" ry="4.8" fill="#6EEBFF" />
    <ellipse cx="55" cy="21" rx="18" ry="4.8" fill="#6EEBFF" />
    <circle cx="0" cy="14" r="3.4" fill="#FF3B30" />
  </g>
);

/**
 * Open 2.5D steel Sub-A berm trap hatch ringed by glowing electrical panels & scarlet poppies.
 */
export const OpenBermTrapHatch25D: React.FC<{
  x: number;
  y: number;
  scale?: number;
}> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`}>
    {/* Earthen poppy berm mound */}
    <path d="M-98,28 Q-68,-26 0,-30 Q68,-26 98,28 Z" fill="#2A5E29" stroke="#102B13" strokeWidth="1.6" />
    {/* Open beveled steel pit frame */}
    <polygon points="-48,-4 48,-4 38,-22 -38,-22" fill="#5F6E7D" stroke="#1B232B" strokeWidth="1.5" />
    <polygon points="-34,-6 34,-6 28,-19 -28,-19" fill="#080C12" />
    <rect x="-18" y="-17" width="36" height="6" fill="#32C8FF" opacity="0.58" />
    {/* Hinged raised hatch door leaning open at left */}
    <polygon points="-48,-4 -38,-22 -66,-56 -78,-42" fill="#465361" stroke="#171E26" strokeWidth="1.5" />
    <rect x="-66" y="-36" width="12" height="5" rx="1" fill="#F2B84B" />
    {/* Scarlet poppies ringing berm */}
    {[[-76, 12], [-56, 20], [54, 16], [76, 10], [-22, 16], [28, 22]].map(([px, py], i) => (
      <g key={i} transform={`translate(${px}, ${py})`}>
        <circle r="4.6" fill="#E32636" stroke="#4D0A10" strokeWidth="0.8" />
        <circle r="1.5" fill="#1A1214" />
      </g>
    ))}
  </g>
);

/**
 * Swollen glowing scarlet ladybug mutt (exploding red beetles swarming the hedge).
 */
export const LadybugMuttProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  glowPulse?: number;
}> = ({ x, y, scale = 1, glowPulse = 0.7 }) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`}>
    <ellipse cx="0" cy="0" rx="14" ry="12" fill="#FF3B24" opacity={(0.22 * glowPulse).toFixed(2)} />
    <ellipse cx="0" cy="1" rx="9" ry="7.2" fill="#E02424" stroke="#3B0808" strokeWidth="1.2" />
    <line x1="-1" y1="-6" x2="-1" y2="8" stroke="#240505" strokeWidth="1.3" />
    <circle cx="-5" cy="-1" r="1.8" fill="#1A0909" />
    <circle cx="4" cy="-2" r="1.9" fill="#1A0909" />
    <circle cx="3" cy="4" r="1.6" fill="#1A0909" />
    <circle cx="-1" cy="-7" r="3.4" fill="#1F1A1C" />
    <ellipse cx="-4" cy="-3" rx="2.6" ry="1.3" fill="#FFD9A6" opacity="0.65" />
  </g>
);

/**
 * Knife-beaked metallic-winged waterbird mutt diving sharply from azure sky.
 */
export const WaterbirdMuttProp: React.FC<{
  x: number;
  y: number;
  angleDeg?: number;
  scale?: number;
  flap?: number;
}> = ({ x, y, angleDeg = 25, scale = 1, flap = 0 }) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${angleDeg.toFixed(1)}) scale(${scale})`}>
    {/* Swept razor wings */}
    <polygon points={`-6,-2 -34,${-18 - flap * 10} -18,4`} fill="#2C4257" stroke="#0F1821" strokeWidth="1.2" />
    <polygon points={`6,-2 34,${-14 + flap * 10} 18,4`} fill="#3E5A75" stroke="#0F1821" strokeWidth="1.2" />
    {/* Sleek streamlined body */}
    <ellipse cx="0" cy="2" rx="14" ry="6.2" fill="#1E2C3B" stroke="#0C131A" strokeWidth="1.2" />
    <ellipse cx="-2" cy="0" rx="8" ry="2.2" fill="#7FA5C9" opacity="0.48" />
    {/* Gleaming steel dagger beak */}
    <polygon points="12,0 38,2 12,5" fill="#E8F1FA" stroke="#1E2936" strokeWidth="1.1" />
    <circle cx="10" cy="0" r="1.5" fill="#FFE65C" />
  </g>
);

/**
 * True 2.5D charred thorny hedge tunnel looking forward into bright azure daylight.
 */
export const CharredHedgeTunnel25D: React.FC = () => (
  <g>
    {/* Distant blinding azure sky exit */}
    <ellipse cx="343" cy="186" rx="116" ry="96" fill="#7CCBFF" />
    <ellipse cx="343" cy="186" rx="76" ry="62" fill="#EBF8FF" opacity="0.88" />
    {/* Scorched receding inner hedge ring framing the tunnel */}
    <path
      d="M-20,-10 L706,-10 L706,396 L-20,396 Z M224,186 A119,98 0 1,0 462,186 A119,98 0 1,0 224,186 Z"
      fill="#182B19"
      fillRule="evenodd"
    />
    {/* Layered glowing charred ember ring right around the cut edge */}
    <ellipse cx="343" cy="186" rx="124" ry="102" fill="none" stroke="#3B2418" strokeWidth="26" />
    <ellipse cx="343" cy="186" rx="118" ry="96" fill="none" stroke="#FF6B24" strokeWidth="3.5" strokeDasharray="18 14 8 22" opacity="0.85" />
    {/* Diagonal thorny burnt vine silhouettes jutting into tunnel */}
    <path d="M180,82 Q240,120 264,132 M506,96 Q442,130 422,148 M194,284 Q256,248 278,242 M496,292 Q434,250 408,236" fill="none" stroke="#110E0D" strokeWidth="5.5" strokeLinecap="round" />
    {/* Scorched mossy tunnel floor */}
    <polygon points="-20,386 706,386 456,276 230,276" fill="#2A241E" />
  </g>
);

/**
 * Towering jagged 2.5D limestone cliff ledge dropping sharply into an endless misty abyss.
 */
export const LimestoneCliff25D: React.FC = () => (
  <g>
    {/* Deep misty abyss haze at right */}
    <rect x="440" y="0" width="260" height="386" fill="#9AC7E8" opacity="0.28" />
    {/* Sunlit grassy top cliff shelf */}
    <polygon points="-20,256 446,256 462,272 -20,288" fill="#5CA844" stroke="#1B421A" strokeWidth="1.6" />
    <polygon points="-20,256 426,256 446,256 410,242 -20,242" fill="#7AC959" />
    {/* Multi-faceted vertical limestone cliff drop-off */}
    <polygon points="-20,288 462,272 486,326 438,386 -20,386" fill="#9BA4AB" stroke="#303840" strokeWidth="1.6" />
    <polygon points="446,256 462,272 486,326 520,386 438,386" fill="#5D6770" stroke="#283038" strokeWidth="1.4" />
    {/* Crisp limestone strata cracks */}
    <path d="M40,312 L240,304 L360,322 M120,348 L412,338 M320,282 L448,288" fill="none" stroke="#4D5761" strokeWidth="1.8" opacity="0.65" />
    {/* Crumbling pebble clusters along rim */}
    {[[436, 260], [452, 266], [420, 262]].map(([px, py], i) => (
      <circle key={i} cx={px} cy={py} r={2.8 + (i % 2)} fill="#7A848C" stroke="#283038" strokeWidth="0.8" />
    ))}
  </g>
);
