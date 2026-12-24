import React from "react";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../characters/system";
import {
  AcousticGuitarProp,
  DandelionWildflowerCluster,
  HangingRibbonsProp,
  PorchLanternProp,
  RedAccordionProp,
  RockingChairProp,
} from "../characters/sotr/props/Shot16PorchProps";
import {
  COVEY_COUSIN_A_RIG_DEF,
  LENORE_DOVE_RIG_DEF,
} from "../characters/sotr/sotrShot16Cast";
import { PatchworkSkirtOverlay } from "../characters/sotr/Shot16BandAndNeighbors";

/**
 * Isolated standalone preview artwork (240x180 viewport) for Shot 16 assets
 * registered in `sotrShot16Library.json`.
 */
export function renderShot16PreviewArtwork(
  itemId: string,
  idPrefix: string
): React.ReactElement | null {
  switch (itemId) {
    case "sotr_lenore_dove":
      return (
        <g transform="translate(120, 152)">
          <ellipse cx="0" cy="4" rx="26" ry="5.5" fill="#1C140C" opacity="0.48" />
          <CharacterRig
            characterId="katniss"
            definitionOverride={LENORE_DOVE_RIG_DEF}
            pose="center"
            side="right"
            facingOverride={1}
            x={0}
            y={0}
            scale={1.06}
            animate={false}
            hearthGlow
            idPrefix={`${idPrefix}-s16-lenore`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              mouthShape: "open",
              armPose: "down",
              leftArmAngleDelta: 24,
              rightArmAngleDelta: -24,
            }}
          />
          <PatchworkSkirtOverlay scale={1.06} />
          <g transform="translate(0, -34)">
            <RedAccordionProp idPrefix={`${idPrefix}-s16-len-acc`} bellows={0.62} scale={0.96} />
          </g>
        </g>
      );
    case "sotr_covey_cousin_guitar":
      return (
        <g transform="translate(120, 152)">
          <ellipse cx="0" cy="4" rx="24" ry="5" fill="#1C140C" opacity="0.48" />
          <CharacterRig
            characterId="beetee"
            definitionOverride={COVEY_COUSIN_A_RIG_DEF}
            pose="center"
            side="right"
            facingOverride={1}
            x={0}
            y={0}
            scale={1.06}
            animate={false}
            hearthGlow
            idPrefix={`${idPrefix}-s16-cousin`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              mouthShape: "small",
              armPose: "down",
              leftArmAngleDelta: 22,
              rightArmAngleDelta: -20,
            }}
          />
          <g transform="translate(4, -26)">
            <AcousticGuitarProp idPrefix={`${idPrefix}-s16-pv-gt`} variant="sunburst" scale={0.96} />
          </g>
        </g>
      );
    case "sotr_red_accordion":
      return (
        <g transform="translate(120, 96)">
          <RedAccordionProp idPrefix={`${idPrefix}-s16-acc`} bellows={0.7} scale={2.4} tiltDeg={-4} />
        </g>
      );
    case "sotr_acoustic_guitar":
      return (
        <g transform="translate(110, 98)">
          <AcousticGuitarProp idPrefix={`${idPrefix}-s16-gt`} variant="sunburst" strumBlur={0.7} scale={1.95} rotateDeg={-22} />
        </g>
      );
    case "sotr_covey_ribbons":
      return (
        <g transform="translate(26, 62)">
          <HangingRibbonsProp width={188} wavePhase={0.8} density={11} />
        </g>
      );
    case "sotr_porch_rocking_chair":
      return (
        <g transform="translate(120, 114)">
          <RockingChairProp tiltDeg={-3} scale={2.1} />
        </g>
      );
    case "sotr_porch_lantern":
      return (
        <g transform="translate(120, 88)">
          <PorchLanternProp idPrefix={`${idPrefix}-s16-lnt`} glow={1.15} scale={2.4} />
        </g>
      );
    case "sotr_covey_wildflowers":
      return (
        <g transform="translate(120, 146)">
          <DandelionWildflowerCluster x={0} y={0} swayRad={0.04} scale={2.3} seed={11} />
        </g>
      );
    default:
      return null;
  }
}
