import { type CharacterDefinition } from "../system/types";

/**
 * Studio-native 2.5D Doomstyle `CharacterRig` definitions for Shot 12's
 * soot-covered coal miner rescue crew at District 12 Shaft 4.
 * Every worker uses our exact paper-cutout anatomy, wool/leather textures,
 * capsule arms with attached mitten hands, expressive connected eyes, and boots.
 */
function makeMinerDef(opts: {
  id: string;
  label: string;
  summary: string;
  skinLit: string;
  skinMid: string;
  skinShadow: string;
  suitLit: string;
  suitMid: string;
  suitShadow: string;
  hair: string;
  hairHighlight: string;
  hairStyle: CharacterDefinition["anatomy"]["hairStyle"];
  torsoStyle: CharacterDefinition["anatomy"]["torsoStyle"];
  facialMarks: CharacterDefinition["anatomy"]["facialMarks"];
}): CharacterDefinition {
  return {
    id: "beetee",
    landmarkId: `sotr_${opts.id}`,
    shortLabel: opts.label,
    name: opts.label,
    title: "District 12 Coal Miner",
    summary: opts.summary,
    scenes: ["clock"],
    defaultVariant: "flashback",
    proportions: {
      armOffsetX: 18.0,
      armWidth: 9.8,
      neckUsesSkin: true,
      friendlySmile: false,
    },
    variants: [{ id: "flashback", label: "Mine Fire", actorHint: opts.label }],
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
      facialMarks: opts.facialMarks,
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
      accent: "#6E5A44",
      accentDark: "#1C1714",
      capeLit: opts.suitLit,
      capeMid: opts.suitMid,
      capeShadow: opts.suitShadow,
      belt: "#2A2018",
      buckle: "#8C744F",
      glove: "#292624",
      gloveDark: "#121010",
      boot: "#1F1B1A",
      bootDark: "#0E0C0C",
      hair: opts.hair,
      hairHighlight: opts.hairHighlight,
      eyeWhite: "#EDEAE0",
      eyeIris: "#3E4A56",
      brow: opts.hair,
      scar: "#362C29",
      rimLight: "#FF9F4D",
      auraPrimary: "#FF842C",
      auraSecondary: "#7A2A10",
    },
  };
}

export const SOOT_MINER_RESCUER_A_DEF = makeMinerDef({
  id: "soot_miner_rescuer_a",
  label: "Soot Miner Rescuer",
  summary:
    "Heavy soot-covered District 12 miner in charred slate work coat hauling an injured teammate clear of the burning Shaft 4 portal.",
  skinLit: "#BA9274",
  skinMid: "#947059",
  skinShadow: "#523D32",
  suitLit: "#3D444C",
  suitMid: "#282D34",
  suitShadow: "#14181E",
  hair: "#1A1615",
  hairHighlight: "#473E3A",
  hairStyle: "brutus-buzz",
  torsoStyle: "citizen-coat",
  facialMarks: "none",
});

export const SOOT_MINER_RESCUER_B_DEF = makeMinerDef({
  id: "soot_miner_rescuer_b",
  label: "Coughing Seam Miner",
  summary:
    "Ash-streaked District 12 coal worker in worn olive vest and heavy leather belt staggering through mud while waving uphill families back.",
  skinLit: "#C29B7C",
  skinMid: "#9C775E",
  skinShadow: "#574135",
  suitLit: "#4E5246",
  suitMid: "#363830",
  suitShadow: "#1C1E1A",
  hair: "#241D1A",
  hairHighlight: "#544740",
  hairStyle: "peeta-tousled",
  torsoStyle: "citizen-vest",
  facialMarks: "none",
});

export const INJURED_MINER_DEF = makeMinerDef({
  id: "injured_coal_miner",
  label: "Injured Coal Miner",
  summary:
    "Exhausted soot-blackened miner with ash-dusted denim coveralls being dragged safely from the roaring coal mine fire across mud puddles.",
  skinLit: "#AD876C",
  skinMid: "#876550",
  skinShadow: "#4A372D",
  suitLit: "#454A54",
  suitMid: "#2D3138",
  suitShadow: "#171A20",
  hair: "#1E1917",
  hairHighlight: "#4A403C",
  hairStyle: "beetee-curls",
  torsoStyle: "citizen-coat",
  facialMarks: "none",
});
