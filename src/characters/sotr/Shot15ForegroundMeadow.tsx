import React from "react";
import { type Shot15FrameState } from "../../logic/sotrShot15State";
import { DenseGrassBank } from "./props/SotrTextureDefs";
import { DandelionWildflowerCluster } from "./props/Shot16PorchProps";

/**
 * Reusable standalone 2.5D Wildflower & Swaying Meadow Grass cluster prop
 * featuring knee-high curved blades, white daisies, and golden dandelions.
 */
export const WildflowerGrassClusterProp: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  swayPx?: number;
  variant?: "daisy" | "dandelion" | "mixed";
}> = ({ x = 0, y = 0, scale = 1, swayPx = 0, variant = "mixed" }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} pointerEvents="none">
    {/* Tapered knee-high meadow grass ribbons catching warm golden rim light */}
    {[
      { ox: -18, h: 32, w: 4.0, col: "#2F611E" },
      { ox: -10, h: 42, w: 4.2, col: "#4F8F2E" },
      { ox: -2, h: 36, w: 3.8, col: "#6EB03C" },
      { ox: 6, h: 44, w: 4.2, col: "#3D7525" },
      { ox: 14, h: 34, w: 3.8, col: "#7EC246" },
      { ox: 22, h: 28, w: 3.6, col: "#2B591B" },
    ].map((b, i) => {
      const tipX = b.ox + swayPx * (0.75 + (i % 3) * 0.2);
      const midX = b.ox + swayPx * 0.36;
      return (
        <path
          key={i}
          d={`M${(b.ox - b.w * 0.5).toFixed(1)},0 Q${(midX - b.w * 0.28).toFixed(1)},${(-b.h * 0.55).toFixed(1)} ${tipX.toFixed(1)},${-b.h} Q${(midX + b.w * 0.32).toFixed(1)},${(-b.h * 0.5).toFixed(1)} ${(b.ox + b.w * 0.5).toFixed(1)},0 Z`}
          fill={b.col}
        />
      );
    })}

    {/* Crisp white meadow daisies & layered golden dandelions */}
    {(variant === "daisy" || variant === "mixed") && (
      <g transform={`translate(${(-9 + swayPx * 0.85).toFixed(1)}, -39)`}>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-5.2"
            rx="2.1"
            ry="3.6"
            fill="#FFFDF5"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle r="3.2" fill="#F2B82E" stroke="#9C6A12" strokeWidth="0.55" />
        <circle cx="-0.8" cy="-0.8" r="1.2" fill="#FFE885" opacity="0.8" />
      </g>
    )}
    {(variant === "dandelion" || variant === "mixed") && (
      <g transform={`translate(${(11 + swayPx * 0.92).toFixed(1)}, -35)`}>
        <circle r="6.4" fill="#EBB926" stroke="#9C6E10" strokeWidth="0.55" />
        <circle r="4.6" fill="#F7D44A" />
        <circle r="2.4" fill="#FFF199" />
      </g>
    )}
  </g>
);

/**
 * Layer 1 — Framing knee-high swaying grass banks, white daisies, yellow dandelions,
 * and drifting sunlit dandelion fluff wisps tucked cleanly along outer lower corners
 * so the central VO caption line remains crystal-clear.
 */
export const Shot15ForegroundMeadow: React.FC<{
  frame: Shot15FrameState;
  showWildflowers: boolean;
}> = ({ frame, showWildflowers }) => {
  if (!showWildflowers) return null;

  const sway = Math.sin(frame.breezePhase) * 6.5;

  return (
    <g pointerEvents="none">
      {/* Reused studio DenseGrassBank framing lower edges */}
      <DenseGrassBank
        yBase={388}
        xStart={-32}
        xEnd={152}
        count={12}
        maxHeight={46}
        swayOffset={sway * 1.4}
        palette={["#244E18", "#3B7826", "#74B03C"]}
        includeWildflowers
        seed={15}
      />
      <DenseGrassBank
        yBase={388}
        xStart={534}
        xEnd={726}
        count={12}
        maxHeight={48}
        swayOffset={sway * 1.3 + 0.8}
        palette={["#244E18", "#3B7826", "#7EB844"]}
        includeWildflowers
        seed={31}
      />

      {/* Left & right hero wildflower clusters */}
      <WildflowerGrassClusterProp x={38} y={386} scale={1.16} swayPx={sway} variant="daisy" />
      <WildflowerGrassClusterProp x={112} y={390} scale={0.94} swayPx={sway * 0.85} variant="dandelion" />
      <WildflowerGrassClusterProp x={574} y={390} scale={0.98} swayPx={sway * 0.9} variant="mixed" />
      <WildflowerGrassClusterProp x={648} y={386} scale={1.18} swayPx={sway * 1.1} variant="daisy" />

      {/* Reused Shot 16 DandelionWildflowerCluster for cohesive meadow look */}
      <DandelionWildflowerCluster x={78} y={386} swayRad={frame.breezePhase * 0.14} scale={1.08} seed={14} />
      <DandelionWildflowerCluster x={614} y={386} swayRad={frame.breezePhase * 0.14 + 0.6} scale={1.06} seed={22} />

      {/* Soft drifting dandelion seed wisps kept gracefully along sky/side breeze corridors */}
      <g stroke="#FFFDF0" fill="none" strokeWidth="0.95" opacity="0.62">
        {[
          { bx: 88, by: 124, sp: 0.9 },
          { bx: 536, by: 142, sp: 1.15 },
          { bx: 618, by: 274, sp: 0.85 },
        ].map((w, i) => {
          const wx = w.bx + Math.sin(frame.pollenPhase * 1.4 + i * 2.1) * 32;
          const wy = w.by + Math.cos(frame.breezePhase * 0.9 + i * 1.7) * 10;
          return (
            <g key={i} transform={`translate(${wx.toFixed(1)}, ${wy.toFixed(1)})`}>
              <circle r="1.2" fill="#FFFDF4" stroke="none" />
              <line x1="0" y1="0" x2="-3.6" y2="-3.2" />
              <line x1="0" y1="0" x2="3.6" y2="-3.0" />
              <line x1="0" y1="0" x2="0" y2="-4.2" />
            </g>
          );
        })}
      </g>
    </g>
  );
};
