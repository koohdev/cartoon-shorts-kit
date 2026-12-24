import React from "react";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../characters/system";
import { GumdropBagProp } from "../characters/sotr/props/Shot17StreetProps";
import { YOUNG_HAYMITCH_HOME_RIG_DEF } from "../characters/sotr/sotrShot10Cast";
import { LENORE_DOVE_RIG_DEF } from "../characters/sotr/sotrShot16Cast";
import { PatchworkSkirtOverlay } from "../characters/sotr/Shot16BandAndNeighbors";

/**
 * Isolated standalone preview artwork (240x180 viewport) for Shot 17 assets
 * registered in `sotrShot17Library.json`.
 */
export function renderShot17PreviewArtwork(
  itemId: string,
  idPrefix: string
): React.ReactElement | null {
  switch (itemId) {
    case "sotr_gumdrop_paper_bag":
      return (
        <g transform="translate(120, 102)">
          <GumdropBagProp idPrefix={`${idPrefix}-s17-gd`} scale={4.1} tiltDeg={-4} />
        </g>
      );
    case "sotr_haymitch_lenore_handoff":
      return (
        <g transform="translate(120, 148)">
          <g transform="translate(-38, 0)">
            <CharacterRig
              characterId="beetee"
              definitionOverride={YOUNG_HAYMITCH_HOME_RIG_DEF}
              pose="center"
              side="right"
              facingOverride={1}
              x={0}
              y={0}
              scale={0.94}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-s17-hay`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: 4,
                headTiltDeg: 6,
                mouthShape: "small",
                rightArmAngleDelta: -36,
              }}
            />
          </g>
          <g transform="translate(38, 0)">
            <CharacterRig
              characterId="katniss"
              definitionOverride={LENORE_DOVE_RIG_DEF}
              pose="center"
              side="left"
              facingOverride={-1}
              x={0}
              y={0}
              scale={0.92}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-s17-len`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: -4,
                headTiltDeg: -6,
                mouthShape: "small",
                leftArmAngleDelta: 36,
              }}
            />
            <PatchworkSkirtOverlay scale={0.92} />
          </g>
          <g transform="translate(0, -30)">
            <GumdropBagProp idPrefix={`${idPrefix}-s17-hand`} scale={1.5} />
          </g>
        </g>
      );
    case "sotr_seam_street_houses":
      return (
        <g transform="translate(120, 134)">
          <polygon points="-86,28 -86,-38 -36,-72 14,-38 14,28" fill="#524840" stroke="#181312" strokeWidth="1.5" />
          <polygon points="14,-38 64,-18 64,28 14,28" fill="#302A26" stroke="#151211" strokeWidth="1.4" />
          <polygon points="-92,-36 -36,-76 18,-36 68,-16 14,-56" fill="#4A3028" stroke="#15100E" strokeWidth="1.3" />
          <rect x="-56" y="-22" width="34" height="30" fill="#C9964D" stroke="#211812" strokeWidth="1.3" />
          <circle cx="-39" cy="-10" r="6" fill="#291E16" />
          <path d="M-50,8 Q-39,-4 -28,8 Z" fill="#291E16" />
        </g>
      );
    case "sotr_reaping_dust_fx":
      return (
        <g transform="translate(120, 96)">
          <rect x="-92" y="-62" width="184" height="124" rx="8" fill="#242933" />
          <ellipse cx="-24" cy="24" rx="68" ry="18" fill="#8C8782" opacity="0.42" />
          <ellipse cx="32" cy="12" rx="62" ry="15" fill="#9E9992" opacity="0.34" />
          <circle cx="-40" cy="-12" r="2.2" fill="#D4CFC8" opacity="0.7" />
          <circle cx="18" cy="-24" r="1.8" fill="#E0DBD4" opacity="0.65" />
          <circle cx="52" cy="0" r="2.4" fill="#CCC7C0" opacity="0.6" />
        </g>
      );
    default:
      return null;
  }
}
