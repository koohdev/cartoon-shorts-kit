import React from "react";

/**
 * Reusable standalone true 2.5D District 12 hillside clapboard house matching
 * Shot 11 SeamHouse25D & docs/ENV_25D_ROOM_AND_EXTERIOR_SPEC.md:
 *   - Lit front clapboard wall with horizontal siding seams & cream corner trims
 *   - Shaded receding 2.5D side return wall (~25% darker) with angled siding seams
 *   - Overhanging pitched shingle/corrugated gable roof (front + shaded side plane)
 *   - 3D brick chimney with shaded side return, cap, and soft fading hearth smoke
 *   - Recessed shuttered paned windows, front door, and porch awning post
 */
export const MeadowHillHouse25D: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  smokePhase?: number;
  wallLit?: string;
  wallSide?: string;
  roofFront?: string;
  roofSide?: string;
}> = ({
  x,
  y,
  scale = 1,
  flip = false,
  smokePhase = 0,
  wallLit = "#9E7E5C",
  wallSide = "#634B36",
  roofFront = "#5E4332",
  roofSide = "#3B281E",
}) => (
  <g transform={`translate(${x}, ${y}) scale(${flip ? -scale : scale}, ${scale})`}>
    {/* Soft grounded shadow cast onto meadow hill slope */}
    <polygon points="-6,44 68,44 76,36 52,32 -2,36" fill="#2A401B" opacity="0.34" />

    {/* Soft multi-puff fading morning hearth smoke */}
    <g opacity="0.52">
      {[0, 1, 2, 3].map((i) => {
        const p = (smokePhase + i * 0.25) % 1;
        return (
          <ellipse
            key={i}
            cx={(42 + p * 30 + Math.sin(p * 6 + i) * 3.5).toFixed(1)}
            cy={(-14 - p * 26).toFixed(1)}
            rx={(4.5 + p * 8.5).toFixed(1)}
            ry={(2.6 + p * 4.2).toFixed(1)}
            fill="#FFF7E4"
            opacity={((1 - p) * 0.45).toFixed(2)}
          />
        );
      })}
    </g>

    {/* 2.5D Brick Chimney (front + shaded side return + beveled cap) */}
    <rect x="36" y="-12" width="9" height="22" fill="#824938" stroke="#361C14" strokeWidth="0.9" />
    <polygon points="45,-12 51,-15 51,6 45,10" fill="#522B20" stroke="#361C14" strokeWidth="0.8" />
    <polygon points="34.5,-12 46,-12 52,-15.5 40.5,-15.5" fill="#9E5E48" stroke="#361C14" strokeWidth="0.8" />

    {/* Receding shaded 2.5D side wall */}
    <polygon
      points="48,14 66,7 66,37 48,44"
      fill={wallSide}
      stroke="#2E2016"
      strokeWidth="1"
    />
    {[0, 1, 2, 3, 4].map((i) => (
      <line
        key={`sw-${i}`}
        x1="48"
        y1={19 + i * 5}
        x2="66"
        y2={12 + i * 5}
        stroke="#362418"
        strokeWidth="0.6"
        opacity="0.55"
      />
    ))}
    {/* Side perspective window with tiny teal shutter */}
    <polygon points="53,22 61,19 61,29 53,32" fill="#E8BA6B" opacity="0.72" stroke="#2B1D14" strokeWidth="0.8" />
    <line x1="57" y1="20.5" x2="57" y2="30.5" stroke="#362418" strokeWidth="0.8" />

    {/* Front weathered clapboard wall */}
    <rect x="0" y="14" width="48" height="30" fill={wallLit} stroke="#362418" strokeWidth="1.05" />
    {[0, 1, 2, 3, 4].map((i) => (
      <line
        key={`fw-${i}`}
        x1="0"
        y1={19 + i * 5}
        x2="48"
        y2={19 + i * 5}
        stroke="#4F3826"
        strokeWidth="0.6"
        opacity="0.48"
      />
    ))}
    {/* Cream wooden corner trim boards */}
    <rect x="0" y="14" width="2.8" height="30" fill="#E3D7BD" opacity="0.72" />
    <rect x="45.2" y="14" width="2.8" height="30" fill="#C9BCA0" opacity="0.65" />

    {/* Overhanging pitched 2.5D gable roof (front fascia + receding shaded roof slope) */}
    <polygon
      points="24,-5 52,15 70,8 42,-10"
      fill={roofSide}
      stroke="#211610"
      strokeWidth="1"
      strokeLinejoin="round"
    />
    {[0.25, 0.5, 0.75].map((t) => {
      const rx = 24 + (52 - 24) * t;
      const ry = -5 + (15 - -5) * t;
      return (
        <line
          key={`rr-${t}`}
          x1={rx}
          y1={ry}
          x2={rx + 18}
          y2={ry - 6}
          stroke="#261A12"
          strokeWidth="0.75"
          opacity="0.6"
        />
      );
    })}
    <polygon points="-4,16 24,-5 52,16" fill={wallLit} stroke="#2E2016" strokeWidth="0.9" />
    <polygon
      points="-6,16 24,-7 54,16 50,18.5 24,-2 -2,18.5"
      fill={roofFront}
      stroke="#211610"
      strokeWidth="1.05"
      strokeLinejoin="round"
    />
    {/* Tiny lit attic round gable window */}
    <circle cx="24" cy="7" r="3.8" fill="#FFE69E" stroke="#4D3826" strokeWidth="1" />

    {/* Recessed shuttered front window catching morning sunlight */}
    <g transform="translate(8, 22)">
      <rect x="-3" y="0" width="2.8" height="11" fill="#2A7578" stroke="#183A3D" strokeWidth="0.5" />
      <rect x="11.2" y="0" width="2.8" height="11" fill="#2A7578" stroke="#183A3D" strokeWidth="0.5" />
      <rect x="0" y="0" width="11" height="11" fill="#F7CE7C" stroke="#362418" strokeWidth="0.8" />
      <line x1="5.5" y1="0" x2="5.5" y2="11" stroke="#3D2B1C" strokeWidth="0.7" />
      <line x1="0" y1="5.5" x2="11" y2="5.5" stroke="#3D2B1C" strokeWidth="0.7" />
      <rect x="-1.5" y="11" width="14" height="2" fill="#E3D7BD" stroke="#3D2B1C" strokeWidth="0.5" />
    </g>

    {/* Wooden front doorway + projecting 2.5D porch awning & support post */}
    <rect x="29" y="24" width="10" height="20" fill="#2B5E63" stroke="#1A2C2E" strokeWidth="0.8" />
    <circle cx="37" cy="35" r="0.9" fill="#F0C85A" />
    <polygon points="24,22 44,22 49,19 29,19" fill={roofFront} stroke="#211610" strokeWidth="0.8" />
    <line x1="42" y1="22" x2="42" y2="44" stroke="#E3D7BD" strokeWidth="1.4" />
    <rect x="26" y="42" width="19" height="3" fill="#6E5238" stroke="#2B1D14" strokeWidth="0.6" />
  </g>
);

/**
 * Reusable standalone 2.5D Gnarled Weeping Willow Tree with deeply furrowed curving trunk,
 * sculpted mossy roots gripping clover, scalloped multi-tone crown masses, and gracefully
 * swaying tapered cascading willow vines studded with sunlit teardrop leaves.
 */
export const GnarledWillowTreeProp: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  flipX?: boolean;
  swayPhase?: number;
  idPrefix: string;
}> = ({ x = 0, y = 0, scale = 1, flipX = false, swayPhase = 0, idPrefix }) => {
  const swayA = Math.sin(swayPhase) * 6;
  const swayB = Math.sin(swayPhase * 1.12 + 1.1) * 7.5;
  const swayC = Math.sin(swayPhase * 0.88 + 2.3) * 5;

  const vines = [
    { bx: -80, by: -44, len: 108, s: swayA, stem: "#3B6B24", leaf: "#569635", back: true },
    { bx: -66, by: -50, len: 128, s: swayB, stem: "#356322", leaf: "#66AD3D", back: false },
    { bx: -52, by: -46, len: 112, s: swayC, stem: "#3F7328", leaf: "#7BC248", back: false },
    { bx: -38, by: -54, len: 94, s: swayA * 0.85, stem: "#2E591E", leaf: "#4D8C30", back: true },
    { bx: -24, by: -48, len: 106, s: swayB * 0.78, stem: "#3B6B24", leaf: "#70B542", back: false },
    { bx: -8, by: -52, len: 88, s: swayC * 0.7, stem: "#2E591E", leaf: "#5DA138", back: true },
    { bx: 12, by: -50, len: 96, s: swayC * 0.8, stem: "#3F7328", leaf: "#7AC248", back: true },
    { bx: 28, by: -54, len: 118, s: swayB * 0.9, stem: "#437829", leaf: "#88CC4F", back: false },
    { bx: 44, by: -50, len: 136, s: swayA, stem: "#3E7027", leaf: "#78BF44", back: false },
    { bx: 60, by: -48, len: 126, s: swayB * 0.95, stem: "#4B822D", leaf: "#9CE05A", back: false },
    { bx: 74, by: -44, len: 110, s: swayC, stem: "#4D872F", leaf: "#A9E667", back: false },
    { bx: 86, by: -40, len: 90, s: swayA * 0.82, stem: "#3F7328", leaf: "#8FD152", back: true },
  ];

  const renderVine = (v: (typeof vines)[number], idx: number, isBack: boolean) => {
    const cx1 = v.bx + v.s * 0.25;
    const cy1 = v.by + v.len * 0.36;
    const cx2 = v.bx + v.s * 0.72;
    const cy2 = v.by + v.len * 0.72;
    const ex = v.bx + v.s;
    const ey = v.by + v.len;
    const leafCount = Math.floor(v.len / 14);
    const fill = isBack ? "#2B5920" : v.leaf;

    return (
      <g key={`${isBack ? "bk" : "fr"}-${idx}`} opacity={isBack ? 0.56 : 0.94}>
        <path
          d={`M${v.bx},${v.by} C${cx1.toFixed(1)},${cy1.toFixed(1)} ${cx2.toFixed(1)},${cy2.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`}
          fill="none"
          stroke={isBack ? "#23491A" : v.stem}
          strokeWidth={isBack ? 1.5 : 1.7}
          strokeLinecap="round"
        />
        {Array.from({ length: leafCount }).map((_, li) => {
          const t = (li + 0.5) / leafCount;
          const mt = 1 - t;
          const px = mt * mt * mt * v.bx + 3 * mt * mt * t * cx1 + 3 * mt * t * t * cx2 + t * t * t * ex;
          const py = mt * mt * mt * v.by + 3 * mt * mt * t * cy1 + 3 * mt * t * t * cy2 + t * t * t * ey;
          const side = (li + idx) % 2 === 0 ? -1 : 1;
          const size = (1 - t * 0.32) * (isBack ? 1.0 : 1.15);
          const lx = px + side * 4.2 * size;
          const ly = py + 7.2 * size;
          return (
            <path
              key={li}
              d={`M${px.toFixed(1)},${py.toFixed(1)} Q${(px + side * 6.5 * size).toFixed(1)},${(py + 2.8 * size).toFixed(1)} ${lx.toFixed(1)},${ly.toFixed(1)} Q${(px + side * 1.4 * size).toFixed(1)},${(py + 5.6 * size).toFixed(1)} ${px.toFixed(1)},${py.toFixed(1)} Z`}
              fill={fill}
              stroke={isBack ? "none" : "#284F1C"}
              strokeWidth="0.35"
            />
          );
        })}
        {/* Soft sunlit edge droplet highlight on near sunlit vines */}
        {!isBack && idx >= 6 && (
          <path
            d={`M${(v.bx + 1.2).toFixed(1)},${v.by} C${(cx1 + 1.5).toFixed(1)},${cy1.toFixed(1)} ${(cx2 + 1).toFixed(1)},${cy2.toFixed(1)} ${ex.toFixed(1)},${(ey - 6).toFixed(1)}`}
            fill="none"
            stroke="#E2F59A"
            strokeWidth="0.85"
            strokeLinecap="round"
            opacity="0.58"
          />
        )}
      </g>
    );
  };

  return (
    <g transform={`translate(${x}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`}>
      <defs>
        <linearGradient id={`${idPrefix}-bark`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#35261B" />
          <stop offset="48%" stopColor="#5C4430" />
          <stop offset="86%" stopColor="#7E5D3F" />
          <stop offset="100%" stopColor="#A67E50" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-crown`} x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#8FD152" />
          <stop offset="52%" stopColor="#4F9132" />
          <stop offset="100%" stopColor="#285920" />
        </linearGradient>
      </defs>

      {/* Soft dappled canopy ground shadow across clover */}
      <ellipse cx="4" cy="107" rx="88" ry="15" fill="#1E3814" opacity="0.38" />

      {/* Back weeping willow veil behind gnarled trunk */}
      {vines.filter((v) => v.back).map((v, i) => renderVine(v, i, true))}

      {/* Knotted 2.5D splayed willow roots gripping mossy clover bank */}
      <path
        d="M-66,109 C-48,96 -31,84 -18,74 L-10,86 C-24,99 -42,109 -66,109 Z"
        fill="#473324"
        stroke="#21160E"
        strokeWidth="1.2"
      />
      <path
        d="M68,111 C49,96 32,83 18,73 L11,88 C27,99 44,111 68,111 Z"
        fill="#6D4E35"
        stroke="#21160E"
        strokeWidth="1.2"
      />
      <path
        d="M-18,113 C-10,101 -2,91 5,83 L12,92 C5,103 -4,111 -18,113 Z"
        fill="#59402B"
        stroke="#21160E"
        strokeWidth="1.1"
      />

      {/* Gnarled furrowed 2.5D trunk twisting up into major forked boughs */}
      <path
        d="M-24,104 C-20,76 -14,44 -12,12 C-22,-14 -46,-32 -68,-44 C-48,-46 -26,-32 -11,-14 C-5,-34 -1,-52 6,-62 C10,-46 11,-28 15,-14 C32,-34 54,-46 76,-50 C54,-34 34,-18 20,8 C18,42 24,74 32,106 Z"
        fill={`url(#${idPrefix}-bark)`}
        stroke="#21160E"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      {/* Bark furrows, knot eye, mossy base & warm golden sun rim edge */}
      <path
        d="M-8,96 C-10,62 -4,28 -3,-6 M6,98 C10,64 11,32 9,-12 M-14,48 Q-8,40 -10,28"
        fill="none"
        stroke="#24170F"
        strokeWidth="1.3"
        opacity="0.6"
      />
      <ellipse cx="2" cy="34" rx="4.2" ry="7.2" fill="#322318" stroke="#1E140D" strokeWidth="0.9" />
      <ellipse cx="2.5" cy="34" rx="1.8" ry="3.8" fill="#1C120B" />
      <path
        d="M17,98 C15,60 15,24 20,-8 C32,-24 50,-38 70,-46"
        fill="none"
        stroke="#D4AA6C"
        strokeWidth="1.5"
        opacity="0.62"
      />

      {/* Lush scalloped multi-tone painterly canopy crown */}
      <path
        d="M-86,-42 C-94,-58 -80,-76 -62,-76 C-56,-94 -34,-104 -14,-96 C0,-112 28,-112 42,-94 C62,-96 80,-82 78,-64 C96,-58 98,-40 82,-34 C66,-26 42,-28 24,-34 C4,-28 -18,-28 -38,-34 C-56,-26 -78,-28 -86,-42 Z"
        fill="#285920"
        stroke="#1C3B16"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M-76,-48 C-82,-64 -68,-78 -50,-78 C-42,-94 -20,-102 0,-94 C14,-108 40,-106 52,-88 C68,-88 80,-74 74,-58 C60,-46 38,-44 18,-50 C-2,-44 -26,-44 -48,-50 C-60,-46 -72,-44 -76,-48 Z"
        fill={`url(#${idPrefix}-crown)`}
      />
      {/* Warm sunlit golden-lime crown highlights on sun-facing upper-right puffs */}
      <path
        d="M10,-94 C26,-102 48,-96 54,-82 C68,-82 74,-70 68,-58 C56,-62 42,-70 28,-74 C18,-78 10,-86 10,-94 Z"
        fill="#C6EA76"
        opacity="0.58"
      />
      <path
        d="M-46,-78 C-34,-90 -14,-94 -2,-84 C-14,-78 -30,-74 -46,-78 Z"
        fill="#9AD658"
        opacity="0.48"
      />

      {/* Front cascading tapered willow vines with teardrop leaves */}
      {vines.filter((v) => !v.back).map((v, i) => renderVine(v, i, false))}

      {/* Small clover, moss & golden buttercup tufts nestled into knotted willow roots */}
      <g>
        <path d="M-48,108 Q-44,98 -38,108 Q-34,94 -28,108 Q-24,99 -18,108 Z" fill="#3B7A2C" />
        <path d="M18,109 Q24,96 30,109 Q36,92 42,109 Q48,98 54,109 Z" fill="#4E9435" />
        <circle cx="-38" cy="102" r="2.2" fill="#FFFDF2" />
        <circle cx="-38" cy="102" r="0.9" fill="#F2B82E" />
        <circle cx="30" cy="102" r="2.4" fill="#F7D048" />
        <circle cx="42" cy="105" r="2.1" fill="#FFFDF2" />
        <circle cx="42" cy="105" r="0.9" fill="#F2B82E" />
      </g>
    </g>
  );
};
