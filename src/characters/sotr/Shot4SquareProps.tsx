import React from "react";

interface Shot4SquarePropsProps {
  idPrefix: string;
  clothWavePhase: number;
}

/**
 * Richly sculpted, beveled, shaded District 12 reaping square dressing (NO flat boxes!):
 * - Ornate mahogany reaping podium with brass Capitol crest, molded plinth & gooseneck mic + cable
 * - Fluted limestone & brass column pedestals cradling translucent radial crystal glass bowls
 * - Wrought-iron curved-bracket streetlamps with multi-pane glowing glass & soft amber bloom
 * - Slatted diagonal-braced crates, curved-stave riveted iron barrels & roofed notice board
 * - Domed brass stanchions linked by catenary braided barrier ropes & Quarter Quell bunting
 */
export const Shot4SquareProps: React.FC<Shot4SquarePropsProps> = ({
  idPrefix,
  clothWavePhase,
}) => {
  const sway = Math.sin(clothWavePhase * 0.7) * 2.2;

  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-mahog`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#261710" />
          <stop offset="35%" stopColor="#5C3A28" />
          <stop offset="68%" stopColor="#42291C" />
          <stop offset="100%" stopColor="#1E120C" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-brass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE8A3" />
          <stop offset="48%" stopColor="#C9963A" />
          <stop offset="100%" stopColor="#694612" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-stone-col`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#54504A" />
          <stop offset="32%" stopColor="#A6A096" />
          <stop offset="72%" stopColor="#7A756D" />
          <stop offset="100%" stopColor="#423F3A" />
        </linearGradient>
        <radialGradient id={`${idPrefix}-bowl-glass`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="38%" stopColor="#B8DDF0" stopOpacity="0.34" />
          <stop offset="78%" stopColor="#5B869E" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#2B4657" stopOpacity="0.62" />
        </radialGradient>
        <radialGradient id={`${idPrefix}-lamp-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE8A8" stopOpacity="0.72" />
          <stop offset="38%" stopColor="#F5B942" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#D9822B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${idPrefix}-crate-wood`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6B4D36" />
          <stop offset="50%" stopColor="#4F3725" />
          <stop offset="100%" stopColor="#302016" />
        </linearGradient>
      </defs>

      {/* Overhead Quarter Quell Pennant Bunting strung from flanking storefronts to Justice Building */}
      <g>
        <path d={`M18,176 Q102,${196 + sway} 178,164`} fill="none" stroke="#241E1C" strokeWidth="1.2" />
        {[0.14, 0.28, 0.42, 0.56, 0.7, 0.84].map((t, i) => {
          const px = 18 + (178 - 18) * t;
          const py = 176 * (1 - t) * (1 - t) + 2 * (196 + sway) * (1 - t) * t + 164 * t * t;
          return (
            <polygon
              key={`bl-${i}`}
              points={`${px - 6},${py} ${px + 6},${py} ${px + sway * 0.4},${py + 13}`}
              fill={i % 2 === 0 ? "#5E2682" : "#D9A32A"}
              stroke="#1A0F20"
              strokeWidth="0.7"
            />
          );
        })}

        <path d={`M508,164 Q584,${196 - sway} 668,176`} fill="none" stroke="#241E1C" strokeWidth="1.2" />
        {[0.16, 0.3, 0.44, 0.58, 0.72, 0.86].map((t, i) => {
          const px = 508 + (668 - 508) * t;
          const py = 164 * (1 - t) * (1 - t) + 2 * (196 - sway) * (1 - t) * t + 176 * t * t;
          return (
            <polygon
              key={`br-${i}`}
              points={`${px - 6},${py} ${px + 6},${py} ${px - sway * 0.4},${py + 13}`}
              fill={i % 2 === 0 ? "#D9A32A" : "#5E2682"}
              stroke="#1A0F20"
              strokeWidth="0.7"
            />
          );
        })}
      </g>

      {/* Ornate Wrought-Iron Plaza Streetlamps with curved scrollwork brackets & multi-pane glass */}
      {[124, 178, 508, 562].map((lx, idx) => (
        <g key={lx} transform={`translate(${lx}, ${idx === 1 || idx === 2 ? 250 : 258})`}>
          <ellipse cx="0" cy="0" rx="10" ry="2.8" fill="#0E1016" opacity="0.48" />
          {/* Molded cast-iron stepped base */}
          <path d="M-5.5,0 L-4.5,-8 L-2.6,-12 L2.6,-12 L4.5,-8 L5.5,0 Z" fill="#1F232B" stroke="#0C0E12" strokeWidth="0.7" />
          {/* Tapered fluted iron pole */}
          <polygon points="-2.4,-12 2.4,-12 1.4,-56 -1.4,-56" fill="#232830" stroke="#0C0E12" strokeWidth="0.65" />
          <line x1="-0.5" y1="-13" x2="-0.3" y2="-55" stroke="#5E6878" strokeWidth="0.55" opacity="0.5" />
          {/* Scrollwork crossbar bracket */}
          <path d="M-7,-52 Q-3.5,-55 0,-52 Q3.5,-55 7,-52" fill="none" stroke="#1D2028" strokeWidth="1" />
          {/* Glowing multi-pane lantern housing */}
          <circle cx="0" cy="-62" r="24" fill={`url(#${idPrefix}-lamp-glow)`} />
          <polygon points="-4.8,-56 4.8,-56 6.8,-66 -6.8,-66" fill="#FFEAA8" stroke="#1C1917" strokeWidth="0.9" />
          <line x1="0" y1="-56" x2="0" y2="-66" stroke="#24201E" strokeWidth="0.7" />
          <line x1="-5.5" y1="-61" x2="5.5" y2="-61" stroke="#24201E" strokeWidth="0.55" />
          <polygon points="-8.2,-66 8.2,-66 0,-73" fill="#1D2129" stroke="#0B0D12" strokeWidth="0.8" />
          <circle cx="0" cy="-73.8" r="1.4" fill={`url(#${idPrefix}-brass)`} />
        </g>
      ))}

      {/* Sculpted Central Reaping Stage Podium + Mic Stand + Dual Fluted Crystal Bowl Pedestals */}
      <g transform="translate(343, 250)">
        {/* Ground shadow across top stone step */}
        <ellipse cx="0" cy="4" rx="54" ry="4.5" fill="#120F12" opacity="0.48" />

        {/* Central Carved Mahogany Podium (anchored strictly to midPlane step!) */}
        <polygon points="-11,-20 11,-20 14,2 -14,2" fill={`url(#${idPrefix}-mahog)`} stroke="#140C08" strokeWidth="1" />
        {/* Stepped plinth base & side bevel shadow */}
        <rect x="-15.5" y="0" width="31" height="4" rx="0.8" fill="#2E1C13" stroke="#120B07" strokeWidth="0.8" />
        {/* Molded recessed brass-trimmed front panel */}
        <polygon points="-7.5,-16 7.5,-16 9,-2 -9,-2" fill="#3B2318" stroke={`url(#${idPrefix}-brass)`} strokeWidth="0.9" />
        {/* Embossed Capitol gold laurel emblem */}
        <circle cx="0" cy="-9.5" r="3.4" fill="none" stroke={`url(#${idPrefix}-brass)`} strokeWidth="1.1" />
        <text y="-7.6" textAnchor="middle" fill="#FFE696" fontSize="4.6" fontWeight="800">50</text>
        {/* Angled reading desk lip */}
        <polygon points="-15.5,-22 15.5,-22 13,-18.5 -13,-18.5" fill="#6E4731" stroke="#160D08" strokeWidth="0.9" />

        {/* Weighted Cast Stand Microphone + Coiled Cord (locked to podium center!) */}
        <path d="M4,-21 Q9,-14 7,-5 Q6,1 12,3" fill="none" stroke="#1A1818" strokeWidth="0.9" opacity="0.85" />
        <ellipse cx="0" cy="-21.5" rx="3.8" ry="1.2" fill="#242220" stroke="#0C0B0A" strokeWidth="0.5" />
        <line x1="0" y1="-21.5" x2="0" y2="-33.5" stroke={`url(#${idPrefix}-brass)`} strokeWidth="1.25" />
        <rect x="-1.6" y="-29" width="3.2" height="2" rx="0.5" fill="#1C1B1A" />
        <ellipse cx="0" cy="-35.8" rx="2.5" ry="3.4" fill="#D9C89A" stroke="#362A14" strokeWidth="0.6" />
        <line x1="-2.2" y1="-35.8" x2="2.2" y2="-35.8" stroke="#5E4D2B" strokeWidth="0.5" />
        <line x1="-2.1" y1="-34.4" x2="2.1" y2="-34.4" stroke="#5E4D2B" strokeWidth="0.5" />

        {/* Dual Fluted Limestone & Brass Pedestals holding Translucent Crystal Reaping Bowls */}
        {[-33, 33].map((bx, i) => (
          <g key={bx} transform={`translate(${bx}, 0)`}>
            <ellipse cx="0" cy="3.5" rx="11" ry="2.6" fill="#120F12" opacity="0.44" />
            {/* Stepped molded plinth base */}
            <rect x="-10.5" y="0" width="21" height="3.8" rx="0.7" fill="#5E5850" stroke="#26221F" strokeWidth="0.7" />
            <rect x="-8.2" y="-2.5" width="16.4" height="2.8" fill="#8C857A" stroke="#26221F" strokeWidth="0.6" />
            {/* Tapered fluted stone shaft */}
            <polygon points="-6.4,-17.5 6.4,-17.5 7.4,-2.5 -7.4,-2.5" fill={`url(#${idPrefix}-stone-col)`} stroke="#2B2723" strokeWidth="0.75" />
            <line x1="-2.6" y1="-16.5" x2="-3.1" y2="-3.5" stroke="#423E38" strokeWidth="0.7" opacity="0.7" />
            <line x1="2.6" y1="-16.5" x2="3.1" y2="-3.5" stroke="#CFC8BD" strokeWidth="0.6" opacity="0.6" />
            {/* Ornate brass capital collar & curved claw cradle */}
            <rect x="-9.4" y="-20" width="18.8" height="3" rx="0.8" fill={`url(#${idPrefix}-brass)`} stroke="#3B260A" strokeWidth="0.6" />
            <path d="M-7.5,-20 Q0,-23.5 7.5,-20" fill="none" stroke={`url(#${idPrefix}-brass)`} strokeWidth="1.2" />
            {/* Crystal Glass Globe with internal folded slips & specular arc */}
            <ellipse cx="0" cy="-29" rx="10" ry="8.4" fill={`url(#${idPrefix}-bowl-glass)`} stroke="#E8F6FF" strokeWidth="1.15" />
            <ellipse cx="0" cy="-35.8" rx="6.8" ry="1.8" fill="#D4EEFA" fillOpacity="0.45" stroke="#FFFFFF" strokeWidth="0.65" />
            {[-4.5, -1.5, 1.5, 4.5, -3, 0, 3].map((sx, si) => (
              <rect
                key={si}
                x={sx - 1.9}
                y={-29.5 + (si % 3) * 2.4 - (i === 0 ? 0.5 : 0)}
                width="3.8"
                height="2.1"
                fill={si % 2 === 0 ? "#FBF6E8" : "#E6DAC0"}
                stroke="#8F826A"
                strokeWidth="0.35"
                transform={`rotate(${(si * 31 - 24) % 42} ${sx} ${-28.5 + (si % 3) * 2})`}
              />
            ))}
            <path d="M-7,-32 A8,6.5 0 0,1 -1.5,-36.2" fill="none" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" opacity="0.72" />
          </g>
        ))}
      </g>

      {/* Polished Brass Stanchions & Catenary Braided Barrier Ropes framing reaping aisle */}
      <g>
        {[
          [282, 268, 248, 306],
          [248, 306, 212, 348],
          [404, 268, 438, 306],
          [438, 306, 474, 348],
        ].map(([x1, y1, x2, y2], idx) => (
          <g key={idx}>
            {/* Braided deep crimson/gold-tassel cord shadow + highlight */}
            <path d={`M${x1},${y1 - 14} Q${(x1 + x2) / 2},${(y1 + y2) / 2 - 7} ${x2},${y2 - 14}`} fill="none" stroke="#36141A" strokeWidth="2.4" />
            <path d={`M${x1},${y1 - 14.4} Q${(x1 + x2) / 2},${(y1 + y2) / 2 - 7.4} ${x2},${y2 - 14.4}`} fill="none" stroke="#8C4838" strokeWidth="1.0" opacity="0.8" />
            <ellipse cx={x1} cy={y1} rx="4.2" ry="1.6" fill="#241C14" stroke="#8C6B2E" strokeWidth="0.6" />
            <line x1={x1} y1={y1} x2={x1} y2={y1 - 16} stroke={`url(#${idPrefix}-brass)`} strokeWidth="2.2" />
            <circle cx={x1} cy={y1 - 16.5} r="2.2" fill={`url(#${idPrefix}-brass)`} stroke="#3B270A" strokeWidth="0.45" />
            {idx % 2 === 1 && (
              <>
                <ellipse cx={x2} cy={y2} rx="4.2" ry="1.6" fill="#241C14" stroke="#8C6B2E" strokeWidth="0.6" />
                <line x1={x2} y1={y2} x2={x2} y2={y2 - 16} stroke={`url(#${idPrefix}-brass)`} strokeWidth="2.2" />
                <circle cx={x2} cy={y2 - 16.5} r="2.2" fill={`url(#${idPrefix}-brass)`} stroke="#3B270A" strokeWidth="0.45" />
              </>
            )}
          </g>
        ))}
      </g>

      {/* Left Wing Slatted Crates, Curved-Stave Coal Barrel & Roofed Notice Board */}
      <g transform="translate(36, 256)">
        {/* Perspective crate with diagonal brace & corner iron */}
        <polygon points="0,-12 18,-12 18,4 0,4" fill={`url(#${idPrefix}-crate-wood)`} stroke="#18100A" strokeWidth="0.9" />
        <polygon points="0,-12 5,-16 23,-16 18,-12" fill="#78583E" stroke="#18100A" strokeWidth="0.8" />
        <polygon points="18,-12 23,-16 23,0 18,4" fill="#3B291C" stroke="#18100A" strokeWidth="0.8" />
        <line x1="2" y1="-10" x2="16" y2="2" stroke="#261910" strokeWidth="1.4" />
        <rect x="2" y="-10" width="14" height="12" fill="none" stroke="#24170E" strokeWidth="0.9" />
        {/* Curved stave coal barrel with riveted iron hoops */}
        <path d="M35,-12 C31,-4 31,2 35,6 L49,6 C53,2 53,-4 49,-12 Z" fill={`url(#${idPrefix}-mahog)`} stroke="#140C08" strokeWidth="0.9" />
        <ellipse cx="42" cy="-12" rx="7" ry="2.2" fill="#634530" stroke="#140C08" strokeWidth="0.8" />
        <path d="M32,-8 Q42,-6 52,-8 M32,1 Q42,3 52,1" fill="none" stroke="#232830" strokeWidth="1.5" />
        {/* Roofed District 12 Notice Board with curled pinned decrees */}
        <g transform="translate(-22, -2)">
          <rect x="0" y="-26" width="3" height="28" fill="#2E2017" stroke="#140D09" strokeWidth="0.6" />
          <rect x="18" y="-26" width="3" height="28" fill="#2E2017" stroke="#140D09" strokeWidth="0.6" />
          <rect x="-2" y="-32" width="25" height="18" rx="0.8" fill="#4A3628" stroke="#160F0A" strokeWidth="0.9" />
          <polygon points="-5,-32 10.5,-39 26,-32" fill="#232730" stroke="#0F1116" strokeWidth="0.8" />
          <rect x="1.5" y="-29" width="8" height="10" fill="#ECE0C2" stroke="#9C8D70" strokeWidth="0.4" />
          <circle cx="5.5" cy="-28.2" r="0.9" fill="#9E2424" />
          <rect x="12" y="-27.5" width="8.5" height="10.5" fill="#DFD1B0" stroke="#9C8D70" strokeWidth="0.4" />
          <circle cx="16.2" cy="-26.7" r="0.9" fill="#9E2424" />
        </g>
      </g>

      {/* Right Wing Curved Barrel, Slatted Supply Crate & Spoked Iron-Rimmed Cart Wheel */}
      <g transform="translate(594, 256)">
        <path d="M2,-13 C-2,-5 -2,2 2,6 L16,6 C20,2 20,-5 16,-13 Z" fill={`url(#${idPrefix}-mahog)`} stroke="#140C08" strokeWidth="0.9" />
        <ellipse cx="9" cy="-13" rx="7" ry="2.2" fill="#634530" stroke="#140C08" strokeWidth="0.8" />
        <path d="M-1,-8.5 Q9,-6.5 19,-8.5 M-1,1 Q9,3 19,1" fill="none" stroke="#232830" strokeWidth="1.5" />
        <polygon points="24,-13 44,-13 44,4 24,4" fill={`url(#${idPrefix}-crate-wood)`} stroke="#18100A" strokeWidth="0.9" />
        <polygon points="24,-13 29,-17 49,-17 44,-13" fill="#78583E" stroke="#18100A" strokeWidth="0.8" />
        <line x1="26" y1="-11" x2="42" y2="2" stroke="#261910" strokeWidth="1.4" />
        {/* Iron-rimmed spoked cart wheel */}
        <g transform="translate(55, -3)">
          <circle r="10.5" fill="none" stroke="#23262C" strokeWidth="1.8" />
          <circle r="9.2" fill="none" stroke="#4D3321" strokeWidth="1.8" />
          {[0, 45, 90, 135].map((a) => (
            <line key={a} x1="-9" y1="0" x2="9" y2="0" stroke="#4D3321" strokeWidth="1.1" transform={`rotate(${a})`} />
          ))}
          <circle r="2.3" fill="#2B1C12" stroke="#140C08" strokeWidth="0.6" />
        </g>
      </g>
    </g>
  );
};
