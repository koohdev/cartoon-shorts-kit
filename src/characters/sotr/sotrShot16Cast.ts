import { type CharacterDefinition } from "../system/types";

/**
 * Studio-native 2.5D Doomstyle CharacterRig definitions for Shot 16 (Covey Wooden Porch)
 * and reused in Shot 17 (Lenore Dove walking to the reaping square).
 *
 * Book canon:
 *  - Lenore Dove Baird: flowing dark hair, bright emerald-indigo patchwork Covey dress,
 *    warm fierce spirit, worn red accordion.
 *  - Two Covey cousins (Clerk Carmine & Tam Amber inspired): emerald-ochre & indigo-rust
 *    folk vests/shawls, dark waves, strumming worn acoustic guitars.
 */
export const LENORE_DOVE_RIG_DEF: CharacterDefinition = {
  id: "katniss",
  landmarkId: "sotr_lenore_dove",
  shortLabel: "Lenore Dove",
  name: "Lenore Dove Baird (Covey)",
  title: "District 12 · Covey Musician",
  summary:
    "Fierce, bright-spirited Covey singer with flowing dark wavy hair, emerald-and-indigo patchwork dress, colorful ribbons, and a worn red accordion.",
  scenes: ["clock"],
  defaultVariant: "covey",
  proportions: {
    armOffsetX: 15.6,
    armWidth: 9.6,
    neckUsesSkin: true,
    friendlySmile: true,
  },
  variants: [
    {
      id: "covey",
      label: "Patchwork Covey Dress",
      actorHint: "Lenore Dove singing with her red accordion on the Covey porch",
    },
  ],
  textures: {
    torso: "wool",
    cape: "wool",
    limbs: "wool",
    head: "paper",
    boots: "leather",
  },
  anatomy: {
    hasCape: false,
    ears: "round",
    handStyle: "gauntlet",
    footStyle: "boot",
    tailStyle: "none",
    hairStyle: "cashmere-waves",
    headgear: "none",
    facialMarks: "none",
    torsoStyle: "citizen-shawl",
    accessories: [],
    aura: "none",
    eyeStyle: "connected-calm",
  },
  palette: {
    skinLit: "#FFE0C0",
    skinMid: "#E6B288",
    skinShadow: "#9E6E58",
    suitLit: "#1E8F7A", // bright emerald Covey patchwork
    suitMid: "#1E4C7A", // deep indigo patchwork base
    suitShadow: "#142440",
    accent: "#E06D3E", // marigold/terracotta woven shawl & trim
    accentDark: "#5A2B18",
    capeLit: "#1E8F7A",
    capeMid: "#1E4C7A",
    capeShadow: "#142440",
    belt: "#6E2E2B", // crimson sash ribbon belt
    buckle: "#E8B94A",
    glove: "#E6B288",
    gloveDark: "#9E6E58",
    boot: "#402618",
    bootDark: "#1D110A",
    hair: "#1F1718", // rich dark flowing Covey hair
    hairHighlight: "#5C4340",
    eyeWhite: "#FFFDF8",
    eyeIris: "#4D6659",
    brow: "#1D1514",
    scar: "#804A3C",
    rimLight: "#FFE099",
    auraPrimary: "#FFD36E",
    auraSecondary: "#24A68E",
  },
};

export const COVEY_COUSIN_A_RIG_DEF: CharacterDefinition = {
  id: "beetee",
  landmarkId: "sotr_covey_cousin_a",
  shortLabel: "Covey Guitarist",
  name: "Covey Cousin (Lead Guitar)",
  title: "District 12 · The Covey Band",
  summary:
    "Smiling Covey fiddler-guitarist in a bright ochre-and-emerald folk vest, dark tousled hair, rolled cream sleeves, and worn sunburst acoustic guitar.",
  scenes: ["clock"],
  defaultVariant: "porch",
  proportions: {
    armOffsetX: 16.4,
    armWidth: 9.8,
    neckUsesSkin: true,
    friendlySmile: true,
  },
  variants: [
    {
      id: "porch",
      label: "Porch Jam",
      actorHint: "Covey cousin strumming sunburst acoustic guitar",
    },
  ],
  textures: {
    torso: "wool",
    cape: "wool",
    limbs: "wool",
    head: "paper",
    boots: "leather",
  },
  anatomy: {
    hasCape: false,
    ears: "round",
    handStyle: "gauntlet",
    footStyle: "boot",
    tailStyle: "none",
    hairStyle: "finnick-waves",
    headgear: "none",
    facialMarks: "none",
    torsoStyle: "citizen-vest",
    accessories: [],
    aura: "none",
    eyeStyle: "connected-calm",
  },
  palette: {
    skinLit: "#FFDDB8",
    skinMid: "#E2AE84",
    skinShadow: "#966850",
    suitLit: "#C98932", // warm marigold-ochre folk vest
    suitMid: "#8B541B",
    suitShadow: "#4A2A0E",
    accent: "#1F7866", // teal-emerald collar & shirt trim
    accentDark: "#123C34",
    capeLit: "#C98932",
    capeMid: "#8B541B",
    capeShadow: "#4A2A0E",
    belt: "#4A2C19",
    buckle: "#E0B454",
    glove: "#E2AE84",
    gloveDark: "#966850",
    boot: "#362216",
    bootDark: "#190F0A",
    hair: "#2A1F1B",
    hairHighlight: "#694F42",
    eyeWhite: "#FFFDF8",
    eyeIris: "#5A4E40",
    brow: "#241916",
    scar: "#7D4838",
    rimLight: "#FFE099",
    auraPrimary: "#FFD26E",
    auraSecondary: "#D97B29",
  },
};

export const COVEY_COUSIN_B_RIG_DEF: CharacterDefinition = {
  id: "beetee",
  landmarkId: "sotr_covey_cousin_b",
  shortLabel: "Covey Singer",
  name: "Covey Cousin (Rhythm Guitar)",
  title: "District 12 · The Covey Band",
  summary:
    "Lively Covey rhythm guitarist wearing a deep plum-indigo coat with scarlet neckerchief, dark curly hair, and weathered cedar acoustic guitar.",
  scenes: ["clock"],
  defaultVariant: "porch",
  proportions: {
    armOffsetX: 16.8,
    armWidth: 9.8,
    neckUsesSkin: true,
    friendlySmile: true,
  },
  variants: [
    {
      id: "porch",
      label: "Porch Jam",
      actorHint: "Covey cousin strumming cedar acoustic guitar and clapping",
    },
  ],
  textures: {
    torso: "wool",
    cape: "wool",
    limbs: "wool",
    head: "paper",
    boots: "leather",
  },
  anatomy: {
    hasCape: false,
    ears: "round",
    handStyle: "gauntlet",
    footStyle: "boot",
    tailStyle: "none",
    hairStyle: "peeta-tousled",
    headgear: "none",
    facialMarks: "none",
    torsoStyle: "citizen-coat",
    accessories: [],
    aura: "none",
    eyeStyle: "connected-calm",
  },
  palette: {
    skinLit: "#F5CEAB",
    skinMid: "#D8A680",
    skinShadow: "#8E624A",
    suitLit: "#4E3A6E", // deep plum-indigo Covey coat
    suitMid: "#34264C",
    suitShadow: "#1B142A",
    accent: "#B83B32", // worn crimson scarf accent
    accentDark: "#541A16",
    capeLit: "#4E3A6E",
    capeMid: "#34264C",
    capeShadow: "#1B142A",
    belt: "#402618",
    buckle: "#D9A844",
    glove: "#D8A680",
    gloveDark: "#8E624A",
    boot: "#2F1E16",
    bootDark: "#150D09",
    hair: "#211916",
    hairHighlight: "#57433B",
    eyeWhite: "#FFFDF8",
    eyeIris: "#4D5D66",
    brow: "#1E1614",
    scar: "#704236",
    rimLight: "#FFD894",
    auraPrimary: "#FFD26E",
    auraSecondary: "#8B58B8",
  },
};
