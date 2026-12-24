import React from "react";

/**
 * Hand-crafted 2.5D props for Shot 17 (Crowded Dusty Reaping Street):
 *  - GumdropBagProp: crinkled brown kraft paper bag overflowing with jewel-toned colorful gumdrops
 *  - StreetClutterProps: barrels, coal scuttles, wooden handcart, crates, iron streetlamps,
 *    tattered reaping notice poster, clothesline swaying gently, puddle reflections
 *  - ForegroundPassersbyLayer: cinematic depth-shaded passing shoulders, wool coats,
 *    flat caps & woven cloth bags framing camera edges
 */

export const GumdropBagProp: React.FC<{
  idPrefix: string;
  scale?: number;
  tiltDeg?: number;
}> = ({ idPrefix, scale = 1, tiltDeg = 0 }) => (
  <g transform={`scale(${scale}) rotate(${tiltDeg.toFixed(2)})`}>
    <defs>
      <linearGradient id={`${idPrefix}-kft`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#D6B07E" />
        <stop offset="56%" stopColor="#B88E58" />
        <stop offset="100%" stopColor="#85623A" />
      </linearGradient>
    </defs>
    {/* Soft glow emphasizing the lone colorful treasure in a muted ash world */}
    <circle cx="0" cy="-2" r="14" fill="#FFE8A3" opacity="0.22" />
    {/* Crinkled kraft paper bag body */}
    <path
      d="M-7,10 L-8.5,-6 L-5,-10 L5,-10 L8.5,-6 L7,10 Q0,12 -7,10 Z"
      fill={`url(#${idPrefix}-kft)`}
      stroke="#3D2A16"
      strokeWidth="1.1"
    />
    {/* Fold creases */}
    <path d="M-5,-4 L-2,3 M4,-5 L2,4 M-3,8 L3,8" stroke="#6E4E2B" strokeWidth="0.7" opacity="0.65" />
    {/* Peeking colorful jewel-toned gumdrops (foreshadowing their bittersweet role) */}
    <circle cx="-3.6" cy="-9.2" r="3.2" fill="#D93B43" stroke="#5E1418" strokeWidth="0.6" />
    <circle cx="0.2" cy="-10.8" r="3.4" fill="#2AA876" stroke="#104730" strokeWidth="0.6" />
    <circle cx="3.8" cy="-9.0" r="3.1" fill="#F2B830" stroke="#6E4F0E" strokeWidth="0.6" />
    <circle cx="-1.6" cy="-7.6" r="2.6" fill="#9D4EDD" stroke="#3D1A59" strokeWidth="0.5" />
    <circle cx="2.0" cy="-7.4" r="2.5" fill="#F27496" stroke="#6E2438" strokeWidth="0.5" />
    {/* Tiny sugar crystal glints */}
    <circle cx="-4.2" cy="-10.2" r="0.8" fill="#FFF" opacity="0.85" />
    <circle cx="0.0" cy="-11.8" r="0.8" fill="#FFF" opacity="0.85" />
    <circle cx="3.2" cy="-9.8" r="0.7" fill="#FFF" opacity="0.85" />
    {/* Folded front bag lip slightly overlapping drops */}
    <path d="M-8.5,-6 Q0,-4 8.5,-6" fill="none" stroke="#4D351B" strokeWidth="1.1" />
  </g>
);

export const StreetClutterProps: React.FC<{ laundrySwayDeg: number }> = React.memo(
  ({ laundrySwayDeg }) => (
    <g>
      {/* Shallow grey rainwater puddles reflecting overcast sky & house outlines */}
      <ellipse cx="268" cy="272" rx="34" ry="5.5" fill="#596470" opacity="0.45" />
      <ellipse cx="264" cy="272" rx="22" ry="3" fill="#8C99A6" opacity="0.28" />
      <ellipse cx="424" cy="294" rx="40" ry="6.2" fill="#4E5863" opacity="0.42" />
      <ellipse cx="428" cy="294" rx="26" ry="3.2" fill="#7D8996" opacity="0.24" />

      {/* Swaying clothesline strung high between second-story Seam eaves (clears streetlamps!) */}
      <g>
        <path d="M98,96 Q343,128 588,94" fill="none" stroke="#2B2624" strokeWidth="1.1" opacity="0.72" />
        {[
          { x: 186, y: 112, w: 17, h: 22, col: "#C9C0B2" },
          { x: 214, y: 115, w: 14, h: 18, col: "#5D6975" },
          { x: 472, y: 114, w: 16, h: 20, col: "#B8AEA0" },
          { x: 498, y: 111, w: 17, h: 23, col: "#6E5850" },
        ].map((g, i) => (
          <g
            key={i}
            transform={`translate(${g.x}, ${g.y}) rotate(${(laundrySwayDeg * (i % 2 === 0 ? 1 : -0.8)).toFixed(2)})`}
          >
            <path
              d={`M${-g.w / 2},0 L${g.w / 2},0 L${g.w * 0.56},${g.h} Q0,${g.h + 2.5} ${-g.w * 0.56},${g.h} Z`}
              fill={g.col}
              stroke="#2B2524"
              strokeWidth="0.8"
            />
            <line x1={-g.w * 0.3} y1="-2" x2={-g.w * 0.3} y2="2" stroke="#1E1815" strokeWidth="1" />
            <line x1={g.w * 0.3} y1="-2" x2={g.w * 0.3} y2="2" stroke="#1E1815" strokeWidth="1" />
          </g>
        ))}
      </g>

      {/* Left-curb wooden handcart */}
      <g transform="translate(36, 256)">
        <ellipse cx="32" cy="34" rx="34" ry="5" fill="#141317" opacity="0.45" />
        <polygon points="8,8 50,8 54,22 4,22" fill="#4E3A2B" stroke="#1A120E" strokeWidth="1.2" />
        <polygon points="50,8 62,2 62,16 54,22" fill="#33251B" stroke="#1A120E" strokeWidth="1.1" />
        <circle cx="28" cy="24" r="11" fill="none" stroke="#241A14" strokeWidth="3.2" />
        <circle cx="28" cy="24" r="2.2" fill="#1C1511" />
        <line x1="17" y1="24" x2="39" y2="24" stroke="#2B1F18" strokeWidth="1.4" />
        <line x1="28" y1="13" x2="28" y2="35" stroke="#2B1F18" strokeWidth="1.4" />
        <line x1="54" y1="18" x2="72" y2="28" stroke="#473324" strokeWidth="3" />
      </g>

      {/* Right-curb stacked wooden crates & iron coal bucket */}
      <g transform="translate(612, 258)">
        <polygon points="0,12 28,12 28,32 0,32" fill="#4D3A2B" stroke="#1A120D" strokeWidth="1.1" />
        <polygon points="28,12 38,6 38,26 28,32" fill="#33261C" stroke="#1A120D" strokeWidth="1" />
        <rect x="6" y="-4" width="20" height="16" fill="#594433" stroke="#1A120D" strokeWidth="1" />
        <polygon points="-18,16 -4,16 -6,32 -16,32" fill="#2A2E33" stroke="#121417" strokeWidth="1" />
        <path d="M-17,18 Q-11,10 -5,18" fill="none" stroke="#1E2024" strokeWidth="1.2" />
      </g>

      {/* Vintage cast-iron streetlamps flanking left and right street curbs */}
      {[
        { x: 146, y: 128, h: 122, s: 1.0 },
        { x: 540, y: 128, h: 122, s: 1.0 },
        { x: 224, y: 162, h: 72, s: 0.68 },
        { x: 462, y: 162, h: 72, s: 0.68 },
      ].map((lp, idx) => (
        <g key={idx} transform={`translate(${lp.x}, ${lp.y}) scale(${lp.s})`}>
          <rect x="-2.5" y="0" width="5" height={lp.h} fill="#23252A" stroke="#111215" strokeWidth="0.9" />
          <rect x="-6" y={lp.h - 10} width="12" height="10" rx="1" fill="#2A2D33" stroke="#111215" strokeWidth="0.8" />
          <polygon points="-9,0 0,-9 9,0" fill="#1F2126" stroke="#0F1012" strokeWidth="1" />
          <rect x="-6" y="0" width="12" height="12" fill="#D4A654" opacity="0.65" stroke="#1A1B1E" strokeWidth="0.9" />
          <circle cx="0" cy="6" r="14" fill="#FFD178" opacity="0.14" />
        </g>
      ))}

      {/* Tattered Capitol Reaping poster pinned to left telegraph pole */}
      <g transform="translate(106, 178) rotate(-3)">
        <rect x="0" y="0" width="18" height="24" fill="#C9BFAA" stroke="#362F28" strokeWidth="0.9" />
        <rect x="3" y="3" width="12" height="5" fill="#7D2A28" />
        <circle cx="13.5" cy="19.5" r="2.2" fill="#8C2626" />
        <line x1="3" y1="12" x2="15" y2="12" stroke="#4D443B" strokeWidth="1.2" />
        <line x1="3" y1="16" x2="13" y2="16" stroke="#4D443B" strokeWidth="1.0" />
        <line x1="3" y1="20" x2="10" y2="20" stroke="#4D443B" strokeWidth="0.9" />
      </g>
    </g>
  )
);

StreetClutterProps.displayName = "StreetClutterProps";

/** Woven cloth satchel strapped onto foreground CharacterRig passerby. */
export const WovenClothSatchelProp: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <g transform={`scale(${scale})`} pointerEvents="none">
    <line x1="-10" y1="-22" x2="12" y2="8" stroke="#4A3828" strokeWidth="3.2" strokeLinecap="round" />
    <rect x="4" y="4" width="18" height="19" rx="3" fill="#6E553D" stroke="#241910" strokeWidth="1.2" />
    <path d="M4,8 L22,8 L19,13 L7,13 Z" fill="#876A4E" stroke="#241910" strokeWidth="0.9" />
    <circle cx="13" cy="12" r="1.4" fill="#D9B45C" />
  </g>
);

/** Woven wicker market basket held by foreground CharacterRig woman passerby. */
export const WickerBasketProp: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <g transform={`scale(${scale})`} pointerEvents="none">
    <path d="M-9,-4 C-9,-14 9,-14 9,-4" fill="none" stroke="#4A321F" strokeWidth="2.2" />
    <polygon points="-12,-3 12,-3 9,10 -9,10" fill="#8C6842" stroke="#2B1C10" strokeWidth="1.1" />
    <line x1="-10.5" y1="1.5" x2="10.5" y2="1.5" stroke="#5E4226" strokeWidth="1" />
    <line x1="-9.5" y1="6" x2="9.5" y2="6" stroke="#5E4226" strokeWidth="1" />
    {/* Folded linen cloth peeking inside */}
    <path d="M-8,-3 Q-2,-7 4,-3 Q7,-6 9,-3 Z" fill="#CFC6B8" stroke="#6E665A" strokeWidth="0.7" />
  </g>
);
