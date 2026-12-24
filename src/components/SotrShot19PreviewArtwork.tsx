import React from "react";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../characters/system";
import {
  LOUELLA_MCCOY_RIG_DEF,
  MAYSILEE_DONNER_RIG_DEF,
  MERRILEE_DONNER_RIG_DEF,
} from "../characters/sotr/sotrShot19Cast";

export function renderShot19PreviewArtwork(assetId: string, idPrefix: string): React.ReactNode | null {
  switch (assetId) {
    case "sotr_louella_mccoy":
      return (
        <svg viewBox="0 0 240 180" className="h-full w-full">
          <rect width="240" height="180" fill="#1D1A18" />
          <g transform="translate(120, 166)">
            <CharacterRig
              characterId="katniss"
              definitionOverride={LOUELLA_MCCOY_RIG_DEF}
              pose="center"
              side="left"
              facingOverride={1}
              x={0}
              y={0}
              scale={1.34}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-prev-lou`}
              frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "wide", mouthShape: "closed" }}
            />
            <path d="M-8 -88 Q-7 -80 -9 -74" stroke="#BFE0FF" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          </g>
        </svg>
      );
    case "sotr_maysilee_donner":
      return (
        <svg viewBox="0 0 240 180" className="h-full w-full">
          <rect width="240" height="180" fill="#19212C" />
          <g transform="translate(120, 166)">
            <CharacterRig
              characterId="katniss"
              definitionOverride={MAYSILEE_DONNER_RIG_DEF}
              pose="center"
              side="left"
              facingOverride={1}
              x={0}
              y={0}
              scale={1.34}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-prev-may`}
              frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "neutral", mouthShape: "closed" }}
            />
            <circle cx="-6" cy="-54" r="3.4" fill="#F2D479" stroke="#4A3A12" strokeWidth="1" />
          </g>
        </svg>
      );
    case "sotr_merrilee_donner":
      return (
        <svg viewBox="0 0 240 180" className="h-full w-full">
          <rect width="240" height="180" fill="#231B26" />
          <g transform="translate(120, 166)">
            <CharacterRig
              characterId="katniss"
              definitionOverride={MERRILEE_DONNER_RIG_DEF}
              pose="center"
              side="left"
              facingOverride={1}
              x={0}
              y={0}
              scale={1.34}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-prev-mer`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                eyeState: "wide",
                mouthShape: "small",
                leftArmAngleDelta: 28,
                rightArmAngleDelta: 32,
              }}
            />
          </g>
        </svg>
      );
    default:
      return null;
  }
}
