import React from "react";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../characters/system";
import { WYATT_CALLOW_RIG_DEF, WOODBINE_CHANCE_RIG_DEF } from "../characters/sotr/sotrShot20Cast";
import { HempRopeBarrierProp } from "../characters/sotr/props/Shot20AlleyProps";

export function renderShot20PreviewArtwork(assetId: string, idPrefix: string): React.ReactNode | null {
  switch (assetId) {
    case "sotr_wyatt_callow":
      return (
        <svg viewBox="0 0 240 180" className="h-full w-full">
          <rect width="240" height="180" fill="#1C1E22" />
          <g transform="translate(120, 166)">
            <CharacterRig
              characterId="peeta"
              definitionOverride={WYATT_CALLOW_RIG_DEF}
              pose="center"
              side="left"
              facingOverride={1}
              x={0}
              y={0}
              scale={1.32}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-prev-wy`}
              frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "neutral", mouthShape: "closed" }}
            />
          </g>
        </svg>
      );
    case "sotr_woodbine_chance":
      return (
        <svg viewBox="0 0 240 180" className="h-full w-full">
          <rect width="240" height="180" fill="#181519" />
          <g transform="translate(120, 166)">
            <CharacterRig
              characterId="beetee"
              definitionOverride={WOODBINE_CHANCE_RIG_DEF}
              pose="center"
              side="right"
              facingOverride={-1}
              x={0}
              y={0}
              scale={1.32}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-prev-wb`}
              frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "wide", mouthShape: "small" }}
            />
          </g>
        </svg>
      );
    case "sotr_hemp_rope_barrier":
      return (
        <svg viewBox="0 0 240 180" className="h-full w-full">
          <rect width="240" height="180" fill="#211B16" />
          <HempRopeBarrierProp x1={26} x2={214} y={62} postCount={3} />
        </svg>
      );
    default:
      return null;
  }
}
