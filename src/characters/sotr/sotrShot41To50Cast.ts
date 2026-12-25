import { type CharacterDefinition } from "../system/types";
import { YOUNG_HAYMITCH_HOME_RIG_DEF } from "./sotrShot10Cast";
import { MAYSILEE_DONNER_RIG_DEF } from "./sotrShot19Cast";
import { WYATT_CALLOW_RIG_DEF } from "./sotrShot20Cast";
import { AMPERT_RIG_DEF } from "./sotrShot33To40Cast";

/**
 * Studio-native CharacterRig definitions for Shots 41–50 (Act 2 Finale → Act 3 Sting):
 *   - Panache Barker (District 1 hulk in crimson-gold Career gear / white arena cloak)
 *   - Young Haymitch (white fireproof arena cloak with District 12 charcoal/gold trim)
 *   - Maysilee Donner (white fireproof arena cloak with District 12 trim)
 *   - Ampert (white fireproof arena cloak with District 3 trim)
 *   - District 1 & 2 Arena Career Fighters & Generic White-Cloaked Tributes
 *   - Capitol Gamemaker Balcony Officials
 */

export const PANACHE_BARKER_GYM_DEF: CharacterDefinition = {
  ...WYATT_CALLOW_RIG_DEF,
  id: "brutus",
  landmarkId: "d1_panache_gym",
  shortLabel: "Panache Barker",
  name: "Panache Barker (District 1)",
  title: "District 1 Career · Training Test",
  summary:
    "Massive, towering District 1 Career brawler with broad shoulders, scowling brow, and crimson-gold training tunic.",
  proportions: { armOffsetX: 22.8, armWidth: 13.0, neckUsesSkin: true, friendlySmile: false },
  anatomy: {
    ...WYATT_CALLOW_RIG_DEF.anatomy,
    hairStyle: "brutus-buzz",
    torsoStyle: "tribute-wetsuit-career",
  },
  palette: {
    ...WYATT_CALLOW_RIG_DEF.palette,
    skinLit: "#ECC2A2",
    skinMid: "#CFA07E",
    skinShadow: "#876148",
    suitLit: "#8A2433",
    suitMid: "#57141F",
    suitShadow: "#2B090F",
    accent: "#F2C452",
    accentDark: "#4F370B",
    capeLit: "#8A2433",
    capeMid: "#57141F",
    capeShadow: "#2B090F",
    belt: "#2A1B16",
    buckle: "#F2C452",
    boot: "#1F1616",
    hair: "#362519",
    hairHighlight: "#6E4C35",
    eyeIris: "#425236",
    rimLight: "#FFE09E",
  },
};

export const PANACHE_ARENA_DEF: CharacterDefinition = {
  ...PANACHE_BARKER_GYM_DEF,
  landmarkId: "d1_panache_arena",
  shortLabel: "Panache (Arena)",
  name: "Panache Barker (Arena Cloak)",
  anatomy: {
    ...PANACHE_BARKER_GYM_DEF.anatomy,
    hasCape: true,
  },
  palette: {
    ...PANACHE_BARKER_GYM_DEF.palette,
    capeLit: "#FAF8F2",
    capeMid: "#D8D3C9",
    capeShadow: "#8C867B",
    suitLit: "#7A1F2D",
    suitMid: "#45121B",
    suitShadow: "#24080D",
    accent: "#F2C452",
    boot: "#ECE7DD",
    bootDark: "#8F887B",
  },
};

export const HAYMITCH_ARENA_CLOAK_DEF: CharacterDefinition = {
  ...YOUNG_HAYMITCH_HOME_RIG_DEF,
  landmarkId: "d12_haymitch_arena",
  shortLabel: "Haymitch (Arena)",
  name: "Haymitch Abernathy (White Cloak)",
  title: "District 12 · 50th Hunger Games Arena",
  summary:
    "Dark curly-haired sixteen-year-old Haymitch in his crisp white fireproof arena cloak with District 12 charcoal/gold trim, white combat boots, and steel axe.",
  anatomy: {
    ...YOUNG_HAYMITCH_HOME_RIG_DEF.anatomy,
    hasCape: true,
    torsoStyle: "tribute-wetsuit",
  },
  palette: {
    ...YOUNG_HAYMITCH_HOME_RIG_DEF.palette,
    suitLit: "#3D424A",
    suitMid: "#23262C",
    suitShadow: "#121418",
    accent: "#E3B34C",
    accentDark: "#543C10",
    capeLit: "#FFFFFF",
    capeMid: "#E6E1D8",
    capeShadow: "#999388",
    belt: "#382A20",
    buckle: "#E8BA4C",
    boot: "#F0ECE4",
    bootDark: "#8A8377",
    rimLight: "#FFF5D6",
  },
};

export const MAYSILEE_ARENA_CLOAK_DEF: CharacterDefinition = {
  ...MAYSILEE_DONNER_RIG_DEF,
  landmarkId: "d12_maysilee_arena",
  shortLabel: "Maysilee (Arena)",
  name: "Maysilee Donner (White Cloak)",
  anatomy: {
    ...MAYSILEE_DONNER_RIG_DEF.anatomy,
    hasCape: true,
    torsoStyle: "tribute-wetsuit",
  },
  palette: {
    ...MAYSILEE_DONNER_RIG_DEF.palette,
    suitLit: "#3B4A59",
    suitMid: "#222C36",
    suitShadow: "#12181E",
    accent: "#F2C95C",
    capeLit: "#FFFFFF",
    capeMid: "#E8E3DA",
    capeShadow: "#969084",
    boot: "#ECE7DE",
    bootDark: "#8A8377",
  },
};

export const AMPERT_ARENA_CLOAK_DEF: CharacterDefinition = {
  ...AMPERT_RIG_DEF,
  landmarkId: "d3_ampert_arena",
  shortLabel: "Ampert (Arena)",
  name: "Ampert (White Cloak)",
  anatomy: { ...AMPERT_RIG_DEF.anatomy, hasCape: true },
  palette: {
    ...AMPERT_RIG_DEF.palette,
    capeLit: "#FFFFFF",
    capeMid: "#E6E2D8",
    capeShadow: "#918B80",
    accent: "#F09C42",
    boot: "#EAE5DC",
    bootDark: "#878177",
  },
};

function makeWhiteCloakTribute(
  key: string,
  hairStyle: CharacterDefinition["anatomy"]["hairStyle"],
  hair: string,
  hairHighlight: string,
  accent: string,
  skinLit: string,
  skinMid: string
): CharacterDefinition {
  return {
    ...HAYMITCH_ARENA_CLOAK_DEF,
    id: "peeta",
    landmarkId: `arena_trib_${key}`,
    shortLabel: `Tribute ${key}`,
    name: `50th Tribute ${key}`,
    anatomy: { ...HAYMITCH_ARENA_CLOAK_DEF.anatomy, hairStyle },
    palette: {
      ...HAYMITCH_ARENA_CLOAK_DEF.palette,
      hair,
      hairHighlight,
      accent,
      skinLit,
      skinMid,
      glove: skinMid,
    },
  };
}

export const ARENA_TRIBUTE_DEFS: readonly CharacterDefinition[] = [
  makeWhiteCloakTribute("d1a", "gloss-career", "#B8904C", "#E8C882", "#D93B4E", "#F5DEC8", "#D9B294"),
  makeWhiteCloakTribute("d2a", "tech-crop", "#261F1D", "#4F423E", "#4FA8FF", "#E8C0A2", "#C99A78"),
  makeWhiteCloakTribute("d4a", "finnick-waves", "#8F663B", "#C49562", "#4AD9C8", "#F0C9AD", "#D1A382"),
  makeWhiteCloakTribute("d6a", "katniss-braid", "#3B2820", "#694B3E", "#7DC45A", "#D9AD8C", "#B58565"),
  makeWhiteCloakTribute("d8a", "johanna-bob", "#2E2429", "#5C4B52", "#D66BE8", "#FADCC4", "#DEB69A"),
  makeWhiteCloakTribute("d11a", "cinna-crop", "#1A1412", "#3D302B", "#F2A83B", "#9E7052", "#785038"),
];

export const GAMEMAKER_OFFICIAL_DEF: CharacterDefinition = {
  ...WYATT_CALLOW_RIG_DEF,
  id: "beetee",
  landmarkId: "capitol_gamemaker",
  shortLabel: "Gamemaker",
  name: "Capitol Gamemaker Official",
  anatomy: {
    ...WYATT_CALLOW_RIG_DEF.anatomy,
    hairStyle: "silver-swept",
    torsoStyle: "capitol-cameraman",
  },
  palette: {
    ...WYATT_CALLOW_RIG_DEF.palette,
    suitLit: "#422C4A",
    suitMid: "#28182E",
    suitShadow: "#140B17",
    accent: "#F2C452",
    hair: "#C4CAD6",
    hairHighlight: "#F0F4FA",
  },
};
