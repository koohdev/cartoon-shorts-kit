import { CLOCK_MOODS, type ClockMoodId } from "./clockState";

export type KatnissActId = "tube" | "countdown" | "swim" | "bangle" | "bloodbath";

export interface KatnissActMeta {
  id: KatnissActId;
  step: number;
  shortLabel: string;
  title: string;
  caption: string;
  durationTicks: number;
}

/**
 * Canonical 5-act sequence of Katniss Everdeen's 75th Hunger Games (Catching Fire) entrance:
 * Launch Tube ascent -> 60s Pedestal Countdown -> Saltwater Swim & Dash ->
 * Cornucopia Room Bow Grab & Finnick's Gold Bangle -> Holding Off the Careers & Escape.
 */
export const KATNISS_ACTS: KatnissActMeta[] = [
  {
    id: "tube",
    step: 1,
    shortLabel: "1. Launch Tube",
    title: "The Launch Tube",
    caption:
      "Glass seals shut after Cinna is dragged away. Katniss's launch plate shoots up into blinding tropical glare.",
    durationTicks: 24,
  },
  {
    id: "countdown",
    step: 2,
    shortLabel: "2. Countdown",
    title: "60-Second Clock",
    caption:
      "Saltwater everywhere—no solid ground. Peeta is stranded on his disc as the clock counts down to the gong.",
    durationTicks: 26,
  },
  {
    id: "swim",
    step: 3,
    shortLabel: "3. Swim & Dash",
    title: "Dive to the Spoke",
    caption:
      "GONG! Katniss dives straight into the saltwater, cutting through the surf onto the basalt spoke toward the Cornucopia.",
    durationTicks: 24,
  },
  {
    id: "bangle",
    step: 4,
    shortLabel: "4. Bow & Bangle",
    title: "Inside the Room · Finnick's Bangle",
    caption:
      "Katniss snatches her bow and aims at Finnick—until he flashes Haymitch's gold flame bangle, then hurls his trident past her.",
    durationTicks: 34,
  },
  {
    id: "bloodbath",
    step: 5,
    shortLabel: "5. Career Fight",
    title: "Holding Off the Careers",
    caption:
      "Katniss looses arrows to wound Gloss and push Brutus back while Finnick covers Peeta & Mags—their alliance breaks for the jungle.",
    durationTicks: 36,
  },
];

export const KATNISS_ACT_MAP: Record<KatnissActId, KatnissActMeta> = KATNISS_ACTS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<KatnissActId, KatnissActMeta>
);

export const KATNISS_ACT_ORDER: KatnissActId[] = KATNISS_ACTS.map((a) => a.id);

export interface KatnissSettings {
  act: KatnissActId;
  autoPlay: boolean;
  showCaptions: boolean;
  showLightningTree: boolean;
  mood: ClockMoodId;
  katnissVariant: string;
  playing: boolean;
}

export const DEFAULT_KATNISS_SETTINGS: KatnissSettings = {
  act: "tube",
  autoPlay: true,
  showCaptions: true,
  showLightningTree: true,
  mood: "haze",
  katnissVariant: "arena",
  playing: true,
};

const VALID_KATNISS_ACTS = new Set<KatnissActId>(KATNISS_ACT_ORDER);

export function getNextKatnissAct(act: KatnissActId): KatnissActId {
  const idx = KATNISS_ACT_ORDER.indexOf(act);
  return KATNISS_ACT_ORDER[(idx + 1) % KATNISS_ACT_ORDER.length];
}

export function sanitizeKatnissSettings(
  raw: Partial<KatnissSettings> | null | undefined
): KatnissSettings {
  if (!raw || typeof raw !== "object") {
    return { ...DEFAULT_KATNISS_SETTINGS };
  }
  const act: KatnissActId =
    typeof raw.act === "string" && VALID_KATNISS_ACTS.has(raw.act as KatnissActId)
      ? (raw.act as KatnissActId)
      : DEFAULT_KATNISS_SETTINGS.act;
  const mood: ClockMoodId =
    raw.mood && raw.mood in CLOCK_MOODS ? raw.mood : DEFAULT_KATNISS_SETTINGS.mood;
  const katnissVariant =
    raw.katnissVariant === "arena" || raw.katnissVariant === "mockingjay"
      ? raw.katnissVariant
      : DEFAULT_KATNISS_SETTINGS.katnissVariant;

  return {
    act,
    autoPlay: typeof raw.autoPlay === "boolean" ? raw.autoPlay : DEFAULT_KATNISS_SETTINGS.autoPlay,
    showCaptions:
      typeof raw.showCaptions === "boolean" ? raw.showCaptions : DEFAULT_KATNISS_SETTINGS.showCaptions,
    showLightningTree:
      typeof raw.showLightningTree === "boolean"
        ? raw.showLightningTree
        : DEFAULT_KATNISS_SETTINGS.showLightningTree,
    mood,
    katnissVariant,
    playing: typeof raw.playing === "boolean" ? raw.playing : DEFAULT_KATNISS_SETTINGS.playing,
  };
}
