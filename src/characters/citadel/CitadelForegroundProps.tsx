import React from "react";
import { type CampLandmarkId, type CitadelTimelineMode } from "../../logic/studioState";
import { CITADEL_THEME } from "./CitadelDefs";

export interface CitadelForegroundProps {
  idPrefix: string;
  timelineMode: CitadelTimelineMode;
  animate: boolean;
  silhouetteMode?: boolean;
  onSelectLandmark?: (id: CampLandmarkId) => void;
}

export const CitadelForegroundProps: React.FC<CitadelForegroundProps> = ({
  idPrefix,
  timelineMode,
  animate,
  silhouetteMode = false,
  onSelectLandmark,
}) => {
  const theme = CITADEL_THEME[timelineMode];

  return (
    <g>
      {/* ==================== HERO CENTERPIECE: HE WHO REMAINS' PACKED 2.5D CITADEL DESK ==================== */}
      <g
        transform="translate(0, 12)"
        onClick={() => onSelectLandmark?.("citadel_desk")}
        className={onSelectLandmark ? "cursor-pointer pointer-events-auto" : undefined}
        role={onSelectLandmark ? "button" : undefined}
        aria-label={onSelectLandmark ? "Inspect Citadel Desk, TemPad & Apple" : undefined}
      >
        {/* Ground Shadow beneath Desk */}
        <ellipse cx="343" cy="360" rx="126" ry="16" fill="#05060E" opacity="0.68" />

        {/* Desk Body & Physical Props (crisp backlit silhouette in Silhouette Mode) */}
        <g filter={silhouetteMode ? `url(#${idPrefix}-scene-sil)` : undefined}>
          {/* 2.5D Angled Tabletop */}
          <polygon points="242,302 444,302 464,318 222,318" fill={`url(#${idPrefix}-desk-top)`} />
          <polygon points="222,318 464,318 464,324 222,324" fill="#100D1A" />
          {/* Carved Front Desk Cabinet & Gothic Arch Relief Panels */}
          <rect x="234" y="324" width="218" height="36" fill={`url(#${idPrefix}-desk-front)`} />
          <rect x="242" y="328" width="54" height="27" rx="2" fill="#111020" stroke="#2D2744" strokeWidth="1.2" />
          <rect x="304" y="328" width="78" height="27" rx="2" fill="#111020" stroke="#2D2744" strokeWidth="1.2" />
          <rect x="390" y="328" width="54" height="27" rx="2" fill="#111020" stroke="#2D2744" strokeWidth="1.2" />
          {/* Carved Lion-Paw Feet */}
          <rect x="230" y="356" width="14" height="6" rx="2" fill="#0B0B16" />
          <rect x="442" y="356" width="14" height="6" rx="2" fill="#0B0B16" />

          {/* 1. Stacked TVA "Threshold" Time-Script Pages & Rolled Scrolls (Left side of desk) */}
          <g transform="translate(262, 309)">
            <polygon points="-24,2 10,-2 16,4 -18,7" fill="#D9C8A0" />
            <polygon points="-22,-1 12,-5 18,1 -16,4" fill="#EFE4C4" />
            <line x1="-14" y1="0" x2="8" y2="-2" stroke="#6E5A3E" strokeWidth="0.7" />
            <line x1="-12" y1="2" x2="6" y2="0" stroke="#6E5A3E" strokeWidth="0.7" />
            <rect x="-26" y="-8" width="22" height="5.5" rx="2.5" fill="#E6D5AD" transform="rotate(-8 -15 -5)" />
            <circle cx="-15" cy="-5.2" r="1.8" fill="#A62B34" />
          </g>

          {/* 2. Antique Brass Hourglass */}
          <g transform="translate(302, 298)">
            <rect x="-5.5" y="9" width="11" height="2.2" rx="0.6" fill={`url(#${idPrefix}-brass)`} />
            <rect x="-5.5" y="-5" width="11" height="2.2" rx="0.6" fill={`url(#${idPrefix}-brass)`} />
            <line x1="-4.2" y1="-3" x2="-4.2" y2="9" stroke={`url(#${idPrefix}-brass)`} strokeWidth="1" />
            <line x1="4.2" y1="-3" x2="4.2" y2="9" stroke={`url(#${idPrefix}-brass)`} strokeWidth="1" />
            <polygon points="-3.6,-2.8 3.6,-2.8 0,3" fill="#FFF0B8" opacity="0.55" />
            <polygon points="0,3 3.6,8.8 -3.6,8.8" fill="#F2BE48" opacity="0.88" />
          </g>
        </g>

        {/* Glowing Kintsugi & Brass Rim Highlights stay luminous even in Silhouette Mode */}
        <line x1="242" y1="302" x2="444" y2="302" stroke={theme.kintsugi} strokeWidth="1.4" opacity="0.76" />
        <line x1="222" y1="318" x2="464" y2="318" stroke={`url(#${idPrefix}-brass)`} strokeWidth="1.4" opacity="0.68" />
        <circle cx="343" cy="341.5" r="8" fill="none" stroke={`url(#${idPrefix}-brass)`} strokeWidth="1.3" opacity="0.8" />
        <circle cx="343" cy="341.5" r="3" fill={theme.kintsugi} opacity="0.9" />
        <polyline points="286,324 292,337 284,350 290,360" fill="none" stroke={theme.kintsugi} strokeWidth="1.2" opacity="0.82" />

        {/* 3. THE WRIST TEMPAD + Holographic Mini-Timeline Projection (Center) */}
        <g transform="translate(343, 307)">
          <rect x="-11" y="-2" width="22" height="7" rx="2.2" fill="#2A2430" stroke={`url(#${idPrefix}-brass)`} strokeWidth="1.2" />
          <rect x="-6.5" y="-0.6" width="13" height="4.2" rx="1" fill={theme.kintsugi} />
          {/* Holographic Floating Mini Timeline Arc above TemPad */}
          <ellipse cx="0" cy="-14" rx="24" ry="14" fill={`url(#${idPrefix}-tempad-glow)`} className={animate ? "anim-glow" : undefined} />
          <path
            d="M-19,-11 Q0,-22 19,-11"
            fill="none"
            stroke={theme.ringCore}
            strokeWidth="1.7"
            filter={`url(#${idPrefix}-bloom)`}
          />
          {timelineMode !== "sacred" && (
            <path d="M-4,-16 Q6,-25 16,-22 M4,-16 Q12,-10 19,-15" fill="none" stroke={theme.branchA} strokeWidth="1.1" />
          )}
        </g>

        {/* 4. THE BITTEN GREEN APPLE on a Brass Dish (Iconic He Who Remains prop!) */}
        <g transform="translate(388, 306)">
          <ellipse cx="0" cy="4.2" rx="10.5" ry="3.2" fill={`url(#${idPrefix}-brass)`} />
          {/* Apple Body with Bite Cutout */}
          <path
            d="M-6,1.5 C-7,-3 -4,-6.5 0,-5.5 C2.5,-6.2 5,-4.8 6,-2.5 C3.2,-2 3.2,1.5 5.8,2.2 C4.5,4.4 2,5 0,4.5 C-3.2,5.2 -5.8,3.8 -6,1.5 Z"
            fill="#68B844"
          />
          <path d="M3.2,-1.8 C2,-0.5 2,1 3.4,2.1" fill="#F5ECC6" stroke="#E0D29E" strokeWidth="1.2" />
          <path d="M0,-5.5 Q1,-8.5 2.5,-9" fill="none" stroke="#4F301C" strokeWidth="1.2" strokeLinecap="round" />
          <ellipse cx="-2.4" cy="-2.6" rx="1.6" ry="0.9" fill="#B8F08A" opacity="0.65" />
        </g>

        {/* 5. Antique Brass Chalice, Inkwell & Quill + Desk Candelabra (Right side of desk) */}
        <g transform="translate(422, 302)">
          {/* Brass Goblet */}
          <path d="M-4,-4 L4,-4 L2.6,2 L-2.6,2 Z" fill={`url(#${idPrefix}-brass)`} />
          <rect x="-1" y="2" width="2" height="5" fill="#9E722C" />
          <ellipse cx="0" cy="7.5" rx="3.8" ry="1.3" fill={`url(#${idPrefix}-brass)`} />
          {/* Feather Quill */}
          <path d="M9,8 L17,-8 Q20,-10 18,-4 L11,7 Z" fill="#F0E6CC" opacity="0.9" />
          <rect x="6" y="4.5" width="5.5" height="5" rx="1" fill="#181626" />
        </g>
      </g>

      {/* ==================== PLANE 5: 2.5D FOREGROUND SILHOUETTE FRAMING ==================== */}
      {/* Deep-obsidian foreground silhouettes framing all 4 edges for dramatic 2.5D theatrical depth! */}
      <g fill="#060710">
        {/* Left Foreground Shattered Gothic Pillar Silhouette */}
        <path d="M0,0 H48 L42,74 L32,126 L46,248 L56,386 H0 Z" />
        {/* Left Foreground Tall Wrought-Iron Floor Candelabra Silhouette */}
        <g>
          <path d="M68,386 L74,254 L79,254 L85,386 Z" />
          <path d="M54,264 Q76,276 98,264" fill="none" stroke="#060710" strokeWidth="3.6" />
          <rect x="54" y="252" width="4" height="12" />
          <rect x="74.5" y="246" width="4" height="14" />
          <rect x="94" y="252" width="4" height="12" />
          {/* Warm Backlit Candle Flame Silhouettes */}
          {[56, 76.5, 96].map((fx, i) => (
            <g key={fx}>
              <circle cx={fx} cy={i === 1 ? 243 : 249} r="4.5" fill="#FFBD4A" opacity="0.34" />
              <ellipse cx={fx} cy={i === 1 ? 243 : 249} rx="1.8" ry="3.2" fill="#FFF3B2" />
            </g>
          ))}
        </g>

        {/* Right Foreground Shattered Archway & Gargoyle Plinth Silhouette */}
        <path d="M686,0 H638 L644,82 L654,132 L640,256 L630,386 H686 Z" />
        {/* Right Foreground Silhouette Floor Astrolabe & Hanging Chain */}
        <path d="M614,386 L608,290 L618,290 L624,386 Z" />
        <circle cx="613" cy="272" r="18" fill="none" stroke="#060710" strokeWidth="3.2" />
        <ellipse cx="613" cy="272" rx="18" ry="6" fill="none" stroke="#060710" strokeWidth="2.2" transform="rotate(-22 613 272)" />
        {/* Draped Foreground Iron Chains descending at top corners */}
        <path d="M36,0 Q76,44 108,0" fill="none" stroke="#060710" strokeWidth="3.2" strokeDasharray="6 3" />
        <path d="M578,0 Q610,44 650,0" fill="none" stroke="#060710" strokeWidth="3.2" strokeDasharray="6 3" />

        {/* Foreground Jagged Stone Rubble Silhouettes anchoring lower left & right corners */}
        <polygon points="0,386 0,342 36,356 76,370 116,386" />
        <polygon points="686,386 686,342 648,358 606,372 568,386" />
      </g>

      {/* Razor-thin Golden Rim Highlights kissing the inner edges of the Foreground Silhouettes */}
      <g fill="none" stroke={theme.kintsugi} strokeWidth="1.2" opacity="0.48">
        <path d="M48,2 L42,74 L32,126 L46,248 L55,384" />
        <path d="M638,2 L644,82 L654,132 L640,256 L631,384" />
      </g>
    </g>
  );
};
