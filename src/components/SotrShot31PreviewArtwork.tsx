import React from "react";
import { SilverCapitolTrainProp } from "../characters/sotr/props/Shot30To32TrainParadeProps";

export function renderShot31PreviewArtwork(itemId: string, idPrefix: string): React.ReactNode | null {
  if (itemId === "sotr_silver_capitol_train") {
    return (
      <g transform="translate(86, 84) scale(0.32)">
        <SilverCapitolTrainProp x={0} y={0} doorOpenT={0.7} idPrefix={idPrefix} />
      </g>
    );
  }
  return null;
}
