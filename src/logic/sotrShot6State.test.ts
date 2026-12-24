import assert from "node:assert/strict";
import test from "node:test";
import {
  DEFAULT_SHOT6_SETTINGS,
  SHOT6_DURATION_SEC,
  SHOT6_FPS,
  SHOT6_START_SEC,
  SHOT6_TOTAL_TICKS,
  shot6Controller,
} from "./sotrShot6State";

test("Shot6TimelineController runs 60fps across 300 frames (00:25 - 00:30)", () => {
  assert.equal(SHOT6_FPS, 60);
  assert.equal(SHOT6_START_SEC, 25.0);
  assert.equal(SHOT6_DURATION_SEC, 5.0);
  assert.equal(SHOT6_TOTAL_TICKS, 300);

  const start = shot6Controller.computeFrame(0, "auto");
  const mid = shot6Controller.computeFrame(150, "auto");
  const end = shot6Controller.computeFrame(299, "auto");

  assert.equal(start.globalTimeSec, 25.0);
  assert.equal(end.globalTimeSec, 30.0);
  assert.ok(end.pushAmount > mid.pushAmount && mid.pushAmount > start.pushAmount);
  assert.ok(end.cardTurnProgress > mid.cardTurnProgress && mid.cardTurnProgress > start.cardTurnProgress);
  assert.match(start.voText, /President Snow/);
  assert.match(end.voText, /special card/);
});

test("Shot6TimelineController resolves pinned phases, flash bursts, and sanitizes settings", () => {
  const est = shot6Controller.computeFrame(0, "establish");
  const card = shot6Controller.computeFrame(0, "card");
  const flash = shot6Controller.computeFrame(0, "flash");

  assert.equal(est.phaseLabel, "Grand Broadcast Hall");
  assert.equal(card.phaseLabel, "Turning Special Card");
  assert.equal(flash.phaseLabel, "Live Camera Flashes");
  assert.ok(flash.flashBurst >= 0.9);

  const clean = shot6Controller.sanitizeSettings({
    phaseMode: "invalid" as "auto",
    playbackTick: 9999,
    flashIntensity: 99,
    spotlightIntensity: -5,
    showFlares: false,
  });
  assert.equal(clean.phaseMode, DEFAULT_SHOT6_SETTINGS.phaseMode);
  assert.equal(clean.playbackTick, 299);
  assert.equal(clean.flashIntensity, 1.6);
  assert.equal(clean.spotlightIntensity, 0.4);
  assert.equal(clean.showFlares, false);
});
