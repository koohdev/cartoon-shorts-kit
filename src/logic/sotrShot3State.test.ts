import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_SHOT3_SETTINGS,
  SHOT3_DURATION_SEC,
  SHOT3_FPS,
  SHOT3_START_SEC,
  SHOT3_TOTAL_TICKS,
  shot3Controller,
} from "./sotrShot3State";

test("Shot 3 runs at 60 fps (300 frames / 5.0s) across Victors' Village kitchen beat", () => {
  const start = shot3Controller.computeFrame(0, "auto");
  const pour = shot3Controller.computeFrame(89, "auto");
  const pourNext = shot3Controller.computeFrame(90, "auto");
  const rub = shot3Controller.computeFrame(233, "auto");
  const end = shot3Controller.computeFrame(SHOT3_TOTAL_TICKS - 1, "auto");

  assert.equal(SHOT3_FPS, 60);
  assert.equal(SHOT3_TOTAL_TICKS, 300);
  assert.equal(start.globalTimeSec, SHOT3_START_SEC);
  assert.equal(end.globalTimeSec, SHOT3_START_SEC + SHOT3_DURATION_SEC);
  assert.equal(pour.pourActive, true);
  assert.ok(pour.glassFillLevel > start.glassFillLevel);
  assert.ok(pourNext.glassFillLevel >= pour.glassFillLevel);
  assert.ok(pourNext.pushAmount > pour.pushAmount);
  assert.equal(rub.eyeState, "rub");
  assert.ok(rub.handRubAmount > 0.5);
  assert.ok(start.voText.includes("drunk mentor"));
  assert.ok(rub.voText.includes("what broke him"));
});

test("Shot 3 push-in progresses monotonically and sanitizes settings cleanly", () => {
  const early = shot3Controller.computeFrame(0, "auto");
  const late = shot3Controller.computeFrame(SHOT3_TOTAL_TICKS - 1, "auto");
  assert.ok(late.pushAmount > early.pushAmount);
  assert.ok(late.heroPlane.scale > early.heroPlane.scale);

  const s = shot3Controller.sanitizeSettings({
    phaseMode: "window",
    rainIntensity: 9,
    lampWarmth: 0.05,
    showFlint: false,
  });
  assert.equal(s.phaseMode, "window");
  assert.equal(s.rainIntensity, 1.6);
  assert.equal(s.lampWarmth, 0.4);
  assert.equal(s.showFlint, false);
  assert.deepEqual(shot3Controller.sanitizeSettings(null), DEFAULT_SHOT3_SETTINGS);
});
