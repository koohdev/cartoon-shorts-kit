import React from "react";
import { SteelHandcuffsProp, TimberStageStepsProp } from "../characters/sotr/props/Shot27To29StageProps";

export function renderShot28PreviewArtwork(itemId: string, _idPrefix: string): React.ReactNode | null {
  if (itemId === "sotr_timber_stage_steps") {
    return (
      <g transform="translate(46, 56) scale(0.55)">
        <TimberStageStepsProp x={0} y={0} stepCount={5} />
      </g>
    );
  }
  if (itemId === "sotr_steel_handcuffs") {
    return (
      <g transform="translate(120, 92) scale(3.2)">
        <SteelHandcuffsProp x={0} y={0} swingDeg={-8} />
      </g>
    );
  }
  return null;
}
