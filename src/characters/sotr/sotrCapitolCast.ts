import { type CharacterDefinition } from "../system/types";

/**
 * Studio-native `CharacterRig` definitions for Shot 6 — Capitol Live Broadcast:
 * - President Coriolanus Snow (burgundy-black tailored double-breasted suit, white lapel rose, silver hair)
 * - Uniformed Capitol Broadcast Cameraman (slate-burgundy crew tunic, gold piping, comms headset)
 * - Wealthy Capitol Balcony Elites (opulent evening gowns/tuxedos in jewel & gold palettes)
 */
export const PRESIDENT_SNOW_RIG_DEF: CharacterDefinition = {
  id: "magneto",
  landmarkId: "capitol_snow",
  shortLabel: "President Snow",
  name: "President Coriolanus Snow",
  title: "President of Panem",
  summary: "Crisp burgundy-black double-breasted suit with iconic white lapel rose and swept silver hair.",
  scenes: ["clock"],
  defaultVariant: "broadcast",
  proportions: {
    armOffsetX: 19,
    armWidth: 10.4,
    neckUsesSkin: true,
    friendlySmile: false,
  },
  variants: [{ id: "broadcast", label: "Live Broadcast", actorHint: "President Snow" }],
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
    hairStyle: "silver-swept",
    headgear: "none",
    facialMarks: "none",
    torsoStyle: "capitol-snow-suit",
    accessories: [],
    aura: "none",
    eyeStyle: "connected-calm",
  },
  palette: {
    skinLit: "#F5DEC8",
    skinMid: "#E2C3A6",
    skinShadow: "#A6846E",
    suitLit: "#4A1C27",
    suitMid: "#2A1118",
    suitShadow: "#14080C",
    accent: "#D9A842",
    accentDark: "#4A3210",
    capeLit: "#4A1C27",
    capeMid: "#2A1118",
    capeShadow: "#14080C",
    belt: "#1C0D12",
    buckle: "#D9A842",
    glove: "#E2C3A6",
    gloveDark: "#A6846E",
    boot: "#1B1215",
    bootDark: "#0A0608",
    hair: "#E4E6EB",
    hairHighlight: "#FFFFFF",
    eyeWhite: "#F4F6FA",
    eyeIris: "#627A94",
    brow: "#C4C9D4",
    scar: "#8C6356",
    rimLight: "#FFE4A3",
    auraPrimary: "#FFE6A8",
    auraSecondary: "#B0822E",
  },
};

export const CAPITOL_CAMERAMAN_RIG_DEF: CharacterDefinition = {
  id: "beetee",
  landmarkId: "capitol_cameraman",
  shortLabel: "Capitol Cameraman",
  name: "Capitol Broadcast Cameraman",
  title: "Live TV Crew",
  summary: "Uniformed Capitol broadcast crew operator in slate-burgundy tunic with gold piping and comms headset.",
  scenes: ["clock"],
  defaultVariant: "crew",
  proportions: {
    armOffsetX: 18,
    armWidth: 9.8,
    neckUsesSkin: true,
    friendlySmile: false,
  },
  variants: [{ id: "crew", label: "TV Crew", actorHint: "Cameraman" }],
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
    hairStyle: "tech-crop",
    headgear: "none",
    facialMarks: "tech-headset",
    torsoStyle: "capitol-cameraman",
    accessories: [],
    aura: "none",
    eyeStyle: "connected-calm",
  },
  palette: {
    skinLit: "#F0CCA8",
    skinMid: "#D4AB84",
    skinShadow: "#8C6A54",
    suitLit: "#423447",
    suitMid: "#2A202E",
    suitShadow: "#140F17",
    accent: "#D9A842",
    accentDark: "#38280B",
    capeLit: "#423447",
    capeMid: "#2A202E",
    capeShadow: "#140F17",
    belt: "#1C1620",
    buckle: "#D9A842",
    glove: "#D4AB84",
    gloveDark: "#8C6A54",
    boot: "#1E1921",
    bootDark: "#0B090D",
    hair: "#241D24",
    hairHighlight: "#524652",
    eyeWhite: "#F2EFE8",
    eyeIris: "#4D5F70",
    brow: "#241D24",
    scar: "#6B4C42",
    rimLight: "#FFE2A6",
    auraPrimary: "#F5C452",
    auraSecondary: "#7A581B",
  },
};

function makeEliteDef(opts: {
  id: string;
  label: string;
  suitLit: string;
  suitMid: string;
  suitShadow: string;
  accent: string;
  hair: string;
  hairHighlight: string;
  hairStyle: CharacterDefinition["anatomy"]["hairStyle"];
  facialMarks?: CharacterDefinition["anatomy"]["facialMarks"];
  skinLit: string;
  skinMid: string;
  skinShadow: string;
  iris: string;
}): CharacterDefinition {
  return {
    id: "beetee",
    landmarkId: `capitol_elite_${opts.id}`,
    shortLabel: opts.label,
    name: opts.label,
    title: "Capitol Elite",
    summary: `Wealthy Capitol broadcast hall balcony spectator — ${opts.label}`,
    scenes: ["clock"],
    defaultVariant: "gala",
    proportions: { armOffsetX: 17.6, armWidth: 9.4, neckUsesSkin: true },
    variants: [{ id: "gala", label: "Gala", actorHint: opts.label }],
    textures: { torso: "wool", cape: "wool", limbs: "wool", head: "paper", boots: "leather" },
    anatomy: {
      hasCape: false,
      ears: "round",
      handStyle: "gauntlet",
      footStyle: "boot",
      tailStyle: "none",
      hairStyle: opts.hairStyle,
      headgear: "none",
      facialMarks: opts.facialMarks ?? "cinna-eyeliner",
      torsoStyle: "capitol-elite-gown",
      accessories: [],
      aura: "none",
      eyeStyle: "connected-calm",
    },
    palette: {
      skinLit: opts.skinLit,
      skinMid: opts.skinMid,
      skinShadow: opts.skinShadow,
      suitLit: opts.suitLit,
      suitMid: opts.suitMid,
      suitShadow: opts.suitShadow,
      accent: opts.accent,
      accentDark: "#38260B",
      capeLit: opts.suitLit,
      capeMid: opts.suitMid,
      capeShadow: opts.suitShadow,
      belt: "#2A1B14",
      buckle: opts.accent,
      glove: "#F4EDE2",
      gloveDark: "#BEB2A0",
      boot: "#1B1218",
      bootDark: "#0A070A",
      hair: opts.hair,
      hairHighlight: opts.hairHighlight,
      eyeWhite: "#F5F2EB",
      eyeIris: opts.iris,
      brow: opts.hair,
      scar: "#704E42",
      rimLight: "#FFE4A6",
      auraPrimary: "#F5C452",
      auraSecondary: "#7A581B",
    },
  };
}

/** 12 completely distinct wealthy Capitol spectators — one unique NPC per balcony seat. */
export const CAPITOL_ELITE_DEFS: CharacterDefinition[] = [
  makeEliteDef({
    id: "plum", label: "Plum Senator",
    suitLit: "#7D306E", suitMid: "#521C48", suitShadow: "#290D24", accent: "#F2C96B",
    hair: "#E09FC7", hairHighlight: "#FFD1EE", hairStyle: "cashmere-waves",
    skinLit: "#F7DFC8", skinMid: "#E6C0A2", skinShadow: "#A6826A", iris: "#5D4B7A",
  }),
  makeEliteDef({
    id: "emerald", label: "Emerald Sponsor",
    suitLit: "#2C7362", suitMid: "#1B4F43", suitShadow: "#0C2923", accent: "#F5C85C",
    hair: "#4CE0BE", hairHighlight: "#B2FFEE", hairStyle: "mags-bun",
    skinLit: "#F0D1B4", skinMid: "#D9AE8B", skinShadow: "#8C684E", iris: "#2D6B5E",
  }),
  makeEliteDef({
    id: "crimson", label: "Crimson Patron",
    suitLit: "#8C2634", suitMid: "#5C1620", suitShadow: "#30090F", accent: "#F7D47A",
    hair: "#E8C366", hairHighlight: "#FFF0BA", hairStyle: "finnick-waves", facialMarks: "beetee-goatee",
    skinLit: "#F7DFC8", skinMid: "#EBC8AA", skinShadow: "#A6846E", iris: "#695238",
  }),
  makeEliteDef({
    id: "obsidian", label: "Obsidian Magistrate",
    suitLit: "#3B324A", suitMid: "#221C2C", suitShadow: "#100D14", accent: "#E8B954",
    hair: "#B89EE8", hairHighlight: "#E4D6FF", hairStyle: "cinna-crop", facialMarks: "none",
    skinLit: "#D9AB86", skinMid: "#BA8A66", skinShadow: "#73503A", iris: "#6D5499",
  }),
  makeEliteDef({
    id: "coral", label: "Coral Heiress",
    suitLit: "#A64B4B", suitMid: "#702C2C", suitShadow: "#3A1414", accent: "#FFE18F",
    hair: "#FFA685", hairHighlight: "#FFD7C7", hairStyle: "johanna-bob",
    skinLit: "#FAE5D2", skinMid: "#ECC8AC", skinShadow: "#A8846A", iris: "#4E7870",
  }),
  makeEliteDef({
    id: "chartreuse", label: "Gilded Financier",
    suitLit: "#6E6828", suitMid: "#474216", suitShadow: "#24210A", accent: "#FFE594",
    hair: "#EDE8DC", hairHighlight: "#FFFFFF", hairStyle: "brutus-buzz", facialMarks: "brutus-beard",
    skinLit: "#EBBE9C", skinMid: "#CE9E7B", skinShadow: "#876148", iris: "#556E42",
  }),
  makeEliteDef({
    id: "sapphire", label: "Sapphire Guest",
    suitLit: "#2C4C82", suitMid: "#1C3259", suitShadow: "#0E1A30", accent: "#F0C86E",
    hair: "#91B5FF", hairHighlight: "#D1E0FF", hairStyle: "gloss-career", facialMarks: "none",
    skinLit: "#E5B996", skinMid: "#C99672", skinShadow: "#825C44", iris: "#2E548C",
  }),
  makeEliteDef({
    id: "orchid", label: "Orchid Socialite",
    suitLit: "#6B2D7A", suitMid: "#451A50", suitShadow: "#220B29", accent: "#F5D07A",
    hair: "#E87DD8", hairHighlight: "#FFC7F7", hairStyle: "wiress-wild",
    skinLit: "#F5DEC9", skinMid: "#DFB89A", skinShadow: "#9E785E", iris: "#7A3B70",
  }),
  makeEliteDef({
    id: "bronze", label: "Bronze Industrialist",
    suitLit: "#7A4826", suitMid: "#4F2C16", suitShadow: "#26140A", accent: "#F2C45E",
    hair: "#CC7042", hairHighlight: "#FFAD82", hairStyle: "peeta-tousled", facialMarks: "none",
    skinLit: "#F0CEB2", skinMid: "#D6AD8C", skinShadow: "#916B50", iris: "#5C4026",
  }),
  makeEliteDef({
    id: "peacock", label: "Peacock Producer",
    suitLit: "#205B70", suitMid: "#133B4A", suitShadow: "#081C24", accent: "#F7D06B",
    hair: "#6BE0E8", hairHighlight: "#C9FBFF", hairStyle: "enobaria-braids",
    skinLit: "#C99874", skinMid: "#A87756", skinShadow: "#69452E", iris: "#2B7A8C",
  }),
  makeEliteDef({
    id: "amber", label: "Amber Stylist",
    suitLit: "#8C6322", suitMid: "#5C3F12", suitShadow: "#2E1F07", accent: "#FFF0B8",
    hair: "#FFE066", hairHighlight: "#FFF7C9", hairStyle: "katniss-braid",
    skinLit: "#F7E2CE", skinMid: "#E6C2A3", skinShadow: "#A38166", iris: "#7A5E1E",
  }),
  makeEliteDef({
    id: "velvet", label: "Velvet Archivist",
    suitLit: "#592236", suitMid: "#381221", suitShadow: "#1C0810", accent: "#EBC060",
    hair: "#A3A8B8", hairHighlight: "#DCE0EB", hairStyle: "beetee-curls", facialMarks: "beetee-goatee",
    skinLit: "#ECC29E", skinMid: "#D1A17C", skinShadow: "#8C654A", iris: "#4B5263",
  }),
];
