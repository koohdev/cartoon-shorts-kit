import React from "react";
import { GiantBanner50Prop } from "../characters/sotr/props/Shot27To29StageProps";

export function renderShot29PreviewArtwork(itemId: string, idPrefix: string): React.ReactNode | null {
  if (itemId === "sotr_giant_banner_50") {
    return (
      <g transform="translate(120, 24) scale(1.0)">
        <GiantBanner50Prop x={0} y={0} swayDeg={2} idPrefix={idPrefix} />
      </g>
    );
  }
  return null;
}
