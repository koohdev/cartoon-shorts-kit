import { type CharacterDefinition } from "../system/types";

/**
 * Studio-native 2.5D CharacterRig cast definitions for Shot 14 (Back-Alley Trade):
 *   - `GRIZZLED_ALLEY_MINER_DEF`: Heavy-coated coal miner smiling broadly (`friendlySmile: true`)
 *     with tousled salt-and-pepper hair, weathered warm skin, slate overcoat & brass belt buckle.
 *   - `SHOT14_PASSERSBY`: Bustling background citizens reusing `DISTRICT_12_NPC_DEFS` with
 *     smooth walking strides, carrying woven vegetable baskets along the receding alley lane.
 *   - Young Haymitch reuses `YOUNG_HAYMITCH_HOME_RIG_DEF` directly from `sotrShot10Cast.ts`.
 */
export const GRIZZLED_ALLEY_MINER_DEF: CharacterDefinition = {
  id: "beetee",
  landmarkId: "sotr_grizzled_alley_miner",
  shortLabel: "Grizzled Miner",
  name: "Grizzled District 12 Miner",
  title: "Seam Buyer · Back-Alley Trade",
  summary:
    "Weathered District 12 coal miner in a heavy charcoal overcoat, wool scarf, and brass-buckled belt grinning wide as he tucks white liquor jugs beneath his lapels.",
  scenes: ["clock"],
  defaultVariant: "alley",
  proportions: {
    armOffsetX: 18.6,
    armWidth: 11.4,
    neckUsesSkin: true,
    friendlySmile: true,
  },
  variants: [
    {
      id: "alley",
      label: "Alley Coat",
      actorHint: "Heavy-coated coal miner grinning wide and laughing heartily",
    },
  ],
  textures: {
    torso: "wool",
    cape: "wool",
    limbs: "leather",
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
    skinLit: "#E7BA96",
    skinMid: "#C99672",
    skinShadow: "#7D5642",
    suitLit: "#3D4249",
    suitMid: "#292D34",
    suitShadow: "#14171D",
    accent: "#7C5A41", // warm oiled-leather scarf/trim
    accentDark: "#241914",
    capeLit: "#3D4249",
    capeMid: "#292D34",
    capeShadow: "#14171D",
    belt: "#3F2A1D",
    buckle: "#C89B4C",
    glove: "#8E7360",
    gloveDark: "#4B382C",
    boot: "#241A15",
    bootDark: "#0F0A08",
    hair: "#575559",
    hairHighlight: "#9E9EA4",
    eyeWhite: "#F5F1E8",
    eyeIris: "#4D555F",
    brow: "#474447",
    scar: "#5C4034",
    rimLight: "#FFD08A",
    auraPrimary: "#F5C06E",
    auraSecondary: "#A86E2E",
  },
};

export interface AlleyPasserbySpec {
  id: string;
  defIndex: number; // maps directly into DISTRICT_12_NPC_DEFS
  startX: number;
  endX: number;
  y: number;
  scale: number;
  strideSpeed: number;
  phaseOffset: number;
  basket: boolean;
  basketTint?: string;
}

export const SHOT14_PASSERSBY: readonly AlleyPasserbySpec[] = [
  {
    id: "far_merchant",
    defIndex: 3, // Town Merchant
    startX: 306,
    endX: 378,
    y: 256,
    scale: 0.34,
    strideSpeed: 0.72,
    phaseOffset: 0.12,
    basket: false,
  },
  {
    id: "far_youth",
    defIndex: 4, // Seam Youth
    startX: 368,
    endX: 298,
    y: 264,
    scale: 0.38,
    strideSpeed: 0.85,
    phaseOffset: 0.48,
    basket: true,
    basketTint: "#8D6841",
  },
  {
    id: "mid_woman",
    defIndex: 1, // Seam Woman
    startX: 162,
    endX: 274,
    y: 288,
    scale: 0.56,
    strideSpeed: 0.96,
    phaseOffset: 0.25,
    basket: true,
    basketTint: "#9E7548",
  },
  {
    id: "mid_worker",
    defIndex: 2, // District Worker
    startX: 526,
    endX: 432,
    y: 290,
    scale: 0.58,
    strideSpeed: 0.88,
    phaseOffset: 0.62,
    basket: true,
    basketTint: "#8A6640",
  },
  {
    id: "mid_elder",
    defIndex: 5, // District Elder
    startX: 320,
    endX: 236,
    y: 278,
    scale: 0.47,
    strideSpeed: 0.78,
    phaseOffset: 0.82,
    basket: false,
  },
  {
    id: "mid_miner",
    defIndex: 0, // Seam Coal Miner
    startX: 468,
    endX: 544,
    y: 282,
    scale: 0.51,
    strideSpeed: 0.82,
    phaseOffset: 0.08,
    basket: false,
  },
];
