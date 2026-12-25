import React from "react";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../characters/system";
import { LENORE_DOVE_RIG_DEF } from "../characters/sotr/sotrShot16Cast";
import {
  CoveyPatchworkSkirtProp,
  WhiteMeadowGooseProp,
} from "../characters/sotr/Shot15CoupleAndGeese";
import { WildflowerGrassClusterProp } from "../characters/sotr/Shot15ForegroundMeadow";
import {
  GnarledWillowTreeProp,
  MeadowHillHouse25D,
} from "../characters/sotr/props/Shot15WillowAndHouse";

/**
 * Isolated standalone preview artwork (240x180 viewport) for all 7 Shot 15 assets
 * registered in `sotrShot15Library.json`.
 */
export function renderShot15PreviewArtwork(
  itemId: string,
  idPrefix: string
): React.ReactElement | null {
  switch (itemId) {
    case "sotr_lenore_dove_meadow":
      return (
        <g transform="translate(120, 152)">
          <ellipse cx="0" cy="4" rx="28" ry="5.5" fill="#172B12" opacity="0.46" />
          <g transform="translate(8, -94) rotate(2)">
            <path d="M-4,0 C14,2 26,18 22,38 C15,44 6,46 1,40 C4,26 3,12 -4,0 Z" fill="#1E1716" stroke="#0C0807" strokeWidth="0.95" />
            <path d="M3,5 C15,10 20,22 17,34" fill="none" stroke="#C99652" strokeWidth="1.5" opacity="0.72" />
          </g>
          <CharacterRig
            characterId="katniss"
            definitionOverride={LENORE_DOVE_RIG_DEF}
            pose="center"
            side="right"
            facingOverride={-1}
            x={0}
            y={0}
            scale={1.08}
            animate={false}
            hearthGlow={false}
            idPrefix={`${idPrefix}-s15-lenore`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              mouthShape: "open",
              armPose: "down",
              leftArmAngleDelta: 42,
              rightArmAngleDelta: -42,
            }}
          />
          <CoveyPatchworkSkirtProp flare={0.62} swayDeg={6} scale={1.08} />
        </g>
      );
    case "sotr_gnarled_willow_tree":
      return (
        <g transform="translate(120, 96)">
          <GnarledWillowTreeProp
            x={0}
            y={-4}
            scale={0.76}
            swayPhase={0.8}
            idPrefix={`${idPrefix}-s15-willow`}
          />
        </g>
      );
    case "sotr_meadow_white_geese":
      return (
        <g transform="translate(116, 122)">
          <WhiteMeadowGooseProp
            scale={2.15}
            walkPhase={0.22}
            wingLift={0.68}
            honkPulse={0.82}
          />
        </g>
      );
    case "sotr_covey_patchwork_skirt":
      return (
        <g transform="translate(120, 134)">
          <CoveyPatchworkSkirtProp flare={0.72} swayDeg={-5} scale={2.45} />
        </g>
      );
    case "sotr_meadow_wildflowers_grass":
      return (
        <g transform="translate(120, 148)">
          <WildflowerGrassClusterProp x={0} y={0} scale={2.35} swayPx={4} variant="mixed" />
        </g>
      );
    case "sotr_meadow_hill_house_25d":
      return (
        <g transform="translate(48, 56)">
          <MeadowHillHouse25D x={0} y={14} scale={2.05} smokePhase={0.35} />
        </g>
      );
    case "sotr_golden_pollen_rays_fx":
      return (
        <g>
          <defs>
            <radialGradient id={`${idPrefix}-s15-sun`} cx="82%" cy="18%" r="72%">
              <stop offset="0%" stopColor="#FFF6D1" stopOpacity="0.96" />
              <stop offset="40%" stopColor="#F7C968" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#E69A32" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${idPrefix}-s15-ray`} x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFF0B8" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#F5BD56" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="240" height="180" fill={`url(#${idPrefix}-s15-sun)`} />
          <polygon points="196,0 232,0 92,180 42,180" fill={`url(#${idPrefix}-s15-ray)`} />
          <polygon points="154,0 176,0 24,180 -6,180" fill={`url(#${idPrefix}-s15-ray)`} opacity="0.72" />
          {[
            [168, 42, 2.2],
            [144, 72, 1.8],
            [120, 102, 2.4],
            [92, 128, 1.9],
            [184, 62, 1.6],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="#FFF8DC" opacity="0.78" />
          ))}
        </g>
      );
    default:
      return null;
  }
}
