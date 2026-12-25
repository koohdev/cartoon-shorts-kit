import React from "react";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { type Shot63FrameState } from "../../logic/sotrShot61To66State";
import { HAYMITCH_ARENA_CLOAK_DEF } from "./sotrShot41To50Cast";
import { BatMutt25D, BurningTorchProp } from "./props/Shot61To66Props";

interface Props {
  idPrefix: string;
  frame: Shot63FrameState;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
}

/**
 * Shot 63 (06:35 - 06:43): Claustrophobic vertigo vertical 2.5D Sub-A shaft.
 * Looking down 6 shrinking riveted concrete frames & rusted iron rungs toward
 * the glowing burning fuse far below as articulated Bat Mutts swarm Haymitch
 * swinging his blazing torch and cinching his heavy leather belt tight.
 */
export const Shot63ShaftLayer: React.FC<Props> = ({
  idPrefix,
  frame,
  layerHero,
  layerSupport,
  layerFx,
  layerBackdrop,
}) => {
  const rings = [0, 1, 2, 3, 4, 5, 6];
  const bats = [
    { bx: 192, by: 112, s: 0.92, pose: "dive" as const, ph: 0.0, flip: false },
    { bx: 492, by: 102, s: 0.86, pose: "screech" as const, ph: 1.4, flip: true },
    { bx: 162, by: 204, s: 1.04, pose: "screech" as const, ph: 2.3, flip: false },
    { bx: 518, by: 196, s: 0.96, pose: "dive" as const, ph: 3.1, flip: true },
    { bx: 244, by: 64, s: 0.68, pose: "dive" as const, ph: 4.2, flip: false },
    { bx: 446, by: 254, s: 0.72, pose: "screech" as const, ph: 5.0, flip: true },
    { bx: 288, by: 278, s: 0.54, pose: "dive" as const, ph: 2.7, flip: false },
  ];

  return (
    <g transform={`translate(${frame.shakeX}, ${frame.shakeY})`}>
      <defs>
        <radialGradient id={`${idPrefix}-abyss`} cx="50%" cy="54%" r="58%">
          <stop offset="0%" stopColor="#FF9638" stopOpacity={0.62 * frame.fusePulse} />
          <stop offset="30%" stopColor="#4F2618" stopOpacity="0.92" />
          <stop offset="72%" stopColor="#121822" />
          <stop offset="100%" stopColor="#070A0F" />
        </radialGradient>
        <radialGradient id={`${idPrefix}-torch-wash`} cx="50%" cy="48%" r="48%">
          <stop offset="0%" stopColor="#FFC05E" stopOpacity={0.38 * frame.torchGlow} />
          <stop offset="100%" stopColor="#FF6A1A" stopOpacity="0" />
        </radialGradient>
      </defs>

      {layerBackdrop && (
        <g>
          {/* Vertigo vertical shaft backdrop receding toward deep burning fuse below */}
          <rect x="-160" y="-60" width="1020" height="500" fill={`url(#${idPrefix}-abyss)`} />

          {/* 7 shrinking perspective concrete ring frames lining the vertical Sub-A shaft */}
          {rings.map((idx) => {
            const t = idx / (rings.length - 1);
            const w = 360 - t * 238;
            const h = 216 - t * 144;
            const cy = 192 + t * 18;
            const shade = Math.round(46 - t * 26);
            return (
              <g key={idx}>
                <rect
                  x={343 - w}
                  y={cy - h}
                  width={w * 2}
                  height={h * 2}
                  rx={30 - t * 16}
                  fill="none"
                  stroke={`rgb(${shade}, ${shade + 8}, ${shade + 18})`}
                  strokeWidth={22 - t * 12}
                  opacity={0.92 - t * 0.25}
                />
                <rect
                  x={343 - w + 10}
                  y={cy - h + 10}
                  width={(w - 10) * 2}
                  height={(h - 10) * 2}
                  rx={24 - t * 12}
                  fill="none"
                  stroke="#0C1118"
                  strokeWidth="2.2"
                />
              </g>
            );
          })}

          {/* Corner vertical steel cables & wet conduit pipes converging straight downward */}
          {[
            { x1: 42, y1: -20, x2: 266, y2: 210 },
            { x1: 644, y1: -20, x2: 420, y2: 210 },
            { x1: 42, y1: 400, x2: 266, y2: 210 },
            { x1: 644, y1: 400, x2: 420, y2: 210 },
          ].map((ln, i) => (
            <line key={i} x1={ln.x1} y1={ln.y1} x2={ln.x2} y2={ln.y2} stroke="#1B2330" strokeWidth="7" opacity="0.88" />
          ))}

          {/* Glowing distant tank & racing orange fuse spark deep at the bottom of the shaft */}
          <ellipse cx="343" cy="212" rx="52" ry="30" fill="#2A3442" stroke="#0C1018" strokeWidth="2" />
          <circle cx="343" cy="210" r={10 + frame.fusePulse * 12} fill="#FF8C2B" opacity={0.68 * frame.fusePulse} />
          <circle cx="343" cy="210" r={4.5 + frame.fusePulse * 4} fill="#FFF7C4" />

          {/* Vertical rusted iron ladder rails & converging rungs */}
          <line x1="304" y1="-20" x2="322" y2="290" stroke="#5E4234" strokeWidth="9" />
          <line x1="382" y1="-20" x2="364" y2="290" stroke="#5E4234" strokeWidth="9" />
          <line x1="302" y1="-20" x2="320" y2="290" stroke="#9C725A" strokeWidth="2" opacity="0.65" />
          <line x1="380" y1="-20" x2="362" y2="290" stroke="#9C725A" strokeWidth="2" opacity="0.65" />
          {Array.from({ length: 12 }).map((_, i) => {
            const t = i / 11;
            const ry = 20 + t * 255;
            const lx = 304 + t * 18;
            const rx = 382 - t * 18;
            return (
              <rect
                key={i}
                x={lx}
                y={ry}
                width={rx - lx}
                height={6.5 - t * 2.5}
                rx="2"
                fill="#7D5A46"
                stroke="#1C120E"
                strokeWidth="1"
              />
            );
          })}
        </g>
      )}

      {/* Haymitch braced firmly on rungs swinging blazing torch & cinching heavy leather belt */}
      {layerHero && (
        <g transform={`translate(0, ${frame.climbOffsetY})`}>
          <ellipse cx="343" cy="196" rx="112" ry="96" fill={`url(#${idPrefix}-torch-wash)`} pointerEvents="none" />
          <CharacterRig
            characterId="beetee"
            definitionOverride={HAYMITCH_ARENA_CLOAK_DEF}
            pose="center"
            side="right"
            facingOverride={1}
            x={343}
            y={254}
            scale={1.08}
            animate={false}
            idPrefix={`${idPrefix}-hay`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              bodyTiltDeg: -4 + frame.torchAngleDeg * 0.08,
              rightArmAngleDelta: frame.beltCinch > 0.5 ? -36 : -106 + frame.torchAngleDeg * 0.55,
              leftArmAngleDelta: frame.beltCinch > 0.5 ? 64 : 112,
              leftFootY: 0,
              rightFootY: -4,
              eyeState: "glare",
              mouthShape: frame.beltCinch > 0.55 ? "grit" : "wide",
            }}
          />

          {/* Heavy buckled leather belt strap tightening around Haymitch's waist & iron ladder rung! */}
          {frame.beltCinch > 0.08 && (
            <g opacity={Math.min(1, frame.beltCinch * 1.4)}>
              <path
                d={`M${314 - (1 - frame.beltCinch) * 14},222 Q343,234 ${372 + (1 - frame.beltCinch) * 14},222`}
                fill="none"
                stroke="#4D2E18"
                strokeWidth="6.2"
                strokeLinecap="round"
              />
              <rect x="336" y="220" width="14" height="10" rx="1.8" fill="#E8BA4C" stroke="#3D2608" strokeWidth="1.2" />
            </g>
          )}

          {/* Blazing burning stick sweeping arcs across shaft */}
          <g transform={`translate(376, 196) rotate(${frame.torchAngleDeg})`}>
            <BurningTorchProp idPrefix={`${idPrefix}-torch`} flicker={frame.torchGlow} scale={0.96} />
          </g>
        </g>
      )}

      {/* Swooping articulated leathery Bat Mutts (unique scales, poses & wing beats!) */}
      {layerSupport && (
        <g>
          {bats.map((b, i) => {
            const ox = Math.sin(frame.localTimeSec * 2.4 + b.ph) * 26;
            const oy = Math.cos(frame.localTimeSec * 3.1 + b.ph) * 18;
            return (
              <g key={i} transform={`translate(${b.bx + ox}, ${b.by + oy})`}>
                <BatMutt25D
                  idPrefix={`${idPrefix}-bat-${i}`}
                  pose={b.pose}
                  flapPhase={frame.batFlapPhase + b.ph}
                  scale={b.s}
                  flipX={b.flip}
                />
              </g>
            );
          })}
        </g>
      )}

      {/* Swirling fire-arc swoosh & rising orange torch sparks */}
      {layerFx && (
        <g pointerEvents="none">
          <path
            d="M276,126 Q368,84 446,144"
            fill="none"
            stroke="#FFBA4A"
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity={0.42 * frame.torchGlow * (1 - frame.beltCinch * 0.6)}
          />
          {Array.from({ length: 10 }).map((_, i) => {
            const sx = 300 + ((i * 37 + frame.localTimeSec * 52) % 140);
            const sy = 210 - ((i * 29 + frame.localTimeSec * 84) % 150);
            return <circle key={i} cx={sx} cy={sy} r={1.8 + (i % 2) * 1.1} fill="#FFE28C" opacity="0.72" />;
          })}
        </g>
      )}
    </g>
  );
};
