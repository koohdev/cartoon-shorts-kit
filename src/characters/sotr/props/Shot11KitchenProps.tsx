import React from "react";

/**
 * Standalone reusable 2.5D props for Shot 11 (Abernathy Seam Kitchen).
 * Designed cleanly so every prop renders identically inside the composite
 * Shot 11 stage AND isolated inside the Prop Library Preview Inspector.
 */

export const BirthdayBiscuitProp: React.FC<{
  idPrefix: string;
  scale?: number;
  rotateDeg?: number;
  showSteam?: boolean;
}> = ({ idPrefix, scale = 1, rotateDeg = 0, showSteam = true }) => (
  <g transform={`rotate(${rotateDeg}) scale(${scale})`}>
    <defs>
      <radialGradient id={`${idPrefix}-biscuit-top`} cx="40%" cy="30%" r="68%">
        <stop offset="0%" stopColor="#FFE69E" />
        <stop offset="52%" stopColor="#E09D44" />
        <stop offset="100%" stopColor="#8A4E18" />
      </radialGradient>
      <linearGradient id={`${idPrefix}-biscuit-base`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#C47D32" />
        <stop offset="100%" stopColor="#7D4316" />
      </linearGradient>
    </defs>
    {/* Baked golden-brown biscuit underside crust — zero white napkin or halo underneath */}
    <path
      d="M-10.5,1.5 C-11,7.5 -5.8,9.8 0,9.8 C6.2,9.8 11,7.5 10.5,1.5 Z"
      fill={`url(#${idPrefix}-biscuit-base)`}
      stroke="#4A260A"
      strokeWidth="1.05"
    />
    <path d="M-8.5,3.2 Q0,5.8 8.5,3.2" fill="none" stroke="#F0C87E" strokeWidth="1.2" opacity="0.65" />
    {/* Domed golden baked biscuit crown */}
    <path
      d="M-11.5,1.8 C-12.5,-6 -6.8,-10.8 0,-10.8 C6.8,-10.8 12.5,-6 11.5,1.8 C7.8,4.6 -7.8,4.6 -11.5,1.8 Z"
      fill={`url(#${idPrefix}-biscuit-top)`}
      stroke="#4A260A"
      strokeWidth="1.15"
    />
    {/* Warm butter pat & toasted crumb speckles */}
    <polygon points="-3.8,-6.8 3.8,-7.6 4.6,-2.8 -2.8,-2.0" fill="#FFEBA8" opacity="0.90" stroke="#B88D38" strokeWidth="0.5" />
    <circle cx="-6.2" cy="-1.4" r="0.85" fill="#F2CC7E" opacity="0.8" />
    <circle cx="6.0" cy="-2.2" r="0.8" fill="#7D4412" opacity="0.6" />
    <circle cx="2.0" cy="-0.8" r="0.7" fill="#FAD88C" opacity="0.7" />
    {/* Delicate steam curl */}
    {showSteam && (
      <path
        d="M0,-12 Q-4,-19 2,-24 Q6,-29 1,-34"
        fill="none"
        stroke="#FFF4D8"
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.55"
      />
    )}
  </g>
);

export const TinMugProp: React.FC<{
  idPrefix: string;
  tint?: "steel" | "enamel" | "copper";
  scale?: number;
  steamPhase?: number;
  showSteam?: boolean;
}> = ({ idPrefix, tint = "steel", scale = 1, steamPhase = 0, showSteam = true }) => {
  const palette =
    tint === "enamel"
      ? { lit: "#E3ECEC", mid: "#8AA3A8", shd: "#42595E", rim: "#263338" }
      : tint === "copper"
        ? { lit: "#F0B47E", mid: "#AD6539", shd: "#542B16", rim: "#2E170C" }
        : { lit: "#CFD9E3", mid: "#8292A1", shd: "#424D59", rim: "#1F262E" };

  const sway = Math.sin(steamPhase) * 2.5;
  return (
    <g transform={`scale(${scale})`}>
      <defs>
        <linearGradient id={`${idPrefix}-mug-${tint}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={palette.lit} />
          <stop offset="48%" stopColor={palette.mid} />
          <stop offset="100%" stopColor={palette.shd} />
        </linearGradient>
      </defs>
      {/* Contact shadow */}
      <ellipse cx="0" cy="14" rx="14" ry="3.8" fill="#120B08" opacity="0.52" />
      {/* Handle */}
      <path
        d="M10,-8 C19,-8 19,8 10,8"
        fill="none"
        stroke={palette.shd}
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M10,-8 C18,-8 18,8 10,8"
        fill="none"
        stroke={palette.lit}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.72"
      />
      {/* Cylindrical dented body */}
      <path
        d="M-11,-12 L-10,10 C-10,14 10,14 10,10 L11,-12 Z"
        fill={`url(#${idPrefix}-mug-${tint})`}
        stroke={palette.rim}
        strokeWidth="1.25"
      />
      {/* Subtle warm hearth reflection streak */}
      <line x1="-6.8" y1="-8" x2="-6.2" y2="8" stroke="#FFE6AA" strokeWidth="1.6" opacity="0.58" strokeLinecap="round" />
      {/* Rolled rim & steaming dark broth/tea */}
      <ellipse cx="0" cy="-12" rx="11.2" ry="3.4" fill={palette.lit} stroke={palette.rim} strokeWidth="1.2" />
      <ellipse cx="0" cy="-11.7" rx="8.8" ry="2.2" fill="#4B2E1E" />
      <ellipse cx="-2" cy="-11.8" rx="3.5" ry="0.9" fill="#FFCE82" opacity="0.45" />
      {showSteam && (
        <g fill="none" stroke="#FFF4DC" strokeLinecap="round" opacity="0.56">
          <path
            d={`M-3,-15 Q${(-6 + sway).toFixed(1)},-24 ${(-1 - sway * 0.5).toFixed(1)},-33`}
            strokeWidth="1.8"
          />
          <path
            d={`M3,-14 Q${(7 - sway * 0.8).toFixed(1)},-22 ${(2 + sway * 0.6).toFixed(1)},-30`}
            strokeWidth="1.35"
          />
        </g>
      )}
    </g>
  );
};

export const WoodenCutleryProp: React.FC<{
  scale?: number;
  rotateDeg?: number;
}> = ({ scale = 1, rotateDeg = 0 }) => (
  <g transform={`rotate(${rotateDeg}) scale(${scale})`}>
    {/* Wooden spoon */}
    <g transform="translate(-8, -4) rotate(-18)">
      <ellipse cx="0" cy="4" rx="18" ry="2.6" fill="#120B08" opacity="0.34" />
      <path d="M-22,1 L10,0.4 L10,3.2 L-22,3 Z" fill="#8C5D36" stroke="#361E0D" strokeWidth="0.9" />
      <ellipse cx="15" cy="1.8" rx="7.5" ry="4.4" fill="#A67144" stroke="#361E0D" strokeWidth="1.0" />
      <ellipse cx="15.5" cy="1.5" rx="4.6" ry="2.3" fill="#6E4424" opacity="0.72" />
    </g>
    {/* Carved wooden fork */}
    <g transform="translate(10, 6) rotate(14)">
      <ellipse cx="0" cy="3.5" rx="16" ry="2.2" fill="#120B08" opacity="0.32" />
      <path d="M-19,0.2 L8,0.2 L8,2.8 L-19,2.8 Z" fill="#7D522E" stroke="#361E0D" strokeWidth="0.9" />
      <path
        d="M8,-2.2 L19,-2.2 M8,0.4 L19.5,0.4 M8,2.8 L19,2.8 M8,-2.2 L8,2.8"
        stroke="#9C683D"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </g>
  </g>
);

export const BrickHearthAndPotProp: React.FC<{
  idPrefix: string;
  potSwayDeg?: number;
  fireFlicker?: number;
  sparkPhase?: number;
  scale?: number;
}> = ({ idPrefix, potSwayDeg = 0, fireFlicker = 1, sparkPhase = 0, scale = 1 }) => {
  const glowOp = Math.min(0.95, 0.48 * fireFlicker);
  return (
    <g transform={`scale(${scale})`}>
      <defs>
        <linearGradient id={`${idPrefix}-brick-wall`} x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0%" stopColor="#4F2920" />
          <stop offset="55%" stopColor="#7A3E2F" />
          <stop offset="100%" stopColor="#5C2E24" />
        </linearGradient>
        <radialGradient id={`${idPrefix}-firebox`} cx="50%" cy="76%" r="58%">
          <stop offset="0%" stopColor="#FFF0A8" stopOpacity="0.92" />
          <stop offset="40%" stopColor="#FF7B24" stopOpacity="0.78" />
          <stop offset="82%" stopColor="#4A170D" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#140807" />
        </radialGradient>
        <linearGradient id={`${idPrefix}-cauldron-iron`} x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0%" stopColor="#1A1B24" />
          <stop offset="68%" stopColor="#2A2936" />
          <stop offset="100%" stopColor="#6E3F29" />
        </linearGradient>
      </defs>

      {/* Recessed brick chimney breast & soot-kissed arch */}
      <rect x="-86" y="-212" width="172" height="126" fill={`url(#${idPrefix}-brick-wall)`} stroke="#26120E" strokeWidth="1.8" />
      <rect x="-98" y="-88" width="196" height="148" fill={`url(#${idPrefix}-brick-wall)`} stroke="#26120E" strokeWidth="2" />

      {/* Individual weathered brick courses for rich tactile 2.5D relief */}
      <g opacity="0.62">
        {[
          [-80, -196, 26], [-50, -196, 28], [-18, -196, 24], [10, -196, 30], [44, -196, 28],
          [-68, -178, 28], [-36, -178, 24], [-8, -178, 30], [26, -178, 26], [56, -178, 22],
          [-80, -158, 26], [-50, -158, 26], [-20, -158, 28], [12, -158, 26], [42, -158, 28],
          [-66, -138, 28], [-34, -138, 28], [-2, -138, 24], [26, -138, 30],
          [-82, -118, 24], [-54, -118, 28], [-22, -118, 26], [8, -118, 28], [40, -118, 30],
        ].map(([bx, by, bw], i) => (
          <rect
            key={i}
            x={bx}
            y={by}
            width={bw}
            height="12"
            rx="1.2"
            fill={i % 3 === 0 ? "#633226" : i % 3 === 1 ? "#8A4735" : "#4D261E"}
            stroke="#2B1410"
            strokeWidth="0.9"
          />
        ))}
      </g>

      {/* Thick dark oak mantel beam holding chipped plates, kettle & spice jars */}
      <rect x="-108" y="-98" width="216" height="14" rx="2" fill="#462C1E" stroke="#180F0A" strokeWidth="1.6" />
      <line x1="-104" y1="-95" x2="104" y2="-95" stroke="#8C5F40" strokeWidth="1.5" opacity="0.65" />
      {/* Enamel kettle reused from Winter Camp / Shot 3 */}
      <g transform="translate(-52, -112)">
        <ellipse cx="0" cy="3" rx="13" ry="10.5" fill="#2A3B47" stroke="#0F161C" strokeWidth="1.2" />
        <path d="M-9,-5 C-9,-15 9,-15 9,-5" fill="none" stroke="#1C232B" strokeWidth="2" />
        <path d="M11,0 L19,-7" stroke="#364A57" strokeWidth="3.4" strokeLinecap="round" />
      </g>
      {/* Stacked chipped ceramic plates */}
      <ellipse cx="4" cy="-100" rx="15" ry="3.2" fill="#CFC6B5" stroke="#4F4438" strokeWidth="0.9" />
      <ellipse cx="4" cy="-104" rx="14" ry="2.9" fill="#E3D9C5" stroke="#4F4438" strokeWidth="0.9" />
      <ellipse cx="4" cy="-108" rx="12" ry="2.4" fill="#EFE7D6" stroke="#4F4438" strokeWidth="0.8" />
      {/* Dried herbs & dusty spice jars */}
      <rect x="38" y="-120" width="14" height="22" rx="2" fill="#6F8A7B" fillOpacity="0.82" stroke="#1F2B25" strokeWidth="1" />
      <rect x="40" y="-124" width="10" height="4.5" fill="#8C6239" />
      <rect x="58" y="-126" width="17" height="28" rx="2.5" fill="#B58E63" fillOpacity="0.78" stroke="#3B2B1A" strokeWidth="1" />
      <rect x="61" y="-130" width="11" height="4.5" fill="#7D5432" />

      {/* Deep arched hearth firebox cavity */}
      <path
        d="M-66,58 L-66,-22 Q-66,-68 0,-68 Q66,-68 66,-22 L66,58 Z"
        fill={`url(#${idPrefix}-firebox)`}
        stroke="#24110C"
        strokeWidth="2.4"
      />
      {/* Arch keystone bricks hugging firebox opening */}
      {[-54, -40, -24, -8, 8, 24, 40, 54].map((ax, i) => {
        const yOff = -Math.sqrt(Math.max(0, 62 * 62 - ax * ax)) * 0.72 - 18;
        return (
          <rect
            key={i}
            x={ax - 6}
            y={yOff - 8}
            width="12"
            height="14"
            rx="1"
            fill={i % 2 === 0 ? "#854534" : "#6B3527"}
            stroke="#24110C"
            strokeWidth="0.9"
          />
        );
      })}
      {/* Stone hearth apron slab */}
      <polygon points="-108,54 108,54 118,68 -118,68" fill="#5D5650" stroke="#1F1C1A" strokeWidth="1.5" />
      <line x1="-106" y1="56" x2="106" y2="56" stroke="#C99262" strokeWidth="1.6" opacity="0.58" />

      {/* Crossed charred firewood logs & glowing ember coals */}
      <g strokeLinecap="round">
        <ellipse cx="0" cy="48" rx="44" ry="8.5" fill="#7D2410" />
        <ellipse cx="0" cy="46" rx="34" ry="6.2" fill="#FF731C" opacity={glowOp} />
        <line x1="-36" y1="49" x2="34" y2="38" stroke="#361C15" strokeWidth="8.5" />
        <line x1="-34" y1="38" x2="36" y2="50" stroke="#452218" strokeWidth="8.0" />
        <line x1="-26" y1="46" x2="26" y2="41" stroke="#FFA13B" strokeWidth="2.1" opacity={glowOp} />
      </g>

      {/* Crackling layered hearth flames licking warmly underneath the cast-iron pot */}
      <g opacity={Math.min(0.95, 0.86 * fireFlicker)}>
        <path
          d="M-30,45 Q-32,26 -18,16 Q-12,28 -4,26 Q-6,12 2,6 Q10,16 12,26 Q22,18 24,30 Q32,38 24,46 Z"
          fill="#FF6818"
        />
        <path
          d="M-18,46 Q-18,32 -8,22 Q-2,30 4,18 Q14,28 14,46 Z"
          fill="#FFB838"
        />
        <path d="M-8,46 Q-6,36 0,31 Q6,36 8,46 Z" fill="#FFE79E" />
      </g>

      {/* Swinging wrought-iron pot crane hook & Winter Camp-matching cast-iron cauldron */}
      <g transform={`rotate(${potSwayDeg}, 0, -56)`}>
        <line x1="-58" y1="-50" x2="2" y2="-50" stroke="#18171E" strokeWidth="3.6" strokeLinecap="round" />
        <line x1="0" y1="-50" x2="0" y2="-24" stroke="#18171E" strokeWidth="2.8" strokeDasharray="4 2" />
        {/* Pot bail handle */}
        <path d="M-20,-18 C-20,-34 20,-34 20,-18" fill="none" stroke="#1F1D26" strokeWidth="2.4" />
        {/* Cast-iron pot belly with warm hearth rim */}
        <path
          d="M-24,-18 C-29,4 -18,21 0,21 C18,21 29,4 24,-18 Z"
          fill={`url(#${idPrefix}-cauldron-iron)`}
          stroke="#0F0D14"
          strokeWidth="1.9"
        />
        <ellipse cx="0" cy="-18" rx="24.5" ry="5.5" fill="#2A2B36" stroke="#100F17" strokeWidth="1.4" />
        {/* Creamy steaming oats simmering inside */}
        <ellipse cx="0" cy="-17.5" rx="19.5" ry="3.8" fill="#D9C396" />
        <circle cx="-6" cy="-17.5" r="2.1" fill="#F2E2BD" opacity="0.82" />
        <circle cx="8" cy="-17.2" r="1.8" fill="#F2E2BD" opacity="0.72" />
        {/* Warm orange fire reflection hugging cauldron bottom */}
        <path
          d="M-19,11 C-10,20 10,20 19,11"
          fill="none"
          stroke="#FFD26E"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity={glowOp}
        />
      </g>

      {/* Tiny crisp SVG popping sparks climbing up the chimney flue */}
      <g pointerEvents="none">
        {[
          { x: -16, phase: 0.0, r: 1.8 },
          { x: 10, phase: 1.7, r: 1.5 },
          { x: -4, phase: 3.1, r: 2.0 },
          { x: 20, phase: 4.4, r: 1.4 },
          { x: -24, phase: 5.2, r: 1.6 },
        ].map((sp, idx) => {
          const cycle = (sparkPhase * 0.45 + sp.phase) % 1;
          const sy = 26 - cycle * 112;
          const sx = sp.x + Math.sin(cycle * Math.PI * 3 + idx) * 6;
          return (
            <circle
              key={idx}
              cx={sx.toFixed(1)}
              cy={sy.toFixed(1)}
              r={sp.r * (1 - cycle * 0.45)}
              fill={idx % 2 === 0 ? "#FFE480" : "#FF8C36"}
              opacity={((1 - cycle) * Math.min(1, fireFlicker)).toFixed(2)}
            />
          );
        })}
      </g>
    </g>
  );
};

export const LacedCurtainPanel: React.FC<{
  side: "left" | "right";
  swayDeg?: number;
}> = ({ side, swayDeg = 0 }) => {
  const dir = side === "left" ? 1 : -1;
  return (
    <g transform={`rotate(${(swayDeg * dir * 0.55).toFixed(2)}, 0, 0)`}>
      {/* Gathered ivory lace curtain body */}
      <path
        d={`M0,0 C${dir * 24},0 ${dir * 38},4 ${dir * 42},22 C${dir * 34},64 ${dir * 20},90 ${dir * 16},110 C${dir * 26},134 ${dir * 34},164 ${dir * 38},196 Q${dir * 18},204 0,196 Z`}
        fill="#EFE6D3"
        fillOpacity="0.86"
        stroke="#8C7E66"
        strokeWidth="1"
      />
      {/* Delicate scalloped eyelet lace trim */}
      <path
        d={`M${dir * 40},22 C${dir * 32},64 ${dir * 18},90 ${dir * 14},110 C${dir * 24},134 ${dir * 32},164 ${dir * 36},196`}
        fill="none"
        stroke="#FFFDF5"
        strokeWidth="2.1"
        strokeDasharray="3 4"
        opacity="0.92"
      />
      {/* Soft linen fold lines */}
      <path
        d={`M${dir * 10},6 C${dir * 12},72 ${dir * 8},124 ${dir * 12},192 M${dir * 24},8 C${dir * 22},66 ${dir * 14},94 ${dir * 24},188`}
        fill="none"
        stroke="#C2B397"
        strokeWidth="1"
        opacity="0.6"
      />
      {/* Russet ribbon tieback */}
      <path
        d={`M${dir * 1},106 Q${dir * 10},112 ${dir * 18},109`}
        fill="none"
        stroke="#A34F36"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </g>
  );
};

export const FlutteringLaundryLine: React.FC<{
  wavePhase?: number;
}> = ({ wavePhase = 0 }) => {
  const garments = [
    { x: 26, w: 18, h: 24, col: "#E8E2D4", type: "shirt" },
    { x: 56, w: 20, h: 28, col: "#7A94A6", type: "cloth" },
    { x: 88, w: 16, h: 22, col: "#D49B6E", type: "shirt" },
    { x: 118, w: 22, h: 26, col: "#C97A6E", type: "cloth" },
    { x: 150, w: 16, h: 20, col: "#EBE5D8", type: "sheet" },
  ];
  return (
    <g>
      <path d="M0,2 Q92,22 184,0" fill="none" stroke="#36281E" strokeWidth="1.2" />
      {garments.map((g, idx) => {
        const yOnLine = 2 + Math.sin((g.x / 184) * Math.PI) * 14;
        const swing = Math.sin(wavePhase * 2 + idx * 1.15) * 6.5;
        return (
          <g key={idx} transform={`translate(${g.x}, ${yOnLine.toFixed(1)}) rotate(${swing.toFixed(1)})`}>
            <path
              d={
                g.type === "shirt"
                  ? `M${-g.w / 2},0 L${g.w / 2},0 L${g.w / 2 + 4},7 L${g.w / 2},10 L${g.w / 2 - 2},${g.h} L${-g.w / 2 + 2},${g.h} L${-g.w / 2},10 L${-g.w / 2 - 4},7 Z`
                  : `M${-g.w / 2},0 L${g.w / 2},0 L${g.w / 2 + 2},${g.h} Q0,${g.h + 3} ${-g.w / 2 - 2},${g.h} Z`
              }
              fill={g.col}
              stroke="#3B312B"
              strokeWidth="0.65"
            />
            <rect x={-g.w / 2 + 2} y="-2.2" width="2.2" height="3.2" fill="#5E4028" />
            <rect x={g.w / 2 - 4.2} y="-2.2" width="2.2" height="3.2" fill="#5E4028" />
          </g>
        );
      })}
    </g>
  );
};

export const WoodenStirringLadleProp: React.FC<{
  length?: number;
  rotateDeg?: number;
  showBowl?: boolean;
  scale?: number;
}> = ({ length = 54, rotateDeg = 0, showBowl = true, scale = 1 }) => {
  const safeLen = Math.max(20, length);
  return (
    <g transform={`rotate(${rotateDeg}) scale(${scale})`}>
      {/* Tapered hand-carved wooden shaft originating behind gripping palm (-9px overhang) */}
      <path
        d={`M-9,-2.5 L${safeLen.toFixed(1)},-1.8 L${safeLen.toFixed(1)},1.8 L-9,2.5 C-11.2,2.2 -11.2,-2.2 -9,-2.5 Z`}
        fill="#966134"
        stroke="#2E180A"
        strokeWidth="0.95"
      />
      {/* Warm firelit top grain highlight along handle */}
      <line
        x1="-7.5"
        y1="-1.1"
        x2={(safeLen - 3).toFixed(1)}
        y2="-0.75"
        stroke="#D49A64"
        strokeWidth="0.85"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Rounded hanging knob at handle butt end */}
      <circle cx="-9.5" cy="0" r="2.6" fill="#7D4E28" stroke="#2E180A" strokeWidth="0.9" />
      {/* Carved deep ladle bowl (hidden when submerged behind cauldron front lip) */}
      {showBowl && (
        <g transform={`translate(${(safeLen + 5).toFixed(1)}, 0)`}>
          <ellipse cx="0" cy="0" rx="8.2" ry="4.9" fill="#A66D3E" stroke="#2E180A" strokeWidth="0.95" />
          <ellipse cx="0.6" cy="-0.4" rx="5.2" ry="2.6" fill="#633A1A" opacity="0.75" />
          <path d="M-4,-2.4 Q1,-4 5.2,-1.6" fill="none" stroke="#DFAC78" strokeWidth="0.8" opacity="0.65" />
        </g>
      )}
    </g>
  );
};

