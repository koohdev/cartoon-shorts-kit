import React from "react";
import { type CharacterHeldPropId } from "./types";

export function isWeaponProp(prop: CharacterHeldPropId): boolean {
  return (
    prop === "sword" ||
    prop === "katana" ||
    prop === "shield" ||
    prop === "blaster" ||
    prop === "hammer" ||
    prop === "spear" ||
    prop === "axe" ||
    prop === "staff" ||
    prop === "cosmic-orb" ||
    prop === "bow" ||
    prop === "trident" ||
    prop === "wire-spool" ||
    prop === "fishing-net" ||
    prop === "dagger" ||
    prop === "gladius" ||
    prop === "throwing-knives"
  );
}

interface WeaponSvgProps {
  prop: CharacterHeldPropId;
  armAngleDeg?: number;
  weaponAngleOffset: number;
  firing: boolean;
  animate: boolean;
}

/**
 * Modular 2.5D illustrated hand-held weapons anchored cleanly to the character's grip frame.
 * Every weapon rotates dynamically with `weaponAngleOffset` during swings, parries, and lunges.
 */
export const RigWeaponProp: React.FC<WeaponSvgProps> = ({
  prop,
  armAngleDeg = 0,
  weaponAngleOffset,
  firing,
  animate,
}) => {
  if (prop === "sword") {
    return (
      <g transform={`translate(2, 29) rotate(${18 + weaponAngleOffset})`}>
        {/* Steel blade with fuller bevel */}
        <polygon points="-2.8,-5 -2.2,-48 0,-56 2.2,-48 2.8,-5" fill="#C9D3E3" stroke="#2D3548" strokeWidth="0.9" />
        <polygon points="0,-5 -0.2,-55 2.2,-48 2.8,-5" fill="#EEF4FF" opacity="0.82" />
        <line x1="0" y1="-8" x2="0" y2="-45" stroke="#6E7C99" strokeWidth="1" opacity="0.7" />
        {/* Brass crossguard */}
        <rect x="-10" y="-6" width="20" height="4" rx="1.6" fill="#D9A744" stroke="#4D3515" strokeWidth="0.8" />
        <rect x="-8.5" y="-5.6" width="17" height="1.2" rx="0.6" fill="#FFE69A" opacity="0.85" />
        {/* Wrapped leather grip & pommel */}
        <rect x="-2.1" y="-2" width="4.2" height="11" rx="1.1" fill="#4A2D22" />
        <line x1="-2.1" y1="1.5" x2="2.1" y2="1.5" stroke="#85583D" strokeWidth="0.9" />
        <line x1="-2.1" y1="5" x2="2.1" y2="5" stroke="#85583D" strokeWidth="0.9" />
        <circle cx="0" cy="10.2" r="3" fill="#D9A744" stroke="#4D3515" strokeWidth="0.8" />
      </g>
    );
  }

  if (prop === "katana") {
    return (
      <g transform={`translate(2, 29) rotate(${22 + weaponAngleOffset})`}>
        {/* Sleek curved blade */}
        <path
          d="M-2.2,-5 C-1.4,-22 0.2,-38 3.6,-55 C5,-51 4.2,-37 2.2,-5 Z"
          fill="#DDE5F2"
          stroke="#2A3245"
          strokeWidth="0.8"
        />
        <path
          d="M-0.5,-6 C0.4,-23 1.8,-38 3.9,-53"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          opacity="0.92"
        />
        {/* Round brass tsuba guard */}
        <ellipse cx="0" cy="-4.8" rx="7.6" ry="2.4" fill="#D9A744" stroke="#422E14" strokeWidth="0.8" />
        {/* Diamond-wrapped tsuka hilt */}
        <rect x="-2" y="-3" width="4" height="15" rx="1" fill="#1E2333" />
        <path d="M-2,-1 L2,2 M-2,3 L2,6 M-2,7 L2,10" stroke="#C9424B" strokeWidth="1" />
        <rect x="-2.4" y="11" width="4.8" height="2.4" rx="0.8" fill="#D9A744" />
      </g>
    );
  }

  if (prop === "shield") {
    return (
      <g transform={`translate(4, 24) rotate(${-10 + weaponAngleOffset * 0.45})`}>
        {/* Layered round battle shield */}
        <circle cx="0" cy="0" r="16.5" fill="#A62632" stroke="#1E2233" strokeWidth="1.2" />
        <circle cx="0" cy="0" r="12.5" fill="#DCE4F2" />
        <circle cx="0" cy="0" r="8.6" fill="#A62632" />
        <circle cx="0" cy="0" r="5.1" fill="#2A5EA8" />
        {/* Five-point metallic center star */}
        <polygon
          points="0,-4.4 1.2,-1.3 4.3,-1.3 1.8,0.8 2.7,3.9 0,2 -2.7,3.9 -1.8,0.8 -4.3,-1.3 -1.2,-1.3"
          fill="#F4F8FF"
        />
        {/* Diagonal steel sheen */}
        <path
          d="M-11,-9 A14,14 0 0,1 8,-12"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.58"
        />
      </g>
    );
  }

  if (prop === "blaster") {
    return (
      <g transform={`translate(2, 29) rotate(${82 + weaponAngleOffset})`}>
        {/* Ergonomic grip */}
        <path d="M-2.2,6 L2.4,6 L3.8,14 L-1,14 Z" fill="#2A2F3D" />
        {/* Barrel chassis */}
        <rect x="-4.5" y="-14" width="9" height="21" rx="2.2" fill="#465066" stroke="#1C2230" strokeWidth="0.9" />
        <rect x="-2.4" y="-21" width="4.8" height="8" rx="1.2" fill="#7D889E" />
        {/* Glowing energy core coils */}
        <rect x="-3.5" y="-8" width="7" height="3.2" rx="1" fill="#63ECFF" opacity={firing ? 1 : 0.72} />
        <rect x="-3.5" y="-2.5" width="7" height="2.4" rx="1" fill="#FFE066" opacity={firing ? 1 : 0.65} />
        {/* Muzzle emitter ring */}
        <ellipse cx="0" cy="-21.4" rx="3.4" ry="1.6" fill="#222836" />
        <ellipse
          cx="0"
          cy="-21.8"
          rx="2.3"
          ry="1"
          fill={firing ? "#FFFFFF" : "#6EEBFF"}
          className={animate ? "anim-glow" : undefined}
        />
      </g>
    );
  }

  if (prop === "hammer") {
    return (
      <g transform={`translate(1, 29) rotate(${18 + weaponAngleOffset})`}>
        {/* Thick reinforced oak shaft */}
        <rect x="-2.2" y="-34" width="4.4" height="44" rx="1.6" fill="#6F4428" />
        <rect x="-2.6" y="-2" width="5.2" height="3.2" rx="1" fill="#D9A744" />
        <rect x="-2.8" y="8" width="5.6" height="3" rx="1" fill="#D9A744" />
        {/* Massive chamfered forged iron war-hammer head */}
        <polygon
          points="-13,-42 13,-42 15.5,-37 15.5,-28 13,-23 -13,-23 -15.5,-28 -15.5,-37"
          fill="#6C768A"
          stroke="#232938"
          strokeWidth="1.1"
        />
        <polygon points="-13,-42 13,-42 15,-38 -15,-38" fill="#B5C2D9" opacity="0.72" />
        {/* Glowing rune band across face */}
        <line x1="-10" y1="-32.5" x2="10" y2="-32.5" stroke="#7AEFFF" strokeWidth="1.8" opacity="0.78" />
      </g>
    );
  }

  if (prop === "spear") {
    return (
      <g transform={`translate(1, 29) rotate(${16 + weaponAngleOffset})`}>
        {/* Long ash pole */}
        <rect x="-1.9" y="-52" width="3.8" height="72" rx="1.8" fill="#6E4629" />
        <rect x="-2.6" y="-44" width="5.2" height="3.5" rx="1" fill="#D9A744" />
        {/* Luminous energy spearhead */}
        <polygon
          points="0,-68 5.8,-49 0,-43 -5.8,-49"
          fill="#65E8FF"
          stroke="#1B5D80"
          strokeWidth="0.9"
        />
        <polygon points="0,-65 2.4,-50 0,-46 -2.4,-50" fill="#FFFFFF" opacity="0.88" />
        {/* Flowing crimson pennant */}
        <path
          d="M2,-42 C8,-40 12,-35 9,-29 C6,-33 3,-36 2,-38 Z"
          fill="#D43B47"
        />
      </g>
    );
  }

  if (prop === "bow") {
    // Counter-rotate against armAngleDeg so the bow stays upright and aims straight forward (+X)
    const aimPitch = Math.max(-22, Math.min(22, weaponAngleOffset * 0.45));
    const pullX = firing ? -10 : -15;
    return (
      <g transform={`translate(0, 30) rotate(${-armAngleDeg + aimPitch})`}>
        {/* Taut bowstring: pulled back when aiming/drawing, rebounding straight when loosing */}
        {firing ? (
          <path
            d="M-10,-30 Q-7,-4.5 -10,30"
            fill="none"
            stroke="#F0ECE1"
            strokeWidth="1.05"
            opacity="0.92"
          />
        ) : (
          <polyline
            points={`-10,-30 ${pullX},-4.5 -10,30`}
            fill="none"
            stroke="#F0ECE1"
            strokeWidth="1.05"
            strokeLinejoin="round"
            opacity="0.9"
          />
        )}
        {/* Sleek sculpted carbon-black & silver recurve bow limbs */}
        <path
          d="M-10,-30 C-12,-24 -2,-20 1,-9 L1,9 C-2,20 -12,24 -10,30"
          fill="none"
          stroke="#1E2430"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M-9.5,-29 C-11,-23.5 -2,-19.5 1,-8.5 L1,8.5 C-2,19.5 -11,23.5 -9.5,29"
          fill="none"
          stroke="#728299"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        {/* Rigid machined bow riser & leather grip centered directly inside the closed fist */}
        <rect x="-2" y="-8.5" width="4.4" height="17" rx="1.6" fill="#2A3240" stroke="#5D6B82" strokeWidth="0.6" />
        <rect x="-2.4" y="-4" width="4.8" height="8" rx="1.2" fill="#8C5934" />
        {/* Nocked Mockingjay arrow resting cleanly straight along the shelf before release */}
        {!firing && (
          <>
            <line x1={pullX} y1="-4.5" x2="22" y2="-4.5" stroke="#D1C2A3" strokeWidth="1.7" />
            <polygon points="27,-4.5 18.5,-7.6 20.5,-4.5 18.5,-1.4" fill="#EEF4FF" stroke="#2D3748" strokeWidth="0.6" />
            <polygon
              points={`${pullX},-4.5 ${pullX + 5.2},-7.3 ${pullX + 7.2},-4.5 ${pullX + 5.2},-1.7`}
              fill="#D43D48"
            />
          </>
        )}
      </g>
    );
  }

  if (prop === "trident") {
    return (
      <g transform={`translate(1, 29) rotate(${16 + weaponAngleOffset})`}>
        {/* Brushed bronze-gold District 4 trident shaft */}
        <rect x="-1.9" y="-48" width="3.8" height="72" rx="1.7" fill="#9E7634" />
        <line x1="-0.5" y1="-46" x2="-0.5" y2="22" stroke="#F0CC73" strokeWidth="1" opacity="0.72" />
        <rect x="-2.8" y="-10" width="5.6" height="3.2" rx="1" fill="#593D1A" />
        {/* Trident crown & three barbed gold tines */}
        <path
          d="M-11,-48 Q-11,-41 0,-41 Q11,-41 11,-48"
          fill="none"
          stroke="#D9A844"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Outer left & right prongs */}
        <polygon points="-11,-64 -13.6,-53 -11,-47 -8.4,-53" fill="#F2CB6B" stroke="#634517" strokeWidth="0.7" />
        <polygon points="11,-64 8.4,-53 11,-47 13.6,-53" fill="#F2CB6B" stroke="#634517" strokeWidth="0.7" />
        {/* Tall central barbed prong */}
        <polygon points="0,-71 3.6,-54 0,-42 -3.6,-54" fill="#FFE28F" stroke="#634517" strokeWidth="0.8" />
        <polygon points="0,-68 1.5,-54 0,-46 -1.5,-54" fill="#FFFFFF" opacity="0.7" />
      </g>
    );
  }

  if (prop === "dagger") {
    return (
      <g transform={`translate(2, 29) rotate(${28 + weaponAngleOffset})`}>
        {/* Enobaria's lethal curved District 2 karambit / fang blade */}
        <path
          d="M-2,-4 C-4,-18 2,-31 12,-38 C8,-26 4,-16 3,-4 Z"
          fill="#CBD5E3"
          stroke="#1F2430"
          strokeWidth="0.9"
        />
        <path d="M1,-6 C1,-17 5,-27 11,-35" fill="none" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.9" />
        {/* Gold serrated edge glint */}
        <path d="M2,-10 L5,-13 L3,-16 L6,-19 L4,-22" fill="none" stroke="#F2C85B" strokeWidth="1" />
        <rect x="-5.5" y="-5" width="11" height="3.2" rx="1.2" fill="#D9A744" stroke="#3D2B10" strokeWidth="0.7" />
        <rect x="-2" y="-2" width="4" height="9.5" rx="1" fill="#1F222B" />
        <circle cx="0" cy="10" r="3.4" fill="none" stroke="#D9A744" strokeWidth="1.6" />
      </g>
    );
  }

  if (prop === "gladius") {
    return (
      <g transform={`translate(2, 29) rotate(${18 + weaponAngleOffset})`}>
        {/* Gloss's gilded District 1 luxury short sword */}
        <polygon
          points="-3.6,-5 -3,-38 0,-48 3,-38 3.6,-5"
          fill="#E8ECF2"
          stroke="#364052"
          strokeWidth="0.85"
        />
        <polygon points="0,-5 0,-47 3,-38 3.6,-5" fill="#FFFFFF" opacity="0.76" />
        <line x1="0" y1="-8" x2="0" y2="-39" stroke="#D9B24C" strokeWidth="1.2" />
        {/* Sculpted ivory & gold hilt */}
        <path d="M-9.5,-5 Q0,-9 9.5,-5 L7.5,-2 L-7.5,-2 Z" fill="#F0C85E" stroke="#6E4E1A" strokeWidth="0.8" />
        <rect x="-2.2" y="-2" width="4.4" height="10" rx="1.1" fill="#F5F0E4" stroke="#8C7A5B" strokeWidth="0.7" />
        <circle cx="0" cy="9.6" r="3.2" fill="#F0C85E" stroke="#6E4E1A" strokeWidth="0.8" />
      </g>
    );
  }

  if (prop === "throwing-knives") {
    return (
      <g transform={`translate(3, 28) rotate(${24 + weaponAngleOffset})`}>
        {/* Cashmere's fanned silver District 1 throwing knives */}
        {[-22, 0, 22].map((ang, i) => (
          <g key={i} transform={`rotate(${ang})`}>
            <polygon
              points="-1.6,-4 -1.4,-24 0,-32 1.4,-24 1.6,-4"
              fill={i === 1 ? "#F4F8FF" : "#CFD8E6"}
              stroke="#2C3545"
              strokeWidth="0.75"
            />
            <rect x="-1.4" y="-4" width="2.8" height="9" rx="0.9" fill="#2A2F3B" />
            <circle cx="0" cy="5.5" r="1.4" fill="#F0C85E" />
          </g>
        ))}
        {firing && (
          <path d="M4,-28 L26,-34 M6,-22 L28,-22" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
        )}
      </g>
    );
  }

  if (prop === "wire-spool") {
    return (
      <g transform={`translate(2, 29) rotate(${-12 + weaponAngleOffset * 0.3})`}>
        {/* Beetee's gleaming conductive gold wire coil */}
        <ellipse cx="0" cy="7" rx="8.5" ry="3" fill="#634822" stroke="#2E200F" strokeWidth="0.8" />
        <rect x="-7" y="-6" width="14" height="13" rx="1.2" fill="#D4A33A" />
        <g stroke="#FFF0A8" strokeWidth="1.1" opacity="0.9">
          <line x1="-7" y1="-3" x2="7" y2="-3" />
          <line x1="-7" y1="0.5" x2="7" y2="0.5" />
          <line x1="-7" y1="4" x2="7" y2="4" />
        </g>
        <ellipse cx="0" cy="-6" rx="8.5" ry="3" fill="#8C6730" stroke="#F7D878" strokeWidth="0.9" />
        <ellipse cx="0" cy="-6" rx="2.6" ry="1.1" fill="#1D222B" />
        {/* Trailing loose golden wire strand */}
        <path
          d="M7,2 Q14,6 11,13"
          fill="none"
          stroke="#FFE484"
          strokeWidth="1.4"
          strokeLinecap="round"
          className={animate ? "anim-glow" : undefined}
        />
      </g>
    );
  }

  if (prop === "fishing-net") {
    return (
      <g transform={`translate(2, 30) rotate(${-8 + weaponAngleOffset * 0.25})`}>
        {/* Mags's District 4 woven rope-and-shell net */}
        <path
          d="M-3,-2 C-12,4 -11,17 -2,22 C8,25 14,16 11,6 C9,0 3,-3 -3,-2 Z"
          fill="#8E7B5E"
          fillOpacity="0.45"
          stroke="#D4C29E"
          strokeWidth="1.5"
        />
        <g stroke="#E3D4B4" strokeWidth="0.9" opacity="0.88">
          <line x1="-8" y1="5" x2="9" y2="12" />
          <line x1="-9" y1="12" x2="8" y2="18" />
          <line x1="-5" y1="0" x2="-4" y2="20" />
          <line x1="2" y1="0" x2="3" y2="21" />
          <line x1="7" y1="3" x2="8" y2="17" />
        </g>
        {/* Polished driftwood float toggle */}
        <rect x="-5" y="-4" width="10" height="3.2" rx="1.4" fill="#A67C52" stroke="#4D351E" strokeWidth="0.7" />
        <circle cx="-8" cy="17" r="1.8" fill="#5BC2BA" />
        <circle cx="8" cy="19" r="1.8" fill="#5BC2BA" />
      </g>
    );
  }

  return null;
};
