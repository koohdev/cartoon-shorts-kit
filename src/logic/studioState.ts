import {
  CHARACTER_ROSTER,
  getDefaultCharacterVariants,
  isValidCharacterId,
  type CharacterAnimAction,
  type CharacterId,
} from "../characters/system";

import {
  SEA_HDRI_PRESETS,
  type SeaHdriPresetId,
} from "../characters/sea/seaHdri";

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

export {
  CAMP_EXTRA_OBJECT_IDS,
  CAMP_EXTRA_OBJECT_LIST,
  CAMP_LANDMARKS,
  createDefaultCampObjects,
  type CampExtraObjectId,
  type CampExtraObjectMeta,
  type CampLandmarkId,
  type CampLandmarkInfo,
};

export type StudioViewId = "sea" | "citadel" | "camp" | "doomstadt";

export type CitadelTimelineMode = "sacred" | "branching" | "shattered";

export type FireStyleMode = "painterly" | "realistic" | "vector";

export type CampMoodId = "midnight" | "aurora" | "dusk";

export type TravelerPoseId = "wave" | "warm" | "stargaze";

export type DoomMaskMode = "split" | "masked" | "unmasked";

export type CampCastLayout = "squad" | "duo" | "solo";

export interface CampMoodPalette {
  id: CampMoodId;
  label: string;
  skyTop: string;
  skyMid: string;
  skyHorizon: string;
  cloudDark: string;
  cloudMid: string;
  cloudRim: string;
  mountainBody: string;
  mountainRidge: string;
  foothill: string;
  snowTop: string;
  snowMid: string;
  snowShadow: string;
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
  glowIntensity: number; // 0.3 .. 1.6
  playing: boolean;
}

export interface CampSettings {
  mood: CampMoodId;
  pose: TravelerPoseId;
  animAction: CharacterAnimAction;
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
  doom: DoomSettings;
}

export const DEFAULT_CHARACTER_VARIANTS: Record<CharacterId, string> =
  getDefaultCharacterVariants();

export const DEFAULT_SEA_SETTINGS: SeaSettings = {
  hdriPreset: "afternoon-earth",
  surferVariant: CHARACTER_ROSTER.surfer.defaultVariant,
  pose: "wave",
  animAction: "idle",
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
  glowIntensity: 1.05,
  playing: true,
};

export const DEFAULT_CAMP_SETTINGS: CampSettings = {
  mood: "midnight",
  pose: "wave",
  animAction: "idle",
  castLayout: "squad",
  leftCharacter: "nightcrawler",
  rightCharacter: "doom",
  soloCharacter: "beast",
  variants: { ...DEFAULT_CHARACTER_VARIANTS },
  fireMode: "painterly",
  fireIntensity: 1.0,
  snowIntensity: 0.9,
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
  activeView: "sea",
  silhouetteMode: false,
  grainEnabled: true,
  grainIntensity: 0.42,
  sea: { ...DEFAULT_SEA_SETTINGS },
  citadel: { ...DEFAULT_CITADEL_SETTINGS },
  camp: {
    ...DEFAULT_CAMP_SETTINGS,
    variants: { ...DEFAULT_CHARACTER_VARIANTS },
    enabledObjects: createDefaultCampObjects(),
  },
  doom: { ...DEFAULT_DOOM_SETTINGS },
};

export const CAMP_MOODS: Record<CampMoodId, CampMoodPalette> = {
  midnight: {
    id: "midnight",
    label: "Midnight Camp",
    skyTop: "#0E1130",
    skyMid: "#1E254D",
    skyHorizon: "#38416B",
    cloudDark: "#15183A",
    cloudMid: "#232A54",
    cloudRim: "#53608C",
    mountainBody: "#1B2242",
    mountainRidge: "#586A92",
    foothill: "#212A4C",
    snowTop: "#9AA9C9",
    snowMid: "#5D6C92",
    snowShadow: "#283254",
    pineBody: "#152538",
    pineSnow: "#7A8EB3",
    auroraOpacity: 0,
    moonGlow: "#C8DAFF",
  },
  aurora: {
    id: "aurora",
    label: "Aurora Sky",
    skyTop: "#091829",
    skyMid: "#123045",
    skyHorizon: "#234C5E",
    cloudDark: "#0E2236",
    cloudMid: "#183B4E",
    cloudRim: "#4CC9B0",
    mountainBody: "#13293D",
    mountainRidge: "#4F8A96",
    foothill: "#183347",
    snowTop: "#94C8CC",
    snowMid: "#4F7D8F",
    snowShadow: "#1F3B4D",
    pineBody: "#0E2833",
    pineSnow: "#6FB0B5",
    auroraOpacity: 0.85,
    moonGlow: "#8CF0D8",
  },
  dusk: {
    id: "dusk",
    label: "Twilight Dusk",
    skyTop: "#141036",
    skyMid: "#3B2B5C",
    skyHorizon: "#A66368",
    cloudDark: "#211842",
    cloudMid: "#4C335A",
    cloudRim: "#E08B5E",
    mountainBody: "#272145",
    mountainRidge: "#7E678A",
    foothill: "#33284D",
    snowTop: "#BFA9BF",
    snowMid: "#7A6685",
    snowShadow: "#392F50",
    pineBody: "#1E243B",
    pineSnow: "#9C8AA8",
    auroraOpacity: 0,
    moonGlow: "#FFD29D",
  },
};

export const CAMP_MOOD_LIST: CampMoodPalette[] = [
  CAMP_MOODS.midnight,
  CAMP_MOODS.aurora,
  CAMP_MOODS.dusk,
];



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
  return action === "idle" ||
    action === "walk" ||
    action === "talk" ||
    action === "flap" ||
    action === "gesture" ||
    action === "turn"
    ? action
    : fallback;
}

function sanitizePose(pose: unknown, fallback: TravelerPoseId): TravelerPoseId {
  return pose === "wave" || pose === "warm" || pose === "stargaze" ? pose : fallback;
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
    return { ...DEFAULT_SEA_SETTINGS };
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
      variants: { ...DEFAULT_CHARACTER_VARIANTS },
      enabledObjects: createDefaultCampObjects(),
    };
  }
  const mood: CampMoodId =
    raw.mood && raw.mood in CAMP_MOODS ? raw.mood : DEFAULT_CAMP_SETTINGS.mood;

  const castLayout: CampCastLayout =
    raw.castLayout === "squad" || raw.castLayout === "duo" || raw.castLayout === "solo"
      ? raw.castLayout
      : DEFAULT_CAMP_SETTINGS.castLayout;

  return {
    mood,
    pose: sanitizePose(raw.pose, DEFAULT_CAMP_SETTINGS.pose),
    animAction: sanitizeAnimAction(raw.animAction, DEFAULT_CAMP_SETTINGS.animAction),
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
      sea: { ...DEFAULT_SEA_SETTINGS },
      citadel: { ...DEFAULT_CITADEL_SETTINGS },
      camp: {
        ...DEFAULT_CAMP_SETTINGS,
        variants: { ...DEFAULT_CHARACTER_VARIANTS },
        enabledObjects: createDefaultCampObjects(),
      },
      doom: { ...DEFAULT_DOOM_SETTINGS },
    };
  }
  const activeView: StudioViewId =
    raw.activeView === "sea" ||
    raw.activeView === "citadel" ||
    raw.activeView === "camp" ||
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
    if (v === "sea" || v === "ocean" || v === "surfer") return "sea";
    if (v === "citadel" || v === "end" || v === "kang") return "citadel";
    if (v === "doomstadt" || v === "doom") return "doomstadt";
    if (v === "camp" || v === "winter") return "camp";
  } catch {
    // ignore malformed query string
  }
  return fallback;
}
