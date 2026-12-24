import React from "react";
import { type Shot1FrameState } from "../../logic/haymitchShot1State";

interface SubAForegroundProps {
  idPrefix: string;
  frame: Shot1FrameState;
  showDebris: boolean;
}

const FLYING_BOLTS = [
  { x0: 428, y0: 146, vx: -290, vy: -95, size: 0.85, spin: 42, phase: 0 },
  { x0: 486, y0: 256, vx: -210, vy: 82, size: 0.95, spin: -58, phase: 0.35 },
  { x0: 426, y0: 298, vx: -285, vy: 28, size: 0.78, spin: 74, phase: 0.65 },
  { x0: 510, y0: 162, vx: 165, vy: -115, size: 0.92, spin: 52, phase: 0.2 },
  { x0: 522, y0: 242, vx: 148, vy: 94, size: 1.05, spin: -36, phase: 0.5 },
];

const SPARK_STREAKS = [
  { sx: 410, sy: 185, dx: -165, dy: -62, ph: 0 },
  { sx: 446, sy: 205, dx: -210, dy: 28, ph: 1 },
  { sx: 432, sy: 178, dx: -145, dy: 76, ph: 2 },
  { sx: 468, sy: 218, dx: 140, dy: -88, ph: 3 },
  { sx: 452, sy: 196, dx: -240, dy: -22, ph: 4 },
  { sx: 420, sy: 222, dx: -195, dy: 58, ph: 5 },
  { sx: 486, sy: 186, dx: 155, dy: 64, ph: 6 },
  { sx: 400, sy: 200, dx: -265, dy: -46, ph: 7 },
  { sx: 440, sy: 232, dx: -125, dy: 96, ph: 8 },
  { sx: 472, sy: 172, dx: 112, dy: -110, ph: 9 },
];

const SPRAY_DROPS = [
  { x: 184, y: 178, r: 4.5, ph: 0 },
  { x: 122, y: 212, r: 6.2, ph: 1 },
  { x: 76, y: 168, r: 5.2, ph: 2 },
  { x: 318, y: 262, r: 4.0, ph: 3 },
  { x: 156, y: 294, r: 5.8, ph: 4 },
  { x: 64, y: 268, r: 7.4, ph: 5 },
  { x: 368, y: 154, r: 3.4, ph: 6 },
  { x: 286, y: 312, r: 5.0, ph: 7 },
  { x: 228, y: 128, r: 4.4, ph: 8 },
];

/**
 * Layer 1 — Foreground theatrical arch silhouette, close-to-lens wet conduit pipe,
 * flying sheared iron bolts & hex nuts, streaking incandescent orange sparks,
 * and pressurized white water spray droplets whipping right past the camera lens.
 */
export const SubAForeground: React.FC<SubAForegroundProps> = ({
  idPrefix,
  frame,
  showDebris,
}) => {
  const t = (frame.tick % 14) / 14;

  return (
    <g pointerEvents="none">
      {/* Dark foreground silhouette framing brackets & upper wet iron pipe */}
      <g fill="#080B12" opacity="0.92">
        <path d="M0,0 L122,0 L62,48 L0,96 Z" />
        <path d="M686,0 L566,0 L638,54 L686,104 Z" />
        <path d="M0,336 L68,386 L0,386 Z" />
        <path d="M686,328 L612,386 L686,386 Z" />
        {/* Thick silhouetted foreground conduit crossing top-right corner */}
        <path d="M518,-6 L692,76 L692,94 L498,-6 Z" fill="#0E131D" />
        <line x1="518" y1="-4" x2="688" y2="76" stroke="#FF8D3A" strokeWidth="1.2" opacity="0.34" />
      </g>

      {showDebris && (
        <g>
          {/* Flying sheared steel iron bolts & spinning hex nuts rushing toward camera */}
          {FLYING_BOLTS.map((b, idx) => {
            const p = (t + b.phase) % 1;
            const bx = b.x0 + b.vx * p;
            const by = b.y0 + b.vy * p + p * p * 38;
            const scale = b.size * (0.65 + p * 0.95);
            const rot = frame.tick * b.spin + idx * 35;
            return (
              <g
                key={idx}
                transform={`translate(${bx.toFixed(1)}, ${by.toFixed(1)}) rotate(${rot}) scale(${scale.toFixed(2)})`}
              >
                {/* Motion streak behind bolt */}
                <line
                  x1="-18"
                  y1="0"
                  x2="0"
                  y2="0"
                  stroke="#FFA852"
                  strokeWidth="1.4"
                  opacity={(0.48 * (1 - p)).toFixed(2)}
                />
                {idx % 2 === 0 ? (
                  <>
                    {/* Hex bolt */}
                    <rect x="-2" y="-3" width="11" height="6" rx="1" fill="#465669" stroke="#0D1118" strokeWidth="0.9" />
                    <polygon points="-7,-5 -2,-5 -2,5 -7,5 -9,0" fill="#7D91A8" stroke="#0D1118" strokeWidth="0.9" />
                    <line x1="1" y1="-3" x2="1" y2="3" stroke="#1E2733" strokeWidth="1" />
                    <line x1="5" y1="-3" x2="5" y2="3" stroke="#1E2733" strokeWidth="1" />
                    <line x1="-6" y1="-3" x2="-3" y2="-3" stroke="#FFE09E" strokeWidth="1.1" />
                  </>
                ) : (
                  <>
                    {/* Spinning washer / nut */}
                    <polygon
                      points="-5,-5 5,-5 7,0 5,5 -5,5 -7,0"
                      fill="#5A687A"
                      stroke="#101621"
                      strokeWidth="1"
                    />
                    <circle cx="0" cy="0" r="2.6" fill="#0B0F17" />
                  </>
                )}
              </g>
            );
          })}

          {/* Blazing orange spark streaks shooting outward across the lens */}
          <g filter={`url(#${idPrefix}-bloom)`} strokeLinecap="round">
            {SPARK_STREAKS.map((s, idx) => {
              const p = ((frame.tick + s.ph * 2) % 10) / 10;
              const x1 = s.sx + s.dx * p;
              const y1 = s.sy + s.dy * p;
              const x2 = x1 + s.dx * 0.14;
              const y2 = y1 + s.dy * 0.14;
              return (
                <line
                  key={idx}
                  x1={x1.toFixed(1)}
                  y1={y1.toFixed(1)}
                  x2={x2.toFixed(1)}
                  y2={y2.toFixed(1)}
                  stroke={idx % 3 === 0 ? "#FFF4B0" : "#FF9632"}
                  strokeWidth={idx % 2 === 0 ? "2.4" : "1.6"}
                  opacity={(0.92 - p * 0.65).toFixed(2)}
                />
              );
            })}
          </g>

          {/* Foreground blurred white-cyan pressurized water spray droplets whipping past camera */}
          <g fill="#E6FBFF">
            {SPRAY_DROPS.map((d, idx) => {
              const p = ((frame.tick + d.ph) % 7) / 7;
              const dx = d.x - p * 54;
              const dy = d.y + (idx % 2 === 0 ? -1 : 1) * p * 18;
              return (
                <ellipse
                  key={idx}
                  cx={dx.toFixed(1)}
                  cy={dy.toFixed(1)}
                  rx={d.r * 1.45}
                  ry={d.r * 0.68}
                  transform={`rotate(-14 ${dx.toFixed(1)} ${dy.toFixed(1)})`}
                  opacity={(0.34 + (1 - p) * 0.34).toFixed(2)}
                />
              );
            })}
          </g>
        </g>
      )}
    </g>
  );
};
