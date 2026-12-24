import React from "react";
import { type Shot4FrameState } from "../../logic/sotrShot4State";

interface Shot4ForegroundRoofsProps {
  idPrefix: string;
  frame: Shot4FrameState;
  showRoofs: boolean;
  showSmoke: boolean;
  showLeaves: boolean;
}

const WIND_LEAVES = [
  { x: 40, y: 74, dx: 640, dy: 140, c: "#8C4A2B", r: 28, ph: 0.0 },
  { x: -10, y: 124, dx: 690, dy: 96, c: "#6E3A24", r: -42, ph: 0.2 },
  { x: 120, y: 48, dx: 560, dy: 190, c: "#A66A2E", r: 64, ph: 0.45 },
  { x: 24, y: 214, dx: 640, dy: 82, c: "#544834", r: -18, ph: 0.62 },
  { x: 210, y: 92, dx: 480, dy: 164, c: "#9A522C", r: 52, ph: 0.78 },
  { x: -30, y: 268, dx: 720, dy: 58, c: "#784426", r: 16, ph: 0.14 },
  { x: 86, y: 166, dx: 600, dy: 126, c: "#B57834", r: -66, ph: 0.33 },
  { x: 164, y: 242, dx: 530, dy: 88, c: "#633824", r: 44, ph: 0.88 },
];

/**
 * Layer 1 — Misty District 12 slate rooftops framing bottom corners during the backward
 * aerial glide, layered drifting grey coal smoke plumes, and tumbling wind-blown leaves.
 */
export const Shot4ForegroundRoofs: React.FC<Shot4ForegroundRoofsProps> = ({
  idPrefix,
  frame,
  showRoofs,
  showSmoke,
  showLeaves,
}) => (
  <g pointerEvents="none">
    <defs>
      <pattern id={`${idPrefix}-slate`} width="14" height="8" patternUnits="userSpaceOnUse">
        <rect width="14" height="8" fill="#232832" />
        <path d="M0,4 H14 M0,8 H14 M7,0 V4 M0,4 V8 M14,4 V8" stroke="#13161C" strokeWidth="0.9" />
        <rect x="1" y="0.6" width="5" height="2.8" fill="#323947" opacity="0.55" />
      </pattern>
      <linearGradient id={`${idPrefix}-smoke-grad`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#5D6470" stopOpacity="0" />
        <stop offset="35%" stopColor="#7C838F" stopOpacity="0.46" />
        <stop offset="70%" stopColor="#656C78" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#4A505A" stopOpacity="0" />
      </linearGradient>
    </defs>

    {/* Misty 2.5D slanted District 12 Seam rooftops & brick chimneys framing the glide */}
    {showRoofs && (
      <g>
        {/* Left coal-town 2.5D roof pitch, gable fascia & brick chimney */}
        <polygon points="-36,304 114,332 146,406 -36,406" fill="#191B22" stroke="#0C0E14" strokeWidth="1.6" />
        <polygon
          points="-36,294 114,322 152,406 -36,406"
          fill={`url(#${idPrefix}-slate)`}
          stroke="#0D1016"
          strokeWidth="2"
        />
        <polygon points="-36,294 114,322 110,331 -36,303" fill="#3B424F" stroke="#0E1117" strokeWidth="1.2" />
        <line x1="-36" y1="294" x2="114" y2="322" stroke="#8590A1" strokeWidth="2.2" opacity="0.56" />
        <g>
          <rect x="24" y="274" width="22" height="44" fill="#4E312C" stroke="#18100F" strokeWidth="1.4" />
          <polygon points="46,274 56,269 56,314 46,318" fill="#2A1916" stroke="#120C0B" strokeWidth="1.2" />
          <polygon points="20,270 50,270 59,265 29,265" fill="#634038" stroke="#120C0B" strokeWidth="1.1" />
          <rect x="30" y="261" width="9" height="6" rx="1" fill="#3E2A23" stroke="#120C0B" strokeWidth="1" />
        </g>

        {/* Right coal-town 2.5D roof pitch, gable fascia & crooked brick chimney */}
        <polygon points="722,298 574,328 538,406 722,406" fill="#181A21" stroke="#0C0E14" strokeWidth="1.6" />
        <polygon
          points="722,288 574,318 532,406 722,406"
          fill={`url(#${idPrefix}-slate)`}
          stroke="#0D1016"
          strokeWidth="2"
        />
        <polygon points="722,288 574,318 578,327 722,297" fill="#363D4A" stroke="#0E1117" strokeWidth="1.2" />
        <line x1="722" y1="288" x2="574" y2="318" stroke="#8590A1" strokeWidth="2.2" opacity="0.56" />
        <g>
          <rect x="632" y="268" width="24" height="48" fill="#492D29" stroke="#18100F" strokeWidth="1.4" />
          <polygon points="632,268 622,263 622,311 632,316" fill="#271714" stroke="#120C0B" strokeWidth="1.2" />
          <polygon points="628,264 660,264 650,259 618,259" fill="#5D3C34" stroke="#120C0B" strokeWidth="1.1" />
          <rect x="636" y="255" width="9" height="6" rx="1" fill="#3B2821" stroke="#120C0B" strokeWidth="1" />
        </g>
      </g>
    )}

    {/* Layered drifting grey coal smoke wisps rolling swiftly across frame */}
    {showSmoke && (
      <g opacity="0.72">
        <ellipse
          cx={36 + ((frame.smokeDriftX * 1.15) % 660)}
          cy="266"
          rx="128"
          ry="24"
          fill={`url(#${idPrefix}-smoke-grad)`}
        />
        <ellipse
          cx={590 - ((frame.smokeDriftX * 0.72) % 620)}
          cy="112"
          rx="156"
          ry="26"
          fill={`url(#${idPrefix}-smoke-grad)`}
          opacity="0.6"
        />
        <ellipse
          cx={188 + ((frame.smokeDriftX * 0.9) % 520)}
          cy="332"
          rx="142"
          ry="28"
          fill={`url(#${idPrefix}-smoke-grad)`}
          opacity="0.55"
        />
      </g>
    )}

    {/* Tumbling wind-blown District 12 autumn leaves sweeping across lens */}
    {showLeaves && (
      <g>
        {WIND_LEAVES.map((lf, idx) => {
          const t = (frame.leafT * 1.45 + lf.ph) % 1;
          const lx = lf.x + lf.dx * t;
          const ly = lf.y + lf.dy * t + Math.sin(t * Math.PI * 5 + idx) * 14;
          const rot = lf.r + t * 280;
          return (
            <path
              key={idx}
              d="M-6,0 Q0,-4.2 6,0 Q0,4.2 -6,0 Z"
              fill={lf.c}
              stroke="#24160F"
              strokeWidth="0.65"
              transform={`translate(${lx.toFixed(1)}, ${ly.toFixed(1)}) rotate(${rot.toFixed(1)})`}
              opacity={(0.85 * Math.sin(t * Math.PI)).toFixed(2)}
            />
          );
        })}
      </g>
    )}
  </g>
);
