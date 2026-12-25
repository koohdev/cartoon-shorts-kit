import React from "react";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../characters/system";
import { GRIZZLED_ALLEY_MINER_DEF } from "../characters/sotr/sotrShot14Cast";
import {
  AlleyClotheslineProp,
  AlleyMarketStallProp,
  ClinkingJugsPairProp,
  DistrictCoinsProp,
  HangingAlleyLanternProp,
  VegetableBasketProp,
} from "../characters/sotr/props/Shot14AlleyProps";

/**
 * Isolated 240×180 standalone previews for all 7 registered Shot 14 assets
 * in the searchable JSON Prop Library.
 */
export function renderShot14PreviewArtwork(
  itemId: string,
  idPrefix: string
): React.ReactNode | null {
  switch (itemId) {
    case "sotr_alley_liquor_jugs":
      return (
        <g transform="translate(120, 108)">
          <ellipse cx="0" cy="30" rx="52" ry="9" fill="#0B0909" opacity="0.45" />
          <ClinkingJugsPairProp
            idPrefix={`${idPrefix}-jugs`}
            scale={1.45}
            clinkIntensity={0.85}
            splashStrength={0.72}
          />
        </g>
      );
    case "sotr_district12_coins":
      return (
        <g transform="translate(124, 96)">
          <ellipse cx="0" cy="22" rx="64" ry="12" fill="#0B0909" opacity="0.42" />
          <DistrictCoinsProp idPrefix={`${idPrefix}-coins`} scale={2.1} slideMix={0.62} />
        </g>
      );
    case "sotr_grizzled_alley_miner":
      return (
        <g transform="translate(120, 162)">
          <ellipse cx="0" cy="2" rx="44" ry="8" fill="#0A0908" opacity="0.52" />
          <CharacterRig
            characterId="beetee"
            definitionOverride={GRIZZLED_ALLEY_MINER_DEF}
            pose="center"
            side="left"
            facingOverride={-1}
            x={0}
            y={0}
            scale={1.28}
            animate={false}
            hearthGlow
            idPrefix={`${idPrefix}-miner`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              mouthShape: "wide",
              eyeState: "normal",
              armPose: "reach",
              handSwap: "open",
            }}
          />
        </g>
      );
    case "sotr_alley_market_stall":
      return (
        <g transform="translate(116, 86)">
          <AlleyMarketStallProp scale={1.12} side="left" awningColor="#6A342B" />
        </g>
      );
    case "sotr_seam_vegetable_basket":
      return (
        <g transform="translate(120, 96)">
          <ellipse cx="0" cy="36" rx="40" ry="8" fill="#0A0908" opacity="0.45" />
          <VegetableBasketProp scale={2.5} tint="#9C7242" />
        </g>
      );
    case "sotr_alley_clothesline_lantern":
      return (
        <g>
          <AlleyClotheslineProp x1={18} y1={48} x2={222} y2={42} sag={28} swayPhase={0.9} />
          <g transform="translate(106, 98)">
            <HangingAlleyLanternProp
              idPrefix={`${idPrefix}-lan`}
              scale={1.45}
              swayDeg={4}
              flicker={1.0}
              armDir={1}
            />
          </g>
        </g>
      );
    case "sotr_alley_smoke_clink_fx":
      return (
        <g>
          <defs>
            <radialGradient id={`${idPrefix}-fx-amb`} cx="50%" cy="48%" r="46%">
              <stop offset="0%" stopColor="#FFE9A3" stopOpacity="0.9" />
              <stop offset="38%" stopColor="#E69A38" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#1B1C22" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${idPrefix}-fx-mist`} cx="50%" cy="62%" r="55%">
              <stop offset="0%" stopColor="#8590A1" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#1E222A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="120" cy="118" rx="108" ry="52" fill={`url(#${idPrefix}-fx-mist)`} />
          <circle cx="120" cy="84" r="68" fill={`url(#${idPrefix}-fx-amb)`} />
          <g stroke="#FFF8DC" strokeWidth="2.2" strokeLinecap="round">
            <line x1="88" y1="84" x2="152" y2="84" opacity="0.65" />
            <line x1="120" y1="54" x2="120" y2="114" opacity="0.65" />
            <circle cx="120" cy="84" r="6" fill="#FFFFFF" stroke="none" />
          </g>
        </g>
      );
    default:
      return null;
  }
}
