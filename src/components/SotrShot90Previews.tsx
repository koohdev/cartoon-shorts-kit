import React from "react";
import { shot90Controller } from "../logic/sotrShot90State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../characters/system";
import {
  KATNISS_REAPING_TV_DEF,
  OLDER_HAYMITCH_VICTORS_DEF,
  REAPING_SQUARE_NPC_DEFS,
} from "../characters/sotr/sotrShot90Cast";
import {
  VictorsKitchenShell25D,
  VictorsWindowExterior25D,
} from "../characters/sotr/props/Shot90Kitchen25DProps";
import {
  VictorsKitchenTable25D,
  VintageVolunteeringTv25D,
} from "../characters/sotr/props/Shot90TvAndTableProps";

/**
 * Isolated 240×180 standalone asset previews for every asset registered in sotrShot90Library.json.
 */
export function renderShot90PreviewArtwork(
  itemId: string,
  idPrefix: string
): React.ReactNode | null {
  const fPour = shot90Controller.computeFrame(0, "pour", 1);
  const fLook = shot90Controller.computeFrame(0, "sunrise_fade", 1);

  switch (itemId) {
    case "sotr_older_haymitch":
      return (
        <g transform="translate(120, 158) scale(1.22)">
          <CharacterRig
            characterId="beetee"
            definitionOverride={OLDER_HAYMITCH_VICTORS_DEF}
            pose="center"
            side="right"
            x={0}
            y={0}
            scale={1}
            animate={false}
            hearthGlow={false}
            idPrefix={`${idPrefix}-haymitch`}
            frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "downcast", mouthShape: "flat" }}
          />
        </g>
      );
    case "sotr_victors_kitchen_25d":
      return (
        <g transform="scale(0.35) translate(0, 62)">
          <VictorsKitchenShell25D idPrefix={`${idPrefix}-kit`} frame={fLook} showRain />
        </g>
      );
    case "sotr_victors_window_exterior":
      return (
        <g transform="translate(-32, -26) scale(1.02)">
          <VictorsWindowExterior25D idPrefix={`${idPrefix}-win`} frame={fLook} showRain />
        </g>
      );
    case "sotr_liquor_pour_table":
      return (
        <g transform="translate(-14, -44) scale(0.76)">
          <VictorsKitchenTable25D
            idPrefix={`${idPrefix}-tbl`}
            frame={fPour}
            mouthX={318}
            mouthY={214}
            glassX={304}
            glassSurfaceY={286}
          />
        </g>
      );
    case "sotr_vintage_tv_katniss":
      return (
        <g transform="translate(120, 96) scale(0.86)">
          <VintageVolunteeringTv25D idPrefix={`${idPrefix}-tv`} frame={fLook} showBroadcastCharacters />
        </g>
      );
    case "sotr_katniss_reaping_tv":
      return (
        <g transform="translate(120, 158) scale(1.2)">
          <CharacterRig
            characterId="katniss"
            definitionOverride={KATNISS_REAPING_TV_DEF}
            pose="center"
            side="right"
            x={0}
            y={0}
            scale={1}
            animate={false}
            hearthGlow={false}
            idPrefix={`${idPrefix}-kat`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              eyeState: "glare",
              mouthShape: "open",
              armPose: "raised",
              rightArmAngleDelta: -108,
            }}
          />
        </g>
      );
    case "sotr_reaping_square_npcs":
      return (
        <g transform="translate(120, 134) scale(1.45)">
          {REAPING_SQUARE_NPC_DEFS.map((npc, i) => (
            <CharacterRig
              key={npc.id}
              characterId="peeta"
              definitionOverride={npc.def}
              pose="center"
              side={npc.side}
              x={-54 + i * 36}
              y={0}
              scale={0.62}
              animate={false}
              hearthGlow={false}
              hideShadow
              idPrefix={`${idPrefix}-n${i}`}
              frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: npc.eyeState, mouthShape: npc.mouthShape }}
            />
          ))}
        </g>
      );
    case "sotr_shot90_finale_shader":
      return (
        <g>
          <defs>
            <radialGradient id={`${idPrefix}-tv-g`} cx="78%" cy="46%" r="55%">
              <stop offset="0%" stopColor="#94E0FF" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#1B3E59" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${idPrefix}-dawn-g`} x1="0" y1="0.2" x2="1" y2="0.8">
              <stop offset="0%" stopColor="#FFE1A0" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#D96B48" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="240" height="180" fill="#0B131E" />
          <rect x="0" y="0" width="240" height="180" fill={`url(#${idPrefix}-tv-g)`} />
          <polygon points="0,12 96,12 192,168 62,168" fill={`url(#${idPrefix}-dawn-g)`} />
          <rect x="168" y="54" width="46" height="36" rx="5" fill="#D4F2FF" opacity="0.88" />
        </g>
      );
    default:
      return null;
  }
}
