import React from "react";

/**
 * Rich 2.5D muddy mine-yard terrain, wheel/boot ruts, glossy fire-reflecting puddles,
 * dynamic running boot mud splashes, and Shot-10-style atmospheric dust motes for Shot 12.
 * Split into its own focused module so all Shot 12 files stay well under 24 KB.
 */

export const MineYardMudTerrain: React.FC<{
  idPrefix: string;
  fireSurge: number;
}> = ({ idPrefix, fireSurge }) => {
  const glintOp = Math.min(0.75, 0.38 * fireSurge).toFixed(2);
  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-mud-bank`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3B271D" />
          <stop offset="48%" stopColor="#261812" />
          <stop offset="100%" stopColor="#140C09" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-wet-mud`} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#5C2D18" />
          <stop offset="52%" stopColor="#2A1B14" />
          <stop offset="100%" stopColor="#1A120E" />
        </linearGradient>
      </defs>

      {/* Organic churning mud mounds flanking the mine yard */}
      <path
        d="M-30,278 Q52,262 128,274 Q198,284 268,268 Q348,256 436,272 Q540,286 644,264 L720,274 L720,396 L-30,396 Z"
        fill={`url(#${idPrefix}-mud-bank)`}
      />

      {/* Deep diagonal cart & boot ruts radiating from Shaft 4 toward foreground right */}
      <path
        d="M148,278 Q254,302 368,324 Q478,342 612,356 L588,370 Q456,354 342,334 Q228,312 126,286 Z"
        fill="#19100C"
        opacity="0.86"
      />
      <path
        d="M188,274 Q298,292 418,310 Q522,324 648,334 L632,344 Q508,332 396,318 Q282,300 170,280 Z"
        fill="#160E0A"
        opacity="0.78"
      />
      {/* Wet amber mud rim ridges catching roaring portal glow */}
      <path
        d="M146,279 Q254,303 372,324 Q468,340 554,349"
        fill="none"
        stroke="#8C4924"
        strokeWidth="1.6"
        opacity={glintOp}
      />
      <path
        d="M196,277 Q304,295 422,311"
        fill="none"
        stroke="#B85C28"
        strokeWidth="1.2"
        opacity={glintOp}
      />

      {/* Organic irregular glossy mud puddles reflecting Shaft 4 orange firelight */}
      {[
        { cx: 242, cy: 312, d: "M-48,2 C-42,-10 -8,-12 24,-8 C46,-4 52,8 34,12 C8,16 -38,14 -48,2 Z", rx: 22, ry: 4.2 },
        { cx: 356, cy: 326, d: "M-68,3 C-58,-12 -14,-14 34,-9 C68,-5 76,10 46,15 C10,19 -54,17 -68,3 Z", rx: 32, ry: 5.5 },
        { cx: 486, cy: 322, d: "M-56,2 C-46,-10 -10,-12 28,-8 C54,-4 60,8 36,13 C8,17 -44,14 -56,2 Z", rx: 24, ry: 4.4 },
        { cx: 146, cy: 334, d: "M-58,4 C-44,-12 4,-14 38,-6 C58,0 56,12 26,16 C-8,19 -52,16 -58,4 Z", rx: 26, ry: 4.8 },
      ].map((p, i) => (
        <g key={i} transform={`translate(${p.cx}, ${p.cy})`}>
          <path d={p.d} fill={`url(#${idPrefix}-wet-mud)`} stroke="#100A07" strokeWidth="1.2" />
          <ellipse cx={-p.rx * 0.3} cy="-1" rx={p.rx} ry={p.ry} fill="#B84B1D" opacity={glintOp} />
          <ellipse cx={-p.rx * 0.1} cy="0" rx={p.rx * 0.55} ry={p.ry * 0.5} fill="#FF9A3C" opacity={(parseFloat(glintOp) * 0.65).toFixed(2)} />
        </g>
      ))}

      {/* Sculpted wet mud mounds & heavy coal/mud clots scattered across yard */}
      {[
        [108, 304, 18, 6], [204, 344, 24, 7], [288, 348, 22, 6.5],
        [418, 352, 26, 7.5], [538, 346, 22, 6], [608, 306, 24, 7],
      ].map(([mx, my, rx, ry], idx) => (
        <g key={idx} transform={`translate(${mx}, ${my})`}>
          <ellipse cx="0" cy="0" rx={rx} ry={ry} fill="#2B1C15" stroke="#110B08" strokeWidth="1" />
          <path
            d={`M${-rx * 0.65},${-ry * 0.2} Q0,${-ry * 0.85} ${rx * 0.55},${-ry * 0.15}`}
            fill="none"
            stroke="#6E3D22"
            strokeWidth="1.1"
            opacity="0.58"
          />
        </g>
      ))}
      {/* Fine dark mud splatters and slick gravel flecks */}
      {[
        [168, 298, 2.2], [224, 328, 2.8], [268, 300, 1.9], [308, 336, 3.1],
        [342, 298, 2.0], [394, 338, 2.7], [438, 304, 2.3], [462, 342, 3.0],
        [522, 302, 2.4], [558, 334, 2.6], [122, 326, 2.5], [322, 316, 1.8],
      ].map(([sx, sy, sr], idx) => (
        <ellipse
          key={idx}
          cx={sx}
          cy={sy}
          rx={sr * 1.4}
          ry={sr * 0.72}
          fill={idx % 3 === 0 ? "#4D3224" : "#1A110C"}
          opacity="0.82"
        />
      ))}
    </g>
  );
};

export const RunningMudSplash: React.FC<{
  splash: number;
  width?: number;
  dir?: 1 | -1;
}> = ({ splash, width = 56, dir = 1 }) => {
  const s = Math.max(0, Math.min(1, splash));
  if (s < 0.08) return null;
  return (
    <g pointerEvents="none" transform={`scale(${-dir}, 1)`} opacity={(0.48 + s * 0.45).toFixed(2)}>
      {/* Mud puddle ripple under boot push-off */}
      <ellipse
        cx="4"
        cy="2"
        rx={(width * 0.28 + s * 11).toFixed(1)}
        ry={(2.8 + s * 2.2).toFixed(1)}
        fill="none"
        stroke="#B87A4E"
        strokeWidth="1.0"
        opacity={(0.55 * (1 - s * 0.3)).toFixed(2)}
      />
      {/* Directional brown mud arcs kicking backward behind sprinting heels */}
      {[
        [2, -6, 14, -15],
        [6, -9, 21, -20],
        [10, -5, 27, -12],
      ].map(([x1, y1, x2, y2], idx) => (
        <path
          key={idx}
          d={`M${x1},1 Q${(x1 + x2) * 0.45},${(y1 * s - 2).toFixed(1)} ${(x2 * (0.65 + s * 0.45)).toFixed(1)},${(y2 * s).toFixed(1)}`}
          fill="none"
          stroke={idx === 1 ? "#4F3426" : "#2D1D15"}
          strokeWidth={idx === 1 ? "2.6" : "2.0"}
          strokeLinecap="round"
        />
      ))}
      <circle cx={(18 * s + 6).toFixed(1)} cy={(-17 * s - 2).toFixed(1)} r="2.2" fill="#3B261C" />
      <circle cx={(27 * s + 4).toFixed(1)} cy={(-11 * s - 1).toFixed(1)} r="1.7" fill="#593B2A" />
      <circle cx={(12 * s + 8).toFixed(1)} cy={(-22 * s).toFixed(1)} r="1.4" fill="#6E4932" />
    </g>
  );
};

const SHAFT_DUST_MOTES: Array<[number, number, number]> = [
  [184, 218, 1.5], [216, 198, 1.2], [248, 224, 1.7], [282, 206, 1.3],
  [318, 232, 1.6], [354, 216, 1.1], [388, 242, 1.4], [422, 228, 1.3],
  [264, 256, 1.5], [336, 268, 1.2], [404, 262, 1.6], [462, 248, 1.1],
  [234, 242, 1.3], [296, 246, 1.1],
];

/**
 * Shot 10-style floating warm atmospheric dust motes gated softly inside Shaft 4's
 * diagonal firelight haze — zero bright red/yellow confetti dots across the sky.
 */
export const Shot12AtmosphereDust: React.FC<{
  dustPhase: number;
  fireSurge: number;
}> = ({ dustPhase, fireSurge }) => (
  <g pointerEvents="none" opacity={Math.min(0.85, 0.55 * fireSurge).toFixed(2)}>
    {SHAFT_DUST_MOTES.map(([dx, dy, r], idx) => (
      <circle
        key={idx}
        cx={(dx + Math.sin(dustPhase + idx * 1.4) * 9).toFixed(1)}
        cy={(dy - ((dustPhase * 10 + idx * 6) % 24)).toFixed(1)}
        r={r}
        fill={idx % 2 === 0 ? "#F7E2BC" : "#E8C38C"}
        opacity={(0.22 + 0.24 * Math.sin(dustPhase * 1.3 + idx)).toFixed(2)}
      />
    ))}
  </g>
);
