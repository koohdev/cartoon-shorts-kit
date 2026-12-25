import React from "react";

/**
 * Luminous curved white Fireproof Arena Cloak dome shielding Haymitch inside the gas inferno.
 */
export const FireproofCloakShieldProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  glow?: number;
  idPrefix: string;
}> = ({ x, y, scale = 1, glow = 1, idPrefix }) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`}>
    <defs>
      <radialGradient id={`${idPrefix}-cloak-rim`} cx="50%" cy="38%" r="64%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="68%" stopColor="#EDE8DC" />
        <stop offset="100%" stopColor="#FF9E3B" stopOpacity="0.88" />
      </radialGradient>
    </defs>
    <ellipse cx="0" cy="-16" rx={56 + glow * 8} ry={66 + glow * 8} fill="#FFE0A3" opacity={0.18 + 0.16 * glow} />
    <path
      d="M-46,28 Q-54,-46 0,-74 Q54,-46 46,28 Q22,36 0,34 Q-22,36 -46,28 Z"
      fill={`url(#${idPrefix}-cloak-rim)`}
      stroke="#FFE29E"
      strokeWidth="2.4"
      opacity="0.92"
    />
    {/* Draped cloth shadow folds */}
    <path d="M-24,-58 Q-32,-14 -26,28 M24,-58 Q32,-14 26,28" fill="none" stroke="#B5AD9E" strokeWidth="2.1" opacity="0.55" />
    <path d="M-38,16 Q-22,-22 0,-60 Q22,-22 38,16" fill="none" stroke="#FFFFFF" strokeWidth="1.8" opacity="0.7" />
  </g>
);

/**
 * Layered roaring electric-blue-core / orange-outer gas pit inferno column.
 */
export const GasInfernoColumnProp: React.FC<{
  x: number;
  y: number;
  heightScale?: number;
  phase?: number;
  idPrefix: string;
}> = ({ x, y, heightScale = 1, phase = 0, idPrefix }) => {
  const w = Math.sin(phase * 14) * 14;
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(1, ${Math.max(0.01, heightScale).toFixed(2)})`}>
      <defs>
        <linearGradient id={`${idPrefix}-inf-out`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#FF4F14" />
          <stop offset="48%" stopColor="#FF9624" />
          <stop offset="100%" stopColor="#FFE169" stopOpacity="0.15" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-inf-core`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#E6FBFF" />
          <stop offset="42%" stopColor="#3BB8FF" />
          <stop offset="100%" stopColor="#FF9E2C" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Outer roaring flame column */}
      <path
        d={`M-128,0 Q-148,-102 ${-72 + w},-210 Q-108,-148 -58,-286 Q-12,-214 ${14 - w * 0.7},-312 Q52,-226 ${86 + w * 0.6},-272 Q96,-168 128,-196 Q146,-92 126,0 Z`}
        fill={`url(#${idPrefix}-inf-out)`}
        opacity="0.88"
      />
      {/* Mid bright gold flame tongues */}
      <path
        d={`M-92,0 Q-96,-88 ${-42 - w * 0.6},-196 Q0,-140 ${18 + w * 0.5},-238 Q54,-162 84,-186 Q96,-88 86,0 Z`}
        fill="#FFD452"
        opacity="0.72"
      />
      {/* Hot blue gas ignition core at pit floor */}
      <path
        d={`M-72,0 Q-66,-68 -24,-128 Q6,-92 30,-134 Q68,-70 72,0 Z`}
        fill={`url(#${idPrefix}-inf-core)`}
        opacity="0.92"
      />
    </g>
  );
};

/**
 * TRUE 2.5D Camouflaged Sub-A Steel Hatch embedded in an earthen hillside berm:
 * - Layered mossy dirt collar & beveled riveted iron frame
 * - 4 stepped receding interior tunnel rings + vertical welded iron ladder rungs
 * - Animated sliding steel hydraulic doors
 */
export const SubAHatch25D: React.FC<{
  x: number;
  y: number;
  scale?: number;
  openAmount?: number;
  sparkLevel?: number;
  idPrefix: string;
}> = ({ x, y, scale = 1, openAmount = 0.7, sparkLevel = 0, idPrefix }) => {
  const gap = Math.max(0, Math.min(1, openAmount)) * 52;
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`}>
      <defs>
        <linearGradient id={`${idPrefix}-sh-steel`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6E7785" />
          <stop offset="48%" stopColor="#454C57" />
          <stop offset="100%" stopColor="#232830" />
        </linearGradient>
        <radialGradient id={`${idPrefix}-sh-void`} cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#040508" />
          <stop offset="100%" stopColor="#141821" />
        </radialGradient>
      </defs>
      {/* Mossy earthen hillside collar */}
      <path
        d="M-112,56 Q-108,-68 -4,-74 Q102,-68 112,56 L122,68 L-122,68 Z"
        fill="#3B4D29"
        stroke="#1C2612"
        strokeWidth="1.8"
      />
      <path d="M-98,-26 Q-58,-72 6,-72 Q68,-72 96,-30 Q52,-46 -6,-46 Q-60,-46 -98,-26 Z" fill="#597A39" />
      {/* Heavy beveled outer steel frame */}
      <polygon points="-78,-54 78,-54 88,58 -88,58" fill="#2A2F38" stroke="#101318" strokeWidth="2.2" />
      <polygon points="-78,-54 78,-54 66,-42 -66,-42" fill="#636D7D" />
      <polygon points="-78,-54 -66,-42 -72,46 -88,58" fill="#464E5C" />
      <polygon points="78,-54 88,58 72,46 66,-42" fill="#1D222A" />

      {/* 4 stepped receding interior 2.5D tunnel frames */}
      <rect x="-66" y="-42" width="132" height="88" fill={`url(#${idPrefix}-sh-void)`} />
      {[0.88, 0.72, 0.56, 0.40].map((s, i) => {
        const w = 132 * s;
        const h = 88 * s;
        return (
          <rect
            key={i}
            x={-w / 2}
            y={-h / 2 + 2}
            width={w}
            height={h}
            fill="none"
            stroke={i % 2 === 0 ? "#2E3542" : "#1F242E"}
            strokeWidth="3.2"
          />
        );
      })}
      {/* Vertical welded iron ladder rungs descending inside shaft */}
      <g stroke="#4E586B" strokeWidth="2.2">
        <line x1="-10" y1="-34" x2="-10" y2="42" />
        <line x1="10" y1="-34" x2="10" y2="42" />
        {[-26, -12, 2, 16, 30].map((ry) => (
          <line key={ry} x1="-10" y1={ry} x2="10" y2={ry} strokeWidth="2" />
        ))}
      </g>

      {/* Sliding heavy steel hydraulic doors */}
      <g>
        <rect
          x={-68 - (gap * 0.58)}
          y="-43"
          width="66"
          height="90"
          fill={`url(#${idPrefix}-sh-steel)`}
          stroke="#11141A"
          strokeWidth="1.8"
        />
        <rect
          x={2 + (gap * 0.58)}
          y="-43"
          width="66"
          height="90"
          fill={`url(#${idPrefix}-sh-steel)`}
          stroke="#11141A"
          strokeWidth="1.8"
        />
        {/* Rivets & yellow caution hazard bar */}
        <line x1={-8 - gap * 0.58} y1="-34" x2={-8 - gap * 0.58} y2="38" stroke="#E8B93C" strokeWidth="2.5" opacity="0.78" />
        <line x1={8 + gap * 0.58} y1="-34" x2={8 + gap * 0.58} y2="38" stroke="#E8B93C" strokeWidth="2.5" opacity="0.78" />
      </g>

      {/* Grinding steel-on-wood spark shower */}
      {sparkLevel > 0.15 && (
        <g transform="translate(0, 6)" opacity={Math.min(1, sparkLevel)}>
          {[
            [-24, -18], [-12, -26], [16, -22], [28, -10],
            [-20, 14], [14, 18], [26, 22], [-6, -14],
          ].map(([sx, sy], i) => (
            <line
              key={i}
              x1="0"
              y1="0"
              x2={sx * sparkLevel * 0.9}
              y2={sy * sparkLevel * 0.9}
              stroke={i % 2 === 0 ? "#FFF8CC" : "#FFAE33"}
              strokeWidth={i % 2 === 0 ? "2" : "1.4"}
              strokeLinecap="round"
            />
          ))}
          <circle cx="0" cy="0" r={4 + sparkLevel * 3} fill="#FFFBE0" />
        </g>
      )}
    </g>
  );
};

export const GnarledOakBranchProp: React.FC<{
  x: number;
  y: number;
  length?: number;
  rotateDeg?: number;
}> = ({ x, y, length = 112, rotateDeg = -14 }) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${rotateDeg.toFixed(1)})`}>
    <path
      d={`M${-length * 0.5},-6 Q-12,-10 12,-5 Q${length * 0.35},-9 ${length * 0.5},-3 L${length * 0.5},5 Q18,9 -8,6 Q-34,11 ${-length * 0.5},6 Z`}
      fill="#5E4026"
      stroke="#21150B"
      strokeWidth="1.6"
    />
    <path d={`M${-length * 0.44},-2 Q0,-6 ${length * 0.42},-1`} fill="none" stroke="#8F6742" strokeWidth="2.2" opacity="0.72" />
    {/* Forked twig stub */}
    <path d="M12,-6 L22,-18 L27,-15 L19,-4 Z" fill="#4D331E" stroke="#21150B" strokeWidth="1.1" />
    {/* Velvet moss tuft */}
    <ellipse cx="-18" cy="-5" rx="9" ry="3.2" fill="#439638" />
  </g>
);

export const FlamingTorchProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  phase?: number;
}> = ({ x, y, scale = 1, phase = 0 }) => {
  const f = Math.sin(phase * 15) * 3;
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`}>
      <circle cx="0" cy="-36" r="24" fill="#FFA73B" opacity="0.28" />
      <rect x="-3.4" y="-28" width="6.8" height="44" rx="2" fill="#593B22" stroke="#1E1208" strokeWidth="1.2" />
      <rect x="-5" y="-30" width="10" height="8" rx="1.5" fill="#2A2420" />
      <path d={`M-7,-28 Q-12,-44 ${f},-58 Q12,-44 7,-28 Z`} fill="#FF6B1A" />
      <path d={`M-4,-28 Q-6,-39 ${f * 0.5},-48 Q6,-39 4,-28 Z`} fill="#FFE578" />
    </g>
  );
};

/**
 * Gleaming brushed-gold 2.5D Sunflower Charge (Ampert's District 3 sabotage mine).
 */
export const SunflowerChargeProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  capOffsetY?: number;
  glowPulse?: number;
  idPrefix: string;
}> = ({ x, y, scale = 1, capOffsetY = 0, glowPulse = 0.8, idPrefix }) => {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`}>
      <defs>
        <linearGradient id={`${idPrefix}-sf-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF0A6" />
          <stop offset="50%" stopColor="#E6AE2E" />
          <stop offset="100%" stopColor="#7D520B" />
        </linearGradient>
      </defs>
      <ellipse cx="0" cy="14" rx="28" ry="7" fill="#17240F" opacity="0.45" />
      <ellipse cx="0" cy="0" rx="30" ry="20" fill="#FFE169" opacity={0.14 + glowPulse * 0.14} />
      {/* Layered metallic sunflower petals in tilted 2.5D oval */}
      <g transform="scale(1, 0.72)">
        {petals.map((ang) => (
          <path
            key={ang}
            transform={`rotate(${ang})`}
            d="M-5,-8 Q-7,-26 0,-34 Q7,-26 5,-8 Z"
            fill={`url(#${idPrefix}-sf-gold)`}
            stroke="#4A2F05"
            strokeWidth="1"
          />
        ))}
        {/* Dark machined explosive seed core */}
        <circle cx="0" cy="0" r="14" fill="#291E16" stroke="#F0BE48" strokeWidth="1.6" />
        <circle cx="0" cy="0" r="9.5" fill="#19120D" stroke="#6E4E1E" strokeWidth="0.9" />
        {/* Tiny copper circuit ring */}
        <circle cx="0" cy="0" r="5" fill="none" stroke="#E88B48" strokeWidth="1.2" strokeDasharray="2 1.8" />
      </g>
      {/* Removable copper detonator cap */}
      <g transform={`translate(0, ${(-3 + capOffsetY).toFixed(1)})`}>
        <rect x="-4.5" y="-6" width="9" height="8" rx="2" fill="#D97B3A" stroke="#3D1C08" strokeWidth="1" />
        <circle cx="0" cy="-6" r="3" fill="#FFBE7D" />
      </g>
    </g>
  );
};

export const CopperFuseSpoolProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  trailingWire?: boolean;
}> = ({ x, y, scale = 1, trailingWire = true }) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`}>
    <ellipse cx="0" cy="14" rx="22" ry="6" fill="#15210D" opacity="0.45" />
    {trailingWire && (
      <path d="M12,6 Q38,14 54,-2 Q68,-14 82,-6" fill="none" stroke="#E68B49" strokeWidth="2.4" strokeLinecap="round" />
    )}
    <ellipse cx="0" cy="8" rx="18" ry="6.5" fill="#4A3420" stroke="#1E130A" strokeWidth="1.2" />
    <rect x="-13" y="-8" width="26" height="16" fill="#C46A31" stroke="#472009" strokeWidth="1" />
    {[-5, -1, 3, 7].map((ly) => (
      <line key={ly} x1="-13" y1={ly} x2="13" y2={ly} stroke="#FFB073" strokeWidth="1.1" opacity="0.72" />
    ))}
    <ellipse cx="0" cy="-8" rx="18" ry="6.5" fill="#6E4E30" stroke="#1E130A" strokeWidth="1.2" />
    <ellipse cx="0" cy="-8" rx="5.5" ry="2.2" fill="#1E140B" />
  </g>
);

/**
 * True 2.5D beveled mossy fallen oak log with hollow growth-ring cut face & velvet moss cap.
 */
export const MossyClearingLog25D: React.FC<{
  x: number;
  y: number;
  scale?: number;
}> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`}>
    <ellipse cx="0" cy="24" rx="122" ry="13" fill="#0E2110" opacity="0.46" />
    {/* Cylinder body with shaded underside */}
    <path d="M-104,-14 L98,-14 L108,22 L-110,22 Z" fill="#5E4026" stroke="#24160A" strokeWidth="1.8" />
    <path d="M-104,-14 L98,-14 L102,0 L-106,0 Z" fill="#7D5836" />
    <path d="M-108,10 L106,10 L108,22 L-110,22 Z" fill="#362213" />
    {/* Bark furrow ridges */}
    {[-78, -42, 4, 46, 78].map((bx) => (
      <path key={bx} d={`M${bx},-4 Q${bx + 8},4 ${bx - 2},14`} fill="none" stroke="#2B1B0E" strokeWidth="1.4" opacity="0.6" />
    ))}
    {/* Right beveled growth-ring cut end */}
    <ellipse cx="102" cy="4" rx="14" ry="18" fill="#A67A4B" stroke="#24160A" strokeWidth="1.6" />
    <ellipse cx="102" cy="4" rx="9" ry="12" fill="#825C36" />
    <ellipse cx="102" cy="4" rx="4" ry="6" fill="#4A321C" />
    {/* Velvet green overhanging moss blanket */}
    <path
      d="M-86,-13 Q-54,-22 -18,-15 Q16,-24 52,-14 Q74,-18 86,-11 Q72,-2 48,-6 Q24,2 0,-7 Q-32,1 -60,-7 Q-78,-1 -86,-13 Z"
      fill="#3B8C38"
      stroke="#1A4219"
      strokeWidth="1"
    />
    <ellipse cx="-24" cy="-14" rx="18" ry="4" fill="#6FD15A" opacity="0.65" />
    <ellipse cx="38" cy="-13" rx="14" ry="3.5" fill="#6FD15A" opacity="0.58" />
  </g>
);
