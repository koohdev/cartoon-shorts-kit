import React from "react";
import { SteamPlumeCloudProp } from "../characters/sotr/props/Shot30To32TrainParadeProps";

export function renderShot30PreviewArtwork(itemId: string, _idPrefix: string): React.ReactNode | null {
  if (itemId === "sotr_steam_plume_cloud") {
    return (
      <g transform="translate(120, 92) scale(1.1)">
        <SteamPlumeCloudProp x={0} y={0} opacity={0.92} />
      </g>
    );
  }
  return null;
}
