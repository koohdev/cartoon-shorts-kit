import React from "react";
import {
  type CharacterPalette,
  type FacialMarksId,
  type HairStyleId,
  type HeadgearId,
  type ResolvedCharacterConfig,
} from "./types";

interface CapitolOutfitProps {
  config: ResolvedCharacterConfig;
  pid: string;
  hemY: number;
  fireOnRight: boolean;
}

/**
 * Bespoke Capitol supporting NPC outfits for the CharacterRig system:
 * - Capitol Peacekeeper: glossy white tactical armor plating over dark undersuit, chest chevron,
 *   heavy utility belt with glowing holster latch & red district badge
 * - Cinna (District 12 Stylist): tailored obsidian high-collar stylist coat, embossed satin lapels,
 *   gold Mockingjay emblem pin & warm gold cuff piping
 * - Capitol Launch Technician: slate-blue engineering jumpsuit, amber safety harness & telemetry badge
 */
export const RigCapitolOutfit: React.FC<CapitolOutfitProps> = ({
  config,
  pid,
  hemY,
  fireOnRight,
}) => {
  const { definition, palette, torsoStyle } = config;
  const torsoTex = `url(#${pid}-tex-${definition.textures.torso})`;
  const rimX = fireOnRight ? 1 : -1;
  const isBroad = (definition.proportions?.armOffsetX ?? 18) >= 19.5;
  const halfW = isBroad ? 22.8 : 19.6;
  const waistW = isBroad ? 19.8 : 17.6;

  if (torsoStyle === "npc-peacekeeper") {
    return (
      <g>
        {/* Dark ribbed ballistic undersuit core */}
        <path
          d={`M${-halfW},-58 L${halfW},-58 L${waistW},-34 L${waistW + 0.6},${hemY} L${-waistW - 0.6},${hemY} L${-waistW},-34 Z`}
          fill="#1D2430"
        />
        {/* Molded matte-white Capitol breastplate armor shells */}
        <path
          d={`M${-halfW + 0.8},-58 Q0,-61 ${halfW - 0.8},-58 L${waistW - 0.6},-38 L0,-34 L${-waistW + 0.6},-38 Z`}
          fill={`url(#${pid}-suit)`}
        />
        <path
          d={`M${-halfW + 0.8},-58 Q0,-61 ${halfW - 0.8},-58 L${waistW - 0.6},-38 L0,-34 L${-waistW + 0.6},-38 Z`}
          fill={torsoTex}
          opacity="0.65"
        />
        {/* Sculpted armored pectorals, center sternum groove & collar bevel */}
        <path
          d="M-16,-55 L-3,-44 L3,-44 L16,-55"
          fill="none"
          stroke={palette.suitShadow}
          strokeWidth="1.4"
          opacity="0.7"
        />
        <line x1="0" y1="-58" x2="0" y2="-35" stroke={palette.suitShadow} strokeWidth="1.15" opacity="0.6" />
        <path d="M-10,-58 Q0,-53 10,-58" fill="#171E29" stroke={palette.accent} strokeWidth="1.2" />
        {/* Layered shoulder pauldrons with white highlight crest */}
        <path
          d={`M${-halfW - 2.4},-58 Q${-halfW + 5},-63 -8,-57.5 L-9,-51 Q${-halfW + 5},-53.5 ${-halfW - 1.5},-49.5 Z`}
          fill={palette.suitLit}
          stroke={palette.suitShadow}
          strokeWidth="0.9"
        />
        <path
          d={`M${halfW + 2.4},-58 Q${halfW - 5},-63 8,-57.5 L9,-51 Q${halfW - 5},-53.5 ${halfW + 1.5},-49.5 Z`}
          fill={palette.suitLit}
          stroke={palette.suitShadow}
          strokeWidth="0.9"
        />
        {/* Red Capitol Security chest insignia bar */}
        <rect x="6" y="-51" width="7.2" height="2.4" rx="0.8" fill="#D9453B" />
        {/* Armored abdominal rib segments */}
        <rect x="-13" y="-42" width="26" height="4.2" rx="1.2" fill={palette.suitMid} opacity="0.88" />
        {/* Heavy charcoal tactical utility belt + dual ammo pouches + metallic buckle */}
        <rect x={-waistW - 0.8} y="-34.2" width={(waistW + 0.8) * 2} height="6" rx="1.2" fill={palette.belt} />
        <rect x={-waistW + 1.8} y="-33" width="6.8" height="7" rx="1.1" fill="#141A24" stroke="#4D5B70" strokeWidth="0.7" />
        <rect x={waistW - 8.6} y="-33" width="6.8" height="7" rx="1.1" fill="#141A24" stroke="#4D5B70" strokeWidth="0.7" />
        <rect x="-5.2" y="-35.2" width="10.4" height="7.6" rx="1.2" fill={palette.buckle} />
        <rect x="-2.2" y="-33" width="4.4" height="3.2" rx="0.5" fill="#1B222E" />
        {/* Thigh armor tasset panels */}
        <path d={`M${-waistW + 1},-28 L-6,-28 L-7,${hemY + 1} L${-waistW},${hemY} Z`} fill={palette.suitMid} opacity="0.86" />
        <path d={`M6,-28 L${waistW - 1},-28 L${waistW},${hemY} L7,${hemY + 1} Z`} fill={palette.suitMid} opacity="0.86" />
        {/* Alarm/hatch rim bounce along light-facing shoulder */}
        <path
          d={`M${rimX * (halfW - 0.8)},-56 L${rimX * waistW},${hemY - 1}`}
          stroke={palette.rimLight}
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.76"
        />
      </g>
    );
  }

  if (torsoStyle === "npc-cinna") {
    return (
      <g>
        {/* Tailored dark obsidian Capitol stylist coat with subtle flared hem */}
        <path
          d={`M${-halfW},-58 Q0,-62 ${halfW},-58 L${waistW},-35 L${waistW + 2.6},${hemY + 3} L${-waistW - 2.6},${hemY + 3} L${-waistW},-35 Z`}
          fill={`url(#${pid}-suit)`}
        />
        <path
          d={`M${-halfW},-58 Q0,-62 ${halfW},-58 L${waistW},-35 L${waistW + 2.6},${hemY + 3} L${-waistW - 2.6},${hemY + 3} L${-waistW},-35 Z`}
          fill={torsoTex}
        />
        {/* Inner slate-silk mock turtleneck shirt */}
        <path d="M-8.5,-59 L8.5,-59 L0,-36 Z" fill="#272D38" />
        {/* Sculpted asymmetric satin coat lapels & stitched center placket */}
        <path d="M-16,-58.5 L-7.5,-59 L0,-35 L-11,-43 L-8.5,-47.5 Z" fill="#141821" />
        <path d="M16,-58.5 L7.5,-59 L0,-35 L11,-43 L8.5,-47.5 Z" fill="#141821" />
        <path d="M-14.5,-58 L-5.5,-39 M14.5,-58 L5.5,-39" stroke={palette.accent} strokeWidth="1.2" opacity="0.72" />
        <line x1="0" y1="-36" x2="0" y2={hemY + 2} stroke="#0F131B" strokeWidth="1.4" />
        {/* Iconic subtle golden Mockingjay lapel pin */}
        <circle cx="-9.5" cy="-47" r="3.4" fill="#E8BC4A" stroke="#7A5614" strokeWidth="0.6" />
        <path d="M-11.5,-47 Q-9.5,-49.4 -7.5,-46.4 L-9.5,-44.8 Z" fill="#FFF2B8" />
        {/* Subtle Capitol gold pocket square glint & fitted belt */}
        <polygon points="8.5,-45.5 10.6,-48.6 12.2,-46 13.8,-47.8 14.4,-45.5" fill="#E8BC4A" opacity="0.88" />
        <rect x={-waistW} y="-34" width={waistW * 2} height="4.2" rx="1" fill="#171B24" />
        <rect x="-4.4" y="-34.8" width="8.8" height="5.8" rx="1" fill={palette.buckle} />
        <path
          d={`M${rimX * (halfW - 0.8)},-56 L${rimX * (waistW + 1.8)},${hemY + 1}`}
          stroke={palette.rimLight}
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.74"
        />
      </g>
    );
  }

  // Capitol Launch Bay Technician jumpsuit
  return (
    <g>
      <path
        d={`M${-halfW},-58 Q0,-61 ${halfW},-58 L${waistW},-35 L${waistW + 0.5},${hemY} L${-waistW - 0.5},${hemY} L${-waistW},-35 Z`}
        fill={`url(#${pid}-suit)`}
      />
      <path
        d={`M${-halfW},-58 Q0,-61 ${halfW},-58 L${waistW},-35 L${waistW + 0.5},${hemY} L${-waistW - 0.5},${hemY} L${-waistW},-35 Z`}
        fill={torsoTex}
      />
      {/* High-visibility amber Capitol safety harness straps */}
      <path d="M-11,-58 L-8,-34 M11,-58 L8,-34" stroke={palette.accent} strokeWidth="2.4" opacity="0.86" />
      <rect x="-10" y="-48" width="20" height="2.4" rx="1" fill={palette.accent} opacity="0.82" />
      {/* Glowing cyan launch ID badge clipped to chest */}
      <rect x="4" y="-53" width="8" height="6" rx="1" fill="#121A26" stroke="#62E0FF" strokeWidth="0.8" />
      <rect x="5.4" y="-51.4" width="5.2" height="2" rx="0.4" fill="#62E0FF" opacity="0.85" />
      {/* Utility belt & radio pouch */}
      <rect x={-waistW} y="-34" width={waistW * 2} height="5" rx="1" fill={palette.belt} />
      <rect x="-15" y="-33" width="6" height="6.2" rx="1" fill="#18202B" />
      <rect x="-4.5" y="-34.8" width="9" height="6.6" rx="1" fill={palette.buckle} />
      <path
        d={`M${rimX * (halfW - 0.8)},-56 L${rimX * waistW},${hemY - 1}`}
        stroke={palette.rimLight}
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.68"
      />
    </g>
  );
};

/**
 * Capitol NPC facial marks (Cinna's iconic gold eyeliner, Tech's comms headset mic).
 */
export const RigCapitolFacialMarks: React.FC<{
  facialMarks: FacialMarksId;
  palette: CharacterPalette;
}> = ({ facialMarks, palette }) => {
  if (facialMarks === "cinna-eyeliner") {
    return (
      <g fill="none" strokeLinecap="round">
        {/* Cinna's signature metallic gold eyeliner wings */}
        <path d="M-15.5,-22 Q-9,-25.2 -2.6,-21.8" stroke="#F5C84C" strokeWidth="1.8" opacity="0.95" />
        <path d="M2.6,-21.8 Q9,-25.2 15.5,-22" stroke="#F5C84C" strokeWidth="1.8" opacity="0.95" />
        <path d="M-15,-22 L-17.8,-23.6 M15,-22 L17.8,-23.6" stroke="#FFE484" strokeWidth="1.4" />
        {/* Subtle trimmed stubble / jaw warmth */}
        <path
          d="M-16,-11 C-12,-2 -5,2 0,2 C5,2 12,-2 16,-11 C12,-4 6,-2 0,-2 C-6,-2 -12,-4 -16,-11 Z"
          fill={palette.hair}
          opacity="0.28"
        />
      </g>
    );
  }

  if (facialMarks === "tech-headset") {
    return (
      <g>
        <path d="M-21,-17 L-10,-10 L-5,-10" fill="none" stroke="#1E2736" strokeWidth="2.1" strokeLinecap="round" />
        <circle cx="-4.5" cy="-10" r="2.2" fill="#3B4961" />
        <circle cx="-4.5" cy="-10" r="0.9" fill="#5CE1E6" />
      </g>
    );
  }

  return null;
};

/**
 * Capitol NPC crown hairstyles (Cinna's sculpted short crop, Tech's neat side-swept cut).
 */
export const RigCapitolCrownHair: React.FC<{
  hairStyle: HairStyleId;
  palette: CharacterPalette;
}> = ({ hairStyle, palette }) => {
  if (hairStyle === "cinna-crop") {
    return (
      <g>
        <path
          d="M-20.8,-26 C-21.5,-38 -12.5,-44 0,-44 C12.5,-44 21.5,-38 20.8,-26 C16,-33 9,-36 0,-36 C-9,-36 -16,-33 -20.8,-26 Z"
          fill={palette.hair}
        />
        <path d="M-11,-39 Q0,-43 11,-39" fill="none" stroke={palette.hairHighlight} strokeWidth="1.4" opacity="0.6" />
      </g>
    );
  }

  if (hairStyle === "tech-crop") {
    return (
      <g>
        <path
          d="M-21.5,-24 C-22,-38 -12,-44 1,-44 C13,-44 22,-37 21.5,-24 C17,-31 10,-35 2,-33 L-8,-35 C-15,-34 -19,-29 -21.5,-24 Z"
          fill={palette.hair}
        />
        <path d="M-10,-39 Q2,-43 12,-38" fill="none" stroke={palette.hairHighlight} strokeWidth="1.5" opacity="0.62" />
        {/* Comms headband arch over crown */}
        <path d="M-22,-22 Q0,-49 22,-22" fill="none" stroke="#222C3D" strokeWidth="2.8" />
        <rect x="-24" y="-24" width="5.2" height="10" rx="2" fill="#2A364A" stroke="#5CE1E6" strokeWidth="0.7" />
      </g>
    );
  }

  return null;
};

/**
 * Iconic white sculpted Capitol Peacekeeper tactical helmet with dark panoramic visor,
 * chin respirator vents, forehead bevel, and subtle red tactical sensor light.
 */
export const RigCapitolHeadgear: React.FC<{
  headgear: HeadgearId;
  pid: string;
  palette: CharacterPalette;
  fireOnRight: boolean;
}> = ({ headgear, pid, palette, fireOnRight }) => {
  if (headgear !== "peacekeeper-helmet") return null;

  return (
    <g>
      {/* Full sculpted glossy white ballistic helmet dome */}
      <path
        d="M-23.8,-16 C-25.5,-33 -17,-47 0,-47 C17,-47 25.5,-33 23.8,-16 L22.5,0 C17,5 9,7 0,7 C-9,7 -17,5 -22.5,0 Z"
        fill={`url(#${pid}-suit)`}
        stroke={palette.suitShadow}
        strokeWidth="1.2"
      />
      {/* Sculpted crown ridge & subtle temple plates */}
      <path d="M0,-46 L0,-27" stroke={palette.suitShadow} strokeWidth="1.5" opacity="0.45" />
      <path d="M-18,-36 Q0,-43 18,-36" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.82" />
      <path d="M-23,-14 L-19,-32 L-14,-29 L-16,-12 Z" fill={palette.suitMid} opacity="0.65" />
      <path d="M23,-14 L19,-32 L14,-29 L16,-12 Z" fill={palette.suitMid} opacity="0.65" />

      {/* Panoramic dark reflective Peacekeeper T-visor */}
      <path
        d="M-18.5,-26.5 Q0,-29.5 18.5,-26.5 L16.2,-14.5 Q0,-17 -16.2,-14.5 Z"
        fill="#10151F"
        stroke="#46546B"
        strokeWidth="1"
      />
      {/* Glossy diagonal visor reflection */}
      <path d="M-14,-24.8 L-5,-16.8 M-9,-25.6 L2,-16.5" stroke="#8FB8E6" strokeWidth="2.1" strokeLinecap="round" opacity="0.32" />
      <path d={fireOnRight ? "M6,-24 L15,-19" : "M-15,-19 L-6,-24"} stroke="#FF7568" strokeWidth="1.8" strokeLinecap="round" opacity="0.45" />

      {/* Lower chin armor faceplate + respirator grille slats */}
      <path
        d="M-12.5,-9.5 Q0,-12 12.5,-9.5 L10,3.2 Q0,6.2 -10,3.2 Z"
        fill="#DCE4EE"
        stroke="#738096"
        strokeWidth="0.9"
      />
      <line x1="-6.5" y1="-5.2" x2="6.5" y2="-5.2" stroke="#1C2433" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="-5.5" y1="-1.4" x2="5.5" y2="-1.4" stroke="#1C2433" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="-4" y1="2.2" x2="4" y2="2.2" stroke="#1C2433" strokeWidth="1.4" strokeLinecap="round" />

      {/* Tiny red tactical comms sensor lamp on temple */}
      <circle cx={fireOnRight ? 18.8 : -18.8} cy="-27" r="2.2" fill="#FF4B3E" />
      <circle cx={fireOnRight ? 18.8 : -18.8} cy="-27" r="1" fill="#FFE0DC" />
    </g>
  );
};
