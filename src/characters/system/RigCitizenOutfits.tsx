import React from "react";
import { type ResolvedCharacterConfig } from "./types";

interface CitizenOutfitProps {
  config: ResolvedCharacterConfig;
  pid: string;
  hemY: number;
  fireOnRight: boolean;
}

/**
 * Plain civilian District 12 outfits (NO Mockingjay armor, NO wetsuits, NO quivers!)
 * and ornate Capitol live-broadcast outfits (President Snow, cameramen, wealthy elites).
 */
export const RigCitizenOutfit: React.FC<CitizenOutfitProps> = ({
  config,
  pid,
  hemY,
  fireOnRight,
}) => {
  const { definition, palette, torsoStyle } = config;
  const torsoTex = `url(#${pid}-tex-${definition.textures.torso})`;
  const rimX = fireOnRight ? 1 : -1;

  if (torsoStyle === "citizen-coat") {
    return (
      <g>
        {/* Plain buttoned weathered District 12 wool coat */}
        <path
          d={`M-19.5,-58 L19.5,-58 L18,-33 L19,${hemY + 2} L-19,${hemY + 2} L-18,-33 Z`}
          fill={`url(#${pid}-suit)`}
        />
        <path
          d={`M-19.5,-58 L19.5,-58 L18,-33 L19,${hemY + 2} L-19,${hemY + 2} L-18,-33 Z`}
          fill={torsoTex}
          opacity="0.72"
        />
        {/* Soft woven shirt collar peeking at throat */}
        <polygon points="-8.5,-59 8.5,-59 0,-45" fill={palette.accent} opacity="0.92" />
        {/* Folded cloth coat lapels */}
        <polygon points="-13.5,-58.5 -7.5,-58.5 -1,-43 -11,-49" fill={palette.suitShadow} opacity="0.7" />
        <polygon points="13.5,-58.5 7.5,-58.5 1,-43 11,-49" fill={palette.suitShadow} opacity="0.7" />
        {/* Center seam placket & wooden/bone buttons */}
        <line x1="0" y1="-45" x2="0" y2={hemY + 2} stroke="#161312" strokeWidth="1.2" opacity="0.75" />
        <circle cx="-2.4" cy="-41" r="1.2" fill="#2A221C" />
        <circle cx="-2.4" cy="-34" r="1.2" fill="#2A221C" />
        <circle cx="-2.4" cy="-26" r="1.2" fill="#2A221C" />
        {/* Plain patched pocket & worn rope/leather belt */}
        <rect x="6" y="-29" width="8.5" height="6.5" rx="0.8" fill={palette.suitShadow} opacity="0.45" />
        <rect x="-18.6" y="-31.5" width="37.2" height="3.8" rx="1" fill={palette.belt} opacity="0.85" />
        <rect x="-3.4" y="-32.2" width="6.8" height="5.2" rx="0.8" fill={palette.buckle} opacity="0.85" />
        <path d={`M${rimX * 18.8},-56 L${rimX * 18.2},${hemY}`} stroke={palette.rimLight} strokeWidth="1.3" opacity="0.45" />
      </g>
    );
  }

  if (torsoStyle === "citizen-vest") {
    return (
      <g>
        {/* Simple District 12 tucked cotton shirt */}
        <path
          d={`M-18.8,-58 L18.8,-58 L17.6,-33 L18.2,${hemY + 1} L-18.2,${hemY + 1} L-17.6,-33 Z`}
          fill={palette.accent}
        />
        <path
          d={`M-18.8,-58 L18.8,-58 L17.6,-33 L18.2,${hemY + 1} L-18.2,${hemY + 1} L-17.6,-33 Z`}
          fill={torsoTex}
          opacity="0.45"
        />
        {/* Frayed sleeveless Seam wool vest */}
        <path d={`M-19,-58 L-8,-58 L-1,-38 L-1,-19 L-18.5,-19 Z`} fill={`url(#${pid}-suit)`} />
        <path d={`M19,-58 L8,-58 L1,-38 L1,-19 L18.5,-19 Z`} fill={`url(#${pid}-suit)`} />
        <path d={`M-19,-58 L-8,-58 L-1,-38 L-1,-19 L-18.5,-19 Z`} fill={torsoTex} opacity="0.65" />
        <path d={`M19,-58 L8,-58 L1,-38 L1,-19 L18.5,-19 Z`} fill={torsoTex} opacity="0.65" />
        {/* Vest buttons & worn trousers belt */}
        <circle cx="-2.8" cy="-35" r="1.1" fill="#2A211A" />
        <circle cx="-2.8" cy="-29" r="1.1" fill="#2A211A" />
        <circle cx="-2.8" cy="-23" r="1.1" fill="#2A211A" />
        <rect x="-18.4" y="-21.5" width="36.8" height="4.2" rx="1" fill={palette.belt} />
        <rect x="-3.4" y="-22.2" width="6.8" height="5.4" rx="0.8" fill={palette.buckle} />
      </g>
    );
  }

  if (torsoStyle === "citizen-shawl") {
    return (
      <g>
        {/* Modest District 12 wool dress / coat with gentle waist shaping */}
        <path
          d={`M-16.8,-58 L16.8,-58 L15.8,-34 L19.8,${hemY + 4} L-19.8,${hemY + 4} L-15.8,-34 Z`}
          fill={`url(#${pid}-suit)`}
        />
        <path
          d={`M-16.8,-58 L16.8,-58 L15.8,-34 L19.8,${hemY + 4} L-19.8,${hemY + 4} L-15.8,-34 Z`}
          fill={torsoTex}
          opacity="0.7"
        />
        {/* Soft vertical dress folds */}
        <path
          d={`M-7.5,-34 L-9.5,${hemY + 3} M7.5,-34 L9.5,${hemY + 3}`}
          fill="none"
          stroke={palette.suitShadow}
          strokeWidth="1.0"
          opacity="0.45"
        />
        {/* Draped knit Seam shawl sitting cleanly across collarbone (keeps arms & sleeves visible!) */}
        <path
          d="M-17.2,-57.5 Q0,-61.5 17.2,-57.5 Q14.8,-48 0,-41 Q-14.8,-48 -17.2,-57.5 Z"
          fill={palette.accent}
          stroke="#4E4034"
          strokeWidth="0.9"
          opacity="0.96"
        />
        <path
          d="M-14.2,-52 Q0,-45 14.2,-52"
          fill="none"
          stroke={palette.suitShadow}
          strokeWidth="0.9"
          opacity="0.42"
        />
        {/* Small wooden shawl pin at center throat */}
        <circle cx="0" cy="-49.5" r="2.1" fill={palette.buckle} stroke="#4A321B" strokeWidth="0.65" />
        {/* Waist sash tie */}
        <rect x="-16" y="-33.5" width="32" height="3.2" rx="1" fill={palette.belt} opacity="0.82" />
      </g>
    );
  }

  if (torsoStyle === "capitol-snow-suit") {
    return (
      <g>
        {/* Crisp burgundy-black tailored President Snow double-breasted jacket */}
        <path
          d={`M-21.5,-58 Q0,-62 21.5,-58 L19.5,-34 L20,${hemY + 2} L-20,${hemY + 2} L-19.5,-34 Z`}
          fill={`url(#${pid}-suit)`}
        />
        <path
          d={`M-21.5,-58 Q0,-62 21.5,-58 L19.5,-34 L20,${hemY + 2} L-20,${hemY + 2} L-19.5,-34 Z`}
          fill={torsoTex}
          opacity="0.55"
        />
        {/* Crisp ivory dress shirt & deep crimson silk tie */}
        <polygon points="-8.5,-59 8.5,-59 0,-36" fill="#F6F1E6" />
        <polygon points="-2.2,-57 2.2,-57 3.2,-41 0,-36 -3.2,-41" fill="#7D1924" />
        {/* Satin peaked lapels */}
        <path d="M-17,-58.5 L-8,-59 L0,-36 L-12,-44 L-9,-48.5 Z" fill="#180D12" />
        <path d="M17,-58.5 L8,-59 L0,-36 L12,-44 L9,-48.5 Z" fill="#180D12" />
        <path d="M-15,-57.5 L-5.5,-39 M15,-57.5 L5.5,-39" stroke="#C9963A" strokeWidth="0.95" opacity="0.55" />
        {/* Double-breasted gold-rimmed dark buttons */}
        <circle cx="-4.2" cy="-31" r="1.4" fill="#D9A842" />
        <circle cx="4.2" cy="-31" r="1.4" fill="#D9A842" />
        <circle cx="-4.2" cy="-24.5" r="1.4" fill="#D9A842" />
        <circle cx="4.2" cy="-24.5" r="1.4" fill="#D9A842" />
        {/* Silk ivory pocket square */}
        <polygon points="-15,-45.5 -13,-48.5 -11.5,-46 -10,-48 -9,-45.5" fill="#F6F1E6" />
        {/* President Snow's iconic pure white lapel rose */}
        <g transform="translate(11.5, -47.5)">
          <circle r="4.1" fill="#FBF9F5" stroke="#CFC6B8" strokeWidth="0.55" />
          <path d="M-2.2,-0.5 Q0,-2.8 2.2,-0.5 Q1.5,2.2 0,2.2 Q-1.5,2.2 -2.2,-0.5 Z" fill="#E8E1D5" />
          <circle cx="0" cy="0" r="1.1" fill="#D4C9B6" />
          <path d="M-1,3.5 L-3,6 M1,3.5 L2.5,5.8" stroke="#365432" strokeWidth="1.1" strokeLinecap="round" />
        </g>
        <path d={`M${rimX * 20.6},-56 L${rimX * 19.6},${hemY}`} stroke={palette.rimLight} strokeWidth="1.8" opacity="0.72" />
      </g>
    );
  }

  if (torsoStyle === "capitol-cameraman") {
    return (
      <g>
        {/* Uniformed burgundy-slate Capitol live broadcast crew tunic */}
        <path
          d={`M-20,-58 L20,-58 L18.5,-34 L19,${hemY} L-19,${hemY} L-18.5,-34 Z`}
          fill={`url(#${pid}-suit)`}
        />
        <path d={`M-20,-58 L20,-58 L18.5,-34 L19,${hemY} L-19,${hemY} L-18.5,-34 Z`} fill={torsoTex} opacity="0.6" />
        {/* Gold Capitol TV piping & press collar */}
        <path d="M-10,-58 L0,-44 L10,-58" fill="#1C1921" stroke={palette.accent} strokeWidth="1.4" />
        <line x1="-17" y1="-53" x2="17" y2="-53" stroke={palette.accent} strokeWidth="1.2" opacity="0.7" />
        {/* Press lanyard pass & radio utility belt */}
        <rect x="6" y="-47" width="7.2" height="5.5" rx="0.9" fill="#141720" stroke="#F5D37A" strokeWidth="0.7" />
        <rect x="7.2" y="-45.6" width="4.8" height="1.8" fill="#F5B942" />
        <rect x="-18.6" y="-33" width="37.2" height="4.8" rx="1" fill={palette.belt} />
        <rect x="-4" y="-34" width="8" height="6.2" rx="1" fill={palette.buckle} />
      </g>
    );
  }

  // capitol-elite-gown (wealthy balcony spectators)
  return (
    <g>
      <path
        d={`M-18.5,-58 L18.5,-58 L16.5,-35 L21.5,${hemY + 4} L-21.5,${hemY + 4} L-16.5,-35 Z`}
        fill={`url(#${pid}-suit)`}
      />
      <path d="M-11,-58 Q0,-48 11,-58" fill="none" stroke={palette.accent} strokeWidth="2.4" />
      <circle cx="0" cy="-50.5" r="2.6" fill="#FFE696" stroke="#7A5212" strokeWidth="0.5" />
      <rect x="-17" y="-35" width="34" height="3.2" rx="1" fill={palette.accent} opacity="0.9" />
      <path d={`M-18,${hemY} Q0,${hemY + 3} 18,${hemY}`} fill="none" stroke={palette.accent} strokeWidth="1.4" opacity="0.75" />
    </g>
  );
};
