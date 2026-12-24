import React from "react";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../characters/system";
import {
  MinerHelmetProp,
  SteelMineWheelProp,
  TimberMinePortalProp,
  WarningBellProp,
} from "../characters/sotr/props/Shot12MineProps";
import {
  INJURED_MINER_DEF,
  SOOT_MINER_RESCUER_A_DEF,
} from "../characters/sotr/sotrShot12Cast";

/**
 * Isolated standalone preview artwork (240x180 viewport) for every Shot 12
 * asset registered in `sotrShot12Library.json`.
 */
export function renderShot12PreviewArtwork(
  itemId: string,
  idPrefix: string
): React.ReactElement | null {
  switch (itemId) {
    case "sotr_soot_miner_rescuer":
      return (
        <g transform="translate(120, 152)">
          <ellipse cx="0" cy="4" rx="28" ry="6" fill="#0B0908" opacity="0.54" />
          <CharacterRig
            characterId="beetee"
            definitionOverride={SOOT_MINER_RESCUER_A_DEF}
            pose="center"
            side="right"
            facingOverride={1}
            x={0}
            y={0}
            scale={1.06}
            animate={false}
            hearthGlow={true}
            idPrefix={`${idPrefix}-s12-rescuer`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              bodyTiltDeg: 6,
              headTiltDeg: -4,
              mouthShape: "closed",
              eyeState: "angry",
              armPose: "down",
              rightArmAngleDelta: -42,
              leftArmAngleDelta: 16,
            }}
          />
          <g transform="scale(1.06) rotate(6) translate(0, -59) rotate(-4) translate(0, -37)">
            <MinerHelmetProp idPrefix={`${idPrefix}-s12-hel-r`} scale={0.96} />
          </g>
        </g>
      );

    case "sotr_injured_coal_miner":
      return (
        <g transform="translate(120, 152)">
          <ellipse cx="0" cy="4" rx="28" ry="6" fill="#0B0908" opacity="0.54" />
          <CharacterRig
            characterId="beetee"
            definitionOverride={INJURED_MINER_DEF}
            pose="center"
            side="right"
            facingOverride={1}
            x={0}
            y={0}
            scale={1.02}
            animate={false}
            hearthGlow={true}
            idPrefix={`${idPrefix}-s12-injured`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              bodyTiltDeg: -10,
              headTiltDeg: 14,
              mouthShape: "ooh",
              eyeState: "squint",
              armPose: "down",
              leftArmAngleDelta: 52,
              rightArmAngleDelta: 22,
            }}
          />
          <g transform="scale(1.02) rotate(-10) translate(0, -59) rotate(14) translate(0, -37)">
            <MinerHelmetProp
              idPrefix={`${idPrefix}-s12-hel-i`}
              scale={0.95}
              lampOn={false}
            />
          </g>
        </g>
      );

    case "sotr_miner_helmet_lamp":
      return (
        <g transform="translate(120, 106)">
          <MinerHelmetProp idPrefix={`${idPrefix}-s12-helmet`} scale={2.6} tiltDeg={-6} />
        </g>
      );

    case "sotr_timber_mine_portal":
      return (
        <g transform="translate(120, 118)">
          <TimberMinePortalProp idPrefix={`${idPrefix}-s12-portal`} fireSurge={1.15} scale={0.68} />
        </g>
      );

    case "sotr_rusted_mine_wheel":
      return (
        <g transform="translate(120, 92)">
          <SteelMineWheelProp
            idPrefix={`${idPrefix}-s12-wheel`}
            wheelDeg={24}
            scale={1.48}
            showCable={false}
          />
        </g>
      );

    case "sotr_iron_warning_bell":
      return (
        <g transform="translate(120, 62)">
          <WarningBellProp
            idPrefix={`${idPrefix}-s12-bell`}
            swingDeg={-18}
            clapperDeg={-26}
            ringPulse={0.92}
            scale={2.15}
          />
        </g>
      );

    case "sotr_mine_fire_splinters_fx":
      return (
        <g transform="translate(120, 96)">
          <rect x="-86" y="-62" width="172" height="124" rx="8" fill="#171110" opacity="0.72" />
          {/* Billowing smoke plume */}
          <ellipse cx="0" cy="-28" rx="44" ry="20" fill="#2A2628" opacity="0.78" />
          <ellipse cx="18" cy="-42" rx="34" ry="15" fill="#181618" opacity="0.82" />
          {/* Roaring fire core */}
          <path d="M-38,38 Q-44,0 -18,-18 Q-10,6 2,-26 Q22,-2 26,18 Q40,8 36,38 Z" fill="#FF5A14" />
          <path d="M-22,38 Q-24,14 -6,-4 Q4,12 16,-8 Q24,18 22,38 Z" fill="#FFB838" />
          <path d="M-10,38 Q-8,22 0,10 Q8,22 10,38 Z" fill="#FFF0A8" />
          {/* Atmospheric floating warm dust motes & subtle charred ash flakes */}
          <circle cx="-34" cy="-26" r="1.8" fill="#F7E2BC" opacity="0.65" />
          <circle cx="42" cy="-12" r="1.5" fill="#E8C38C" opacity="0.58" />
          <circle cx="16" cy="-44" r="1.6" fill="#F7E2BC" opacity="0.52" />
          <ellipse cx="-48" cy="-8" rx="3.4" ry="1.6" fill="#161110" opacity="0.72" />
          <ellipse cx="38" cy="14" rx="3.0" ry="1.4" fill="#161110" opacity="0.68" />
        </g>
      );

    default:
      return null;
  }
}
