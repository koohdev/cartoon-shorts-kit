import React from "react";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../characters/system";
import { WOODBINE_MOTHER_RIG_DEF } from "../characters/sotr/sotrShot23Cast";
import { MudPuddleRipplesProp } from "../characters/sotr/props/Shot21To26Props";

export function renderShot23PreviewArtwork(itemId: string, idPrefix: string): React.ReactNode | null {
  switch (itemId) {
    case "sotr_woodbine_mother":
      return (
        <g transform="translate(120, 152)">
          <CharacterRig
            characterId="katniss"
            definitionOverride={WOODBINE_MOTHER_RIG_DEF}
            pose="center"
            side="right"
            x={0}
            y={0}
            scale={1.32}
            animate={false}
            hearthGlow={false}
            idPrefix={idPrefix}
            frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "wide", mouthShape: "open" }}
          />
        </g>
      );
    case "sotr_mud_puddle_ripples":
      return (
        <g transform="translate(120, 100) scale(1.25)">
          <MudPuddleRipplesProp x={0} y={0} rx={72} ry={18} ripplePhase={0.35} />
        </g>
      );
    default:
      return null;
  }
}
