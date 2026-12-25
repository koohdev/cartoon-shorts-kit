import { type CharacterDefinition } from "../system/types";
import { LOU_LOU_RIG_DEF } from "./sotrShot33To40Cast";
export { HAYMITCH_ARENA_CLOAK_DEF, AMPERT_ARENA_CLOAK_DEF } from "./sotrShot41To50Cast";

/**
 * Studio-native CharacterRig definitions for Shots 55–60 (Act 3: The Poison Paradise).
 * Reuses canon Haymitch and Ampert arena rigs and adapts Lou Lou with her white
 * fireproof arena cloak and pale distress palette matching Shots 44–54 continuity.
 */
export const LOU_LOU_ARENA_DEF: CharacterDefinition = {
  ...LOU_LOU_RIG_DEF,
  landmarkId: "d12_lou_lou_arena",
  shortLabel: "Lou Lou (Arena)",
  name: "Lou Lou (White Arena Cloak)",
  title: "District 12 Replacement Tribute · Poison Meadow",
  summary:
    "Pale, wide-eyed braided replacement tribute wearing her white fireproof arena cloak with District 12 charcoal trim and subtle Capitol earpiece.",
  anatomy: {
    ...LOU_LOU_RIG_DEF.anatomy,
    hasCape: true,
    torsoStyle: "tribute-wetsuit",
  },
  palette: {
    ...LOU_LOU_RIG_DEF.palette,
    skinLit: "#F0D8CB",
    skinMid: "#D6B7A9",
    skinShadow: "#96766B",
    suitLit: "#3C424D",
    suitMid: "#22262E",
    suitShadow: "#12141A",
    accent: "#E3B34C",
    accentDark: "#543C10",
    capeLit: "#FFFFFF",
    capeMid: "#E6E0D6",
    capeShadow: "#948C82",
    boot: "#EAE5DC",
    bootDark: "#857F75",
    eyeIris: "#425461",
    rimLight: "#FFD4CC",
  },
};
