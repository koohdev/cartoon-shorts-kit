import React from "react";
import { BroadleafArenaTree } from "./Shot0ArenaTrees";
import { CapitolSkyscraper25D } from "./Realistic25DArchitecture";

export const TributeQuartersBackdrop: React.FC<{ idPrefix: string; doorOpenT?: number }> = ({ idPrefix, doorOpenT = 0.72 }) => (
  <g>
    <defs>
      <linearGradient id={`${idPrefix}-q-wall`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#302B3B" />
        <stop offset="65%" stopColor="#1E1A26" />
        <stop offset="100%" stopColor="#121017" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-q-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#120F2C" />
        <stop offset="56%" stopColor="#3B2457" />
        <stop offset="100%" stopColor="#B86E5C" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-q-floor`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#342830" />
        <stop offset="100%" stopColor="#171217" />
      </linearGradient>
    </defs>
    {/* Back wall */}
    <rect x="-120" y="-40" width="940" height="316" fill={`url(#${idPrefix}-q-wall)`} />
    {/* Angled 2.5D side walls & coffered ceiling cornice */}
    <polygon points="-120,-40 24,22 24,264 -120,310" fill="#191620" stroke="#0E0C12" strokeWidth="1.4" />
    <polygon points="806,-40 662,22 662,264 806,310" fill="#16131C" stroke="#0E0C12" strokeWidth="1.4" />
    <rect x="24" y="16" width="638" height="10" fill="#4A3E2F" stroke="#18130E" strokeWidth="1.2" />
    {/* Classic framed wall wainscoting panels */}
    {[486, 566].map((px) => (
      <g key={px}>
        <rect x={px} y="74" width="62" height="114" fill="none" stroke="#463E52" strokeWidth="2.2" />
        <rect x={px + 6} y="80" width="50" height="102" fill="none" stroke="#302A3A" strokeWidth="1.1" />
        <rect x={px} y="204" width="62" height="44" fill="none" stroke="#52412E" strokeWidth="1.8" />
      </g>
    ))}
    {/* Warm brass wall sconce balancing the tall window on the left */}
    <g transform="translate(557, 128)">
      <circle cy="-8" r="24" fill="#FFD37A" opacity="0.14" />
      <rect x="-4" y="0" width="8" height="14" rx="1.5" fill="#9E7C40" stroke="#2B210B" strokeWidth="1" />
      <path d="M-8,-12 L8,-12 L5,0 L-5,0 Z" fill="#FFF0C4" stroke="#6E5423" strokeWidth="1" />
    </g>
    {/* Deep recessed tall Capitol window showing realistic 2.5D dusk skyscrapers */}
    <g transform="translate(46, 46)">
      <clipPath id={`${idPrefix}-q-wclip`}>
        <rect x="0" y="0" width="136" height="186" />
      </clipPath>
      {/* Window jamb thickness */}
      <rect x="-6" y="-6" width="148" height="198" fill="#181412" stroke="#7A6242" strokeWidth="4" />
      <g clipPath={`url(#${idPrefix}-q-wclip)`}>
        <rect x="0" y="0" width="136" height="186" fill={`url(#${idPrefix}-q-sky)`} />
        <CapitolSkyscraper25D x={8} y={62} w={36} h={126} sideW={10} baseColor="#2E224F" sideColor="#19112E" accentColor="#FF6BC4" seed={2} spire />
        <CapitolSkyscraper25D x={52} y={36} w={42} h={152} sideW={12} baseColor="#203159" sideColor="#121C36" accentColor="#4CE8FF" seed={5} spire />
        <CapitolSkyscraper25D x={100} y={76} w={36} h={112} sideW={10} baseColor="#382552" sideColor="#1D122C" accentColor="#FFE070" seed={8} />
        {/* Glass reflection streaks */}
        <polygon points="16,0 38,0 6,186 -12,186" fill="#FFFFFF" opacity="0.14" />
        <polygon points="74,0 84,0 50,186 42,186" fill="#FFFFFF" opacity="0.09" />
      </g>
      <line x1="68" y1="0" x2="68" y2="186" stroke="#5E4D36" strokeWidth="4" />
      <line x1="0" y1="62" x2="136" y2="62" stroke="#5E4D36" strokeWidth="3.2" />
      <line x1="0" y1="126" x2="136" y2="126" stroke="#5E4D36" strokeWidth="3.2" />
      <polygon points="-8,186 144,186 150,194 -14,194" fill="#6E5A3E" stroke="#1E1710" strokeWidth="1.2" />
    </g>
    {/* Heavy oak doorway with brass hinges & glowing receding hallway perspective */}
    <rect x="274" y="72" width="138" height="202" fill="#18120F" stroke="#9E7C40" strokeWidth="5.5" />
    <rect x="282" y="80" width="122" height="188" fill="#2E2219" />
    <polygon points="282,80 343,120 343,238 282,268" fill="#231912" />
    <polygon points="404,80 343,120 343,238 404,268" fill="#1D150F" />
    <rect x="330" y="120" width="26" height="118" fill="#3B2B1F" opacity="0.55" />
    {/* Soft overhead hallway sconce strip recessed at top of ceiling, NOT floating on door */}
    <polygon points="326,80 360,80 354,96 332,96" fill="#FFE3A3" opacity="0.4" />
    {/* Hinged swinging oak door with raised wood panels */}
    <g>
      <polygon
        points={`284,82 ${(284 + 66 * (1 - doorOpenT * 0.68)).toFixed(1)},${(82 + doorOpenT * 10).toFixed(1)} ${(284 + 66 * (1 - doorOpenT * 0.68)).toFixed(1)},268 284,268`}
        fill="#4D3220"
        stroke="#1A100A"
        strokeWidth="2"
      />
      <line
        x1={(284 + 14 * (1 - doorOpenT * 0.68)).toFixed(1)}
        y1="96"
        x2={(284 + 14 * (1 - doorOpenT * 0.68)).toFixed(1)}
        y2="254"
        stroke="#2E1C11"
        strokeWidth="1.4"
      />
    </g>
    <circle cx={(284 + 52 * (1 - doorOpenT * 0.68)).toFixed(1)} cy="184" r="4" fill="#E3B34C" />
    {/* Baseboard & perspective polished floor with window moonlight + warm hallway spill */}
    <rect x="-120" y="258" width="926" height="14" fill="#4A3B2A" stroke="#1A140E" strokeWidth="1.4" />
    <polygon points="-120,270 806,270 860,396 -174,396" fill={`url(#${idPrefix}-q-floor)`} stroke="#120E14" strokeWidth="1.6" />
    <polygon points="46,270 182,270 144,396 -24,396" fill="#70A8E0" opacity="0.1" pointerEvents="none" />
    <polygon points="282,270 404,270 462,396 226,396" fill="#FFCA70" opacity="0.16" pointerEvents="none" />
  </g>
);

export const TrainingGymBackdrop: React.FC<{ idPrefix: string }> = ({ idPrefix }) => (
  <g>
    <defs>
      <linearGradient id={`${idPrefix}-gym-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#62AEE6" />
        <stop offset="68%" stopColor="#B8E0F7" />
        <stop offset="100%" stopColor="#E6F4FC" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-gym-floor`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#827D75" />
        <stop offset="56%" stopColor="#5C5852" />
        <stop offset="100%" stopColor="#383532" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-gym-beam`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFF8DC" stopOpacity="0" />
        <stop offset="18%" stopColor="#FFF8DC" stopOpacity="0.16" />
        <stop offset="78%" stopColor="#FFF8DC" stopOpacity="0.1" />
        <stop offset="100%" stopColor="#FFF8DC" stopOpacity="0" />
      </linearGradient>
    </defs>
    {/* Back stone wall & receding 2.5D angled side walls */}
    <rect x="-120" y="-40" width="940" height="300" fill="#B5AFA6" />
    <polygon points="-120,-40 22,18 22,258 -120,308" fill="#8C867E" stroke="#4D4842" strokeWidth="1.4" />
    <polygon points="806,-40 664,18 664,258 806,308" fill="#807B73" stroke="#4D4842" strokeWidth="1.4" />
    {/* Exposed steel ceiling trusses connected to continuous horizontal lower chord */}
    <rect x="-20" y="-6" width="726" height="14" fill="#464A52" stroke="#1E2024" strokeWidth="1.4" />
    <rect x="-20" y="20" width="726" height="5" fill="#3B3E45" stroke="#1E2024" strokeWidth="1" opacity="0.82" />
    {[72, 160, 248, 336, 424, 512, 600].map((tx) => (
      <g key={tx} stroke="#363940" strokeWidth="2.4" opacity="0.72">
        <line x1={tx} y1="8" x2={tx - 24} y2="21" />
        <line x1={tx} y1="8" x2={tx + 24} y2="21" />
      </g>
    ))}
    {/* High sunlit recessed arched Academy windows with mullions, glass sheen, hills & canonical Scene 0 BroadleafArenaTrees */}
    {[76, 254, 432].map((wx, i) => (
      <g key={wx}>
        <clipPath id={`${idPrefix}-win-clip-${i}`}>
          <path d={`M${wx},206 L${wx},82 A64,54 0 0,1 ${wx + 128},82 L${wx + 128},206 Z`} />
        </clipPath>
        {/* Outer recessed stone arch reveal */}
        <path d={`M${wx - 6},208 L${wx - 6},82 A70,60 0 0,1 ${wx + 134},82 L${wx + 134},208 Z`} fill="#6E6962" stroke="#3D3934" strokeWidth="1.5" />
        <g clipPath={`url(#${idPrefix}-win-clip-${i})`}>
          <rect x={wx} y="20" width="128" height="186" fill={`url(#${idPrefix}-gym-sky)`} />
          {/* Rolling sunlit distant hill behind trees */}
          <path d={`M${wx - 10},176 Q${wx + 42},144 ${wx + 86},166 Q${wx + 114},148 ${wx + 140},172 L${wx + 140},210 L${wx - 10},210 Z`} fill="#7EA67B" opacity="0.72" />
          <BroadleafArenaTree x={wx + 34} y={196} r={34} seed={i + 5} />
          <BroadleafArenaTree x={wx + 98} y={202} r={30} seed={i + 12} />
          {/* Subtle crisp glass sheen */}
          <polygon points={`${wx + 18},22 ${wx + 38},22 ${wx + 4},206 ${wx - 12},206`} fill="#FFFFFF" opacity="0.18" />
          <polygon points={`${wx + 86},22 ${wx + 96},22 ${wx + 60},206 ${wx + 50},206`} fill="#FFFFFF" opacity="0.12" />
        </g>
        <path d={`M${wx},206 L${wx},82 A64,54 0 0,1 ${wx + 128},82 L${wx + 128},206 Z`} fill="none" stroke="#4D4842" strokeWidth="4" />
        <line x1={wx + 64} y1="28" x2={wx + 64} y2="206" stroke="#4D4842" strokeWidth="2.4" />
        <line x1={wx + 32} y1="42" x2={wx + 32} y2="206" stroke="#4D4842" strokeWidth="1.4" opacity="0.75" />
        <line x1={wx + 96} y1="42" x2={wx + 96} y2="206" stroke="#4D4842" strokeWidth="1.4" opacity="0.75" />
        <line x1={wx} y1="100" x2={wx + 128} y2="100" stroke="#4D4842" strokeWidth="2.2" />
        <line x1={wx} y1="152" x2={wx + 128} y2="152" stroke="#4D4842" strokeWidth="2.2" />
        {/* Projecting stone sill */}
        <polygon points={`${wx - 8},206 ${wx + 136},206 ${wx + 140},214 ${wx - 12},214`} fill="#CFC8BE" stroke="#3D3833" strokeWidth="1.2" />
      </g>
    ))}
    {/* Volumetric slanted sunbeam shafts fading softly from the window arches down to the floor */}
    <polygon points="86,42 198,42 318,382 140,382" fill={`url(#${idPrefix}-gym-beam)`} pointerEvents="none" />
    <polygon points="264,42 376,42 522,382 338,382" fill={`url(#${idPrefix}-gym-beam)`} pointerEvents="none" />
    {/* Perspective concrete training floor & tile grid */}
    <polygon points="-120,256 806,256 860,396 -174,396" fill={`url(#${idPrefix}-gym-floor)`} stroke="#2B2926" strokeWidth="1.6" />
    {[0.25, 0.52, 0.78].map((t) => {
      const py = 256 + t * 140;
      return <line key={t} x1={-120 - t * 40} y1={py} x2={806 + t * 40} y2={py} stroke="#262321" strokeWidth="1" opacity="0.28" />;
    })}
    <polygon points="44,296 226,296 246,344 24,344" fill="#3B4D5E" stroke="#1E2833" strokeWidth="1.4" opacity="0.9" />
    {/* Wooden weapon rack */}
    <g transform="translate(592, 232)">
      <rect x="-42" y="20" width="84" height="8" fill="#4A3220" stroke="#1A110A" strokeWidth="1.2" />
      <rect x="-36" y="-44" width="6" height="68" fill="#593D27" />
      <rect x="30" y="-44" width="6" height="68" fill="#593D27" />
      <line x1="-38" y1="-26" x2="38" y2="-26" stroke="#3B281A" strokeWidth="5" />
      {[-22, -6, 10, 26].map((sx) => (
        <line key={sx} x1={sx} y1="-58" x2={sx} y2="20" stroke="#9AA5B4" strokeWidth="2.8" strokeLinecap="round" />
      ))}
    </g>
    {/* Knotted climbing rope positioned cleanly to left edge away from sparring tribute */}
    <g transform="translate(86, 0)">
      <line x1="0" y1="0" x2="0" y2="294" stroke="#B59362" strokeWidth="6.5" />
      {[84, 134, 184, 234].map((ky) => (
        <ellipse key={ky} cx="0" cy={ky} rx="6" ry="5" fill="#9E7C4D" stroke="#4D391D" strokeWidth="1" />
      ))}
    </g>
  </g>
);

export const CopperWireBenchProp: React.FC<{ x: number; y: number; sparkOn?: boolean }> = ({ x, y, sparkOn = true }) => (
  <g transform={`translate(${x}, ${y})`}>
    <ellipse cx="0" cy="48" rx="78" ry="8" fill="#181615" opacity="0.45" />
    <rect x="-74" y="-4" width="148" height="10" rx="1.5" fill="#6E4E34" stroke="#26190F" strokeWidth="1.5" />
    <rect x="-64" y="6" width="10" height="42" fill="#473220" stroke="#1E140C" strokeWidth="1.2" />
    <rect x="54" y="6" width="10" height="42" fill="#473220" stroke="#1E140C" strokeWidth="1.2" />
    <ellipse cx="-26" cy="-14" rx="14" ry="9" fill="#9E784B" stroke="#42301C" strokeWidth="1.2" />
    <path d="M-16,-14 Q6,-28 24,-12 Q36,-4 44,-14" fill="none" stroke="#D97A38" strokeWidth="2.4" />
    <rect x="34" y="-22" width="18" height="16" rx="2" fill="#3B4350" stroke="#151920" strokeWidth="1.1" />
    {sparkOn && (
      <g pointerEvents="none">
        <circle cx="8" cy="-22" r="8" fill="#5CE1FF" opacity="0.34" />
        <path d="M4,-24 L10,-20 L6,-17 L13,-14" fill="none" stroke="#C9F7FF" strokeWidth="1.6" />
      </g>
    )}
  </g>
);

export const ArenaPipeDiagramProp: React.FC<{ x: number; y: number; pulse?: number }> = ({ x, y, pulse = 0 }) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect x="-78" y="-56" width="156" height="112" rx="4" fill="#ECE2C6" stroke="#4A3E2D" strokeWidth="2.5" />
    <rect x="-68" y="-46" width="136" height="92" fill="none" stroke="#7A6B52" strokeWidth="1" strokeDasharray="4 3" />
    <path d="M-54,18 L-10,18 L-10,-16 L40,-16" fill="none" stroke="#2D3B4E" strokeWidth="4" />
    <circle cx="-10" cy="-16" r="18" fill="none" stroke="#C92E3A" strokeWidth="2.4" opacity={(0.65 + Math.sin(pulse) * 0.3).toFixed(2)} />
    <rect x="28" y="-28" width="28" height="24" rx="2" fill="#5B7894" stroke="#1E2B38" strokeWidth="1.5" />
    <text x="0" y="38" textAnchor="middle" fill="#3B3124" fontSize="8" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">SUB-A WATER TANK</text>
  </g>
);

export const SecurityWallCamProp: React.FC<{ x: number; y: number; sweepDeg?: number }> = ({ x, y, sweepDeg = 0 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${sweepDeg.toFixed(1)})`}>
    <rect x="-14" y="-8" width="28" height="14" rx="3" fill="#2E3540" stroke="#11141A" strokeWidth="1.2" />
    <circle cx="-14" cy="-1" r="4.5" fill="#181C22" stroke="#8C99AB" strokeWidth="1" />
    <circle cx="8" cy="-3" r="2.2" fill="#FF3B30" />
  </g>
);
