import { type CharacterDefinition } from "../system/types";

/**
 * Studio-native 2.5D CharacterRig definition for Shot 13 (Hattie Meeny's Back-Shed).
 * Young Haymitch reuses `YOUNG_HAYMITCH_HOME_RIG_DEF` from `sotrShot10Cast.ts` and
 * passing Seam alley miners reuse `DISTRICT_12_NPC_DEFS` from `sotrDistrictNpcs.ts`.
 */
export const HATTIE_MEENY_RIG_DEF: CharacterDefinition = {
  id: "beetee",
  landmarkId: "sotr_hattie_meeny",
  shortLabel: "Hattie Meeny",
  name: "Hattie Meeny (District 12 Liquor Maker)",
  title: "Local Brewer · Back-Shed · District 12",
  summary:
    "Tough older District 12 liquor maker in rolled wool sleeves and a stained leather apron who hires young Haymitch to haul clear white liquor jugs through town.",
  scenes: ["clock"],
  defaultVariant: "shed",
  proportions: {
    armOffsetX: 19.6,
    armWidth: 10.2,
    neckUsesSkin: true,
    friendlySmile: false,
  },
  variants: [
    {
      id: "shed",
      label: "Timber Back-Shed",
      actorHint: "Hardened older brewer hammering wooden corks into glass moonshine jugs",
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
    hairStyle: "mags-bun",
    headgear: "none",
    facialMarks: "none",
    torsoStyle: "citizen-vest",
    accessories: [],
    aura: "none",
    eyeStyle: "connected-calm",
  },
  palette: {
    skinLit: "#F0C9A4",
    skinMid: "#D4A37C",
    skinShadow: "#8C634C",
    suitLit: "#594131",
    suitMid: "#3E2C20",
    suitShadow: "#241812",
    accent: "#A89B86",
    accentDark: "#6E6353",
    capeLit: "#594131",
    capeMid: "#3E2C20",
    capeShadow: "#241812",
    belt: "#362014",
    buckle: "#B89048",
    glove: "#D4A37C",
    gloveDark: "#8C634C",
    boot: "#2C1D14",
    bootDark: "#140D09",
    hair: "#4E433E",
    hairHighlight: "#A8A49E",
    eyeWhite: "#F4F0E6",
    eyeIris: "#565B5E",
    brow: "#423934",
    scar: "#70483A",
    rimLight: "#FFD796",
    auraPrimary: "#FFE099",
    auraSecondary: "#D98A3A",
  },
};

export interface AlleyMinerSpec {
  id: string;
  defIndex: number;
  startX: number;
  endX: number;
  y: number;
  scale: number;
  facing: -1 | 1;
  phaseOffset: number;
}

export const SHOT13_ALLEY_MINERS: readonly AlleyMinerSpec[] = [
  {
    id: "alley_miner_win",
    defIndex: 0,
    startX: 254,
    endX: 406,
    y: 186,
    scale: 0.56,
    facing: 1,
    phaseOffset: 0.1,
  },
  {
    id: "alley_miner_door",
    defIndex: 2,
    startX: 556,
    endX: 514,
    y: 274,
    scale: 0.64,
    facing: -1,
    phaseOffset: 0.55,
  },
];
