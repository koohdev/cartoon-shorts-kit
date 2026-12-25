import React from "react";
import {
  CapitolHovercraft25D,
  GasPlantPitProps25D,
  IridescentButterflyMuttProp,
  ScarletBeeBalmPatch25D,
} from "../characters/sotr/props/Shot55To57MuttsProps";
import {
  CopperFuseSpoolProp,
  FireproofCloakShieldProp,
  FlamingTorchProp,
  GasInfernoColumnProp,
  GnarledOakBranchProp,
  MossyClearingLog25D,
  SubAHatch25D,
  SunflowerChargeProp,
} from "../characters/sotr/props/Shot58To60TechProps";
import { LOU_LOU_ARENA_DEF } from "../characters/sotr/sotrShot55To60Cast";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../characters/system";

export function renderShot55To60PreviewArtwork(itemId: string, idPrefix: string): React.ReactNode | null {
  switch (itemId) {
    case "sotr_scarlet_bee_balm":
      return <ScarletBeeBalmPatch25D x={120} y={148} scale={1.16} swayDeg={2} pollenLevel={0.9} idPrefix={idPrefix} />;
    case "sotr_lou_lou_arena":
      return <g transform="translate(120, 156)"><CharacterRig characterId="katniss" definitionOverride={LOU_LOU_ARENA_DEF} pose="center" side="right" x={0} y={0} scale={1.08} animate={false} hearthGlow={false} idPrefix={idPrefix} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "blink", mouthShape: "open-o" }} /></g>;
    case "sotr_capitol_hovercraft":
      return <CapitolHovercraft25D x={120} y={66} scale={0.78} clawDrop={0.55} thrusterPulse={1} idPrefix={idPrefix} />;
    case "sotr_iridescent_butterfly_mutt":
      return <IridescentButterflyMuttProp x={120} y={92} scale={2.4} flapPhase={0.9} hueIndex={0} electric />;
    case "sotr_gas_plant_pod":
      return <GasPlantPitProps25D x={120} y={144} scale={1.55} ventPulse={0.9} idPrefix={idPrefix} />;
    case "sotr_fireproof_cloak_shield":
      return <FireproofCloakShieldProp x={120} y={114} scale={1.18} glow={1} idPrefix={idPrefix} />;
    case "sotr_gas_inferno_fx":
      return <GasInfernoColumnProp x={120} y={168} heightScale={0.48} phase={0.4} idPrefix={idPrefix} />;
    case "sotr_suba_steel_hatch_25d":
      return <SubAHatch25D x={120} y={94} scale={0.9} openAmount={0.68} sparkLevel={0.85} idPrefix={idPrefix} />;
    case "sotr_gnarled_oak_branch":
      return <GnarledOakBranchProp x={120} y={92} length={164} rotateDeg={-12} />;
    case "sotr_flaming_wood_torch":
      return <FlamingTorchProp x={120} y={136} scale={1.7} phase={0.6} />;
    case "sotr_sunflower_charge":
      return <SunflowerChargeProp x={120} y={94} scale={2.2} capOffsetY={-4} glowPulse={0.95} idPrefix={idPrefix} />;
    case "sotr_copper_fuse_spool":
      return <CopperFuseSpoolProp x={108} y={96} scale={1.85} trailingWire />;
    case "sotr_mossy_clearing_log":
      return <MossyClearingLog25D x={120} y={92} scale={0.82} />;
    default:
      return null;
  }
}
