import React from "react";
import { PeacekeeperRifleProp } from "../characters/sotr/Shot8PeacekeepersStage";

export function renderShot25PreviewArtwork(itemId: string, _idPrefix: string): React.ReactNode | null {
  switch (itemId) {
    case "sotr_deflected_rifle":
      return (
        <g transform="translate(120, 102) scale(1.65)">
          <PeacekeeperRifleProp shiftDeg={-38} />
        </g>
      );
    default:
      return null;
  }
}
