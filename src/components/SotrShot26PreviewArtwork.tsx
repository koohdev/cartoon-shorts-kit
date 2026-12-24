import React from "react";
import { PeacekeeperRiotShieldProp, SteelBatonProp } from "../characters/sotr/props/Shot21To26Props";

export function renderShot26PreviewArtwork(itemId: string, _idPrefix: string): React.ReactNode | null {
  switch (itemId) {
    case "sotr_steel_baton":
      return (
        <g transform="translate(120, 96) scale(2.1)">
          <SteelBatonProp x={0} y={0} rotDeg={-32} />
        </g>
      );
    case "sotr_riot_shield":
      return (
        <g transform="translate(120, 90) scale(1.65)">
          <PeacekeeperRiotShieldProp x={0} y={0} />
        </g>
      );
    default:
      return null;
  }
}
