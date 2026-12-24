import React from "react";

interface SubADefsProps {
  idPrefix: string;
  blastFlash: number;
}

/**
 * Shared painterly 2.5D gradients, tactile SVG surface patterns (pitted concrete,
 * brushed riveted steel, rust patina, hazard chevron, steel grating, wool),
 * and glowing blast/arc filters for Shot 1 (Sub-A Tunnel Detonation).
 */
export const SubADefs: React.FC<SubADefsProps> = ({ idPrefix, blastFlash }) => {
  const hotOpacity = Math.min(1, 0.55 + blastFlash * 0.45).toFixed(3);
  return (
    <defs>
      {/* Tunnel Vault Depth Gradient */}
      <linearGradient id={`${idPrefix}-vault-bg`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0D121D" />
        <stop offset="38%" stopColor="#161D2C" />
        <stop offset="72%" stopColor="#1A1A26" />
        <stop offset="100%" stopColor="#0A0C14" />
      </linearGradient>

      {/* Warm fiery wash bouncing across rear concrete tunnel walls */}
      <radialGradient id={`${idPrefix}-blast-wash`} cx="60%" cy="51%" r="58%">
        <stop offset="0%" stopColor="#FFF7CF" stopOpacity={hotOpacity} />
        <stop offset="22%" stopColor="#FF962E" stopOpacity={(0.52 + blastFlash * 0.42).toFixed(3)} />
        <stop offset="52%" stopColor="#C93F14" stopOpacity={(0.26 + blastFlash * 0.24).toFixed(3)} />
        <stop offset="82%" stopColor="#2A1215" stopOpacity="0.12" />
        <stop offset="100%" stopColor="#0D111C" stopOpacity="0" />
      </radialGradient>

      {/* Cold pressurized water reflection glow */}
      <radialGradient id={`${idPrefix}-water-glow`} cx="45%" cy="56%" r="48%">
        <stop offset="0%" stopColor="#DDF9FF" stopOpacity="0.58" />
        <stop offset="40%" stopColor="#46B8DA" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#0E3447" stopOpacity="0" />
      </radialGradient>

      {/* Cylindrical riveted tank steel shading (orange-lit right / cold-shadow left) */}
      <linearGradient id={`${idPrefix}-tank-steel`} x1="0" y1="0.15" x2="1" y2="0.25">
        <stop offset="0%" stopColor="#1C2736" />
        <stop offset="24%" stopColor="#32445C" />
        <stop offset="52%" stopColor="#4A6078" />
        <stop offset="76%" stopColor="#6D5A4E" />
        <stop offset="92%" stopColor="#B86B35" />
        <stop offset="100%" stopColor="#422B24" />
      </linearGradient>

      {/* Inner exploded tank cavity */}
      <radialGradient id={`${idPrefix}-tank-core`} cx="50%" cy="52%" r="58%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="18%" stopColor="#FFE98A" />
        <stop offset="46%" stopColor="#FF7A1C" />
        <stop offset="78%" stopColor="#8F220B" />
        <stop offset="100%" stopColor="#1C0C0E" />
      </radialGradient>

      {/* Concrete arch rim lighting */}
      <linearGradient id={`${idPrefix}-arch-face`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#192130" />
        <stop offset="42%" stopColor="#263144" />
        <stop offset="78%" stopColor="#3B3136" />
        <stop offset="100%" stopColor="#1F1922" />
      </linearGradient>

      {/* Flooded tunnel trench water */}
      <linearGradient id={`${idPrefix}-trench-water`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#12283A" />
        <stop offset="32%" stopColor="#1E3F54" />
        <stop offset="68%" stopColor="#162333" />
        <stop offset="100%" stopColor="#090D16" />
      </linearGradient>

      {/* Volumetric hanging caged bulb cone */}
      <linearGradient id={`${idPrefix}-bulb-cone`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFE6A3" stopOpacity="0.46" />
        <stop offset="55%" stopColor="#E69B42" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#E69B42" stopOpacity="0" />
      </linearGradient>

      {/* Pressurized water jet gradient */}
      <linearGradient id={`${idPrefix}-water-jet`} x1="1" y1="0.35" x2="0" y2="0.62">
        <stop offset="0%" stopColor="#FFF7DA" stopOpacity="0.96" />
        <stop offset="18%" stopColor="#D6F8FF" stopOpacity="0.95" />
        <stop offset="58%" stopColor="#58C4E0" stopOpacity="0.82" />
        <stop offset="100%" stopColor="#216E8C" stopOpacity="0.12" />
      </linearGradient>

      {/* Rust-stained iron ladder & pipe metal */}
      <linearGradient id={`${idPrefix}-iron-pipe`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#6D8099" />
        <stop offset="28%" stopColor="#425166" />
        <stop offset="68%" stopColor="#262E3C" />
        <stop offset="100%" stopColor="#121721" />
      </linearGradient>

      <linearGradient id={`${idPrefix}-copper-pipe`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#E8A874" />
        <stop offset="35%" stopColor="#A65E35" />
        <stop offset="76%" stopColor="#5C311E" />
        <stop offset="100%" stopColor="#2B160E" />
      </linearGradient>

      {/* Tactile Concrete Grain Pattern */}
      <pattern id={`${idPrefix}-tex-concrete`} width="28" height="28" patternUnits="userSpaceOnUse">
        <rect width="28" height="28" fill="none" />
        <circle cx="4" cy="6" r="0.9" fill="#0B0F18" opacity="0.45" />
        <circle cx="19" cy="3" r="0.7" fill="#FFFFFF" opacity="0.06" />
        <circle cx="13" cy="14" r="1.1" fill="#0B0F18" opacity="0.38" />
        <circle cx="24" cy="19" r="0.8" fill="#FFFFFF" opacity="0.05" />
        <circle cx="7" cy="23" r="0.9" fill="#090D14" opacity="0.42" />
        <path d="M0,14 H28 M14,0 V28" stroke="#0C111A" strokeWidth="0.45" opacity="0.24" />
      </pattern>

      {/* Tactile Brushed Steel Pattern */}
      <pattern id={`${idPrefix}-tex-steel`} width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M0,4 H20 M0,11 H20 M0,17 H20" stroke="#FFFFFF" strokeWidth="0.45" opacity="0.06" />
        <path d="M0,8 H20 M0,14 H20" stroke="#090E16" strokeWidth="0.55" opacity="0.16" />
      </pattern>

      {/* Rust & Dampness Patina */}
      <pattern id={`${idPrefix}-tex-rust`} width="24" height="24" patternUnits="userSpaceOnUse">
        <ellipse cx="6" cy="9" rx="4.2" ry="2.2" fill="#8C3E1C" opacity="0.18" />
        <ellipse cx="18" cy="18" rx="3.4" ry="1.8" fill="#6E2E14" opacity="0.22" />
        <circle cx="14" cy="5" r="1.3" fill="#B55B2B" opacity="0.14" />
      </pattern>

      {/* Hazard Warning Stripes */}
      <pattern
        id={`${idPrefix}-hazard`}
        width="16"
        height="16"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(45)"
      >
        <rect width="16" height="16" fill="#181C24" />
        <rect width="8" height="16" fill="#DFA230" opacity="0.88" />
      </pattern>

      {/* Steel Catwalk Grating */}
      <pattern id={`${idPrefix}-grate`} width="10" height="6" patternUnits="userSpaceOnUse">
        <rect width="10" height="6" fill="none" />
        <path d="M0,0 L10,6 M10,0 L0,6" stroke="#4D5F78" strokeWidth="0.8" opacity="0.58" />
      </pattern>

      {/* Soft luminous bloom filter for hot blast sparks & arcs */}
      <filter id={`${idPrefix}-bloom`} x="-35%" y="-35%" width="170%" height="170%">
        <feGaussianBlur stdDeviation="2.6" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>

      <filter id={`${idPrefix}-soft-blur`} x="-25%" y="-25%" width="150%" height="150%">
        <feGaussianBlur stdDeviation="1.4" />
      </filter>
    </defs>
  );
};
