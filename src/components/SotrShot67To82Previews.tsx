import React from "react";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../characters/system";
import {
  ChemicalLavaRiver25D, EruptingVolcanoPeak25D, FlappingBermHatch25D, GamemakerSwitchBay25D, SparkingAppleTree25D,
} from "../characters/sotr/props/Shot67To70VolcanoProps";
import {
  BlowgunAndDartProp, CanvasTarpShieldProp, HedgeMazeCorridor25D, PorcupineMutt25D,
} from "../characters/sotr/props/Shot71To76MazeAndMuttProps";
import {
  CapitolHovercraft25D, CharredHedgeTunnel25D, LadybugMuttProp, LimestoneCliff25D, OpenBermTrapHatch25D, WaterbirdMuttProp,
} from "../characters/sotr/props/Shot77To82CliffAndMuttsProps";
import {
  ANGLER_ARENA_DEF, BARBA_ARENA_DEF, MARITTE_ARENA_DEF, SILKA_SHARP_DEF, WELLIE_D6_DEF,
} from "../characters/sotr/sotrShot67To82Cast";

const wrap = (node: React.ReactNode) => <g>{node}</g>;

export function renderShot67To82PreviewArtwork(itemId: string, idPrefix: string): React.ReactNode | null {
  switch (itemId) {
    case "shot67_sparking_apple_tree": return wrap(<SparkingAppleTree25D x={120} y={162} scale={0.78} sparkIntensity={1} />);
    case "shot67_flapping_hatch": return wrap(<FlappingBermHatch25D x={120} y={120} scale={1.55} flapDeg={26} />);
    case "shot68_erupting_volcano": return wrap(<EruptingVolcanoPeak25D idPrefix={idPrefix} x={120} y={118} scale={0.42} eruptionT={1} />);
    case "shot68_switch_bay": return wrap(<g transform="scale(0.35 0.46)"><GamemakerSwitchBay25D x={0} y={0} switchAngleDeg={24} /></g>);
    case "shot69_gel_lava_river": return wrap(<g transform="translate(0 38) scale(0.35 0.9)"><ChemicalLavaRiver25D y={0} flowT={0.5} /></g>);
    case "shot72_hedge_maze": return wrap(<g transform="scale(0.35 0.46)"><HedgeMazeCorridor25D /></g>);
    case "shot72_career_barba": return wrap(<CharacterRig characterId="enobaria" definitionOverride={BARBA_ARENA_DEF} pose="center" side="right" facingOverride={1} x={120} y={156} scale={1.15} animate={false} idPrefix={idPrefix} frameOverride={NEUTRAL_CUTOUT_FRAME} />);
    case "shot72_career_angler": return wrap(<CharacterRig characterId="finnick" definitionOverride={ANGLER_ARENA_DEF} pose="center" side="right" facingOverride={1} x={120} y={156} scale={1.15} animate={false} idPrefix={idPrefix} frameOverride={NEUTRAL_CUTOUT_FRAME} />);
    case "shot75_blowgun_dart": return wrap(<BlowgunAndDartProp x={120} y={96} angleDeg={-12} scale={2.1} />);
    case "shot76_porcupine_mutt": return wrap(<PorcupineMutt25D x={126} y={102} scale={1.12} bristleT={0.9} />);
    case "shot76_tarp_shield": return wrap(<CanvasTarpShieldProp x={112} y={92} scale={1.25} flex={4} />);
    case "shot77_berm_trap_hatch": return wrap(<OpenBermTrapHatch25D x={120} y={120} scale={1.08} />);
    case "shot77_silka_sharp": return wrap(<CharacterRig characterId="johanna" definitionOverride={SILKA_SHARP_DEF} pose="center" side="left" facingOverride={-1} x={120} y={156} scale={1.15} animate={false} idPrefix={idPrefix} frameOverride={NEUTRAL_CUTOUT_FRAME} />);
    case "shot77_maritte_arena": return wrap(<CharacterRig characterId="katniss" definitionOverride={MARITTE_ARENA_DEF} pose="center" side="right" facingOverride={1} x={120} y={156} scale={1.15} animate={false} idPrefix={idPrefix} frameOverride={NEUTRAL_CUTOUT_FRAME} />);
    case "shot78_capitol_hovercraft": return wrap(<CapitolHovercraft25D x={120} y={76} scale={0.78} thrustPulse={1} />);
    case "shot79_charred_hedge_tunnel": return wrap(<g transform="scale(0.35 0.46)"><CharredHedgeTunnel25D /></g>);
    case "shot79_ladybug_mutt": return wrap(<LadybugMuttProp x={120} y={92} scale={3.6} glowPulse={0.95} />);
    case "shot80_limestone_cliff": return wrap(<g transform="scale(0.35 0.46)"><LimestoneCliff25D /></g>);
    case "shot81_waterbird_mutt": return wrap(<WaterbirdMuttProp x={120} y={92} angleDeg={14} scale={2.4} flap={0.6} />);
    case "shot82_wellie_d6": return wrap(<CharacterRig characterId="peeta" definitionOverride={WELLIE_D6_DEF} pose="center" side="right" facingOverride={1} x={120} y={156} scale={1.12} animate={false} idPrefix={idPrefix} frameOverride={NEUTRAL_CUTOUT_FRAME} />);
    default: return null;
  }
}
