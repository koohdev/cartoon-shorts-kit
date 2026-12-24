import React from "react";
import { AntiqueTimberCartProp, BlackParadeHorseProp } from "../characters/sotr/props/Shot30To32TrainParadeProps";

export function renderShot32PreviewArtwork(itemId: string, _idPrefix: string): React.ReactNode | null {
  if (itemId === "sotr_antique_timber_cart") {
    return (
      <g transform="translate(96, 98) scale(0.72)">
        <AntiqueTimberCartProp x={0} y={0} wheelRotDeg={18} />
      </g>
    );
  }
  if (itemId === "sotr_black_parade_horse") {
    return (
      <g transform="translate(114, 98) scale(1.18)">
        <BlackParadeHorseProp x={0} y={0} stompPhase={0.9} headTossDeg={-4} snortOpacity={0.75} />
      </g>
    );
  }
  return null;
}
