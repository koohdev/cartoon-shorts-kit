import {
  CHARACTER_ROSTER,
  getDefaultCharacterVariants,
  isValidCharacterId,
  type CharacterAnimAction,
  type CharacterHeldPropId,
  type CharacterId,
} from "../characters/system";
import { type HdriSkyPresetId } from "../stage";
import {
  CLOCK_EXTRA_OBJECT_IDS,
  createDefaultClockObjects,
  type ClockExtraObjectId,
} from "./clockLandmarks";

export type ClockMoodId = "haze" | "afternoon" | "storm" | "fog" | "blood";
export type ClockCameraMode = "cornucopia" | "tribute" | "interior" | "aerial";
export type ClockHazardMode = "lightning" | "fog" | "bloodrain" | "tidal";
export type ClockCastLayout = "none" | "duo" | "squad" | "full" | "solo";

export interface ClockBackgroundLayers {
  hdriSky: boolean;
  jungle: boolean;
  spokes: boolean;
  mist: boolean;
}

export interface ClockMoodPalette {
  id: ClockMoodId;
  label: string;
  isDaylight: boolean;
  hdriPreset?: HdriSkyPresetId;
  skyTop: string;
  skyMid: string;
  skyHorizon: string;
  haze: string;
  farRidge: string;
  midJungle: string;
  jungleLit: string;
  jungleDark: string;
  palmTrunk: string;
  beachSand: string;
  beachLit: string;
  foam: string;
  lagoonDeep: string;
  lagoonMid: string;
  lagoonShallow: string;
  spokeTop: string;
  spokeSide: string;
  rockDark: string;
  rockMid: string;
  rockLit: string;
  cornLit: string;
  cornMid: string;
  cornDark: string;
  cornRim: string;
  sunGlow: string;
}

export const CLOCK_MOODS: Record<ClockMoodId, ClockMoodPalette> = {
  haze: {
    id: "haze",
    label: "Golden Haze",
    isDaylight: true,
    hdriPreset: "golden-afternoon",
    skyTop: "#7B8270",
    skyMid: "#B8B296",
    skyHorizon: "#E8DCC2",
    haze: "#DFD3B4",
    farRidge: "#697156",
    midJungle: "#424E32",
    jungleLit: "#7C8653",
    jungleDark: "#212B1B",
    palmTrunk: "#3F3528",
    beachSand: "#A96351",
    beachLit: "#D89A7D",
    foam: "#F5ECE0",
    lagoonDeep: "#1B3F46",
    lagoonMid: "#2A5F62",
    lagoonShallow: "#548C86",
    spokeTop: "#444242",
    spokeSide: "#201E20",
    rockDark: "#14161A",
    rockMid: "#262930",
    rockLit: "#4E4D48",
    cornLit: "#D6CBB8",
    cornMid: "#8D887E",
    cornDark: "#2F3033",
    cornRim: "#F7EBCE",
    sunGlow: "#FFE6A8",
  },
  afternoon: {
    id: "afternoon",
    label: "Tropical Day",
    isDaylight: true,
    hdriPreset: "alpine-afternoon",
    skyTop: "#2A84DC",
    skyMid: "#72C5F2",
    skyHorizon: "#E3F6FF",
    haze: "#CFEEFF",
    farRidge: "#58826E",
    midJungle: "#34633F",
    jungleLit: "#6EA653",
    jungleDark: "#183623",
    palmTrunk: "#4B3B2B",
    beachSand: "#B45E52",
    beachLit: "#E5A188",
    foam: "#FFFFFF",
    lagoonDeep: "#154659",
    lagoonMid: "#226F82",
    lagoonShallow: "#4AA6AE",
    spokeTop: "#3A3C42",
    spokeSide: "#1A1C22",
    rockDark: "#141820",
    rockMid: "#28303D",
    rockLit: "#55606E",
    cornLit: "#DFE3E6",
    cornMid: "#8D969E",
    cornDark: "#2E353E",
    cornRim: "#FFFFFF",
    sunGlow: "#FFF6D1",
  },
  storm: {
    id: "storm",
    label: "Lightning Storm",
    isDaylight: false,
    skyTop: "#0B1124",
    skyMid: "#1B2947",
    skyHorizon: "#385278",
    haze: "#567EA8",
    farRidge: "#1C2A3B",
    midJungle: "#14272A",
    jungleLit: "#3D6E7D",
    jungleDark: "#0A1419",
    palmTrunk: "#1E1F26",
    beachSand: "#5C3538",
    beachLit: "#8B5862",
    foam: "#B8D9F2",
    lagoonDeep: "#0B1E2E",
    lagoonMid: "#163B54",
    lagoonShallow: "#2E6A85",
    spokeTop: "#2B3240",
    spokeSide: "#10141C",
    rockDark: "#0B0E14",
    rockMid: "#1C2330",
    rockLit: "#4E6A8C",
    cornLit: "#B0C9E6",
    cornMid: "#4F627A",
    cornDark: "#161E2B",
    cornRim: "#8CE0FF",
    sunGlow: "#7CD8FF",
  },
  fog: {
    id: "fog",
    label: "Poison Fog",
    isDaylight: false,
    skyTop: "#1A2922",
    skyMid: "#3E5942",
    skyHorizon: "#8FA86C",
    haze: "#A4C276",
    farRidge: "#354A33",
    midJungle: "#263B25",
    jungleLit: "#84A352",
    jungleDark: "#111D13",
    palmTrunk: "#2A2B22",
    beachSand: "#735844",
    beachLit: "#9E8460",
    foam: "#D7E6B8",
    lagoonDeep: "#183329",
    lagoonMid: "#2A5440",
    lagoonShallow: "#638C5C",
    spokeTop: "#363D32",
    spokeSide: "#171C16",
    rockDark: "#111612",
    rockMid: "#222E24",
    rockLit: "#5D704A",
    cornLit: "#BFC9A3",
    cornMid: "#6B7860",
    cornDark: "#1E261C",
    cornRim: "#D9F590",
    sunGlow: "#C4EB68",
  },
  blood: {
    id: "blood",
    label: "Blood Rain",
    isDaylight: false,
    skyTop: "#240B14",
    skyMid: "#5E1F2A",
    skyHorizon: "#B84D48",
    haze: "#C95D52",
    farRidge: "#3B181E",
    midJungle: "#2B1519",
    jungleLit: "#8F3C3B",
    jungleDark: "#14090C",
    palmTrunk: "#261618",
    beachSand: "#7E2B2A",
    beachLit: "#BF5249",
    foam: "#F0ACA6",
    lagoonDeep: "#291017",
    lagoonMid: "#4F1D26",
    lagoonShallow: "#8A383C",
    spokeTop: "#3D262B",
    spokeSide: "#170C10",
    rockDark: "#140A0D",
    rockMid: "#2B171D",
    rockLit: "#733D40",
    cornLit: "#E3B8B2",
    cornMid: "#825658",
    cornDark: "#241317",
    cornRim: "#FF9F8F",
    sunGlow: "#FF7868",
  },
};

export const CLOCK_MOOD_LIST: ClockMoodPalette[] = [
  CLOCK_MOODS.haze,
  CLOCK_MOODS.afternoon,
  CLOCK_MOODS.storm,
  CLOCK_MOODS.fog,
  CLOCK_MOODS.blood,
];

export const CLOCK_HAZARD_LIST: Array<{ id: ClockHazardMode; label: string }> = [
  { id: "lightning", label: "Lightning" },
  { id: "fog", label: "Poison Fog" },
  { id: "bloodrain", label: "Blood Rain" },
  { id: "tidal", label: "Tidal Wave" },
];

export interface ClockSettings {
  mood: ClockMoodId;
  cameraMode: ClockCameraMode;
  hazardMode: ClockHazardMode;
  clockHour: number; // 1 .. 12
  hazardIntensity: number; // 0 .. 1.6
  mistIntensity: number; // 0 .. 1.5
  castLayout: ClockCastLayout;
  leftCharacter: CharacterId;
  rightCharacter: CharacterId;
  soloCharacter: CharacterId;
  variants: Record<CharacterId, string>;
  pose: "wave" | "warm" | "stargaze";
  animAction: CharacterAnimAction;
  heldProp: CharacterHeldPropId;
  backgroundLayers: ClockBackgroundLayers;
  enabledObjects: Record<ClockExtraObjectId, boolean>;
  roomScramble: boolean;
  playing: boolean;
}

export const DEFAULT_CLOCK_BACKGROUND_LAYERS: ClockBackgroundLayers = {
  hdriSky: true,
  jungle: true,
  spokes: true,
  mist: true,
};

export const DEFAULT_CLOCK_SETTINGS: ClockSettings = {
  mood: "haze",
  cameraMode: "cornucopia",
  hazardMode: "lightning",
  clockHour: 12,
  hazardIntensity: 1.0,
  mistIntensity: 0.65,
  castLayout: "duo",
  leftCharacter: "katniss",
  rightCharacter: "finnick",
  soloCharacter: "katniss",
  variants: { ...getDefaultCharacterVariants() },
  pose: "wave",
  animAction: "idle",
  heldProp: "none",
  backgroundLayers: { ...DEFAULT_CLOCK_BACKGROUND_LAYERS },
  enabledObjects: createDefaultClockObjects(),
  roomScramble: true,
  playing: true,
};

const VALID_CLOCK_HAZARDS = new Set<ClockHazardMode>([
  "lightning",
  "fog",
  "bloodrain",
  "tidal",
]);

function clamp(v: number, min: number, max: number): number {
  if (!Number.isFinite(v)) return min;
  return Math.min(max, Math.max(min, v));
}

export function sanitizeClockSettings(
  raw: Partial<ClockSettings> | null | undefined,
  validActions: Set<CharacterAnimAction>,
  validProps: Set<CharacterHeldPropId>
): ClockSettings {
  const defaults = DEFAULT_CLOCK_SETTINGS;
  if (!raw || typeof raw !== "object") {
    return {
      ...defaults,
      variants: { ...defaults.variants },
      backgroundLayers: { ...DEFAULT_CLOCK_BACKGROUND_LAYERS },
      enabledObjects: createDefaultClockObjects(),
    };
  }

  const mood: ClockMoodId =
    raw.mood && raw.mood in CLOCK_MOODS ? raw.mood : defaults.mood;
  const cameraMode: ClockCameraMode =
    raw.cameraMode === "aerial" ||
    raw.cameraMode === "cornucopia" ||
    raw.cameraMode === "tribute" ||
    raw.cameraMode === "interior"
      ? raw.cameraMode
      : defaults.cameraMode;
  const hazardMode: ClockHazardMode =
    typeof raw.hazardMode === "string" &&
    VALID_CLOCK_HAZARDS.has(raw.hazardMode as ClockHazardMode)
      ? (raw.hazardMode as ClockHazardMode)
      : defaults.hazardMode;
  const castLayout: ClockCastLayout =
    raw.castLayout === "none" ||
    raw.castLayout === "duo" ||
    raw.castLayout === "squad" ||
    raw.castLayout === "full" ||
    raw.castLayout === "solo"
      ? raw.castLayout
      : defaults.castLayout;

  const sanitizeChar = (id: unknown, fallback: CharacterId): CharacterId =>
    isValidCharacterId(id) ? id : fallback;

  const variants: Record<CharacterId, string> = { ...defaults.variants };
  if (raw.variants && typeof raw.variants === "object") {
    (Object.keys(CHARACTER_ROSTER) as CharacterId[]).forEach((id) => {
      const candidate = raw.variants?.[id];
      if (
        typeof candidate === "string" &&
        CHARACTER_ROSTER[id].variants.some((v) => v.id === candidate)
      ) {
        variants[id] = candidate;
      }
    });
  }

  const bgRaw = raw.backgroundLayers;
  const backgroundLayers: ClockBackgroundLayers = {
    hdriSky: typeof bgRaw?.hdriSky === "boolean" ? bgRaw.hdriSky : true,
    jungle: typeof bgRaw?.jungle === "boolean" ? bgRaw.jungle : true,
    spokes: typeof bgRaw?.spokes === "boolean" ? bgRaw.spokes : true,
    mist: typeof bgRaw?.mist === "boolean" ? bgRaw.mist : true,
  };

  const enabledObjects = createDefaultClockObjects();
  if (raw.enabledObjects && typeof raw.enabledObjects === "object") {
    CLOCK_EXTRA_OBJECT_IDS.forEach((id) => {
      if (typeof raw.enabledObjects?.[id] === "boolean") {
        enabledObjects[id] = raw.enabledObjects[id] as boolean;
      }
    });
  }

  const pose =
    raw.pose === "wave" || raw.pose === "warm" || raw.pose === "stargaze"
      ? raw.pose
      : defaults.pose;

  return {
    mood,
    cameraMode,
    hazardMode,
    clockHour: Math.round(clamp(raw.clockHour ?? defaults.clockHour, 1, 12)),
    hazardIntensity: clamp(raw.hazardIntensity ?? defaults.hazardIntensity, 0, 1.6),
    mistIntensity: clamp(raw.mistIntensity ?? defaults.mistIntensity, 0, 1.5),
    castLayout,
    leftCharacter: sanitizeChar(raw.leftCharacter, defaults.leftCharacter),
    rightCharacter: sanitizeChar(raw.rightCharacter, defaults.rightCharacter),
    soloCharacter: sanitizeChar(raw.soloCharacter, defaults.soloCharacter),
    variants,
    pose,
    animAction:
      typeof raw.animAction === "string" && validActions.has(raw.animAction as CharacterAnimAction)
        ? (raw.animAction as CharacterAnimAction)
        : defaults.animAction,
    heldProp:
      typeof raw.heldProp === "string" && validProps.has(raw.heldProp as CharacterHeldPropId)
        ? (raw.heldProp as CharacterHeldPropId)
        : defaults.heldProp,
    backgroundLayers,
    enabledObjects,
    roomScramble:
      typeof raw.roomScramble === "boolean" ? raw.roomScramble : defaults.roomScramble,
    playing: typeof raw.playing === "boolean" ? raw.playing : defaults.playing,
  };
}
