import React, { useMemo } from "react";

interface Vec2 {
  x: number;
  y: number;
}

interface RidgeFacet {
  key: string;
  rockPoints: string;
  rockFill: string;
  snowPoints: string;
  snowFill: string;
  snowStroke: string;
  isSunlit: boolean;
}

interface VolcanoGeometryData {
  shadowPath: string;
  apronPath: string;
  basePath: string;
  rimOuterPath: string;
  rimInnerPath: string;
  pitPath: string;
  facets: RidgeFacet[];
  ridgeLines: { d: string; stroke: string; width: number; opacity: number }[];
  screePebbles: { x: number; y: number; r: number; fill: string; opacity: number }[];
  lavaFissures: string[];
  summitX: number;
  summitY: number;
}

function hashSeed(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function fmt(n: number): string {
  return n.toFixed(1);
}

function polygonPoints(pts: Vec2[]): string {
  return pts.map((p) => `${fmt(p.x)},${fmt(p.y)}`).join(" ");
}

function buildClosedCurvePath(pts: Vec2[]): string {
  if (pts.length === 0) return "";
  const n = pts.length;
  const parts: string[] = [];
  const startMidX = (pts[n - 1].x + pts[0].x) * 0.5;
  const startMidY = (pts[n - 1].y + pts[0].y) * 0.5;
  parts.push(`M${fmt(startMidX)},${fmt(startMidY)}`);
  for (let i = 0; i < n; i++) {
    const curr = pts[i];
    const next = pts[(i + 1) % n];
    parts.push(`Q${fmt(curr.x)},${fmt(curr.y)} ${fmt((curr.x + next.x) * 0.5)},${fmt((curr.y + next.y) * 0.5)}`);
  }
  parts.push("Z");
  return parts.join(" ");
}

function buildClosedPolygonPath(pts: Vec2[]): string {
  if (pts.length === 0) return "";
  return "M" + pts.map((p) => `${fmt(p.x)},${fmt(p.y)}`).join(" L") + " Z";
}

function mixHex(a: string, b: string, t: number): string {
  const k = Math.max(0, Math.min(1, t));
  const ar = parseInt(a.slice(1, 3), 16);
  const ag = parseInt(a.slice(3, 5), 16);
  const ab = parseInt(a.slice(5, 7), 16);
  const br = parseInt(b.slice(1, 3), 16);
  const bg = parseInt(b.slice(3, 5), 16);
  const bb = parseInt(b.slice(5, 7), 16);
  const r = Math.round(ar + (br - ar) * k);
  const g = Math.round(ag + (bg - ag) * k);
  const bl = Math.round(ab + (bb - ab) * k);
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${bl.toString(16).padStart(2, "0")}`;
}

/**
 * OOP procedural geometry builder for an overhead (bird's-eye) 2.5D snowcapped stratovolcano.
 * Generates radiating basalt ridge spurs, eroded gullies, directional sunlit/shadowed facets,
 * jagged alpine snowpack tongues (avoiding a concentric donut ring), and a recessed glowing caldera.
 */
class TopDownVolcanoBuilder {
  private readonly sectors = 16;
  private readonly summit: Vec2 = { x: -2.5, y: -3.5 };
  private readonly lightDir: Vec2 = { x: -0.74, y: -0.67 };

  public build(seed = 17): VolcanoGeometryData {
    const outerPts: Vec2[] = [];
    const midValleyPts: Vec2[] = [];
    const apronPts: Vec2[] = [];
    const shadowPts: Vec2[] = [];
    const rimOuterPts: Vec2[] = [];
    const rimInnerPts: Vec2[] = [];
    const pitPts: Vec2[] = [];
    const snowEdgePts: Vec2[] = [];
    const snowValleyPts: Vec2[] = [];

    for (let i = 0; i < this.sectors; i++) {
      const a = (i / this.sectors) * Math.PI * 2 + (hashSeed(seed + i * 3.7) - 0.5) * 0.11;
      const aValley = ((i + 0.5) / this.sectors) * Math.PI * 2 + (hashSeed(seed + i * 7.1) - 0.5) * 0.09;

      // Broad organic ridge radius and pinched eroded gully radius
      const outerR = 72 + (hashSeed(seed + i * 5.3) - 0.35) * 18;
      const valleyR = outerR * (0.76 + hashSeed(seed + i * 11.9) * 0.10);

      outerPts.push({
        x: Math.cos(a) * outerR,
        y: Math.sin(a) * outerR,
      });
      midValleyPts.push({
        x: Math.cos(aValley) * valleyR,
        y: Math.sin(aValley) * valleyR,
      });

      const apronR = outerR + 10 + hashSeed(seed + i * 13.3) * 8;
      apronPts.push({
        x: Math.cos(a) * apronR,
        y: Math.sin(a) * apronR,
      });
      shadowPts.push({
        x: Math.cos(a) * (outerR + 8) + 12,
        y: Math.sin(a) * (outerR + 8) + 14,
      });

      // Craggy upper caldera rim
      const rimR = 17.5 + (hashSeed(seed + i * 17.1) - 0.5) * 4.2;
      rimOuterPts.push({
        x: this.summit.x + Math.cos(a) * rimR,
        y: this.summit.y + Math.sin(a) * rimR,
      });
      const innerR = rimR * (0.73 + hashSeed(seed + i * 19.3) * 0.09);
      rimInnerPts.push({
        x: this.summit.x + Math.cos(a) * innerR,
        y: this.summit.y + Math.sin(a) * innerR,
      });
      const pitR = innerR * (0.68 + hashSeed(seed + i * 23.7) * 0.10);
      pitPts.push({
        x: this.summit.x + Math.cos(a) * pitR,
        y: this.summit.y + Math.sin(a) * pitR,
      });

      // Irregular alpine snowpack fingers computed below once all rim points exist
      snowEdgePts.push({ x: 0, y: 0 });
      snowValleyPts.push({ x: 0, y: 0 });
    }

    for (let i = 0; i < this.sectors; i++) {
      const next = (i + 1) % this.sectors;
      const valleyRimX = (rimOuterPts[i].x + rimOuterPts[next].x) * 0.5;
      const valleyRimY = (rimOuterPts[i].y + rimOuterPts[next].y) * 0.5;
      const ridgeSnowT = 0.24 + hashSeed(seed + i * 29.1) * 0.30;
      const valleySnowT = 0.44 + hashSeed(seed + i * 31.7) * 0.28;
      snowEdgePts[i] = {
        x: rimOuterPts[i].x + (outerPts[i].x - rimOuterPts[i].x) * ridgeSnowT,
        y: rimOuterPts[i].y + (outerPts[i].y - rimOuterPts[i].y) * ridgeSnowT,
      };
      snowValleyPts[i] = {
        x: valleyRimX + (midValleyPts[i].x - valleyRimX) * valleySnowT,
        y: valleyRimY + (midValleyPts[i].y - valleyRimY) * valleySnowT,
      };
    }

    const facets: RidgeFacet[] = [];
    const ridgeLines: { d: string; stroke: string; width: number; opacity: number }[] = [];

    for (let i = 0; i < this.sectors; i++) {
      const next = (i + 1) % this.sectors;
      const prev = (i - 1 + this.sectors) % this.sectors;

      // Left slope of ridge spur (between prev valley and current crest)
      this.pushSlopeFacet(
        facets,
        `f-${i}-a`,
        rimOuterPts[i],
        outerPts[i],
        midValleyPts[prev],
        rimOuterPts[prev],
        snowEdgePts[i],
        snowValleyPts[prev],
        i * 2
      );

      // Right slope of ridge spur (between current crest and current valley)
      this.pushSlopeFacet(
        facets,
        `f-${i}-b`,
        rimOuterPts[i],
        outerPts[i],
        midValleyPts[i],
        rimOuterPts[next],
        snowEdgePts[i],
        snowValleyPts[i],
        i * 2 + 1
      );

      // Subtle ridge crest highlight or dark ravine seam for sharp 3D radial readability
      const crestAngle = Math.atan2(outerPts[i].y - this.summit.y, outerPts[i].x - this.summit.x);
      const crestDot = Math.cos(crestAngle) * this.lightDir.x + Math.sin(crestAngle) * this.lightDir.y;
      ridgeLines.push({
        d: `M${fmt(rimOuterPts[i].x)},${fmt(rimOuterPts[i].y)} L${fmt(outerPts[i].x * 0.96)},${fmt(outerPts[i].y * 0.96)}`,
        stroke: crestDot > 0.15 ? "#95A1B8" : crestDot < -0.25 ? "#0E1119" : "#5D667B",
        width: crestDot > 0.2 ? 1.55 : 1.15,
        opacity: crestDot > 0.2 ? 0.56 : 0.42,
      });

      // Eroded gully shadow line tucked between spurs
      ridgeLines.push({
        d: `M${fmt((rimOuterPts[i].x + rimOuterPts[next].x) * 0.5)},${fmt((rimOuterPts[i].y + rimOuterPts[next].y) * 0.5)} L${fmt(midValleyPts[i].x * 0.94)},${fmt(midValleyPts[i].y * 0.94)}`,
        stroke: "#0D1018",
        width: 1.35,
        opacity: 0.48,
      });
    }

    // Scattered rocky basalt scree tufts around the lower slopes
    const screePebbles = Array.from({ length: 24 }).map((_, i) => {
      const a = hashSeed(seed + i * 41.3) * Math.PI * 2;
      const dist = 48 + hashSeed(seed + i * 43.9) * 26;
      const lit = Math.cos(a) * this.lightDir.x + Math.sin(a) * this.lightDir.y > 0;
      return {
        x: Math.cos(a) * dist,
        y: Math.sin(a) * dist,
        r: 1.6 + hashSeed(seed + i * 47.1) * 2.2,
        fill: lit ? "#636B80" : "#1D212D",
        opacity: 0.55 + hashSeed(seed + i * 51.3) * 0.25,
      };
    });

    // Interleaved jagged silhouette combining outer spurs and recessed valleys
    const combinedBase: Vec2[] = [];
    for (let i = 0; i < this.sectors; i++) {
      combinedBase.push(outerPts[i]);
      combinedBase.push(midValleyPts[i]);
    }

    // Glowing cooling lava cracks radiating inside the sunken caldera floor
    const lavaFissures = [0.4, 2.2, 4.1, 5.4].map((ang, idx) => {
      const x1 = this.summit.x + Math.cos(ang) * 2.5;
      const y1 = this.summit.y + Math.sin(ang) * 2.5;
      const x2 = this.summit.x + Math.cos(ang + (idx % 2 === 0 ? 0.22 : -0.18)) * 6.4;
      const y2 = this.summit.y + Math.sin(ang + (idx % 2 === 0 ? 0.22 : -0.18)) * 6.4;
      const x3 = this.summit.x + Math.cos(ang - 0.1) * 9.8;
      const y3 = this.summit.y + Math.sin(ang - 0.1) * 9.8;
      return `M${fmt(x1)},${fmt(y1)} L${fmt(x2)},${fmt(y2)} L${fmt(x3)},${fmt(y3)}`;
    });

    return {
      shadowPath: buildClosedCurvePath(shadowPts),
      apronPath: buildClosedCurvePath(apronPts),
      basePath: buildClosedPolygonPath(combinedBase),
      rimOuterPath: buildClosedPolygonPath(rimOuterPts),
      rimInnerPath: buildClosedPolygonPath(rimInnerPts),
      pitPath: buildClosedPolygonPath(pitPts),
      facets,
      ridgeLines,
      screePebbles,
      lavaFissures,
      summitX: this.summit.x,
      summitY: this.summit.y,
    };
  }

  private pushSlopeFacet(
    out: RidgeFacet[],
    key: string,
    rimRidge: Vec2,
    outerRidge: Vec2,
    outerValley: Vec2,
    rimAdj: Vec2,
    snowRidge: Vec2,
    snowValley: Vec2,
    jitterIdx: number
  ): void {
    const rimValleyMid: Vec2 = {
      x: (rimRidge.x + rimAdj.x) * 0.5,
      y: (rimRidge.y + rimAdj.y) * 0.5,
    };

    // Approximate top-down facet slope orientation relative to key sunlight
    const cx = (outerRidge.x + outerValley.x) * 0.5 - this.summit.x;
    const cy = (outerRidge.y + outerValley.y) * 0.5 - this.summit.y;
    const len = Math.hypot(cx, cy) || 1;
    const nx = cx / len;
    const ny = cy / len;
    const dot = nx * this.lightDir.x + ny * this.lightDir.y;

    // Subtle facet-to-facet tonal variation so adjacent spurs feel hand-chiselled
    const sideBias = jitterIdx % 2 === 0 ? 0.08 : -0.09;
    const light = Math.max(0, Math.min(1, 0.5 + dot * 0.52 + sideBias));
    const isSunlit = light > 0.52;

    const rockFill = mixHex("#1B1F2B", "#6F7890", light);
    const snowFill = mixHex("#8AA4C4", "#FFFFFF", Math.min(1, light * 1.12));
    const snowStroke = mixHex("#677E9C", "#DCE7F5", light);

    // Leave a tiny bare scorched basalt edge right against the hot caldera rim
    const collarT = 0.07;
    const snowStartRidge: Vec2 = {
      x: rimRidge.x + (outerRidge.x - rimRidge.x) * collarT,
      y: rimRidge.y + (outerRidge.y - rimRidge.y) * collarT,
    };
    const snowStartValley: Vec2 = {
      x: rimValleyMid.x + (outerValley.x - rimValleyMid.x) * collarT,
      y: rimValleyMid.y + (outerValley.y - rimValleyMid.y) * collarT,
    };

    out.push({
      key,
      rockPoints: polygonPoints([rimRidge, outerRidge, outerValley, rimValleyMid]),
      rockFill,
      snowPoints: polygonPoints([snowStartRidge, snowRidge, snowValley, snowStartValley]),
      snowFill,
      snowStroke,
      isSunlit,
    });
  }
}

const volcanoBuilder = new TopDownVolcanoBuilder();

/**
 * Overhead 2.5D illustrated snowcapped volcanic peak seen from directly above.
 * Features directional sunlit/shadowed basalt ridge spurs, jagged alpine snow tongues
 * radiating down gullies, recessed glowing caldera crater, and drifting steam plume.
 */
export const SnowcappedVolcanoProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  plumeShift?: number;
  idPrefix?: string;
  layer?: "all" | "base" | "peak";
}> = ({ x, y, scale = 1, plumeShift = 0, idPrefix = "s9-volc", layer = "all" }) => {
  const geo = useMemo(() => volcanoBuilder.build(17), []);
  const showBase = layer === "all" || layer === "base";
  const showPeak = layer === "all" || layer === "peak";

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {showPeak && (
        <defs>
          <radialGradient id={`${idPrefix}-lava-glow`} cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#FFE580" stopOpacity="0.96" />
            <stop offset="42%" stopColor="#FF6B24" stopOpacity="0.88" />
            <stop offset="76%" stopColor="#A62210" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#1B0D0F" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${idPrefix}-caldera-bounce`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF7E36" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#FF4818" stopOpacity="0" />
          </radialGradient>
        </defs>
      )}

      {showBase && (
        <>
          {/* Directional top-down cast shadow stretching down-right into forest canopy */}
          <path d={geo.shadowPath} fill="#06140B" opacity="0.52" />

          {/* Grounded mossy scree apron blending volcano base into surrounding woods */}
          <path d={geo.apronPath} fill="#163921" stroke="#0B1E11" strokeWidth="1.2" opacity="0.94" />
        </>
      )}

      {showPeak && (
        <>
          {/* Base dark basalt silhouette */}
          <path
            d={geo.basePath}
            fill="#222634"
            stroke="#11141E"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

      {/* Faceted radial basalt slopes */}
      {geo.facets.map((f) => (
        <polygon
          key={`r-${f.key}`}
          points={f.rockPoints}
          fill={f.rockFill}
          stroke={f.rockFill}
          strokeWidth="0.45"
          strokeLinejoin="round"
        />
      ))}

      {/* Lower-slope rocky scree texture flecks */}
      {geo.screePebbles.map((p, i) => (
        <circle
          key={`sc-${i}`}
          cx={fmt(p.x)}
          cy={fmt(p.y)}
          r={fmt(p.r)}
          fill={p.fill}
          opacity={p.opacity.toFixed(2)}
        />
      ))}

      {/* Dramatic jagged alpine snow tongues streaming down gullies from summit */}
      {geo.facets.map((f) => (
        <polygon
          key={`s-${f.key}`}
          points={f.snowPoints}
          fill={f.snowFill}
          stroke={f.snowStroke}
          strokeWidth="0.65"
          strokeLinejoin="round"
        />
      ))}

      {/* Crisp radial ridge spine highlights & deep eroded gully creases */}
      {geo.ridgeLines.map((ln, i) => (
        <path
          key={`rl-${i}`}
          d={ln.d}
          fill="none"
          stroke={ln.stroke}
          strokeWidth={ln.width}
          strokeLinecap="round"
          opacity={ln.opacity}
        />
      ))}

      {/* Subtle outer silhouette ink lock so peak reads crisply over dense trees */}
      <path
        d={geo.basePath}
        fill="none"
        stroke="#10131C"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* Warm subtle magma bounce halo hovering inside upper caldera rim */}
      <circle
        cx={fmt(geo.summitX)}
        cy={fmt(geo.summitY)}
        r="24"
        fill={`url(#${idPrefix}-caldera-bounce)`}
        pointerEvents="none"
      />

      {/* Craggy scorched obsidian summit rim */}
      <path
        d={geo.rimOuterPath}
        fill="#2A2023"
        stroke="#110D10"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Sunlit upper-left bevel highlight on volcanic crater lip */}
      <path
        d={geo.rimOuterPath}
        fill="none"
        stroke="#7A6A6E"
        strokeWidth="1.1"
        strokeDasharray="18 70"
        strokeDashoffset="14"
        opacity="0.72"
      />

      {/* Recessed inner caldera cliff wall */}
      <path
        d={geo.rimInnerPath}
        fill="#1A1214"
        stroke="#3D2622"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Deep sunken volcanic crater pit */}
      <path d={geo.pitPath} fill="#100A0C" />

      {/* Molten lava fissures cracking across crater floor */}
      {geo.lavaFissures.map((d, i) => (
        <path
          key={`lf-${i}`}
          d={d}
          fill="none"
          stroke="#FF5C24"
          strokeWidth={i % 2 === 0 ? "1.4" : "1.0"}
          strokeLinecap="round"
          opacity="0.82"
        />
      ))}

      {/* Recessed glowing magma pool */}
      <ellipse
        cx={fmt(geo.summitX)}
        cy={fmt(geo.summitY)}
        rx="10.2"
        ry="9.4"
        fill={`url(#${idPrefix}-lava-glow)`}
      />
      <ellipse
        cx={fmt(geo.summitX - 0.8)}
        cy={fmt(geo.summitY - 0.6)}
        rx="4.6"
        ry="4.1"
        fill="#FFE37A"
        opacity="0.9"
      />

      {/* Overhead drifting volcanic ash & steam plume curling gently off caldera */}
      <g opacity="0.46" pointerEvents="none">
        <ellipse
          cx={fmt(geo.summitX + 8 + plumeShift * 6)}
          cy={fmt(geo.summitY - 5 - plumeShift * 4)}
          rx="12"
          ry="9.5"
          fill="#DDE5F0"
        />
        <ellipse
          cx={fmt(geo.summitX + 22 + plumeShift * 12)}
          cy={fmt(geo.summitY - 14 - plumeShift * 7)}
          rx="18"
          ry="13"
          fill="#EEF3F9"
          opacity="0.76"
        />
        <ellipse
          cx={fmt(geo.summitX + 40 + plumeShift * 18)}
          cy={fmt(geo.summitY - 22 - plumeShift * 10)}
          rx="20"
          ry="14"
          fill="#FFFFFF"
          opacity="0.45"
        />
      </g>
        </>
      )}
    </g>
  );
};
