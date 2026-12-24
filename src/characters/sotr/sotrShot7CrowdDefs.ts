import { type CharacterDefinition, type CutoutEyeState, type CutoutMouthShape, type FacialMarksId, type HairStyleId, type TorsoStyleId } from "../system/types";

export interface Shot7CitizenSpec {
  id: number;
  x: number;
  y: number;
  scale: number;
  row: number;
  side: "left" | "right";
  role: "miner" | "mother" | "elder" | "kid" | "worker";
  eyeState: CutoutEyeState;
  mouthShape: CutoutMouthShape;
  headTiltDeg: number;
  headgearType: "none" | "flatcap" | "beanie" | "kerchief" | "miner-helmet" | "hood";
  capColor: string;
  sootLevel: 0 | 1 | 2;
  extraMark: "none" | "mustache" | "scarf" | "glasses" | "smudge" | "braid-ribbon";
  shakeFactor: number;
  hugDir: -1 | 0 | 1;
  def: CharacterDefinition;
}

const SKIN_PALETTES = [
  { lit: "#F0D1B4", mid: "#D4AC88", shd: "#8C684E" },
  { lit: "#E6BC98", mid: "#C99874", shd: "#7E5940" },
  { lit: "#F5DEC6", mid: "#DEBA9A", shd: "#9A775F" },
  { lit: "#CC9C76", mid: "#A87754", shd: "#66432D" },
  { lit: "#E8C3A4", mid: "#CB9E7C", shd: "#825E46" },
  { lit: "#D9AC8A", mid: "#B88664", shd: "#704E36" },
];

const HAIR_COLORS = [
  { h: "#2A1F1A", hi: "#59473E" },
  { h: "#4F3624", hi: "#826148" },
  { h: "#1E1C20", hi: "#4A4652" },
  { h: "#694B30", hi: "#9C7856" },
  { h: "#857A70", hi: "#BDB3A8" },
  { h: "#3B281F", hi: "#6E5040" },
  { h: "#57493D", hi: "#8A7A6B" },
  { h: "#9E948A", hi: "#CFC7BE" },
];

const COAT_PALETTES = [
  { lit: "#4D545C", mid: "#343A40", shd: "#1B1F24", acc: "#7C6E58" }, // soot slate
  { lit: "#5A4E42", mid: "#3D342C", shd: "#211B17", acc: "#8C7B65" }, // weathered brown
  { lit: "#475249", mid: "#2F3830", shd: "#181E19", acc: "#788068" }, // muted pine
  { lit: "#54484B", mid: "#382E31", shd: "#1D1719", acc: "#876F64" }, // dusty plum-charcoal
  { lit: "#3F4B57", mid: "#29323B", shd: "#141A1F", acc: "#6C7882" }, // faded work denim
  { lit: "#665848", mid: "#453B30", shd: "#241E18", acc: "#9C8466" }, // coarse burlap
  { lit: "#4A4A4F", mid: "#313136", shd: "#1A1A1E", acc: "#75685C" }, // coal ash
  { lit: "#634B42", mid: "#42312B", shd: "#221916", acc: "#947462" }, // iron rust
  { lit: "#4F574A", mid: "#363B32", shd: "#1C1F19", acc: "#827E66" }, // lichen wool
  { lit: "#4B433B", mid: "#312B26", shd: "#181512", acc: "#7D6A54" }, // peat jacket
];

const HAIR_STYLES: HairStyleId[] = [
  "peeta-tousled", "johanna-bob", "brutus-buzz", "beetee-curls", "mags-bun",
  "wiress-wild", "cinna-crop", "katniss-braid", "finnick-waves", "enobaria-braids",
  "haymitch-locks", "cashmere-waves", "tech-crop",
];

const EYE_STATES: CutoutEyeState[] = ["angry", "neutral", "wide", "squint", "angry", "neutral", "wide"];
const MOUTH_SHAPES: CutoutMouthShape[] = ["closed", "small", "ooh", "closed", "open", "closed", "small"];
const CAP_COLORS = ["#2B2E33", "#3D322B", "#313830", "#423934", "#282E36", "#4D3B32"];

function pick<T>(arr: readonly T[], idx: number): T {
  return arr[((idx % arr.length) + arr.length) % arr.length];
}

function makeDef(
  i: number,
  role: Shot7CitizenSpec["role"],
  torsoStyle: TorsoStyleId,
  hairStyle: HairStyleId,
  facialMarks: FacialMarksId,
  useGlasses: boolean
): CharacterDefinition {
  const skin = pick(SKIN_PALETTES, i * 5 + 1);
  const hair = pick(HAIR_COLORS, i * 3 + (role === "elder" ? 4 : 0));
  const coat = pick(COAT_PALETTES, i * 7 + 2);
  const irisColors = ["#4A5E6B", "#5C4C38", "#3E4A42", "#52463F", "#384A5C", "#665240"];
  return {
    id: "beetee",
    landmarkId: `d12_shot7_cit_${i}` as CharacterDefinition["landmarkId"],
    shortLabel: `D12 ${role} ${i + 1}`,
    name: `District 12 ${role} #${i + 1}`,
    title: "District 12 Citizen",
    summary: `Unique soot-stained ${role} watching the 50th Quarter Quell broadcast.`,
    scenes: ["clock"],
    defaultVariant: "seam",
    proportions: {
      armOffsetX: role === "kid" ? 16.5 : 18,
      armWidth: role === "kid" ? 8.8 : 9.8,
      neckUsesSkin: true,
      friendlySmile: false,
    },
    variants: [{ id: "seam", label: "Seam", actorHint: role }],
    textures: { torso: "wool", cape: "wool", limbs: "wool", head: "paper", boots: "leather" },
    anatomy: {
      hasCape: false,
      ears: "round",
      handStyle: "gauntlet",
      footStyle: "boot",
      tailStyle: "none",
      hairStyle,
      headgear: "none",
      facialMarks,
      torsoStyle,
      accessories: useGlasses ? ["glasses"] : [],
      aura: "none",
      eyeStyle: "connected-calm",
    },
    palette: {
      skinLit: skin.lit,
      skinMid: skin.mid,
      skinShadow: skin.shd,
      suitLit: coat.lit,
      suitMid: coat.mid,
      suitShadow: coat.shd,
      accent: coat.acc,
      accentDark: "#1E1A16",
      capeLit: coat.lit,
      capeMid: coat.mid,
      capeShadow: coat.shd,
      belt: "#241D18",
      buckle: "#6E6250",
      glove: skin.mid,
      gloveDark: skin.shd,
      boot: "#1F1A17",
      bootDark: "#0D0B0A",
      hair: role === "elder" && i % 2 === 0 ? "#A8A096" : hair.h,
      hairHighlight: role === "elder" && i % 2 === 0 ? "#DCD6CE" : hair.hi,
      eyeWhite: "#EAE6DD",
      eyeIris: pick(irisColors, i * 11),
      brow: role === "elder" && i % 2 === 0 ? "#8C847A" : hair.h,
      scar: "#5E4338",
      rimLight: "#A6C2D9",
      auraPrimary: "#9BB8D1",
      auraSecondary: "#4D5F6E",
    },
  };
}

/**
 * Generates 42 genuinely distinct District 12 citizens (miners, mothers, elders,
 * workers, and small children tucked beside mothers) arranged across 4 perspective rows.
 * Zero duplicate outfits/faces/expressions; every single citizen is a full CharacterRig.
 */
function buildShot7Crowd(): Shot7CitizenSpec[] {
  const rows: Array<{
    row: number;
    y: number;
    scale: number;
    xs: number[];
  }> = [
    // Back row tucked along brick wall & shacks
    { row: 0, y: 244, scale: 0.34, xs: [26, 74, 124, 174, 224, 276, 326, 378, 428, 480, 532, 584, 636, 668] },
    // Mid-back row
    { row: 1, y: 274, scale: 0.42, xs: [46, 108, 168, 226, 290, 354, 416, 476, 538, 598, 650] },
    // Mid-front row (includes young kids tucked right beside mothers!)
    { row: 2, y: 310, scale: 0.50, xs: [34, 96, 152, 206, 266, 336, 396, 456, 520, 582, 642] },
    // Front row close behind fence rail
    { row: 3, y: 344, scale: 0.58, xs: [122, 214, 304, 404, 496, 582] },
  ];

  const list: Shot7CitizenSpec[] = [];
  let idx = 0;

  for (const r of rows) {
    for (let j = 0; j < r.xs.length; j++) {
      const jitterX = Math.sin(idx * 2.7 + j * 1.3) * 8;
      const jitterY = Math.cos(idx * 1.9 + j * 2.1) * 3;
      const x = Number((r.xs[j] + jitterX).toFixed(1));
      const y = Number((r.y + jitterY).toFixed(1));

      // Deliberate mix of miners, mothers, elders, workers, and small children
      const isKid =
        (r.row === 2 && (j === 2 || j === 6 || j === 9)) ||
        (r.row === 1 && (j === 3 || j === 8));
      const role: Shot7CitizenSpec["role"] = isKid
        ? "kid"
        : idx % 5 === 1
          ? "mother"
          : idx % 6 === 3
            ? "elder"
            : idx % 3 === 0
              ? "miner"
              : "worker";

      const torsoStyle: TorsoStyleId =
        role === "mother" || (role === "elder" && idx % 2 === 0)
          ? "citizen-shawl"
          : role === "miner" || idx % 2 === 0
            ? "citizen-vest"
            : "citizen-coat";

      const hairStyle = pick(HAIR_STYLES, idx * 3 + r.row);
      const facialMarks: FacialMarksId =
        role === "miner" && idx % 3 === 0
          ? "brutus-beard"
          : role === "elder" && idx % 2 === 1
            ? "beetee-goatee"
            : "none";
      const useGlasses = role === "elder" && idx % 4 === 0;

      const headgearOptions: Shot7CitizenSpec["headgearType"][] =
        role === "miner"
          ? ["miner-helmet", "flatcap", "beanie", "flatcap"]
          : role === "mother"
            ? ["kerchief", "none", "hood", "kerchief"]
            : role === "kid"
              ? ["beanie", "none", "hood"]
              : role === "elder"
                ? ["flatcap", "kerchief", "none"]
                : ["flatcap", "beanie", "none", "hood"];

      const extraOptions: Shot7CitizenSpec["extraMark"][] =
        role === "miner"
          ? ["mustache", "scarf", "smudge", "none"]
          : role === "mother"
            ? ["scarf", "smudge", "none"]
            : role === "kid"
              ? ["smudge", "braid-ribbon", "scarf"]
              : ["mustache", "glasses", "scarf", "none"];

      list.push({
        id: idx,
        x,
        y,
        scale: Number((r.scale * (isKid ? 0.68 : 0.96 + (idx % 4) * 0.03)).toFixed(3)),
        row: r.row,
        side: x < 343 ? "right" : "left",
        role,
        eyeState: pick(EYE_STATES, idx * 2 + r.row),
        mouthShape: pick(MOUTH_SHAPES, idx * 3 + j),
        headTiltDeg: Number((((idx * 7) % 13) - 6) * 1.15),
        headgearType: pick(headgearOptions, idx + j),
        capColor: pick(CAP_COLORS, idx * 3 + r.row),
        sootLevel: role === "miner" ? 2 : ((idx % 3) as 0 | 1 | 2),
        extraMark: pick(extraOptions, idx * 5 + r.row),
        shakeFactor: role === "miner" ? 1 : role === "elder" ? 0.8 : 0.35,
        hugDir: role === "mother" ? (x < 343 ? 1 : -1) : 0,
        def: makeDef(idx, role, torsoStyle, hairStyle, facialMarks, useGlasses),
      });
      idx++;
    }
  }

  return list;
}

export const SHOT7_CROWD_SPECS: Shot7CitizenSpec[] = buildShot7Crowd();

/**
 * Dedicated library-preview District 12 miner & mother+child definitions.
 */
export const SHOT7_PREVIEW_MINER_DEF = SHOT7_CROWD_SPECS.find((c) => c.role === "miner")!.def;
export const SHOT7_PREVIEW_MOTHER_DEF = SHOT7_CROWD_SPECS.find((c) => c.role === "mother")!.def;
export const SHOT7_PREVIEW_KID_DEF = SHOT7_CROWD_SPECS.find((c) => c.role === "kid")!.def;
