import React from "react";
import { MudSplashBurstProp, SnappedHempRopeProp } from "../characters/sotr/props/Shot21To26Props";

export function renderShot21PreviewArtwork(itemId: string, _idPrefix: string): React.ReactNode | null {
  switch (itemId) {
    case "sotr_snapped_hemp_rope":
      return (
        <g transform="translate(120, 74) scale(0.55) translate(-340, 0)">
          <SnappedHempRopeProp leftX={120} rightX={560} y={0} swingDeg={18} gapWidth={110} />
        </g>
      );
    case "sotr_mud_splash_burst":
      return (
        <g transform="translate(120, 118) scale(2.1)">
          <MudSplashBurstProp x={0} y={0} intensity={1} />
        </g>
      );
    default:
      return null;
  }
}
