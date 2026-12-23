import React from "react";
import { type CitadelTimelineMode } from "../../logic/studioState";

export interface CitadelDefsProps {
  idPrefix: string;
  timelineMode: CitadelTimelineMode;
  glowIntensity: number;
}

export const CITADEL_THEME: Record<
  CitadelTimelineMode,
  {
    voidTop: string;
    voidMid: string;
    voidLow: string;
    ringCore: string;
    ringMid: string;
    ringHalo: string;
    kintsugi: string;
    rayColor: string;
    branchA: string;
    branchB: string;
  }
> = {
  sacred: {
    voidTop: "#05060F",
    voidMid: "#110F24",
    voidLow: "#241B36",
    ringCore: "#FFFCE8",
    ringMid: "#F7D372",
    ringHalo: "#C98532",
    kintsugi: "#F0BF4C",
    rayColor: "#FFE296",
    branchA: "#F7C862",
    branchB: "#B49BFF",
  },
  branching: {
    voidTop: "#060514",
    voidMid: "#170F30",
    voidLow: "#2D1942",
    ringCore: "#FFF8F0",
    ringMid: "#F5A855",
    ringHalo: "#8F52E8",
    kintsugi: "#FFB84D",
    rayColor: "#E8B4FF",
    branchA: "#FF5C7C",
    branchB: "#5CE1FF",
  },
  shattered: {
    voidTop: "#040814",
    voidMid: "#0E1833",
    voidLow: "#231B45",
    ringCore: "#E8FEFF",
    ringMid: "#62E0FF",
    ringHalo: "#A866FF",
    kintsugi: "#78E8FF",
    rayColor: "#9AE8FF",
    branchA: "#FF7052",
    branchB: "#62E8FF",
  },
};

export const CitadelDefs: React.FC<CitadelDefsProps> = ({
  idPrefix,
  timelineMode,
  glowIntensity,
}) => {
  const t = CITADEL_THEME[timelineMode];
  const g = Math.min(1.35, 0.55 + glowIntensity * 0.52);

  return (
    <defs>
      {/* Deep End-of-Time Cosmic Void */}
      <linearGradient id={`${idPrefix}-void`} x1="0" y1="0" x2="0.1" y2="1">
        <stop offset="0%" stopColor={t.voidTop} />
        <stop offset="56%" stopColor={t.voidMid} />
        <stop offset="100%" stopColor={t.voidLow} />
      </linearGradient>

      {/* Blazing Sacred Timeline Backlight Nebula */}
      <radialGradient id={`${idPrefix}-timeline-glow`} cx="50%" cy="42%" r="54%">
        <stop offset="0%" stopColor={t.ringCore} stopOpacity={Math.min(0.9, 0.65 * g)} />
        <stop offset="28%" stopColor={t.ringMid} stopOpacity={Math.min(0.65, 0.44 * g)} />
        <stop offset="65%" stopColor={t.ringHalo} stopOpacity={Math.min(0.32, 0.2 * g)} />
        <stop offset="100%" stopColor={t.ringHalo} stopOpacity="0" />
      </radialGradient>

      {/* Volumetric God-Rays pouring through Gothic Arched Windows */}
      <linearGradient id={`${idPrefix}-godray`} x1="0.5" y1="0" x2="0.5" y2="1">
        <stop offset="0%" stopColor={t.rayColor} stopOpacity={Math.min(0.34, 0.22 * g)} />
        <stop offset="55%" stopColor={t.ringHalo} stopOpacity={Math.min(0.14, 0.09 * g)} />
        <stop offset="100%" stopColor={t.ringHalo} stopOpacity="0" />
      </linearGradient>

      {/* 2.5D Obsidian Stone Architecture Silhouettes (Mid -> Dark Foreground) */}
      <linearGradient id={`${idPrefix}-stone-far`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1B1932" />
        <stop offset="100%" stopColor="#0E0E1F" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-stone-mid`} x1="0" y1="0" x2="1" y2="0.3">
        <stop offset="0%" stopColor="#0C0D1B" />
        <stop offset="50%" stopColor="#18172E" />
        <stop offset="100%" stopColor="#0B0C18" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-stone-left`} x1="0" y1="0.2" x2="1" y2="0.3">
        <stop offset="0%" stopColor="#0A0B17" />
        <stop offset="78%" stopColor="#17162B" />
        <stop offset="100%" stopColor="#382B42" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-stone-right`} x1="1" y1="0.2" x2="0" y2="0.3">
        <stop offset="0%" stopColor="#0A0B17" />
        <stop offset="78%" stopColor="#17162B" />
        <stop offset="100%" stopColor="#382B42" />
      </linearGradient>

      {/* 2.5D Perspective Obsidian Flagstone Floor */}
      <linearGradient id={`${idPrefix}-floor`} x1="0.5" y1="0" x2="0.5" y2="1">
        <stop offset="0%" stopColor="#26203B" />
        <stop offset="38%" stopColor="#141326" />
        <stop offset="100%" stopColor="#070812" />
      </linearGradient>

      {/* Warm Timeline Reflection Pool across Floor */}
      <radialGradient id={`${idPrefix}-floor-reflect`} cx="50%" cy="22%" r="56%">
        <stop offset="0%" stopColor={t.ringMid} stopOpacity={Math.min(0.45, 0.34 * g)} />
        <stop offset="48%" stopColor={t.ringHalo} stopOpacity={Math.min(0.2, 0.14 * g)} />
        <stop offset="100%" stopColor={t.ringHalo} stopOpacity="0" />
      </radialGradient>

      {/* Carved Citadel Antique Desk Wood & Brass */}
      <linearGradient id={`${idPrefix}-desk-top`} x1="0.5" y1="0" x2="0.5" y2="1">
        <stop offset="0%" stopColor="#3C2930" />
        <stop offset="45%" stopColor="#221723" />
        <stop offset="100%" stopColor="#120E1A" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-desk-front`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1B1526" />
        <stop offset="100%" stopColor="#0B0A16" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-brass`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFE69B" />
        <stop offset="45%" stopColor="#C9963A" />
        <stop offset="100%" stopColor="#6E4A1C" />
      </linearGradient>

      {/* Hearth Fire & Candle Glow */}
      <radialGradient id={`${idPrefix}-hearth-glow`} cx="50%" cy="62%" r="54%">
        <stop offset="0%" stopColor="#FFE48A" stopOpacity="0.95" />
        <stop offset="45%" stopColor="#F07C28" stopOpacity="0.48" />
        <stop offset="100%" stopColor="#B83B18" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${idPrefix}-tempad-glow`} cx="50%" cy="80%" r="60%">
        <stop offset="0%" stopColor="#FFF5B8" stopOpacity="0.92" />
        <stop offset="48%" stopColor={t.kintsugi} stopOpacity="0.42" />
        <stop offset="100%" stopColor={t.kintsugi} stopOpacity="0" />
      </radialGradient>

      {/* Subtle Obsidian Stone Grain & Kintsugi Texture */}
      <pattern id={`${idPrefix}-stone-tex`} width="22" height="16" patternUnits="userSpaceOnUse">
        <path d="M0,8 H22 M11,0 V8 M4,8 V16" stroke="#05060E" strokeWidth="0.7" opacity="0.45" />
        <path d="M1,3 L5,5 M14,12 L19,10" stroke="#9AA6D8" strokeWidth="0.4" opacity="0.08" />
      </pattern>

      {/* Glow & Softening Filters */}
      <filter id={`${idPrefix}-bloom`} x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="4.5" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id={`${idPrefix}-soft`} x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="7" />
      </filter>

      {/* Scene-Wide Crisp 2.5D Silhouette Filter (for optional Pure Silhouette Mode) */}
      <filter id={`${idPrefix}-scene-sil`} x="0%" y="0%" width="100%" height="100%">
        <feColorMatrix
          type="matrix"
          values="0.18 0 0 0 0.01  0 0.16 0 0 0.01  0 0 0.24 0 0.04  0 0 0 1 0"
        />
      </filter>
    </defs>
  );
};
