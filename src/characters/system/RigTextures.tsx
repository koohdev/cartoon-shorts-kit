import React from "react";

export interface RigTextureDefsProps {
  idPrefix: string;
}

/**
 * Shared painterly SVG textures matching Doomstyle 2.5D lighting:
 * - wool: Heavy felt/woven fabric with subtle cloth highlights
 * - fur: Layered plush directional fur tufts with moonlight tips
 * - metal: Brushed forged steel streaks & warm firelight bevels
 * - chrome: Liquid-mercury diagonal cosmic reflections & crisp starlight glints
 * - leather: Stitched tactile leather grain with subtle crease sheen
 * - paper: Warm matte illustrated paper grain so characters blend into 2.5D backdrops
 */
export const RigTextureDefs: React.FC<RigTextureDefsProps> = ({ idPrefix }) => (
  <defs>
    {/* Heavy Felt / Woven Wool Fabric */}
    <pattern id={`${idPrefix}-tex-wool`} width="8" height="8" patternUnits="userSpaceOnUse">
      <path d="M0,4 H8 M4,0 V8" stroke="#080B14" strokeWidth="0.65" opacity="0.22" />
      <path d="M0,0 L8,8 M8,0 L0,8" stroke="#FFF4DC" strokeWidth="0.38" opacity="0.09" />
      <circle cx="2" cy="2" r="0.55" fill="#0B1218" opacity="0.18" />
      <circle cx="6" cy="6" r="0.48" fill="#FFE7BA" opacity="0.12" />
    </pattern>

    {/* Layered Plush Fur Tufts */}
    <pattern id={`${idPrefix}-tex-fur`} width="10" height="10" patternUnits="userSpaceOnUse">
      <path
        d="M1,3.5 L2.6,0.9 M5,5.2 L6.6,2.2 M8,8.8 L9.6,5.8 M2,9.2 L3.9,6.4"
        stroke="#07122B"
        strokeWidth="0.85"
        strokeLinecap="round"
        opacity="0.34"
      />
      <path
        d="M3.2,3.6 L4.6,1.1 M7,4.5 L8.4,1.6 M0.8,7.6 L2.2,5.0"
        stroke="#AEE0FF"
        strokeWidth="0.58"
        strokeLinecap="round"
        opacity="0.24"
      />
      <circle cx="4.5" cy="7.5" r="0.45" fill="#FFE6B0" opacity="0.1" />
    </pattern>

    {/* Brushed Forged Metal */}
    <pattern id={`${idPrefix}-tex-metal`} width="16" height="6" patternUnits="userSpaceOnUse">
      <line x1="0" y1="1.1" x2="16" y2="1.1" stroke="#FFF8EB" strokeWidth="0.58" opacity="0.24" />
      <line x1="0" y1="3.4" x2="16" y2="3.4" stroke="#161A24" strokeWidth="0.62" opacity="0.28" />
      <line x1="2" y1="5.0" x2="13" y2="5.0" stroke="#FFE0A6" strokeWidth="0.42" opacity="0.16" />
    </pattern>

    {/* Liquid-Mercury Cosmic Chrome (Silver Surfer) */}
    <pattern id={`${idPrefix}-tex-chrome`} width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M-4,20 L20,-4 M8,28 L28,8" stroke="#FFFFFF" strokeWidth="2.4" opacity="0.11" />
      <path d="M0,24 L24,0" stroke="#96EEFF" strokeWidth="0.9" opacity="0.09" />
      <circle cx="6" cy="10" r="0.45" fill="#FFFFFF" opacity="0.14" />
      <circle cx="18" cy="18" r="0.4" fill="#A6ECFF" opacity="0.12" />
    </pattern>

    {/* Matte Illustrated Paper Fiber Grain */}
    <pattern id={`${idPrefix}-tex-paper`} width="12" height="12" patternUnits="userSpaceOnUse">
      <circle cx="1.8" cy="2.4" r="0.5" fill="#1F1622" opacity="0.12" />
      <circle cx="6.2" cy="1.5" r="0.4" fill="#FFF3D6" opacity="0.13" />
      <circle cx="9.6" cy="5.4" r="0.54" fill="#1F1622" opacity="0.1" />
      <circle cx="3.5" cy="7.8" r="0.44" fill="#1F1622" opacity="0.09" />
      <path d="M1,10.5 Q4,9.8 6.5,10.6" stroke="#241914" strokeWidth="0.4" fill="none" opacity="0.1" />
    </pattern>

    {/* Stitched Tactile Leather Grain */}
    <pattern id={`${idPrefix}-tex-leather`} width="7" height="7" patternUnits="userSpaceOnUse">
      <path d="M0,2 Q3.5,0.6 7,2 M0,5.5 Q3.5,4.1 7,5.5" stroke="#12080E" strokeWidth="0.58" fill="none" opacity="0.28" />
      <circle cx="3.5" cy="3.2" r="0.45" fill="#FFD9A0" opacity="0.12" />
    </pattern>
  </defs>
);
