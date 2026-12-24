import React from "react";

function seeded(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Exact puffy canopy path generator from Shot 0 (`HaymitchShot0Stage.tsx`).
 */
export function buildPuffyCanopy(r: number, lobes: number, seed: number, wobble = 0.22): string {
  const anchors: { x: number; y: number }[] = [];
  for (let i = 0; i < lobes; i++) {
    const a = (i / lobes) * Math.PI * 2;
    const rad = r * (0.82 + seeded(seed + i * 5.3) * wobble);
    anchors.push({ x: Math.cos(a) * rad, y: Math.sin(a) * rad * 0.84 });
  }
  const pts: string[] = [`M${anchors[0].x.toFixed(1)},${anchors[0].y.toFixed(1)}`];
  for (let i = 0; i < lobes; i++) {
    const p1 = anchors[(i + 1) % lobes];
    const midA = ((i + 0.5) / lobes) * Math.PI * 2;
    const puff = r * (0.98 + seeded(seed + i * 9.7) * (wobble * 1.15));
    pts.push(
      `Q${(Math.cos(midA) * puff).toFixed(1)},${(Math.sin(midA) * puff * 0.84).toFixed(1)} ${p1.x.toFixed(1)},${p1.y.toFixed(1)}`
    );
  }
  return pts.join(" ") + " Z";
}

/**
 * Reusable exact Scene 0 Broadleaf gnarled woodland tree (`HaymitchShot0Stage.tsx` style).
 */
export const BroadleafArenaTree: React.FC<{
  x: number;
  y: number;
  r: number;
  seed: number;
}> = ({ x, y, r, seed }) => {
  const palette = [
    { dark: "#12341C", mid: "#1F502A", hi: "#3C7D3A", leaf: "#68AF4C" },
    { dark: "#173C1F", mid: "#285B2D", hi: "#4A873D", leaf: "#7FBC50" },
    { dark: "#0F2F1D", mid: "#1B482B", hi: "#2F6C3D", leaf: "#569A53" },
  ][seed % 3];
  const outerD = buildPuffyCanopy(r, 9, seed * 5.3, 0.24);
  const midD = buildPuffyCanopy(r * 0.72, 8, seed * 8.9, 0.26);
  const hiD = buildPuffyCanopy(r * 0.44, 6, seed * 13.1, 0.24);
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)})`}>
      {/* Dark gnarled trunk & spreading roots */}
      <path
        d={`M${(-r * 0.14).toFixed(1)},${(r * 0.78).toFixed(1)} Q${(-r * 0.1).toFixed(1)},${(r * 0.35).toFixed(1)} ${(-r * 0.12).toFixed(1)},0 L${(r * 0.12).toFixed(1)},0 Q${(r * 0.1).toFixed(1)},${(r * 0.35).toFixed(1)} ${(r * 0.16).toFixed(1)},${(r * 0.78).toFixed(1)} Z`}
        fill="#2B1E14"
        stroke="#100A06"
        strokeWidth="1.0"
      />
      <g transform={`translate(0, ${(-r * 0.22).toFixed(1)})`}>
        <path d={outerD} fill={palette.dark} stroke="#0B1F11" strokeWidth="1.2" />
        <path d={midD} fill={palette.mid} transform={`translate(${(-r * 0.1).toFixed(1)}, ${(-r * 0.08).toFixed(1)})`} />
        <path d={hiD} fill={palette.hi} opacity="0.92" transform={`translate(${(-r * 0.2).toFixed(1)}, ${(-r * 0.18).toFixed(1)})`} />
        <ellipse cx={-r * 0.24} cy={-r * 0.22} rx={r * 0.18} ry={r * 0.12} fill={palette.leaf} opacity="0.68" />
        <ellipse cx={-r * 0.04} cy={-r * 0.34} rx={r * 0.13} ry={r * 0.09} fill={palette.leaf} opacity="0.54" />
      </g>
    </g>
  );
};
