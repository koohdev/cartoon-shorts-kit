import {
  CHARACTER_ROSTER,
  getDefaultCharacterVariants,
  isValidCharacterId,
  type CharacterAnimAction,
  type CharacterHeldPropId,
  type CharacterId,
} from "../characters/system";

import {
  SEA_HDRI_PRESETS,
  type SeaHdriPresetId,
} from "../characters/sea/seaHdri";

import { type HdriSkyPresetId } from "../stage";

import {
  CAMP_EXTRA_OBJECT_IDS,
  CAMP_EXTRA_OBJECT_LIST,
  CAMP_LANDMARKS,
  createDefaultCampObjects,
  type CampExtraObjectId,
  type CampExtraObjectMeta,
  type CampLandmarkId,
  type CampLandmarkInfo,
} from "./campLandmarks";

import {
  DEFAULT_CLOCK_BACKGROUND_LAYERS,
  DEFAULT_CLOCK_SETTINGS,
  sanitizeClockSettings,
  type ClockSettings,
} from "./clockState";
import {
  CLOCK_EXTRA_OBJECT_IDS,
  CLOCK_EXTRA_OBJECT_LIST,
  createDefaultClockObjects,
} from "./clockLandmarks";
import {
  DEFAULT_KATNISS_SETTINGS,
  getNextKatnissAct,
  sanitizeKatnissSettings,
  type KatnissActId,
  type KatnissSettings,
} from "./katnissState";
import {
  DEFAULT_HAYMITCH_SETTINGS,
  sanitizeHaymitchSettings,
  type HaymitchShot1Settings,
} from "./haymitchShot1State";

export {
  CAMP_EXTRA_OBJECT_IDS,
  CAMP_EXTRA_OBJECT_LIST,
  CAMP_LANDMARKS,
  CLOCK_EXTRA_OBJECT_IDS,
  CLOCK_EXTRA_OBJECT_LIST,
  DEFAULT_CLOCK_BACKGROUND_LAYERS,
  DEFAULT_CLOCK_SETTINGS,
  DEFAULT_HAYMITCH_SETTINGS,
  DEFAULT_KATNISS_SETTINGS,
  createDefaultCampObjects,
  createDefaultClockObjects,
  getNextKatnissAct,
  sanitizeHaymitchSettings,
  sanitizeKatnissSettings,
  type CampExtraObjectId,
  type CampExtraObjectMeta,
  type CampLandmarkId,
  type CampLandmarkInfo,
  type ClockSettings,
  type HaymitchShot1Settings,
  type KatnissActId,
  type KatnissSettings,
};

export type StudioViewId = "haymitch" | "sea" | "citadel" | "camp" | "clock" | "katniss" | "doomstadt";

export type CitadelTimelineMode = "sacred" | "branching" | "shattered";

export type FireStyleMode = "painterly" | "realistic" | "vector";

export type CampMoodId = "afternoon" | "golden" | "midnight" | "aurora" | "dusk";

export type TravelerPoseId = "wave" | "warm" | "stargaze";

export type DoomMaskMode = "split" | "masked" | "unmasked";

export type CampCastLayout = "none" | "squad" | "duo" | "solo";

export interface CampBackgroundLayers {
  hdriSky: boolean;
  clouds: boolean;
  farPeaks: boolean;
  forest: boolean;
}

export interface SeaBackgroundLayers {
  clouds: boolean;
  islands: boolean;
  sailboat: boolean;
  seagulls: boolean;
}

export interface CampMoodPalette {
  id: CampMoodId;
  label: string;
  isDaylight: boolean;
  hdriPreset?: HdriSkyPresetId;
  skyTop: string;
  skyMid: string;
  skyHorizon: string;
  cloudDark: string;
  cloudMid: string;
  cloudRim: string;
  farMountain: string;
  mountainBody: string;
  mountainRidge: string;
  foothill: string;
  snowTop: string;
  snowMid: string;
  snowShadow: string;
  farPine: string;
  pineBody: string;
  pineSnow: string;
  auroraOpacity: number;
  moonGlow: string;
}

export interface SeaSettings {
  hdriPreset: SeaHdriPresetId;
  surferVariant: string;
  pose: TravelerPoseId;
  animAction: CharacterAnimAction;
  heldProp: CharacterHeldPropId;
  backgroundLayers: SeaBackgroundLayers;
  waveIntensity: number; // 0.3 .. 1.6
  playing: boolean;
}

export interface CitadelSettings {
  timelineMode: CitadelTimelineMode;
  kangVariant: string;
  showSurfer: boolean;
  surferVariant: string;
  pose: TravelerPoseId;
  animAction: CharacterAnimAction;
  heldProp: CharacterHeldPropId;
  glowIntensity: number; // 0.3 .. 1.6
  playing: boolean;
}

export interface CampSettings {
  mood: CampMoodId;
  pose: TravelerPoseId;
  animAction: CharacterAnimAction;
  heldProp: CharacterHeldPropId;
  backgroundLayers: CampBackgroundLayers;
  castLayout: CampCastLayout;
  leftCharacter: CharacterId;
  rightCharacter: CharacterId;
  soloCharacter: CharacterId;
  variants: Record<CharacterId, string>;
  fireMode: FireStyleMode;
  fireIntensity: number; // 0.4 .. 1.6
  snowIntensity: number; // 0 .. 1.5
  enabledObjects: Record<CampExtraObjectId, boolean>;
  playing: boolean;
  audioEnabled: boolean;
}

export interface DoomSettings {
  maskMode: DoomMaskMode;
  fireMode: FireStyleMode;
  fireIntensity: number; // 0.4 .. 1.6
  glowIntensity: number; // 0.3 .. 1.6
  showBrokenOverlay: boolean;
  playing: boolean;
}

export interface StudioState {
  activeView: StudioViewId;
  silhouetteMode: boolean;
  grainEnabled: boolean;
  grainIntensity: number; // 0 .. 1
  sea: SeaSettings;
  citadel: CitadelSettings;
  camp: CampSettings;
  clock: ClockSettings;
  katniss: KatnissSettings;
  haymitch: HaymitchShot1Settings;
  doom: DoomSettings;
}

export const DEFAULT_CHARACTER_VARIANTS: Record<CharacterId, string> =
  getDefaultCharacterVariants();

export const DEFAULT_CAMP_BACKGROUND_LAYERS: CampBackgroundLayers = {
  hdriSky: true,
  clouds: true,
  farPeaks: true,
  forest: true,
};

export const DEFAULT_SEA_BACKGROUND_LAYERS: SeaBackgroundLayers = {
  clouds: true,
  islands: true,
  sailboat: true,
  seagulls: true,
};

export const DEFAULT_SEA_SETTINGS: SeaSettings = {
  hdriPreset: "afternoon-earth",
  surferVariant: CHARACTER_ROSTER.surfer.defaultVariant,
  pose: "wave",
  animAction: "idle",
  heldProp: "none",
  backgroundLayers: { ...DEFAULT_SEA_BACKGROUND_LAYERS },
  waveIntensity: 1.0,
  playing: true,
};

export const DEFAULT_CITADEL_SETTINGS: CitadelSettings = {
  timelineMode: "sacred",
  kangVariant: CHARACTER_ROSTER.kang.defaultVariant,
  showSurfer: true,
  surferVariant: CHARACTER_ROSTER.surfer.defaultVariant,
  pose: "wave",
  animAction: "idle",
  heldProp: "none",
  glowIntensity: 1.05,
  playing: true,
};

export const DEFAULT_CAMP_SETTINGS: CampSettings = {
  mood: "afternoon",
  pose: "wave",
  animAction: "idle",
  heldProp: "none",
  backgroundLayers: { ...DEFAULT_CAMP_BACKGROUND_LAYERS },
  castLayout: "squad",
  leftCharacter: "nightcrawler",
  rightCharacter: "doom",
  soloCharacter: "beast",
  variants: { ...DEFAULT_CHARACTER_VARIANTS },
  fireMode: "painterly",
  fireIntensity: 1.0,
  snowIntensity: 0.45,
  enabledObjects: createDefaultCampObjects(),
  playing: true,
  audioEnabled: false,
};

export const DEFAULT_DOOM_SETTINGS: DoomSettings = {
  maskMode: "split",
  fireMode: "painterly",
  fireIntensity: 1.0,
  glowIntensity: 1.0,
  showBrokenOverlay: true,
  playing: true,
};

export const DEFAULT_STUDIO_STATE: StudioState = {
  activeView: "haymitch",
  silhouetteMode: false,
  grainEnabled: true,
  grainIntensity: 0.42,
  sea: {
    ...DEFAULT_SEA_SETTINGS,
    backgroundLayers: { ...DEFAULT_SEA_BACKGROUND_LAYERS },
  },
  citadel: { ...DEFAULT_CITADEL_SETTINGS },
  camp: {
    ...DEFAULT_CAMP_SETTINGS,
    backgroundLayers: { ...DEFAULT_CAMP_BACKGROUND_LAYERS },
    variants: { ...DEFAULT_CHARACTER_VARIANTS },
    enabledObjects: createDefaultCampObjects(),
  },
  clock: {
    ...DEFAULT_CLOCK_SETTINGS,
    variants: { ...DEFAULT_CHARACTER_VARIANTS },
    backgroundLayers: { ...DEFAULT_CLOCK_BACKGROUND_LAYERS },
    enabledObjects: createDefaultClockObjects(),
  },
  katniss: { ...DEFAULT_KATNISS_SETTINGS },
  haymitch: { ...DEFAULT_HAYMITCH_SETTINGS },
  doom: { ...DEFAULT_DOOM_SETTINGS },
};

export const CAMP_MOODS: Record<CampMoodId, CampMoodPalette> = {
  afternoon: {
    id: "afternoon",
    label: "Alpine Afternoon",
    isDaylight: true,
    hdriPreset: "alpine-afternoon",
    skyTop: "#2A7EE0",
    skyMid: "#74C4F5",
    skyHorizon: "#E3F5FF",
    cloudDark: "#B5D6F2",
    cloudMid: "#DCEEFF",
    cloudRim: "#FFFFFF",
    farMountain: "#7EA8D6",
    mountainBody: "#5175A3",
    mountainRidge: "#EEF6FF",
    foothill: "#668AB2",
    snowTop: "#EBF4FF",
    snowMid: "#BED2EC",
    snowShadow: "#7E99BE",
    farPine: "#3E627A",
    pineBody: "#244859",
    pineSnow: "#EEF6FF",
    auroraOpacity: 0,
    moonGlow: "#FFF7D1",
  },
  golden: {
    id: "golden",
    label: "Golden Afternoon",
    isDaylight: true,
    hdriPreset: "golden-afternoon",
    skyTop: "#3B6CB8",
    skyMid: "#C4A3BD",
    skyHorizon: "#FFCB85",
    cloudDark: "#B88C9A",
    cloudMid: "#E6BC9E",
    cloudRim: "#FFF0CC",
    farMountain: "#9985A6",
    mountainBody: "#62587D",
    mountainRidge: "#FFE1B0",
    foothill: "#78698A",
    snowTop: "#F5DFC6",
    snowMid: "#BFA6B4",
    snowShadow: "#736485",
    farPine: "#4A526B",
    pineBody: "#2B3C4E",
    pineSnow: "#F7DFC4",
    auroraOpacity: 0,
    moonGlow: "#FFE29A",
  },
  midnight: {
    id: "midnight",
    label: "Midnight Camp",
    isDaylight: false,
    skyTop: "#0E1130",
    skyMid: "#1E254D",
    skyHorizon: "#38416B",
    cloudDark: "#15183A",
    cloudMid: "#232A54",
    cloudRim: "#53608C",
    farMountain: "#28325C",
    mountainBody: "#1B2242",
    mountainRidge: "#586A92",
    foothill: "#212A4C",
    snowTop: "#9AA9C9",
    snowMid: "#5D6C92",
    snowShadow: "#283254",
    farPine: "#1D2C44",
    pineBody: "#152538",
    pineSnow: "#7A8EB3",
    auroraOpacity: 0,
    moonGlow: "#C8DAFF",
  },
  aurora: {
    id: "aurora",
    label: "Aurora Sky",
    isDaylight: false,
    skyTop: "#091829",
    skyMid: "#123045",
    skyHorizon: "#234C5E",
    cloudDark: "#0E2236",
    cloudMid: "#183B4E",
    cloudRim: "#4CC9B0",
    farMountain: "#1C3F52",
    mountainBody: "#13293D",
    mountainRidge: "#4F8A96",
    foothill: "#183347",
    snowTop: "#94C8CC",
    snowMid: "#4F7D8F",
    snowShadow: "#1F3B4D",
    farPine: "#143542",
    pineBody: "#0E2833",
    pineSnow: "#6FB0B5",
    auroraOpacity: 0.85,
    moonGlow: "#8CF0D8",
  },
  dusk: {
    id: "dusk",
    label: "Twilight Dusk",
    isDaylight: false,
    skyTop: "#141036",
    skyMid: "#3B2B5C",
    skyHorizon: "#A66368",
    cloudDark: "#211842",
    cloudMid: "#4C335A",
    cloudRim: "#E08B5E",
    farMountain: "#4D3A61",
    mountainBody: "#272145",
    mountainRidge: "#7E678A",
    foothill: "#33284D",
    snowTop: "#BFA9BF",
    snowMid: "#7A6685",
    snowShadow: "#392F50",
    farPine: "#292845",
    pineBody: "#1E243B",
    pineSnow: "#9C8AA8",
    auroraOpacity: 0,
    moonGlow: "#FFD29D",
  },
};

export const CAMP_MOOD_LIST: CampMoodPalette[] = [
  CAMP_MOODS.afternoon,
  CAMP_MOODS.golden,
  CAMP_MOODS.midnight,
  CAMP_MOODS.aurora,
  CAMP_MOODS.dusk,
];

const VALID_ANIM_ACTIONS = new Set<CharacterAnimAction>([
  "idle",
  "walk",
  "stroll",
  "march",
  "carry",
  "hold",
  "cheer",
  "talk",
  "flap",
  "gesture",
  "turn",
  "duel",
  "slash",
  "strike",
  "shoot",
  "block",
  "hit",
]);

const VALID_HELD_PROPS = new Set<CharacterHeldPropId>([
  "none",
  "lantern",
  "firewood",
  "crate",
  "mug",
  "staff",
  "axe",
  "spyglass",
  "cosmic-orb",
  "sword",
  "katana",
  "shield",
  "blaster",
  "hammer",
  "spear",
  "bow",
  "trident",
  "wire-spool",
  "fishing-net",
  "dagger",
  "gladius",
  "throwing-knives",
]);

export function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

function sanitizeFireMode(mode: unknown, fallback: FireStyleMode): FireStyleMode {
  return mode === "painterly" || mode === "realistic" || mode === "vector"
    ? mode
    : fallback;
}

function sanitizeAnimAction(
  action: unknown,
  fallback: CharacterAnimAction
): CharacterAnimAction {
  return typeof action === "string" && VALID_ANIM_ACTIONS.has(action as CharacterAnimAction)
    ? (action as CharacterAnimAction)
    : fallback;
}

function sanitizeHeldProp(
  prop: unknown,
  fallback: CharacterHeldPropId
): CharacterHeldPropId {
  return typeof prop === "string" && VALID_HELD_PROPS.has(prop as CharacterHeldPropId)
    ? (prop as CharacterHeldPropId)
    : fallback;
}

function sanitizePose(pose: unknown, fallback: TravelerPoseId): TravelerPoseId {
  return pose === "wave" || pose === "warm" || pose === "stargaze" ? pose : fallback;
}

function sanitizeCampBackgroundLayers(
  raw: Partial<CampBackgroundLayers> | null | undefined
): CampBackgroundLayers {
  if (!raw || typeof raw !== "object") {
    return { ...DEFAULT_CAMP_BACKGROUND_LAYERS };
  }
  return {
    hdriSky: typeof raw.hdriSky === "boolean" ? raw.hdriSky : DEFAULT_CAMP_BACKGROUND_LAYERS.hdriSky,
    clouds: typeof raw.clouds === "boolean" ? raw.clouds : DEFAULT_CAMP_BACKGROUND_LAYERS.clouds,
    farPeaks: typeof raw.farPeaks === "boolean" ? raw.farPeaks : DEFAULT_CAMP_BACKGROUND_LAYERS.farPeaks,
    forest: typeof raw.forest === "boolean" ? raw.forest : DEFAULT_CAMP_BACKGROUND_LAYERS.forest,
  };
}

function sanitizeSeaBackgroundLayers(
  raw: Partial<SeaBackgroundLayers> | null | undefined
): SeaBackgroundLayers {
  if (!raw || typeof raw !== "object") {
    return { ...DEFAULT_SEA_BACKGROUND_LAYERS };
  }
  return {
    clouds: typeof raw.clouds === "boolean" ? raw.clouds : DEFAULT_SEA_BACKGROUND_LAYERS.clouds,
    islands: typeof raw.islands === "boolean" ? raw.islands : DEFAULT_SEA_BACKGROUND_LAYERS.islands,
    sailboat: typeof raw.sailboat === "boolean" ? raw.sailboat : DEFAULT_SEA_BACKGROUND_LAYERS.sailboat,
    seagulls: typeof raw.seagulls === "boolean" ? raw.seagulls : DEFAULT_SEA_BACKGROUND_LAYERS.seagulls,
  };
}

function sanitizeCampCharacterId(id: unknown, fallback: CharacterId): CharacterId {
  return isValidCharacterId(id) && CHARACTER_ROSTER[id].scenes.includes("camp")
    ? id
    : fallback;
}

function sanitizeVariants(
  raw: Partial<Record<CharacterId, string>> | null | undefined
): Record<CharacterId, string> {
  const result: Record<CharacterId, string> = { ...DEFAULT_CHARACTER_VARIANTS };
  if (!raw || typeof raw !== "object") return result;

  (Object.keys(CHARACTER_ROSTER) as CharacterId[]).forEach((id) => {
    const candidate = raw[id];
    const valid = CHARACTER_ROSTER[id].variants.some((v) => v.id === candidate);
    if (typeof candidate === "string" && valid) {
      result[id] = candidate;
    }
  });
  return result;
}

function sanitizeEnabledCampObjects(
  raw: Partial<Record<CampExtraObjectId, boolean>> | null | undefined
): Record<CampExtraObjectId, boolean> {
  const result = createDefaultCampObjects();
  if (!raw || typeof raw !== "object") return result;

  CAMP_EXTRA_OBJECT_IDS.forEach((id) => {
    if (typeof raw[id] === "boolean") {
      result[id] = raw[id] as boolean;
    }
  });
  return result;
}

export function sanitizeSeaSettings(
  raw: Partial<SeaSettings> | null | undefined
): SeaSettings {
  if (!raw || typeof raw !== "object") {
    return {
      ...DEFAULT_SEA_SETTINGS,
      backgroundLayers: { ...DEFAULT_SEA_BACKGROUND_LAYERS },
    };
  }
  const hdriPreset: SeaHdriPresetId =
    raw.hdriPreset && raw.hdriPreset in SEA_HDRI_PRESETS
      ? raw.hdriPreset
      : DEFAULT_SEA_SETTINGS.hdriPreset;

  const validSurfer = CHARACTER_ROSTER.surfer.variants.some(
    (v) => v.id === raw.surferVariant
  );
  const surferVariant =
    typeof raw.surferVariant === "string" && validSurfer
      ? raw.surferVariant
      : DEFAULT_SEA_SETTINGS.surferVariant;

  return {
    hdriPreset,
    surferVariant,
    pose: sanitizePose(raw.pose, DEFAULT_SEA_SETTINGS.pose),
    animAction: sanitizeAnimAction(raw.animAction, DEFAULT_SEA_SETTINGS.animAction),
    heldProp: sanitizeHeldProp(raw.heldProp, DEFAULT_SEA_SETTINGS.heldProp),
    backgroundLayers: sanitizeSeaBackgroundLayers(raw.backgroundLayers),
    waveIntensity: clampNumber(
      raw.waveIntensity ?? DEFAULT_SEA_SETTINGS.waveIntensity,
      0.3,
      1.6
    ),
    playing: typeof raw.playing === "boolean" ? raw.playing : DEFAULT_SEA_SETTINGS.playing,
  };
}

export function sanitizeCitadelSettings(
  raw: Partial<CitadelSettings> | null | undefined
): CitadelSettings {
  if (!raw || typeof raw !== "object") {
    return { ...DEFAULT_CITADEL_SETTINGS };
  }
  const timelineMode: CitadelTimelineMode =
    raw.timelineMode === "sacred" ||
    raw.timelineMode === "branching" ||
    raw.timelineMode === "shattered"
      ? raw.timelineMode
      : DEFAULT_CITADEL_SETTINGS.timelineMode;

  const validKang = CHARACTER_ROSTER.kang.variants.some((v) => v.id === raw.kangVariant);
  const kangVariant =
    typeof raw.kangVariant === "string" && validKang
      ? raw.kangVariant
      : DEFAULT_CITADEL_SETTINGS.kangVariant;

  const validSurfer = CHARACTER_ROSTER.surfer.variants.some(
    (v) => v.id === raw.surferVariant
  );
  const surferVariant =
    typeof raw.surferVariant === "string" && validSurfer
      ? raw.surferVariant
      : DEFAULT_CITADEL_SETTINGS.surferVariant;

  return {
    timelineMode,
    kangVariant,
    showSurfer:
      typeof raw.showSurfer === "boolean"
        ? raw.showSurfer
        : DEFAULT_CITADEL_SETTINGS.showSurfer,
    surferVariant,
    pose: sanitizePose(raw.pose, DEFAULT_CITADEL_SETTINGS.pose),
    animAction: sanitizeAnimAction(raw.animAction, DEFAULT_CITADEL_SETTINGS.animAction),
    heldProp: sanitizeHeldProp(raw.heldProp, DEFAULT_CITADEL_SETTINGS.heldProp),
    glowIntensity: clampNumber(
      raw.glowIntensity ?? DEFAULT_CITADEL_SETTINGS.glowIntensity,
      0.3,
      1.6
    ),
    playing:
      typeof raw.playing === "boolean" ? raw.playing : DEFAULT_CITADEL_SETTINGS.playing,
  };
}

export function sanitizeCampSettings(
  raw: Partial<CampSettings> | null | undefined
): CampSettings {
  if (!raw || typeof raw !== "object") {
    return {
      ...DEFAULT_CAMP_SETTINGS,
      backgroundLayers: { ...DEFAULT_CAMP_BACKGROUND_LAYERS },
      variants: { ...DEFAULT_CHARACTER_VARIANTS },
      enabledObjects: createDefaultCampObjects(),
    };
  }
  const mood: CampMoodId =
    raw.mood && raw.mood in CAMP_MOODS ? raw.mood : DEFAULT_CAMP_SETTINGS.mood;

  const castLayout: CampCastLayout =
    raw.castLayout === "none" ||
    raw.castLayout === "squad" ||
    raw.castLayout === "duo" ||
    raw.castLayout === "solo"
      ? raw.castLayout
      : DEFAULT_CAMP_SETTINGS.castLayout;

  return {
    mood,
    pose: sanitizePose(raw.pose, DEFAULT_CAMP_SETTINGS.pose),
    animAction: sanitizeAnimAction(raw.animAction, DEFAULT_CAMP_SETTINGS.animAction),
    heldProp: sanitizeHeldProp(raw.heldProp, DEFAULT_CAMP_SETTINGS.heldProp),
    backgroundLayers: sanitizeCampBackgroundLayers(raw.backgroundLayers),
    castLayout,
    leftCharacter: sanitizeCampCharacterId(
      raw.leftCharacter,
      DEFAULT_CAMP_SETTINGS.leftCharacter
    ),
    rightCharacter: sanitizeCampCharacterId(
      raw.rightCharacter,
      DEFAULT_CAMP_SETTINGS.rightCharacter
    ),
    soloCharacter: sanitizeCampCharacterId(
      raw.soloCharacter,
      DEFAULT_CAMP_SETTINGS.soloCharacter
    ),
    variants: sanitizeVariants(raw.variants),
    fireMode: sanitizeFireMode(raw.fireMode, DEFAULT_CAMP_SETTINGS.fireMode),
    fireIntensity: clampNumber(
      raw.fireIntensity ?? DEFAULT_CAMP_SETTINGS.fireIntensity,
      0.4,
      1.6
    ),
    snowIntensity: clampNumber(
      raw.snowIntensity ?? DEFAULT_CAMP_SETTINGS.snowIntensity,
      0,
      1.5
    ),
    enabledObjects: sanitizeEnabledCampObjects(raw.enabledObjects),
    playing:
      typeof raw.playing === "boolean" ? raw.playing : DEFAULT_CAMP_SETTINGS.playing,
    audioEnabled: false,
  };
}

export function sanitizeDoomSettings(
  raw: Partial<DoomSettings> | null | undefined
): DoomSettings {
  if (!raw || typeof raw !== "object") {
    return { ...DEFAULT_DOOM_SETTINGS };
  }
  const maskMode: DoomMaskMode =
    raw.maskMode === "split" || raw.maskMode === "masked" || raw.maskMode === "unmasked"
      ? raw.maskMode
      : DEFAULT_DOOM_SETTINGS.maskMode;

  return {
    maskMode,
    fireMode: sanitizeFireMode(raw.fireMode, DEFAULT_DOOM_SETTINGS.fireMode),
    fireIntensity: clampNumber(
      raw.fireIntensity ?? DEFAULT_DOOM_SETTINGS.fireIntensity,
      0.4,
      1.6
    ),
    glowIntensity: clampNumber(
      raw.glowIntensity ?? DEFAULT_DOOM_SETTINGS.glowIntensity,
      0.3,
      1.6
    ),
    showBrokenOverlay:
      typeof raw.showBrokenOverlay === "boolean"
        ? raw.showBrokenOverlay
        : DEFAULT_DOOM_SETTINGS.showBrokenOverlay,
    playing:
      typeof raw.playing === "boolean" ? raw.playing : DEFAULT_DOOM_SETTINGS.playing,
  };
}

export function sanitizeStudioState(
  raw: Partial<StudioState> | null | undefined
): StudioState {
  if (!raw || typeof raw !== "object") {
    return {
      activeView: DEFAULT_STUDIO_STATE.activeView,
      silhouetteMode: DEFAULT_STUDIO_STATE.silhouetteMode,
      grainEnabled: DEFAULT_STUDIO_STATE.grainEnabled,
      grainIntensity: DEFAULT_STUDIO_STATE.grainIntensity,
      sea: {
        ...DEFAULT_SEA_SETTINGS,
        backgroundLayers: { ...DEFAULT_SEA_BACKGROUND_LAYERS },
      },
      citadel: { ...DEFAULT_CITADEL_SETTINGS },
      camp: {
        ...DEFAULT_CAMP_SETTINGS,
        backgroundLayers: { ...DEFAULT_CAMP_BACKGROUND_LAYERS },
        variants: { ...DEFAULT_CHARACTER_VARIANTS },
        enabledObjects: createDefaultCampObjects(),
      },
      clock: {
        ...DEFAULT_CLOCK_SETTINGS,
        backgroundLayers: { ...DEFAULT_CLOCK_BACKGROUND_LAYERS },
        variants: { ...DEFAULT_CHARACTER_VARIANTS },
        enabledObjects: createDefaultClockObjects(),
      },
      katniss: { ...DEFAULT_KATNISS_SETTINGS },
      haymitch: { ...DEFAULT_HAYMITCH_SETTINGS },
      doom: { ...DEFAULT_DOOM_SETTINGS },
    };
  }
  const activeView: StudioViewId =
    raw.activeView === "haymitch" ||
    raw.activeView === "sea" ||
    raw.activeView === "citadel" ||
    raw.activeView === "camp" ||
    raw.activeView === "clock" ||
    raw.activeView === "katniss" ||
    raw.activeView === "doomstadt"
      ? raw.activeView
      : DEFAULT_STUDIO_STATE.activeView;

  return {
    activeView,
    silhouetteMode:
      typeof raw.silhouetteMode === "boolean"
        ? raw.silhouetteMode
        : DEFAULT_STUDIO_STATE.silhouetteMode,
    grainEnabled:
      typeof raw.grainEnabled === "boolean"
        ? raw.grainEnabled
        : DEFAULT_STUDIO_STATE.grainEnabled,
    grainIntensity: clampNumber(
      raw.grainIntensity ?? DEFAULT_STUDIO_STATE.grainIntensity,
      0,
      1
    ),
    sea: sanitizeSeaSettings(raw.sea),
    citadel: sanitizeCitadelSettings(raw.citadel),
    camp: sanitizeCampSettings(raw.camp),
    clock: sanitizeClockSettings(raw.clock, VALID_ANIM_ACTIONS, VALID_HELD_PROPS),
    katniss: sanitizeKatnissSettings(raw.katniss),
    haymitch: sanitizeHaymitchSettings(raw.haymitch),
    doom: sanitizeDoomSettings(raw.doom),
  };
}

export function resolveInitialViewFromSearch(
  search: string,
  fallback: StudioViewId
): StudioViewId {
  try {
    const params = new URLSearchParams(search);
    const v = params.get("view")?.toLowerCase();
    if (
      v === "shot1" ||
      v === "shot2" ||
      v === "shot3" ||
      v === "shot4" ||
      v === "square" ||
      v === "shot5" ||
      v === "archive" ||
      v === "shot6" ||
      v === "broadcast" ||
      v === "shot11" ||
      v === "hearth" ||
      v === "abernathy" ||
      v === "sid" ||
      v === "shot12" ||
      v === "mine" ||
      v === "minefire" ||
      v === "shaft4" ||
      v === "montage" ||
      v === "kitchen" ||
      v === "library" ||
      v === "haymitch" ||
      v === "suba" ||
      v === "sotr"
    )
      return "haymitch";
    if (v === "sea" || v === "ocean" || v === "surfer") return "sea";
    if (v === "citadel" || v === "end" || v === "kang") return "citadel";
    if (v === "clock" || v === "arena" || v === "cornucopia" || v === "hunger") return "clock";
    if (v === "katniss" || v === "catchingfire" || v === "pov") return "katniss";
    if (v === "doomstadt" || v === "doom") return "doomstadt";
    if (v === "camp" || v === "winter") return "camp";
  } catch {
    // ignore malformed query string
  }
  return fallback;
}
