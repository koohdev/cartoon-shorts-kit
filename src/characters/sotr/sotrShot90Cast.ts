import { type CharacterDefinition } from "../system/types";
import { YOUNG_HAYMITCH_HOME_RIG_DEF } from "./sotrShot10Cast";

/**
 * Shot 90 Finale Cast Definitions — Strictly unified CharacterRig anatomy:
 *   1. `OLDER_HAYMITCH_VICTORS_DEF` — 40-year-old grizzled dark-haired Haymitch (24 years after 50th Games)
 *   2. `KATNISS_REAPING_TV_DEF` — Young braided Katniss Everdeen in blue District 12 reaping dress
 *   3. `REAPING_SQUARE_NPC_DEFS` — 4 distinct rigged District 12 crowd NPCs (unique hair, skin, clothes & faces)
 *      appearing behind Katniss inside the flickering CRT TV broadcast (zero silhouettes or boxes!).
 */

export const OLDER_HAYMITCH_VICTORS_DEF: CharacterDefinition = {
  ...YOUNG_HAYMITCH_HOME_RIG_DEF,
  id: "beetee",
  landmarkId: "sotr_older_haymitch",
  shortLabel: "Older Haymitch",
  name: "Older Haymitch Abernathy (Age 40 · Victors' Village)",
  title: "District 12 Mentor · 24 Years Later",
  summary:
    "Grizzled dark-haired Haymitch twenty-four years after winning the 50th Games: silver-streaked Seam curls, weathered wool vest, weary grey eyes, and quiet resolve.",
  proportions: {
    armOffsetX: 16.0,
    armWidth: 10.6,
    neckUsesSkin: true,
    friendlySmile: false,
  },
  anatomy: {
    ...YOUNG_HAYMITCH_HOME_RIG_DEF.anatomy,
    hairStyle: "haymitch-locks",
    facialMarks: "brutus-beard",
    torsoStyle: "citizen-vest",
    eyeStyle: "connected-calm",
  },
  palette: {
    ...YOUNG_HAYMITCH_HOME_RIG_DEF.palette,
    skinLit: "#ECC29A",
    skinMid: "#CD9B76",
    skinShadow: "#7D5E52",
    suitLit: "#423D3B",
    suitMid: "#29272B",
    suitShadow: "#15161C",
    accent: "#B8AC92",
    accentDark: "#6E6352",
    belt: "#4A2C19",
    buckle: "#C9963A",
    hair: "#251E1C",
    hairHighlight: "#9EA7B3", // subtle mentor silver streaks at temples
    eyeIris: "#566875",
    brow: "#211917",
    rimLight: "#7ED0FF",
  },
};

export const KATNISS_REAPING_TV_DEF: CharacterDefinition = {
  id: "katniss",
  landmarkId: "sotr_katniss_reaping_tv",
  shortLabel: "Katniss (Reaping)",
  name: "Katniss Everdeen (74th Reaping Broadcast)",
  title: "District 12 Volunteer · Age 16",
  summary:
    "Young dark-braided Katniss Everdeen in her mother's pale blue reaping dress, raising her hand fiercely in District 12's square to volunteer for Prim.",
  scenes: ["clock"],
  defaultVariant: "reaping",
  proportions: { armOffsetX: 13.5, armWidth: 9.0, neckUsesSkin: true, friendlySmile: false },
  variants: [{ id: "reaping", label: "74th Reaping Dress" }],
  textures: { torso: "paper", cape: "wool", limbs: "paper", head: "paper", boots: "leather" },
  anatomy: {
    hasCape: false,
    ears: "round",
    handStyle: "gauntlet",
    footStyle: "boot",
    tailStyle: "none",
    hairStyle: "katniss-braid",
    headgear: "none",
    facialMarks: "none",
    torsoStyle: "citizen-shawl",
    accessories: [],
    aura: "none",
    eyeStyle: "connected-calm",
  },
  palette: {
    skinLit: "#F5D2B2",
    skinMid: "#DEB18C",
    skinShadow: "#996E54",
    suitLit: "#8FB6D9", // soft pale blue reaping dress
    suitMid: "#5D87AD",
    suitShadow: "#355370",
    accent: "#DCEBF7",
    accentDark: "#456482",
    capeLit: "#8FB6D9",
    capeMid: "#5D87AD",
    capeShadow: "#355370",
    belt: "#4D6D8C",
    buckle: "#DCEBF7",
    glove: "#DEB18C",
    gloveDark: "#996E54",
    boot: "#3B2B22",
    bootDark: "#1C130F",
    hair: "#1E1918",
    hairHighlight: "#544744",
    eyeWhite: "#F8FCFF",
    eyeIris: "#61727E",
    brow: "#1E1918",
    scar: "#7D4738",
    rimLight: "#BCE8FF",
    auraPrimary: "#9CE0FF",
    auraSecondary: "#4EA6D9",
  },
};

export interface ReapingCrowdMember {
  id: string;
  def: CharacterDefinition;
  x: number;
  y: number;
  scale: number;
  eyeState: "wide" | "terrified" | "neutral" | "squint";
  mouthShape: "ooh" | "small" | "closed" | "gasp";
  side: "left" | "right";
}

function makeReapingCitizen(
  id: string,
  shortLabel: string,
  hairStyle: CharacterDefinition["anatomy"]["hairStyle"],
  torsoStyle: CharacterDefinition["anatomy"]["torsoStyle"],
  skinLit: string,
  skinMid: string,
  suitLit: string,
  suitMid: string,
  accent: string,
  hair: string,
  hairHighlight: string,
  facialMarks: CharacterDefinition["anatomy"]["facialMarks"] = "none"
): CharacterDefinition {
  return {
    ...KATNISS_REAPING_TV_DEF,
    id: "peeta",
    landmarkId: id,
    shortLabel,
    name: `${shortLabel} (District 12 Crowd)`,
    anatomy: {
      ...KATNISS_REAPING_TV_DEF.anatomy,
      hairStyle,
      torsoStyle,
      facialMarks,
    },
    palette: {
      ...KATNISS_REAPING_TV_DEF.palette,
      skinLit,
      skinMid,
      skinShadow: "#694B3E",
      suitLit,
      suitMid,
      suitShadow: "#1E2228",
      accent,
      accentDark: "#242A32",
      glove: skinMid,
      hair,
      hairHighlight,
      brow: hair,
    },
  };
}

/** 4 distinct rigged District 12 crowd NPCs framing Katniss inside the TV broadcast. */
export const REAPING_SQUARE_NPC_DEFS: readonly ReapingCrowdMember[] = [
  {
    id: "tv_npc_prim_edge",
    def: makeReapingCitizen(
      "tv_npc_prim_edge",
      "Young Seam Girl",
      "cashmere-waves",
      "citizen-shawl",
      "#FCE1C7",
      "#E8C2A2",
      "#C9D4DE",
      "#96A6B5",
      "#ECE8DC",
      "#C9A35B",
      "#F0D594"
    ),
    x: -36,
    y: 12,
    scale: 0.44,
    eyeState: "terrified",
    mouthShape: "gasp",
    side: "right",
  },
  {
    id: "tv_npc_miner_left",
    def: makeReapingCitizen(
      "tv_npc_miner_left",
      "Seam Coal Miner",
      "brutus-buzz",
      "citizen-vest",
      "#D9AD8A",
      "#B88A68",
      "#5B5E63",
      "#3B3E44",
      "#8C7A68",
      "#3B2B23",
      "#6B5246",
      "brutus-beard"
    ),
    x: -60,
    y: 14,
    scale: 0.50,
    eyeState: "wide",
    mouthShape: "closed",
    side: "right",
  },
  {
    id: "tv_npc_merchant_right",
    def: makeReapingCitizen(
      "tv_npc_merchant_right",
      "Town Baker Woman",
      "mags-bun",
      "citizen-coat",
      "#EBC1A0",
      "#C99B78",
      "#785E54",
      "#523E37",
      "#D9C4AE",
      "#6B5B56",
      "#A89A94"
    ),
    x: 42,
    y: 14,
    scale: 0.48,
    eyeState: "wide",
    mouthShape: "ooh",
    side: "left",
  },
  {
    id: "tv_npc_boy_far_right",
    def: makeReapingCitizen(
      "tv_npc_boy_far_right",
      "District 12 Boy",
      "peeta-tousled",
      "citizen-vest",
      "#C28D6E",
      "#9B6B50",
      "#4E5E52",
      "#323F36",
      "#B5A88F",
      "#1E1614",
      "#4A3832"
    ),
    x: 66,
    y: 18,
    scale: 0.46,
    eyeState: "squint",
    mouthShape: "small",
    side: "left",
  },
];
