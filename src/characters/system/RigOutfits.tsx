import React from "react";
import { RigCapitolOutfit } from "./RigCapitolNpc";
import { RigCitizenOutfit } from "./RigCitizenOutfits";
import { RigTributeOutfit } from "./RigTributeOutfits";
import { type ResolvedCharacterConfig } from "./types";

interface OutfitProps {
  config: ResolvedCharacterConfig;
  pid: string;
  hemY: number;
  fireOnRight: boolean;
}

/**
 * Hand-crafted, distinct character torso silhouettes & layered winter-camp outfits.
 * Each character has bespoke lapels, seams, stitching, armor plates, pouches, rivets,
 * fur tufts, snow dustings, and warm campfire bounce rim light.
 */
export const RigOutfitDetail: React.FC<OutfitProps> = ({
  config,
  pid,
  hemY,
  fireOnRight,
}) => {
  const { definition, palette, torsoStyle } = config;
  if (torsoStyle.startsWith("tribute-")) {
    return (
      <RigTributeOutfit
        config={config}
        pid={pid}
        hemY={hemY}
        fireOnRight={fireOnRight}
      />
    );
  }
  if (torsoStyle.startsWith("npc-")) {
    return (
      <RigCapitolOutfit
        config={config}
        pid={pid}
        hemY={hemY}
        fireOnRight={fireOnRight}
      />
    );
  }
  if (torsoStyle.startsWith("citizen-") || torsoStyle.startsWith("capitol-")) {
    return (
      <RigCitizenOutfit
        config={config}
        pid={pid}
        hemY={hemY}
        fireOnRight={fireOnRight}
      />
    );
  }
  const torsoTex = `url(#${pid}-tex-${definition.textures.torso})`;
  const rimX = fireOnRight ? 1 : -1;

  if (torsoStyle === "doom-tunic") {
    return (
      <g>
        {/* Heavy emerald wool tunic with deep center folds & notched medieval hem */}
        <path
          d={`M-21,-58 L21,-58 L20.5,${hemY} L12,${hemY - 2.5} L5,${hemY + 1.2} L0,${hemY - 2.2} L-5,${hemY + 1.2} L-12,${hemY - 2.5} L-20.5,${hemY} Z`}
          fill={`url(#${pid}-suit)`}
        />
        <path
          d={`M-21,-58 L21,-58 L20.5,${hemY} L12,${hemY - 2.5} L5,${hemY + 1.2} L0,${hemY - 2.2} L-5,${hemY + 1.2} L-12,${hemY - 2.5} L-20.5,${hemY} Z`}
          fill={torsoTex}
        />
        {/* Vertical fabric pleats & hem embroidery trim */}
        <path d={`M-9,-52 L-10.5,${hemY - 3} M0,-54 L0,${hemY - 3} M9,-52 L10.5,${hemY - 3}`} stroke="#123E1D" strokeWidth="1.2" opacity="0.45" />
        <path d={`M-18,${hemY - 4} Q0,${hemY - 2} 18,${hemY - 4}`} fill="none" stroke="#E2B23E" strokeWidth="1.1" strokeDasharray="2.6 1.8" opacity="0.65" />
        {/* Brushed steel shoulder pauldrons with forged rivets */}
        <path d="M-23,-58 Q-17,-62 -10,-57 L-11,-52 Q-17,-54 -22,-51 Z" fill={`url(#${pid}-metal)`} />
        <path d="M23,-58 Q17,-62 10,-57 L11,-52 Q17,-54 22,-51 Z" fill={`url(#${pid}-metal)`} />
        <circle cx="-18" cy="-56" r="0.9" fill="#464A52" />
        <circle cx="-13.5" cy="-55.2" r="0.9" fill="#464A52" />
        <circle cx="18" cy="-56" r="0.9" fill="#464A52" />
        <circle cx="13.5" cy="-55.2" r="0.9" fill="#464A52" />
        {/* Riveted leather belt + side pouches + forged brass buckle */}
        <rect x="-20.8" y="-33.2" width="41.6" height="6.2" rx="1.2" fill={palette.belt} />
        <rect x="-20.8" y="-33.2" width="41.6" height="6.2" rx="1.2" fill={`url(#${pid}-tex-leather)`} />
        <rect x="-18" y="-31.5" width="7" height="8" rx="1.4" fill="#633A22" />
        <path d="M-18,-29 H-11" stroke="#D9A326" strokeWidth="0.9" />
        <rect x="11" y="-31.5" width="7" height="8" rx="1.4" fill="#633A22" />
        <path d="M11,-29 H18" stroke="#D9A326" strokeWidth="0.9" />
        <rect x="-5.5" y="-34.6" width="11" height="8.8" rx="1.3" fill={palette.buckle} />
        <rect x="-2.9" y="-32.2" width="5.8" height="4.2" rx="0.6" fill="#6E3E20" />
        {/* Campfire bounce rim light */}
        <path d={`M${rimX * 20},-56 L${rimX * 19.6},${hemY - 1}`} stroke="#FFD27A" strokeWidth="1.9" strokeLinecap="round" opacity="0.68" />
        {/* Faint snow dust resting on outer pauldron */}
        <path d={`M${-rimX * 21},-58 Q${-rimX * 17},-61.5 ${-rimX * 13},-58.5`} fill="none" stroke="#DDE8FA" strokeWidth="1.8" strokeLinecap="round" opacity="0.72" />
      </g>
    );
  }

  if (torsoStyle === "magneto-suit") {
    return (
      <g>
        {/* Sculpted armored crimson chest & waist tapering cleanly */}
        <path d={`M-21.5,-58 L21.5,-58 L19.5,-36 L20.5,${hemY} L-20.5,${hemY} L-19.5,-36 Z`} fill={`url(#${pid}-suit)`} />
        <path d={`M-21.5,-58 L21.5,-58 L19.5,-36 L20.5,${hemY} L-20.5,${hemY} L-19.5,-36 Z`} fill={torsoTex} />
        {/* Layered plum chest armor yoke + sculpted rib seams */}
        <path d="M-21.5,-58 L21.5,-58 L15.5,-46.5 L0,-43.5 L-15.5,-46.5 Z" fill="#592666" />
        <path d="M-15.5,-46.5 L0,-43.5 L15.5,-46.5" fill="none" stroke="#F0A060" strokeWidth="1.1" opacity="0.55" />
        <path d="M-14,-40 Q0,-37.5 14,-40" fill="none" stroke="#781A28" strokeWidth="1.3" opacity="0.65" />
        <path d="M-12,-35.5 Q0,-33.5 12,-35.5" fill="none" stroke="#781A28" strokeWidth="1.1" opacity="0.55" />
        {/* Regal purple brief/skirt plate + gold-accented belt medallion */}
        <path d={`M-19.5,-32.2 L19.5,-32.2 L20.2,${hemY} L6,${hemY} L0,${hemY + 2.4} L-6,${hemY} L-20.2,${hemY} Z`} fill={palette.accent} />
        <path d={`M-19.5,-32.2 L19.5,-32.2 L20.2,${hemY} L6,${hemY} L0,${hemY + 2.4} L-6,${hemY} L-20.2,${hemY} Z`} fill={`url(#${pid}-tex-leather)`} />
        <rect x="-20.2" y="-34.2" width="40.4" height="4.4" rx="1" fill="#7D3E84" />
        <circle cx="0" cy="-32" r="4.8" fill={palette.buckle} />
        <circle cx="0" cy="-32" r="2.9" fill="#632B6A" />
        <circle cx="0" cy="-32" r="1.2" fill="#FFE082" />
        {/* Campfire rim edge */}
        <path d={`M${rimX * 20.5},-56 L${rimX * 19.5},${hemY - 1}`} stroke="#FFD27A" strokeWidth="1.9" strokeLinecap="round" opacity="0.65" />
      </g>
    );
  }

  if (torsoStyle === "beast-classic-suit" || torsoStyle === "beast-young-suit") {
    const isClassic = torsoStyle === "beast-classic-suit";
    return (
      <g>
        {/* Broad, powerful barrel-chested silhouette (visibly stockier than Kurt!) */}
        <path
          d={`M-24.5,-58 Q0,-64 24.5,-58 L22.5,-36 L22,${hemY} L-22,${hemY} L-22.5,-36 Z`}
          fill={`url(#${pid}-suit)`}
        />
        <path
          d={`M-24.5,-58 Q0,-64 24.5,-58 L22.5,-36 L22,${hemY} L-22,${hemY} L-22.5,-36 Z`}
          fill={torsoTex}
        />
        {/* Plush cobalt shoulder fur collar ruff peeking above coat */}
        <path d="M-12,-60 Q-6,-56 0,-59 Q6,-56 12,-60 L10,-52 L-10,-52 Z" fill={palette.skinMid} />
        <path d="M-12,-60 Q-6,-56 0,-59 Q6,-56 12,-60 L10,-52 L-10,-52 Z" fill={`url(#${pid}-tex-fur)`} />

        {isClassic ? (
          /* Kelsey Grammer Beast: tailored tweed navy blazer, notched lapels, tie clip, pocket square, brass buttons */
          <>
            <polygon points="-8.5,-59.5 8.5,-59.5 0,-36" fill="#F4F0E6" />
            <polygon points="-2.4,-57 2.4,-57 3.6,-40 0,-35.5 -3.6,-40" fill="#9E2430" />
            <line x1="-2.2" y1="-48" x2="2.2" y2="-48" stroke="#E8B838" strokeWidth="1.2" />
            {/* Folded notched lapels */}
            <path d="M-17,-58.5 L-8.5,-59.5 L0,-36 L-12,-43 L-9,-47 Z" fill="#181F33" />
            <path d="M17,-58.5 L8.5,-59.5 L0,-36 L12,-43 L9,-47 Z" fill="#181F33" />
            <path d="M-15.5,-58 L-6,-40 M15.5,-58 L6,-40" stroke={palette.accent} strokeWidth="1.35" opacity="0.82" />
            {/* Pocket square & stitched blazer pocket */}
            <path d="M8.5,-48 L15.5,-48 L15.5,-46.5 L8.5,-46.5 Z" fill="#0F1422" />
            <polygon points="9.6,-48 11.4,-51.2 13,-48.6 14.2,-50.6 14.8,-48" fill="#F2EEDF" />
            {/* Brass jacket buttons */}
            <circle cx="-2.8" cy="-29.5" r="1.4" fill="#E8B838" />
            <circle cx="2.8" cy="-29.5" r="1.4" fill="#E8B838" />
          </>
        ) : (
          /* Nicholas Hoult Beast: sculpted First Class X-suit yellow harness & utility pouches */
          <>
            <path d="M-21.5,-57 L0,-39 L21.5,-57 L21.5,-48.5 L0,-30.5 L-21.5,-48.5 Z" fill={palette.accent} />
            <path d="M-19,-54.5 L0,-38 L19,-54.5" fill="none" stroke="#FFF2B8" strokeWidth="1" opacity="0.65" />
            <path d="M-20.5,-44 L-12,-44 M12,-44 L20.5,-44" stroke="#131B33" strokeWidth="1.2" opacity="0.6" />
            {/* Utility belt & brushed gold X emblem */}
            <rect x="-22" y="-33" width="44" height="4.8" rx="1" fill="#1F2438" />
            <rect x="-17.5" y="-31.8" width="6" height="6.8" rx="1" fill="#3B2D24" />
            <rect x="11.5" y="-31.8" width="6" height="6.8" rx="1" fill="#3B2D24" />
            <circle cx="0" cy="-30.6" r="5" fill={palette.accent} />
            <path d="M-2.8,-33.4 L2.8,-27.8 M2.8,-33.4 L-2.8,-27.8" stroke="#182644" strokeWidth="1.8" />
          </>
        )}
        {/* Subtle snow dusting on away shoulder + campfire rim on hearth shoulder */}
        <path d={`M${-rimX * 22},-58.5 Q${-rimX * 16},-62 ${-rimX * 10},-59`} fill="none" stroke="#DDE8FA" strokeWidth="2" strokeLinecap="round" opacity="0.68" />
        <path d={`M${rimX * 23},-56 L${rimX * 21.5},${hemY - 1}`} stroke="#FFD27A" strokeWidth="2.1" strokeLinecap="round" opacity="0.72" />
      </g>
    );
  }

  if (torsoStyle === "kang-remains-robe") {
    return (
      <g>
        {/* Layered plum-burgundy quilted Citadel robe over emerald-teal tunic */}
        <path
          d={`M-23,-58 Q0,-63 23,-58 L22,-34 L24,${hemY + 2} L-24,${hemY + 2} L-22,-34 Z`}
          fill={`url(#${pid}-suit)`}
        />
        <path
          d={`M-23,-58 Q0,-63 23,-58 L22,-34 L24,${hemY + 2} L-24,${hemY + 2} L-22,-34 Z`}
          fill={torsoTex}
        />
        {/* Inner teal-emerald under-tunic + quilted golden trim */}
        <path d={`M-9,-59 L9,-59 L7,${hemY + 1} L-7,${hemY + 1} Z`} fill={palette.accent} />
        <path d={`M-9,-59 L-7,${hemY + 1} M9,-59 L7,${hemY + 1}`} stroke="#E6B84C" strokeWidth="1.35" opacity="0.82" />
        {/* Sculpted quilted diagonal robe stitching & draped collar */}
        <path d="M-21,-52 L-10,-41 M-20,-42 L-9,-32 M21,-52 L10,-41 M20,-42 L9,-32" stroke="#240D1A" strokeWidth="1" opacity="0.55" />
        <path d="M-19,-58 Q0,-50 19,-58" fill="none" stroke="#E8BC54" strokeWidth="1.6" opacity="0.72" />
        {/* Antique leather sash + twin brass chrono clasps */}
        <rect x="-22.5" y="-33.5" width="45" height="5.4" rx="1.2" fill={palette.belt} />
        <rect x="-22.5" y="-33.5" width="45" height="5.4" rx="1.2" fill={`url(#${pid}-tex-leather)`} />
        <circle cx="-10" cy="-30.8" r="2.6" fill="#E8BC54" />
        <circle cx="10" cy="-30.8" r="2.6" fill="#E8BC54" />
        <rect x="-5" y="-34.8" width="10" height="7.6" rx="1.3" fill={palette.buckle} />
        <circle cx="0" cy="-31" r="2.1" fill="#286B5B" />
        {/* Golden Sacred Timeline rim edge */}
        <path d={`M${rimX * 22},-56 L${rimX * 22.8},${hemY}`} stroke={palette.rimLight} strokeWidth="2.2" strokeLinecap="round" opacity="0.78" />
      </g>
    );
  }

  if (torsoStyle === "kang-conqueror-armor") {
    return (
      <g>
        {/* Sculpted metallic emerald & purple Conqueror battle breastplate */}
        <path
          d={`M-23,-58 L23,-58 L20.5,-35 L21,${hemY} L-21,${hemY} L-20.5,-35 Z`}
          fill={`url(#${pid}-suit)`}
        />
        <path
          d={`M-23,-58 L23,-58 L20.5,-35 L21,${hemY} L-21,${hemY} L-20.5,-35 Z`}
          fill={`url(#${pid}-tex-metal)`}
        />
        {/* Royal violet chest harness & glowing cyan temporal conduits */}
        <path d="M-23,-58 L-10,-58 L-5,-35 L-17,-35 Z" fill={palette.accent} />
        <path d="M23,-58 L10,-58 L5,-35 L17,-35 Z" fill={palette.accent} />
        <path d="M-9,-55 L0,-43 L9,-55" fill="none" stroke="#62E8FF" strokeWidth="1.9" strokeLinecap="round" opacity="0.92" />
        <line x1="0" y1="-43" x2="0" y2="-33" stroke="#62E8FF" strokeWidth="1.6" opacity="0.88" />
        {/* Layered armor belt & glowing energy core buckle */}
        <rect x="-20.8" y="-33.5" width="41.6" height="5.4" rx="1" fill={palette.accentDark} />
        <rect x="-5.4" y="-34.6" width="10.8" height="7.6" rx="1.4" fill="#3B2161" stroke="#62E8FF" strokeWidth="1.1" />
        <circle cx="0" cy="-30.8" r="2.2" fill="#8FF4FF" />
        {/* Armored shoulder guards */}
        <path d="M-25,-58 Q-18,-63 -10,-57 L-11,-51 Q-19,-53 -24,-50 Z" fill={palette.accent} />
        <path d="M25,-58 Q18,-63 10,-57 L11,-51 Q19,-53 24,-50 Z" fill={palette.accent} />
        <path d={`M${rimX * 22},-56 L${rimX * 20.5},${hemY - 1}`} stroke={palette.rimLight} strokeWidth="2.1" strokeLinecap="round" opacity="0.75" />
      </g>
    );
  }

  if (torsoStyle === "surfer-chrome") {
    const isPowerCosmic = config.variant.id === "cosmic";
    const isBlack = config.variant.id === "black";
    return (
      <g>
        {/* Sleek athletic liquid-mercury chrome torso tapering cleanly to the hips */}
        <path
          d={`M-21,-58 Q0,-63 21,-58 L17.5,-36 L18,${hemY + 1} Q0,${hemY + 4} -18,${hemY + 1} L-17.5,-36 Z`}
          fill={`url(#${pid}-suit)`}
        />
        <path
          d={`M-21,-58 Q0,-63 21,-58 L17.5,-36 L18,${hemY + 1} Q0,${hemY + 4} -18,${hemY + 1} L-17.5,-36 Z`}
          fill={torsoTex}
        />
        {/* Sculpted comic-book chrome anatomy: pectoral contour, collarbone & abdominal bevels */}
        <path
          d="M-16,-54 Q-8,-50 0,-52 Q8,-50 16,-54"
          fill="none"
          stroke={isBlack ? "#6E7BB0" : "#FFFFFF"}
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity={isBlack ? 0.55 : 0.72}
        />
        <path
          d="M-15,-45 Q-7,-41 0,-44 Q7,-41 15,-45"
          fill="none"
          stroke={palette.suitShadow}
          strokeWidth="1.35"
          strokeLinecap="round"
          opacity="0.58"
        />
        <path
          d="M0,-52 L0,-31 M-8,-38 Q0,-36.5 8,-38 M-7,-32.5 Q0,-31 7,-32.5"
          fill="none"
          stroke={palette.suitShadow}
          strokeWidth="1"
          opacity="0.45"
        />
        {/* Vertical liquid-chrome specular ribbon */}
        <path
          d={`M${rimX * 11},-57 C${rimX * 13},-44 ${rimX * 10},-32 ${rimX * 11},${hemY - 1}`}
          fill="none"
          stroke={isBlack ? palette.auraPrimary : "#FFFFFF"}
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity={isBlack ? 0.45 : 0.65}
        />

        {/* Power Cosmic Variant: Blazing Cosmic Starburst Chest Core */}
        {isPowerCosmic && (
          <g>
            <circle cx="0" cy="-46" r="8.5" fill={palette.auraPrimary} opacity="0.34" />
            <path
              d="M0,-54 L1.8,-48 L8,-46 L1.8,-44 L0,-38 L-1.8,-44 L-8,-46 L-1.8,-48 Z"
              fill="#FFFFFF"
              opacity="0.95"
            />
            <circle cx="0" cy="-46" r="2.8" fill={palette.auraSecondary} />
          </g>
        )}

        {/* Silver Surfer: Black Variant: Glowing Cosmic Void Fractures */}
        {isBlack && (
          <g fill="none" stroke={palette.auraPrimary} strokeWidth="1.15" strokeLinecap="round" opacity="0.82">
            <path d="M-12,-52 L-5,-45 L-9,-38 L-2,-31" />
            <path d="M11,-50 L4,-43 L8,-35" />
          </g>
        )}

        {/* Radiant Cosmic Rim Light along light-facing side */}
        <path
          d={`M${rimX * 19.5},-56 L${rimX * 17.5},${hemY - 1}`}
          stroke={palette.rimLight}
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.85"
        />
      </g>
    );
  }

  // Nightcrawler (Kurt Wagner): Leaner, agile tailored acrobat silhouette!
  const isYoungKurt = torsoStyle === "kurt-young-jacket";
  return (
    <g>
      {/* Narrower, athletic tapered leather jacket */}
      <path
        d={`M-19.5,-58 Q0,-62 19.5,-58 L16.8,-36 L18,${hemY} L-18,${hemY} L-16.8,-36 Z`}
        fill={`url(#${pid}-suit)`}
      />
      <path
        d={`M-19.5,-58 Q0,-62 19.5,-58 L16.8,-36 L18,${hemY} L-18,${hemY} L-16.8,-36 Z`}
        fill={torsoTex}
      />
      {/* Tailored red & obsidian V-chest jacket panels */}
      <path d={`M-19.2,-58 L-4.2,-58 L-7.8,${hemY} L-18,${hemY} Z`} fill={isYoungKurt ? "#C22A36" : "#A32430"} />
      <path d={`M4.2,-58 L19.2,-58 L18,${hemY} L7.8,${hemY} Z`} fill={isYoungKurt ? "#C22A36" : "#A32430"} />
      {/* Raised V-collar trim & stitching */}
      <path
        d="M-12.5,-58.5 L0,-40 L12.5,-58.5"
        fill="none"
        stroke={isYoungKurt ? "#F0BE46" : "#E85656"}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Diagonal leather strap & tiny silver rivets */}
      <path d="M-12,-57 L8,-33" stroke="#18121E" strokeWidth="2.4" opacity="0.75" />
      <circle cx="-13" cy="-54.5" r="0.95" fill="#E6D2B0" />
      <circle cx="13" cy="-54.5" r="0.95" fill="#E6D2B0" />
      <circle cx="-4" cy="-39.5" r="0.85" fill="#E6D2B0" />
      <circle cx="4" cy="-39.5" r="0.85" fill="#E6D2B0" />
      {/* Fitted leather belt with gold buckle */}
      <rect x="-17.5" y="-33.2" width="35" height="4.6" rx="1" fill={palette.belt} />
      <rect x="-17.5" y="-33.2" width="35" height="4.6" rx="1" fill={`url(#${pid}-tex-leather)`} />
      <rect x="-4.4" y="-34.2" width="8.8" height="6.6" rx="1.1" fill={palette.buckle} />
      {/* Subtle campfire rim edge */}
      <path d={`M${rimX * 18.2},-56 L${rimX * 17.2},${hemY - 1}`} stroke="#FFD27A" strokeWidth="1.9" strokeLinecap="round" opacity="0.7" />
      <path d={`M${-rimX * 18},-58 Q${-rimX * 13},-61 ${-rimX * 8},-58.5`} fill="none" stroke="#DDE8FA" strokeWidth="1.7" strokeLinecap="round" opacity="0.6" />
    </g>
  );
};
