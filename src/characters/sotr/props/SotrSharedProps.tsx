import React from "react";

/**
 * Reusable, standalone 2.5D props, weapons, creatures, and NPCs for Shots 2 & 3.
 * Every exported component renders cleanly both inside live composite scenes
 * AND centered inside the individual Prop Library Preview Inspector.
 */

export const ArenaAxeProp: React.FC<{
  idPrefix: string;
  scale?: number;
  rotateDeg?: number;
  rimColor?: string;
}> = ({ idPrefix, scale = 1, rotateDeg = 0, rimColor = "#FFE89E" }) => (
  <g transform={`rotate(${rotateDeg}) scale(${scale})`}>
    <defs>
      <linearGradient id={`${idPrefix}-axe-blade`} x1="1" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFF6D6" />
        <stop offset="30%" stopColor="#D3E2F2" />
        <stop offset="72%" stopColor="#6B7E96" />
        <stop offset="100%" stopColor="#263140" />
      </linearGradient>
    </defs>
    {/* Notched hickory shaft */}
    <rect x="-3.2" y="-44" width="6.4" height="68" rx="2" fill="#6E4427" stroke="#1F1108" strokeWidth="1.2" />
    <line x1="-1.2" y1="-40" x2="-1.2" y2="18" stroke="#9C6942" strokeWidth="1.1" opacity="0.55" />
    {/* Dark leather grip tape */}
    <path d="M-3.5,2 L3.5,5 M-3.5,8 L3.5,11 M-3.5,14 L3.5,17 M-3.5,20 L3.5,22" stroke="#1C1614" strokeWidth="1.9" />
    {/* Brass socket collar */}
    <rect x="-4.5" y="-33" width="9" height="5.5" rx="1.2" fill="#D9A844" stroke="#4A3210" strokeWidth="0.9" />
    {/* Forged double-bevel steel head */}
    <path
      d="M-3.5,-42 L-16,-45 L-15,-28 L-3.5,-30 L11,-24 C22,-29 24,-48 13,-54 L-3.5,-42 Z"
      fill={`url(#${idPrefix}-axe-blade)`}
      stroke="#141C27"
      strokeWidth="1.4"
    />
    {/* Chamfered rear hammer poll */}
    <line x1="-12" y1="-41" x2="-11" y2="-31" stroke="#B6C6D8" strokeWidth="1.2" opacity="0.65" />
    {/* Gleaming sharpened crescent edge */}
    <path
      d="M12.5,-52 C21,-46 20,-31 11,-26"
      fill="none"
      stroke={rimColor}
      strokeWidth="2.8"
      strokeLinecap="round"
    />
  </g>
);

export const SunflowerBombProp: React.FC<{
  idPrefix: string;
  fuseBurn?: number;
  sparkBurst?: number;
  scale?: number;
}> = ({ idPrefix, fuseBurn = 0.35, sparkBurst = 0.8, scale = 1 }) => {
  const petalAngles = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
  const sparkX = 48 - fuseBurn * 22;
  const sparkY = -8 + Math.sin(fuseBurn * 4.5) * 8;
  return (
    <g transform={`scale(${scale})`}>
      <defs>
        <radialGradient id={`${idPrefix}-bomb-core`} cx="45%" cy="40%" r="58%">
          <stop offset="0%" stopColor="#4F3C2B" />
          <stop offset="55%" stopColor="#2A2018" />
          <stop offset="100%" stopColor="#120E0B" />
        </radialGradient>
        <linearGradient id={`${idPrefix}-petal-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE15C" />
          <stop offset="65%" stopColor="#E69E1F" />
          <stop offset="100%" stopColor="#8C520C" />
        </linearGradient>
      </defs>
      {/* Heavy metallic stem plate & braided soil collar */}
      <ellipse cx="0" cy="24" rx="34" ry="8" fill="#0B0F10" opacity="0.58" />
      <rect x="-8" y="8" width="16" height="20" rx="3" fill="#3B4752" stroke="#11161C" strokeWidth="1.2" />
      {/* Layered disguised sunflower petals */}
      <g>
        {petalAngles.map((ang, i) => (
          <path
            key={ang}
            d={i % 2 === 0 ? "M0,-12 C6,-22 5,-38 0,-42 C-5,-38 -6,-22 0,-12 Z" : "M0,-11 C5,-20 4,-33 0,-36 C-4,-33 -5,-20 0,-11 Z"}
            fill={`url(#${idPrefix}-petal-gold)`}
            stroke="#5E3608"
            strokeWidth="0.9"
            transform={`rotate(${ang})`}
          />
        ))}
      </g>
      {/* Obsidian explosive core with riveted brass ring & seed grid */}
      <circle cx="0" cy="0" r="19" fill={`url(#${idPrefix}-bomb-core)`} stroke="#C9922E" strokeWidth="2.2" />
      <circle cx="0" cy="0" r="14" fill="none" stroke="#594330" strokeWidth="0.9" strokeDasharray="3 2.5" />
      {[-6, 0, 6].map((gx) =>
        [-6, 0, 6].map((gy) => (
          <circle key={`${gx}-${gy}`} cx={gx} cy={gy} r="1.4" fill="#A67E4A" opacity="0.6" />
        ))
      )}
      {/* Armed blinking amber LED core pin */}
      <circle cx="0" cy="0" r="3.8" fill="#1C1210" stroke="#A67A3A" strokeWidth="0.9" />
      <circle cx="0" cy="0" r="2.2" fill={sparkBurst > 0.5 ? "#FF4E2A" : "#D98026"} />
      {/* Coiled copper fuse line shooting rightward */}
      <path
        d="M16,6 C26,10 30,-2 38,-6 C46,-10 56,-6 66,-14"
        fill="none"
        stroke="#C9733C"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M16,6 C26,10 30,-2 38,-6 C46,-10 56,-6 66,-14"
        fill="none"
        stroke="#FFC68A"
        strokeWidth="1.2"
        strokeDasharray="4 4"
      />
      {/* Active sizzling spark flare on fuse */}
      {sparkBurst > 0.15 && (
        <g transform={`translate(${sparkX.toFixed(1)}, ${sparkY.toFixed(1)})`}>
          <circle r={5 + sparkBurst * 6} fill="#FF922B" opacity="0.45" />
          <circle r={2.8 + sparkBurst * 2.5} fill="#FFF7C2" />
        </g>
      )}
    </g>
  );
};

export const BrassFlintStrikerProp: React.FC<{
  idPrefix: string;
  tapOffset?: number;
  scale?: number;
  rotateDeg?: number;
}> = ({ idPrefix, tapOffset = 0, scale = 1, rotateDeg = 0 }) => (
  <g transform={`rotate(${rotateDeg}) scale(${scale})`}>
    <defs>
      <linearGradient id={`${idPrefix}-brass`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFE599" />
        <stop offset="42%" stopColor="#C99438" />
        <stop offset="100%" stopColor="#5C3D12" />
      </linearGradient>
    </defs>
    {/* Contact shadow */}
    <ellipse cx="0" cy="14" rx="22" ry="5.5" fill="#090706" opacity="0.48" />
    {/* Weathered flint stone base */}
    <path
      d="M-20,6 L-12,-5 L8,-7 L19,2 L16,12 L-14,13 Z"
      fill="#383B40"
      stroke="#111317"
      strokeWidth="1.3"
    />
    <path d="M-11,-3 L7,-5 L14,2 L-11,4 Z" fill="#5D646E" opacity="0.65" />
    {/* Forged brass District 12 curved striker loop */}
    <g transform={`translate(0, ${tapOffset})`}>
      <path
        d="M-14,-2 C-18,-18 14,-18 14,-4 C14,2 8,3 4,1 L-8,2 C-12,3 -14,1 -14,-2 Z"
        fill="none"
        stroke={`url(#${idPrefix}-brass)`}
        strokeWidth="5.2"
        strokeLinecap="round"
      />
      <path
        d="M-10,-8 C-4,-15 8,-14 11,-5"
        fill="none"
        stroke="#FFF4C8"
        strokeWidth="1.2"
        opacity="0.78"
      />
      {/* Knurled strike rivet notch */}
      <circle cx="0" cy="-12" r="2.2" fill="#472E0C" stroke="#FFE28C" strokeWidth="0.7" />
    </g>
  </g>
);

export const GoldenSquirrelMutt: React.FC<{
  idPrefix: string;
  scale?: number;
  flipX?: boolean;
  pose?: "dive" | "pounce" | "snarl";
  tick?: number;
}> = ({ idPrefix, scale = 1, flipX = false, pose = "dive", tick = 0 }) => {
  const tailWave = Math.sin(tick * 1.15) * 6;
  const jawOpen = pose === "snarl" || tick % 2 === 0 ? 1 : 0.45;
  return (
    <g transform={`scale(${flipX ? -scale : scale}, ${scale})`}>
      <defs>
        <linearGradient id={`${idPrefix}-sq-fur`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE47D" />
          <stop offset="46%" stopColor="#D69020" />
          <stop offset="100%" stopColor="#693909" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-sq-tail`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#7D420B" />
          <stop offset="45%" stopColor="#E6A127" />
          <stop offset="100%" stopColor="#FFF0A8" />
        </linearGradient>
      </defs>
      {/* Layered bushy flame-curved golden predator tail */}
      <path
        d={`M-14,3 C-28,2 -46,-10 -48,${-26 + tailWave * 0.5} C-50,${-40 + tailWave} -36,${-48 + tailWave} -26,${-40 + tailWave * 0.7} L-24,${-46 + tailWave} C-14,${-42 + tailWave * 0.6} -12,${-28 + tailWave * 0.4} -19,${-18 + tailWave * 0.2} C-14,-10 -12,-2 -6,2 Z`}
        fill={`url(#${idPrefix}-sq-tail)`}
        stroke="#361D05"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d={`M-38,${-30 + tailWave * 0.7} C-32,-20 -24,-10 -15,-2 M-30,${-37 + tailWave * 0.7} C-24,-26 -20,-16 -14,-6`}
        fill="none"
        stroke="#FFF5C2"
        strokeWidth="1.35"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Muscular rear haunch & extended clawed foot */}
      <path
        d="M-16,4 C-22,12 -20,20 -12,20 C-6,20 -4,14 -8,8 Z"
        fill="#A36112"
        stroke="#361D05"
        strokeWidth="1.2"
      />
      <path
        d="M-16,16 L-28,22 L-32,20"
        fill="none"
        stroke="#7D460C"
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M-31,20 L-37,22 M-31,20 L-36,16 M-31,20 L-34,25" stroke="#FFF4DC" strokeWidth="1.4" strokeLinecap="round" />
      {/* Sinuous arched predator torso with spine tufts */}
      <path
        d={
          pose === "pounce"
            ? "M-18,6 C-12,-10 10,-15 22,-5 C26,4 16,16 -4,14 C-12,14 -16,11 -18,6 Z"
            : "M-17,5 C-10,-12 12,-16 23,-3 C21,9 6,16 -10,12 C-15,10 -18,8 -17,5 Z"
        }
        fill={`url(#${idPrefix}-sq-fur)`}
        stroke="#361D05"
        strokeWidth="1.35"
      />
      {/* Bristled dark-amber dorsal mane tufts */}
      <path
        d="M-12,-4 L-8,-10 L-4,-7 L2,-13 L6,-9 L12,-13 L14,-7"
        fill="none"
        stroke="#7A410B"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Cream underbelly stripe */}
      <path d="M-10,10 Q4,15 16,6" fill="none" stroke="#FFEBB0" strokeWidth="3.2" strokeLinecap="round" opacity="0.65" />
      {/* Far foreleg */}
      <path d="M12,6 L24,18" stroke="#8C5010" strokeWidth="4.6" strokeLinecap="round" />
      <path d="M24,18 L29,21 M24,18 L27,23" stroke="#EDE0C8" strokeWidth="1.2" strokeLinecap="round" />
      {/* Near lunging clawed foreleg */}
      <path d="M15,2 L29,11" stroke="#C7821C" strokeWidth="5.4" strokeLinecap="round" />
      <path d="M29,11 L36,9 M29,11 L36,14 M29,11 L33,18" stroke="#FFF8E8" strokeWidth="1.5" strokeLinecap="round" />
      {/* Pointed tufted ears & sculpted fierce snout */}
      <g transform="translate(22, -6)">
        <polygon points="-8,-6 -13,-22 -1,-12" fill="#C9831B" stroke="#361D05" strokeWidth="1.1" />
        <polygon points="0,-8 -1,-21 6,-11" fill="#F0B542" stroke="#361D05" strokeWidth="1" />
        <path
          d="M-9,-3 C-9,-10 1,-13 10,-9 L18,-3 C20,1 18,6 11,6 C2,9 -9,5 -9,-3 Z"
          fill={`url(#${idPrefix}-sq-fur)`}
          stroke="#361D05"
          strokeWidth="1.3"
        />
        {/* Menacing open snout with razor fangs */}
        <path
          d={`M10,-1 L19,${-2 - jawOpen * 0.8} L16,${3 + jawOpen * 3.2} L9,4 Z`}
          fill="#260E0A"
          stroke="#1A0906"
          strokeWidth="0.9"
        />
        <polygon points="12.5,-0.5 14.5,2.6 16.5,-0.5" fill="#FFFDF5" />
        <polygon points="13.5,4.2 15.2,1.6 16.8,4.2" fill="#FFFDF5" />
        <circle cx="19" cy="-2.5" r="1.7" fill="#1C100C" />
        {/* Glowing amber mutant eye */}
        <ellipse cx="6" cy="-5" rx="3.5" ry="2.2" fill="#1A0D04" />
        <circle cx="6.7" cy="-5" r="1.7" fill="#FFCE38" />
        <circle cx="7.1" cy="-5.3" r="0.7" fill="#FFFFFF" />
        <path d="M1,-8.5 L10,-6.5" stroke="#361D05" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    </g>
  );
};

export const SilkaSilhouetteNpc: React.FC<{
  scale?: number;
  recoiling?: boolean;
}> = ({ scale = 1, recoiling = false }) => (
  <g transform={`scale(${scale}) rotate(${recoiling ? -9 : 0})`}>
    {/* Flowing District 1 Career braided ponytail & hair crest */}
    <path
      d="M-3,-66 C-15,-64 -26,-56 -34,-46 C-28,-40 -22,-42 -16,-48 C-11,-54 -6,-56 -2,-58 Z"
      fill="#0E1624"
    />
    <path d="M-28,-47 C-32,-42 -35,-36 -38,-32" stroke="#162336" strokeWidth="3.2" strokeLinecap="round" />
    {/* Athletic lunging legs with tapered calves & combat boots */}
    <path d="M-7,-24 L-15,-12 L-22,0 L-13,2 L-7,-10 L0,-22 Z" fill="#0F1826" />
    <path d="M3,-24 L11,-12 L19,0 L26,0 L16,-14 L9,-24 Z" fill="#162235" />
    {/* Armored District 1 Career jacket torso, flared hem & waist belt */}
    <path
      d="M-12,-48 C-14,-44 -12,-34 -10,-26 L-13,-18 L12,-18 L9,-26 C11,-34 13,-44 10,-48 Z"
      fill="#152134"
      stroke="#58BEED"
      strokeWidth="0.95"
    />
    <line x1="-10" y1="-27" x2="10" y2="-27" stroke="#6BD4FF" strokeWidth="1.2" opacity="0.55" />
    {/* High upturned collar */}
    <polygon points="-7,-50 0,-46 7,-50 6,-44 -6,-44" fill="#1A2940" />
    {/* Sculpted tapered arms (bent elbow + braced follow-through) */}
    <path
      d={recoiling ? "M9,-45 L20,-50 L28,-58" : "M9,-45 L22,-40 L34,-43"}
      fill="none"
      stroke="#172438"
      strokeWidth="5.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M-10,-45 L-22,-36 L-28,-26"
      fill="none"
      stroke="#0F1826"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Profile head with chin, brow & electric cyan forcefield rim */}
    <path
      d="M0,-67 C6,-67 9,-62 9,-57 C9,-52 6,-49 1,-49 C-5,-49 -9,-53 -9,-58 C-9,-64 -5,-67 0,-67 Z"
      fill="#131E30"
    />
    <path d="M5,-65 C10,-61 10,-54 5,-50" fill="none" stroke="#8CEBFF" strokeWidth="1.8" strokeLinecap="round" />
  </g>
);

export const ChippedGlassProp: React.FC<{
  idPrefix: string;
  fillLevel?: number;
  scale?: number;
}> = ({ idPrefix, fillLevel = 0.56, scale = 1 }) => {
  const liquidH = 4 + Math.max(0.08, Math.min(0.9, fillLevel)) * 28;
  const liquidY = 18 - liquidH;
  return (
    <g transform={`scale(${scale})`}>
      <defs>
        <linearGradient id={`${idPrefix}-glass-body`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#DCEEF7" stopOpacity="0.42" />
          <stop offset="28%" stopColor="#A0C4D8" stopOpacity="0.14" />
          <stop offset="76%" stopColor="#FFE1A6" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#FFF0C8" stopOpacity="0.54" />
        </linearGradient>
      </defs>
      {/* Cork coaster underneath */}
      <ellipse cx="0" cy="24" rx="22" ry="5.5" fill="#0B0908" opacity="0.55" />
      <ellipse cx="0" cy="22" rx="19" ry="4.5" fill="#7D5434" stroke="#362212" strokeWidth="1" />
      {/* Thick heavy tumbler glass base */}
      <path d="M-13,-16 L-11,18 C-11,22 11,22 11,18 L13,-16 Z" fill={`url(#${idPrefix}-glass-body)`} stroke="#C8DCE8" strokeWidth="1.1" opacity="0.92" />
      {/* Clear white liquor meniscus inside */}
      <path
        d={`M-11.2,${liquidY.toFixed(1)} L-10.6,17 C-10.6,20.5 10.6,20.5 10.6,17 L11.2,${liquidY.toFixed(1)} Z`}
        fill="#E6F5FF"
        opacity="0.46"
      />
      <ellipse cx="0" cy={liquidY.toFixed(1)} rx="11.2" ry="2.6" fill="#FFFFFF" opacity="0.62" />
      {/* Notched chipped glass rim */}
      <path d="M-13,-16 Q0,-12 7,-15.5 L9.2,-12.6 L11.4,-16 Q12.6,-16.2 13,-16" fill="none" stroke="#E8F6FF" strokeWidth="1.4" />
      {/* Warm specular window + lamp edge glints */}
      <line x1="-9.5" y1="-11" x2="-8.2" y2="14" stroke="#A6D9F5" strokeWidth="1.8" opacity="0.62" strokeLinecap="round" />
      <line x1="8.8" y1="-9" x2="7.6" y2="13" stroke="#FFD68A" strokeWidth="1.4" opacity="0.72" strokeLinecap="round" />
    </g>
  );
};

export const LiquorBottleProp: React.FC<{
  idPrefix: string;
  tint?: "clear" | "green" | "amber";
  scale?: number;
  rotateDeg?: number;
  labelText?: string;
  showCork?: boolean;
}> = ({ idPrefix, tint = "clear", scale = 1, rotateDeg = 0, labelText = "12", showCork = true }) => {
  const colors =
    tint === "green"
      ? ["#2E5942", "#1B3B2B", "#6BA37C"]
      : tint === "amber"
        ? ["#75461E", "#42240E", "#C98544"]
        : ["#9CB8C9", "#546D7D", "#E3F2FA"];
  return (
    <g transform={`rotate(${rotateDeg}) scale(${scale})`}>
      <defs>
        <linearGradient id={`${idPrefix}-btl-${tint}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={colors[2]} stopOpacity="0.68" />
          <stop offset="35%" stopColor={colors[0]} stopOpacity="0.82" />
          <stop offset="100%" stopColor={colors[1]} stopOpacity="0.92" />
        </linearGradient>
      </defs>
      {/* Bottle body */}
      <path
        d="M-12,30 L-12,-4 C-12,-14 -6,-18 -4.5,-24 L-4.5,-42 L4.5,-42 L4.5,-24 C6,-18 12,-14 12,-4 L12,30 C12,34 -12,34 -12,30 Z"
        fill={`url(#${idPrefix}-btl-${tint})`}
        stroke="#0F141A"
        strokeWidth="1.3"
      />
      {/* Rim collar & optional cork stopper */}
      <rect x="-5.5" y="-44" width="11" height="4" rx="1.2" fill={colors[2]} stroke="#121820" strokeWidth="0.9" />
      {showCork && (
        <rect x="-3.8" y="-49" width="7.6" height="6" rx="1" fill="#8C6239" stroke="#3B2412" strokeWidth="0.8" />
      )}
      {/* Torn yellowed paper label */}
      <rect x="-10" y="0" width="20" height="15" rx="0.8" fill="#E3D2AE" stroke="#59472C" strokeWidth="0.8" opacity="0.88" />
      <text x="0" y="10.5" textAnchor="middle" fill="#3D2B1A" fontSize="8" fontWeight="700" fontFamily="serif">
        {labelText}
      </text>
      {/* Glass sheen */}
      <line x1="-8" y1="-4" x2="-8" y2="26" stroke="#FFFFFF" strokeWidth="1.8" opacity="0.48" strokeLinecap="round" />
    </g>
  );
};

export const BrassOilLampProp: React.FC<{
  idPrefix: string;
  flicker?: number;
  scale?: number;
}> = ({ idPrefix, flicker = 1, scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <defs>
      <linearGradient id={`${idPrefix}-lamp-brass`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#6E4A18" />
        <stop offset="45%" stopColor="#F2BE5A" />
        <stop offset="100%" stopColor="#5C3B10" />
      </linearGradient>
    </defs>
    <ellipse cx="0" cy="24" rx="22" ry="5.5" fill="#090705" opacity="0.58" />
    {/* Brass base reservoir */}
    <path d="M-16,22 C-20,12 -18,4 0,4 C18,4 20,12 16,22 Z" fill={`url(#${idPrefix}-lamp-brass)`} stroke="#2B1A08" strokeWidth="1.2" />
    {/* Burner collar & adjustment wheel */}
    <rect x="-9" y="-2" width="18" height="7" rx="1.5" fill="#B5842A" stroke="#2B1A08" strokeWidth="1" />
    <line x1="9" y1="1.5" x2="16" y2="1.5" stroke="#E0B04C" strokeWidth="1.6" />
    <circle cx="17" cy="1.5" r="2.2" fill="#F5CB6C" stroke="#3D260A" strokeWidth="0.7" />
    {/* Glass chimney */}
    <path
      d="M-8,-2 C-15,-14 -14,-28 -7,-44 L7,-44 C14,-28 15,-14 8,-2 Z"
      fill="#FFF2C2"
      fillOpacity="0.16"
      stroke="#E6D5AA"
      strokeWidth="1.1"
    />
    {/* Warm glowing flame */}
    <ellipse cx="0" cy="-16" rx={5.2 * flicker} ry={10.5 * flicker} fill="#FF922E" opacity="0.78" />
    <ellipse cx="0" cy="-14" rx={2.8 * flicker} ry={6.5 * flicker} fill="#FFF6C4" />
    {/* Specular glass curve */}
    <path d="M-9,-12 C-11,-22 -8,-32 -5,-40" fill="none" stroke="#FFFFFF" strokeWidth="1.3" opacity="0.45" strokeLinecap="round" />
  </g>
);
