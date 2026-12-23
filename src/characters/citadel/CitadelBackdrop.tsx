import React from "react";
import { type CampLandmarkId, type CitadelTimelineMode } from "../../logic/studioState";
import { CITADEL_THEME } from "./CitadelDefs";

export interface CitadelBackdropProps {
  idPrefix: string;
  timelineMode: CitadelTimelineMode;
  glowIntensity: number;
  animate: boolean;
  onSelectLandmark?: (id: CampLandmarkId) => void;
}

const VOID_STARS: Array<[number, number, number, number]> = [
  [124, 34, 1.1, 0.85], [164, 58, 0.85, 0.6], [202, 24, 1.3, 0.9], [238, 72, 0.9, 0.7],
  [276, 36, 1.0, 0.78], [312, 18, 1.25, 0.88], [344, 52, 0.9, 0.65], [382, 26, 1.2, 0.9],
  [418, 62, 0.85, 0.65], [454, 32, 1.35, 0.92], [492, 54, 0.95, 0.72], [534, 28, 1.1, 0.85],
  [566, 68, 0.9, 0.65], [186, 118, 0.9, 0.7], [512, 112, 1.0, 0.74], [343, 86, 1.15, 0.8],
];

export const CitadelBackdrop: React.FC<CitadelBackdropProps> = ({
  idPrefix,
  timelineMode,
  glowIntensity,
  animate,
  onSelectLandmark,
}) => {
  const theme = CITADEL_THEME[timelineMode];
  const gOpacity = Math.min(1, 0.55 + glowIntensity * 0.42);

  return (
    <g>
      {/* ==================== PLANE 0: INFINITE VOID AT THE END OF TIME ==================== */}
      <rect x="0" y="0" width="686" height="386" fill={`url(#${idPrefix}-void)`} />
      <ellipse cx="343" cy="146" rx="310" ry="155" fill={`url(#${idPrefix}-timeline-glow)`} />

      {/* Cosmic Void Stars */}
      <g fill="#FFF5DA">
        {VOID_STARS.map(([x, y, r, o], i) => (
          <circle key={i} cx={x} cy={y} r={r} opacity={o} />
        ))}
      </g>

      {/* Distant Floating Obsidian Asteroid Monoliths & Broken Spire Silhouettes */}
      <g fill="#0D0C1D" opacity="0.88">
        <path d="M126,144 L142,96 L154,116 L166,144 L152,162 L134,158 Z" />
        <path d="M142,96 L149,118 L156,142" fill="none" stroke={theme.kintsugi} strokeWidth="0.9" opacity="0.45" />
        <path d="M518,136 L534,88 L548,108 L560,138 L546,156 L526,152 Z" />
        <path d="M534,88 L541,114 L548,136" fill="none" stroke={theme.kintsugi} strokeWidth="0.9" opacity="0.45" />
        {/* Smaller drifting asteroid chunks in the void */}
        <polygon points="212,64 226,56 232,68 218,74" />
        <polygon points="458,74 474,64 480,78 464,84" />
        <polygon points="296,42 308,36 312,46 300,50" opacity="0.7" />
        <polygon points="384,48 398,42 402,52 388,56" opacity="0.7" />
      </g>

      {/* ==================== PLANE 1: THE SACRED TIMELINE COSMIC RING ==================== */}
      <g
        onClick={() => onSelectLandmark?.("citadel_timeline")}
        className={onSelectLandmark ? "cursor-pointer pointer-events-auto" : undefined}
        role={onSelectLandmark ? "button" : undefined}
        aria-label={onSelectLandmark ? "Inspect Sacred Timeline" : undefined}
      >
        {/* Outer cosmic ribbon bloom */}
        <g
          filter={`url(#${idPrefix}-bloom)`}
          opacity={gOpacity}
          className={animate ? "anim-glow" : undefined}
        >
          <path
            d="M36,192 C142,102 254,74 343,74 C432,74 544,102 650,192"
            fill="none"
            stroke={theme.ringHalo}
            strokeWidth="22"
            strokeLinecap="round"
            opacity="0.48"
          />
          <path
            d="M44,196 C148,112 256,82 343,82 C430,82 538,112 642,196"
            fill="none"
            stroke={theme.ringMid}
            strokeWidth="9.5"
            strokeLinecap="round"
            opacity="0.88"
          />
          <path
            d="M52,194 C154,116 258,86 343,86 C428,86 532,116 634,194"
            fill="none"
            stroke={theme.ringCore}
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          {/* Intertwined secondary braided Sacred Timeline filament */}
          <path
            d="M68,200 C168,128 262,92 343,92 C424,92 518,128 618,200"
            fill="none"
            stroke={theme.ringCore}
            strokeWidth="1.6"
            strokeDasharray="22 8 10 6"
            opacity="0.84"
          />
          <path
            d="M78,184 C172,106 266,76 343,76 C420,76 514,106 608,184"
            fill="none"
            stroke={theme.ringMid}
            strokeWidth="1.8"
            strokeDasharray="16 10"
            opacity="0.78"
          />
        </g>

        {/* Branching Multiverse Filaments (visible in Branching & Shattered modes!) */}
        {(timelineMode === "branching" || timelineMode === "shattered") && (
          <g filter={`url(#${idPrefix}-bloom)`} opacity="0.9">
            <path
              d="M236,102 C258,72 282,48 318,26"
              fill="none"
              stroke={theme.branchA}
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path
              d="M286,88 C300,62 324,42 356,18"
              fill="none"
              stroke={theme.branchB}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M402,88 C432,64 468,46 512,34"
              fill="none"
              stroke={theme.branchA}
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path
              d="M446,102 C482,86 520,74 562,62"
              fill="none"
              stroke={theme.branchB}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M268,94 C244,126 226,154 214,186"
              fill="none"
              stroke={theme.branchB}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M424,96 C450,124 468,154 478,184"
              fill="none"
              stroke={theme.branchA}
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Shattered Reality Lightning Cracks (Shattered Mode) */}
        {timelineMode === "shattered" && (
          <g filter={`url(#${idPrefix}-bloom)`} stroke="#E4FDFF" strokeWidth="1.8" fill="none">
            <polyline points="343,18 334,46 350,68 338,94 354,126 343,152" />
            <polyline points="222,42 238,68 228,88 248,118" stroke="#7CEAFF" strokeWidth="1.4" />
            <polyline points="466,44 452,70 462,92 444,122" stroke="#C88EFF" strokeWidth="1.4" />
          </g>
        )}
      </g>

      {/* ==================== PLANE 2: TOWERING 2.5D GOTHIC CATHEDRAL WINDOW WALL ==================== */}
      <g>
        {/* Solid Obsidian Upper Cathedral Wall with 3 Pointed Gothic Window Cutouts */}
        <path
          d="M0,0 H686 V250 H592 V136 C592,86 558,48 516,42 C474,48 446,86 446,136 V250 H428 V116 C428,54 390,14 343,6 C296,14 258,54 258,116 V250 H240 V136 C240,86 212,48 170,42 C128,48 94,86 94,136 V250 H0 Z"
          fill={`url(#${idPrefix}-stone-far)`}
        />
        <path
          d="M0,0 H686 V250 H592 V136 C592,86 558,48 516,42 C474,48 446,86 446,136 V250 H428 V116 C428,54 390,14 343,6 C296,14 258,54 258,116 V250 H240 V136 C240,86 212,48 170,42 C128,48 94,86 94,136 V250 H0 Z"
          fill={`url(#${idPrefix}-stone-tex)`}
        />

        {/* 2.5D Deep Stone Window Reveals (gives unmistakable architectural thickness!) */}
        <path
          d="M258,250 V116 C258,54 296,14 343,6 C304,20 272,58 272,118 V250 Z"
          fill="#2B2444"
          opacity="0.72"
        />
        <path
          d="M428,250 V116 C428,54 390,14 343,6 C382,20 414,58 414,118 V250 Z"
          fill="#2B2444"
          opacity="0.72"
        />
        <path
          d="M94,250 V136 C94,86 128,48 170,42 C136,54 108,90 108,138 V250 Z"
          fill="#231E3A"
          opacity="0.7"
        />
        <path
          d="M592,250 V136 C592,86 558,48 516,42 C550,54 578,90 578,138 V250 Z"
          fill="#231E3A"
          opacity="0.7"
        />

        {/* Gothic Window Brass & Obsidian Mullions + Central Rose Wheel Tracery */}
        <g stroke="#141326" fill="none">
          {/* Central Bay Tracery */}
          <path d="M258,250 V116 C258,54 296,14 343,6 C390,14 428,54 428,116 V250" strokeWidth="4.5" />
          <line x1="302" y1="36" x2="302" y2="250" strokeWidth="2.8" />
          <line x1="384" y1="36" x2="384" y2="250" strokeWidth="2.8" />
          <line x1="258" y1="132" x2="428" y2="132" strokeWidth="2.6" />
          <line x1="258" y1="192" x2="428" y2="192" strokeWidth="2.6" />
          {/* Ornate Rose Wheel at Top of Central Arch */}
          <circle cx="343" cy="68" r="24" strokeWidth="3.2" />
          <circle cx="343" cy="68" r="11" strokeWidth="2" />
          {[0, 45, 90, 135].map((deg) => (
            <line
              key={deg}
              x1="343"
              y1="44"
              x2="343"
              y2="92"
              strokeWidth="1.6"
              transform={`rotate(${deg} 343 68)`}
            />
          ))}

          {/* Left Bay Mullions */}
          <path d="M94,250 V136 C94,86 128,48 170,42 C212,48 240,86 240,136 V250" strokeWidth="3.6" />
          <line x1="168" y1="44" x2="168" y2="250" strokeWidth="2.4" />
          <line x1="94" y1="142" x2="240" y2="142" strokeWidth="2.2" />
          <line x1="94" y1="196" x2="240" y2="196" strokeWidth="2.2" />

          {/* Right Bay Mullions */}
          <path d="M446,250 V136 C446,86 474,48 516,42 C558,48 592,86 592,136 V250" strokeWidth="3.6" />
          <line x1="518" y1="44" x2="518" y2="250" strokeWidth="2.4" />
          <line x1="446" y1="142" x2="592" y2="142" strokeWidth="2.2" />
          <line x1="446" y1="196" x2="592" y2="196" strokeWidth="2.2" />
        </g>

        {/* Glowing Kintsugi Gold Rim Highlights lining the Inner Arches */}
        <g fill="none" stroke={theme.kintsugi} strokeWidth="1.4" opacity="0.68">
          <path d="M261,248 V118 C261,58 297,18 343,10 C389,18 425,58 425,118 V248" />
          <circle cx="343" cy="68" r="24" strokeWidth="0.9" opacity="0.55" />
          <path d="M97,248 V138 C97,90 129,52 170,46" opacity="0.5" />
          <path d="M589,248 V138 C589,90 557,52 516,46" opacity="0.5" />
        </g>

        {/* Volumetric Sacred Timeline God-Rays pouring inward onto the room floor */}
        <polygon points="262,126 424,126 516,386 170,386" fill={`url(#${idPrefix}-godray)`} />
        <polygon points="104,142 232,142 184,386 30,386" fill={`url(#${idPrefix}-godray)`} opacity="0.55" />
        <polygon points="454,142 582,142 656,386 502,386" fill={`url(#${idPrefix}-godray)`} opacity="0.55" />
      </g>
    </g>
  );
};
