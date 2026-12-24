import test from "node:test";
import assert from "node:assert/strict";
import {
  ALL_CHARACTER_LIST,
  CAMP_CHARACTER_LIST,
  CHARACTER_ROSTER,
  CITADEL_CHARACTER_LIST,
  CLOCK_CHARACTER_LIST,
  COMBAT_ANIMATION_OPTIONS,
  CUTOUT_ANIMATION_OPTIONS,
  HELD_PROP_OPTIONS,
  WEAPON_PROP_OPTIONS,
  computeCutoutFrame,
  getDefaultCharacterVariants,
  isCombatAction,
  isTwoHandProp,
  isValidCharacterId,
  isWeaponProp,
  resolveCharacterConfig,
  resolveEffectiveHeldProp,
  resolveWeaponCombatVfx,
} from "./index";

test("reusable character roster includes Silver Surfer and scene rosters", () => {
  assert.ok(isValidCharacterId("surfer"));
  assert.ok(isValidCharacterId("kang"));
  assert.equal(isValidCharacterId("galactus"), false);

  assert.equal(ALL_CHARACTER_LIST.length, 17);
  assert.equal(CLOCK_CHARACTER_LIST.length, 11);
  assert.ok(isValidCharacterId("katniss"));
  assert.ok(isValidCharacterId("finnick"));
  assert.ok(isValidCharacterId("cashmere"));
  assert.ok(CAMP_CHARACTER_LIST.some((c) => c.id === "surfer"));
  assert.ok(CITADEL_CHARACTER_LIST.some((c) => c.id === "surfer"));
  assert.ok(CITADEL_CHARACTER_LIST.some((c) => c.id === "kang"));

  const defaults = getDefaultCharacterVariants();
  assert.equal(defaults.surfer, "classic");
  assert.equal(defaults.kang, "remains");
  assert.equal(defaults.doom, "unmasked");
  assert.equal(defaults.katniss, "arena");
  assert.equal(defaults.finnick, "arena");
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

  const fallback = resolveCharacterConfig("surfer", "nonexistent");
  assert.equal(fallback.variant.id, CHARACTER_ROSTER.surfer.defaultVariant);
});

test("computeCutoutFrame enforces stepped animation rules including side walking, carrying, and holding", () => {
  assert.equal(CUTOUT_ANIMATION_OPTIONS.length, 11);

  // Hop-Waddle tilts ±7° and hops vertically on steps 0 & 2
  const walk0 = computeCutoutFrame("walk", 0);
  const walk2 = computeCutoutFrame("walk", 2);
  assert.equal(walk0.bodyTiltDeg, -7);
  assert.equal(walk0.bodyBounceY, -6.5);
  assert.equal(walk2.bodyTiltDeg, 7);
  assert.equal(walk2.rightFootY, -3.5);

  // Side-to-side stroll translates horizontally from left to right and flips to walk back
  const strollStart = computeCutoutFrame("stroll", 0, 80);
  const strollMid = computeCutoutFrame("stroll", 11, 80);
  const strollBack = computeCutoutFrame("stroll", 16, 80);
  assert.equal(strollStart.offsetX, -80);
  assert.equal(strollStart.facingFlip, 1);
  assert.equal(strollMid.offsetX, 80);
  assert.equal(strollBack.facingFlip, -1);

  // March moves left-to-right continuously
  const march0 = computeCutoutFrame("march", 0, 100);
  const marchEnd = computeCutoutFrame("march", 19, 100);
  assert.ok(march0.offsetX < 0);
  assert.ok(marchEnd.offsetX > 0);
  assert.equal(marchEnd.facingFlip, 1);

  // Carry walk uses two-hand carry mode with horizontal travel
  const carry0 = computeCutoutFrame("carry", 0, 80);
  assert.equal(carry0.carryMode, "two-hand");
  assert.ok(carry0.offsetX < 0);

  // Hold prop enters one-hand hold mode and lifts arm on peak frame
  const holdPeak = computeCutoutFrame("hold", 4);
  assert.equal(holdPeak.carryMode, "one-hand");
  assert.ok(holdPeak.rightArmAngleDelta < -40);

  // Cheer raises arms with open hand swap
  const cheer1 = computeCutoutFrame("cheer", 1);
  assert.equal(cheer1.armPose, "raised");
  assert.equal(cheer1.handSwap, "open");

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

test("held & carried props resolve sensible defaults for carry, hold, and combat actions", () => {
  assert.equal(HELD_PROP_OPTIONS.length, 22);
  assert.equal(WEAPON_PROP_OPTIONS.length, 16);
  assert.equal(isTwoHandProp("firewood"), true);
  assert.equal(isTwoHandProp("crate"), true);
  assert.equal(isTwoHandProp("lantern"), false);
  assert.equal(isWeaponProp("sword"), true);
  assert.equal(isWeaponProp("katana"), true);
  assert.equal(isWeaponProp("blaster"), true);
  assert.equal(isWeaponProp("bow"), true);
  assert.equal(isWeaponProp("trident"), true);
  assert.equal(isWeaponProp("wire-spool"), true);
  assert.equal(isWeaponProp("fishing-net"), true);
  assert.equal(isWeaponProp("dagger"), true);
  assert.equal(isWeaponProp("gladius"), true);
  assert.equal(isWeaponProp("throwing-knives"), true);
  assert.equal(isWeaponProp("lantern"), false);

  assert.equal(resolveEffectiveHeldProp("none", "carry", "beast"), "firewood");
  assert.equal(resolveEffectiveHeldProp("none", "carry", "doom"), "crate");
  assert.equal(resolveEffectiveHeldProp("none", "hold", "surfer"), "cosmic-orb");
  assert.equal(resolveEffectiveHeldProp("none", "duel", "nightcrawler"), "sword");
  assert.equal(resolveEffectiveHeldProp("none", "duel", "katniss"), "bow");
  assert.equal(resolveEffectiveHeldProp("none", "duel", "finnick"), "trident");
  assert.equal(resolveEffectiveHeldProp("none", "duel", "enobaria"), "dagger");
  assert.equal(resolveEffectiveHeldProp("none", "duel", "gloss"), "gladius");
  assert.equal(resolveEffectiveHeldProp("none", "shoot", "cashmere"), "throwing-knives");
  assert.equal(resolveEffectiveHeldProp("none", "hold", "beetee"), "wire-spool");
  assert.equal(resolveEffectiveHeldProp("none", "hold", "mags"), "fishing-net");
  assert.equal(resolveEffectiveHeldProp("none", "shoot", "kang"), "blaster");
  assert.equal(resolveEffectiveHeldProp("none", "block", "magneto"), "shield");
  assert.equal(resolveEffectiveHeldProp("none", "strike", "beast"), "hammer");
  assert.equal(resolveEffectiveHeldProp("lantern", "stroll", "doom"), "lantern");
});

test("combat animation frames produce distinct lunge, slash, slam, blast, parry, and recoil states", () => {
  assert.equal(COMBAT_ANIMATION_OPTIONS.length, 6);
  assert.equal(isCombatAction("duel"), true);
  assert.equal(isCombatAction("slash"), true);
  assert.equal(isCombatAction("strike"), true);
  assert.equal(isCombatAction("shoot"), true);
  assert.equal(isCombatAction("block"), true);
  assert.equal(isCombatAction("hit"), true);
  assert.equal(isCombatAction("idle"), false);

  const duelClash = computeCutoutFrame("duel", 3, 96);
  assert.equal(duelClash.combatVfx, "impact");
  assert.ok(duelClash.offsetX > 30);
  assert.equal(duelClash.vfxIntensity, 1);

  const slashPeak = computeCutoutFrame("slash", 1);
  assert.equal(slashPeak.combatVfx, "slash");
  assert.ok(slashPeak.weaponAngleOffset > 20);

  const strikeSlam = computeCutoutFrame("strike", 2);
  assert.equal(strikeSlam.combatVfx, "slam");
  assert.ok(strikeSlam.bodySquashX > 1);

  const shootFire = computeCutoutFrame("shoot", 4);
  assert.equal(shootFire.combatVfx, "blast");

  const blockParry = computeCutoutFrame("block", 2);
  assert.equal(blockParry.combatVfx, "block");

  const hitRecoil = computeCutoutFrame("hit", 1);
  assert.equal(hitRecoil.combatVfx, "hit");
  assert.ok(hitRecoil.offsetX < 0);

  assert.equal(resolveWeaponCombatVfx("blast", "bow"), "arrow");
  assert.equal(resolveWeaponCombatVfx("blast", "throwing-knives"), "knife");
  assert.equal(resolveWeaponCombatVfx("blast", "dagger"), "knife");
  assert.equal(resolveWeaponCombatVfx("blast", "blaster"), "blast");
  assert.equal(resolveWeaponCombatVfx("blast", "cosmic-orb"), "blast");
  assert.equal(resolveWeaponCombatVfx("blast", "sword"), "slash");
});
