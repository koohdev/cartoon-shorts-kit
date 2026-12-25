import React from "react";

/**
 * Reusable 2.5D hand-crafted prop modules for Shot 14 (District 12 Back-Alley Trade).
 * Every prop uses beveled edges, crisp ink outlines, warm amber/cool slate light planes,
 * and clean standalone origins so it renders identically in-scene and in Prop Library cards.
 */

export const WhiteLiquorJugProp: React.FC<{
  idPrefix: string;
  scale?: number;
  tiltDeg?: number;
  liquidLevel?: number;
  corked?: boolean;
}> = ({ idPrefix, scale = 1, tiltDeg = 0, liquidLevel = 0.72, corked = true }) => {
  const gId = `${idPrefix}-jug`;
  const fillTop = 10 - liquidLevel * 20;
  return (
    <g transform={`scale(${scale}) rotate(${tiltDeg})`}>
      <defs>
        <linearGradient id={`${gId}-glass`} x1="0" y1="0" x2="1" y2="0.15">
          <stop offset="0%" stopColor="#DDE8E4" stopOpacity="0.88" />
          <stop offset="32%" stopColor="#8AA39B" stopOpacity="0.72" />
          <stop offset="72%" stopColor="#465D56" stopOpacity="0.78" />
          <stop offset="100%" stopColor="#263430" stopOpacity="0.92" />
        </linearGradient>
        <linearGradient id={`${gId}-liq`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFF7DC" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#DFCFA4" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#8F7E5A" stopOpacity="0.88" />
        </linearGradient>
      </defs>
      {/* Stoneware finger loop handle */}
      <path
        d="M7,-22 Q16,-21 15,-11 Q14,-4 9,-4"
        fill="none"
        stroke="#465851"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M7,-22 Q16,-21 15,-11 Q14,-4 9,-4"
        fill="none"
        stroke="#1C2320"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Thick rounded glass jug silhouette */}
      <path
        d="M-5,-30 L5,-30 L5,-22 Q11,-17 12,-6 L12,12 Q12,17 0,17 Q-12,17 -12,12 L-12,-6 Q-11,-17 -5,-22 Z"
        fill={`url(#${gId}-glass)`}
        stroke="#18201D"
        strokeWidth="1.6"
      />
      {/* Sloshing pale moonshine interior */}
      <path
        d={`M-10.2,${fillTop.toFixed(1)} Q-3,${(fillTop - 1.6).toFixed(1)} 4,${(fillTop + 1.1).toFixed(1)} T10.2,${fillTop.toFixed(1)} L10.2,11.5 Q10.2,15 0,15 Q-10.2,15 -10.2,11.5 Z`}
        fill={`url(#${gId}-liq)`}
      />
      {/* Faded burlap twine & smudged apothecary label */}
      <rect x="-8.6" y="-2" width="17.2" height="10" rx="1" fill="#C9B792" opacity="0.88" stroke="#4D3D29" strokeWidth="0.8" />
      <line x1="-6" y1="1.2" x2="6" y2="1.2" stroke="#5A452C" strokeWidth="0.9" opacity="0.7" />
      <line x1="-5" y1="4.4" x2="4.5" y2="4.4" stroke="#5A452C" strokeWidth="0.8" opacity="0.55" />
      {/* Neck glass collar & cork stopper */}
      <ellipse cx="0" cy="-29.5" rx="6.2" ry="1.8" fill="#B5C7C0" stroke="#18201D" strokeWidth="1.1" />
      {corked && (
        <path d="M-3.8,-29.8 L-4.5,-35.8 Q0,-37.4 4.5,-35.8 L3.8,-29.8 Z" fill="#9E7347" stroke="#2B1B0F" strokeWidth="1.1" />
      )}
      {/* Specular curved glass highlight */}
      <path d="M-7.8,-14 Q-9.4,-3 -8.2,11" fill="none" stroke="#F6FFF9" strokeWidth="2.1" strokeLinecap="round" opacity="0.58" />
      <path d="M-3.2,-27 L-3.2,-21" fill="none" stroke="#F6FFF9" strokeWidth="1.3" strokeLinecap="round" opacity="0.5" />
    </g>
  );
};

export const ClinkingJugsPairProp: React.FC<{
  idPrefix: string;
  scale?: number;
  clinkIntensity?: number;
  splashStrength?: number;
}> = ({ idPrefix, scale = 1, clinkIntensity = 0.65, splashStrength = 0.35 }) => (
  <g transform={`scale(${scale})`}>
    <g transform="translate(-14, 2) rotate(-13)">
      <WhiteLiquorJugProp idPrefix={`${idPrefix}-l`} scale={0.95} liquidLevel={0.76} />
    </g>
    <g transform="translate(14, 1) rotate(14)">
      <WhiteLiquorJugProp idPrefix={`${idPrefix}-r`} scale={0.95} liquidLevel={0.68} corked={false} />
    </g>
    {/* Crisp radial bottle-clink lines */}
    {clinkIntensity > 0.05 && (
      <g
        transform="translate(0, -26)"
        stroke="#FFF4CC"
        strokeWidth="1.7"
        strokeLinecap="round"
        opacity={Math.min(1, clinkIntensity).toFixed(2)}
      >
        <line x1="-11" y1="-10" x2="-17" y2="-16" />
        <line x1="0" y1="-13" x2="0" y2="-21" />
        <line x1="11" y1="-10" x2="17" y2="-16" />
        <circle cx="0" cy="-2" r={(3.2 + clinkIntensity * 4.5).toFixed(1)} fill="#FFE79E" opacity="0.48" stroke="none" />
      </g>
    )}
    {/* Arcing pale liquor splash droplets leaping off jug neck */}
    {splashStrength > 0.06 && (
      <g transform="translate(2, -31)" opacity={Math.min(1, splashStrength * 1.15).toFixed(2)}>
        <path
          d={`M0,0 Q-14,${(-14 - splashStrength * 8).toFixed(1)} -28,${(-4 + splashStrength * 6).toFixed(1)}`}
          fill="none"
          stroke="#EFF8F5"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.82"
        />
        <ellipse cx="-18" cy="-12" rx="2.8" ry="1.8" transform="rotate(-24 -18 -12)" fill="#FFF9E6" />
        <ellipse cx="-29" cy="-3" rx="2.2" ry="1.5" fill="#EFF8F5" />
        <circle cx="-10" cy="-17" r="1.5" fill="#FFFDF4" />
        <circle cx="-24" cy="4" r="1.3" fill="#E3F2ED" />
      </g>
    )}
  </g>
);

export const DistrictCoinsProp: React.FC<{
  idPrefix: string;
  scale?: number;
  slideMix?: number;
}> = ({ idPrefix, scale = 1, slideMix = 0.5 }) => (
  <g transform={`scale(${scale})`}>
    <defs>
      <radialGradient id={`${idPrefix}-coin-g`} cx="35%" cy="32%" r="65%">
        <stop offset="0%" stopColor="#FFF1B8" />
        <stop offset="48%" stopColor="#C9973E" />
        <stop offset="100%" stopColor="#5E4015" />
      </radialGradient>
    </defs>
    {[
      { x: -16, y: 2, rx: 7.5, ry: 3.4, rot: -12 },
      { x: -4 - slideMix * 4, y: -3, rx: 8.2, ry: 3.7, rot: 8 },
      { x: 9 - slideMix * 8, y: 1, rx: 7.4, ry: 3.3, rot: -6 },
      { x: 18 - slideMix * 11, y: -6, rx: 6.8, ry: 3.0, rot: 14 },
    ].map((c, idx) => (
      <g key={idx} transform={`translate(${c.x.toFixed(1)}, ${c.y.toFixed(1)}) rotate(${c.rot})`}>
        {/* Coin extruded brass rim thickness */}
        <ellipse cx="0" cy="2.1" rx={c.rx} ry={c.ry} fill="#4B3110" stroke="#1E1306" strokeWidth="0.9" />
        <ellipse cx="0" cy="0" rx={c.rx} ry={c.ry} fill={`url(#${idPrefix}-coin-g)`} stroke="#2B1C09" strokeWidth="1.0" />
        <ellipse cx="0" cy="0" rx={c.rx * 0.62} ry={c.ry * 0.55} fill="none" stroke="#FFF2C4" strokeWidth="0.6" opacity="0.68" />
      </g>
    ))}
    {/* Subtle sliding motion glint */}
    <line
      x1={-22 - slideMix * 4}
      y1="-1"
      x2={-9 - slideMix * 6}
      y2="-1"
      stroke="#FFE9A3"
      strokeWidth="1.1"
      strokeLinecap="round"
      opacity={(0.28 + slideMix * 0.45).toFixed(2)}
    />
  </g>
);

export const VegetableBasketProp: React.FC<{
  scale?: number;
  tint?: string;
}> = ({ scale = 1, tint = "#9A7042" }) => (
  <g transform={`scale(${scale})`}>
    {/* Overflowing leafy greens, carrots & turnips */}
    <ellipse cx="-6" cy="-5" rx="6.5" ry="5" fill="#46693E" stroke="#1B2918" strokeWidth="0.9" />
    <ellipse cx="5" cy="-4.5" rx="5.5" ry="4.5" fill="#5D7D4B" stroke="#1F2C19" strokeWidth="0.9" />
    <ellipse cx="0" cy="-6" rx="4.2" ry="3.8" fill="#D5C8AE" stroke="#4D4234" strokeWidth="0.8" />
    <path d="M-2,-6 L8,-10 L6,-4 Z" fill="#D46F30" stroke="#4A210B" strokeWidth="0.8" />
    {/* Woven wicker basket body with curved rim */}
    <path
      d="M-12,-2 L12,-2 L9,12 Q0,14.5 -9,12 Z"
      fill={tint}
      stroke="#2D1D0F"
      strokeWidth="1.2"
    />
    {/* Shaded bottom weave & highlight rim */}
    <line x1="-10.5" y1="3" x2="10.5" y2="3" stroke="#3D2815" strokeWidth="0.9" opacity="0.7" />
    <line x1="-9.8" y1="8" x2="9.8" y2="8" stroke="#3D2815" strokeWidth="0.9" opacity="0.7" />
    {[-6, -2, 2, 6].map((vx) => (
      <line key={vx} x1={vx} y1="-2" x2={vx * 0.78} y2="12.5" stroke="#452D18" strokeWidth="0.8" opacity="0.55" />
    ))}
    <ellipse cx="0" cy="-2" rx="12.6" ry="2.7" fill="none" stroke="#B68B56" strokeWidth="2.1" />
    <ellipse cx="0" cy="-2" rx="12.6" ry="2.7" fill="none" stroke="#2D1D0F" strokeWidth="0.9" />
  </g>
);

export const AlleyMarketStallProp: React.FC<{
  scale?: number;
  side?: "left" | "right";
  awningColor?: string;
}> = ({ scale = 1, side = "left", awningColor = "#6A362C" }) => (
  <g transform={`scale(${side === "right" ? -scale : scale}, ${scale})`}>
    {/* Grounded AO contact shadow */}
    <ellipse cx="8" cy="64" rx="54" ry="8" fill="#0B0909" opacity="0.48" />
    {/* Rear timber posts */}
    <rect x="-36" y="-26" width="6.5" height="86" fill="#2A1F18" stroke="#120C09" strokeWidth="1.1" />
    <rect x="26" y="-26" width="6.5" height="86" fill="#3C2C21" stroke="#120C09" strokeWidth="1.1" />
    {/* Shaded 2.5D side counter wall */}
    <polygon points="32,26 52,32 52,62 32,62" fill="#251B15" stroke="#120C09" strokeWidth="1.1" />
    {/* Front weathered plank counter */}
    <rect x="-38" y="26" width="70" height="36" fill="#463428" stroke="#150F0B" strokeWidth="1.2" />
    {[34, 43, 52].map((py) => (
      <line key={py} x1="-38" y1={py} x2="32" y2={py} stroke="#231912" strokeWidth="0.9" />
    ))}
    {/* Beveled wooden counter top plane */}
    <polygon points="-42,26 32,26 52,32 -28,32" fill="#684F3D" stroke="#150F0B" strokeWidth="1.1" />
    {/* Market goods: vegetable baskets & burlap sack on counter */}
    <g transform="translate(-14, 17) scale(0.84)">
      <VegetableBasketProp tint="#966D40" />
    </g>
    <g transform="translate(14, 19) scale(0.76)">
      <VegetableBasketProp tint="#835F38" />
    </g>
    <path d="M-34,26 Q-34,11 -25,11 Q-16,11 -16,26 Z" fill="#7D6C52" stroke="#2D2419" strokeWidth="1.0" />
    {/* Underside soffit of slatted 2.5D awning */}
    <polygon points="-42,-16 40,-16 56,-6 -28,-6" fill="#1D1210" opacity="0.88" />
    {/* Sloped corrugated fabric awning (front plane + side return) */}
    <polygon points="-44,-34 38,-34 58,-12 -30,-12" fill={awningColor} stroke="#190E0C" strokeWidth="1.2" />
    <polygon points="38,-34 58,-12 58,-6 38,-22" fill="#3D1F1A" stroke="#190E0C" strokeWidth="1.0" />
    {/* Weathered cream awning stripes */}
    {[-28, -4, 20].map((sx) => (
      <polygon
        key={sx}
        points={`${sx},-34 ${sx + 10},-34 ${sx + 26},-12 ${sx + 14},-12`}
        fill="#C9BA9E"
        opacity="0.28"
      />
    ))}
    {/* Scalloped front awning valance flap */}
    <path
      d="M-30,-12 L58,-12 L58,-5 Q50,0 43,-5 Q35,0 27,-5 Q19,0 11,-5 Q3,0 -5,-5 Q-13,0 -21,-5 Q-26,-2 -30,-5 Z"
      fill={awningColor}
      stroke="#180D0B"
      strokeWidth="1.0"
    />
  </g>
);

export const HangingAlleyLanternProp: React.FC<{
  idPrefix: string;
  scale?: number;
  swayDeg?: number;
  flicker?: number;
  armDir?: 1 | -1;
}> = ({ idPrefix, scale = 1, swayDeg = 0, flicker = 1, armDir = 1 }) => (
  <g transform={`scale(${scale})`}>
    {/* Wrought-iron wall bracket + scroll brace */}
    <path
      d={`M0,0 L${22 * armDir},0 M${3 * armDir},14 Q${11 * armDir},4 ${18 * armDir},0`}
      fill="none"
      stroke="#1D1E22"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    <rect x={armDir === 1 ? -4 : 0} y="-4" width="4" height="22" fill="#23252B" stroke="#0E0F12" strokeWidth="0.9" />
    {/* Swinging lantern housing */}
    <g transform={`translate(${20 * armDir}, 0) rotate(${swayDeg.toFixed(2)})`}>
      <line x1="0" y1="0" x2="0" y2="9" stroke="#222328" strokeWidth="1.5" />
      <defs>
        <radialGradient id={`${idPrefix}-l-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF5CC" stopOpacity="0.92" />
          <stop offset="45%" stopColor="#F5A63E" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#D96B1B" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="0" cy="19" r={(26 * flicker).toFixed(1)} fill={`url(#${idPrefix}-l-glow)`} />
      {/* Cap hood */}
      <polygon points="-9,12 9,12 5,7 -5,7" fill="#1F2126" stroke="#0B0C0E" strokeWidth="1.0" />
      {/* Warm beveled glass pane cage */}
      <polygon points="-7,12 7,12 5.5,26 -5.5,26" fill="#FFE79E" stroke="#18191D" strokeWidth="1.2" opacity={(0.88 * flicker).toFixed(2)} />
      <ellipse cx="0" cy="19" rx="2.8" ry="4.5" fill="#FFFDF0" />
      <line x1="0" y1="12" x2="0" y2="26" stroke="#222328" strokeWidth="1.0" />
      {/* Bottom iron base tray */}
      <polygon points="-7,26 7,26 5,29.5 -5,29.5" fill="#1B1D21" stroke="#0A0B0D" strokeWidth="1.0" />
    </g>
  </g>
);

export const AlleyClotheslineProp: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  sag: number;
  swayPhase: number;
  tintSet?: readonly string[];
}> = ({
  x1,
  y1,
  x2,
  y2,
  sag,
  swayPhase,
  tintSet = ["#7D756C", "#5E4F46", "#8F8578", "#4D555E", "#9C8F7C"],
}) => {
  const cx = (x1 + x2) * 0.5;
  const cy = (y1 + y2) * 0.5 + sag;
  const ptAt = (t: number) => {
    const inv = 1 - t;
    return {
      x: inv * inv * x1 + 2 * inv * t * cx + t * t * x2,
      y: inv * inv * y1 + 2 * inv * t * cy + t * t * y2,
    };
  };
  return (
    <g>
      <path d={`M${x1},${y1} Q${cx},${cy} ${x2},${y2}`} fill="none" stroke="#231D18" strokeWidth="1.4" />
      {[0.16, 0.32, 0.49, 0.65, 0.81].map((t, i) => {
        const p = ptAt(t);
        const sway = Math.sin(swayPhase + i * 1.1) * 4.5;
        const fill = tintSet[i % tintSet.length];
        const kind = i % 4;
        return (
          <g key={i} transform={`translate(${p.x.toFixed(1)}, ${p.y.toFixed(1)}) rotate(${sway.toFixed(2)})`}>
            {kind === 0 && (
              /* Shirt with short sleeves & collar */
              <g>
                <path
                  d="M-7,1 L-15,6 L-12,13 L-7,10 L-8,26 Q0,28 8,26 L7,10 L12,13 L15,6 L7,1 Q0,4 -7,1 Z"
                  fill={fill}
                  stroke="#1A1614"
                  strokeWidth="0.95"
                />
                <path d="M-3,3 Q0,6 3,3" fill="none" stroke="#181311" strokeWidth="0.8" opacity="0.55" />
                <line x1="-3" y1="8" x2="-4" y2="23" stroke="#000000" strokeWidth="0.7" opacity="0.24" />
                <line x1="3" y1="9" x2="4" y2="22" stroke="#FFFFFF" strokeWidth="0.6" opacity="0.12" />
                <rect x="-7.2" y="-2.2" width="2.2" height="4.8" fill="#A0794B" stroke="#2B1D10" strokeWidth="0.45" />
                <rect x="5.0" y="-2.2" width="2.2" height="4.8" fill="#A0794B" stroke="#2B1D10" strokeWidth="0.45" />
              </g>
            )}
            {kind === 1 && (
              /* Work trousers / pants with split legs */
              <g>
                <path
                  d="M-8,1 L8,1 L9.5,29 L2.2,29 L0.6,12 L-0.6,12 L-2.2,29 L-9.5,29 Z"
                  fill={fill}
                  stroke="#1A1614"
                  strokeWidth="0.95"
                />
                <line x1="-8" y1="4.5" x2="8" y2="4.5" stroke="#141110" strokeWidth="0.75" opacity="0.5" />
                <line x1="-5" y1="8" x2="-6" y2="26" stroke="#000000" strokeWidth="0.65" opacity="0.22" />
                <rect x="-6.5" y="-2.2" width="2.2" height="4.8" fill="#A0794B" stroke="#2B1D10" strokeWidth="0.45" />
                <rect x="4.3" y="-2.2" width="2.2" height="4.8" fill="#A0794B" stroke="#2B1D10" strokeWidth="0.45" />
              </g>
            )}
            {kind === 2 && (
              /* Weathered Seam apron / long cloth sheet */
              <g>
                <path
                  d="M-9,1 L9,1 L11,24 Q4,26 0,24 Q-5,26 -10,23 Z"
                  fill={fill}
                  stroke="#1A1614"
                  strokeWidth="0.95"
                />
                <rect x="-4" y="11" width="8" height="6" rx="0.8" fill="#000000" opacity="0.16" />
                <line x1="-4" y1="4" x2="-5" y2="21" stroke="#000000" strokeWidth="0.65" opacity="0.2" />
                <rect x="-7.2" y="-2.2" width="2.2" height="4.8" fill="#A0794B" stroke="#2B1D10" strokeWidth="0.45" />
                <rect x="5.0" y="-2.2" width="2.2" height="4.8" fill="#A0794B" stroke="#2B1D10" strokeWidth="0.45" />
              </g>
            )}
            {kind === 3 && (
              /* Folded hand towel / patched rag */
              <g>
                <path
                  d="M-6.5,1 L6.5,1 Q8,10 6.8,19 Q0,21 -6.8,18.5 Q-8,10 -6.5,1 Z"
                  fill={fill}
                  stroke="#1A1614"
                  strokeWidth="0.95"
                />
                <line x1="-6.8" y1="14.5" x2="6.8" y2="14.5" stroke="#2E2620" strokeWidth="0.9" opacity="0.42" />
                <rect x="-1.2" y="-2.2" width="2.4" height="4.8" fill="#A0794B" stroke="#2B1D10" strokeWidth="0.45" />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

/**
 * Welded facial grimace overlay matching CharacterRig.tsx's exact head transform
 * (scale -> rotate(bodyTilt) -> scale(facing, 1) -> translate(0,-59) -> rotate(headTilt)).
 */
export const HaymitchGrimaceOverlay: React.FC<{
  scale: number;
  facing: 1 | -1;
  bodyTiltDeg: number;
  headTiltDeg: number;
  intensity: number;
}> = ({ scale, facing, bodyTiltDeg, headTiltDeg, intensity }) => {
  if (intensity < 0.08) return null;
  return (
    <g
      pointerEvents="none"
      opacity={Math.min(1, intensity).toFixed(2)}
      transform={`scale(${scale}) rotate(${(bodyTiltDeg * facing).toFixed(2)}) scale(${facing}, 1) translate(0, -59) rotate(${headTiltDeg.toFixed(2)})`}
    >
      {/* Scrunched nose-bridge disgust wrinkles */}
      <path d="M-4.5,-15.8 Q0,-18.0 4.5,-15.8" fill="none" stroke="#5A3326" strokeWidth="1.15" strokeLinecap="round" />
      <path d="M-2.8,-13.6 Q0,-15.0 2.8,-13.6" fill="none" stroke="#5A3326" strokeWidth="0.9" strokeLinecap="round" />
      {/* Slight greenish-pale disgust blush along nose bridge */}
      <ellipse cx="0" cy="-12.6" rx="4.0" ry="1.9" fill="#9BB07C" opacity="0.24" />
      {/* Crisp outer shiver arcs beside cheeks & jawline */}
      <path d="M-22,-19 Q-26,-13 -22,-7" fill="none" stroke="#F4EFE4" strokeWidth="1.3" strokeLinecap="round" opacity="0.68" />
      <path d="M-26,-17 Q-29,-12 -26,-8" fill="none" stroke="#F4EFE4" strokeWidth="0.95" strokeLinecap="round" opacity="0.45" />
      <path d="M22,-19 Q26,-13 22,-7" fill="none" stroke="#F4EFE4" strokeWidth="1.3" strokeLinecap="round" opacity="0.68" />
      <path d="M26,-17 Q29,-12 26,-8" fill="none" stroke="#F4EFE4" strokeWidth="0.95" strokeLinecap="round" opacity="0.45" />
    </g>
  );
};
