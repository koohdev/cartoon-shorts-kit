import React from "react";
import { type Shot10FrameState } from "../../logic/sotrShot10State";

/**
 * Reusable standalone 2.5D Hanging Dried Herbs bundle prop.
 */
export const DriedHerbBundleProp: React.FC<{
  color?: string;
  accent?: string;
  scale?: number;
  swayDeg?: number;
}> = ({ color = "#5B6B46", accent = "#9E788E", scale = 1, swayDeg = 0 }) => (
  <g transform={`rotate(${swayDeg}) scale(${scale})`}>
    {/* Hanging hemp twine cord */}
    <line x1="0" y1="0" x2="0" y2="18" stroke="#A68B64" strokeWidth="1.3" />
    {/* Tied herb bundle collar */}
    <rect x="-4.5" y="15" width="9" height="4.5" rx="1" fill="#8C6D46" stroke="#362614" strokeWidth="0.7" />
    {/* Layered drooping stems & dried leaves */}
    <path d="M-2,19 L-12,50 L-5,46 L0,58 L6,47 L12,52 L2,19 Z" fill={color} stroke="#232B1B" strokeWidth="1" />
    <path d="M-1,20 L-7,44 M0,20 L0,52 M1,20 L7,45" stroke="#364028" strokeWidth="0.9" opacity="0.65" />
    {/* Dried lavender / yarrow buds */}
    <circle cx="-10" cy="48" r="2.2" fill={accent} />
    <circle cx="-4" cy="46" r="2.0" fill={accent} />
    <circle cx="0" cy="57" r="2.4" fill={accent} />
    <circle cx="6" cy="47" r="2.0" fill={accent} />
    <circle cx="10" cy="50" r="2.1" fill={accent} />
  </g>
);

const DUST_MOTES: Array<[number, number, number]> = [
  [124, 128, 1.8], [168, 162, 1.3], [212, 198, 2.1], [248, 146, 1.4],
  [276, 224, 1.7], [312, 184, 1.2], [338, 258, 2.0], [372, 212, 1.5],
  [404, 276, 1.3], [438, 236, 1.8], [462, 294, 1.2], [192, 246, 1.6],
  [292, 292, 1.4], [354, 164, 1.1],
];

interface Shot10ForegroundHerbsProps {
  frame: Shot10FrameState;
  showHerbs: boolean;
}

/**
 * Layer 1 — Foreground depth-framing hanging dried herbs swaying near the lens
 * and glowing golden dawn dust motes floating inside the window sunbeam.
 */
export const Shot10ForegroundHerbs: React.FC<Shot10ForegroundHerbsProps> = ({
  frame,
  showHerbs,
}) => {
  if (!showHerbs) return null;

  return (
    <g pointerEvents="none">
      {/* Sagging overhead hemp twine strung near ceiling */}
      <path d="M-8,12 Q180,38 380,14 Q540,4 694,20" fill="none" stroke="#6E5538" strokeWidth="1.6" opacity="0.82" />

      {/* Hanging dried herbs swaying gently on morning draft */}
      <g transform="translate(86, 18)">
        <DriedHerbBundleProp color="#4F633B" accent="#B88CB0" scale={1.18} swayDeg={frame.herbSwayDeg} />
      </g>
      <g transform="translate(164, 24)">
        <DriedHerbBundleProp color="#697547" accent="#DEC678" scale={0.96} swayDeg={frame.herbSwayDeg * 1.18} />
      </g>
      <g transform="translate(278, 20)">
        <DriedHerbBundleProp color="#4A5C38" accent="#9A76A6" scale={0.88} swayDeg={frame.herbSwayDeg * 0.85} />
      </g>
      <g transform="translate(496, 10)">
        <DriedHerbBundleProp color="#5E6E42" accent="#C9986E" scale={1.12} swayDeg={frame.herbSwayDeg * 1.12} />
      </g>
      <g transform="translate(612, 16)">
        <DriedHerbBundleProp color="#425432" accent="#DEC270" scale={1.24} swayDeg={frame.herbSwayDeg * 0.92} />
      </g>

      {/* Luminous floating dust motes caught inside the pale dawn sunbeam */}
      {DUST_MOTES.map(([dx, dy, r], idx) => (
        <circle
          key={idx}
          cx={(dx + Math.sin(frame.dustPhase + idx * 1.3) * 8).toFixed(1)}
          cy={(dy - ((frame.progress * 34 + idx * 7) % 22)).toFixed(1)}
          r={r}
          fill="#FFF2C4"
          opacity={(0.36 + 0.34 * Math.sin(frame.dustPhase * 1.5 + idx)).toFixed(2)}
        />
      ))}
    </g>
  );
};
