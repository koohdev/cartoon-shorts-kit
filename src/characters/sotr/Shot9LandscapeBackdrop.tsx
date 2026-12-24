import React, { useMemo } from "react";
import { type Shot9FrameState } from "../../logic/sotrShot9State";
import { SnowcappedVolcanoProp } from "./TopDownVolcanoProp";

export { SnowcappedVolcanoProp };

interface Shot9LandscapeBackdropProps {
  idPrefix: string;
  frame: Shot9FrameState;
  showLandscape: boolean;
}

function seeded(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Generates a smooth, puffy rounded organic contour (control points bow OUTWARD for lush leaf crowns
 * and natural wavy mountain contours — never spiky holly leaves or ninja stars).
 */
function buildPuffyContour(r: number, lobes: number, seed: number, wobble = 0.22): string {
  const anchors: { x: number; y: number }[] = [];
  for (let i = 0; i < lobes; i++) {
    const a = (i / lobes) * Math.PI * 2;
    const rad = r * (0.82 + seeded(seed + i * 5.3) * wobble);
    anchors.push({ x: Math.cos(a) * rad, y: Math.sin(a) * rad });
  }
  const pts: string[] = [`M${anchors[0].x.toFixed(1)},${anchors[0].y.toFixed(1)}`];
  for (let i = 0; i < lobes; i++) {
    const p0 = anchors[i];
    const p1 = anchors[(i + 1) % lobes];
    const midA = ((i + 0.5) / lobes) * Math.PI * 2;
    const puff = r * (0.98 + seeded(seed + i * 9.7) * (wobble * 1.15));
    const cx = Math.cos(midA) * puff;
    const cy = Math.sin(midA) * puff;
    pts.push(`Q${cx.toFixed(1)},${cy.toFixed(1)} ${p1.x.toFixed(1)},${p1.y.toFixed(1)}`);
    void p0;
  }
  return pts.join(" ") + " Z";
}

/**
 * Reusable gnarled dark-barked arena tree cluster seen from an overhead 2.5D perspective.
 */
export const OverheadGnarledTree: React.FC<{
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
  const rot = seeded(seed * 2.1) * 360;
  const outerD = buildPuffyContour(r, 9, seed * 5.3, 0.24);
  const midD = buildPuffyContour(r * 0.72, 8, seed * 8.9, 0.26);
  const hiD = buildPuffyContour(r * 0.44, 6, seed * 13.1, 0.24);

  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${rot.toFixed(0)})`}>
      {/* Soft angled canopy ground shadow */}
      <path d={outerD} fill="#08190E" opacity="0.45" transform={`translate(${(r * 0.24).toFixed(1)}, ${(r * 0.24).toFixed(1)})`} />
      {/* Gnarled dark twisting roots/boughs peeking subtly beneath the canopy */}
      {[-125, -20, 72, 168].map((ang, i) => {
        const rad = (ang * Math.PI) / 180;
        return (
          <path
            key={i}
            d={`M0,0 Q${(Math.cos(rad + 0.24) * r * 0.58).toFixed(1)},${(Math.sin(rad + 0.24) * r * 0.58).toFixed(1)} ${(Math.cos(rad) * r * 1.15).toFixed(1)},${(Math.sin(rad) * r * 1.15).toFixed(1)}`}
            fill="none"
            stroke="#2B1E14"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        );
      })}
      {/* Layered lush rounded foliage clusters */}
      <path d={outerD} fill={palette.dark} stroke="#0B1F11" strokeWidth="1.2" />
      <path d={midD} fill={palette.mid} transform={`translate(${(-r * 0.1).toFixed(1)}, ${(-r * 0.08).toFixed(1)})`} />
      <path d={hiD} fill={palette.hi} opacity="0.92" transform={`translate(${(-r * 0.2).toFixed(1)}, ${(-r * 0.18).toFixed(1)})`} />
      {/* Dappled sunlit leaf highlights */}
      <ellipse cx={-r * 0.26} cy={-r * 0.22} rx={r * 0.18} ry={r * 0.13} fill={palette.leaf} opacity="0.68" />
      <ellipse cx={-r * 0.04} cy={-r * 0.34} rx={r * 0.13} ry={r * 0.1} fill={palette.leaf} opacity="0.54" />
      <ellipse cx={r * 0.12} cy={-r * 0.12} rx={r * 0.09} ry={r * 0.08} fill={palette.leaf} opacity="0.42" />
    </g>
  );
};

/**
 * Layer 4 — Full-bleed emerald arena meadow hills, radial mown turf rings, gnarled woods ring,
 * and overhead radial snowcapped volcanic peak nestled past the northern forest edge.
 */
export const Shot9LandscapeBackdrop: React.FC<Shot9LandscapeBackdropProps> = ({
  idPrefix,
  frame,
  showLandscape,
}) => {
  if (!showLandscape) {
    return <rect x="-720" y="-720" width="1440" height="1440" fill="#1A4224" />;
  }

  // Memoize dense tree rings once so 60fps spin never recomputes 75 SVG paths per frame
  const { trees, outerTrees, foothillTrees } = useMemo(() => {
    const inner = Array.from({ length: 38 }).map((_, i) => {
      const a = (i / 38) * Math.PI * 2 + seeded(i * 4.7) * 0.14;
      const dist = 228 + seeded(i * 9.3) * 68;
      return {
        x: Math.cos(a) * dist,
        y: Math.sin(a) * dist,
        r: 22 + seeded(i * 3.1) * 14,
        seed: i + 1,
      };
    });
    const outer = Array.from({ length: 30 }).map((_, i) => {
      const a = (i / 30) * Math.PI * 2 + 0.08;
      const dist = 326 + seeded(i * 11.7) * 90;
      return {
        x: Math.cos(a) * dist,
        y: Math.sin(a) * dist,
        r: 28 + seeded(i * 5.9) * 18,
        seed: i + 40,
      };
    });
    const foot = [
      { x: -78, y: -22, r: 19, seed: 71 },
      { x: -66, y: 42, r: 20, seed: 74 },
      { x: -16, y: 74, r: 19, seed: 77 },
      { x: 42, y: 66, r: 21, seed: 81 },
      { x: 78, y: 18, r: 18, seed: 85 },
      { x: 64, y: -48, r: 19, seed: 89 },
      { x: -18, y: -76, r: 18, seed: 93 },
    ];
    return { trees: inner, outerTrees: outer, foothillTrees: foot };
  }, []);

  return (
    <g>
      <defs>
        <radialGradient id={`${idPrefix}-meadow-grad`} cx="50%" cy="50%" r="58%">
          <stop offset="0%" stopColor="#6EC94B" />
          <stop offset="36%" stopColor="#46A139" />
          <stop offset="70%" stopColor="#266E2E" />
          <stop offset="100%" stopColor="#12381E" />
        </radialGradient>
        <radialGradient id={`${idPrefix}-center-stone`} cx="45%" cy="42%" r="58%">
          <stop offset="0%" stopColor="#ECE7DB" />
          <stop offset="68%" stopColor="#BAB4A6" />
          <stop offset="100%" stopColor="#7C776B" />
        </radialGradient>
      </defs>

      {/* Huge full-bleed emerald forest base so zero sky gap ever appears in corners during spin */}
      <rect x="-740" y="-740" width="1480" height="1480" fill="#12341D" />
      <circle cx="0" cy="0" r="390" fill={`url(#${idPrefix}-meadow-grad)`} />

      {/* Rolling terraced grass hill contours around outer bowl */}
      {[340, 290, 240, 198].map((rr, idx) => (
        <circle
          key={rr}
          cx="0"
          cy="0"
          r={rr}
          fill="none"
          stroke={idx % 2 === 0 ? "#80D658" : "#154721"}
          strokeWidth={idx === 0 ? "22" : "12"}
          opacity={idx % 2 === 0 ? "0.14" : "0.20"}
        />
      ))}

      {/* Subtle sunlit meadow mown turf rings framing the 48-tribute circle */}
      <circle cx="0" cy="0" r="152" fill="none" stroke="#92E666" strokeWidth="18" opacity="0.16" />
      <circle cx="0" cy="0" r="102" fill="none" stroke="#A6F075" strokeWidth="14" opacity="0.14" />

      {/* Textured grass boundary ring leading into gnarled woods */}
      <circle cx="0" cy="0" r="204" fill="none" stroke="#194B24" strokeWidth="8" strokeDasharray="18 9" opacity="0.48" />

      {/* Central limestone arena clearing beneath spiked Cornucopia */}
      <circle cx="0" cy="0" r="64" fill={`url(#${idPrefix}-center-stone)`} stroke="#4C4840" strokeWidth="2.4" />
      <circle cx="0" cy="0" r="56" fill="none" stroke="#EFECE4" strokeWidth="1.2" opacity="0.72" />
      <circle cx="0" cy="0" r="44" fill="none" stroke="#6E695E" strokeWidth="1.2" strokeDasharray="8 6" opacity="0.58" />

      {/* Volcano ground shadow and mossy green apron rendered beneath surrounding forest trees */}
      <g transform="translate(298, -148)">
        <SnowcappedVolcanoProp
          x={0}
          y={0}
          scale={1.06}
          idPrefix={`${idPrefix}-volc-base`}
          layer="base"
        />
      </g>

      {/* Dense clusters of organic gnarled arena woods encircling the meadow bowl */}
      {outerTrees.map((t) => (
        <OverheadGnarledTree key={`ot-${t.seed}`} x={t.x} y={t.y} r={t.r} seed={t.seed} />
      ))}
      {trees.map((t) => (
        <OverheadGnarledTree key={`it-${t.seed}`} x={t.x} y={t.y} r={t.r} seed={t.seed} />
      ))}

      {/* Anchored rigidly to arena ground point (298, -148) so it rotates cleanly with the spinning map */}
      <g transform="translate(298, -148)">
        <SnowcappedVolcanoProp
          x={0}
          y={0}
          scale={1.06}
          plumeShift={Math.sin(frame.cloudDrift * Math.PI * 2) * 0.45}
          idPrefix={`${idPrefix}-volc`}
          layer="peak"
        />
        {/* Radial foothill tree tufts hugging the overhead volcano skirt into the surrounding woods */}
        {foothillTrees.map((ft) => (
          <OverheadGnarledTree key={`vft-${ft.seed}`} x={ft.x} y={ft.y} r={ft.r} seed={ft.seed} />
        ))}
      </g>
    </g>
  );
};
