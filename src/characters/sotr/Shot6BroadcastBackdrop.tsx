import React from "react";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { type Shot6FrameState } from "../../logic/sotrShot6State";
import { CAPITOL_ELITE_DEFS } from "./sotrCapitolCast";

interface Shot6BroadcastBackdropProps {
  idPrefix: string;
  frame: Shot6FrameState;
  showElites: boolean;
}

const StaticEliteRig = React.memo<{
  defIdx: number;
  side: "left" | "right";
  idPrefix: string;
  scale: number;
  eyeState: "neutral" | "squint" | "wide" | "angry";
  mouthShape: "closed" | "small" | "open" | "wide" | "ooh";
  headTiltDeg: number;
  useGlasses?: boolean;
}>(({ defIdx, side, idPrefix, scale, eyeState, mouthShape, headTiltDeg, useGlasses = false }) => {
  const baseDef = CAPITOL_ELITE_DEFS[defIdx];
  const def = useGlasses
    ? { ...baseDef, anatomy: { ...baseDef.anatomy, accessories: ["glasses" as const] } }
    : baseDef;
  return (
    <CharacterRig
      characterId="beetee"
      definitionOverride={def}
      pose="center"
      side={side}
      x={0}
      y={0}
      scale={scale}
      animate={false}
      idPrefix={idPrefix}
      frameOverride={{
        ...NEUTRAL_CUTOUT_FRAME,
        eyeState,
        mouthShape,
        headTiltDeg,
      }}
    />
  );
});
StaticEliteRig.displayName = "StaticEliteRig";

/**
 * Per-seat bespoke Capitol face/head adornment so every left & right balcony NPC reads
 * unmistakably distinct even at wide broadcast hall distance.
 */
const EliteFaceAccessory: React.FC<{ defIdx: number; scale: number }> = ({ defIdx, scale }) => {
  const headY = -66 * scale;
  const s = scale * 1.1;
  switch (defIdx) {
    case 0: // Plum Senator — gilded monocle + chain + beauty mark
      return (
        <g transform={`translate(0, ${headY}) scale(${s})`}>
          <circle cx="8" cy="-18" r="7" fill="#D6F0FF" fillOpacity="0.22" stroke="#FFE28F" strokeWidth="1.8" />
          <path d="M14,-15 Q19,-2 15,12" fill="none" stroke="#F0C86E" strokeWidth="1.2" />
          <circle cx="-11" cy="-9" r="1.7" fill="#2A121C" />
        </g>
      );
    case 1: // Emerald Sponsor — tall turquoise feather fascinator
      return (
        <g transform={`translate(0, ${headY}) scale(${s})`}>
          <path d="M6,-34 Q20,-54 28,-46 Q20,-34 10,-32 Z" fill="#4CE0BE" stroke="#1B4F43" strokeWidth="1.2" />
          <circle cx="8" cy="-33" r="3.4" fill="#FFE696" stroke="#4D330C" strokeWidth="1" />
        </g>
      );
    case 2: // Crimson Patron — curled waxed handlebar mustache
      return (
        <g transform={`translate(0, ${headY}) scale(${s})`}>
          <path
            d="M-12,-7 Q-6,-13 0,-9 Q6,-13 12,-7 Q15,-11 17,-10 Q14,-4 7,-5 Q0,-7 -7,-5 Q-14,-4 -17,-10 Q-15,-11 -12,-7 Z"
            fill="#C7963E"
            stroke="#362208"
            strokeWidth="0.9"
          />
        </g>
      );
    case 3: // Obsidian Magistrate — stern arched monocle + gold high collar pin
      return (
        <g transform={`translate(0, ${headY}) scale(${s})`}>
          <circle cx="-8" cy="-18" r="6.8" fill="none" stroke="#E8C9FF" strokeWidth="1.7" />
          <circle cx="8" cy="-18" r="6.8" fill="none" stroke="#E8C9FF" strokeWidth="1.7" />
          <line x1="-1.2" y1="-18" x2="1.2" y2="-18" stroke="#E8C9FF" strokeWidth="1.5" />
          <polygon points="0,4 -4,12 0,16 4,12" fill="#B89EE8" stroke="#FFE696" strokeWidth="1" />
        </g>
      );
    case 4: // Coral Heiress — pearl drop earrings & blush cheeks
      return (
        <g transform={`translate(0, ${headY}) scale(${s})`}>
          <circle cx="-17" cy="-8" r="3.2" fill="#FFF7EB" stroke="#9E8A72" strokeWidth="0.8" />
          <circle cx="17" cy="-8" r="3.2" fill="#FFF7EB" stroke="#9E8A72" strokeWidth="0.8" />
          <ellipse cx="-11" cy="-10" rx="4.2" ry="2.2" fill="#FF7C7C" opacity="0.45" />
          <ellipse cx="11" cy="-10" rx="4.2" ry="2.2" fill="#FF7C7C" opacity="0.45" />
        </g>
      );
    case 5: // Gilded Financier — aristocratic top hat seated snugly on brow
      return (
        <g transform={`translate(0, ${headY}) scale(${s})`}>
          <rect x="-22" y="-31" width="44" height="5.5" rx="2" fill="#1C191A" stroke="#E8C56E" strokeWidth="1.2" />
          <rect x="-15" y="-48" width="30" height="18" rx="2" fill="#2A2424" stroke="#E8C56E" strokeWidth="1.2" />
          <rect x="-15" y="-35" width="30" height="3.5" fill="#D9A32A" />
        </g>
      );
    case 6: // Sapphire Guest — twin brass opera glasses held up
      return (
        <g transform={`translate(0, ${headY}) scale(${s})`}>
          <circle cx="-8" cy="-18" r="7" fill="#3B82B8" fillOpacity="0.65" stroke="#FFE28F" strokeWidth="2.1" />
          <circle cx="8" cy="-18" r="7" fill="#3B82B8" fillOpacity="0.65" stroke="#FFE28F" strokeWidth="2.1" />
          <line x1="-1" y1="-18" x2="1" y2="-18" stroke="#FFE28F" strokeWidth="2.4" />
          <line x1="15" y1="-16" x2="22" y2="-3" stroke="#FFE28F" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );
    case 7: // Orchid Socialite — jeweled crescent tiara
      return (
        <g transform={`translate(0, ${headY}) scale(${s})`}>
          <path d="M-15,-34 L-8,-45 L0,-37 L8,-45 L15,-34 Z" fill="#FFE696" stroke="#6E4B10" strokeWidth="1" />
          <circle cx="0" cy="-41" r="2.6" fill="#E87DD8" stroke="#FFFFFF" strokeWidth="0.7" />
        </g>
      );
    case 8: // Bronze Industrialist — thick copper handlebar mustache + monocle
      return (
        <g transform={`translate(0, ${headY}) scale(${s})`}>
          <path d="M-13,-7 Q-5,-14 0,-8 Q5,-14 13,-7 Q8,-3 0,-5 Q-8,-3 -13,-7 Z" fill="#9E4822" stroke="#361608" strokeWidth="0.9" />
          <circle cx="8" cy="-18" r="6.5" fill="#FFE8B5" fillOpacity="0.2" stroke="#F5C452" strokeWidth="1.6" />
        </g>
      );
    case 9: // Peacock Producer — dramatic cyan peacock feather plume
      return (
        <g transform={`translate(0, ${headY}) scale(${s})`}>
          <path d="M-6,-34 Q-24,-54 -30,-44 Q-18,-34 -8,-32 Z" fill="#20B2C4" stroke="#083B45" strokeWidth="1.2" />
          <circle cx="-22" cy="-44" r="3.4" fill="#FFE46E" stroke="#184C6E" strokeWidth="1.4" />
        </g>
      );
    case 10: // Amber Stylist — winged golden cat-eye glasses
      return (
        <g transform={`translate(0, ${headY}) scale(${s})`}>
          <polygon points="-16,-22 -2,-21 -3,-14 -14,-15" fill="#FFF0C4" fillOpacity="0.25" stroke="#FFE28F" strokeWidth="1.8" />
          <polygon points="16,-22 2,-21 3,-14 14,-15" fill="#FFF0C4" fillOpacity="0.25" stroke="#FFE28F" strokeWidth="1.8" />
          <line x1="-2" y1="-19" x2="2" y2="-19" stroke="#FFE28F" strokeWidth="1.6" />
          <line x1="-16" y1="-22" x2="-21" y2="-26" stroke="#FFE28F" strokeWidth="1.8" />
          <line x1="16" y1="-22" x2="21" y2="-26" stroke="#FFE28F" strokeWidth="1.8" />
        </g>
      );
    default: // Velvet Archivist — silver half-moon reading glasses
      return (
        <g transform={`translate(0, ${headY}) scale(${s})`}>
          <path d="M-14,-18 Q-8,-12 -2,-18" fill="none" stroke="#DCE0EB" strokeWidth="1.8" />
          <path d="M2,-18 Q8,-12 14,-18" fill="none" stroke="#DCE0EB" strokeWidth="1.8" />
          <line x1="-14" y1="-18" x2="14" y2="-18" stroke="#DCE0EB" strokeWidth="1.2" />
        </g>
      );
  }
};

const ELITE_EXPRESSIONS: ReadonlyArray<{
  eye: "neutral" | "squint" | "wide" | "angry";
  mouth: "closed" | "small" | "open" | "wide" | "ooh";
  tilt: number;
  fan: boolean;
  glasses?: boolean;
}> = [
  { eye: "wide", mouth: "ooh", tilt: -6, fan: false },
  { eye: "squint", mouth: "small", tilt: 5, fan: true },
  { eye: "angry", mouth: "closed", tilt: -4, fan: true },
  { eye: "angry", mouth: "open", tilt: 7, fan: false, glasses: false },
  { eye: "wide", mouth: "wide", tilt: -5, fan: true },
  { eye: "squint", mouth: "closed", tilt: 4, fan: false },
  { eye: "angry", mouth: "small", tilt: 6, fan: false },
  { eye: "neutral", mouth: "ooh", tilt: -7, fan: true },
  { eye: "wide", mouth: "open", tilt: 5, fan: false },
  { eye: "squint", mouth: "small", tilt: -6, fan: true },
  { eye: "neutral", mouth: "wide", tilt: 4, fan: true },
  { eye: "angry", mouth: "closed", tilt: -5, fan: false, glasses: true },
];

/**
 * Reusable pleated Capitol gala fan flickering subtly as elites whisper.
 */
const GalaFan: React.FC<{ x: number; y: number; color: string; openDeg: number }> = ({
  x,
  y,
  color,
  openDeg,
}) => (
  <g transform={`translate(${x}, ${y}) rotate(${openDeg})`}>
    <path d="M0,0 L-10,-8 A12,12 0 0,1 10,-8 Z" fill={color} stroke="#D9A842" strokeWidth="0.65" />
    <line x1="0" y1="0" x2="-5" y2="-10" stroke="#FFE49E" strokeWidth="0.4" opacity="0.65" />
    <line x1="0" y1="0" x2="0" y2="-11" stroke="#FFE49E" strokeWidth="0.4" opacity="0.65" />
    <line x1="0" y1="0" x2="5" y2="-10" stroke="#FFE49E" strokeWidth="0.4" opacity="0.65" />
  </g>
);

/**
 * Layer 4 — Grand Capitol live broadcast hall with crimson-burgundy velvet drapery,
 * fluted gold-capped marble columns, luminous gilded "50" sunburst crest + wide ribbon banner,
 * and ornate multi-tier gold-trimmed balconies packed with 12 distinct elites & expressions.
 */
export const Shot6BroadcastBackdrop: React.FC<Shot6BroadcastBackdropProps> = ({
  idPrefix,
  frame,
  showElites,
}) => {
  const balconies = [
    { side: "left" as const, x: 0, w: 178, y: 128, eliteXs: [34, 80, 128], scale: 0.34 },
    { side: "right" as const, x: 508, w: 178, y: 128, eliteXs: [558, 606, 652], scale: 0.34 },
    { side: "left" as const, x: 0, w: 162, y: 222, eliteXs: [38, 92, 140], scale: 0.38 },
    { side: "right" as const, x: 524, w: 162, y: 222, eliteXs: [546, 594, 648], scale: 0.38 },
  ];

  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-hall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B0A10" />
          <stop offset="48%" stopColor="#3B121D" />
          <stop offset="100%" stopColor="#17070B" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-velvet`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2E0A14" />
          <stop offset="28%" stopColor="#69182C" />
          <stop offset="52%" stopColor="#420F1C" />
          <stop offset="80%" stopColor="#701A30" />
          <stop offset="100%" stopColor="#260810" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF0B8" />
          <stop offset="45%" stopColor="#D9A32A" />
          <stop offset="100%" stopColor="#704910" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-marble`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4D423D" />
          <stop offset="35%" stopColor="#9E8E7E" />
          <stop offset="70%" stopColor="#786A5D" />
          <stop offset="100%" stopColor="#362E29" />
        </linearGradient>
        <radialGradient id={`${idPrefix}-crest-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE696" stopOpacity="0.46" />
          <stop offset="55%" stopColor="#C98A28" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#702818" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${idPrefix}-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#261015" />
          <stop offset="100%" stopColor="#0E0507" />
        </linearGradient>
      </defs>

      {/* Deep Burgundy Capitol Broadcast Hall Walls */}
      <rect width="686" height="386" fill={`url(#${idPrefix}-hall)`} />

      {/* Center Grand Velvet Stage Curtain Drapes framing President Snow */}
      <rect x="176" y="0" width="334" height="330" fill={`url(#${idPrefix}-velvet)`} />
      {[196, 224, 252, 280, 308, 378, 406, 434, 462, 490].map((fx, i) => (
        <line
          key={fx}
          x1={fx}
          y1="0"
          x2={fx + (i < 5 ? -4 : 4)}
          y2="330"
          stroke={i % 2 === 0 ? "#1C050B" : "#9E2A44"}
          strokeWidth={i % 2 === 0 ? "5" : "2"}
          opacity={i % 2 === 0 ? "0.42" : "0.22"}
        />
      ))}

      {/* Luminous Gilded Capitol "50" Sunburst Emblem behind stage */}
      <g transform="translate(343, 94)">
        <circle r="92" fill={`url(#${idPrefix}-crest-glow)`} />
        {Array.from({ length: 16 }).map((_, idx) => {
          const deg = idx * 22.5;
          return (
            <polygon
              key={deg}
              points="-2.5,-44 2.5,-44 0,-74"
              fill={`url(#${idPrefix}-gold)`}
              opacity={idx % 2 === 0 ? "0.52" : "0.28"}
              transform={`rotate(${deg})`}
            />
          );
        })}
        <circle r="38" fill="none" stroke={`url(#${idPrefix}-gold)`} strokeWidth="3.2" opacity="0.92" />
        <circle r="31" fill="#2A0B14" fillOpacity="0.88" stroke="#F5D37A" strokeWidth="1.2" />
        <text
          y="10"
          textAnchor="middle"
          fill="#FFE89E"
          fontSize="30"
          fontWeight="800"
          fontFamily="'Plus Jakarta Sans', sans-serif"
          opacity="0.96"
        >
          50
        </text>
        {/* Wide gilded ribbon banner beneath medallion so QUARTER QUELL reads cleanly with zero clipping */}
        <g transform="translate(0, 38)">
          <polygon points="-68,-9 -60,0 -68,9 -56,9 -56,-9" fill="#8F6318" stroke="#362208" strokeWidth="0.9" />
          <polygon points="68,-9 60,0 68,9 56,9 56,-9" fill="#8F6318" stroke="#362208" strokeWidth="0.9" />
          <rect x="-58" y="-10" width="116" height="20" rx="2" fill="#2E0B14" stroke={`url(#${idPrefix}-gold)`} strokeWidth="1.8" />
          <text
            y="3.6"
            textAnchor="middle"
            fill="#FFE699"
            fontSize="8.6"
            fontWeight="800"
            letterSpacing="1.6"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            QUARTER QUELL
          </text>
        </g>
      </g>

      {/* Towering Fluted Marble Columns with Gold Capitals flanking center stage */}
      {[178, 508].map((cx) => (
        <g key={cx} transform={`translate(${cx}, 0)`}>
          <rect x="-14" y="0" width="28" height="328" fill={`url(#${idPrefix}-marble)`} stroke="#1F1612" strokeWidth="1.6" />
          <line x1="-6" y1="0" x2="-6" y2="328" stroke="#362C27" strokeWidth="1.6" opacity="0.6" />
          <line x1="6" y1="0" x2="6" y2="328" stroke="#CFC1AE" strokeWidth="1.2" opacity="0.5" />
          <rect x="-20" y="34" width="40" height="10" rx="1.5" fill={`url(#${idPrefix}-gold)`} stroke="#362208" strokeWidth="1" />
          <rect x="-17" y="44" width="34" height="5" fill="#A67A28" />
          <rect x="-18" y="314" width="36" height="14" rx="1" fill={`url(#${idPrefix}-gold)`} stroke="#362208" strokeWidth="1" />
        </g>
      ))}

      {/* Ornate Overhead Stage Arch & Valance */}
      <path d="M0,0 L686,0 L686,58 Q514,22 343,16 Q172,22 0,58 Z" fill="#1F080E" stroke="#C9963A" strokeWidth="2.2" />
      <path d="M0,48 Q172,18 343,12 Q514,18 686,48" fill="none" stroke={`url(#${idPrefix}-gold)`} strokeWidth="2" opacity="0.72" />

      {/* Polished Dark Obsidian Stage Floor with Red Broadcast Carpet Runner */}
      <polygon points="0,320 686,320 686,386 0,386" fill={`url(#${idPrefix}-floor)`} />
      <polygon points="210,320 476,320 568,386 118,386" fill="#4A0F1E" stroke="#C9963A" strokeWidth="1.4" opacity="0.82" />
      <line x1="0" y1="320" x2="686" y2="320" stroke="#C9963A" strokeWidth="1.5" opacity="0.58" />

      {/* Ornate Multi-Tier Gold-Trimmed Balconies packed with 12 distinct elites */}
      {balconies.map((b, bi) => (
        <g key={`${b.side}-${b.y}`}>
          <rect x={b.x} y={b.y - 54} width={b.w} height="58" fill="#14060A" opacity="0.82" />
          {showElites &&
            b.eliteXs.map((ex, ei) => {
              const defIdx = (bi * 3 + ei) % CAPITOL_ELITE_DEFS.length;
              const eliteDef = CAPITOL_ELITE_DEFS[defIdx];
              const expr = ELITE_EXPRESSIONS[defIdx] ?? ELITE_EXPRESSIONS[0];
              const leanY = Math.sin(frame.eliteLeanT + defIdx * 0.9) * 1.4;
              const leanX = Math.cos(frame.eliteLeanT * 0.6 + defIdx) * 0.8 * (b.side === "left" ? 1 : -1);
              const fanOpen = Math.sin(frame.eliteLeanT * 1.4 + defIdx * 1.3) * 6;
              return (
                <g
                  key={ex}
                  transform={`translate(${(ex + leanX).toFixed(1)}, ${(b.y + 12 + leanY).toFixed(1)})`}
                >
                  <StaticEliteRig
                    defIdx={defIdx}
                    side={b.side}
                    idPrefix={`${idPrefix}-el-${defIdx}`}
                    scale={b.scale}
                    eyeState={expr.eye}
                    mouthShape={expr.mouth}
                    headTiltDeg={expr.tilt}
                    useGlasses={Boolean(expr.glasses)}
                  />
                  <EliteFaceAccessory defIdx={defIdx} scale={b.scale} />
                  {expr.fan && (
                    <GalaFan
                      x={b.side === "left" ? 7 : -7}
                      y={-18}
                      color={eliteDef.palette.suitLit}
                      openDeg={fanOpen + (b.side === "left" ? -14 : 14)}
                    />
                  )}
                </g>
              );
            })}

          <rect x={b.x} y={b.y} width={b.w} height="14" fill="#2E0C15" stroke={`url(#${idPrefix}-gold)`} strokeWidth="1.6" />
          {Array.from({ length: 7 }).map((_, si) => {
            const sx = b.x + 14 + (si * (b.w - 28)) / 6;
            return <circle key={si} cx={sx} cy={b.y + 7} r="2.2" fill={`url(#${idPrefix}-gold)`} opacity="0.82" />;
          })}
          <rect x={b.x} y={b.y - 2} width={b.w} height="3.2" fill={`url(#${idPrefix}-gold)`} />
          <polygon
            points={`${b.x},${b.y + 14} ${b.x + b.w},${b.y + 14} ${b.x + b.w - (b.side === "left" ? 18 : 0)},${b.y + 26} ${b.x + (b.side === "right" ? 18 : 0)},${b.y + 26}`}
            fill="#19060B"
            stroke="#8C6220"
            strokeWidth="1"
          />
        </g>
      ))}
    </g>
  );
};
