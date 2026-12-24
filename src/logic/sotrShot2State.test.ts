import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_SHOT2_SETTINGS,
  SHOT2_DURATION_SEC,
  SHOT2_FPS,
  SHOT2_START_SEC,
  SHOT2_TOTAL_TICKS,
  shot2Controller,
} from "./sotrShot2State";

test("Shot 2 timeline runs at 60 fps (300 frames / 5.0s) across 3 distinct kinetic cuts", () => {
  const c1 = shot2Controller.computeFrame(20, "auto");
  const c1Next = shot2Controller.computeFrame(21, "auto");
  const c2 = shot2Controller.computeFrame(145, "auto");
  const c3 = shot2Controller.computeFrame(255, "auto");
  const end = shot2Controller.computeFrame(SHOT2_TOTAL_TICKS - 1, "auto");

  assert.equal(SHOT2_FPS, 60);
  assert.equal(SHOT2_TOTAL_TICKS, 300);
  assert.equal(c1.activeCut, "fuse");
  assert.equal(c2.activeCut, "squirrels");
  assert.equal(c3.activeCut, "forcefield");
  assert.ok(c1Next.fuseBurnProgress > c1.fuseBurnProgress);
  assert.ok(c1.globalTimeSec >= SHOT2_START_SEC);
  assert.equal(end.globalTimeSec, SHOT2_START_SEC + SHOT2_DURATION_SEC);
  assert.ok(c1.voText.includes("bomb"));
  assert.ok(c2.voText.includes("mutant"));
  assert.ok(c3.voText.includes("wall"));
});

test("Shot 2 force field rebound snaps the spinning axe backward smoothly mid-cut", () => {
  const incoming = shot2Controller.computeFrame(22, "forcefield");
  const impact = shot2Controller.computeFrame(46, "forcefield");
  const rebound = shot2Controller.computeFrame(88, "forcefield");

  assert.equal(incoming.axeRebounded, false);
  assert.equal(impact.axeRebounded, true);
  assert.equal(rebound.axeRebounded, true);
  assert.ok(rebound.axeX < incoming.axeX + 120);
  assert.ok(impact.fieldGlow > incoming.fieldGlow);
});

test("Shot 2 sanitizeSettings clamps sliders and validates cutMode", () => {
  const s = shot2Controller.sanitizeSettings({
    cutMode: "forcefield",
    fxIntensity: 99,
    playbackTick: -5,
    showSparks: false,
  });
  assert.equal(s.cutMode, "forcefield");
  assert.equal(s.fxIntensity, 1.6);
  assert.equal(s.playbackTick, 0);
  assert.equal(s.showSparks, false);
  assert.deepEqual(shot2Controller.sanitizeSettings(null), DEFAULT_SHOT2_SETTINGS);
});
