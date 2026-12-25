import React from "react";

/**
 * Lush crimson 2.5D Scarlet Bee-Balm poison bloom cluster with curved botanical stems,
 * ruffled multi-tier trumpet petals, golden anthers, and subtle rising crimson pollen wisps.
 */
export const ScarletBeeBalmPatch25D: React.FC<{
  x: number;
  y: number;
  scale?: number;
  swayDeg?: number;
  pollenLevel?: number;
  idPrefix: string;
}> = ({ x, y, scale = 1, swayDeg = 0, pollenLevel = 0.8, idPrefix }) => {
  const stems = [
    { dx: -44, h: 68, r: 17, lean: -14 },
    { dx: -20, h: 88, r: 21, lean: -6 },
    { dx: 6, h: 98, r: 24, lean: 4 },
    { dx: 30, h: 78, r: 19, lean: 11 },
    { dx: 52, h: 62, r: 16, lean: 18 },
  ];
  const petals = [-72, -48, -24, 0, 24, 48, 72];
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`}>
      <defs>
        <radialGradient id={`${idPrefix}-bb-pollen`} cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#FF5263" stopOpacity="0.62" />
          <stop offset="55%" stopColor="#D91E36" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#A60A1D" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="4" cy="4" rx="58" ry="9" fill="#172A12" opacity="0.46" />
      {pollenLevel > 0.05 && (
        <ellipse
          cx="4"
          cy={-78 - pollenLevel * 12}
          rx={56 + pollenLevel * 16}
          ry={34 + pollenLevel * 12}
          fill={`url(#${idPrefix}-bb-pollen)`}
          opacity={Math.min(0.82, pollenLevel * 0.65)}
        />
      )}
      {stems.map((s, idx) => (
        <g
          key={idx}
          transform={`translate(${s.dx}, 0) rotate(${(s.lean * 0.35 + swayDeg * (0.7 + idx * 0.12)).toFixed(2)})`}
        >
          <path
            d={`M0,2 Q${s.lean * 0.4},${-s.h * 0.55} ${s.lean * 0.25},${-s.h}`}
            fill="none"
            stroke={idx % 2 === 0 ? "#1D5E24" : "#2B7A30"}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Lance-shaped veined leaves */}
          <path
            d={`M${s.lean * 0.18},${-s.h * 0.38} Q-14,${-s.h * 0.46} -18,${-s.h * 0.32} Q-8,${-s.h * 0.28} ${s.lean * 0.18},${-s.h * 0.38} Z`}
            fill="#2E8534"
            stroke="#133D16"
            strokeWidth="0.9"
          />
          <path
            d={`M${s.lean * 0.22},${-s.h * 0.52} Q15,${-s.h * 0.60} 19,${-s.h * 0.46} Q8,${-s.h * 0.42} ${s.lean * 0.22},${-s.h * 0.52} Z`}
            fill="#3D9E3E"
            stroke="#133D16"
            strokeWidth="0.9"
          />
          {/* Layered bee-balm crown head */}
          <g transform={`translate(${s.lean * 0.25}, ${-s.h})`}>
            <ellipse cx="0" cy="3" rx={s.r * 0.72} ry={s.r * 0.34} fill="#361419" />
            {petals.map((ang, pi) => (
              <path
                key={pi}
                transform={`rotate(${ang})`}
                d={`M-3.5,2 Q-5,${-s.r * 0.68} 0,${-s.r * 1.18} Q5,${-s.r * 0.68} 3.5,2 Z`}
                fill={pi % 2 === 0 ? "#E01B32" : "#FF384D"}
                stroke="#630815"
                strokeWidth="0.85"
              />
            ))}
            {[-42, -16, 12, 38].map((ang, pi) => (
              <path
                key={`i-${pi}`}
                transform={`rotate(${ang}) translate(0, 1)`}
                d={`M-2.2,0 Q-2.8,${-s.r * 0.52} 0,${-s.r * 0.85} Q2.8,${-s.r * 0.52} 2.2,0 Z`}
                fill="#FF6B72"
              />
            ))}
            <ellipse cx="0" cy="1" rx={s.r * 0.34} ry={s.r * 0.2} fill="#8C0D20" />
            <circle cx="-3" cy="-2" r="1.4" fill="#FFD166" />
            <circle cx="3" cy="-3" r="1.4" fill="#FFD166" />
            <circle cx="0" cy="-5" r="1.3" fill="#FFE699" />
          </g>
        </g>
      ))}
    </g>
  );
};

/**
 * Sleek matte-black 2.5D Capitol Hovercraft with perspective wing nacelles,
 * screaming cyan-white thruster cones, canopy glass highlight, and lowering twin steel claws.
 */
export const CapitolHovercraft25D: React.FC<{
  x: number;
  y: number;
  scale?: number;
  clawDrop?: number;
  thrusterPulse?: number;
  idPrefix: string;
}> = ({ x, y, scale = 1, clawDrop = 0.6, thrusterPulse = 1, idPrefix }) => {
  const cableLen = 28 + clawDrop * 66;
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`}>
      <defs>
        <linearGradient id={`${idPrefix}-hc-body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#383E4A" />
          <stop offset="38%" stopColor="#1A1E26" />
          <stop offset="100%" stopColor="#090B10" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-hc-thrust`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E6FBFF" stopOpacity="0.95" />
          <stop offset="40%" stopColor="#48C9FF" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#1D78C2" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Screaming cyan thruster cones blasting downward */}
      <g opacity={Math.min(1, 0.72 * thrusterPulse + 0.25)}>
        <polygon points="-58,18 -40,18 -28,118 -72,118" fill={`url(#${idPrefix}-hc-thrust)`} />
        <polygon points="44,22 64,22 76,126 30,126" fill={`url(#${idPrefix}-hc-thrust)`} />
        <polygon points="-14,22 14,22 24,104 -24,104" fill={`url(#${idPrefix}-hc-thrust)`} opacity="0.62" />
      </g>

      {/* Lowering articulated steel claw winch assembly */}
      <g transform="translate(-8, 22)">
        <line x1="-10" y1="0" x2="-10" y2={cableLen} stroke="#5B6575" strokeWidth="2.4" />
        <line x1="10" y1="0" x2="10" y2={cableLen} stroke="#5B6575" strokeWidth="2.4" />
        <g transform={`translate(0, ${cableLen.toFixed(1)})`}>
          <rect x="-16" y="-4" width="32" height="9" rx="2" fill="#2A313D" stroke="#0C0F14" strokeWidth="1.2" />
          <path d="M-12,5 L-22,20 L-10,32" fill="none" stroke="#8F9BAD" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12,5 L22,20 L10,32" fill="none" stroke="#8F9BAD" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="-12" cy="5" r="2.6" fill="#465061" />
          <circle cx="12" cy="5" r="2.6" fill="#465061" />
        </g>
      </g>

      {/* Rear swept 2.5D wing fin */}
      <polygon points="-108,-12 -46,-28 24,-22 86,-8 44,12 -74,10" fill="#13161C" stroke="#050608" strokeWidth="1.5" />
      {/* Sculpted matte-black central fuselage */}
      <path
        d="M-118,4 L-76,-18 L24,-22 L92,-6 L112,8 L72,22 L-46,24 L-104,14 Z"
        fill={`url(#${idPrefix}-hc-body)`}
        stroke="#06080C"
        strokeWidth="1.8"
      />
      {/* Top sunlit armored bevel spine */}
      <path d="M-86,-8 L-48,-18 L34,-18 L78,-4 L20,-4 L-58,-2 Z" fill="#4B5463" opacity="0.72" />
      {/* Capitol crimson hazard strip */}
      <line x1="-68" y1="6" x2="66" y2="6" stroke="#C92A3D" strokeWidth="2.2" opacity="0.85" />
      {/* Tinted cockpit glass dome */}
      <path d="M-98,2 L-72,-11 L-34,-11 L-24,2 Z" fill="#0B1B29" stroke="#7BA6C9" strokeWidth="1" />
      <path d="M-88,-1 L-68,-9 L-48,-9 L-56,-1 Z" fill="#8CD8FF" opacity="0.45" />
      {/* Side thruster nacelle pods */}
      <ellipse cx="-50" cy="18" rx="18" ry="6" fill="#0D1117" stroke="#4D5769" strokeWidth="1.4" />
      <ellipse cx="-50" cy="19" rx="11" ry="3.2" fill="#7CE8FF" />
      <ellipse cx="54" cy="22" rx="18" ry="6" fill="#0D1117" stroke="#4D5769" strokeWidth="1.4" />
      <ellipse cx="54" cy="23" rx="11" ry="3.2" fill="#7CE8FF" />
      {/* Belly red tracking beacon */}
      <circle cx="-18" cy="15" r="2.8" fill="#FF3B4D" />
    </g>
  );
};

/**
 * Compact 60fps-friendly Iridescent Butterfly Mutt with veined glowing wings
 * (teal/magenta/gold/violet palette) and optional cyan electric shock halo.
 */
export const IridescentButterflyMuttProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flapPhase?: number;
  hueIndex?: number;
  rotateDeg?: number;
  electric?: boolean;
}> = ({ x, y, scale = 1, flapPhase = 0, hueIndex = 0, rotateDeg = 0, electric = false }) => {
  const palettes = [
    ["#35F0E0", "#1E88E5", "#FF4DCA"],
    ["#FF5CA8", "#8B42FF", "#FFE169"],
    ["#52FFA8", "#00B8FF", "#B45CFF"],
    ["#FFD94A", "#FF4E6A", "#4CEBFF"],
  ];
  const [c1, c2, c3] = palettes[Math.abs(hueIndex) % palettes.length];
  const wingSpread = 0.28 + Math.abs(Math.sin(flapPhase)) * 0.88;
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${rotateDeg.toFixed(1)}) scale(${scale})`}>
      {electric && (
        <circle cx="0" cy="0" r="18" fill="#5CE6FF" opacity="0.22" />
      )}
      <g transform={`scale(${wingSpread.toFixed(2)}, 1)`}>
        <path d="M0,-2 Q-12,-18 -24,-10 Q-26,4 -8,6 Z" fill={c1} stroke="#0B1320" strokeWidth="0.9" />
        <path d="M0,2 Q-12,8 -17,18 Q-4,19 0,7 Z" fill={c2} stroke="#0B1320" strokeWidth="0.85" />
        <path d="M0,-2 Q12,-18 24,-10 Q26,4 8,6 Z" fill={c1} stroke="#0B1320" strokeWidth="0.9" />
        <path d="M0,2 Q12,8 17,18 Q4,19 0,7 Z" fill={c2} stroke="#0B1320" strokeWidth="0.85" />
        <circle cx="-13" cy="-5" r="3.2" fill={c3} opacity="0.9" />
        <circle cx="13" cy="-5" r="3.2" fill={c3} opacity="0.9" />
      </g>
      <ellipse cx="0" cy="2" rx="2.1" ry="8.5" fill="#131926" />
      <path d="M-1,-6 L-6,-13 M1,-6 L6,-13" stroke="#131926" strokeWidth="1" strokeLinecap="round" />
      {electric && (
        <path
          d="M-16,-6 L-8,-12 L-10,-2 L-2,0"
          fill="none"
          stroke="#BDF7FF"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      )}
    </g>
  );
};

/**
 * Pale bulbous translucent arena Gas Plant cluster venting shimmering mint-white toxic vapor.
 */
export const GasPlantPitProps25D: React.FC<{
  x: number;
  y: number;
  scale?: number;
  ventPulse?: number;
  idPrefix: string;
}> = ({ x, y, scale = 1, ventPulse = 0.8, idPrefix }) => {
  const pods = [
    { dx: -30, h: 36, r: 15 },
    { dx: -4, h: 52, r: 20 },
    { dx: 26, h: 40, r: 16 },
  ];
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`}>
      <defs>
        <radialGradient id={`${idPrefix}-gp-bulb`} cx="38%" cy="34%" r="68%">
          <stop offset="0%" stopColor="#F4FFF8" />
          <stop offset="55%" stopColor="#B2E8CF" />
          <stop offset="100%" stopColor="#427A62" />
        </radialGradient>
        <linearGradient id={`${idPrefix}-gp-fume`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#D8FFF0" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#B8FFE4" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="0" cy="4" rx="44" ry="8" fill="#0B1F16" opacity="0.52" />
      {pods.map((p, i) => (
        <g key={i} transform={`translate(${p.dx}, 0)`}>
          {/* Shimmering venting fume ribbon */}
          <path
            d={`M${-p.r * 0.45},${-p.h} Q${-p.r * 0.85},${-p.h - 28} ${Math.sin(ventPulse * 5 + i) * 8},${-p.h - 58} Q${p.r * 0.85},${-p.h - 28} ${p.r * 0.45},${-p.h} Z`}
            fill={`url(#${idPrefix}-gp-fume)`}
            opacity={0.48 + 0.34 * ventPulse}
          />
          {/* Broad fleshy teal-green base leaves */}
          <path d={`M0,2 Q-18,-6 -26,6 Q-12,10 0,2 Z`} fill="#2C694D" stroke="#133324" strokeWidth="1" />
          <path d={`M0,2 Q18,-6 26,6 Q12,10 0,2 Z`} fill="#367A5A" stroke="#133324" strokeWidth="1" />
          {/* Ribbed translucent gas bulb */}
          <ellipse
            cx="0"
            cy={-p.h * 0.56}
            rx={p.r * (0.94 + 0.06 * ventPulse)}
            ry={p.h * 0.52}
            fill={`url(#${idPrefix}-gp-bulb)`}
            stroke="#285240"
            strokeWidth="1.2"
          />
          <path d={`M-4,${-p.h * 0.96} Q-10,${-p.h * 0.54} -3,0`} fill="none" stroke="#EFFFF8" strokeWidth="1.2" opacity="0.7" />
          {/* Vent nozzle pore */}
          <ellipse cx="0" cy={-p.h} rx={p.r * 0.34} ry="3.6" fill="#234737" stroke="#A6EBD0" strokeWidth="0.9" />
        </g>
      ))}
    </g>
  );
};
