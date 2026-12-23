import test from "node:test";
import assert from "node:assert/strict";
import {
  ALL_CHARACTER_LIST,
  CAMP_CHARACTER_LIST,
  CHARACTER_ROSTER,
  CITADEL_CHARACTER_LIST,
  CUTOUT_ANIMATION_OPTIONS,
  computeCutoutFrame,
  getDefaultCharacterVariants,
  isValidCharacterId,
  resolveCharacterConfig,
} from "./index";

test("reusable character roster includes Silver Surfer and scene rosters", () => {
  assert.ok(isValidCharacterId("surfer"));
  assert.ok(isValidCharacterId("kang"));
  assert.equal(isValidCharacterId("galactus"), false);

  assert.equal(ALL_CHARACTER_LIST.length, 6);
  assert.ok(CAMP_CHARACTER_LIST.some((c) => c.id === "surfer"));
  assert.ok(CITADEL_CHARACTER_LIST.some((c) => c.id === "surfer"));
  assert.ok(CITADEL_CHARACTER_LIST.some((c) => c.id === "kang"));

  const defaults = getDefaultCharacterVariants();
  assert.equal(defaults.surfer, "classic");
  assert.equal(defaults.kang, "remains");
  assert.equal(defaults.doom, "unmasked");
});

test("resolveCharacterConfig resolves Silver Surfer variants, surfboard mount, and palettes", () => {
  const classic = resolveCharacterConfig("surfer", "classic");
  assert.equal(classic.mountProp, "cosmic-surfboard");
  assert.equal(classic.aura, "power-cosmic");
  assert.equal(classic.torsoStyle, "surfer-chrome");
  assert.equal(classic.definition.anatomy.eyeStyle, "cosmic-white");

  const black = resolveCharacterConfig("surfer", "black");
  assert.equal(black.facialMarks, "surfer-black-cracks");
  assert.equal(black.palette.skinMid, "#2A3045");
  assert.equal(black.mountProp, "cosmic-surfboard");

  // Unknown variant safely falls back to default
  const fallback = resolveCharacterConfig("surfer", "nonexistent");
  assert.equal(fallback.variant.id, CHARACTER_ROSTER.surfer.defaultVariant);
});

test("computeCutoutFrame enforces South Park stepped animation rules across all 6 modes", () => {
  assert.equal(CUTOUT_ANIMATION_OPTIONS.length, 6);

  // Hop-Waddle tilts ±7° and hops vertically on steps 0 & 2
  const walk0 = computeCutoutFrame("walk", 0);
  const walk2 = computeCutoutFrame("walk", 2);
  assert.equal(walk0.bodyTiltDeg, -7);
  assert.equal(walk0.bodyBounceY, -6.5);
  assert.equal(walk2.bodyTiltDeg, 7);
  assert.equal(walk2.rightFootY, -3.5);

  // Flap Head hinges top half on mouth split
  const flap0 = computeCutoutFrame("flap", 0);
  const flap1 = computeCutoutFrame("flap", 1);
  assert.equal(flap0.headFlapDeg, -18);
  assert.equal(flap1.headFlapDeg, 0);

  // Gesture snaps arm raised with hand swap
  const gesture1 = computeCutoutFrame("gesture", 1);
  assert.equal(gesture1.armPose, "raised");
  assert.equal(gesture1.handSwap, "point");

  // Turn uses 1-frame horizontal scale flip (-100% X)
  const turn3 = computeCutoutFrame("turn", 3);
  const turn4 = computeCutoutFrame("turn", 4);
  assert.equal(turn3.facingFlip, 1);
  assert.equal(turn3.eyeState, "wide");
  assert.equal(turn4.facingFlip, -1);
});
