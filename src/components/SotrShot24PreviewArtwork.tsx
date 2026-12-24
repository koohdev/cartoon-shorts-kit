import React from "react";
import { WoodenBarricadeProp } from "../characters/sotr/props/Shot21To26Props";

export function renderShot24PreviewArtwork(itemId: string, _idPrefix: string): React.ReactNode | null {
  switch (itemId) {
    case "sotr_wooden_barricade":
      return (
        <g transform="translate(120, 82) scale(1.18)">
          <WoodenBarricadeProp x={0} y={0} width={144} tiltDeg={0} />
        </g>
      );
    default:
      return null;
  }
}
