import React from "react";

/**
 * Reusable side-view 2.5D woodland tree with flared root trunk, shaded bark side plane,
 * branching lower boughs, and volumetric layered canopy tiers (lit top rim + deep underside).
 */
export const SideArenaTree25D: React.FC<{
  x: number;
  y: number;
  scale?: number;
  variant?: "oak" | "pine" | "deep";
  flip?: boolean;
}> = ({ x, y, scale = 1, variant = "oak", flip = false }) => {
  const sx = flip ? -scale : scale;
  const leafDark = variant === "deep" ? "#11331A" : variant === "pine" ? "#133B22" : "#1B4D24";
  const leafMid = variant === "deep" ? "#1E542B" : variant === "pine" ? "#206135" : "#2E7D34";
  const leafLit = variant === "deep" ? "#3A7D3D" : variant === "pine" ? "#3C8C48" : "#5CB347";
  const barkLit = variant === "deep" ? "#4B3524" : "#61442D";
  const barkSh = variant === "deep" ? "#2A1C12" : "#382518";

  if (variant === "pine") {
    return (
      <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${sx}, ${scale})`}>
        <ellipse cx="2" cy="4" rx="28" ry="6.5" fill="#0B1F11" opacity="0.46" />
        {/* Tapered bark trunk with shaded right cylinder face */}
        <path d="M-8,4 L-5,-118 L5,-118 L9,4 Z" fill={barkLit} stroke="#1B120C" strokeWidth="1.4" />
        <path d="M0,-118 L5,-118 L9,4 L0,4 Z" fill={barkSh} opacity="0.72" />
        {/* Layered conical 2.5D pine bough tiers */}
        {[
          { y: -32, w: 46, h: 46 },
          { y: -64, w: 38, h: 44 },
          { y: -96, w: 30, h: 42 },
          { y: -124, w: 20, h: 36 },
        ].map((t, i) => (
          <g key={i}>
            <polygon points={`0,${t.y - t.h} ${-t.w},${t.y} 0,${t.y + 8} ${t.w},${t.y}`} fill={leafDark} stroke="#0C2111" strokeWidth="1.2" />
            <polygon points={`0,${t.y - t.h} ${-t.w},${t.y} -2,${t.y + 6}`} fill={leafMid} />
            <polygon points={`0,${t.y - t.h} ${-t.w * 0.56},${t.y - 6} -2,${t.y - 2}`} fill={leafLit} opacity="0.82" />
          </g>
        ))}
      </g>
    );
  }

  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${sx}, ${scale})`}>
      {/* Grounded directional contact shadow */}
      <ellipse cx="6" cy="5" rx="44" ry="9" fill="#0A1E10" opacity="0.46" />
      {/* Gnarled flared trunk with left sunlit / right shadowed side faces */}
      <path d="M-20,6 Q-12,-4 -9,-22 L-7,-96 L-26,-116 L-18,-122 L-2,-104 L6,-126 L14,-122 L7,-96 L10,-22 Q14,-4 22,6 Z" fill={barkLit} stroke="#1B120C" strokeWidth="1.6" />
      <path d="M1,-102 L7,-96 L10,-22 Q14,-4 22,6 L2,6 L2,-22 Z" fill={barkSh} opacity="0.72" />
      {/* Root ridges */}
      <path d="M-12,3 Q-8,-12 -4,-20 M10,4 Q7,-10 4,-18" fill="none" stroke="#1E130B" strokeWidth="1.3" opacity="0.65" />
      {/* Volumetric 2.5D layered side-view canopy clouds */}
      <g>
        {/* Deep rear/underside foliage shadow tier */}
        <path d="M-56,-98 Q-68,-126 -38,-140 Q-26,-166 10,-158 Q48,-164 56,-132 Q74,-114 52,-94 Q16,-80 -22,-86 Q-46,-82 -56,-98 Z" fill={leafDark} stroke="#0C2212" strokeWidth="1.5" />
        {/* Mid emerald foliage mass */}
        <path d="M-48,-108 Q-58,-132 -32,-144 Q-16,-166 12,-158 Q40,-156 46,-132 Q58,-118 38,-102 Q8,-94 -22,-98 Z" fill={leafMid} />
        {/* Sunlit upper-left sculpted crown lobes */}
        <ellipse cx="-24" cy="-134" rx="22" ry="13" fill={leafLit} opacity="0.82" />
        <ellipse cx="4" cy="-148" rx="24" ry="12" fill={leafLit} opacity="0.88" />
        <ellipse cx="26" cy="-132" rx="16" ry="10" fill={leafLit} opacity="0.48" />
        {/* Subtle leaf cluster contour ticks */}
        <path d="M-36,-116 Q-24,-108 -14,-116 M4,-120 Q16,-112 28,-120" fill="none" stroke={leafDark} strokeWidth="1.4" opacity="0.55" />
      </g>
    </g>
  );
};

/**
 * Faceted 2.5D mossy river boulder with lit top plane, shaded vertical cliff face,
 * velvet hanging moss cap, wet base rim, and cast shadow.
 */
export const MossyBoulder25D: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
}> = ({ x, y, scale = 1, flip = false }) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${flip ? -scale : scale}, ${scale})`}>
    <ellipse cx="2" cy="10" rx="30" ry="7" fill="#0B1F16" opacity="0.5" />
    {/* Main angular rock hull */}
    <polygon points="-28,6 -22,-10 -4,-18 18,-13 28,2 16,11 -14,12" fill="#5E6A70" stroke="#1E2629" strokeWidth="1.6" />
    {/* Sunlit top bevel plane */}
    <polygon points="-22,-10 -4,-18 18,-13 10,-2 -14,0" fill="#8C9A9E" />
    {/* Deep shaded right/lower facet */}
    <polygon points="10,-2 18,-13 28,2 16,11 -2,11" fill="#3B454A" />
    {/* Front left wet shadow band */}
    <polygon points="-28,6 -22,-10 -14,0 -14,12" fill="#475359" />
    {/* Hanging lush green velvet moss cap */}
    <path d="M-18,-9 Q-4,-20 14,-12 Q10,-6 4,-8 Q-2,-4 -8,-7 Q-13,-3 -18,-9 Z" fill="#3A8C38" stroke="#183D19" strokeWidth="0.9" />
    <ellipse cx="-2" cy="-12" rx="7" ry="2.6" fill="#6BD158" opacity="0.7" />
  </g>
);

/**
 * Isometric 2.5D wooden supply crate with top lid, front slats, shaded side panel, and corner iron braces.
 */
export const SupplyCrate25D: React.FC<{
  x: number;
  y: number;
  scale?: number;
  accent?: string;
}> = ({ x, y, scale = 1, accent = "#8C6239" }) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`}>
    <ellipse cx="4" cy="14" rx="28" ry="5.5" fill="#0B1F11" opacity="0.48" />
    {/* Front lit face */}
    <polygon points="-22,-6 14,-6 14,14 -22,14" fill={accent} stroke="#26180B" strokeWidth="1.4" />
    {/* Shaded right 2.5D depth plane */}
    <polygon points="14,-6 26,-15 26,4 14,14" fill="#52371E" stroke="#26180B" strokeWidth="1.4" />
    {/* Bright top lid plane */}
    <polygon points="-22,-6 -10,-15 26,-15 14,-6" fill="#BA8B59" stroke="#26180B" strokeWidth="1.4" />
    {/* Wood plank slats & diagonal brace */}
    <line x1="-22" y1="1" x2="14" y2="1" stroke="#3D2815" strokeWidth="1.1" />
    <line x1="-22" y1="8" x2="14" y2="8" stroke="#3D2815" strokeWidth="1.1" />
    <line x1="-19" y1="-3" x2="11" y2="11" stroke="#4D331B" strokeWidth="2.2" opacity="0.7" />
    {/* Iron corner brackets */}
    <rect x="-22" y="-6" width="5" height="5" fill="#3B424D" />
    <rect x="9" y="-6" width="5" height="5" fill="#3B424D" />
    <rect x="-22" y="9" width="5" height="5" fill="#3B424D" />
    <rect x="9" y="9" width="5" height="5" fill="#3B424D" />
  </g>
);

/**
 * Lush feathered 2.5D woodland fern cluster with arched midrib stems & paired pinnae leaflets.
 */
export const WoodlandFernCluster25D: React.FC<{
  x: number;
  y: number;
  scale?: number;
  swayDeg?: number;
}> = ({ x, y, scale = 1, swayDeg = 0 }) => {
  const fronds = [
    { angle: -42, len: 52, color: "#1A4E24", hi: "#2F7D36" },
    { angle: -18, len: 66, color: "#22632C", hi: "#3C9640" },
    { angle: 16, len: 62, color: "#1F5C29", hi: "#388C3C" },
    { angle: 44, len: 48, color: "#174520", hi: "#2B7031" },
  ];
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale}) rotate(${swayDeg.toFixed(1)})`}>
      {fronds.map((fr, fi) => (
        <g key={fi} transform={`rotate(${fr.angle})`}>
          <path d={`M0,0 Q3,${-fr.len * 0.5} 0,${-fr.len}`} fill="none" stroke={fr.color} strokeWidth="2.4" strokeLinecap="round" />
          {[0.24, 0.42, 0.58, 0.74, 0.88].map((t, li) => {
            const ly = -fr.len * t;
            const lw = (1 - t * 0.55) * 16;
            return (
              <g key={li} transform={`translate(0, ${ly.toFixed(1)})`}>
                <path d={`M0,0 Q${(-lw * 0.6).toFixed(1)},-4 ${(-lw).toFixed(1)},-1 Q${(-lw * 0.5).toFixed(1)},4 0,1 Z`} fill={fr.hi} />
                <path d={`M0,0 Q${(lw * 0.6).toFixed(1)},-4 ${(lw).toFixed(1)},-1 Q${(lw * 0.5).toFixed(1)},4 0,1 Z`} fill={fr.color} />
              </g>
            );
          })}
        </g>
      ))}
    </g>
  );
};

/**
 * Distant misty woodland tree trunk columns + overarching upper foliage canopy for deep forest depth.
 */
export const FarForestCanopyWall25D: React.FC<{
  idPrefix: string;
  scrollX?: number;
  openingX?: number;
  showOpening?: boolean;
}> = ({ idPrefix, scrollX = 0, openingX = 56, showOpening = false }) => (
  <g>
    <defs>
      <linearGradient id={`${idPrefix}-ff-mist`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0C2616" />
        <stop offset="56%" stopColor="#1D4D2B" />
        <stop offset="86%" stopColor="#2F733D" stopOpacity="0.88" />
        <stop offset="100%" stopColor="#102C18" />
      </linearGradient>
    </defs>
    <rect x="-160" y="-40" width="1020" height="360" fill={`url(#${idPrefix}-ff-mist)`} />
    {showOpening && (
      <g opacity="0.58">
        <ellipse cx={openingX - scrollX * 0.2} cy="212" rx="92" ry="132" fill="#9BE874" />
        <ellipse cx={openingX - scrollX * 0.2} cy="218" rx="54" ry="86" fill="#E8FFD1" opacity="0.7" />
      </g>
    )}
    {/* Far hazy vertical tree trunks for cinematic parallax */}
    <g transform={`translate(${(-scrollX * 0.24).toFixed(1)}, 0)`} opacity="0.52">
      {[20, 96, 178, 256, 338, 412, 496, 582, 660, 742, 826].map((tx, i) => {
        const w = 14 + (i % 3) * 8;
        return (
          <g key={i}>
            <rect x={tx} y="-10" width={w} height="318" fill={i % 2 === 0 ? "#12301C" : "#183D24"} />
            <rect x={tx} y="-10" width={w * 0.32} height="318" fill="#2A5E35" opacity="0.45" />
          </g>
        );
      })}
    </g>
    {/* Overhanging upper forest canopy arches framing the top of the shot */}
    <path d="M-160,-40 L860,-40 L860,64 Q740,104 620,66 Q490,112 360,72 Q220,108 90,62 Q-40,98 -160,58 Z" fill="#0B2414" opacity="0.88" />
    <path d="M-160,-40 L860,-40 L860,40 Q720,76 588,44 Q450,82 320,46 Q180,76 50,38 Q-70,68 -160,36 Z" fill="#174223" opacity="0.78" />
  </g>
);
