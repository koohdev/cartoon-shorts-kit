import React from "react";
import { ScarletGlovePointerProp } from "../characters/sotr/props/Shot27To29StageProps";

export function renderShot27PreviewArtwork(itemId: string, _idPrefix: string): React.ReactNode | null {
  if (itemId === "sotr_scarlet_glove_pointer") {
    return (
      <g transform="translate(110, 96) scale(1.25)">
        <ScarletGlovePointerProp x={0} y={0} jabT={0.5} />
      </g>
    );
  }
  return null;
}
