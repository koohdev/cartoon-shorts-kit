import React from "react";

/**
 * Hand-crafted 2.5D illustrated props for Shot 16 (Covey Wooden Porch):
 *  - RedAccordionProp (worn crimson leather, brass corner plates, pleated ivory bellows, piano keys)
 *  - AcousticGuitarProp (sunburst spruce / cedar folk guitars with vibrating strum blur strings)
 *  - HangingRibbonsProp (fluttering Covey patchwork silk ribbons & festoon bunting)
 *  - RockingChairProp (2.5D curved timber spindle porch rocker)
 *  - CoveyPorchClutterProps (rain barrel, enamel tub + washboard, apple crate + jars, potted ferns,
 *    stacked firewood, brass hanging lantern, watering can, patchwork quilt draped on rail)
 *  - DandelionWildflowerCluster (layered swaying daisies, red poppies, golden dandelions)
 */

export const RedAccordionProp: React.FC<{
  idPrefix: string;
  bellows?: number; // 0..1
  scale?: number;
  tiltDeg?: number;
}> = ({ idPrefix, bellows = 0.5, scale = 1, tiltDeg = 0 }) => {
  const gap = 8 + bellows * 12; // 8..20 px bellows expansion
  const half = gap * 0.5;
  const pleats = 6;

  return (
    <g transform={`scale(${scale}) rotate(${tiltDeg.toFixed(2)})`}>
      <defs>
        <linearGradient id={`${idPrefix}-acc-red`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D6453A" />
          <stop offset="48%" stopColor="#9E241E" />
          <stop offset="100%" stopColor="#5C1310" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-acc-bel`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F2E7CF" />
          <stop offset="50%" stopColor="#C9BA9E" />
          <stop offset="100%" stopColor="#7A6E59" />
        </linearGradient>
      </defs>

      {/* Leather shoulder strap peeking behind case */}
      <path
        d={`M${-half - 8},-10 Q0,-22 ${half + 8},-10`}
        fill="none"
        stroke="#422216"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Soft cast drop shadow onto dress */}
      <rect
        x={-half - 11}
        y="-8"
        width={gap + 22}
        height="22"
        rx="3"
        fill="#100A0C"
        opacity="0.34"
      />

      {/* Center expanding pleated bellows */}
      <g>
        <rect
          x={-half}
          y="-10"
          width={gap}
          height="20"
          fill={`url(#${idPrefix}-acc-bel)`}
          stroke="#2A1D16"
          strokeWidth="1.1"
        />
        {Array.from({ length: pleats }).map((_, i) => {
          const px = -half + ((i + 0.5) / pleats) * gap;
          const dark = i % 2 === 0;
          return (
            <line
              key={i}
              x1={px.toFixed(2)}
              y1="-9.5"
              x2={px.toFixed(2)}
              y2="9.5"
              stroke={dark ? "#4F3F33" : "#FFF8E6"}
              strokeWidth={dark ? "1.35" : "0.95"}
              opacity={dark ? "0.78" : "0.65"}
            />
          );
        })}
        {/* Curved top bellows arch rim */}
        <path
          d={`M${-half},-10 L${half},-10 M${-half},10 L${half},10`}
          stroke="#3B1A16"
          strokeWidth="1.4"
        />
      </g>

      {/* Left bass wooden/red leather casing with pearl bass buttons */}
      <g transform={`translate(${-half - 10}, 0)`}>
        <rect
          x="0"
          y="-11.5"
          width="10.5"
          height="23"
          rx="2.2"
          fill={`url(#${idPrefix}-acc-red)`}
          stroke="#290D0B"
          strokeWidth="1.2"
        />
        {/* Worn brass corner guards */}
        <path d="M0,-8.5 L0,-11.5 L3.2,-11.5 M0,8.5 L0,11.5 L3.2,11.5" fill="none" stroke="#E8BA54" strokeWidth="1.4" />
        {/* Pearl bass buttons */}
        {[-6.5, -2.5, 1.5, 5.5].map((by) => (
          <React.Fragment key={by}>
            <circle cx="3.8" cy={by} r="1.0" fill="#F7F0DE" stroke="#4D1A15" strokeWidth="0.4" />
            <circle cx="6.8" cy={by + 1.2} r="0.9" fill="#E8DFC8" stroke="#4D1A15" strokeWidth="0.4" />
          </React.Fragment>
        ))}
        {/* Hand strap */}
        <rect x="0.8" y="-8" width="2.2" height="16" rx="1" fill="#3B1F16" opacity="0.85" />
      </g>

      {/* Right treble red leather casing with cream/ebony piano keyboard */}
      <g transform={`translate(${half - 0.5}, 0)`}>
        <rect
          x="0"
          y="-11.8"
          width="12"
          height="23.6"
          rx="2.2"
          fill={`url(#${idPrefix}-acc-red)`}
          stroke="#290D0B"
          strokeWidth="1.2"
        />
        {/* Grille cutouts on outer treble edge */}
        <rect x="7.8" y="-7.5" width="2.2" height="15" rx="0.8" fill="#E3B34C" opacity="0.86" />
        <line x1="8.9" y1="-6.5" x2="8.9" y2="6.5" stroke="#592217" strokeWidth="0.7" strokeDasharray="1.5 1.5" />
        {/* White piano keys strip */}
        <rect x="1.2" y="-9.5" width="5.4" height="19" rx="0.8" fill="#FAF4E6" stroke="#30221C" strokeWidth="0.7" />
        {[-7, -4.5, -2, 0.5, 3, 5.5, 7.8].map((ky) => (
          <line key={ky} x1="1.3" y1={ky} x2="6.5" y2={ky} stroke="#6E6050" strokeWidth="0.55" />
        ))}
        {/* Black accidentals */}
        {[-5.9, -3.4, 1.6, 4.1, 6.4].map((ky) => (
          <rect key={ky} x="1.2" y={ky} width="3.1" height="1.4" fill="#1E1816" />
        ))}
        {/* Top brass highlight & scuff */}
        <line x1="2" y1="-10.6" x2="10" y2="-10.6" stroke="#FF9B82" strokeWidth="0.9" opacity="0.65" />
      </g>
    </g>
  );
};

export const AcousticGuitarProp: React.FC<{
  idPrefix: string;
  variant?: "sunburst" | "cedar";
  strumBlur?: number;
  scale?: number;
  rotateDeg?: number;
}> = ({ idPrefix, variant = "sunburst", strumBlur = 0.35, scale = 1, rotateDeg = -28 }) => {
  const isSun = variant === "sunburst";
  return (
    <g transform={`scale(${scale}) rotate(${rotateDeg.toFixed(2)})`}>
      <defs>
        <radialGradient id={`${idPrefix}-gt-${variant}`} cx="42%" cy="48%" r="60%">
          <stop offset="0%" stopColor={isSun ? "#F2BE68" : "#C98D54"} />
          <stop offset="56%" stopColor={isSun ? "#B85C24" : "#8F5129"} />
          <stop offset="100%" stopColor={isSun ? "#4D1E0E" : "#4A2411"} />
        </radialGradient>
      </defs>
      {/* Guitar neck & mahogany headstock */}
      <rect x="8" y="-3" width="32" height="6" rx="1" fill="#3B2316" stroke="#180D08" strokeWidth="0.9" />
      <rect x="38" y="-4.6" width="9" height="9.2" rx="1.4" fill="#2B1910" stroke="#140B07" strokeWidth="0.9" />
      {/* Brass tuning pegs */}
      {[-3.2, 0, 3.2].map((py, i) => (
        <React.Fragment key={i}>
          <circle cx={40.2 + i * 2.4} cy={py < 0 ? -5.8 : 5.8} r="1.05" fill="#E6BC58" />
        </React.Fragment>
      ))}
      {/* Fret wire lines */}
      {[12, 16, 20, 24, 28, 32, 36].map((fx) => (
        <line key={fx} x1={fx} y1="-2.7" x2={fx} y2="2.7" stroke="#C9C0AD" strokeWidth="0.55" opacity="0.72" />
      ))}

      {/* Classic 2.5D figure-8 spruce body */}
      <path
        d="M-24,-10 C-24,-16 -14,-17 -7,-12 C-3,-9 1,-9 5,-11.5 C12,-14.5 18,-10 18,0 C18,10 12,14.5 5,11.5 C1,9 -3,9 -7,12 C-14,17 -24,16 -24,10 Z"
        fill={`url(#${idPrefix}-gt-${variant})`}
        stroke="#21100A"
        strokeWidth="1.35"
      />
      {/* Rim edge bevel thickness */}
      <path
        d="M-24,9 C-24,15 -14,16 -7,11 C-3,8 1,8 5,10.5 C12,13.5 18,9 18,0"
        fill="none"
        stroke="#2B1209"
        strokeWidth="2.1"
        opacity="0.55"
      />
      {/* Tortoiseshell pickguard */}
      <path d="M-2,6 Q6,4 10,8.5 Q4,10.5 -2,8 Z" fill="#2A120E" opacity="0.88" />
      {/* Rosette & dark sound hole */}
      <circle cx="2" cy="0" r="5.6" fill="none" stroke="#F0CE86" strokeWidth="1.15" opacity="0.85" />
      <circle cx="2" cy="0" r="4.5" fill="#170E0B" />
      {/* Wooden bridge & ivory saddle */}
      <rect x="-15" y="-5.6" width="3.8" height="11.2" rx="0.8" fill="#24130D" />
      <line x1="-13.4" y1="-4.6" x2="-13.4" y2="4.6" stroke="#FAF2DC" strokeWidth="0.9" />
      {/* Steel strings + motion blur strum glow */}
      {[-2.2, -0.7, 0.7, 2.2].map((sy) => (
        <line key={sy} x1="-13" y1={sy} x2="39" y2={sy * 0.6} stroke="#F5EBCE" strokeWidth="0.5" opacity="0.85" />
      ))}
      <ellipse
        cx="1"
        cy="0"
        rx="4.2"
        ry={5 + strumBlur * 4.2}
        fill="#FFF5D4"
        opacity={(strumBlur * 0.36).toFixed(2)}
      />
    </g>
  );
};

export const HangingRibbonsProp: React.FC<{
  width: number;
  wavePhase: number;
  colors?: string[];
  density?: number;
}> = ({
  width,
  wavePhase,
  colors = ["#D94B43", "#1F9C84", "#F2BE42", "#4169A8", "#C84B8C", "#E07A38"],
  density = 11,
}) => (
  <g pointerEvents="none">
    {/* Sagging hemp cord holding Covey patchwork ribbons */}
    <path
      d={`M0,0 Q${width * 0.5},16 ${width},0`}
      fill="none"
      stroke="#3D2A1C"
      strokeWidth="1.6"
    />
    {Array.from({ length: density }).map((_, i) => {
      const t = (i + 0.5) / density;
      const rx = t * width;
      // quadratic bezier cord height at t
      const ry = 2 * (1 - t) * t * 16;
      const len = 18 + (i % 3) * 8;
      const sway = Math.sin(wavePhase + i * 0.85) * 6.5;
      const color = colors[i % colors.length];
      return (
        <path
          key={i}
          d={`M${rx.toFixed(1)},${ry.toFixed(1)} Q${(rx + sway * 0.6).toFixed(1)},${(ry + len * 0.52).toFixed(1)} ${(rx + sway).toFixed(1)},${(ry + len).toFixed(1)} L${(rx + sway + 4.4).toFixed(1)},${(ry + len - 2.6).toFixed(1)} Q${(rx + sway * 0.6 + 4.2).toFixed(1)},${(ry + len * 0.5).toFixed(1)} ${(rx + 4.2).toFixed(1)},${ry.toFixed(1)} Z`}
          fill={color}
          stroke="#211412"
          strokeWidth="0.65"
          opacity="0.92"
        />
      );
    })}
  </g>
);

export const RockingChairProp: React.FC<{ tiltDeg?: number; scale?: number }> = ({
  tiltDeg = 0,
  scale = 1,
}) => (
  <g transform={`scale(${scale}) rotate(${tiltDeg.toFixed(2)}, 0, 20)`}>
    {/* Ground rocker contact shadow */}
    <ellipse cx="0" cy="21" rx="22" ry="3.2" fill="#1A110C" opacity="0.38" />
    {/* Curved wooden runners */}
    <path
      d="M-21,17 Q0,23 22,16"
      fill="none"
      stroke="#3D2414"
      strokeWidth="3.4"
      strokeLinecap="round"
    />
    {/* Spindle legs & seat */}
    <line x1="-11" y1="18" x2="-9" y2="-2" stroke="#52321E" strokeWidth="3.2" />
    <line x1="10" y1="18" x2="8" y2="-2" stroke="#472A18" strokeWidth="3.2" />
    <path d="M-15,-2 L13,-2 L15,2 L-14,2 Z" fill="#6B4229" stroke="#24140B" strokeWidth="1.1" />
    {/* Slanted spindle backrest */}
    <line x1="-12" y1="-2" x2="-16" y2="-32" stroke="#4F2F1B" strokeWidth="3.2" />
    <line x1="-6" y1="-2" x2="-9" y2="-31" stroke="#6E452B" strokeWidth="1.6" />
    <line x1="-1" y1="-2" x2="-3" y2="-30" stroke="#6E452B" strokeWidth="1.6" />
    <path d="M-19,-32 L-1,-29 L-1,-25 L-18,-27 Z" fill="#7D4F31" stroke="#26160D" strokeWidth="1" />
    {/* Armrest */}
    <path d="M-13,-14 L9,-13 L10,-10 L-13,-11 Z" fill="#6E452B" stroke="#24140B" strokeWidth="0.9" />
    <line x1="6" y1="-11" x2="7" y2="-2" stroke="#52321E" strokeWidth="2.4" />
    {/* Small folded patchwork cushion */}
    <rect x="-11" y="-6.5" width="21" height="5" rx="2" fill="#1F8A76" stroke="#183630" strokeWidth="0.9" />
    <line x1="-4" y1="-6.2" x2="-4" y2="-1.8" stroke="#E06D3E" strokeWidth="2" />
    <line x1="4" y1="-6.2" x2="4" y2="-1.8" stroke="#EAB844" strokeWidth="2" />
  </g>
);

export const PorchLanternProp: React.FC<{
  idPrefix: string;
  glow?: number;
  scale?: number;
}> = ({ idPrefix, glow = 1, scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <line x1="0" y1="-22" x2="0" y2="-6" stroke="#241E1C" strokeWidth="2" />
    <circle cx="0" cy="-6" r="2.6" fill="none" stroke="#362C27" strokeWidth="1.4" />
    {/* Lantern halo */}
    <circle
      cx="0"
      cy="10"
      r={18 * Math.min(1.3, glow)}
      fill={`url(#${idPrefix}-lnt-glow)`}
      opacity={Math.min(0.62, 0.42 * glow)}
    />
    {/* Cap */}
    <polygon points="-9,1 0,-5 9,1" fill="#3B312B" stroke="#171210" strokeWidth="1" />
    {/* Glass chamber */}
    <rect x="-6.5" y="1" width="13" height="15" rx="1.6" fill="#FFE89C" stroke="#2E221A" strokeWidth="1.1" />
    {/* Warm flame core */}
    <path d="M0,13 Q-3,8 0,4 Q3,8 0,13 Z" fill="#FFFDF0" />
    {/* Protective brass cage bars */}
    <line x1="-3" y1="1" x2="-3" y2="16" stroke="#4F3D29" strokeWidth="0.9" />
    <line x1="3" y1="1" x2="3" y2="16" stroke="#4F3D29" strokeWidth="0.9" />
    {/* Bottom base */}
    <rect x="-8" y="16" width="16" height="4" rx="1" fill="#382E28" stroke="#171210" strokeWidth="1" />
  </g>
);

export const CoveyPorchClutterProps: React.FC<{ idPrefix: string; lanternGlow: number }> = ({
  idPrefix,
  lanternGlow,
}) => (
  <g>
    <defs>
      <radialGradient id={`${idPrefix}-lnt-glow`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFF0A8" />
        <stop offset="45%" stopColor="#FFAE3D" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#FF881A" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Rain barrel with rusted iron hoops & wooden lid (left side beside porch) */}
    <g transform="translate(108, 224)">
      <ellipse cx="18" cy="40" rx="20" ry="5" fill="#18100C" opacity="0.45" />
      <path d="M2,4 C-1,16 -1,28 2,39 L34,39 C37,28 37,16 34,4 Z" fill="#5E402B" stroke="#21140C" strokeWidth="1.2" />
      <line x1="10" y1="4" x2="10" y2="39" stroke="#362216" strokeWidth="0.9" />
      <line x1="18" y1="4" x2="18" y2="39" stroke="#362216" strokeWidth="0.9" />
      <line x1="26" y1="4" x2="26" y2="39" stroke="#362216" strokeWidth="0.9" />
      <ellipse cx="18" cy="4" rx="16.2" ry="4.4" fill="#3B5D6B" stroke="#1E130B" strokeWidth="1.2" />
      <path d="M0,12 Q18,16 36,12 M0,30 Q18,34 36,30" fill="none" stroke="#2E2C2E" strokeWidth="2.8" />
      {/* Enamel water dipper resting on rim */}
      <rect x="20" y="-4" width="16" height="2.4" rx="1" fill="#8C99A3" transform="rotate(-18 20 -4)" />
    </g>

    {/* Stacked firewood logs tucked neatly below porch left corner */}
    <g transform="translate(152, 248)">
      {[0, 1, 2, 3].map((lx) => (
        <circle key={`b-${lx}`} cx={lx * 10} cy="12" r="5" fill="#5E412A" stroke="#21140B" strokeWidth="1" />
      ))}
      {[0, 1, 2].map((lx) => (
        <circle key={`t-${lx}`} cx={lx * 10 + 5} cy="4" r="4.8" fill="#704F35" stroke="#21140B" strokeWidth="1" />
      ))}
      {[0, 1, 2, 3].map((lx) => (
        <circle key={`bi-${lx}`} cx={lx * 10} cy="12" r="2.6" fill="#C9A276" />
      ))}
      {[0, 1, 2].map((lx) => (
        <circle key={`ti-${lx}`} cx={lx * 10 + 5} cy="4" r="2.4" fill="#D4AD80" />
      ))}
    </g>

    {/* Apple crate overflowing with red/gold apples & glass preserve jars (right porch edge) */}
    <g transform="translate(498, 226)">
      <ellipse cx="22" cy="28" rx="25" ry="4.5" fill="#18100C" opacity="0.4" />
      <polygon points="0,6 34,6 34,27 0,27" fill="#7A5635" stroke="#291A0D" strokeWidth="1.2" />
      <polygon points="34,6 44,1 44,21 34,27" fill="#523820" stroke="#291A0D" strokeWidth="1.1" />
      <line x1="0" y1="13" x2="34" y2="13" stroke="#362414" strokeWidth="1.2" />
      <line x1="0" y1="20" x2="34" y2="20" stroke="#362414" strokeWidth="1.2" />
      {/* Apples & mason jars */}
      <circle cx="8" cy="5" r="4" fill="#C93B32" stroke="#4D1310" strokeWidth="0.7" />
      <circle cx="16" cy="4" r="4.2" fill="#D9A83B" stroke="#523B10" strokeWidth="0.7" />
      <circle cx="24" cy="5" r="4" fill="#BA362E" stroke="#4D1310" strokeWidth="0.7" />
      <rect x="27" y="-5" width="7" height="11" rx="1.5" fill="#A6D4C2" opacity="0.82" stroke="#243832" strokeWidth="0.8" />
    </g>

    {/* Terracotta potted fern & geraniums perched along porch edge */}
    <g transform="translate(184, 210)">
      <path d="M-12,2 Q-18,-12 -6,-18 Q-2,-8 0,2 Q6,-18 16,-14 Q14,-2 4,2 Z" fill="#2A7A4A" stroke="#123822" strokeWidth="1" />
      <circle cx="-5" cy="-14" r="3" fill="#E64A3E" />
      <circle cx="9" cy="-12" r="2.8" fill="#F29E38" />
      <polygon points="-8,2 8,2 6,16 -6,16" fill="#B5593A" stroke="#401A0E" strokeWidth="1" />
      <rect x="-9.5" y="0" width="19" height="3.5" rx="0.8" fill="#C96A47" stroke="#401A0E" strokeWidth="0.8" />
    </g>

    {/* Second potted ivy beside right porch steps */}
    <g transform="translate(468, 250)">
      <path d="M-14,0 Q-16,-16 -2,-18 Q4,-10 0,0 Q8,-14 16,-8 Q10,2 2,0 Z" fill="#328A52" stroke="#123822" strokeWidth="1" />
      <polygon points="-9,0 9,0 7,15 -7,15" fill="#A85234" stroke="#3B180D" strokeWidth="1" />
      <rect x="-10" y="-2" width="20" height="3.4" rx="0.8" fill="#C46644" stroke="#3B180D" strokeWidth="0.8" />
      <circle cx="-6" cy="-12" r="2.6" fill="#F2C84B" />
      <circle cx="6" cy="-10" r="2.4" fill="#D94578" />
    </g>

    {/* Galv. wash tub & wooden watering can sitting by dirt path */}
    <g transform="translate(544, 260)">
      <ellipse cx="14" cy="18" rx="16" ry="3.5" fill="#1A120C" opacity="0.34" />
      <polygon points="0,4 28,4 25,18 3,18" fill="#788591" stroke="#242A30" strokeWidth="1.1" />
      <ellipse cx="14" cy="4" rx="14" ry="3.5" fill="#5A7E91" stroke="#242A30" strokeWidth="1" />
      {/* Tiny tin watering can beside tub */}
      <g transform="translate(36, 4)">
        <rect x="0" y="2" width="12" height="12" rx="1" fill="#8C97A1" stroke="#242A30" strokeWidth="0.9" />
        <line x1="12" y1="10" x2="21" y2="2" stroke="#75828C" strokeWidth="2.4" />
        <path d="M-2,2 C-5,4 -5,11 0,11" fill="none" stroke="#363E45" strokeWidth="1.4" />
      </g>
    </g>

    {/* Cozy hanging brass porch lantern illuminating the Covey band */}
    <g transform="translate(442, 130)">
      <PorchLanternProp idPrefix={idPrefix} glow={lanternGlow} scale={1.1} />
    </g>
  </g>
);

export const DandelionWildflowerCluster: React.FC<{
  x: number;
  y: number;
  swayRad: number;
  scale?: number;
  seed?: number;
}> = ({ x, y, swayRad, scale = 1, seed = 1 }) => {
  const swayPx = Math.sin(swayRad * 12 + seed * 1.7) * 4.5;
  const flowers = [
    { ox: -20, h: 28, type: "dandelion" },
    { ox: -8, h: 36, type: "daisy" },
    { ox: 4, h: 24, type: "poppy" },
    { ox: 16, h: 34, type: "dandelion" },
    { ox: 26, h: 26, type: "indigo" },
  ] as const;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} pointerEvents="none">
      {/* Lush curved foliage leaves at root */}
      <path
        d="M-28,0 Q-22,-18 -6,-10 Q2,-24 12,-10 Q24,-20 30,0 Z"
        fill="#2E6B38"
        stroke="#15331C"
        strokeWidth="1"
      />
      {flowers.map((f, i) => {
        const tx = f.ox + swayPx * (0.7 + (i % 2) * 0.4);
        const ty = -f.h;
        return (
          <g key={i}>
            <path
              d={`M${f.ox},0 Q${f.ox + swayPx * 0.45},${-f.h * 0.52} ${tx.toFixed(1)},${ty}`}
              fill="none"
              stroke="#45873F"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {f.type === "dandelion" && (
              <g transform={`translate(${tx.toFixed(1)}, ${ty})`}>
                <circle r="5.5" fill="#F2C83B" stroke="#8C6214" strokeWidth="0.6" />
                <circle r="2.6" fill="#FFE885" />
              </g>
            )}
            {f.type === "daisy" && (
              <g transform={`translate(${tx.toFixed(1)}, ${ty})`}>
                {[-4, 4, 0, 0].map((px, pi) => (
                  <circle key={pi} cx={px} cy={pi === 2 ? -4 : pi === 3 ? 4 : 0} r="2.6" fill="#FFFDF4" />
                ))}
                <circle r="2.4" fill="#F2B82E" />
              </g>
            )}
            {f.type === "poppy" && (
              <g transform={`translate(${tx.toFixed(1)}, ${ty})`}>
                <circle cx="-2.4" cy="0" r="3.4" fill="#DE3C36" />
                <circle cx="2.4" cy="0" r="3.4" fill="#E84E42" />
                <circle r="1.6" fill="#2A1412" />
              </g>
            )}
            {f.type === "indigo" && (
              <g transform={`translate(${tx.toFixed(1)}, ${ty})`}>
                <circle cx="0" cy="-3" r="2.8" fill="#4B68B8" />
                <circle cx="-3" cy="1" r="2.6" fill="#3B539C" />
                <circle cx="3" cy="1" r="2.6" fill="#5D7CC9" />
                <circle r="1.3" fill="#FFF2B2" />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};
