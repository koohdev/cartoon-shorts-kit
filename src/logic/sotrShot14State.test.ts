import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_SHOT14_SETTINGS,
  SHOT14_DURATION_SEC,
  SHOT14_FPS,
  SHOT14_START_SEC,
  SHOT14_TOTAL_TICKS,
  shot14Controller,
} from "./sotrShot14State";

test("Shot 14 constants match storyboard 01:05-01:10 at 60 fps", () => {
  assert.equal(SHOT14_START_SEC, 65);
  assert.equal(SHOT14_DURATION_SEC, 5);
  assert.equal(SHOT14_FPS, 60);
  assert.equal(SHOT14_TOTAL_TICKS, 300);
});

test("sanitizeSettings enforces safe bounds and falls back cleanly", () => {
  const def = shot14Controller.sanitizeSettings(null);
  assert.deepEqual(def, DEFAULT_SHOT14_SETTINGS);

  const clamped = shot14Controller.sanitizeSettings({
    phaseMode: "invalid" as unknown as "auto",
    playbackTick: 9999,
    smokeDensity: 12,
    lanternWarmth: 0.05,
    showHeroes: false,
  });
  assert.equal(clamped.phaseMode, "auto");
  assert.equal(clamped.playbackTick, SHOT14_TOTAL_TICKS - 1);
  assert.equal(clamped.smokeDensity, 1.8);
  assert.equal(clamped.lanternWarmth, 0.4);
  assert.equal(clamped.showHeroes, false);
});

test("3-beat auto sequence progresses smoothly from trade -> grimace -> alley", () => {
  const trade = shot14Controller.computeFrame(40, "auto", 1, 1);
  const grimace = shot14Controller.computeFrame(170, "auto", 1, 1);
  const alley = shot14Controller.computeFrame(260, "auto", 1, 1);

  assert.equal(trade.resolvedPhase, "trade");
  assert.equal(grimace.resolvedPhase, "grimace");
  assert.equal(alley.resolvedPhase, "alley");

  assert.ok(trade.globalTimeSec >= 65 && trade.globalTimeSec < 67);
  assert.ok(grimace.grimaceStrength > 0.7);
  assert.ok(grimace.minerLaugh > 0.7);
  assert.ok(alley.sleeveWipe > 0.5);
  assert.ok(alley.shoulderClap > 0.5);
  assert.ok(alley.progress > grimace.progress && grimace.progress > trade.progress);
  assert.equal(trade.voText, "He hated the taste of alcohol back then.");
});

test("manual phase overrides hold distinct camera framings and SVG transforms", () => {
  const trade = shot14Controller.computeFrame(0, "trade", 1, 1);
  const grimace = shot14Controller.computeFrame(0, "grimace", 1, 1);
  const alley = shot14Controller.computeFrame(0, "alley", 1, 1);

  assert.equal(trade.resolvedPhase, "trade");
  assert.equal(grimace.resolvedPhase, "grimace");
  assert.equal(alley.resolvedPhase, "alley");
  assert.ok(grimace.heroPlane.scale > trade.heroPlane.scale);
  assert.ok(trade.heroPlane.scale > alley.heroPlane.scale);
  assert.match(shot14Controller.toSvgTransform(grimace.heroPlane), /^translate\(.+\) scale\(.+\)$/);
});
