import {
  type CharacterDefinition,
  type CharacterPalette,
  type TributeCharacterId,
} from "./types";

const BASE_WETSUIT_PALETTE: Omit<
  CharacterPalette,
  "skinLit" | "skinMid" | "skinShadow" | "hair" | "hairHighlight" | "eyeIris" | "brow"
> = {
  suitLit: "#3D4C5E",
  suitMid: "#222C3A",
  suitShadow: "#131924",
  accent: "#728EA6",
  accentDark: "#384A5E",
  capeLit: "#293342",
  capeMid: "#19202B",
  capeShadow: "#0E131A",
  belt: "#2A303B",
  buckle: "#C8B074",
  glove: "#232B38",
  gloveDark: "#141A24",
  boot: "#222936",
  bootDark: "#131822",
  eyeWhite: "#F7F6F1",
  scar: "#9C5B54",
  rimLight: "#FFE2A6",
  auraPrimary: "#8CE0FF",
  auraSecondary: "#FFF0B8",
};

function makeTribute(
  spec: {
    id: TributeCharacterId;
    shortLabel: string;
    name: string;
    title: string;
    summary: string;
    hairStyle: CharacterDefinition["anatomy"]["hairStyle"];
    facialMarks?: CharacterDefinition["anatomy"]["facialMarks"];
    torsoStyle: CharacterDefinition["anatomy"]["torsoStyle"];
    accessories?: CharacterDefinition["anatomy"]["accessories"];
    hasCape?: boolean;
    proportions?: CharacterDefinition["proportions"];
    skin: [string, string, string];
    hair: [string, string];
    eyeIris: string;
    brow?: string;
    paletteOverride?: Partial<CharacterPalette>;
    chariotVariant: CharacterDefinition["variants"][number];
  }
): CharacterDefinition {
  return {
    id: spec.id,
    landmarkId: `tribute_${spec.id}`,
    shortLabel: spec.shortLabel,
    name: spec.name,
    title: spec.title,
    summary: spec.summary,
    scenes: ["clock"],
    defaultVariant: "arena",
    proportions: {
      armOffsetX: 17.8,
      armWidth: 9.8,
      neckUsesSkin: true,
      friendlySmile: false,
      ...(spec.proportions ?? {}),
    },
    variants: [
      {
        id: "arena",
        label: "Arena Suit",
        actorHint: "75th Quarter Quell neoprene wetsuit",
      },
      spec.chariotVariant,
    ],
    textures: {
      torso: "leather",
      cape: "wool",
      limbs: "leather",
      head: "paper",
      boots: "leather",
    },
    anatomy: {
      hasCape: spec.hasCape ?? false,
      ears: "round",
      handStyle: "gauntlet",
      footStyle: "boot",
      tailStyle: "none",
      hairStyle: spec.hairStyle,
      headgear: "none",
      facialMarks: spec.facialMarks ?? "none",
      torsoStyle: spec.torsoStyle,
      accessories: spec.accessories ?? [],
      aura: "none",
      eyeStyle: "connected-calm",
    },
    palette: {
      ...BASE_WETSUIT_PALETTE,
      skinLit: spec.skin[0],
      skinMid: spec.skin[1],
      skinShadow: spec.skin[2],
      hair: spec.hair[0],
      hairHighlight: spec.hair[1],
      eyeIris: spec.eyeIris,
      brow: spec.brow ?? spec.hair[0],
      ...(spec.paletteOverride ?? {}),
    },
  };
}

/**
 * Full named victor cast of the 75th Hunger Games (Catching Fire / 3rd Quarter Quell):
 * All 11 major arena tributes rendered in their iconic Quarter Quell technical wetsuits
 * plus bespoke Capitol Chariot / Interview alternate outfits.
 */
export const TRIBUTE_ROSTER: Record<TributeCharacterId, CharacterDefinition> = {
  katniss: makeTribute({
    id: "katniss",
    shortLabel: "Katniss",
    name: "Katniss Everdeen",
    title: "District 12 · The Mockingjay",
    summary:
      "District 12 archer with her signature chestnut side braid, dark charcoal-navy Quarter Quell wetsuit, quiver strap, and golden Mockingjay pin.",
    hairStyle: "katniss-braid",
    torsoStyle: "tribute-wetsuit-quiver",
    proportions: { armOffsetX: 17.2, armWidth: 9.4 },
    skin: ["#FAD5B4", "#EBC09C", "#CC9A7B"],
    hair: ["#36241B", "#634433"],
    eyeIris: "#5E6E78",
    paletteOverride: {
      accent: "#7EA6BA",
      buckle: "#E8BC4A",
      glove: "#EBC09C",
      gloveDark: "#C49574",
    },
    chariotVariant: {
      id: "mockingjay",
      label: "Mockingjay",
      actorHint: "Cinna's feathered charcoal interview gown",
      torsoStyle: "tribute-mockingjay",
      palettePatch: {
        suitLit: "#3D404A",
        suitMid: "#22242B",
        suitShadow: "#101218",
        accent: "#E8BC4A",
        belt: "#1B1E26",
        buckle: "#F5CF64",
      },
    },
  }),

  peeta: makeTribute({
    id: "peeta",
    shortLabel: "Peeta",
    name: "Peeta Mellark",
    title: "District 12 · The Boy with the Bread",
    summary:
      "Steady District 12 victor with tousled sandy-blond hair and warm blue eyes in his matching charcoal-blue Quarter Quell arena wetsuit.",
    hairStyle: "peeta-tousled",
    torsoStyle: "tribute-wetsuit",
    proportions: { armOffsetX: 18.6, armWidth: 10.6, friendlySmile: true },
    skin: ["#FCD8B8", "#EDC29E", "#CF9F7D"],
    hair: ["#C79B58", "#F0D18D"],
    eyeIris: "#4D82B5",
    brow: "#96723E",
    paletteOverride: {
      accent: "#708DA3",
      glove: "#EDC29E",
      gloveDark: "#C79B7A",
    },
    chariotVariant: {
      id: "chariot",
      label: "Capitol Suit",
      actorHint: "High-collar black & ember interview suit",
      torsoStyle: "tribute-chariot-formal",
      palettePatch: {
        suitLit: "#363842",
        suitMid: "#1E2028",
        suitShadow: "#11131A",
        accent: "#F0843C",
        buckle: "#F5B856",
      },
    },
  }),

  finnick: makeTribute({
    id: "finnick",
    shortLabel: "Finnick",
    name: "Finnick Odair",
    title: "District 4 · Master of the Trident",
    summary:
      "Sun-bronzed District 4 champion with tousled golden-bronze surfer waves, sea-green eyes, aqua-trimmed arena wetsuit, and knotted net sash.",
    hairStyle: "finnick-waves",
    torsoStyle: "tribute-wetsuit-net",
    proportions: { armOffsetX: 19, armWidth: 10.6, friendlySmile: true },
    skin: ["#F2BF94", "#DC9E6F", "#B5784E"],
    hair: ["#9C6A38", "#DBA665"],
    eyeIris: "#3EA38D",
    brow: "#7A522B",
    paletteOverride: {
      suitLit: "#3B5969",
      suitMid: "#213644",
      suitShadow: "#12202B",
      accent: "#55B8B4",
      buckle: "#E8BA54",
      glove: "#DC9E6F",
      gloveDark: "#B37A50",
    },
    chariotVariant: {
      id: "chariot",
      label: "Gold Net",
      actorHint: "District 4 gilded net & pearl chariot look",
      torsoStyle: "tribute-chariot-gold",
      palettePatch: {
        suitLit: "#E8BE63",
        suitMid: "#B8842B",
        suitShadow: "#734D14",
        accent: "#F8F3E4",
        belt: "#8C6323",
        buckle: "#FFF0B3",
      },
    },
  }),

  johanna: makeTribute({
    id: "johanna",
    shortLabel: "Johanna",
    name: "Johanna Mason",
    title: "District 7 · Fierce Axe Victor",
    summary:
      "Sharp-tongued District 7 lumber victor with a choppy dark auburn-espresso bob, intense gaze, and pine-piped Quarter Quell wetsuit.",
    hairStyle: "johanna-bob",
    torsoStyle: "tribute-wetsuit",
    proportions: { armOffsetX: 17.2, armWidth: 9.4 },
    skin: ["#F9D7BE", "#E8C0A2", "#C4977A"],
    hair: ["#3D1E19", "#783B2E"],
    eyeIris: "#5E5245",
    paletteOverride: {
      accent: "#5B9E6E",
      buckle: "#C99848",
      glove: "#E8C0A2",
      gloveDark: "#BD9478",
    },
    chariotVariant: {
      id: "chariot",
      label: "Forest Gown",
      actorHint: "District 7 bark & emerald leaf chariot dress",
      torsoStyle: "tribute-chariot-formal",
      palettePatch: {
        suitLit: "#59412C",
        suitMid: "#3B281B",
        suitShadow: "#21160F",
        accent: "#60AD55",
        buckle: "#D9A844",
      },
    },
  }),

  beetee: makeTribute({
    id: "beetee",
    shortLabel: "Beetee",
    name: "Beetee Latier",
    title: "District 3 · Electronics Mastermind",
    summary:
      "Brilliant District 3 strategist wearing wire-rim glasses, short salt-and-pepper curls, neat goatee, and a brass wire-spool bandolier over his arena suit.",
    hairStyle: "beetee-curls",
    facialMarks: "beetee-goatee",
    torsoStyle: "tribute-wetsuit-wire",
    accessories: ["glasses"],
    proportions: { armOffsetX: 18, armWidth: 10, friendlySmile: true },
    skin: ["#B57B54", "#8C583A", "#5C3623"],
    hair: ["#2A2628", "#7A7A82"],
    eyeIris: "#422B1E",
    paletteOverride: {
      accent: "#E0AF48",
      buckle: "#F0C85E",
      glove: "#8C583A",
      gloveDark: "#633D27",
    },
    chariotVariant: {
      id: "chariot",
      label: "Circuit Suit",
      actorHint: "District 3 glowing circuit-board formal wear",
      torsoStyle: "tribute-chariot-formal",
      palettePatch: {
        suitLit: "#36404F",
        suitMid: "#1F2633",
        suitShadow: "#111621",
        accent: "#58E0FF",
        buckle: "#F0C85E",
      },
    },
  }),

  wiress: makeTribute({
    id: "wiress",
    shortLabel: "Wiress",
    name: "Wiress",
    title: "District 3 · Clock Arena Decoder",
    summary:
      "Perceptive District 3 victor who cracked the 12-hour Clock arena ('Tick tock!'), with wild silver-streaked auburn curls and copper-trimmed wetsuit.",
    hairStyle: "wiress-wild",
    torsoStyle: "tribute-wetsuit-wire",
    proportions: { armOffsetX: 16.8, armWidth: 9.2 },
    skin: ["#FCE0C8", "#ECC6A8", "#C79C82"],
    hair: ["#754B3C", "#C9C4C0"],
    eyeIris: "#648599",
    paletteOverride: {
      accent: "#C98D59",
      buckle: "#D9B277",
      glove: "#ECC6A8",
      gloveDark: "#C29B80",
    },
    chariotVariant: {
      id: "chariot",
      label: "Silver Coil",
      actorHint: "District 3 wired metallic interview tunic",
      torsoStyle: "tribute-chariot-formal",
      palettePatch: {
        suitLit: "#6E7685",
        suitMid: "#434A59",
        suitShadow: "#262B36",
        accent: "#E3B868",
        buckle: "#F0D28A",
      },
    },
  }),

  mags: makeTribute({
    id: "mags",
    shortLabel: "Mags",
    name: "Mags Flanagan",
    title: "District 4 · Elder Mentor",
    summary:
      "Beloved 80-year-old District 4 mentor who volunteered for Annie, styled with a gentle silver hair bun, warm smile, and sea-trimmed wetsuit.",
    hairStyle: "mags-bun",
    torsoStyle: "tribute-wetsuit-net",
    proportions: { armOffsetX: 16.8, armWidth: 9.4, friendlySmile: true },
    skin: ["#F7D9C1", "#E3BEA0", "#BD967A"],
    hair: ["#D4DBE6", "#F7FAFF"],
    eyeIris: "#5D879E",
    brow: "#B8C2D1",
    paletteOverride: {
      suitLit: "#425B6B",
      suitMid: "#263845",
      suitShadow: "#14202B",
      accent: "#7CC2C7",
      glove: "#E3BEA0",
      gloveDark: "#BA9579",
    },
    chariotVariant: {
      id: "chariot",
      label: "Nautical Robe",
      actorHint: "Classic District 4 sea-blue & pearl shawl",
      torsoStyle: "tribute-chariot-formal",
      palettePatch: {
        suitLit: "#4A7D91",
        suitMid: "#2B5366",
        suitShadow: "#183342",
        accent: "#F2EFE6",
        buckle: "#E8D29B",
      },
    },
  }),

  brutus: makeTribute({
    id: "brutus",
    shortLabel: "Brutus",
    name: "Brutus",
    title: "District 2 · Career Champion",
    summary:
      "Towering District 2 Career powerhouse with a dark military buzz cut, thick rugged beard, broad shoulders, and reinforced crimson-piped arena suit.",
    hairStyle: "brutus-buzz",
    facialMarks: "brutus-beard",
    torsoStyle: "tribute-wetsuit-career",
    proportions: { armOffsetX: 21, armWidth: 12 },
    skin: ["#F2C4A0", "#D9A47E", "#B07C5B"],
    hair: ["#29201D", "#52423B"],
    eyeIris: "#4D453E",
    paletteOverride: {
      suitLit: "#3B404D",
      suitMid: "#20242E",
      suitShadow: "#11141C",
      accent: "#C24646",
      buckle: "#D9A441",
      glove: "#D9A47E",
      gloveDark: "#AD7B5B",
    },
    chariotVariant: {
      id: "chariot",
      label: "D2 Armor",
      actorHint: "District 2 crimson & obsidian Career armor",
      torsoStyle: "tribute-chariot-armor",
      palettePatch: {
        suitLit: "#9E2B32",
        suitMid: "#661920",
        suitShadow: "#360C12",
        accent: "#D9A844",
        buckle: "#F0C85E",
      },
    },
  }),

  enobaria: makeTribute({
    id: "enobaria",
    shortLabel: "Enobaria",
    name: "Enobaria",
    title: "District 2 · Career Assassin",
    summary:
      "Formidable District 2 victor famous for her sharpened gold-inlaid teeth, sleek braided hair crown, and gold-ribbed Career combat wetsuit.",
    hairStyle: "enobaria-braids",
    facialMarks: "enobaria-fangs",
    torsoStyle: "tribute-wetsuit-career",
    proportions: { armOffsetX: 18, armWidth: 9.8 },
    skin: ["#9E6342", "#75442B", "#4A2919"],
    hair: ["#171316", "#3D323A"],
    eyeIris: "#3B2418",
    paletteOverride: {
      accent: "#E3B244",
      buckle: "#F5CB5C",
      glove: "#75442B",
      gloveDark: "#4E2C1B",
    },
    chariotVariant: {
      id: "chariot",
      label: "Gold Armor",
      actorHint: "District 2 fierce gunmetal & gold armor",
      torsoStyle: "tribute-chariot-armor",
      palettePatch: {
        suitLit: "#575B66",
        suitMid: "#2F333D",
        suitShadow: "#181B24",
        accent: "#F2C34E",
        buckle: "#FFE078",
      },
    },
  }),

  gloss: makeTribute({
    id: "gloss",
    shortLabel: "Gloss",
    name: "Gloss",
    title: "District 1 · Luxury Career Victor",
    summary:
      "Broad-shouldered District 1 Career victor with sculpted golden-blond hair, icy-blue eyes, and pearl-and-gold trimmed arena wetsuit.",
    hairStyle: "gloss-career",
    torsoStyle: "tribute-wetsuit-career",
    proportions: { armOffsetX: 20.2, armWidth: 11.4 },
    skin: ["#FAD4B4", "#E6B893", "#C2916D"],
    hair: ["#D9B25B", "#FFF0B3"],
    eyeIris: "#4F95C9",
    brow: "#A8843D",
    paletteOverride: {
      accent: "#E8D7A0",
      buckle: "#F5D26B",
      glove: "#E6B893",
      gloveDark: "#BD916E",
    },
    chariotVariant: {
      id: "chariot",
      label: "Luxury White",
      actorHint: "District 1 ivory & gold Capitol formal tunic",
      torsoStyle: "tribute-chariot-gold",
      palettePatch: {
        suitLit: "#F5F2EB",
        suitMid: "#D4CEC2",
        suitShadow: "#969085",
        accent: "#E3B644",
        belt: "#B88A2E",
        buckle: "#FFE382",
      },
    },
  }),

  cashmere: makeTribute({
    id: "cashmere",
    shortLabel: "Cashmere",
    name: "Cashmere",
    title: "District 1 · Luxury Career Victor",
    summary:
      "Gloss's lethal District 1 sister with cascading platinum-blonde waves, cool gaze, and champagne-trimmed Quarter Quell arena suit.",
    hairStyle: "cashmere-waves",
    torsoStyle: "tribute-wetsuit-career",
    proportions: { armOffsetX: 17.2, armWidth: 9.4 },
    skin: ["#FCE0C8", "#ECC5A8", "#C79C82"],
    hair: ["#E6D29E", "#FFF9E0"],
    eyeIris: "#5695BA",
    brow: "#B59F6E",
    paletteOverride: {
      accent: "#F0D59C",
      buckle: "#F7DC88",
      glove: "#ECC5A8",
      gloveDark: "#C29B80",
    },
    chariotVariant: {
      id: "chariot",
      label: "Silk Gown",
      actorHint: "District 1 shimmering pearl & champagne gown",
      torsoStyle: "tribute-chariot-gold",
      palettePatch: {
        suitLit: "#FAF5EA",
        suitMid: "#E3D6BF",
        suitShadow: "#ADA08B",
        accent: "#F0C862",
        belt: "#C9A149",
        buckle: "#FFF2B5",
      },
    },
  }),
};
