import { CHARACTER_ROSTER, CLOCK_CHARACTER_LIST } from "../characters/system";
import { type TributeCharacterId } from "../characters/system/types";
import { CLOCK_LANDMARKS, type ClockLandmarkId } from "./clockLandmarks";

export const CAMP_EXTRA_OBJECT_IDS = [
  "camp_signpost",
  "camp_snowshoes",
  "camp_rack",
  "camp_snowman",
  "camp_sled",
  "camp_ice_chest",
  "camp_chopping_axe",
  "camp_log_bench",
  "camp_cooking_kit",
  "camp_telescope",
] as const;

export type CampExtraObjectId = (typeof CAMP_EXTRA_OBJECT_IDS)[number];

export interface CampExtraObjectMeta {
  id: CampExtraObjectId;
  shortLabel: string;
  layer: "back" | "front";
}

export const CAMP_EXTRA_OBJECT_LIST: CampExtraObjectMeta[] = [
  { id: "camp_signpost", shortLabel: "Signpost", layer: "back" },
  { id: "camp_snowshoes", shortLabel: "Snowshoes", layer: "back" },
  { id: "camp_rack", shortLabel: "Gear Rack", layer: "back" },
  { id: "camp_snowman", shortLabel: "Snowman", layer: "back" },
  { id: "camp_sled", shortLabel: "Cargo Sled", layer: "back" },
  { id: "camp_ice_chest", shortLabel: "Travel Chest", layer: "back" },
  { id: "camp_chopping_axe", shortLabel: "Camp Axe", layer: "front" },
  { id: "camp_log_bench", shortLabel: "Log Bench", layer: "front" },
  { id: "camp_cooking_kit", shortLabel: "Hearth Meal", layer: "front" },
  { id: "camp_telescope", shortLabel: "Telescope", layer: "front" },
];

export type CampLandmarkId =
  | "campfire"
  | "caravan"
  | "tents"
  | "traveler"
  | "magneto"
  | "beast"
  | "nightcrawler"
  | "supplies"
  | CampExtraObjectId
  | "citadel_timeline"
  | "citadel_kang"
  | "citadel_surfer"
  | "citadel_desk"
  | "citadel_statues"
  | "citadel_orrery"
  | "citadel_hearth"
  | "sea_hdri"
  | "sea_waves"
  | `tribute_${TributeCharacterId}`
  | ClockLandmarkId;

export interface CampLandmarkInfo {
  id: CampLandmarkId;
  title: string;
  category: string;
  summary: string;
}

export function createDefaultCampObjects(): Record<CampExtraObjectId, boolean> {
  return {
    camp_signpost: true,
    camp_snowshoes: true,
    camp_rack: true,
    camp_snowman: true,
    camp_sled: true,
    camp_ice_chest: true,
    camp_chopping_axe: true,
    camp_log_bench: true,
    camp_cooking_kit: true,
    camp_telescope: true,
  };
}

export const CAMP_LANDMARKS: Record<CampLandmarkId, CampLandmarkInfo> = {
  campfire: {
    id: "campfire",
    title: "Hearth & Cast-Iron Cauldron",
    category: "Central Camp",
    summary:
      "A stone-ringed wood fire under a wrought-iron tripod keeps evening stew simmering while melting a warm clearing across the snow.",
  },
  caravan: {
    id: "caravan",
    title: "Crimson Sunburst Caravan",
    category: "Living Quarters",
    summary:
      "Hand-painted crimson timber wagon with forest-green shutters, golden sunburst door, icicle-trimmed arched roof, stove chimney, and spoked wheels.",
  },
  tents: {
    id: "tents",
    title: "Patched Canvas Tents",
    category: "Shelter",
    summary:
      "Mended khaki canvas tents linked by festive pennant bunting, glowing wrought-iron lanterns, and snow-draped ridge peaks.",
  },
  traveler: {
    id: "traveler",
    title: CHARACTER_ROSTER.doom.name,
    category: CHARACTER_ROSTER.doom.title,
    summary: CHARACTER_ROSTER.doom.summary,
  },
  magneto: {
    id: "magneto",
    title: CHARACTER_ROSTER.magneto.name,
    category: CHARACTER_ROSTER.magneto.title,
    summary: CHARACTER_ROSTER.magneto.summary,
  },
  beast: {
    id: "beast",
    title: CHARACTER_ROSTER.beast.name,
    category: CHARACTER_ROSTER.beast.title,
    summary: CHARACTER_ROSTER.beast.summary,
  },
  nightcrawler: {
    id: "nightcrawler",
    title: CHARACTER_ROSTER.nightcrawler.name,
    category: CHARACTER_ROSTER.nightcrawler.title,
    summary: CHARACTER_ROSTER.nightcrawler.summary,
  },
  supplies: {
    id: "supplies",
    title: "Winter Provisions",
    category: "Storage",
    summary:
      "Iron-hooped oak barrel, braced timber supply crates dusted with snow, cinched burlap grain sacks, and stacked split firewood.",
  },
  camp_signpost: {
    id: "camp_signpost",
    title: "Weathered Alpine Trail Signpost",
    category: "Wayfinding",
    summary:
      "Snow-capped timber trail marker pointing toward Doomstadt and the upper alpine pass, tied with a fluttering crimson expedition ribbon.",
  },
  camp_snowshoes: {
    id: "camp_snowshoes",
    title: "Ashwood Snowshoes & Trekking Staff",
    category: "Expedition Gear",
    summary:
      "Steam-bent ashwood snowshoes laced with criss-cross rawhide webbing resting alongside a brass-tipped pine trekking staff under the lantern glow.",
  },
  camp_rack: {
    id: "camp_rack",
    title: "Timber Pelt & Cloak Drying Rack",
    category: "Camp Craft",
    summary:
      "Lashed birch A-frame stand airing a thick woolen cloak, winter fur pelt, and coiled mountaineering rope beside the warm hearth drift.",
  },
  camp_snowman: {
    id: "camp_snowman",
    title: "Sentry Snowman",
    category: "Camp Companion",
    summary:
      "Hand-packed winter sentry dressed in a knit cap and crimson-and-gold striped scarf, catching warm orange firelight along its left curve.",
  },
  camp_sled: {
    id: "camp_sled",
    title: "Expedition Cargo Toboggan Sled",
    category: "Winter Transport",
    summary:
      "Curled-prow wooden cargo sled fitted with iron runner rails, carrying a strapped canvas bedroll, leather pack, and coiled tow rope.",
  },
  camp_ice_chest: {
    id: "camp_ice_chest",
    title: "Iron-Bound Travel Chest & Storm Lantern",
    category: "Expedition Storage",
    summary:
      "Domed oak-and-iron steamer trunk banked in fresh snow beside the caravan shafts, topped with a glowing brass storm lantern.",
  },
  camp_chopping_axe: {
    id: "camp_chopping_axe",
    title: "Forged Camp Axe & Birch Block",
    category: "Camp Tools",
    summary:
      "Hand-forged steel woodcutter's hatchet driven deep into a snow-dusted birch chopping block, surrounded by fresh split kindling.",
  },
  camp_log_bench: {
    id: "camp_log_bench",
    title: "Hewn Log Bench & Wool Blanket",
    category: "Fireside Seating",
    summary:
      "Split-timber bench anchored on notched chocks, draped with a folded crimson-and-pine plaid blanket and a steaming camp mug.",
  },
  camp_cooking_kit: {
    id: "camp_cooking_kit",
    title: "Hearthside Skillet & Provisions Basket",
    category: "Camp Kitchen",
    summary:
      "Seasoned cast-iron skillet, carved wooden stew ladle, woven wicker bread basket, and firelit tin mugs arranged along the warm hearth stones.",
  },
  camp_telescope: {
    id: "camp_telescope",
    title: "Brass Stargazing Telescope & Star Chart",
    category: "Observatory",
    summary:
      "Antique brass refractor mounted on a splayed mahogany tripod aimed at the winter moon, paired with an unrolled parchment sky chart and brass compass.",
  },
  citadel_timeline: {
    id: "citadel_timeline",
    title: "The Sacred Timeline",
    category: "End of Time",
    summary:
      "A luminous cosmic ring of braided realities encircling the Citadel windows, fracturing into branching multiverse tendrils whenever the threshold is crossed.",
  },
  citadel_kang: {
    id: "citadel_kang",
    title: CHARACTER_ROSTER.kang.name,
    category: CHARACTER_ROSTER.kang.title,
    summary: CHARACTER_ROSTER.kang.summary,
  },
  citadel_surfer: {
    id: "citadel_surfer",
    title: CHARACTER_ROSTER.surfer.name,
    category: CHARACTER_ROSTER.surfer.title,
    summary: CHARACTER_ROSTER.surfer.summary,
  },
  citadel_desk: {
    id: "citadel_desk",
    title: "Threshold Desk & TemPad",
    category: "Citadel Centerpiece",
    summary:
      "Carved obsidian-and-brass desk cluttered with TVA script pages, a glowing holographic Wrist TemPad, golden hourglass, chalice, and a half-eaten green apple.",
  },
  citadel_statues: {
    id: "citadel_statues",
    title: "Shattered Time-Keepers Statue",
    category: "Obsidian Relic",
    summary:
      "A fractured three-headed monument of the mythic Time-Keepers fused back together with glowing molten gold kintsugi veins.",
  },
  citadel_orrery: {
    id: "citadel_orrery",
    title: "Temporal Armillary & Chronometer",
    category: "Citadel Instrument",
    summary:
      "Interlocking gilded brass rings orbiting a radiant chrono-core beside the Citadel's wall-mounted gearwork clock.",
  },
  citadel_hearth: {
    id: "citadel_hearth",
    title: "Kintsugi Obsidian Hearth",
    category: "Citadel Chamber",
    summary:
      "A carved black-stone fireplace mended with golden seams, casting warm amber candlelight across the ancient gothic library shelves.",
  },
  sea_hdri: {
    id: "sea_hdri",
    title: "Afternoon Earth HDRI Sky & GLSL Ocean",
    category: "Earth Ocean",
    summary:
      "Bright sunlit Earth afternoon equirectangular HDRI sky dome with drifting cumulus clouds and custom GLSL turquoise reflective ocean waves.",
  },
  sea_waves: {
    id: "sea_waves",
    title: "Cartoon-Kit 2.5D Ocean Surf Wave",
    category: "Earth Ocean",
    summary:
      "Layered turquoise cartoon-kit rolling ocean swells, curling wave barrel lip, sunlit rooster-tail water spray, and coastal cliffs with seagulls.",
  },
  ...CLOCK_LANDMARKS,
  ...(Object.fromEntries(
    CLOCK_CHARACTER_LIST.map((ch) => [
      ch.landmarkId,
      {
        id: ch.landmarkId,
        title: ch.name,
        category: ch.title,
        summary: ch.summary,
      },
    ])
  ) as Record<`tribute_${TributeCharacterId}`, CampLandmarkInfo>),
};
