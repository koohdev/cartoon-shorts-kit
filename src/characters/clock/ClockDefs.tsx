import React from "react";
import { type ClockHazardMode, type ClockMoodPalette } from "../../logic/clockState";

interface ClockDefsProps {
  idPrefix: string;
  mood: ClockMoodPalette;
  hazardMode: ClockHazardMode;
  hazardIntensity: number;
}

const HAZARD_COLORS: Record<ClockHazardMode, [string, string]> = {
  lightning: ["#7CE4FF", "#FFFFFF"],
  fog: ["#A4E856", "#3E7A38"],
  bloodrain: ["#FF5E5E", "#7D1620"],
  tidal: ["#66F0E8", "#187A9E"],
};

export const ClockDefs: React.FC<ClockDefsProps> = ({
  idPrefix,
  mood,
  hazardMode,
  hazardIntensity,
}) => {
  const [hazA, hazB] = HAZARD_COLORS[hazardMode];
  const glowOp = Math.min(0.85, 0.25 + hazardIntensity * 0.36);

  return (
    <defs>
      <linearGradient id={`${idPrefix}-sky`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor={mood.skyTop} />
        <stop offset="52%" stopColor={mood.skyMid} />
        <stop offset="100%" stopColor={mood.skyHorizon} />
      </linearGradient>

      <radialGradient id={`${idPrefix}-sun`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={mood.sunGlow} stopOpacity="0.92" />
        <stop offset="38%" stopColor={mood.sunGlow} stopOpacity="0.34" />
        <stop offset="100%" stopColor={mood.sunGlow} stopOpacity="0" />
      </radialGradient>

      <radialGradient id={`${idPrefix}-lagoon`} cx="52%" cy="46%" r="56%">
        <stop offset="0%" stopColor={mood.lagoonShallow} />
        <stop offset="48%" stopColor={mood.lagoonMid} />
        <stop offset="100%" stopColor={mood.lagoonDeep} />
      </radialGradient>

      <radialGradient id={`${idPrefix}-beach`} cx="74%" cy="48%" r="58%">
        <stop offset="0%" stopColor={mood.beachLit} />
        <stop offset="58%" stopColor={mood.beachSand} />
        <stop offset="100%" stopColor={mood.rockDark} stopOpacity="0.88" />
      </radialGradient>

      <linearGradient id={`${idPrefix}-haze`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor={mood.haze} stopOpacity="0" />
        <stop offset="55%" stopColor={mood.haze} stopOpacity="0.45" />
        <stop offset="100%" stopColor={mood.haze} stopOpacity="0.08" />
      </linearGradient>

      <linearGradient id={`${idPrefix}-rock-face`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={mood.rockLit} />
        <stop offset="46%" stopColor={mood.rockMid} />
        <stop offset="100%" stopColor={mood.rockDark} />
      </linearGradient>

      <linearGradient id={`${idPrefix}-corn-lit`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={mood.cornRim} />
        <stop offset="42%" stopColor={mood.cornLit} />
        <stop offset="100%" stopColor={mood.cornMid} />
      </linearGradient>

      <linearGradient id={`${idPrefix}-corn-mid`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor={mood.cornLit} />
        <stop offset="50%" stopColor={mood.cornMid} />
        <stop offset="100%" stopColor={mood.cornDark} />
      </linearGradient>

      <linearGradient id={`${idPrefix}-corn-dark`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={mood.cornMid} stopOpacity="0.72" />
        <stop offset="100%" stopColor="#121418" />
      </linearGradient>

      <radialGradient id={`${idPrefix}-hazard-glow`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={hazB} stopOpacity={glowOp} />
        <stop offset="45%" stopColor={hazA} stopOpacity={glowOp * 0.55} />
        <stop offset="100%" stopColor={hazA} stopOpacity="0" />
      </radialGradient>

      <linearGradient id={`${idPrefix}-hazard-wedge`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={hazA} stopOpacity={glowOp * 0.62} />
        <stop offset="100%" stopColor={hazB} stopOpacity={glowOp * 0.16} />
      </linearGradient>

      <linearGradient id={`${idPrefix}-crate`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#EFF4FA" />
        <stop offset="52%" stopColor="#A5B3C2" />
        <stop offset="100%" stopColor="#586370" />
      </linearGradient>

      <linearGradient id={`${idPrefix}-dome`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor={mood.sunGlow} stopOpacity="0.22" />
        <stop offset="55%" stopColor={hazA} stopOpacity="0.1" />
        <stop offset="100%" stopColor={hazA} stopOpacity="0" />
      </linearGradient>

      <filter id={`${idPrefix}-soft`} x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="5" />
      </filter>

      <filter id={`${idPrefix}-glow-sm`} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="2.5" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>

      <pattern
        id={`${idPrefix}-hex`}
        width="26"
        height="22.5"
        patternUnits="userSpaceOnUse"
      >
        <path
          d="M13,0 L26,7.5 L26,15 L13,22.5 L0,15 L0,7.5 Z"
          fill="none"
          stroke={mood.cornRim}
          strokeWidth="0.65"
          opacity="0.26"
        />
      </pattern>
    </defs>
  );
};
