import React from "react";
import { type ResolvedCharacterConfig } from "./types";

interface TributeOutfitProps {
  config: ResolvedCharacterConfig;
  pid: string;
  hemY: number;
  fireOnRight: boolean;
}

/**
 * Modular 75th Hunger Games (Catching Fire / 3rd Quarter Quell) torso outfits:
 * - Sleek standardized neoprene Arena Wetsuits with district seam accents, flotation belts,
 *   and character-specific survival straps (Katniss Mockingjay pin + quiver, Finnick net sash,
 *   Beetee conductive wire bandolier, Career shoulder ribs)
 * - Capitol Chariot & Interview alternate outfits (Mockingjay Feathers, Gold Net, Career Armor, Formal)
 */
export const RigTributeOutfit: React.FC<TributeOutfitProps> = ({
  config,
  pid,
  hemY,
  fireOnRight,
}) => {
  const { definition, palette, torsoStyle } = config;
  const torsoTex = `url(#${pid}-tex-${definition.textures.torso})`;
  const rimX = fireOnRight ? 1 : -1;
  const isBroad = (definition.proportions?.armOffsetX ?? 18) >= 20;
  const halfW = isBroad ? 23 : 19.8;
  const waistW = isBroad ? 20.5 : 17.4;

  // ==================== CAPITOL CHARIOT / INTERVIEW VARIANTS ====================
  if (torsoStyle === "tribute-mockingjay") {
    return (
      <g>
        {/* Cinna's iconic charcoal feathered Mockingjay shoulder wings */}
        <path
          d={`M-25,-56 C-34,-48 -36,-32 -29,-16 L-18,-26 Z M25,-56 C34,-48 36,-32 29,-16 L18,-26 Z`}
          fill="#1B1E26"
        />
        <path
          d="M-26,-53 L-32,-44 M-28,-44 L-33,-34 M26,-53 L32,-44 M28,-44 L33,-34"
          stroke="#6A7385"
          strokeWidth="1.2"
          opacity="0.72"
        />
        {/* Sculpted feathered corset & flared obsidian skirt */}
        <path
          d={`M-19.5,-58 L19.5,-58 L16.5,-36 L22,${hemY + 2} L-22,${hemY + 2} L-16.5,-36 Z`}
          fill={`url(#${pid}-suit)`}
        />
        <path
          d={`M-19.5,-58 L19.5,-58 L16.5,-36 L22,${hemY + 2} L-22,${hemY + 2} L-16.5,-36 Z`}
          fill={torsoTex}
        />
        {/* Overlapping feather V-chevron layers */}
        <path d="M-16,-54 L0,-43 L16,-54 M-14,-46 L0,-36 L14,-46" fill="none" stroke="#6E788C" strokeWidth="1.4" opacity="0.7" />
        {/* Golden Mockingjay crest at center chest */}
        <circle cx="0" cy="-46" r="4.2" fill="#E8BC4A" />
        <path d="M-3,-46 Q0,-49 3,-45 L0,-43 Z" fill="#FFF3B8" />
        <rect x="-17" y="-34.5" width="34" height="4.2" rx="1" fill="#181B22" />
        <circle cx="0" cy="-32.4" r="3" fill="#F5CF64" />
        <path d={`M${rimX * 19},-56 L${rimX * 20.5},${hemY}`} stroke={palette.rimLight} strokeWidth="1.8" opacity="0.7" />
      </g>
    );
  }

  if (torsoStyle === "tribute-chariot-gold") {
    return (
      <g>
        <path
          d={`M${-halfW},-58 L${halfW},-58 L${waistW},-35 L${waistW + 1.5},${hemY + 1} L${-waistW - 1.5},${hemY + 1} L${-waistW},-35 Z`}
          fill={`url(#${pid}-suit)`}
        />
        <path
          d={`M${-halfW},-58 L${halfW},-58 L${waistW},-35 L${waistW + 1.5},${hemY + 1} L${-waistW - 1.5},${hemY + 1} L${-waistW},-35 Z`}
          fill={torsoTex}
        />
        {/* Gilded diamond net / silk lattice */}
        <path
          d="M-15,-56 L12,-34 M-4,-56 L16,-40 M15,-56 L-12,-34 M4,-56 L-16,-40"
          stroke={palette.accent}
          strokeWidth="1.15"
          opacity="0.76"
        />
        {/* Pearl collar & gilded Capitol belt */}
        <circle cx="-9" cy="-55" r="1.5" fill="#FFFDF5" />
        <circle cx="-3" cy="-53.5" r="1.5" fill="#FFFDF5" />
        <circle cx="3" cy="-53.5" r="1.5" fill="#FFFDF5" />
        <circle cx="9" cy="-55" r="1.5" fill="#FFFDF5" />
        <rect x={-waistW} y="-34" width={waistW * 2} height="4.8" rx="1" fill={palette.belt} />
        <rect x="-5" y="-35" width="10" height="6.8" rx="1.2" fill={palette.buckle} />
        <path d={`M${rimX * (halfW - 1)},-56 L${rimX * waistW},${hemY}`} stroke="#FFF2B8" strokeWidth="1.9" opacity="0.78" />
      </g>
    );
  }

  if (torsoStyle === "tribute-chariot-armor") {
    return (
      <g>
        <path
          d={`M${-halfW},-58 L${halfW},-58 L${waistW},-35 L${waistW + 0.8},${hemY} L${-waistW - 0.8},${hemY} L${-waistW},-35 Z`}
          fill={`url(#${pid}-suit)`}
        />
        <path
          d={`M${-halfW},-58 L${halfW},-58 L${waistW},-35 L${waistW + 0.8},${hemY} L${-waistW - 0.8},${hemY} L${-waistW},-35 Z`}
          fill={`url(#${pid}-tex-metal)`}
        />
        {/* District 2 structured Roman Career pauldrons & chest plates */}
        <path d={`M${-halfW - 2},-58 Q${-halfW + 6},-63 -8,-57 L-9,-51 Q${-halfW + 5},-53 ${-halfW - 1},-50 Z`} fill={palette.accent} />
        <path d={`M${halfW + 2},-58 Q${halfW - 6},-63 8,-57 L9,-51 Q${halfW - 5},-53 ${halfW + 1},-50 Z`} fill={palette.accent} />
        <path d="M-14,-52 L0,-43 L14,-52 M-13,-44 L0,-37 L13,-44" fill="none" stroke={palette.accent} strokeWidth="1.8" opacity="0.88" />
        <rect x={-waistW} y="-34" width={waistW * 2} height="5.2" rx="1" fill="#1C1821" />
        <rect x="-5.4" y="-35.2" width="10.8" height="7.4" rx="1.2" fill={palette.buckle} />
        <path d={`M${rimX * (halfW - 1)},-56 L${rimX * waistW},${hemY}`} stroke={palette.rimLight} strokeWidth="2" opacity="0.72" />
      </g>
    );
  }

  if (torsoStyle === "tribute-chariot-formal") {
    return (
      <g>
        <path
          d={`M${-halfW},-58 L${halfW},-58 L${waistW},-35 L${waistW + 1},${hemY + 1} L${-waistW - 1},${hemY + 1} L${-waistW},-35 Z`}
          fill={`url(#${pid}-suit)`}
        />
        <path
          d={`M${-halfW},-58 L${halfW},-58 L${waistW},-35 L${waistW + 1},${hemY + 1} L${-waistW - 1},${hemY + 1} L${-waistW},-35 Z`}
          fill={torsoTex}
        />
        {/* High-collar Capitol lapels & glowing district accent seam */}
        <path d="M-12,-58 L0,-40 L12,-58" fill="none" stroke={palette.accent} strokeWidth="2.1" strokeLinecap="round" />
        <line x1="0" y1="-40" x2="0" y2={hemY - 1} stroke={palette.accent} strokeWidth="1.2" opacity="0.76" />
        <rect x={-waistW} y="-34" width={waistW * 2} height="4.6" rx="1" fill={palette.belt} />
        <rect x="-4.4" y="-34.8" width="8.8" height="6.2" rx="1" fill={palette.buckle} />
        <path d={`M${rimX * (halfW - 1)},-56 L${rimX * waistW},${hemY}`} stroke={palette.rimLight} strokeWidth="1.8" opacity="0.7" />
      </g>
    );
  }

  // ==================== 75TH QUARTER QUELL TECHNICAL ARENA WETSUITS ====================
  return (
    <g>
      {/* Katniss arrow fletchings peeking behind shoulder when wearing quiver wetsuit */}
      {torsoStyle === "tribute-wetsuit-quiver" && (
        <g transform="translate(13, -62) rotate(14)">
          <rect x="-3" y="-6" width="6.5" height="12" rx="1.4" fill="#3B2B22" />
          <line x1="-1.5" y1="-13" x2="-1.5" y2="-5" stroke="#D9CAA8" strokeWidth="1.2" />
          <line x1="1.8" y1="-14" x2="1.8" y2="-5" stroke="#D9CAA8" strokeWidth="1.2" />
          <polygon points="-1.5,-15 -3.4,-11 -1.5,-10 0.4,-11" fill="#D43D48" />
          <polygon points="1.8,-16 -0.2,-12 1.8,-11 3.8,-12" fill="#E8E4D8" />
        </g>
      )}

      {/* Sleek high-mobility charcoal-navy Quarter Quell neoprene dive suit */}
      <path
        d={`M${-halfW},-58 Q0,-62 ${halfW},-58 L${waistW},-35 L${waistW + 0.6},${hemY} L${-waistW - 0.6},${hemY} L${-waistW},-35 Z`}
        fill={`url(#${pid}-suit)`}
      />
      <path
        d={`M${-halfW},-58 Q0,-62 ${halfW},-58 L${waistW},-35 L${waistW + 0.6},${hemY} L${-waistW - 0.6},${hemY} L${-waistW},-35 Z`}
        fill={torsoTex}
      />

      {/* Ergonomic molded neoprene chest yoke & vertical waterproof center zipper */}
      <path
        d={`M${-halfW + 1.5},-57 L${-halfW + 7.5},-43 L0,-40 L${halfW - 7.5},-43 L${halfW - 1.5},-57 Z`}
        fill={palette.suitShadow}
        opacity="0.56"
      />
      <line x1="0" y1="-59" x2="0" y2="-33" stroke={palette.accent} strokeWidth="1.35" opacity="0.82" />
      {/* Sculpted diagonal athletic wetsuit seam piping */}
      <path
        d={`M${-halfW + 2},-52 L${-waistW + 4},-35 M${halfW - 2},-52 L${waistW - 4},-35`}
        stroke={palette.accent}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.78"
      />
      {/* High zip mock-neck collar ring */}
      <path d="M-9.5,-59 Q0,-55 9.5,-59" fill="none" stroke={palette.accent} strokeWidth="1.7" opacity="0.86" />

      {/* Tribute-specific arena gear details */}
      {torsoStyle === "tribute-wetsuit-quiver" && (
        <g>
          {/* Diagonal quiver harness strap + golden Mockingjay pin */}
          <path d="M14,-58 L-14,-34" stroke="#2B211C" strokeWidth="3.2" strokeLinecap="round" opacity="0.88" />
          <path d="M14,-58 L-14,-34" stroke="#9E7644" strokeWidth="0.9" strokeDasharray="3 3" opacity="0.72" />
          <circle cx="-8.5" cy="-47.5" r="3.4" fill="#E8BC4A" stroke="#7A5614" strokeWidth="0.6" />
          <path d="M-10.6,-47.5 Q-8.5,-49.6 -6.4,-47 L-8.5,-45.4 Z" fill="#FFF2B8" />
        </g>
      )}

      {torsoStyle === "tribute-wetsuit-net" && (
        <g>
          {/* District 4 knotted golden fisherman net sash */}
          <path d="M-15,-57 L14,-34" stroke="#C9A25B" strokeWidth="2.8" opacity="0.85" />
          <path d="M-12,-55 L-14,-50 M-5,-49 L-7,-44 M2,-43 L0,-38 M9,-37 L7,-33" stroke="#6E5224" strokeWidth="1" />
        </g>
      )}

      {torsoStyle === "tribute-wetsuit-wire" && (
        <g>
          {/* District 3 conductive gold wire coil bandolier */}
          <path d="M-14,-57 L13,-34" stroke="#362A22" strokeWidth="3" />
          <circle cx="-4" cy="-48" r="4.6" fill="none" stroke="#F0C85E" strokeWidth="1.8" />
          <circle cx="-4" cy="-48" r="2.2" fill="none" stroke="#FFE99E" strokeWidth="1" />
        </g>
      )}

      {torsoStyle === "tribute-wetsuit-career" && (
        <g>
          {/* Reinforced Career chest plates & angular shoulder pads */}
          <path d={`M${-halfW - 1},-58 Q${-halfW + 5},-61 -9,-57 L-10,-52 Q${-halfW + 5},-54 ${-halfW},-51 Z`} fill={palette.suitShadow} stroke={palette.accent} strokeWidth="0.9" />
          <path d={`M${halfW + 1},-58 Q${halfW - 5},-61 9,-57 L10,-52 Q${halfW - 5},-54 ${halfW},-51 Z`} fill={palette.suitShadow} stroke={palette.accent} strokeWidth="0.9" />
          <path d="M-11,-49 L0,-43 L11,-49" fill="none" stroke={palette.accent} strokeWidth="1.6" opacity="0.88" />
        </g>
      )}

      {/* Standardized 75th Quarter Quell Flotation Belt & metallic quick-release clasp */}
      <rect x={-waistW - 0.5} y="-34.2" width={(waistW + 0.5) * 2} height="5.6" rx="1.4" fill={palette.belt} />
      <rect x={-waistW + 2} y="-33.2" width="6.5" height="3.8" rx="0.9" fill="#465063" />
      <rect x={waistW - 8.5} y="-33.2" width="6.5" height="3.8" rx="0.9" fill="#465063" />
      <rect x="-4.8" y="-35.1" width="9.6" height="7.2" rx="1.2" fill={palette.buckle} />
      <rect x="-2.2" y="-33" width="4.4" height="3" rx="0.6" fill="#232B38" />

      {/* Warm tropical arena sunlight rim along light-facing side */}
      <path
        d={`M${rimX * (halfW - 1)},-56 L${rimX * waistW},${hemY - 1}`}
        stroke={palette.rimLight}
        strokeWidth="1.9"
        strokeLinecap="round"
        opacity="0.68"
      />
    </g>
  );
};
