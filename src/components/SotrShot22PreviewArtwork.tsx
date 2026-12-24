import React from "react";
import { SniperRifleSmokeProp } from "../characters/sotr/props/Shot21To26Props";

export function renderShot22PreviewArtwork(itemId: string, _idPrefix: string): React.ReactNode | null {
  switch (itemId) {
    case "sotr_sniper_rifle_smoke":
      return (
        <g transform="translate(86, 86) scale(1.0)">
          <SniperRifleSmokeProp x={0} y={0} rotDeg={6} recoilPx={0} muzzleFlash={0.9} shellProgress={0.45} />
        </g>
      );
    default:
      return null;
  }
}
