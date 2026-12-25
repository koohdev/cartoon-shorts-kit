import React from "react";
import { type Shot50FrameState } from "../../logic/sotrShot46To50State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import {
  FarForestCanopyWall25D,
  MossyBoulder25D,
  SideArenaTree25D,
} from "./props/ArenaForest25DProps";
import { WhiteArenaRabbitProp } from "./props/Shot43To50ArenaProps";
import { HAYMITCH_ARENA_CLOAK_DEF } from "./sotrShot41To50Cast";

interface Shot50LayerProps {
  idPrefix: string;
  frame: Shot50FrameState;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
}

export const Shot50CreekLayer: React.FC<Shot50LayerProps> = ({
  idPrefix, frame, layerHero, layerSupport, layerFx, layerBackdrop,
}) => (
  <g>
    {layerBackdrop && (
      <g>
        <defs>
          <linearGradient id={`${idPrefix}-ck-water`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#99EEFF" />
            <stop offset="48%" stopColor="#3CBDF2" />
            <stop offset="100%" stopColor="#176E9E" />
          </linearGradient>
        </defs>
        <FarForestCanopyWall25D idPrefix={idPrefix} />
        <SideArenaTree25D x={76} y={264} scale={1.16} variant="deep" />
        <SideArenaTree25D x={198} y={260} scale={1.0} variant="pine" />
        <SideArenaTree25D x={516} y={260} scale={1.06} variant="pine" flip />
        <SideArenaTree25D x={636} y={266} scale={1.18} variant="oak" flip />
        {/* Warm sunlit golden canopy shafts */}
        <polygon points="210,0 356,0 442,386 164,386" fill="#FFF9CF" opacity="0.16" pointerEvents="none" />
        {/* Mossy terraced 2.5D creek banks with shaded earth edges */}
        <path d="M-160,264 Q160,248 312,268 L260,400 L-160,400 Z" fill="#2A6E31" />
        <path d="M312,268 L260,400 L246,400 L298,268 Z" fill="#3B2E22" opacity="0.72" />
        <path d="M388,268 Q560,246 860,268 L860,400 L460,400 Z" fill="#24632C" />
        <path d="M388,268 L460,400 L474,400 L402,268 Z" fill="#3B2E22" opacity="0.72" />
        {/* Deceptively pure sparkling crystal woodland stream */}
        <path d="M300,266 C262,304 236,342 254,402 L472,402 C456,344 426,304 394,266 Z" fill={`url(#${idPrefix}-ck-water)`} stroke="#88E6FF" strokeWidth="2" />
        <path d="M318,278 C298,308 286,338 296,386" fill="none" stroke="#E0F9FF" strokeWidth="3" strokeDasharray="18 22" opacity="0.7" />
        <path d="M382,282 C402,312 414,342 406,386" fill="none" stroke="#E0F9FF" strokeWidth="2.4" strokeDasharray="14 26" opacity="0.6" />
        {/* Faceted 2.5D mossy river boulders clearly tucked on left & right creek banks */}
        <MossyBoulder25D x={256} y={292} scale={0.78} />
        <MossyBoulder25D x={442} y={288} scale={0.72} flip />
        <MossyBoulder25D x={152} y={328} scale={0.94} />
        <MossyBoulder25D x={548} y={328} scale={1.0} flip />
        {/* Toxic scarlet & violet blossoms strictly bordering left and right grassy banks */}
        {[36, 86, 134, 184, 232, 476, 526, 578, 628, 672].map((fx, i) => {
          const sway = Math.sin(frame.localTimeSec * 1.6 + i * 0.7) * 3.5;
          const colors = ["#F04438", "#FFB82E", "#9B4DFF", "#FF3B8D"];
          const petal = colors[i % colors.length];
          return (
            <g key={fx} transform={`translate(${fx}, ${286 + (i % 2) * 14})`}>
              <path d={`M0,0 Q${sway * 0.5},-9 ${sway},-18`} fill="none" stroke="#184F28" strokeWidth="2.2" />
              <g transform={`translate(${sway}, -18)`}>
                {[0, 72, 144, 216, 288].map((d) => (
                  <ellipse key={d} cx="0" cy="-3.8" rx="2.9" ry="4" fill={petal} transform={`rotate(${d})`} />
                ))}
                <circle cx="0" cy="0" r="2.1" fill="#FFE36E" />
              </g>
            </g>
          );
        })}
      </g>
    )}

    {layerHero && (
      <g transform="translate(216, 326)">
        <ellipse cx="0" cy="3" rx="24" ry="5.4" fill="#0A1A0E" opacity="0.54" />
        <CharacterRig
          characterId="peeta"
          definitionOverride={HAYMITCH_ARENA_CLOAK_DEF}
          pose="center"
          side="right"
          x={0}
          y={0}
          scale={1.04}
          animate={false}
          hearthGlow={false}
          idPrefix={`${idPrefix}-haymitch`}
          frameOverride={{
            ...NEUTRAL_CUTOUT_FRAME,
            bodyTiltDeg: 18,
            bodySquashY: 0.9,
            eyeState: "squint",
            mouthShape: "small",
            leftArmAngleDelta: -38,
            rightArmAngleDelta: -48,
          }}
        />
        {/* Gleaming empty tin canteen hovering just above water */}
        <g transform="translate(52, -18) rotate(-26)">
          <rect x="-8" y="-10" width="16" height="18" rx="4" fill="#9EB0BF" stroke="#2B3842" strokeWidth="1.5" />
          <rect x="-3" y="-14" width="6" height="5" fill="#7D8F9E" stroke="#2B3842" strokeWidth="1" />
          <circle cx="-3" cy="-4" r="2.2" fill="#E8F6FF" opacity="0.78" />
        </g>
      </g>
    )}

    {layerSupport && (
      <WhiteArenaRabbitProp
        x={frame.rabbitX}
        y={312 + frame.rabbitHopY}
        scale={1.32}
        earTwitchDeg={frame.earTwitchDeg}
      />
    )}

    {layerFx && (
      <g pointerEvents="none">
        {/* Expanding bright crystal water ripples */}
        {[0, 1, 2].map((i) => {
          const r = 10 + ((frame.ripplePhase * 16 + i * 18) % 52);
          const op = Math.max(0, 0.72 - r / 68);
          return (
            <ellipse key={i} cx="356" cy="336" rx={r} ry={r * 0.28} fill="none" stroke="#FFFFFF" strokeWidth="1.8" opacity={op.toFixed(2)} />
          );
        })}
        {/* Subtle ominous floating pollen */}
        {[[188, 174], [326, 152], [468, 198], [564, 166]].map(([px, py], i) => (
          <circle key={i} cx={px + Math.sin(frame.localTimeSec + i * 2) * 10} cy={py} r="2.4" fill="#FFE89C" opacity="0.62" />
        ))}
      </g>
    )}
  </g>
);
