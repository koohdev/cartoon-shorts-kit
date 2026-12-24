import React from "react";
import { SHOT9_TRIBUTE_COUNT, type Shot9FrameState } from "../../logic/sotrShot9State";

const TOXIC_FLOWER_PALETTES = [
  { main: "#FF3B8D", hi: "#FF9EC7", center: "#FFE36E" }, // electric magenta
  { main: "#FFB82E", hi: "#FFE68A", center: "#9E2A1C" }, // marigold gold
  { main: "#9B4DFF", hi: "#D7B3FF", center: "#FFF08A" }, // poison violet
  { main: "#F04438", hi: "#FFA094", center: "#FFE57A" }, // scarlet poppy
  { main: "#2E90FA", hi: "#9AD0FF", center: "#FFF5A8" }, // cerulean bell
  { main: "#A6E22E", hi: "#E0FF8F", center: "#FF6B2E" }, // toxic chartreuse
] as const;

/**
 * Reusable overhead 50th Hunger Games spiked white-and-blue geometric Cornucopia.
 * Rendered as a crisp faceted alabaster/porcelain horn bristling with dorsal spikes.
 */
export const SpikedCornucopia50: React.FC<{
  idPrefix: string;
  scale?: number;
}> = ({ idPrefix, scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <defs>
      <linearGradient id={`${idPrefix}-porcelain`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="52%" stopColor="#DCE8F5" />
        <stop offset="100%" stopColor="#8DA8C4" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-cobalt`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#2A6FE8" />
        <stop offset="55%" stopColor="#1746A2" />
        <stop offset="100%" stopColor="#0C2254" />
      </linearGradient>
    </defs>

    {/* Crisp grounded directional shadow stretching toward bottom-right */}
    <polygon
      points="-40,-10 38,-22 52,18 6,36 -38,14"
      fill="#0D1F14"
      opacity="0.46"
      transform="translate(8, 10)"
    />

    {/* Geometric blue chevron plinth ring cradling the horn */}
    <polygon
      points="0,-46 42,-20 34,28 -16,42 -46,8 -28,-32"
      fill="#E8EEF5"
      stroke="#1A3A70"
      strokeWidth="2.0"
      opacity="0.96"
    />
    <polygon
      points="0,-38 34,-16 26,22 -14,34 -36,6 -22,-26"
      fill={`url(#${idPrefix}-cobalt)`}
      stroke="#0C1C42"
      strokeWidth="1.4"
      opacity="0.9"
    />

    {/* Recessed obsidian Cornucopia mouth + gleaming golden supply packs & blade glints */}
    <ellipse cx="-24" cy="4" rx="18" ry="23" transform="rotate(-14 -24 4)" fill="#0B1321" stroke="#DCE8F5" strokeWidth="2.2" />
    <rect x="-32" y="-6" width="9" height="8" rx="1.2" fill="#E6B23A" transform="rotate(-18 -27 -2)" />
    <rect x="-28" y="4" width="11" height="7" rx="1.2" fill="#B8C4D4" transform="rotate(14 -22 8)" />
    <line x1="-38" y1="0" x2="-12" y2="-10" stroke="#EAF5FF" strokeWidth="1.6" strokeLinecap="round" />
    <line x1="-36" y1="10" x2="-14" y2="14" stroke="#F5CA5C" strokeWidth="1.4" strokeLinecap="round" />

    {/* Sweeping faceted alabaster-white & cobalt-blue geometric horn body */}
    <polygon
      points="-18,-18 14,-24 42,-6 48,10 18,16 -14,24"
      fill={`url(#${idPrefix}-porcelain)`}
      stroke="#152B4F"
      strokeWidth="1.8"
    />
    {/* Crisp angular cobalt-blue accent facets */}
    <polygon points="-14,-6 14,-12 42,-6 18,4 -12,8" fill={`url(#${idPrefix}-cobalt)`} opacity="0.92" />
    <polygon points="14,-24 42,-6 48,10 26,-4" fill="#6AA5F5" opacity="0.72" />
    <polygon points="-14,24 18,16 48,10 12,4" fill="#9BB8D9" opacity="0.82" />
    {/* Razor-sharp curved white geometric tail tip */}
    <polygon points="42,-6 62,-2 48,10" fill="#F2F7FC" stroke="#152B4F" strokeWidth="1.4" />
    <polygon points="48,10 62,-2 52,14" fill="#1746A2" stroke="#0C1C42" strokeWidth="1.1" />

    {/* Dramatic spiked dorsal fins along Cornucopia ridge */}
    {[
      { x: -12, y: -18, h: 16, w: 6 },
      { x: 0, y: -20, h: 20, w: 6.5 },
      { x: 14, y: -22, h: 18, w: 6 },
      { x: 26, y: -16, h: 14, w: 5.2 },
      { x: 38, y: -9, h: 11, w: 4.5 },
      { x: -6, y: 18, h: -13, w: 5.5 },
      { x: 10, y: 16, h: -15, w: 5.8 },
      { x: 26, y: 12, h: -12, w: 5.0 },
    ].map((sp, i) => (
      <g key={i}>
        <polygon
          points={`${sp.x - sp.w},${sp.y} ${sp.x + sp.w * 0.6},${sp.y} ${sp.x + 2},${sp.y - sp.h}`}
          fill={i % 2 === 0 ? "#FFFFFF" : "#2566D8"}
          stroke="#132645"
          strokeWidth="1.2"
        />
      </g>
    ))}

    {/* Crisp specular crown star glint on white apex */}
    <g transform="translate(8, -14)">
      <path d="M0,-7 L1.5,-1.5 L7,0 L1.5,1.5 L0,7 L-1.5,1.5 L-7,0 L-1.5,-1.5 Z" fill="#FFFFFF" />
    </g>
  </g>
);

/**
 * Reusable raised steel tribute launch pedestal ring + radial walkway spokes.
 */
export const TributePedestalRing: React.FC<{
  radius?: number;
  count?: number;
}> = ({ radius = 152, count = SHOT9_TRIBUTE_COUNT }) => (
  <g>
    {/* 24 subtle radial stone walkway spokes connecting clearing to pedestal circle */}
    {Array.from({ length: count }).map((_, i) => {
      const a = (i / count) * Math.PI * 2;
      const x1 = Math.cos(a) * 63;
      const y1 = Math.sin(a) * 63;
      const x2 = Math.cos(a) * (radius - 9);
      const y2 = Math.sin(a) * (radius - 9);
      return (
        <line
          key={`sp-${i}`}
          x1={x1.toFixed(1)}
          y1={y1.toFixed(1)}
          x2={x2.toFixed(1)}
          y2={y2.toFixed(1)}
          stroke="#D7D2C5"
          strokeWidth={i % 4 === 0 ? "2.6" : "1.1"}
          opacity={i % 4 === 0 ? "0.42" : "0.22"}
        />
      );
    })}

    {/* Brushed-steel circular tribute track connecting all 48 launch plates */}
    <circle cx="0" cy="0" r={radius} fill="none" stroke="#2D343E" strokeWidth="14" opacity="0.68" />
    <circle cx="0" cy="0" r={radius} fill="none" stroke="#8F9BAD" strokeWidth="2.2" opacity="0.45" />

    {/* 48 individual hydraulic launch plates */}
    {Array.from({ length: count }).map((_, i) => {
      const deg = i * (360 / count);
      return (
        <g key={`pd-${i}`} transform={`rotate(${deg}) translate(0, ${-radius})`}>
          <circle cx="0.8" cy="1.2" r="8.2" fill="#0B1910" opacity="0.52" />
          <circle cx="0" cy="0" r="7.4" fill="#46505E" stroke="#181D24" strokeWidth="1.2" />
          <circle cx="0" cy="0" r="5.4" fill="#9AA6B8" stroke="#2B333E" strokeWidth="0.7" />
          <circle cx="0" cy="0" r="3.4" fill="#2A323D" />
          <circle cx="-1.5" cy="-1.5" r="1.2" fill="#F2F7FF" opacity="0.58" />
        </g>
      );
    })}
  </g>
);

/**
 * Lush multi-petal scalloped wildflower blossom (no flat polka-dot circles!).
 */
const MultiPetalBloom: React.FC<{
  x: number;
  y: number;
  r: number;
  main: string;
  hi: string;
  center: string;
  rot?: number;
}> = ({ x, y, r, main, hi, center, rot = 0 }) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${rot.toFixed(0)})`}>
    {/* Subtle dark green leaf bed tucked behind petals */}
    <ellipse cx={-r * 0.9} cy={r * 0.3} rx={r * 0.65} ry={r * 0.32} fill="#185427" transform="rotate(-24)" />
    <ellipse cx={r * 0.9} cy={-r * 0.2} rx={r * 0.6} ry={r * 0.3} fill="#1F6630" transform="rotate(28)" />
    {/* Five overlapping rounded petals */}
    {[0, 72, 144, 216, 288].map((deg) => (
      <ellipse
        key={deg}
        cx="0"
        cy={-r * 0.66}
        rx={r * 0.44}
        ry={r * 0.62}
        fill={main}
        transform={`rotate(${deg})`}
      />
    ))}
    {/* Sunlit petal tips & bright center pollen heart */}
    {[36, 180, 300].map((deg) => (
      <circle
        key={deg}
        cx={Math.sin((deg * Math.PI) / 180) * r * 0.62}
        cy={-Math.cos((deg * Math.PI) / 180) * r * 0.62}
        r={r * 0.24}
        fill={hi}
        opacity="0.72"
      />
    ))}
    <circle cx="0" cy="0" r={r * 0.38} fill={center} />
  </g>
);

/**
 * Layer 3 — Vivid toxic wildflower stripes fanning across the emerald meadow,
 * rippling smoothly outward like color waves, plus pedestal ring & spiked Cornucopia.
 */
export const Shot9CornucopiaAndFlowers: React.FC<{
  idPrefix: string;
  frame: Shot9FrameState;
  showFlowers: boolean;
  showCornucopia: boolean;
  flowerVibrance: number;
}> = ({ idPrefix, frame, showFlowers, showCornucopia, flowerVibrance }) => {
  const vibOpacity = Math.min(1, 0.62 + flowerVibrance * 0.34);

  return (
    <g>
      {/* Vivid scalloped toxic wildflower beds rippling smoothly like colored waves */}
      {showFlowers && (
        <g opacity={vibOpacity.toFixed(2)}>
          {/* Soft dark-emerald stem beds grounding concentric floral rings */}
          {[76, 100, 124].map((ringR) => (
            <circle key={`bed-${ringR}`} cx="0" cy="0" r={ringR} fill="none" stroke="#1E5E2A" strokeWidth="10" opacity="0.46" />
          ))}

          {/* Three lush concentric wildflower wave rings */}
          {[76, 100, 124].map((ringR, rIdx) => {
            const count = 24 + rIdx * 10;
            return Array.from({ length: count }).map((_, i) => {
              const pal = TOXIC_FLOWER_PALETTES[(i + rIdx * 2) % TOXIC_FLOWER_PALETTES.length];
              const wave = Math.sin(frame.flowerWave - rIdx * 1.4 + (i / count) * Math.PI * 6);
              const rShift = ringR + wave * 2.4 * Math.min(1.35, frame.windGust);
              const a = (i / count) * Math.PI * 2 + rIdx * 0.08;
              return (
                <MultiPetalBloom
                  key={`fl-${rIdx}-${i}`}
                  x={Math.cos(a) * rShift}
                  y={Math.sin(a) * rShift}
                  r={4.2 + 0.9 * (0.5 + 0.5 * wave)}
                  main={pal.main}
                  hi={pal.hi}
                  center={pal.center}
                  rot={i * 37 + rIdx * 23}
                />
              );
            });
          })}

          {/* 24 bold radial toxic wildflower stripes radiating outside the 48-pedestal ring */}
          {Array.from({ length: 24 }).map((_, sIdx) => {
            const pal = TOXIC_FLOWER_PALETTES[sIdx % TOXIC_FLOWER_PALETTES.length];
            const deg = sIdx * 15;
            const wave = Math.sin(frame.flowerWave + sIdx * 0.52);
            return (
              <g key={`st-${sIdx}`} transform={`rotate(${deg})`}>
                <line x1="0" y1="-166" x2="0" y2="-212" stroke="#195224" strokeWidth="7" strokeLinecap="round" opacity="0.45" />
                {[170, 182, 194, 206].map((dr, di) => {
                  const wobble = Math.sin(frame.flowerWave - di * 0.9 + sIdx * 0.6) * 1.9;
                  return (
                    <MultiPetalBloom
                      key={di}
                      x={wobble}
                      y={-dr}
                      r={3.8 + (di === 1 ? 0.9 : 0) + wave * 0.45}
                      main={pal.main}
                      hi={pal.hi}
                      center={pal.center}
                      rot={di * 53 + sIdx * 19}
                    />
                  );
                })}
              </g>
            );
          })}
        </g>
      )}

      {/* 48 raised steel tribute pedestals + radial walkways */}
      <TributePedestalRing radius={152} count={SHOT9_TRIBUTE_COUNT} />

      {/* Center hero Spiked White-and-Blue Geometric Cornucopia */}
      {showCornucopia && (
        <g transform="translate(0, 0)">
          <SpikedCornucopia50 idPrefix={`${idPrefix}-corn`} scale={0.96} />
        </g>
      )}
    </g>
  );
};
