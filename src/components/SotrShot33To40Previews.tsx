import React from "react";
import { CrimsonFlareBurstProp, WreckedTimberCartProp, WroughtIronMansionGateProp } from "../characters/sotr/props/Shot33To36ParadeMansionProps";
import { ArenaPipeDiagramProp, CopperWireBenchProp, SecurityWallCamProp } from "../characters/sotr/props/Shot37To40QuartersGymProps";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../characters/system";
import { AMPERT_RIG_DEF, BEETEE_RIG_DEF, LOU_LOU_RIG_DEF } from "../characters/sotr/sotrShot33To40Cast";

export function renderShot33To40PreviewArtwork(itemId: string, idPrefix: string): React.ReactNode | null {
  switch (itemId) {
    case "sotr_crimson_flare_burst":
      return <g transform="translate(120, 90) scale(2.1)"><CrimsonFlareBurstProp x={0} y={0} phase={0.4} /></g>;
    case "sotr_wrecked_timber_cart":
      return <g transform="translate(110, 92) scale(0.86)"><WreckedTimberCartProp x={0} y={0} /></g>;
    case "sotr_wrought_iron_gate":
      return <g transform="translate(30, 150) scale(1.0)"><WroughtIronMansionGateProp x={0} y={0} width={180} /></g>;
    case "sotr_lou_lou":
      return <g transform="translate(120, 156)"><CharacterRig characterId="katniss" definitionOverride={LOU_LOU_RIG_DEF} pose="center" side="right" x={0} y={0} scale={1.15} animate={false} hearthGlow={false} idPrefix={idPrefix} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "wide", mouthShape: "ooh" }} /></g>;
    case "sotr_ampert":
      return <g transform="translate(120, 156)"><CharacterRig characterId="beetee" definitionOverride={AMPERT_RIG_DEF} pose="center" side="right" x={0} y={0} scale={1.15} animate={false} hearthGlow={false} idPrefix={idPrefix} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "open", mouthShape: "closed" }} /></g>;
    case "sotr_beetee_latier":
      return <g transform="translate(120, 156)"><CharacterRig characterId="beetee" definitionOverride={BEETEE_RIG_DEF} pose="center" side="right" x={0} y={0} scale={1.15} animate={false} hearthGlow={false} idPrefix={idPrefix} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "open", mouthShape: "closed" }} /></g>;
    case "sotr_copper_wire_bench":
      return <g transform="translate(120, 98) scale(1.25)"><CopperWireBenchProp x={0} y={0} sparkOn /></g>;
    case "sotr_arena_pipe_diagram":
      return <g transform="translate(120, 92) scale(1.15)"><ArenaPipeDiagramProp x={0} y={0} pulse={0.5} /></g>;
    case "sotr_security_wall_cam":
      return <g transform="translate(120, 90) scale(2.8)"><SecurityWallCamProp x={0} y={0} sweepDeg={-6} /></g>;
    default:
      return null;
  }
}
