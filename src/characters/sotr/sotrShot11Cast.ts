import { type CharacterDefinition } from "../system/types";

/**
 * Studio-native 2.5D CharacterRig definitions for Shot 11 (Abernathy Seam Kitchen):
 *   - `MA_ABERNATHY_RIG_DEF`: Warm, hardworking Seam mother in a russet wool dress,
 *     flour-dusted apron shawl, dark brown hair bun, warm laughing face.
 *   - `SID_ABERNATHY_RIG_DEF`: Ten-year-old little brother Sid with tousled dark Seam
 *     hair, patched knit vest/shirt, bright energetic grin, smaller child rig scale.
 *   - Reuses `YOUNG_HAYMITCH_HOME_RIG_DEF` from `sotrShot10Cast.ts` for 16-year-old
 *     dark-curly-haired Haymitch so character continuity across Shots 10 & 11 is exact!
 */
export const MA_ABERNATHY_RIG_DEF: CharacterDefinition = {
  id: "beetee",
  landmarkId: "sotr_ma_abernathy",
  shortLabel: "Ma Abernathy",
  name: "Ma Abernathy (Haymitch's Mother)",
  title: "District 12 · Seam Kitchen",
  summary:
    "Resilient, warm-hearted mother of Haymitch and Sid dressed in a patched russet wool dress, knit shawl, and flour-dusted kitchen apron with her dark hair pulled up in a tidy bun.",
  scenes: ["clock"],
  defaultVariant: "kitchen",
  proportions: {
    armOffsetX: 19.6,
    armWidth: 10.2,
    neckUsesSkin: true,
    friendlySmile: true,
  },
  variants: [
    {
      id: "kitchen",
      label: "Hearth & Apron",
      actorHint: "Ma stirring steaming oats over the brick hearth",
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
    torsoStyle: "citizen-shawl",
    accessories: [],
    aura: "none",
    eyeStyle: "connected-calm",
  },
  palette: {
    skinLit: "#FFE0C2",
    skinMid: "#E6B48C",
    skinShadow: "#A07058",
    suitLit: "#8B513E", // warm russet wool dress
    suitMid: "#613629",
    suitShadow: "#351D17",
    accent: "#EDE3CF", // warm cream flour-dusted apron / shawl
    accentDark: "#5A4738",
    capeLit: "#8B513E",
    capeMid: "#613629",
    capeShadow: "#351D17",
    belt: "#543726",
    buckle: "#B9945C",
    glove: "#E6B48C",
    gloveDark: "#A07058",
    boot: "#3A241A",
    bootDark: "#1B110D",
    hair: "#36251C",
    hairHighlight: "#7D5B46",
    eyeWhite: "#FFFDF7",
    eyeIris: "#56636F",
    brow: "#2D1E16",
    scar: "#7F4A3B",
    rimLight: "#FFD285",
    auraPrimary: "#FFB85C",
    auraSecondary: "#E07A2E",
  },
};

export const SID_ABERNATHY_RIG_DEF: CharacterDefinition = {
  id: "beetee",
  landmarkId: "sotr_sid_abernathy",
  shortLabel: "Sid (10)",
  name: "Sid Abernathy (Younger Brother)",
  title: "Age 10 · District 12 · Seam Home",
  summary:
    "Ten-year-old Sid Abernathy with tousled dark curly Seam hair, patched slate-olive wool vest over an oatmeal shirt, bright eyes, and boundless birthday-morning energy.",
  scenes: ["clock"],
  defaultVariant: "birthday",
  proportions: {
    armOffsetX: 15.0,
    armWidth: 9.6,
    neckUsesSkin: true,
    friendlySmile: true,
  },
  variants: [
    {
      id: "birthday",
      label: "Birthday Morning",
      actorHint: "Sid hopping excitedly waving a small birthday biscuit",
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
    torsoStyle: "citizen-vest",
    accessories: [],
    aura: "none",
    eyeStyle: "connected-calm",
  },
  palette: {
    skinLit: "#FFE3C4",
    skinMid: "#E8B78E",
    skinShadow: "#A17158",
    suitLit: "#5E6E58", // patched olive-moss knit vest
    suitMid: "#3F4B3B",
    suitShadow: "#222920",
    accent: "#DED2B9", // faded cream hand-me-down shirt
    accentDark: "#5E5242",
    capeLit: "#5E6E58",
    capeMid: "#3F4B3B",
    capeShadow: "#222920",
    belt: "#543622",
    buckle: "#C49746",
    glove: "#E8B78E",
    gloveDark: "#A17158",
    boot: "#432919",
    bootDark: "#1E120B",
    hair: "#251C17",
    hairHighlight: "#6E5747",
    eyeWhite: "#FFFDF8",
    eyeIris: "#5E6B78",
    brow: "#211814",
    scar: "#7D4738",
    rimLight: "#FFE2A6",
    auraPrimary: "#FFD97D",
    auraSecondary: "#E39B3B",
  },
};
