import studioLibraryData from "./studioLibrary.json";
import {
  sanitizeStudioState,
  type CampBackgroundLayers,
  type CampCastLayout,
  type CampExtraObjectId,
  type CampMoodId,
  type CitadelTimelineMode,
  type DoomMaskMode,
  type FireStyleMode,
  type KatnissActId,
  type SeaBackgroundLayers,
  type StudioState,
  type StudioViewId,
  type TravelerPoseId,
} from "../logic/studioState";
import {
  type CharacterAnimAction,
  type CharacterHeldPropId,
  type CharacterId,
} from "../characters/system";
import { type SeaHdriPresetId } from "../characters/sea/seaHdri";
import {
  type ClockBackgroundLayers,
  type ClockCameraMode,
  type ClockCastLayout,
  type ClockHazardMode,
  type ClockMoodId,
} from "../logic/clockState";
import { type ClockExtraObjectId } from "../logic/clockLandmarks";

export type StudioLibrary = typeof studioLibraryData;
export const STUDIO_LIBRARY: StudioLibrary = studioLibraryData;

export type LibraryCategory =
  | "scenes"
  | "fireStyles"
  | "castLayouts"
  | "poses"
  | "characters"
  | "motions"
  | "combat"
  | "weapons"
  | "props"
  | "objects"
  | "remixRecipes";

/**
 * Compact, AI-friendly remix specification. Every field is optional so any subset
 * (atmosphere, lighting, fire style, layers, grain, snowfall, motion, combat,
 * weapon, prop, character, variant, or extra camp objects) can be remixed cleanly.
 */
export interface RemixSpec {
  view?: StudioViewId;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  mood?: CampMoodId;
  hdriPreset?: SeaHdriPresetId;
  timelineMode?: CitadelTimelineMode;
  maskMode?: DoomMaskMode;
  showBrokenOverlay?: boolean;
  showSurfer?: boolean;
  castLayout?: ClockCastLayout;
  leftCharacter?: CharacterId;
  rightCharacter?: CharacterId;
  soloCharacter?: CharacterId;
  variants?: Partial<Record<CharacterId, string>>;
  pose?: TravelerPoseId;
  action?: CharacterAnimAction;
  heldProp?: CharacterHeldPropId;
  fireMode?: FireStyleMode;
  fireIntensity?: number;
  snowIntensity?: number;
  waveIntensity?: number;
  glowIntensity?: number;
  campLayers?: Partial<CampBackgroundLayers>;
  seaLayers?: Partial<SeaBackgroundLayers>;
  clockMood?: ClockMoodId;
  clockCameraMode?: ClockCameraMode;
  clockHazardMode?: ClockHazardMode;
  clockHour?: number;
  clockHazardIntensity?: number;
  clockMistIntensity?: number;
  clockLayers?: Partial<ClockBackgroundLayers>;
  clockObjects?: Partial<Record<ClockExtraObjectId, boolean>>;
  clockRoomScramble?: boolean;
  katnissAct?: KatnissActId;
  katnissAutoPlay?: boolean;
  katnissCaptions?: boolean;
  katnissLightningTree?: boolean;
  enabledObjects?: Partial<Record<CampExtraObjectId, boolean>>;
  playing?: boolean;
}

export interface RemixRecipe {
  id: string;
  label: string;
  description: string;
  tags: string[];
  spec: RemixSpec;
}

export function listRemixRecipes(): RemixRecipe[] {
  return STUDIO_LIBRARY.remixRecipes as RemixRecipe[];
}

export function getLibraryEntry<T extends { id: string }>(
  category: LibraryCategory,
  id: string
): T | undefined {
  const list = STUDIO_LIBRARY[category] as unknown as T[];
  return list.find((item) => item.id === id);
}

/**
 * Search reusable items across moods, scenes, characters, motions, combat,
 * weapons, and remix recipes by tag or label keyword.
 */
export function findLibraryByTag(tag: string): {
  scenes: string[];
  campMoods: string[];
  characters: string[];
  motions: string[];
  combat: string[];
  weapons: string[];
  recipes: string[];
} {
  const q = tag.trim().toLowerCase();
  const match = (item: { id: string; label?: string; tags?: string[] }) =>
    item.id.toLowerCase().includes(q) ||
    (item.label?.toLowerCase().includes(q) ?? false) ||
    (item.tags?.some((t) => t.toLowerCase().includes(q)) ?? false);

  return {
    scenes: STUDIO_LIBRARY.scenes.filter(match).map((x) => x.id),
    campMoods: STUDIO_LIBRARY.atmosphere.campMoods.filter(match).map((x) => x.id),
    characters: STUDIO_LIBRARY.characters.filter(match).map((x) => x.id),
    motions: STUDIO_LIBRARY.motions.filter(match).map((x) => x.id),
    combat: STUDIO_LIBRARY.combat.filter(match).map((x) => x.id),
    weapons: STUDIO_LIBRARY.weapons.filter(match).map((x) => x.id),
    recipes: STUDIO_LIBRARY.remixRecipes.filter(match).map((x) => x.id),
  };
}

/**
 * Apply any partial RemixSpec on top of an existing StudioState and return a fully
 * validated, sanitized StudioState ready to render immediately.
 */
export function remixStudioState(current: StudioState, spec: RemixSpec): StudioState {
  const merged: StudioState = {
    ...current,
    activeView: spec.view ?? current.activeView,
    silhouetteMode: spec.silhouetteMode ?? current.silhouetteMode,
    grainEnabled: spec.grainEnabled ?? current.grainEnabled,
    grainIntensity: spec.grainIntensity ?? current.grainIntensity,
    sea: {
      ...current.sea,
      hdriPreset: spec.hdriPreset ?? current.sea.hdriPreset,
      surferVariant: spec.variants?.surfer ?? current.sea.surferVariant,
      pose: spec.pose ?? current.sea.pose,
      animAction: spec.action ?? current.sea.animAction,
      heldProp: spec.heldProp ?? current.sea.heldProp,
      waveIntensity: spec.waveIntensity ?? current.sea.waveIntensity,
      playing: spec.playing ?? current.sea.playing,
      backgroundLayers: {
        ...current.sea.backgroundLayers,
        ...(spec.seaLayers ?? {}),
      },
    },
    citadel: {
      ...current.citadel,
      timelineMode: spec.timelineMode ?? current.citadel.timelineMode,
      kangVariant: spec.variants?.kang ?? current.citadel.kangVariant,
      surferVariant: spec.variants?.surfer ?? current.citadel.surferVariant,
      showSurfer: spec.showSurfer ?? current.citadel.showSurfer,
      pose: spec.pose ?? current.citadel.pose,
      animAction: spec.action ?? current.citadel.animAction,
      heldProp: spec.heldProp ?? current.citadel.heldProp,
      glowIntensity: spec.glowIntensity ?? current.citadel.glowIntensity,
      playing: spec.playing ?? current.citadel.playing,
    },
    camp: {
      ...current.camp,
      mood: spec.mood ?? current.camp.mood,
      pose: spec.pose ?? current.camp.pose,
      animAction: spec.action ?? current.camp.animAction,
      heldProp: spec.heldProp ?? current.camp.heldProp,
      castLayout:
        spec.castLayout && spec.castLayout !== "full"
          ? spec.castLayout
          : current.camp.castLayout,
      leftCharacter: spec.leftCharacter ?? current.camp.leftCharacter,
      rightCharacter: spec.rightCharacter ?? current.camp.rightCharacter,
      soloCharacter: spec.soloCharacter ?? current.camp.soloCharacter,
      fireMode: spec.fireMode ?? current.camp.fireMode,
      fireIntensity: spec.fireIntensity ?? current.camp.fireIntensity,
      snowIntensity: spec.snowIntensity ?? current.camp.snowIntensity,
      playing: spec.playing ?? current.camp.playing,
      variants: {
        ...current.camp.variants,
        ...(spec.variants ?? {}),
      },
      backgroundLayers: {
        ...current.camp.backgroundLayers,
        ...(spec.campLayers ?? {}),
      },
      enabledObjects: {
        ...current.camp.enabledObjects,
        ...(spec.enabledObjects ?? {}),
      },
    },
    clock: {
      ...current.clock,
      mood: spec.clockMood ?? current.clock.mood,
      cameraMode: spec.clockCameraMode ?? current.clock.cameraMode,
      hazardMode: spec.clockHazardMode ?? current.clock.hazardMode,
      clockHour: spec.clockHour ?? current.clock.clockHour,
      hazardIntensity: spec.clockHazardIntensity ?? current.clock.hazardIntensity,
      mistIntensity: spec.clockMistIntensity ?? current.clock.mistIntensity,
      castLayout: spec.castLayout ?? current.clock.castLayout,
      leftCharacter: spec.leftCharacter ?? current.clock.leftCharacter,
      rightCharacter: spec.rightCharacter ?? current.clock.rightCharacter,
      soloCharacter: spec.soloCharacter ?? current.clock.soloCharacter,
      pose: spec.pose ?? current.clock.pose,
      animAction: spec.action ?? current.clock.animAction,
      heldProp: spec.heldProp ?? current.clock.heldProp,
      playing: spec.playing ?? current.clock.playing,
      variants: {
        ...current.clock.variants,
        ...(spec.variants ?? {}),
      },
      backgroundLayers: {
        ...current.clock.backgroundLayers,
        ...(spec.clockLayers ?? {}),
      },
      enabledObjects: {
        ...current.clock.enabledObjects,
        ...(spec.clockObjects ?? {}),
      },
      roomScramble: spec.clockRoomScramble ?? current.clock.roomScramble,
    },
    katniss: {
      ...current.katniss,
      act: spec.katnissAct ?? current.katniss.act,
      autoPlay: spec.katnissAutoPlay ?? current.katniss.autoPlay,
      showCaptions: spec.katnissCaptions ?? current.katniss.showCaptions,
      showLightningTree: spec.katnissLightningTree ?? current.katniss.showLightningTree,
      mood: spec.clockMood ?? current.katniss.mood,
      katnissVariant: spec.variants?.katniss ?? current.katniss.katnissVariant,
      playing: spec.playing ?? current.katniss.playing,
    },
    doom: {
      ...current.doom,
      maskMode: spec.maskMode ?? current.doom.maskMode,
      fireMode: spec.fireMode ?? current.doom.fireMode,
      fireIntensity: spec.fireIntensity ?? current.doom.fireIntensity,
      glowIntensity: spec.glowIntensity ?? current.doom.glowIntensity,
      showBrokenOverlay: spec.showBrokenOverlay ?? current.doom.showBrokenOverlay,
      playing: spec.playing ?? current.doom.playing,
    },
  };

  return sanitizeStudioState(merged);
}

/**
 * Apply one of the curated presets registered inside studioLibrary.json.
 */
export function applyRemixRecipe(current: StudioState, recipeId: string): StudioState {
  const recipe = getLibraryEntry<RemixRecipe>("remixRecipes", recipeId);
  if (!recipe) return current;
  return remixStudioState(current, recipe.spec);
}

/**
 * Export the active view's settings as a compact, portable JSON RemixSpec.
 */
export function exportSceneConfigJson(state: StudioState): string {
  const base: RemixSpec = {
    view: state.activeView,
    silhouetteMode: state.silhouetteMode,
    grainEnabled: state.grainEnabled,
    grainIntensity: Number(state.grainIntensity.toFixed(2)),
  };

  if (state.activeView === "camp") {
    base.mood = state.camp.mood;
    base.castLayout = state.camp.castLayout;
    base.leftCharacter = state.camp.leftCharacter;
    base.rightCharacter = state.camp.rightCharacter;
    base.soloCharacter = state.camp.soloCharacter;
    base.variants = { ...state.camp.variants };
    base.pose = state.camp.pose;
    base.action = state.camp.animAction;
    base.heldProp = state.camp.heldProp;
    base.fireMode = state.camp.fireMode;
    base.fireIntensity = Number(state.camp.fireIntensity.toFixed(2));
    base.snowIntensity = Number(state.camp.snowIntensity.toFixed(2));
    base.campLayers = { ...state.camp.backgroundLayers };
    base.enabledObjects = { ...state.camp.enabledObjects };
  } else if (state.activeView === "sea") {
    base.hdriPreset = state.sea.hdriPreset;
    base.variants = { surfer: state.sea.surferVariant };
    base.pose = state.sea.pose;
    base.action = state.sea.animAction;
    base.heldProp = state.sea.heldProp;
    base.waveIntensity = Number(state.sea.waveIntensity.toFixed(2));
    base.seaLayers = { ...state.sea.backgroundLayers };
  } else if (state.activeView === "citadel") {
    base.timelineMode = state.citadel.timelineMode;
    base.showSurfer = state.citadel.showSurfer;
    base.variants = {
      kang: state.citadel.kangVariant,
      surfer: state.citadel.surferVariant,
    };
    base.pose = state.citadel.pose;
    base.action = state.citadel.animAction;
    base.heldProp = state.citadel.heldProp;
    base.glowIntensity = Number(state.citadel.glowIntensity.toFixed(2));
  } else if (state.activeView === "clock") {
    base.clockMood = state.clock.mood;
    base.clockCameraMode = state.clock.cameraMode;
    base.clockHazardMode = state.clock.hazardMode;
    base.clockHour = state.clock.clockHour;
    base.clockHazardIntensity = Number(state.clock.hazardIntensity.toFixed(2));
    base.clockMistIntensity = Number(state.clock.mistIntensity.toFixed(2));
    base.castLayout = state.clock.castLayout;
    base.leftCharacter = state.clock.leftCharacter;
    base.rightCharacter = state.clock.rightCharacter;
    base.soloCharacter = state.clock.soloCharacter;
    base.variants = { ...state.clock.variants };
    base.pose = state.clock.pose;
    base.action = state.clock.animAction;
    base.heldProp = state.clock.heldProp;
    base.clockLayers = { ...state.clock.backgroundLayers };
    base.clockObjects = { ...state.clock.enabledObjects };
    base.clockRoomScramble = state.clock.roomScramble;
  } else if (state.activeView === "katniss") {
    base.katnissAct = state.katniss.act;
    base.katnissAutoPlay = state.katniss.autoPlay;
    base.katnissCaptions = state.katniss.showCaptions;
    base.katnissLightningTree = state.katniss.showLightningTree;
    base.clockMood = state.katniss.mood;
    base.variants = { katniss: state.katniss.katnissVariant };
  } else {
    base.maskMode = state.doom.maskMode;
    base.fireMode = state.doom.fireMode;
    base.fireIntensity = Number(state.doom.fireIntensity.toFixed(2));
    base.glowIntensity = Number(state.doom.glowIntensity.toFixed(2));
    base.showBrokenOverlay = state.doom.showBrokenOverlay;
  }

  return JSON.stringify(base, null, 2);
}

/**
 * Parse and apply a pasted JSON RemixSpec (or full StudioState JSON) safely.
 */
export function importSceneConfigJson(
  current: StudioState,
  jsonText: string
): { ok: true; state: StudioState } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(jsonText) as Record<string, unknown>;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { ok: false, error: "JSON must be an object." };
    }
    // Support full StudioState objects as well as compact RemixSpec snippets
    if ("activeView" in parsed && ("camp" in parsed || "sea" in parsed)) {
      return { ok: true, state: sanitizeStudioState(parsed as Partial<StudioState>) };
    }
    return { ok: true, state: remixStudioState(current, parsed as RemixSpec) };
  } catch {
    return { ok: false, error: "Invalid JSON syntax." };
  }
}

/**
 * Generate a fun, valid cross-scene remix using the JSON library registries.
 */
export function randomizeRemix(current: StudioState, seed = Math.random()): StudioState {
  const pick = <T,>(arr: readonly T[], offset: number): T => {
    const idx = Math.floor(Math.abs(Math.sin((seed + offset) * 9973)) * arr.length) % arr.length;
    return arr[idx];
  };

  const mood = pick(STUDIO_LIBRARY.atmosphere.campMoods, 1).id as CampMoodId;
  const hdriPreset = pick(STUDIO_LIBRARY.atmosphere.seaHdriPresets, 2).id as SeaHdriPresetId;
  const timelineMode = pick(STUDIO_LIBRARY.atmosphere.citadelTimelines, 3).id as CitadelTimelineMode;
  const fireMode = pick(STUDIO_LIBRARY.fireStyles, 4).id as FireStyleMode;
  const allActions = [
    ...STUDIO_LIBRARY.motions.map((m) => m.id),
    ...STUDIO_LIBRARY.combat.map((c) => c.id),
  ] as CharacterAnimAction[];
  const allProps = [
    ...STUDIO_LIBRARY.props.map((p) => p.id),
    ...STUDIO_LIBRARY.weapons.map((w) => w.id),
  ] as CharacterHeldPropId[];

  const variants: Partial<Record<CharacterId, string>> = {};
  STUDIO_LIBRARY.characters.forEach((ch, idx) => {
    variants[ch.id as CharacterId] = pick(ch.variants, 10 + idx);
  });

  return remixStudioState(current, {
    mood,
    hdriPreset,
    timelineMode,
    fireMode,
    action: pick(allActions, 5),
    heldProp: pick(allProps, 6),
    variants,
    fireIntensity: Number((0.6 + Math.abs(Math.sin(seed * 41)) * 0.9).toFixed(2)),
    snowIntensity: Number((Math.abs(Math.cos(seed * 53)) * 1.2).toFixed(2)),
    grainIntensity: Number((0.18 + Math.abs(Math.sin(seed * 67)) * 0.5).toFixed(2)),
    grainEnabled: true,
    clockMood: pick(STUDIO_LIBRARY.atmosphere.clockMoods, 7).id as ClockMoodId,
    clockHazardMode: pick(STUDIO_LIBRARY.atmosphere.clockHazards, 8).id as ClockHazardMode,
    clockHour: 1 + (Math.floor(Math.abs(Math.sin(seed * 79)) * 12) % 12),
  });
}
