export const CLOCK_EXTRA_OBJECT_IDS = [
  "clock_forcefield",
  "clock_lightning_tree",
  "clock_tribute_pedestals",
  "clock_weapon_rack",
  "clock_supply_crates",
  "clock_wire_coil",
  "clock_bow_quiver",
  "clock_spile_tap",
  "clock_beacon_flare",
  "clock_raft_debris",
] as const;

export type ClockExtraObjectId = (typeof CLOCK_EXTRA_OBJECT_IDS)[number];

export interface ClockExtraObjectMeta {
  id: ClockExtraObjectId;
  shortLabel: string;
  layer: "back" | "front";
}

export const CLOCK_EXTRA_OBJECT_LIST: ClockExtraObjectMeta[] = [
  { id: "clock_forcefield", shortLabel: "Forcefield", layer: "back" },
  { id: "clock_lightning_tree", shortLabel: "Lightning Tree", layer: "back" },
  { id: "clock_tribute_pedestals", shortLabel: "Pedestals", layer: "back" },
  { id: "clock_weapon_rack", shortLabel: "Weapon Rack", layer: "back" },
  { id: "clock_supply_crates", shortLabel: "Supply Crates", layer: "back" },
  { id: "clock_wire_coil", shortLabel: "Wire Spool", layer: "back" },
  { id: "clock_bow_quiver", shortLabel: "Bow & Quiver", layer: "front" },
  { id: "clock_spile_tap", shortLabel: "Tree Spile", layer: "front" },
  { id: "clock_beacon_flare", shortLabel: "Signal Flare", layer: "front" },
  { id: "clock_raft_debris", shortLabel: "Ration Pack", layer: "front" },
];

export type ClockLandmarkId =
  | "clock_cornucopia"
  | "clock_lagoon"
  | "clock_jungle"
  | "clock_spokes"
  | ClockExtraObjectId;

export interface ClockLandmarkInfo {
  id: ClockLandmarkId;
  title: string;
  category: string;
  summary: string;
}

export function createDefaultClockObjects(): Record<ClockExtraObjectId, boolean> {
  return {
    clock_forcefield: true,
    clock_lightning_tree: true,
    clock_tribute_pedestals: true,
    clock_weapon_rack: true,
    clock_supply_crates: true,
    clock_wire_coil: true,
    clock_bow_quiver: true,
    clock_spile_tap: true,
    clock_beacon_flare: true,
    clock_raft_debris: true,
  };
}

export const CLOCK_LANDMARKS: Record<ClockLandmarkId, ClockLandmarkInfo> = {
  clock_cornucopia: {
    id: "clock_cornucopia",
    title: "The Brutalist Cornucopia",
    category: "Arena Centerpiece",
    summary:
      "Towering faceted concrete-and-steel blades cantilevered over the central volcanic rock island, concealing weapons and survival packs inside its shadowed mouth.",
  },
  clock_lagoon: {
    id: "clock_lagoon",
    title: "Circular Saltwater Lagoon",
    category: "75th Arena Basin",
    summary:
      "A ringed tropical cove divided into twelve clock sectors, bordered by terracotta-red volcanic sand and crashing white surf along the sunlit shore.",
  },
  clock_jungle: {
    id: "clock_jungle",
    title: "Ringed Tropical Canopy",
    category: "Outer Jungle",
    summary:
      "Dense layered palm jungle enveloping the arena shoreline, hiding each hourly Quarter Quell hazard inside its humid canopy.",
  },
  clock_spokes: {
    id: "clock_spokes",
    title: "Twelve Basalt Clock Spokes",
    category: "Clock Geometry",
    summary:
      "Dark volcanic rock causeways radiating cleanly from the Cornucopia to the jungle rim like the hour markers of a giant sundial.",
  },
  clock_forcefield: {
    id: "clock_forcefield",
    title: "Hexagonal Forcefield Dome",
    category: "Arena Perimeter",
    summary:
      "Shimmering invisible dome arching over the jungle canopy, revealing faint hexagonal energy ripples whenever lightning or debris strikes.",
  },
  clock_lightning_tree: {
    id: "clock_lightning_tree",
    title: "The 12 O'Clock Lightning Tree",
    category: "Hour 12 Sector",
    summary:
      "A colossal charred jungle tree rising above the northern ridge, struck precisely on the hour by a blinding bolt from the sky dome.",
  },
  clock_tribute_pedestals: {
    id: "clock_tribute_pedestals",
    title: "24 Lagoon Tribute Pedestals",
    category: "Launch Ring",
    summary:
      "Circular stone launch platforms anchored between the twelve basalt spokes, ringing the Cornucopia across the saltwater basin.",
  },
  clock_weapon_rack: {
    id: "clock_weapon_rack",
    title: "Steel Trident & Blade Rack",
    category: "Cornucopia Cache",
    summary:
      "Foraged tridents, machetes, curved swords, and hammered shields staged beside the Cornucopia entry ledge.",
  },
  clock_supply_crates: {
    id: "clock_supply_crates",
    title: "Silver Sponsor Supply Crates",
    category: "Arena Provisions",
    summary:
      "Metallic airtight cases carrying medical kits, salt tablets, and insulated gear pulled from the Cornucopia mouth.",
  },
  clock_wire_coil: {
    id: "clock_wire_coil",
    title: "Gold Forcefield Wire Spool",
    category: "Tribute Strategy",
    summary:
      "Heavy brass-toned spool of ultra-conductive wire coiled atop the volcanic basalt near the Cornucopia tail fin.",
  },
  clock_bow_quiver: {
    id: "clock_bow_quiver",
    title: "Recurve Bow & Arrow Quiver",
    category: "Signature Gear",
    summary:
      "Dark carbon recurve bow leaning against foreground lava stone beside a full leather quiver of fletched steel-tipped arrows.",
  },
  clock_spile_tap: {
    id: "clock_spile_tap",
    title: "Silver Water Spile & Canteen",
    category: "Survival Tool",
    summary:
      "Hollow metallic tree-tap spile paired with a woven jungle canteen tucked cleanly into a cool volcanic rock hollow.",
  },
  clock_beacon_flare: {
    id: "clock_beacon_flare",
    title: "Crimson Signal Flare",
    category: "Arena Marker",
    summary:
      "Spent scorched signal flare venting a ribbon of glowing crimson ember smoke across the wet dark basalt edge.",
  },
  clock_raft_debris: {
    id: "clock_raft_debris",
    title: "Survival Float Pack & Rations",
    category: "Lagoon Drift",
    summary:
      "Salt-crusted flotation belt, dented ration tin, and coiled hemp cord washed onto the volcanic shore ledge.",
  },
};
