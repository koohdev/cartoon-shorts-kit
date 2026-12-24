import { type CharacterDefinition } from "../system/types";

/**
 * Studio-native Doomstyle `CharacterRig` definitions for District 12 reaping square NPCs.
 * Every citizen reuses our exact paper-cutout anatomy, SVG wool/leather/paper textures,
 * capsule arms with attached mitten hands, expressive connected eyes, rounded boots,
 * and distinct Seam / Town hairstyles & muted District 12 palettes.
 */
function makeCitizenDef(opts: {
  id: string;
  label: string;
  skinLit: string;
  skinMid: string;
  skinShadow: string;
  suitLit: string;
  suitMid: string;
  suitShadow: string;
  accent: string;
  hair: string;
  hairHighlight: string;
  hairStyle: CharacterDefinition["anatomy"]["hairStyle"];
  torsoStyle: CharacterDefinition["anatomy"]["torsoStyle"];
}): CharacterDefinition {
  return {
    id: "beetee",
    landmarkId: `d12_${opts.id}`,
    shortLabel: opts.label,
    name: opts.label,
    title: "District 12 Citizen",
    summary: `District 12 reaping square NPC — ${opts.label}`,
    scenes: ["clock"],
    defaultVariant: "reaping",
    proportions: {
      armOffsetX: 17.5,
      armWidth: 9.6,
      neckUsesSkin: true,
      friendlySmile: false,
    },
    variants: [{ id: "reaping", label: "Reaping", actorHint: opts.label }],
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
      hairStyle: opts.hairStyle,
      headgear: "none",
      facialMarks: "none",
      torsoStyle: opts.torsoStyle,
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
      accentDark: "#24201C",
      capeLit: opts.suitLit,
      capeMid: opts.suitMid,
      capeShadow: opts.suitShadow,
      belt: "#3A281E",
      buckle: "#9E845A",
      glove: opts.skinMid,
      gloveDark: opts.skinShadow,
      boot: "#261E1A",
      bootDark: "#120E0D",
      hair: opts.hair,
      hairHighlight: opts.hairHighlight,
      eyeWhite: "#F2EFE8",
      eyeIris: "#4A5866",
      brow: opts.hair,
      scar: "#5C4036",
      rimLight: "#A6B4C4",
      auraPrimary: "#D9B87A",
      auraSecondary: "#8C6F42",
    },
  };
}

export const DISTRICT_12_NPC_DEFS: CharacterDefinition[] = [
  makeCitizenDef({
    id: "miner_slate",
    label: "Seam Coal Miner",
    skinLit: "#F0C5A2",
    skinMid: "#D4A37E",
    skinShadow: "#8A6350",
    suitLit: "#506170",
    suitMid: "#36434F",
    suitShadow: "#1D262E",
    accent: "#9E9588",
    hair: "#211B19",
    hairHighlight: "#524640",
    hairStyle: "peeta-tousled",
    torsoStyle: "citizen-coat",
  }),
  makeCitizenDef({
    id: "seam_woman",
    label: "Seam Woman",
    skinLit: "#F5CEB0",
    skinMid: "#DBAE8B",
    skinShadow: "#8E6A58",
    suitLit: "#6E5247",
    suitMid: "#4F3A33",
    suitShadow: "#2A1E1B",
    accent: "#C4B49C",
    hair: "#2B201C",
    hairHighlight: "#634B40",
    hairStyle: "johanna-bob",
    torsoStyle: "citizen-shawl",
  }),
  makeCitizenDef({
    id: "olive_worker",
    label: "District Worker",
    skinLit: "#E6B896",
    skinMid: "#C99874",
    skinShadow: "#7E5B48",
    suitLit: "#58634E",
    suitMid: "#3F4738",
    suitShadow: "#22261F",
    accent: "#B8A689",
    hair: "#3B2B20",
    hairHighlight: "#705642",
    hairStyle: "brutus-buzz",
    torsoStyle: "citizen-vest",
  }),
  makeCitizenDef({
    id: "town_merchant",
    label: "Town Merchant",
    skinLit: "#F7D9BC",
    skinMid: "#E0BA9B",
    skinShadow: "#967460",
    suitLit: "#6B5E50",
    suitMid: "#4A4138",
    suitShadow: "#26221D",
    accent: "#C9B080",
    hair: "#594A3E",
    hairHighlight: "#8A7765",
    hairStyle: "beetee-curls",
    torsoStyle: "citizen-coat",
  }),
  makeCitizenDef({
    id: "seam_girl",
    label: "Seam Youth",
    skinLit: "#F2C8A8",
    skinMid: "#D6A785",
    skinShadow: "#876252",
    suitLit: "#4E5766",
    suitMid: "#343B47",
    suitShadow: "#1A1E26",
    accent: "#BFA69A",
    hair: "#1F1918",
    hairHighlight: "#4D413D",
    hairStyle: "mags-bun",
    torsoStyle: "citizen-shawl",
  }),
  makeCitizenDef({
    id: "elder_seam",
    label: "District Elder",
    skinLit: "#EBC09D",
    skinMid: "#CCA07E",
    skinShadow: "#82604F",
    suitLit: "#595452",
    suitMid: "#3D3938",
    suitShadow: "#201E1D",
    accent: "#B0A99F",
    hair: "#6E7075",
    hairHighlight: "#A3A6AB",
    hairStyle: "wiress-wild",
    torsoStyle: "citizen-vest",
  }),
];
