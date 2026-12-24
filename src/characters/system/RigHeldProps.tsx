import React from "react";
import { RigWeaponProp, isWeaponProp } from "./RigWeapons";
import {
  type CharacterAnimAction,
  type CharacterHeldPropId,
  type CharacterId,
} from "./types";

export const WEAPON_PROP_OPTIONS: {
  id: CharacterHeldPropId;
  label: string;
  twoHanded: boolean;
}[] = [
  { id: "sword", label: "Sword", twoHanded: false },
  { id: "katana", label: "Katana", twoHanded: false },
  { id: "shield", label: "Shield", twoHanded: false },
  { id: "blaster", label: "Blaster", twoHanded: false },
  { id: "hammer", label: "Hammer", twoHanded: false },
  { id: "spear", label: "Spear", twoHanded: false },
  { id: "axe", label: "Axe", twoHanded: false },
  { id: "staff", label: "Staff", twoHanded: false },
  { id: "cosmic-orb", label: "Orb", twoHanded: false },
  { id: "bow", label: "Bow", twoHanded: false },
  { id: "trident", label: "Trident", twoHanded: false },
  { id: "wire-spool", label: "Wire Spool", twoHanded: false },
  { id: "fishing-net", label: "Net", twoHanded: false },
  { id: "dagger", label: "Dagger", twoHanded: false },
  { id: "gladius", label: "Gladius", twoHanded: false },
  { id: "throwing-knives", label: "Knives", twoHanded: false },
];

export const CAMP_PROP_OPTIONS: {
  id: CharacterHeldPropId;
  label: string;
  twoHanded: boolean;
}[] = [
  { id: "none", label: "Empty", twoHanded: false },
  { id: "lantern", label: "Lantern", twoHanded: false },
  { id: "firewood", label: "Firewood", twoHanded: true },
  { id: "crate", label: "Crate", twoHanded: true },
  { id: "mug", label: "Cocoa", twoHanded: false },
  { id: "spyglass", label: "Spyglass", twoHanded: false },
];

export const HELD_PROP_OPTIONS = [...CAMP_PROP_OPTIONS, ...WEAPON_PROP_OPTIONS];

export function isTwoHandProp(prop: CharacterHeldPropId): boolean {
  return prop === "firewood" || prop === "crate";
}

/**
 * When a user triggers Carry Walk or Hold Prop without picking a specific item,
 * automatically assign a character-appropriate prop so the action reads immediately.
 */
export function resolveEffectiveHeldProp(
  heldProp: CharacterHeldPropId | undefined,
  animAction: CharacterAnimAction,
  characterId: CharacterId
): CharacterHeldPropId {
  if (heldProp && heldProp !== "none") return heldProp;
  if (animAction === "carry") {
    return characterId === "doom" || characterId === "magneto" ? "crate" : "firewood";
  }
  if (animAction === "shoot") {
    if (characterId === "katniss") return "bow";
    if (characterId === "cashmere") return "throwing-knives";
    return characterId === "surfer" || characterId === "magneto" ? "cosmic-orb" : "blaster";
  }
  if (animAction === "block") {
    if (characterId === "peeta") return "sword";
    return "shield";
  }
  if (animAction === "strike") {
    if (characterId === "finnick") return "trident";
    if (characterId === "johanna") return "axe";
    if (characterId === "brutus") return "spear";
    return characterId === "beast" ? "hammer" : characterId === "kang" ? "spear" : "axe";
  }
  if (animAction === "duel" || animAction === "slash") {
    if (characterId === "katniss") return "bow";
    if (characterId === "peeta") return "sword";
    if (characterId === "finnick") return "trident";
    if (characterId === "johanna") return "axe";
    if (characterId === "beetee") return "wire-spool";
    if (characterId === "wiress") return "spyglass";
    if (characterId === "mags") return "fishing-net";
    if (characterId === "brutus") return "spear";
    if (characterId === "enobaria") return "dagger";
    if (characterId === "gloss") return "gladius";
    if (characterId === "cashmere") return "throwing-knives";
    if (characterId === "nightcrawler") return "sword";
    if (characterId === "doom") return "staff";
    if (characterId === "magneto") return "katana";
    if (characterId === "kang") return "spear";
    if (characterId === "surfer") return "sword";
    return "axe";
  }
  if (animAction === "hold") {
    if (characterId === "katniss") return "bow";
    if (characterId === "peeta") return "sword";
    if (characterId === "finnick") return "trident";
    if (characterId === "johanna") return "axe";
    if (characterId === "beetee") return "wire-spool";
    if (characterId === "wiress") return "spyglass";
    if (characterId === "mags") return "fishing-net";
    if (characterId === "brutus") return "spear";
    if (characterId === "enobaria") return "dagger";
    if (characterId === "gloss") return "gladius";
    if (characterId === "cashmere") return "throwing-knives";
    if (characterId === "surfer" || characterId === "kang") return "cosmic-orb";
    if (characterId === "doom") return "staff";
    if (characterId === "beast") return "mug";
    return "lantern";
  }
  return "none";
}

interface OneHandPropSvgProps {
  prop: CharacterHeldPropId;
  armAngleDeg: number;
  weaponAngleOffset?: number;
  firing?: boolean;
  animate: boolean;
  pid: string;
}

/**
 * Renders one-handed held props & weapons directly inside the active arm's hand coordinate frame
 * so every item swings, lifts, parries, and walks locked to the character's hand.
 */
export const RigOneHandProp: React.FC<OneHandPropSvgProps> = ({
  prop,
  armAngleDeg,
  weaponAngleOffset = 0,
  firing = false,
  animate,
  pid,
}) => {
  if (prop === "none" || isTwoHandProp(prop)) return null;

  if (
    prop === "sword" ||
    prop === "katana" ||
    prop === "shield" ||
    prop === "blaster" ||
    prop === "hammer" ||
    prop === "spear" ||
    prop === "bow" ||
    prop === "trident" ||
    prop === "wire-spool" ||
    prop === "fishing-net" ||
    prop === "dagger" ||
    prop === "gladius" ||
    prop === "throwing-knives"
  ) {
    return (
      <RigWeaponProp
        prop={prop}
        armAngleDeg={armAngleDeg}
        weaponAngleOffset={weaponAngleOffset}
        firing={firing}
        animate={animate}
      />
    );
  }

  // Re-export usage check helper for consumers
  void isWeaponProp;

  // Counter-rotate hanging items (lantern, mug) so gravity pulls them downward naturally
  const gravityCounter = -armAngleDeg * 0.85;

  if (prop === "lantern") {
    return (
      <g transform={`translate(0, 30) rotate(${gravityCounter})`}>
        {/* Soft warm lantern radiance halo */}
        <circle
          cx="0"
          cy="14"
          r="20"
          fill={`url(#${pid}-hearth-bounce)`}
          opacity="0.72"
          className={animate ? "anim-glow" : undefined}
        />
        {/* Brass wire handle */}
        <path
          d="M-4.5,1 C-4.5,-4.5 4.5,-4.5 4.5,1"
          fill="none"
          stroke="#D8A74A"
          strokeWidth="1.5"
        />
        {/* Lantern cap & chimney */}
        <path d="M-7,5 L0,0.5 L7,5 Z" fill="#46342D" stroke="#D8A74A" strokeWidth="0.9" />
        {/* Warm glass chamber */}
        <rect x="-5.5" y="5" width="11" height="13.5" rx="1.6" fill="#FFCB57" />
        <rect x="-3.4" y="6.8" width="6.8" height="10" rx="1.1" fill="#FFF7C8" />
        {/* Flickering inner wick flame */}
        <path
          d="M0,15.5 C-2.2,13.5 -2,10.5 0,8.2 C2,10.5 2.2,13.5 0,15.5 Z"
          fill="#FF8B24"
          className={animate ? "anim-flame" : undefined}
        />
        {/* Mullion bars */}
        <line x1="-5.5" y1="5" x2="-5.5" y2="18.5" stroke="#362825" strokeWidth="1.2" />
        <line x1="5.5" y1="5" x2="5.5" y2="18.5" stroke="#362825" strokeWidth="1.2" />
        <line x1="0" y1="5" x2="0" y2="18.5" stroke="#362825" strokeWidth="0.85" />
        {/* Solid brass base */}
        <rect x="-7.2" y="18.2" width="14.4" height="3.2" rx="1.1" fill="#523C33" />
        <rect x="-6.4" y="18.2" width="12.8" height="1.1" fill="#E3B452" opacity="0.8" />
      </g>
    );
  }

  if (prop === "mug") {
    return (
      <g transform={`translate(2, 29) rotate(${gravityCounter})`}>
        {/* Steam curls */}
        <g
          fill="none"
          stroke="#F4F7FF"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.72"
          className={animate ? "anim-smoke" : undefined}
        >
          <path d="M-2,-3 C-3.5,-6 -0.5,-8 -2,-11" />
          <path d="M2.2,-4 C3.8,-7 0.8,-9.5 2.4,-12.5" />
        </g>
        {/* D-handle */}
        <path
          d="M5.5,2.2 C9.5,2.2 9.5,9.5 5.5,9.5"
          fill="none"
          stroke="#D6E0EB"
          strokeWidth="2.1"
        />
        {/* Enamel mug body */}
        <rect x="-6" y="0" width="12" height="11.5" rx="2" fill="#B83B32" />
        <rect x="-6" y="0" width="5" height="11.5" rx="1.6" fill="#E05C4B" opacity="0.55" />
        {/* Rim & rich hot cocoa */}
        <ellipse cx="0" cy="0.6" rx="6" ry="1.9" fill="#E8EEF5" />
        <ellipse cx="0" cy="0.7" rx="4.7" ry="1.2" fill="#542C1A" />
      </g>
    );
  }

  if (prop === "staff") {
    return (
      <g transform={`translate(0, 29) rotate(${12 + weaponAngleOffset})`}>
        {/* Tall carved timber staff */}
        <rect x="-2.1" y="-56" width="4.2" height="82" rx="2" fill="#634029" />
        <line x1="-0.8" y1="-54" x2="-0.8" y2="24" stroke="#A67449" strokeWidth="1" opacity="0.7" />
        {/* Brass grip rings */}
        <rect x="-2.9" y="-38" width="5.8" height="3.2" rx="1" fill="#D9A744" />
        <rect x="-2.9" y="-4" width="5.8" height="3.2" rx="1" fill="#D9A744" />
        {/* Arcane brass finial & glowing crystal */}
        <path d="M-6,-54 C-6,-62 6,-62 6,-54" fill="none" stroke="#E8BA54" strokeWidth="1.9" />
        <circle
          cx="0"
          cy="-59"
          r="9"
          fill="#6CEEFF"
          opacity="0.28"
          className={animate ? "anim-glow" : undefined}
        />
        <polygon points="0,-66 4.5,-59 0,-52 -4.5,-59" fill="#78F0FF" />
        <polygon points="0,-66 2.2,-59 0,-55 -2.2,-59" fill="#FFFFFF" opacity="0.82" />
      </g>
    );
  }

  if (prop === "axe") {
    return (
      <g transform={`translate(1, 29) rotate(${24 + weaponAngleOffset})`}>
        {/* Hickory handle */}
        <path
          d="M-1.8,10 L-1.4,-24 L2,-24 L2.4,10 Z"
          fill="#8A5734"
        />
        <line x1="0.8" y1="-22" x2="1.2" y2="8" stroke="#C98F5A" strokeWidth="0.9" opacity="0.7" />
        {/* Forged steel axe head */}
        <path
          d="M-2.8,-24 L9.5,-28 C12,-23 12,-14.5 9.2,-10.5 L-2.8,-15 Z"
          fill="#7D889C"
        />
        {/* Honed gleaming cutting edge */}
        <path
          d="M8.6,-27.4 C11.4,-22.8 11.4,-14.8 8.4,-11.2"
          fill="none"
          stroke="#EFF5FF"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <rect x="-4" y="-23.5" width="3" height="8" rx="1" fill="#4B5366" />
      </g>
    );
  }

  if (prop === "spyglass") {
    return (
      <g transform="translate(2, 29) rotate(-22)">
        {/* Telescoping brass tube */}
        <rect x="-10" y="-3.2" width="11" height="6.4" rx="1.6" fill="#7D492A" />
        <rect x="0" y="-3.8" width="9" height="7.6" rx="1.4" fill="#D9A744" />
        <rect x="8.5" y="-4.5" width="8.5" height="9" rx="1.6" fill="#F0C862" />
        <line x1="0" y1="-3.8" x2="0" y2="3.8" stroke="#7A521C" strokeWidth="1.2" />
        <line x1="8.5" y1="-4.5" x2="8.5" y2="4.5" stroke="#7A521C" strokeWidth="1.2" />
        {/* Glinting glass objective lens */}
        <ellipse cx="17" cy="0" rx="1.6" ry="4.1" fill="#88E0FF" />
        <ellipse cx="17.2" cy="-1.2" rx="0.7" ry="1.4" fill="#FFFFFF" opacity="0.9" />
      </g>
    );
  }

  if (prop === "cosmic-orb") {
    return (
      <g transform={`translate(1, 30) rotate(${gravityCounter})`}>
        <circle
          cx="0"
          cy="-4"
          r="14"
          fill="#75E8FF"
          opacity="0.24"
          className={animate ? "anim-glow" : undefined}
        />
        <circle cx="0" cy="-4" r="7.2" fill="#46B8FF" />
        <circle cx="-1.5" cy="-5.8" r="4.2" fill="#BFF6FF" />
        <circle cx="-2.2" cy="-6.8" r="1.8" fill="#FFFFFF" />
        <ellipse
          cx="0"
          cy="-4"
          rx="11.5"
          ry="3.6"
          fill="none"
          stroke="#FFE68A"
          strokeWidth="1.2"
          transform="rotate(-24 0 -4)"
          opacity="0.88"
        />
      </g>
    );
  }

  return null;
};

interface CarriedPropProps {
  prop: CharacterHeldPropId;
  propBobY: number;
}

/**
 * Renders bulky two-handed carried props (Firewood Bundle, Supply Crate) clasped
 * squarely in front of the character's torso.
 */
export const RigCarriedProp: React.FC<CarriedPropProps> = ({ prop, propBobY }) => {
  if (!isTwoHandProp(prop)) return null;

  if (prop === "firewood") {
    return (
      <g transform={`translate(0, ${-33 + propBobY})`}>
        {/* Cast contact shadow on torso */}
        <ellipse cx="0" cy="10" rx="22" ry="4.5" fill="#0B0F1A" opacity="0.32" />
        {/* Stacked split timber logs */}
        <g>
          <rect x="-23" y="-6" width="46" height="8" rx="3.5" fill="#633A24" />
          <rect x="-25" y="1" width="50" height="8.5" rx="3.8" fill="#7A482B" />
          <rect x="-21" y="-12" width="42" height="7.5" rx="3.2" fill="#8C5634" />
          {/* Wood grain highlights */}
          <line x1="-18" y1="-9" x2="17" y2="-9" stroke="#C28654" strokeWidth="1" opacity="0.55" />
          <line x1="-20" y1="4.5" x2="20" y2="4.5" stroke="#B57748" strokeWidth="1" opacity="0.5" />
          {/* Cut bright log end faces */}
          <ellipse cx="21" cy="-8.2" rx="2.6" ry="3.6" fill="#E3BC88" stroke="#59321E" strokeWidth="0.9" />
          <ellipse cx="23" cy="-2" rx="2.8" ry="3.8" fill="#D9AF7A" stroke="#59321E" strokeWidth="0.9" />
          <ellipse cx="24.5" cy="5.2" rx="3" ry="4" fill="#E8C695" stroke="#59321E" strokeWidth="0.9" />
          <ellipse cx="-24.5" cy="5.2" rx="2.8" ry="3.8" fill="#C4925E" stroke="#4D2A19" strokeWidth="0.9" />
        </g>
        {/* Binding hemp ropes */}
        <path d="M-10,-13 L-10,10.5 M10,-13 L10,10.5" stroke="#E0C38B" strokeWidth="2.1" />
        <path d="M-10,-13 L-10,10.5 M10,-13 L10,10.5" stroke="#85653B" strokeWidth="0.7" strokeDasharray="2 2" />
      </g>
    );
  }

  // Iron-braced wooden expedition supply crate
  return (
    <g transform={`translate(0, ${-33 + propBobY})`}>
      <ellipse cx="0" cy="14" rx="20" ry="4.2" fill="#0B0F1A" opacity="0.34" />
      {/* Crate top rim for 2.5D depth */}
      <polygon points="-18,-14 18,-14 15,-18 -15,-18" fill="#B87E49" />
      {/* Main crate front face */}
      <rect x="-18" y="-14" width="36" height="27" rx="1.8" fill="#8C5932" stroke="#3D2418" strokeWidth="1.2" />
      {/* Horizontal plank grooves */}
      <line x1="-17" y1="-5" x2="17" y2="-5" stroke="#4F2E1D" strokeWidth="1.1" />
      <line x1="-17" y1="4" x2="17" y2="4" stroke="#4F2E1D" strokeWidth="1.1" />
      {/* Diagonal support slat */}
      <polygon points="-15,10 12,-11 15,-8 -12,12" fill="#A66E3E" opacity="0.9" />
      {/* Outer framing slats */}
      <rect x="-18" y="-14" width="36" height="3.6" fill="#A8703F" />
      <rect x="-18" y="9.4" width="36" height="3.6" fill="#754726" />
      {/* Iron corner brackets */}
      <rect x="-18.5" y="-14.5" width="4.5" height="4.5" fill="#3B4252" />
      <rect x="14" y="-14.5" width="4.5" height="4.5" fill="#3B4252" />
      <rect x="-18.5" y="9" width="4.5" height="4.5" fill="#3B4252" />
      <rect x="14" y="9" width="4.5" height="4.5" fill="#3B4252" />
      {/* Subtle frost/sun highlight along top edge */}
      <line x1="-15" y1="-17" x2="15" y2="-17" stroke="#F4DFC0" strokeWidth="1.2" opacity="0.72" />
    </g>
  );
};
