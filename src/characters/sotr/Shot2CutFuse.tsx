import React from "react";
import { type Shot2FrameState } from "../../logic/sotrShot2State";
import { BrassFlintStrikerProp, SunflowerBombProp } from "./props/SotrSharedProps";
import { DenseGrassBank, SotrTextureDefs } from "./props/SotrTextureDefs";

interface Shot2CutFuseProps {
  idPrefix: string;
  frame: Shot2FrameState;
  showSparks: boolean;
  silhouetteMode: boolean;
}

const SPARK_VECTORS = [
  { dx: -115, dy: -74, len: 24, ph: 0 },
  { dx: -82, dy: -112, len: 18, ph: 1 },
  { dx: 96, dy: -88, len: 28, ph: 2 },
  { dx: 128, dy: -32, len: 22, ph: 3 },
  { dx: -146, dy: 12, len: 19, ph: 4 },
  { dx: 74, dy: -124, len: 16, ph: 5 },
  { dx: -64, dy: 64, len: 14, ph: 6 },
  { dx: 108, dy: 48, len: 20, ph: 7 },
  { dx: 24, dy: -136, len: 25, ph: 8 },
  { dx: -122, dy: -28, len: 22, ph: 9 },
  { dx: 148, dy: -66, len: 19, ph: 10 },
  { dx: -38, dy: -98, len: 21, ph: 11 },
];

/**
 * Shot 2 · Cut 1 (00:05.0 - 00:06.7):
 * Macro close-up of young Haymitch's soot-streaked hands striking the brass flint striker
 * to ignite Ampert's sunflower bomb & copper fuse tucked beside the hidden Sub-A steel hatch,
 * surrounded by textured damp soil, pebbles, velvety moss pillows & lush arena grasses.
 */
export const Shot2CutFuseBack: React.FC<{ idPrefix: string; frame: Shot2FrameState }> = ({
  idPrefix,
  frame,
}) => (
  <g>
    <SotrTextureDefs idPrefix={idPrefix} />
    <defs>
      <radialGradient id={`${idPrefix}-earth-glow`} cx="50%" cy="54%" r="65%">
        <stop offset="0%" stopColor="#7A3C19" stopOpacity={String(0.5 + frame.sparkBurst * 0.42)} />
        <stop offset="48%" stopColor="#261C18" />
        <stop offset="100%" stopColor="#0D0F13" />
      </radialGradient>
    </defs>

    {/* Deep damp subterranean soil ground with rich grit & pebble texture */}
    <rect width="686" height="386" fill={`url(#${idPrefix}-earth-glow)`} />
    <rect width="686" height="386" fill={`url(#${idPrefix}-tex-soil)`} />
    <rect width="686" height="386" fill={`url(#${idPrefix}-tex-canopy)`} opacity="0.45" />

    {/* Edge of riveted Sub-A steel hatch (visual continuity link to Shot 1!) */}
    <g transform="translate(-28, 224) rotate(-8)">
      <rect x="0" y="0" width="236" height="170" rx="8" fill="#25303F" stroke="#0C1118" strokeWidth="2" />
      <rect x="10" y="10" width="216" height="150" rx="4" fill="#324154" stroke="#18222F" strokeWidth="1.4" />
      <rect x="10" y="10" width="216" height="150" rx="4" fill={`url(#${idPrefix}-tex-cliff)`} opacity="0.32" />
      <rect x="18" y="18" width="16" height="134" fill="#DFA230" opacity="0.52" />
      {[28, 80, 132, 184].map((rx) => (
        <circle key={rx} cx={rx} cy="24" r="3.4" fill="#7D92A8" stroke="#141C26" strokeWidth="1" />
      ))}
      <text x="116" y="88" fill="#C9A86A" fontSize="13" fontWeight="800" opacity="0.58" letterSpacing="2">
        SUB-A
      </text>
    </g>

    {/* Thick gnarled textured forest root & overhanging mossy bank */}
    <path d="M-10,126 C92,150 180,104 274,116 C356,126 420,86 520,92 C600,96 654,68 700,82 L700,0 L-10,0 Z" fill="#171E19" stroke="#090D0B" strokeWidth="2" />
    <path d="M-10,126 C92,150 180,104 274,116 C356,126 420,86 520,92 C600,96 654,68 700,82 L700,0 L-10,0 Z" fill={`url(#${idPrefix}-tex-bark)`} opacity="0.65" />
    <path d="M52,138 C110,126 170,118 220,130" fill="none" stroke="#3F5C38" strokeWidth="10" strokeLinecap="round" opacity="0.55" />

    {/* Lush textured green forest moss pillows around bomb & hatch */}
    {[
      [186, 260, 56, 19],
      [284, 274, 68, 22],
      [448, 258, 60, 19],
      [548, 272, 74, 23],
      [626, 246, 52, 16],
    ].map(([mx, my, rx, ry], i) => (
      <g key={i}>
        <ellipse cx={mx} cy={my} rx={rx} ry={ry} fill="#1D3320" />
        <ellipse cx={mx - 4} cy={my - 4} rx={rx * 0.78} ry={ry * 0.66} fill="#365E35" opacity="0.78" />
        <ellipse cx={mx - 4} cy={my - 4} rx={rx * 0.78} ry={ry * 0.66} fill={`url(#${idPrefix}-tex-moss)`} />
      </g>
    ))}

    {/* Scattered earthy pebbles, twigs & dry arena leaves */}
    {[
      [126, 196, 8, 5], [408, 178, 9, 4], [520, 198, 7, 4], [596, 304, 11, 5],
      [352, 314, 8, 4], [478, 308, 10, 5], [642, 168, 8, 4],
    ].map(([px, py, rx, ry], i) => (
      <ellipse key={i} cx={px} cy={py} rx={rx} ry={ry} fill={i % 2 === 0 ? "#4D453B" : "#38342E"} stroke="#120F0D" strokeWidth="0.9" />
    ))}

    {/* Dense wild grass & tiny toxic wildflowers tucked behind bomb & along right earth bank */}
    <DenseGrassBank
      yBase={262}
      xStart={120}
      xEnd={684}
      count={44}
      maxHeight={38}
      swayOffset={frame.tick * 0.35}
      palette={["#162F1C", "#2A542C", "#4F8542"]}
      includeWildflowers
      seed={11}
    />
    <DenseGrassBank
      yBase={128}
      xStart={2}
      xEnd={686}
      count={30}
      maxHeight={20}
      swayOffset={frame.tick * 0.28}
      palette={["#182E1E", "#2C522E", "#46753B"]}
      seed={23}
    />

    {/* Ampert's sunflower bomb recessed neatly beside the hatch */}
    <g transform="translate(226, 240)">
      <SunflowerBombProp
        idPrefix={`${idPrefix}-bomb`}
        fuseBurn={frame.fuseBurnProgress}
        sparkBurst={frame.sparkBurst}
        scale={1.48}
      />
    </g>

    {/* Trailing braided copper fuse line leading straight toward striker point */}
    <path
      d="M312,226 C352,216 376,226 408,218 C436,210 468,220 518,236 C562,250 618,242 666,262"
      fill="none"
      stroke="#1A0F0A"
      strokeWidth="9"
      strokeLinecap="round"
    />
    <path
      d="M312,226 C352,216 376,226 408,218 C436,210 468,220 518,236 C562,250 618,242 666,262"
      fill="none"
      stroke="#D4783F"
      strokeWidth="5.4"
      strokeLinecap="round"
    />
    <path
      d="M312,226 C352,216 376,226 408,218 C436,210 468,220 518,236"
      fill="none"
      stroke="#FFD199"
      strokeWidth="1.6"
      strokeDasharray="6 6"
    />
  </g>
);

export const Shot2CutFuseFront: React.FC<Shot2CutFuseProps> = ({
  idPrefix,
  frame,
  showSparks,
  silhouetteMode,
}) => {
  const strikeY = -28 + frame.strikerDown * 28;
  const heroFilter = silhouetteMode ? `url(#${idPrefix}-hero-sil)` : undefined;

  return (
    <g>
      <g filter={heroFilter}>
        {/* Left tapered forearm, rolled sleeve & hand steadying flint stone */}
        <g transform="translate(278, 136)">
          <path d="M-142,-78 C-112,-34 -68,14 -16,42 L-30,68 C-90,34 -138,-8 -166,-44 Z" fill="#2A2F2B" stroke="#101312" strokeWidth="1.5" />
          <path d="M-24,38 L-8,46 L-22,74 L-38,64 Z" fill="#464E47" stroke="#101312" strokeWidth="1.2" />
          {/* Sculpted left hand steadying stone base */}
          <path d="M-12,44 L36,54 C48,57 52,70 42,76 L14,76 C2,74 -12,68 -20,62 Z" fill="#D49B72" stroke="#2B1C14" strokeWidth="1.4" />
          <path d="M10,54 L36,60 M8,63 L34,69" stroke="#8C593D" strokeWidth="1.3" strokeLinecap="round" />
        </g>

        {/* Brass Flint Striker right at fuse ignition point */}
        <g transform="translate(336, 214)">
          <BrassFlintStrikerProp
            idPrefix={`${idPrefix}-fuse-flint`}
            tapOffset={frame.strikerDown * 3}
            scale={1.85}
            rotateDeg={-12}
          />
        </g>

        {/* Right tapered forearm & clenched hand driving steel striker sharply */}
        <g transform={`translate(402, ${142 + strikeY}) rotate(${-10 + frame.strikerDown * 18})`}>
          <path d="M214,-66 C168,-34 92,4 22,28 L6,0 C74,-28 144,-66 196,-102 Z" fill="#3B312C" stroke="#100D0B" strokeWidth="1.5" />
          {/* Rolled cuff collar */}
          <path d="M26,28 L8,35 L-6,8 L12,0 Z" fill="#544740" stroke="#100D0B" strokeWidth="1.2" />
          {/* Warm orange blast rim light along underside of Haymitch's arm */}
          <path d="M174,-42 C122,-12 72,12 22,28" fill="none" stroke="#FFAA4D" strokeWidth="2.6" opacity="0.82" strokeLinecap="round" />
          {/* Flat forged steel fire-steel rod */}
          <rect x="-52" y="34" width="46" height="9.5" rx="3" fill="#C4D4E6" stroke="#1A222C" strokeWidth="1.4" transform="rotate(-14 -28 38)" />
          {/* Clenched fingers gripping rod */}
          <path d="M8,16 C-8,12 -28,16 -30,30 C-32,44 -14,50 4,44 C14,40 16,24 8,16 Z" fill="#E3AD82" stroke="#2B1C14" strokeWidth="1.4" />
          <path d="M-18,22 L-14,42 M-8,20 L-4,42 M2,22 L4,40" stroke="#9C6344" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      </g>

      {/* Explosive orange & white-hot flint spark burst */}
      {showSparks && (
        <g transform="translate(338, 212)" pointerEvents="none">
          <circle r={12 + frame.sparkBurst * 26} fill="#FF8C24" opacity={(0.28 + frame.sparkBurst * 0.42).toFixed(2)} />
          <circle r={5 + frame.sparkBurst * 10} fill="#FFF6C4" opacity={(0.55 + frame.sparkBurst * 0.45).toFixed(2)} />
          {SPARK_VECTORS.map((s, idx) => {
            const p = ((frame.tick + s.ph) % 5) / 5;
            const scale = (0.45 + frame.sparkBurst * 0.72) * (0.5 + p * 0.65);
            const x1 = s.dx * p * scale;
            const y1 = s.dy * p * scale + p * p * 34;
            const x2 = x1 + (s.dx / 120) * s.len;
            const y2 = y1 + (s.dy / 120) * s.len;
            return (
              <line
                key={idx}
                x1={x1.toFixed(1)}
                y1={y1.toFixed(1)}
                x2={x2.toFixed(1)}
                y2={y2.toFixed(1)}
                stroke={idx % 3 === 0 ? "#FFFFFF" : idx % 2 === 0 ? "#FFE278" : "#FF7B1C"}
                strokeWidth={idx % 2 === 0 ? "3" : "2"}
                strokeLinecap="round"
                opacity={(1 - p * 0.68).toFixed(2)}
              />
            );
          })}
        </g>
      )}
    </g>
  );
};
