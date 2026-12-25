import { type CharacterDefinition } from "../system/types";
import {
  ARENA_TRIBUTE_DEFS,
  GAMEMAKER_OFFICIAL_DEF,
  HAYMITCH_ARENA_CLOAK_DEF,
  MAYSILEE_ARENA_CLOAK_DEF,
  PANACHE_ARENA_DEF,
} from "./sotrShot41To50Cast";

/**
 * Re-exported canon leads + brand-new uniquely faced 2.5D CharacterRig definitions
 * for Shots 67–82 (Act 3 Finale & Act 4). Every single NPC has a distinct hairstyle,
 * skin tone, eye iris color, and district trim unless canon dictates otherwise.
 */
export {
  GAMEMAKER_OFFICIAL_DEF,
  HAYMITCH_ARENA_CLOAK_DEF,
  MAYSILEE_ARENA_CLOAK_DEF,
  PANACHE_ARENA_DEF,
};

/** Ash-streaked, battle-weary Haymitch for Shots 70–82 (same dark curly Seam hair). */
export const HAYMITCH_ASH_ARENA_DEF: CharacterDefinition = {
  ...HAYMITCH_ARENA_CLOAK_DEF,
  landmarkId: "d12_haymitch_ash_arena",
  shortLabel: "Haymitch (Ash)",
  name: "Haymitch Abernathy (Ash-Streaked Arena)",
  palette: {
    ...HAYMITCH_ARENA_CLOAK_DEF.palette,
    skinLit: "#ECC7A3",
    skinMid: "#CC9C76",
    capeLit: "#DDD7CE",
    capeMid: "#B6AFA4",
    capeShadow: "#69635B",
    boot: "#C7BFB4",
    rimLight: "#FFE4B0",
  },
};

/** Fierce Career Barba (trident): braided auburn hair, olive-tan skin, teal/silver trim. */
export const BARBA_ARENA_DEF: CharacterDefinition = {
  ...PANACHE_ARENA_DEF,
  id: "enobaria",
  landmarkId: "arena_career_barba",
  shortLabel: "Barba",
  name: "Barba (Career · Trident)",
  title: "Career Tribute · Ambush Trio",
  proportions: { armOffsetX: 16.5, armWidth: 10.2, neckUsesSkin: true, friendlySmile: false },
  anatomy: {
    ...PANACHE_ARENA_DEF.anatomy,
    hairStyle: "enobaria-braids",
    torsoStyle: "tribute-wetsuit-career",
    hasCape: true,
  },
  palette: {
    ...PANACHE_ARENA_DEF.palette,
    skinLit: "#E8BA92",
    skinMid: "#C7926A",
    skinShadow: "#7D5438",
    suitLit: "#275A61",
    suitMid: "#17373B",
    suitShadow: "#0B1E21",
    accent: "#5CE1E6",
    hair: "#5C2A1E",
    hairHighlight: "#9E513B",
    eyeIris: "#2F6B60",
    brow: "#421D14",
    capeLit: "#F5F3EE",
    capeMid: "#CFCCC4",
    capeShadow: "#807D75",
    boot: "#E6E2DA",
  },
};

/** Wiry Career Angler (short blade): wavy sandy hair, cool bronze skin, slate-blue trim. */
export const ANGLER_ARENA_DEF: CharacterDefinition = {
  ...HAYMITCH_ARENA_CLOAK_DEF,
  id: "finnick",
  landmarkId: "arena_career_angler",
  shortLabel: "Angler",
  name: "Angler (Career · Blade)",
  title: "Career Tribute · Ambush Trio",
  proportions: { armOffsetX: 17.4, armWidth: 10.8, neckUsesSkin: true, friendlySmile: false },
  anatomy: {
    ...HAYMITCH_ARENA_CLOAK_DEF.anatomy,
    hairStyle: "finnick-waves",
    torsoStyle: "tribute-wetsuit-net",
    hasCape: true,
  },
  palette: {
    ...HAYMITCH_ARENA_CLOAK_DEF.palette,
    skinLit: "#F0CCA8",
    skinMid: "#CFA27C",
    skinShadow: "#8C6344",
    suitLit: "#2F4A66",
    suitMid: "#1C2E40",
    suitShadow: "#0F1A24",
    accent: "#7DB6F0",
    hair: "#A88148",
    hairHighlight: "#E0BD7E",
    eyeIris: "#3B6C94",
    brow: "#6E522B",
    capeLit: "#F2F4F7",
    capeMid: "#C9CED6",
    capeShadow: "#7C828C",
  },
};

/** District 1's Silka Sharp: razor-sharp raven bob, pale cool features, crimson-gold trim. */
export const SILKA_SHARP_DEF: CharacterDefinition = {
  ...MAYSILEE_ARENA_CLOAK_DEF,
  id: "johanna",
  landmarkId: "d1_silka_sharp",
  shortLabel: "Silka Sharp",
  name: "Silka Sharp (District 1)",
  title: "District 1 Career · Forged Throwing Axe",
  proportions: { armOffsetX: 16.4, armWidth: 10.4, neckUsesSkin: true, friendlySmile: false },
  anatomy: {
    ...MAYSILEE_ARENA_CLOAK_DEF.anatomy,
    hairStyle: "johanna-bob",
    torsoStyle: "tribute-wetsuit-career",
    hasCape: true,
  },
  palette: {
    ...MAYSILEE_ARENA_CLOAK_DEF.palette,
    skinLit: "#F7DFD0",
    skinMid: "#DCB9A4",
    skinShadow: "#997461",
    suitLit: "#7D1E32",
    suitMid: "#4C101E",
    suitShadow: "#24060E",
    accent: "#F5C451",
    hair: "#1B1821",
    hairHighlight: "#4D4559",
    eyeIris: "#4D5F70",
    brow: "#19151E",
    capeLit: "#FAF8F4",
    capeMid: "#D6D1C8",
    capeShadow: "#878177",
    boot: "#F0ECE5",
  },
};

/** District 4's Maritte (trident): wild chestnut curls, deep golden-tan skin, sea-green trim. */
export const MARITTE_ARENA_DEF: CharacterDefinition = {
  ...MAYSILEE_ARENA_CLOAK_DEF,
  id: "katniss",
  landmarkId: "d4_maritte_arena",
  shortLabel: "Maritte",
  name: "Maritte (District 4 · Trident)",
  title: "District 4 Career · Trident Fighter",
  proportions: { armOffsetX: 15.8, armWidth: 9.8, neckUsesSkin: true, friendlySmile: false },
  anatomy: {
    ...MAYSILEE_ARENA_CLOAK_DEF.anatomy,
    hairStyle: "wiress-wild",
    torsoStyle: "tribute-wetsuit-net",
    hasCape: true,
  },
  palette: {
    ...MAYSILEE_ARENA_CLOAK_DEF.palette,
    skinLit: "#D9A47C",
    skinMid: "#B57D58",
    skinShadow: "#734B32",
    suitLit: "#245C58",
    suitMid: "#143836",
    suitShadow: "#0A1F1E",
    accent: "#4AD4BE",
    hair: "#4A291C",
    hairHighlight: "#87533B",
    eyeIris: "#337568",
    brow: "#361D13",
    capeLit: "#F5F7F4",
    capeMid: "#CAD1CB",
    capeShadow: "#778079",
  },
};

/** District 6's frail twelve-year-old Wellie: soft brown hair, pale tired skin, forest-green trim. */
export const WELLIE_D6_DEF: CharacterDefinition = {
  ...MAYSILEE_ARENA_CLOAK_DEF,
  id: "peeta",
  landmarkId: "d6_wellie_arena",
  shortLabel: "Wellie (D6)",
  name: "Wellie (District 6 · Age 12)",
  title: "District 6 · Frail Survivor",
  proportions: { armOffsetX: 13.4, armWidth: 8.0, neckUsesSkin: true, friendlySmile: false },
  anatomy: {
    ...MAYSILEE_ARENA_CLOAK_DEF.anatomy,
    hairStyle: "kurt-young-wave",
    torsoStyle: "tribute-wetsuit",
    hasCape: true,
  },
  palette: {
    ...MAYSILEE_ARENA_CLOAK_DEF.palette,
    skinLit: "#F2DDD0",
    skinMid: "#D4B6A4",
    skinShadow: "#967867",
    suitLit: "#3C4F40",
    suitMid: "#243026",
    suitShadow: "#121A14",
    accent: "#7CC468",
    hair: "#6B4E3B",
    hairHighlight: "#9E7A60",
    eyeIris: "#5F7862",
    brow: "#523A2B",
    capeLit: "#E8E3D9",
    capeMid: "#C4BEB3",
    capeShadow: "#7D786E",
  },
};

/** Three visually distinct Capitol Gamemaker technicians (different face, hair, skin, suit). */
export const GAMEMAKER_TECH_A_DEF: CharacterDefinition = {
  ...GAMEMAKER_OFFICIAL_DEF,
  landmarkId: "capitol_gamemaker_tech_a",
  shortLabel: "GM Vance",
  name: "Gamemaker Control Lead",
  anatomy: { ...GAMEMAKER_OFFICIAL_DEF.anatomy, hairStyle: "silver-swept" },
  palette: {
    ...GAMEMAKER_OFFICIAL_DEF.palette,
    skinLit: "#F2D1B6", skinMid: "#D4A789", suitLit: "#4E2E57", suitMid: "#2E1936",
    accent: "#F5C452", hair: "#BCC4D1", hairHighlight: "#EFF3FA", eyeIris: "#3B5978",
  },
};

export const GAMEMAKER_TECH_B_DEF: CharacterDefinition = {
  ...GAMEMAKER_OFFICIAL_DEF,
  id: "wiress",
  landmarkId: "capitol_gamemaker_tech_b",
  shortLabel: "GM Analyst",
  name: "Gamemaker Field Analyst",
  anatomy: { ...GAMEMAKER_OFFICIAL_DEF.anatomy, hairStyle: "mags-bun" },
  palette: {
    ...GAMEMAKER_OFFICIAL_DEF.palette,
    skinLit: "#E6B995", skinMid: "#C4916E", suitLit: "#6E2B3D", suitMid: "#421723",
    accent: "#E8BE6D", hair: "#3B2820", hairHighlight: "#755244", eyeIris: "#4B6B46",
  },
};

export const GAMEMAKER_TECH_C_DEF: CharacterDefinition = {
  ...GAMEMAKER_OFFICIAL_DEF,
  id: "beetee",
  landmarkId: "capitol_gamemaker_tech_c",
  shortLabel: "GM Engineer",
  name: "Gamemaker Berm Engineer",
  anatomy: { ...GAMEMAKER_OFFICIAL_DEF.anatomy, hairStyle: "beetee-curls" },
  palette: {
    ...GAMEMAKER_OFFICIAL_DEF.palette,
    skinLit: "#B88462", skinMid: "#8F6044", skinShadow: "#593824",
    suitLit: "#2C3E5E", suitMid: "#19243A", accent: "#6EE7D8",
    hair: "#1E1918", hairHighlight: "#4D413E", eyeIris: "#4A3A28",
  },
};

/** 4 distinctly faced fleeing tributes for Shot 69 volcano/lava slope escape. */
export const VOLCANO_FLEE_DEFS: readonly CharacterDefinition[] = [
  {
    ...ARENA_TRIBUTE_DEFS[0],
    landmarkId: "volcano_flee_1",
    anatomy: { ...ARENA_TRIBUTE_DEFS[0].anatomy, hairStyle: "beast-young-spiky" },
    palette: { ...ARENA_TRIBUTE_DEFS[0].palette, skinLit: "#E8B794", skinMid: "#C4916E", hair: "#2B1D14", accent: "#F2A83B" },
  },
  {
    ...ARENA_TRIBUTE_DEFS[2],
    landmarkId: "volcano_flee_2",
    anatomy: { ...ARENA_TRIBUTE_DEFS[2].anatomy, hairStyle: "kang-curly" },
    palette: { ...ARENA_TRIBUTE_DEFS[2].palette, skinLit: "#C28E6B", skinMid: "#99694A", hair: "#1F1917", accent: "#D94D7A" },
  },
  {
    ...ARENA_TRIBUTE_DEFS[3],
    landmarkId: "volcano_flee_3",
    anatomy: { ...ARENA_TRIBUTE_DEFS[3].anatomy, hairStyle: "katniss-braid" },
    palette: { ...ARENA_TRIBUTE_DEFS[3].palette, skinLit: "#F5D9C4", skinMid: "#D9B296", hair: "#7A4C2C", accent: "#5EC4D9" },
  },
  {
    ...ARENA_TRIBUTE_DEFS[5],
    landmarkId: "volcano_flee_4",
    anatomy: { ...ARENA_TRIBUTE_DEFS[5].anatomy, hairStyle: "kurt-classic-shag" },
    palette: { ...ARENA_TRIBUTE_DEFS[5].palette, skinLit: "#E3C1A4", skinMid: "#BF987A", hair: "#473B35", accent: "#8BE05C" },
  },
];
