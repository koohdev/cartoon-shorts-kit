import React from "react";
import { type CharacterHeldPropId, type CutoutCombatVfx } from "./types";

/**
 * Maps generic ranged combat cues ("blast") to weapon-authentic VFX so bows loose
 * real arrows, throwing knives streak steel blades, melee weapons slash, and only
 * energy weapons emit plasma beams.
 */
export function resolveWeaponCombatVfx(
  vfx: CutoutCombatVfx,
  prop: CharacterHeldPropId
): CutoutCombatVfx {
  if (vfx !== "blast") return vfx;
  if (prop === "bow") return "arrow";
  if (prop === "throwing-knives" || prop === "dagger") return "knife";
  if (prop === "blaster" || prop === "cosmic-orb" || prop === "staff" || prop === "none") {
    return "blast";
  }
  return "slash";
}

interface RigCombatVfxProps {
  vfx: CutoutCombatVfx;
  intensity: number;
  facingFlip: 1 | -1;
  accentColor?: string;
}

/**
 * Per-character stepped comic/painterly combat VFX anchored in the character's local space.
 * Renders crescent slash trails, overhead slam shockwaves, energy blasts, flying arrows,
 * throwing-knife streaks, parry ripples, impact starbursts, and hit recoil stars.
 */
export const RigCombatVfx: React.FC<RigCombatVfxProps> = ({
  vfx,
  intensity,
  facingFlip,
  accentColor = "#75F0FF",
}) => {
  if (vfx === "none" || intensity <= 0.05) return null;

  const alpha = Math.min(1, intensity);

  if (vfx === "slash") {
    return (
      <g transform="translate(26, -42)" opacity={alpha} pointerEvents="none">
        <path
          d="M-12,-38 C16,-32 34,-10 34,20 C26,10 18,-6 -4,-18 C-10,-22 -14,-28 -12,-38 Z"
          fill="#FFFFFF"
          opacity="0.92"
        />
        <path
          d="M-16,-42 C18,-36 40,-12 40,26 C30,12 20,-10 -8,-24 Z"
          fill={accentColor}
          opacity="0.62"
        />
        <path
          d="M2,-10 L26,4 M6,8 L30,18"
          stroke="#FFE680"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
    );
  }

  if (vfx === "slam") {
    return (
      <g transform="translate(36, 0)" opacity={alpha} pointerEvents="none">
        {/* Ground impact shockwave ellipse */}
        <ellipse cx="0" cy="2" rx="34" ry="8.5" fill="none" stroke="#FFE38A" strokeWidth="3" />
        <ellipse cx="0" cy="2" rx="22" ry="5" fill="#FFF7D6" opacity="0.68" />
        {/* Sharp comic impact spikes radiating upward */}
        <polygon
          points="-28,0 -18,-18 -10,-4 -2,-28 6,-5 16,-22 24,-2 34,-12 26,2 -26,2"
          fill="#FF9F38"
          opacity="0.88"
        />
        <polygon
          points="-16,1 -8,-14 -1,-2 4,-20 11,-3 18,-11 14,1"
          fill="#FFFBE0"
        />
      </g>
    );
  }

  if (vfx === "arrow") {
    return (
      <g transform="translate(48, -54)" opacity={alpha} pointerEvents="none">
        {/* Crisp bowstring-snap vibration arcs */}
        <path
          d="M-10,-16 Q-15,0 -10,16 M-5,-11 Q-9,0 -5,11"
          fill="none"
          stroke="#F2ECE0"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.72"
        />
        {/* Kinetic wind slipstream lines trailing the released arrow */}
        <line x1="-2" y1="-5" x2="36" y2="-5" stroke="#FFFFFF" strokeWidth="1" opacity="0.48" />
        <line x1="2" y1="5" x2="40" y2="5" stroke="#FFFFFF" strokeWidth="1" opacity="0.42" />
        <line x1="-4" y1="0" x2="34" y2="0" stroke="#DDD3BF" strokeWidth="1.4" opacity="0.58" />
        {/* Loosed feathered Mockingjay arrow in flight */}
        <line x1="16" y1="0" x2="62" y2="0" stroke="#D1C2A3" strokeWidth="1.9" />
        <polygon points="69,0 59,-3.6 61.5,0 59,3.6" fill="#EEF4FF" stroke="#2D3748" strokeWidth="0.6" />
        <polygon points="16,0 22,-3.2 24.5,0 22,3.2" fill="#D43D48" />
        <polygon points="11,0 16,-2.4 18,0 16,2.4" fill="#B52B36" opacity="0.88" />
        {/* Subtle release speed chevrons */}
        <path
          d="M28,-8 L34,0 L28,8"
          fill="none"
          stroke="#F5F1E6"
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.55"
        />
      </g>
    );
  }

  if (vfx === "knife") {
    return (
      <g transform="translate(40, -48)" opacity={alpha} pointerEvents="none">
        {/* Crisp steel throwing arc & wind streaks */}
        <path
          d="M-12,-14 Q4,-4 12,12"
          fill="none"
          stroke="#E6EEF8"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.55"
        />
        <line x1="-4" y1="-6" x2="42" y2="-11" stroke="#FFFFFF" strokeWidth="1.1" opacity="0.52" />
        <line x1="-2" y1="6" x2="44" y2="11" stroke="#DCE6F5" strokeWidth="1" opacity="0.46" />
        {/* Pair of spinning silver throwing knives */}
        <g transform="translate(36, -10) rotate(82)">
          <polygon points="0,-11 2.2,-1 0,8 -2.2,-1" fill="#F0F5FC" stroke="#2A3242" strokeWidth="0.65" />
          <rect x="-1.2" y="2" width="2.4" height="6" rx="0.6" fill="#2A2F3B" />
        </g>
        <g transform="translate(46, 6) rotate(98)">
          <polygon points="0,-11 2.2,-1 0,8 -2.2,-1" fill="#DDE6F2" stroke="#2A3242" strokeWidth="0.65" />
          <rect x="-1.2" y="2" width="2.4" height="6" rx="0.6" fill="#2A2F3B" />
        </g>
      </g>
    );
  }

  if (vfx === "blast") {
    return (
      <g transform="translate(46, -42)" opacity={alpha} pointerEvents="none">
        {/* High-energy muzzle starburst */}
        <polygon
          points="0,-16 4,-5 15,-8 7,0 16,8 4,6 0,16 -4,6 -14,8 -6,0 -14,-8 -4,-5"
          fill={accentColor}
        />
        <circle cx="0" cy="0" r="6.5" fill="#FFFFFF" />
        {/* Horizontal plasma beam lance */}
        <rect x="4" y="-5" width="74" height="10" rx="5" fill={accentColor} opacity="0.68" />
        <rect x="6" y="-2.2" width="70" height="4.4" rx="2.2" fill="#FFFFFF" opacity="0.95" />
        {/* Trailing spark chevrons */}
        <path
          d="M28,-11 L36,-6 M48,11 L58,6 M62,-12 L70,-7"
          stroke="#FFE680"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
    );
  }

  if (vfx === "block") {
    return (
      <g transform="translate(28, -38)" opacity={alpha} pointerEvents="none">
        {/* Curved hexagonal parry barrier arc */}
        <path
          d="M-4,-34 C14,-20 14,20 -4,34"
          fill="none"
          stroke={accentColor}
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.72"
        />
        <path
          d="M-4,-34 C14,-20 14,20 -4,34"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Deflected spark cross */}
        <polygon
          points="8,-16 11,-4 23,0 11,4 8,16 5,4 -7,0 5,-4"
          fill="#FFE88A"
        />
      </g>
    );
  }

  if (vfx === "impact") {
    return (
      <g transform="translate(42, -38)" opacity={alpha} pointerEvents="none">
        <polygon
          points="0,-24 5,-7 22,-14 9,-1 25,8 7,7 10,24 0,10 -12,22 -7,6 -24,6 -9,-2 -20,-16 -5,-7"
          fill="#FFB53D"
        />
        <polygon
          points="0,-14 3.5,-4 13,-8 5,0 14,6 4,5 2,14 -2,5 -12,8 -5,0 -11,-9 -3,-4"
          fill="#FFFFFF"
        />
      </g>
    );
  }

  // hit recoil dizzy / impact starburst
  return (
    <g
      transform={`translate(${facingFlip === 1 ? 8 : -8}, -76)`}
      opacity={alpha}
      pointerEvents="none"
    >
      <polygon
        points="0,-14 3,-4 13,-6 5,1 12,10 2,5 -2,14 -5,4 -14,3 -6,-2 -10,-11 -2,-5"
        fill="#FF6B4A"
      />
      <circle cx="-12" cy="-10" r="3" fill="#FFE680" />
      <circle cx="14" cy="-12" r="2.6" fill="#FFE680" />
      <circle cx="10" cy="8" r="2.2" fill="#FFFFFF" />
    </g>
  );
};

interface CombatClashOverlayProps {
  x: number;
  y: number;
  animate: boolean;
  scale?: number;
  color?: string;
}

/**
 * Shared center clash burst positioned between two dueling characters.
 * Pulses on comic-book crisp impact timing so weapon collisions read clearly across the stage.
 */
export const CombatClashOverlay: React.FC<CombatClashOverlayProps> = ({
  x,
  y,
  animate,
  scale = 1,
  color = "#FFD86B",
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} pointerEvents="none">
    <g className={animate ? "anim-combat-clash" : undefined}>
      <circle cx="0" cy="0" r="26" fill={color} opacity="0.22" />
      <polygon
        points="0,-32 6,-9 28,-22 11,-2 34,6 10,8 22,28 2,12 -4,34 -8,10 -28,22 -12,2 -34,-8 -10,-8 -22,-28 -3,-12"
        fill={color}
        opacity="0.92"
      />
      <polygon
        points="0,-18 4,-5 16,-12 6,-1 19,3 6,4 12,16 1,7 -2,19 -4,6 -16,12 -7,1 -19,-4 -6,-5 -12,-16 -2,-7"
        fill="#FFFFFF"
      />
      {/* Crisp crossed impact sparks */}
      <path
        d="M-38,-22 L-22,-13 M38,22 L22,13 M-36,24 L-20,14 M36,-24 L20,-14"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </g>
  </g>
);
