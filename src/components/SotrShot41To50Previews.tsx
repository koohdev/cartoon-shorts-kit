import React from "react";
import { ElectricStunArcProp, HoloScoreboardOneProp } from "../characters/sotr/props/Shot41To42GymLoungeProps";
import { LaunchPedestalPadProp, SideSpikedCornucopia50, WhiteArenaRabbitProp } from "../characters/sotr/props/Shot43To50ArenaProps";
import { HAYMITCH_ARENA_CLOAK_DEF, PANACHE_BARKER_GYM_DEF } from "../characters/sotr/sotrShot41To50Cast";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../characters/system";

export function renderShot41To50PreviewArtwork(itemId: string, idPrefix: string): React.ReactNode | null {
  switch (itemId) {
    case "sotr_panache_barker":
      return <g transform="translate(120, 156)"><CharacterRig characterId="brutus" definitionOverride={PANACHE_BARKER_GYM_DEF} pose="center" side="right" x={0} y={0} scale={1.12} animate={false} hearthGlow={false} idPrefix={idPrefix} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "angry", mouthShape: "grit" }} /></g>;
    case "sotr_haymitch_arena_cloak":
      return <g transform="translate(120, 156)"><CharacterRig characterId="peeta" definitionOverride={HAYMITCH_ARENA_CLOAK_DEF} pose="center" side="right" x={0} y={0} scale={1.12} animate={false} hearthGlow={false} heldProp="axe" idPrefix={idPrefix} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "glare", mouthShape: "grit" }} /></g>;
    case "sotr_electric_stun_arc":
      return <g transform="translate(120, 92) scale(2.0)"><ElectricStunArcProp x={0} y={0} intensity={1} /></g>;
    case "sotr_holo_scoreboard_1":
      return <g transform="translate(120, 92) scale(0.76)"><HoloScoreboardOneProp idPrefix={idPrefix} x={0} y={0} pulse={1} scanOffset={38} /></g>;
    case "sotr_side_cornucopia_50":
      return <g transform="translate(122, 108) scale(0.68)"><SideSpikedCornucopia50 idPrefix={idPrefix} x={0} y={0} /></g>;
    case "sotr_launch_pedestal_pad":
      return <g transform="translate(120, 98) scale(1.6)"><LaunchPedestalPadProp x={0} y={0} /></g>;
    case "sotr_white_arena_rabbit":
      return <g transform="translate(120, 96) scale(2.4)"><WhiteArenaRabbitProp x={0} y={0} earTwitchDeg={4} /></g>;
    default:
      return null;
  }
}
