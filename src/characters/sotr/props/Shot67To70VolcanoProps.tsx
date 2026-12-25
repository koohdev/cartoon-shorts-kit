import React from "react";

/**
 * 2.5D Shorting Apple Tree emitting electric blue arcs between branches & metallic roots.
 */
export const SparkingAppleTree25D: React.FC<{
  x: number;
  y: number;
  scale?: number;
  sparkIntensity?: number;
  pulseTime?: number;
}> = ({ x, y, scale = 1, sparkIntensity = 1, pulseTime = 0 }) => {
  const jitter = Math.sin(pulseTime * 22) * 3.5;
  const arcOp = Math.min(1, 0.35 + sparkIntensity * 0.65);
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`}>
      <ellipse cx="4" cy="8" rx="58" ry="11" fill="#09131C" opacity="0.58" />
      {/* Exposed mechanical cable roots under cracked turf */}
      <path d="M-24,8 Q-12,0 -6,-26 M22,8 Q10,-2 6,-24" fill="none" stroke="#1E2833" strokeWidth="5.2" strokeLinecap="round" />
      <path d="M-20,6 Q-10,-2 -4,-18" fill="none" stroke="#45C8FF" strokeWidth="1.6" opacity={arcOp.toFixed(2)} />
      {/* Two-tone 2.5D furrowed bark trunk */}
      <path d="M-22,8 Q-12,-4 -9,-28 L-8,-108 L-30,-130 L-20,-136 L-2,-116 L6,-142 L15,-138 L9,-108 L12,-28 Q16,-4 24,8 Z" fill="#4A382C" stroke="#14181F" strokeWidth="1.8" />
      <path d="M2,-114 L9,-108 L12,-28 Q16,-4 24,8 L2,8 Z" fill="#2A201A" opacity="0.78" />
      {/* Layered volumetric canopy with neon blue short-circuit rim glow */}
      <path d="M-66,-106 Q-76,-140 -42,-154 Q-24,-182 14,-174 Q54,-180 62,-142 Q82,-120 56,-98 Q18,-82 -26,-88 Q-54,-84 -66,-106 Z" fill="#133829" stroke="#2BA8E8" strokeWidth="1.8" />
      <path d="M-54,-116 Q-64,-142 -36,-156 Q-18,-176 14,-168 Q44,-164 52,-138 Q62,-124 40,-106 Q8,-98 -26,-102 Z" fill="#1E523A" />
      <ellipse cx="-20" cy="-146" rx="22" ry="11" fill="#2F8064" opacity="0.72" />
      <ellipse cx="10" cy="-158" rx="24" ry="10" fill="#4EC6F0" opacity="0.34" />
      {/* Glossy red arena apples (some sparked pale blue) */}
      {[[-36, -124], [-14, -138], [16, -132], [38, -118], [0, -112], [26, -148]].map(([ax, ay], i) => (
        <g key={i} transform={`translate(${ax}, ${ay})`}>
          <circle r="4.2" fill={i % 2 === 0 ? "#D93238" : "#C42A32"} stroke="#2B0B0D" strokeWidth="0.9" />
          <circle cx="-1.3" cy="-1.3" r="1.4" fill={i === 1 || i === 4 ? "#9CEBFF" : "#FFD1C9"} opacity="0.85" />
        </g>
      ))}
      {/* Electric blue short-circuit lightning arcs */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={arcOp.toFixed(2)}>
        <polyline points={`-42,-128 ${-24 + jitter},-112 -8,-122 14,-104 ${32 - jitter},-118 46,-102`} stroke="#45C8FF" strokeWidth="2.8" />
        <polyline points={`-42,-128 ${-24 + jitter},-112 -8,-122 14,-104 ${32 - jitter},-118 46,-102`} stroke="#E8FAFF" strokeWidth="1.2" />
        <polyline points={`-8,-98 ${-16 - jitter},-74 -2,-56 ${-10 + jitter},-30`} stroke="#45C8FF" strokeWidth="2.2" />
        <polyline points={`18,-96 ${26 + jitter},-72 10,-50 ${22 - jitter},-22`} stroke="#7ADFFF" strokeWidth="1.8" />
      </g>
    </g>
  );
};

/**
 * 2.5D Flapping metal ground service hatch with recessed dark tunnel mouth and angled lid.
 */
export const FlappingBermHatch25D: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flapDeg?: number;
}> = ({ x, y, scale = 1, flapDeg = 22 }) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`}>
    <ellipse cx="0" cy="7" rx="38" ry="8" fill="#0B1117" opacity="0.58" />
    {/* Beveled concrete collar */}
    <polygon points="-34,2 34,2 28,-8 -28,-8" fill="#5D6B78" stroke="#1E252D" strokeWidth="1.4" />
    <polygon points="-28,-8 28,-8 24,-13 -24,-13" fill="#8292A1" stroke="#1E252D" strokeWidth="1.2" />
    {/* Recessed dark shaft cavity with blue spark glow inside */}
    <polygon points="-23,-7 23,-7 21,0 -21,0" fill="#070C12" />
    <ellipse cx="0" cy="-2" rx="14" ry="3" fill="#32B8FF" opacity="0.45" />
    {/* Pivoting 2.5D steel hatch door */}
    <g transform={`translate(-23, -7) rotate(${(-flapDeg).toFixed(1)})`}>
      <polygon points="0,0 46,0 42,-16 -4,-16" fill="#465361" stroke="#182028" strokeWidth="1.4" />
      <polygon points="2,-2 44,-2 41,-13 0,-13" fill="#5B6B7A" opacity="0.7" />
      <line x1="12" y1="-12" x2="12" y2="-3" stroke="#2D3742" strokeWidth="1.5" />
      <line x1="30" y1="-12" x2="30" y2="-3" stroke="#2D3742" strokeWidth="1.5" />
      <rect x="20" y="-10" width="8" height="3" rx="1" fill="#F2B84B" />
    </g>
  </g>
);

/**
 * 2.5D Towering erupting volcano peak replacing Shot 44's snowcapped mountain summit.
 */
export const EruptingVolcanoPeak25D: React.FC<{
  idPrefix: string;
  x: number;
  y: number;
  scale?: number;
  eruptionT?: number;
}> = ({ idPrefix, x, y, scale = 1, eruptionT = 1 }) => {
  const plumeH = 40 + eruptionT * 124;
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`}>
      <defs>
        <linearGradient id={`${idPrefix}-vp-rock`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#594644" />
          <stop offset="55%" stopColor="#332629" />
          <stop offset="100%" stopColor="#1C1418" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-vp-lava`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF0A6" />
          <stop offset="35%" stopColor="#FF7A1F" />
          <stop offset="100%" stopColor="#9E1B11" />
        </linearGradient>
      </defs>
      {/* Roaring magma & smoke column rising from sheared crater */}
      <g opacity={Math.min(1, 0.25 + eruptionT * 0.75).toFixed(2)}>
        <path
          d={`M-46,-96 Q-76,${-96 - plumeH * 0.55} -128,${-96 - plumeH} Q0,${-138 - plumeH} 138,${-96 - plumeH} Q74,${-96 - plumeH * 0.5} 48,-96 Z`}
          fill="#261A1C"
          opacity="0.88"
        />
        <path
          d={`M-30,-96 Q-22,${-96 - plumeH * 0.72} -6,${-96 - plumeH * 0.88} Q16,${-96 - plumeH * 0.94} 28,${-96 - plumeH * 0.65} L24,-94 Z`}
          fill={`url(#${idPrefix}-vp-lava)`}
          opacity="0.92"
        />
        {/* Sheared flying rock chunks */}
        {[[-68, -152], [-44, -176], [42, -166], [74, -144]].map(([rx, ry], i) => (
          <polygon
            key={i}
            points={`${rx},${ry - eruptionT * 26} ${rx + 9},${ry + 4 - eruptionT * 24} ${rx + 3},${ry + 11 - eruptionT * 20} ${rx - 7},${ry + 6 - eruptionT * 22}`}
            fill="#2B1C1E"
            stroke="#FF8524"
            strokeWidth="0.9"
          />
        ))}
      </g>
      {/* Distant flanking dark basalt spurs */}
      <polygon points="-310,120 -174,-24 -94,26 -24,120" fill="#332528" opacity="0.86" />
      <polygon points="74,120 166,-18 292,120" fill="#2A1D21" opacity="0.88" />
      {/* Main faceted volcano cone with blown-open crater */}
      <polygon
        points="-248,120 -116,-36 -48,-98 48,-98 118,-32 252,120"
        fill={`url(#${idPrefix}-vp-rock)`}
        stroke="#1B1215"
        strokeWidth="1.5"
      />
      {/* Lit warm left ridge face reflecting crater glow */}
      <polygon points="-248,120 -116,-36 -48,-98 -8,120" fill="#7D493C" opacity="0.52" />
      {/* Deep shaded right volcanic escarpment */}
      <polygon points="8,-98 48,-98 118,-32 252,120 42,120" fill="#170E12" opacity="0.62" />
      {/* Melting cracked remnants of fake alpine snow */}
      <polygon points="-108,-26 -62,-68 -44,-46 -80,-12" fill="#E3D2CC" opacity="0.55" />
      <polygon points="56,-56 96,-36 74,-18 46,-42" fill="#C9B0AC" opacity="0.48" />
      {/* Molten orange crater rim & rivers pouring down fissures */}
      <ellipse cx="0" cy="-98" rx="48" ry="9" fill="#FF6E1A" stroke="#FFF2AD" strokeWidth="1.4" />
      <path d="M-24,-94 Q-46,-28 -78,18 Q-96,52 -128,120 L-100,120 Q-66,58 -48,18 Q-20,-32 -8,-94 Z" fill={`url(#${idPrefix}-vp-lava)`} />
      <path d="M12,-94 Q28,-22 52,24 Q74,64 114,120 L84,120 Q46,66 26,24 Q8,-24 -2,-94 Z" fill={`url(#${idPrefix}-vp-lava)`} />
    </g>
  );
};

/**
 * Glossy chemical gel-lava river with hardened slick black crust plates & steaming edges.
 */
export const ChemicalLavaRiver25D: React.FC<{
  y: number;
  flowT?: number;
}> = ({ y, flowT = 0.5 }) => (
  <g transform={`translate(0, ${y})`}>
    <path d="M-30,0 L716,0 L716,130 L-30,130 Z" fill="#1A1518" />
    {/* Glowing orange gel-lava ribbons */}
    <path
      d={`M-20,38 Q160,${18 + Math.sin(flowT * Math.PI) * 14} 340,42 T710,24 L710,74 Q520,88 330,66 T-20,84 Z`}
      fill="#FF5A14"
      opacity="0.88"
    />
    <path
      d="M-20,48 Q160,34 340,52 T710,36 L710,60 Q520,74 330,58 T-20,68 Z"
      fill="#FFE173"
      opacity="0.72"
    />
    {/* Hardened slick black glass-like lava crust islands */}
    {[
      "M28,28 L128,18 L156,42 L48,54 Z",
      "M218,52 L356,40 L388,68 L242,78 Z",
      "M464,26 L596,18 L628,44 L488,52 Z",
    ].map((d, i) => (
      <g key={i}>
        <path d={d} fill="#181C24" stroke="#FF8C2E" strokeWidth="1.2" />
        <path d={d} fill="#46566E" opacity="0.22" transform="translate(0, -3)" />
      </g>
    ))}
  </g>
);

/**
 * 2.5D Capitol Control Room console bay with angled glass parapet & red override switches.
 */
export const GamemakerSwitchBay25D: React.FC<{
  x: number;
  y: number;
  switchAngleDeg?: number;
}> = ({ x, y, switchAngleDeg = 0 }) => (
  <g transform={`translate(${x}, ${y})`}>
    {/* Recessed control-room side return walls */}
    <polygon points="0,0 130,36 130,336 0,386" fill="#181421" />
    <polygon points="686,0 556,36 556,336 686,386" fill="#16121F" />
    <rect x="130" y="36" width="426" height="260" fill="#0E121E" />
    {/* Tall arched control window overlooking glowing red arena telemetry */}
    <rect x="166" y="54" width="354" height="148" rx="8" fill="#1C273D" stroke="#6E5A3E" strokeWidth="3.2" />
    <path d="M166,136 L252,118 L343,144 L428,96 L520,122" fill="none" stroke="#FF5E2B" strokeWidth="2.4" />
    <line x1="284" y1="54" x2="284" y2="202" stroke="#594730" strokeWidth="3" />
    <line x1="402" y1="54" x2="402" y2="202" stroke="#594730" strokeWidth="3" />
    {/* 2.5D Sloped command console desk */}
    <polygon points="88,248 598,248 648,326 38,326" fill="#2A2333" stroke="#5E4D6B" strokeWidth="2" />
    <polygon points="38,326 648,326 648,386 38,386" fill="#17131E" />
    {/* Glowing amber/red status indicators */}
    {[156, 212, 268, 418, 474, 530].map((bx, i) => (
      <rect key={i} x={bx} y="274" width="28" height="12" rx="2" fill={i % 2 === 0 ? "#FF4733" : "#F5B942"} opacity="0.88" />
    ))}
    {/* Center red volcano override lever */}
    <g transform="translate(343, 294)">
      <ellipse cx="0" cy="4" rx="22" ry="8" fill="#120F17" stroke="#7A6542" strokeWidth="1.4" />
      <g transform={`rotate(${switchAngleDeg.toFixed(1)})`}>
        <rect x="-4" y="-36" width="8" height="38" rx="3" fill="#B8C2D1" stroke="#22262E" strokeWidth="1.2" />
        <rect x="-14" y="-44" width="28" height="12" rx="4" fill="#E62E2E" stroke="#4D0A0A" strokeWidth="1.4" />
      </g>
    </g>
  </g>
);

/**
 * Towering northern emerald hedge wall spanning the horizon (with optional central entry gap).
 */
export const HedgeWallHorizon25D: React.FC<{
  y: number;
  height?: number;
  gapCenterX?: number | null;
  gapWidth?: number;
}> = ({ y, height = 148, gapCenterX = null, gapWidth = 76 }) => (
  <g>
    {/* Dark shadowed top deck plane giving true 2.5D thickness */}
    <polygon points={`-20,${y - height} 706,${y - height} 696,${y - height - 18} -10,${y - height - 18}`} fill="#2E6B31" stroke="#0C2612" strokeWidth="1.6" />
    <rect x="-20" y={y - height} width="726" height={height} fill="#143D1D" stroke="#091F0E" strokeWidth="1.6" />
    {/* Sculpted leafy cluster ridges */}
    {Array.from({ length: 16 }).map((_, i) => {
      const lx = -10 + i * 48;
      if (gapCenterX !== null && Math.abs(lx - gapCenterX) < gapWidth * 0.62) return null;
      return (
        <g key={i}>
          <ellipse cx={lx} cy={y - height + 18 + (i % 2) * 14} rx="24" ry="18" fill="#1F5929" />
          <ellipse cx={lx + 8} cy={y - height * 0.52 + (i % 3) * 16} rx="22" ry="17" fill="#1B4D24" />
          <ellipse cx={lx - 4} cy={y - 26} rx="20" ry="15" fill="#103317" />
        </g>
      );
    })}
    {gapCenterX !== null && (
      <g>
        <polygon
          points={`${gapCenterX - gapWidth / 2},${y} ${gapCenterX - gapWidth / 2},${y - height + 26} ${gapCenterX + gapWidth / 2},${y - height + 26} ${gapCenterX + gapWidth / 2},${y}`}
          fill="#07170B"
        />
        {/* Recessed 2.5D hedge corridor thickness sides */}
        <polygon
          points={`${gapCenterX - gapWidth / 2},${y} ${gapCenterX - gapWidth / 2 + 16},${y - 12} ${gapCenterX - gapWidth / 2 + 16},${y - height + 38} ${gapCenterX - gapWidth / 2},${y - height + 26}`}
          fill="#0E2B15"
        />
        <polygon
          points={`${gapCenterX + gapWidth / 2},${y} ${gapCenterX + gapWidth / 2 - 16},${y - 12} ${gapCenterX + gapWidth / 2 - 16},${y - height + 38} ${gapCenterX + gapWidth / 2},${y - height + 26}`}
          fill="#0D2613"
        />
      </g>
    )}
  </g>
);
