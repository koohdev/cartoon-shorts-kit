import React from "react";
import {
  BurlapLiquorSatchelProp,
  CopperLiquorStillProp,
  CorkMalletProp,
  MoonshineJugProp,
} from "../characters/sotr/props/Shot13ShedProps";
import {
  HangingShedLanternProp,
  MossyStepsAndWeedsProp,
  OakLiquorBarrelProp,
} from "../characters/sotr/props/Shot13ShedStructureProps";
import { HATTIE_MEENY_RIG_DEF } from "../characters/sotr/sotrShot13Cast";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../characters/system";

/**
 * Isolated 240x180 standalone Library preview artwork for all 9 registered Shot 13 assets.
 */
export function renderShot13PreviewArtwork(
  itemId: string,
  idPrefix: string
): React.ReactElement | null {
  switch (itemId) {
    case "sotr_hattie_meeny":
      return (
        <g>
          <CharacterRig
            characterId="beetee"
            definitionOverride={HATTIE_MEENY_RIG_DEF}
            pose="center"
            side="right"
            x={118}
            y={162}
            scale={1.18}
            animate={false}
            idPrefix={`${idPrefix}-hattie`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              rightArmAngleDelta: -92,
              leftArmAngleDelta: 30,
              mouthShape: "closed",
            }}
          />
          <g transform="translate(118, 162) scale(1.18)" pointerEvents="none">
            <path d="M-11.2,-47 L11.2,-47 L12.8,-22 L-12.8,-22 Z" fill="#5E3B26" stroke="#29170D" strokeWidth="0.9" />
            <path d="M-12.8,-22 L12.8,-22 L15.4,-6 Q0,-2 -15.4,-6 Z" fill="#523220" stroke="#26150B" strokeWidth="0.9" />
          </g>
          <g transform="translate(166, 98)" pointerEvents="none">
            <CorkMalletProp idPrefix={`${idPrefix}-hm`} scale={0.92} rotateDeg={-18} />
            <ellipse cx="0" cy="0" rx="4.2" ry="3.2" fill="#D4A37C" />
          </g>
        </g>
      );
    case "sotr_copper_liquor_still":
      return (
        <g transform="translate(110, 128) scale(0.92)">
          <CopperLiquorStillProp idPrefix={`${idPrefix}-st`} fireFlicker={1.08} steamPhase={1.1} />
        </g>
      );
    case "sotr_moonshine_jug":
      return (
        <g transform="translate(120, 148)">
          <g transform="translate(-38, 0)">
            <MoonshineJugProp idPrefix={`${idPrefix}-jg`} tint="green" fillLevel={0.82} scale={2.2} labelText="D12" />
          </g>
          <g transform="translate(40, 0)">
            <MoonshineJugProp idPrefix={`${idPrefix}-jc`} tint="clear" fillLevel={0.90} scale={2.35} labelText="HM" />
          </g>
        </g>
      );
    case "sotr_cork_mallet":
      return (
        <g transform="translate(126, 134)">
          <CorkMalletProp idPrefix={`${idPrefix}-ml`} scale={2.8} rotateDeg={-22} />
        </g>
      );
    case "sotr_burlap_liquor_satchel":
      return (
        <g transform="translate(120, 96)">
          <BurlapLiquorSatchelProp idPrefix={`${idPrefix}-bs`} scale={1.95} rotateDeg={-6} clinkGlow={0.75} />
        </g>
      );
    case "sotr_oak_liquor_barrel":
      return (
        <g transform="translate(118, 92)">
          <OakLiquorBarrelProp idPrefix={`${idPrefix}-ob`} scale={1.95} withSpigot />
        </g>
      );
    case "sotr_hanging_shed_lantern":
      return (
        <g transform="translate(120, 18)">
          <HangingShedLanternProp idPrefix={`${idPrefix}-hl`} swingDeg={4} flicker={1.15} chainLen={38} scale={1.75} />
        </g>
      );
    case "sotr_mossy_steps_weeds":
      return (
        <g transform="translate(120, 108)">
          <MossyStepsAndWeedsProp idPrefix={`${idPrefix}-ms`} swayDeg={3} scale={1.25} />
        </g>
      );
    case "sotr_still_steam_fx":
      return (
        <g transform="translate(120, 96)">
          <rect x="-102" y="-72" width="204" height="144" rx="10" fill="#1A120E" />
          <ellipse cx="-24" cy="40" rx="52" ry="18" fill="#FF6E1F" opacity="0.34" />
          <ellipse cx="48" cy="-24" rx="44" ry="30" fill="#FFE08C" opacity="0.22" />
          <path d="M-40,36 Q-48,4 -24,-22 Q-10,-40 -26,-56" fill="none" stroke="#F0ECE2" strokeWidth="14" strokeLinecap="round" opacity="0.32" />
          <path d="M-20,38 Q-12,8 4,-18 Q18,-38 8,-58" fill="none" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" opacity="0.28" />
          <polygon points="10,-70 86,-70 52,66 -18,66" fill="#C4DCE8" opacity="0.14" />
          <circle cx="34" cy="-24" r="2.2" fill="#FFF7DE" opacity="0.82" />
          <circle cx="48" cy="2" r="1.8" fill="#FFF7DE" opacity="0.72" />
          <circle cx="24" cy="18" r="2.0" fill="#FFF7DE" opacity="0.76" />
        </g>
      );
    default:
      return null;
  }
}
