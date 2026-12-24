import React from "react";
import {
  BirthdayBiscuitProp,
  BrickHearthAndPotProp,
  FlutteringLaundryLine,
  LacedCurtainPanel,
  TinMugProp,
  WoodenCutleryProp,
  WoodenStirringLadleProp,
} from "../characters/sotr/props/Shot11KitchenProps";
import {
  MA_ABERNATHY_RIG_DEF,
  SID_ABERNATHY_RIG_DEF,
} from "../characters/sotr/sotrShot11Cast";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../characters/system";

/**
 * Isolated 240x180 standalone Library preview artwork for all 8 registered Shot 11 assets.
 */
export function renderShot11PreviewArtwork(
  itemId: string,
  idPrefix: string
): React.ReactElement | null {
  switch (itemId) {
    case "sotr_ma_abernathy":
      return (
        <g>
          <CharacterRig
            characterId="beetee"
            definitionOverride={MA_ABERNATHY_RIG_DEF}
            pose="center"
            side="right"
            x={124}
            y={158}
            scale={1.16}
            animate={false}
            idPrefix={`${idPrefix}-ma`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              mouthShape: "wide",
              leftArmAngleDelta: -32,
              rightArmAngleDelta: -72,
            }}
          />
          <g transform="translate(124, 158) scale(1.16)" pointerEvents="none">
            <path d="M-12.5,-32.5 L12.5,-32.5 L16.2,-13.5 Q0,-9.5 -16.2,-13.5 Z" fill="#F0E6D2" stroke="#705F4C" strokeWidth="0.9" />
            <ellipse cx="-3" cy="-21.5" rx="6" ry="3.4" fill="#FFFFFF" opacity="0.58" />
          </g>
          <g transform="translate(170, 108)" pointerEvents="none">
            <WoodenStirringLadleProp length={42} rotateDeg={-124} showBowl scale={0.92} />
          </g>
        </g>
      );
    case "sotr_wooden_ladle":
      return (
        <g transform="translate(64, 118)">
          <WoodenStirringLadleProp length={74} rotateDeg={-24} showBowl scale={1.45} />
        </g>
      );
    case "sotr_sid_abernathy":
      return (
        <g>
          <CharacterRig
            characterId="beetee"
            definitionOverride={SID_ABERNATHY_RIG_DEF}
            pose="center"
            side="left"
            x={116}
            y={158}
            scale={1.14}
            animate={false}
            idPrefix={`${idPrefix}-sid`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              mouthShape: "wide",
              eyeState: "wide",
              armPose: "raised",
              handSwap: "open",
            }}
          />
          <g transform="translate(154, 78)">
            <BirthdayBiscuitProp idPrefix={`${idPrefix}-sb`} scale={0.95} rotateDeg={-14} />
          </g>
        </g>
      );
    case "sotr_birthday_biscuit":
      return (
        <g transform="translate(120, 108)">
          <BirthdayBiscuitProp idPrefix={`${idPrefix}-bisc`} scale={3.1} rotateDeg={-4} />
        </g>
      );
    case "sotr_brick_hearth_pot":
      return (
        <g transform="translate(120, 128) scale(0.62)">
          <BrickHearthAndPotProp idPrefix={`${idPrefix}-ht`} fireFlicker={1.08} sparkPhase={1.2} />
        </g>
      );
    case "sotr_scarred_oak_table_mugs":
      return (
        <g transform="translate(120, 102)">
          <g transform="translate(-48, -6)">
            <TinMugProp idPrefix={`${idPrefix}-ml`} tint="steel" scale={1.45} steamPhase={0.4} />
          </g>
          <g transform="translate(46, -2)">
            <TinMugProp idPrefix={`${idPrefix}-mr`} tint="copper" scale={1.5} steamPhase={1.8} />
          </g>
          <g transform="translate(-2, 34)">
            <WoodenCutleryProp scale={1.65} rotateDeg={-5} />
          </g>
        </g>
      );
    case "sotr_seam_window_laundry":
      return (
        <g transform="translate(120, 90)">
          <rect x="-86" y="-62" width="172" height="124" fill="#E8B982" opacity="0.28" rx="4" />
          <g transform="translate(-80, -14) scale(0.86)">
            <FlutteringLaundryLine wavePhase={0.8} />
          </g>
          <rect x="-82" y="-58" width="164" height="116" fill="none" stroke="#362218" strokeWidth="7" />
          <line x1="0" y1="-58" x2="0" y2="58" stroke="#2C1C14" strokeWidth="4" />
          <line x1="-82" y1="0" x2="82" y2="0" stroke="#2C1C14" strokeWidth="4" />
          <g transform="translate(-86, -60) scale(0.62)">
            <LacedCurtainPanel side="left" swayDeg={2} />
          </g>
          <g transform="translate(86, -60) scale(0.62)">
            <LacedCurtainPanel side="right" swayDeg={2} />
          </g>
        </g>
      );
    case "sotr_hearth_steam_sparks_fx":
      return (
        <g transform="translate(120, 96)">
          <rect x="-102" y="-72" width="204" height="144" rx="10" fill="#1C100C" />
          <ellipse cx="0" cy="36" rx="54" ry="20" fill="#FF6E1F" opacity="0.34" />
          <path d="M-24,42 Q-28,12 -10,-2 Q-6,16 2,18 Q-4,-10 8,-22 Q20,0 16,18 Q26,8 28,28 Q32,42 20,42 Z" fill="#FF7B24" />
          <path d="M-12,42 Q-12,24 0,8 Q10,20 12,42 Z" fill="#FFE06B" />
          {[[-18, -26], [8, -38], [-4, -52], [22, -20], [-28, -10]].map(([sx, sy], i) => (
            <circle key={i} cx={sx} cy={sy} r={i % 2 === 0 ? 3.2 : 2.2} fill="#FFE88A" />
          ))}
          <path d="M-12,-4 Q-22,-32 -4,-54 M12,-8 Q24,-34 8,-58" fill="none" stroke="#FFF2DC" strokeWidth="2.8" strokeLinecap="round" opacity="0.46" />
        </g>
      );
    default:
      return null;
  }
}
