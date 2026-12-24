import test from "node:test";
import assert from "node:assert/strict";
import {
  CAMP_MOODS,
  CAMP_EXTRA_OBJECT_IDS,
  CLOCK_EXTRA_OBJECT_IDS,
  DEFAULT_STUDIO_STATE,
} from "../logic/studioState";
import { CLOCK_MOODS } from "../logic/clockState";
import { SEA_HDRI_PRESETS } from "../characters/sea/seaHdri";
import {
  CAMP_PROP_OPTIONS,
  CHARACTER_ROSTER,
  COMBAT_ANIMATION_OPTIONS,
  CUTOUT_ANIMATION_OPTIONS,
  WEAPON_PROP_OPTIONS,
} from "../characters/system";
import {
  STUDIO_LIBRARY,
  applyRemixRecipe,
  exportSceneConfigJson,
  findLibraryByTag,
  getLibraryEntry,
  importSceneConfigJson,
  listRemixRecipes,
  randomizeRemix,
  remixStudioState,
} from "./index";

test("studioLibrary.json stays strictly in sync with live code registries", () => {
  assert.deepEqual(
    STUDIO_LIBRARY.atmosphere.campMoods.map((m) => m.id).sort(),
    Object.keys(CAMP_MOODS).sort()
  );

  assert.deepEqual(
    STUDIO_LIBRARY.atmosphere.seaHdriPresets.map((p) => p.id).sort(),
    Object.keys(SEA_HDRI_PRESETS).sort()
  );

  const rosterIds = Object.keys(CHARACTER_ROSTER).sort();
  assert.deepEqual(
    STUDIO_LIBRARY.characters.map((c) => c.id).sort(),
    rosterIds
  );

  STUDIO_LIBRARY.characters.forEach((entry) => {
    const def = CHARACTER_ROSTER[entry.id as keyof typeof CHARACTER_ROSTER];
    assert.equal(entry.defaultVariant, def.defaultVariant);
    assert.deepEqual(
      [...entry.variants].sort(),
      def.variants.map((v) => v.id).sort()
    );
  });

  assert.deepEqual(
    STUDIO_LIBRARY.motions.map((m) => m.id),
    CUTOUT_ANIMATION_OPTIONS.map((m) => m.id)
  );

  assert.deepEqual(
    STUDIO_LIBRARY.combat.map((c) => c.id),
    COMBAT_ANIMATION_OPTIONS.map((c) => c.id)
  );

  assert.deepEqual(
    STUDIO_LIBRARY.weapons.map((w) => w.id),
    WEAPON_PROP_OPTIONS.map((w) => w.id)
  );

  assert.deepEqual(
    STUDIO_LIBRARY.props.map((p) => p.id),
    CAMP_PROP_OPTIONS.map((p) => p.id)
  );

  assert.deepEqual(
    STUDIO_LIBRARY.objects.map((o) => o.id),
    [...CAMP_EXTRA_OBJECT_IDS]
  );

  assert.deepEqual(
    STUDIO_LIBRARY.atmosphere.clockMoods.map((m) => m.id).sort(),
    Object.keys(CLOCK_MOODS).sort()
  );

  assert.deepEqual(
    STUDIO_LIBRARY.clockObjects.map((o) => o.id),
    [...CLOCK_EXTRA_OBJECT_IDS]
  );
});

test("getLibraryEntry and findLibraryByTag locate reusable items cleanly", () => {
  const duel = getLibraryEntry("combat", "duel");
  assert.ok(duel);
  assert.equal(duel.id, "duel");

  assert.equal(getLibraryEntry("weapons", "nonexistent-weapon"), undefined);

  const combatHits = findLibraryByTag("combat");
  assert.ok(combatHits.recipes.includes("alpine-duel"));
  assert.ok(combatHits.recipes.includes("citadel-duel"));

  const hdriHits = findLibraryByTag("hdri");
  assert.ok(hdriHits.scenes.includes("sea"));
  assert.ok(hdriHits.campMoods.includes("afternoon"));
  assert.ok(hdriHits.campMoods.includes("golden"));
});

test("all curated remixRecipes apply cleanly to produce valid StudioState", () => {
  const recipes = listRemixRecipes();
  assert.equal(recipes.length, 13);

  recipes.forEach((recipe) => {
    const next = applyRemixRecipe(DEFAULT_STUDIO_STATE, recipe.id);
    assert.equal(next.activeView, recipe.spec.view ?? DEFAULT_STUDIO_STATE.activeView);
    if (recipe.spec.action) {
      assert.equal(next.camp.animAction, recipe.spec.action);
      assert.equal(next.sea.animAction, recipe.spec.action);
      assert.equal(next.citadel.animAction, recipe.spec.action);
    }
    assert.ok(next.grainIntensity >= 0 && next.grainIntensity <= 1);
    assert.ok(next.camp.fireIntensity >= 0.4 && next.camp.fireIntensity <= 1.6);
  });

  // Unknown recipe returns unchanged reference
  assert.equal(applyRemixRecipe(DEFAULT_STUDIO_STATE, "unknown-recipe"), DEFAULT_STUDIO_STATE);
});

test("remixStudioState merges partial specs and sanitizes out-of-range values", () => {
  const remixed = remixStudioState(DEFAULT_STUDIO_STATE, {
    view: "camp",
    mood: "aurora",
    action: "slash",
    heldProp: "katana",
    fireMode: "realistic",
    fireIntensity: 99,
    snowIntensity: -3,
    grainIntensity: 2.5,
    variants: { doom: "masked", surfer: "black" },
    campLayers: { farPeaks: false },
    enabledObjects: { camp_snowman: false },
  });

  assert.equal(remixed.activeView, "camp");
  assert.equal(remixed.camp.mood, "aurora");
  assert.equal(remixed.camp.animAction, "slash");
  assert.equal(remixed.camp.heldProp, "katana");
  assert.equal(remixed.camp.fireMode, "realistic");
  assert.equal(remixed.camp.fireIntensity, 1.6);
  assert.equal(remixed.camp.snowIntensity, 0);
  assert.equal(remixed.grainIntensity, 1);
  assert.equal(remixed.camp.variants.doom, "masked");
  assert.equal(remixed.camp.variants.surfer, "black");
  assert.equal(remixed.sea.surferVariant, "black");
  assert.equal(remixed.camp.backgroundLayers.farPeaks, false);
  assert.equal(remixed.camp.backgroundLayers.hdriSky, true);
  assert.equal(remixed.camp.enabledObjects.camp_snowman, false);
  assert.equal(remixed.camp.enabledObjects.camp_signpost, true);
});

test("exportSceneConfigJson and importSceneConfigJson round-trip across all 4 scenes", () => {
  const states = [
    applyRemixRecipe(DEFAULT_STUDIO_STATE, "coastal-striker"),
    applyRemixRecipe(DEFAULT_STUDIO_STATE, "aurora-showdown"),
    applyRemixRecipe(DEFAULT_STUDIO_STATE, "alpine-duel"),
    applyRemixRecipe(DEFAULT_STUDIO_STATE, "clock-cornucopia-duel"),
    applyRemixRecipe(DEFAULT_STUDIO_STATE, "clock-tribute-pov"),
    applyRemixRecipe(DEFAULT_STUDIO_STATE, "clock-inside-room"),
    applyRemixRecipe(DEFAULT_STUDIO_STATE, "clock-quarter-quell-cast"),
    applyRemixRecipe(DEFAULT_STUDIO_STATE, "clock-room-scramble"),
    applyRemixRecipe(DEFAULT_STUDIO_STATE, "katniss-pov-launch"),
    remixStudioState(DEFAULT_STUDIO_STATE, {
      view: "doomstadt",
      maskMode: "unmasked",
      fireMode: "vector",
      fireIntensity: 1.3,
      glowIntensity: 1.2,
      showBrokenOverlay: false,
    }),
  ];

  states.forEach((source) => {
    const json = exportSceneConfigJson(source);
    const parsed = importSceneConfigJson(DEFAULT_STUDIO_STATE, json);
    assert.equal(parsed.ok, true);
    if (!parsed.ok) return;
    assert.equal(parsed.state.activeView, source.activeView);
    if (source.activeView === "camp") {
      assert.equal(parsed.state.camp.mood, source.camp.mood);
      assert.equal(parsed.state.camp.animAction, source.camp.animAction);
      assert.equal(parsed.state.camp.variants.doom, source.camp.variants.doom);
    } else if (source.activeView === "sea") {
      assert.equal(parsed.state.sea.hdriPreset, source.sea.hdriPreset);
      assert.equal(parsed.state.sea.surferVariant, source.sea.surferVariant);
    } else if (source.activeView === "citadel") {
      assert.equal(parsed.state.citadel.timelineMode, source.citadel.timelineMode);
      assert.equal(parsed.state.citadel.kangVariant, source.citadel.kangVariant);
    } else if (source.activeView === "clock") {
      assert.equal(parsed.state.clock.mood, source.clock.mood);
      assert.equal(parsed.state.clock.cameraMode, source.clock.cameraMode);
      assert.equal(parsed.state.clock.hazardMode, source.clock.hazardMode);
      assert.equal(parsed.state.clock.castLayout, source.clock.castLayout);
    } else if (source.activeView === "katniss") {
      assert.equal(parsed.state.katniss.act, source.katniss.act);
      assert.equal(parsed.state.katniss.autoPlay, source.katniss.autoPlay);
      assert.equal(parsed.state.katniss.mood, source.katniss.mood);
      assert.equal(parsed.state.katniss.katnissVariant, source.katniss.katnissVariant);
    } else {
      assert.equal(parsed.state.doom.maskMode, source.doom.maskMode);
      assert.equal(parsed.state.doom.fireMode, source.doom.fireMode);
      assert.equal(parsed.state.doom.showBrokenOverlay, false);
    }
  });

  // Full StudioState JSON import support
  const fullImport = importSceneConfigJson(
    DEFAULT_STUDIO_STATE,
    JSON.stringify(states[2])
  );
  assert.equal(fullImport.ok, true);
  if (fullImport.ok) {
    assert.equal(fullImport.state.activeView, "camp");
    assert.equal(fullImport.state.camp.castLayout, "duo");
  }

  // Error handling for invalid inputs
  assert.equal(importSceneConfigJson(DEFAULT_STUDIO_STATE, "{bad json").ok, false);
  assert.equal(importSceneConfigJson(DEFAULT_STUDIO_STATE, "[]").ok, false);
  assert.equal(importSceneConfigJson(DEFAULT_STUDIO_STATE, "null").ok, false);
});

test("randomizeRemix is deterministic per seed and stays within valid bounds", () => {
  const a = randomizeRemix(DEFAULT_STUDIO_STATE, 0.42);
  const b = randomizeRemix(DEFAULT_STUDIO_STATE, 0.42);
  assert.deepEqual(a, b);
  assert.ok(a.camp.fireIntensity >= 0.4 && a.camp.fireIntensity <= 1.6);
  assert.ok(a.camp.snowIntensity >= 0 && a.camp.snowIntensity <= 1.5);
  assert.ok(a.grainIntensity >= 0 && a.grainIntensity <= 1);
});
