import React from "react";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../characters/system";
import { DRUSILLA_SICKLE_RIG_DEF } from "../characters/sotr/sotrShot18Cast";
import {
  DrusillaFascinatorHat,
  ReapingLecternProp,
  VintageBroadcastCamera,
  VintageChromeMicProp,
} from "../characters/sotr/props/Shot18StageProps";

export function renderShot18PreviewArtwork(assetId: string, idPrefix: string): React.ReactNode | null {
  switch (assetId) {
    case "sotr_drusilla_sickle":
      return (
        <svg viewBox="0 0 240 180" className="h-full w-full">
          <rect width="240" height="180" fill="#221820" />
          <g transform="translate(120, 166)">
            <CharacterRig
              characterId="magneto"
              definitionOverride={DRUSILLA_SICKLE_RIG_DEF}
              pose="center"
              side="left"
              facingOverride={-1}
              x={0}
              y={0}
              scale={1.32}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-prev-dr`}
              frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "angry", mouthShape: "small" }}
            />
            <DrusillaFascinatorHat />
          </g>
        </svg>
      );
    case "sotr_vintage_broadcast_cam":
      return (
        <svg viewBox="0 0 240 180" className="h-full w-full">
          <rect width="240" height="180" fill="#181B24" />
          <VintageBroadcastCamera x={120} y={100} reelPhase={0.6} />
        </svg>
      );
    case "sotr_vintage_chrome_mic":
      return (
        <svg viewBox="0 0 240 180" className="h-full w-full">
          <rect width="240" height="180" fill="#181B24" />
          <VintageChromeMicProp x={120} y={64} scale={1.15} />
        </svg>
      );
    case "sotr_reaping_lectern":
      return (
        <svg viewBox="0 0 240 180" className="h-full w-full">
          <rect width="240" height="180" fill="#1F1916" />
          <ReapingLecternProp x={120} y={96} />
        </svg>
      );
    default:
      return null;
  }
}
