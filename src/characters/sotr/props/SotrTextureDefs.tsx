import React from "react";

/**
 * Shared painterly SVG textures & dense organic grass / moss / foliage builders
 * used across ALL 3 Shot 2 cuts (Flint & Fuse, Golden Squirrel Mutts, Cliff Force Field)
 * so every scene shares rich tactile surface detail and lush grounded foliage.
 */

export const SotrTextureDefs: React.FC<{ idPrefix: string }> = ({ idPrefix }) => (
  <defs>
    {/* Earthy subterranean soil grit & pebbles */}
    <pattern id={`${idPrefix}-tex-soil`} width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="4" cy="6" r="1.3" fill="#0B0E0D" opacity="0.58" />
      <circle cx="19" cy="9" r="1.1" fill="#465C36" opacity="0.42" />
      <circle cx="11" cy="21" r="1.9" fill="#17110D" opacity="0.56" />
      <circle cx="24" cy="23" r="0.9" fill="#6E5438" opacity="0.38" />
      <path d="M2,16 Q6,14 9,17 M16,4 Q20,2 23,5" stroke="#2F2318" strokeWidth="0.9" fill="none" opacity="0.45" />
    </pattern>

    {/* Furrowed mossy forest oak bark texture */}
    <pattern id={`${idPrefix}-tex-bark`} width="18" height="44" patternUnits="userSpaceOnUse">
      <path d="M4,0 Q6,14 3,28 T5,44 M11,0 Q9,18 13,34 T11,44" stroke="#080D09" strokeWidth="1.4" fill="none" opacity="0.52" />
      <path d="M7,8 L8,20 M15,22 L14,36" stroke="#4D7A44" strokeWidth="1.5" fill="none" opacity="0.28" strokeLinecap="round" />
      <circle cx="14" cy="9" r="1.1" fill="#5D914E" opacity="0.26" />
    </pattern>

    {/* Velvety green moss stippling */}
    <pattern id={`${idPrefix}-tex-moss`} width="16" height="16" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="4" r="1.8" fill="#4E8A44" opacity="0.38" />
      <circle cx="11" cy="7" r="1.5" fill="#1A331C" opacity="0.46" />
      <circle cx="6" cy="13" r="1.6" fill="#6BAE52" opacity="0.34" />
      <circle cx="14" cy="14" r="1.2" fill="#2A4F2B" opacity="0.42" />
    </pattern>

    {/* Stratified slate cliff rock grain & fracture speckles */}
    <pattern id={`${idPrefix}-tex-cliff`} width="34" height="24" patternUnits="userSpaceOnUse">
      <path d="M0,8 L14,6 L24,11 L34,8 M0,19 L18,17 L34,21" stroke="#0F151E" strokeWidth="1.2" fill="none" opacity="0.48" />
      <path d="M4,3 L16,2 M20,14 L30,13" stroke="#859BB0" strokeWidth="0.9" fill="none" opacity="0.22" />
      <circle cx="8" cy="14" r="1.1" fill="#121821" opacity="0.5" />
      <circle cx="27" cy="5" r="0.9" fill="#6E8296" opacity="0.3" />
    </pattern>

    {/* Woven arena foliage / leaf litter texture */}
    <pattern id={`${idPrefix}-tex-canopy`} width="32" height="32" patternUnits="userSpaceOnUse">
      <ellipse cx="8" cy="8" rx="4.5" ry="2.2" fill="#2D5736" opacity="0.24" transform="rotate(-24 8 8)" />
      <ellipse cx="24" cy="20" rx="5" ry="2.4" fill="#173324" opacity="0.28" transform="rotate(18 24 20)" />
      <circle cx="18" cy="7" r="1.2" fill="#82BD6C" opacity="0.18" />
    </pattern>
  </defs>
);

interface DenseGrassBankProps {
  yBase: number;
  xStart?: number;
  xEnd?: number;
  count?: number;
  maxHeight?: number;
  swayOffset?: number;
  palette?: [string, string, string];
  includeWildflowers?: boolean;
  seed?: number;
}

/**
 * Generates lush, illustrated, overlapping curved grass tufts & moss mounds
 * (zero harsh black-outlined spikes!) so every ground ledge looks grounded and organic.
 */
export const DenseGrassBank: React.FC<DenseGrassBankProps> = ({
  yBase,
  xStart = 0,
  xEnd = 686,
  count = 28,
  maxHeight = 24,
  swayOffset = 0,
  palette = ["#1C3D24", "#2E6034", "#558F4B"],
  includeWildflowers = false,
  seed = 1,
}) => {
  const clusters: React.ReactNode[] = [];
  const step = (xEnd - xStart) / Math.max(1, count - 1);

  for (let i = 0; i < count; i++) {
    const hash = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
    const r = hash - Math.floor(hash);
    const cx = xStart + i * step + (r - 0.5) * 10;
    const cy = yBase + Math.sin(i * 0.55 + seed) * 2.5 + 3;
    const baseH = maxHeight * (0.58 + r * 0.45);
    const wind = Math.sin(swayOffset + i * 0.45) * 2.6;

    // Soft overlapping curved blades radiating from one shared grounded root clump
    const bladeSpecs = [
      { ox: -5, lean: -11 + wind, h: baseH * 0.72, c: palette[0] },
      { ox: -2.2, lean: -4 + wind, h: baseH * 0.96, c: palette[1] },
      { ox: 0.4, lean: 2 + wind, h: baseH * 1.05, c: palette[2] },
      { ox: 3, lean: 8 + wind, h: baseH * 0.84, c: palette[1] },
      { ox: 5.5, lean: 13 + wind, h: baseH * 0.62, c: palette[0] },
    ];

    clusters.push(
      <g key={i}>
        {/* Soft turf cushion anchoring the grass clump into the soil/rock */}
        <ellipse cx={cx} cy={cy} rx="12" ry="4.5" fill={palette[0]} opacity="0.72" />
        {bladeSpecs.map((b, bi) => {
          const rx = cx + b.ox;
          const tipX = rx + b.lean;
          const tipY = cy - b.h;
          const ctrlX = rx + b.lean * 0.28;
          const ctrlY = cy - b.h * 0.62;
          return (
            <path
              key={bi}
              d={`M${(rx - 2.3).toFixed(1)},${(cy + 1).toFixed(1)} Q${(ctrlX - 1.2).toFixed(1)},${ctrlY.toFixed(1)} ${tipX.toFixed(1)},${tipY.toFixed(1)} Q${(ctrlX + 1.8).toFixed(1)},${ctrlY.toFixed(1)} ${(rx + 2.3).toFixed(1)},${(cy + 1).toFixed(1)} Z`}
              fill={b.c}
              opacity={bi === 2 ? "0.96" : "0.88"}
            />
          );
        })}
        {includeWildflowers && i % 5 === 1 && (
          <g>
            <path
              d={`M${(cx + 1).toFixed(1)},${cy.toFixed(1)} Q${(cx + 4 + wind * 0.6).toFixed(1)},${(cy - baseH * 0.55).toFixed(1)} ${(cx + 6 + wind).toFixed(1)},${(cy - baseH * 0.86).toFixed(1)}`}
              fill="none"
              stroke={palette[2]}
              strokeWidth="1.2"
            />
            <g transform={`translate(${(cx + 6 + wind).toFixed(1)}, ${(cy - baseH * 0.86).toFixed(1)})`}>
              {(() => {
                const fc = i % 15 === 1 ? "#E8384F" : i % 15 === 6 ? "#F5C438" : "#9D4EDD";
                return (
                  <>
                    <circle cx="-2.2" cy="0" r="2.2" fill={fc} />
                    <circle cx="2.2" cy="0" r="2.2" fill={fc} />
                    <circle cx="0" cy="-2.2" r="2.2" fill={fc} />
                    <circle cx="0" cy="2.2" r="2.2" fill={fc} />
                    <circle r="1.4" fill="#FFF3B8" />
                  </>
                );
              })()}
            </g>
          </g>
        )}
      </g>
    );
  }

  return <g pointerEvents="none">{clusters}</g>;
};
