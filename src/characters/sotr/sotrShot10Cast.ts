import { type CharacterDefinition } from "../system/types";

/**
 * Studio-native 2.5D CharacterRig definitions for Shot 10 (Abernathy Home Morning):
 *   - `YOUNG_HAYMITCH_HOME_RIG_DEF`: 16-year-old District 12 Haymitch in his patched
 *     charcoal shirt, worn suspenders, dark curly Seam hair, grey eyes, and laced boots
 *     (matching Visual Bible book canon and Winter Camp 2.5D rig proportions).
 *   - `D12_DAWN_MINER_DEFS`: Unique early-morning Seam coal miners trudging outside
 *     carrying metal lunchboxes.
 */
export const YOUNG_HAYMITCH_HOME_RIG_DEF: CharacterDefinition = {
  id: "beetee",
  landmarkId: "sotr_young_haymitch",
  shortLabel: "Haymitch (16)",
  name: "Young Haymitch Abernathy (District 12)",
  title: "Age 16 · Seam Home · Birthday Morning",
  summary:
    "Book-accurate 16-year-old Haymitch with swept dark curly Seam hair, grey eyes, patched charcoal cotton shirt, worn leather suspenders, and laced Seam boots.",
  scenes: ["clock"],
  defaultVariant: "home",
  proportions: {
    armOffsetX: 15.2,
    armWidth: 10.0,
    neckUsesSkin: true,
    friendlySmile: false,
  },
  variants: [
    {
      id: "home",
      label: "District 12 Home",
      actorHint: "Dark curly-haired Haymitch waking on his 16th birthday",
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
    hairStyle: "haymitch-locks",
    headgear: "none",
    facialMarks: "none",
    torsoStyle: "citizen-vest",
    accessories: [],
    aura: "none",
    eyeStyle: "connected-calm",
  },
  palette: {
    skinLit: "#FFE0BC",
    skinMid: "#E5B288",
    skinShadow: "#9E7058",
    suitLit: "#4A3E36", // dark worn suspenders/vest
    suitMid: "#302825",
    suitShadow: "#1B1718",
    accent: "#595D63", // patched charcoal cotton shirt
    accentDark: "#2E3136",
    capeLit: "#4A3E36",
    capeMid: "#302825",
    capeShadow: "#1B1718",
    belt: "#4F311D",
    buckle: "#C99A44",
    glove: "#E5B288",
    gloveDark: "#9E7058",
    boot: "#3D2618",
    bootDark: "#1C110B",
    hair: "#241B17",
    hairHighlight: "#6B5546",
    eyeWhite: "#FFFDF8",
    eyeIris: "#5D6B78",
    brow: "#221915",
    scar: "#7D4738",
    rimLight: "#FFE1A0",
    auraPrimary: "#FFE6A8",
    auraSecondary: "#E8A44A",
  },
};

export interface DawnMinerSpec {
  id: string;
  defIndex: number; // maps into existing DISTRICT_12_NPC_DEFS for full reuse
  startX: number;
  endX: number;
  y: number;
  scale: number;
  phaseOffset: number;
  lunchboxColor: string;
  helmetLamp?: boolean;
}

export const SHOT10_DAWN_MINERS: readonly DawnMinerSpec[] = [
  {
    id: "miner_far",
    defIndex: 2, // Olive District Worker
    startX: 256,
    endX: 16,
    y: 236,
    scale: 0.56,
    phaseOffset: 0.35,
    lunchboxColor: "#788591",
    helmetLamp: false,
  },
  {
    id: "miner_mid",
    defIndex: 0, // Seam Coal Miner
    startX: 28,
    endX: 254,
    y: 248,
    scale: 0.68,
    phaseOffset: 0.0,
    lunchboxColor: "#8C98A6",
    helmetLamp: true,
  },
  {
    id: "miner_woman",
    defIndex: 5, // District Elder / early shift worker
    startX: -12,
    endX: 214,
    y: 242,
    scale: 0.60,
    phaseOffset: 0.62,
    lunchboxColor: "#6B7682",
    helmetLamp: false,
  },
];
