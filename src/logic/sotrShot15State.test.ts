import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_SHOT15_SETTINGS,
  SHOT15_DURATION_SEC,
  SHOT15_FPS,
  SHOT15_START_SEC,
  SHOT15_TOTAL_TICKS,
  shot15Controller,
} from "./sotrShot15State";

test("shot15Controller spans 5.0 seconds at 60 fps (01:10 - 01:15)", () => {
  assert.equal(SHOT15_FPS, 60);
  assert.equal(SHOT15_START_SEC, 70.0);
  assert.equal(SHOT15_DURATION_SEC, 5.0);
  assert.equal(SHOT15_TOTAL_TICKS, 300);

  const fStart = shot15Controller.computeFrame(0, "auto");
  const fEnd = shot15Controller.computeFrame(299, "auto");
  assert.equal(fStart.frameIndex, 0);
  assert.equal(fStart.globalTimeSec, 70.0);
  assert.equal(fEnd.frameIndex, 299);
  assert.equal(fEnd.globalTimeSec, 75.0);
});

test("shot15Controller sequences sprint catch-up, Lenore Dove spin, and monotonic geese walk", () => {
  const early = shot15Controller.computeFrame(24, "auto");
  const mid = shot15Controller.computeFrame(180, "auto");
  const late = shot15Controller.computeFrame(270, "auto");

  assert.equal(early.handsJoined, false);
  assert.equal(mid.handsJoined, true);
  assert.ok(mid.haymitchX > early.haymitchX);
  assert.ok(mid.skirtFlare > early.skirtFlare);

  // Monotonic geese walk and drift
  assert.ok(mid.gooseWalkPhase > early.gooseWalkPhase);
  assert.ok(late.gooseWalkPhase > mid.gooseWalkPhase);
  assert.ok(mid.gooseOffsetX < early.gooseOffsetX);
  assert.ok(late.gooseOffsetX < mid.gooseOffsetX);
  assert.ok(mid.breezePhase > early.breezePhase);
  assert.ok(late.pollenPhase > mid.pollenPhase);

  // Joined hands separation stays snug (~84px center-to-center)
  const sep = Math.abs(mid.lenoreX - mid.haymitchX);
  assert.ok(sep >= 72 && sep <= 96, `Expected snug clasp separation, got ${sep}`);
});

test("shot15Controller resolves phase presets cleanly and sanitizes malformed input", () => {
  const sprint = shot15Controller.computeFrame(0, "sprint");
  const spin = shot15Controller.computeFrame(0, "spin");
  const geese = shot15Controller.computeFrame(0, "geese");

  assert.equal(sprint.handsJoined, false);
  assert.equal(spin.handsJoined, true);
  assert.ok(geese.heroPlane.tx < spin.heroPlane.tx);

  const sanitized = shot15Controller.sanitizeSettings({
    phaseMode: "bogus" as never,
    playbackTick: 99999,
    sunlightIntensity: Number.NaN,
    breezeStrength: -5,
    showGeese: "yes" as never,
  });
  assert.equal(sanitized.phaseMode, DEFAULT_SHOT15_SETTINGS.phaseMode);
  assert.equal(sanitized.playbackTick, SHOT15_TOTAL_TICKS - 1);
  assert.equal(sanitized.sunlightIntensity, DEFAULT_SHOT15_SETTINGS.sunlightIntensity);
  assert.equal(sanitized.breezeStrength, 0.35);
  assert.equal(sanitized.showGeese, true);
});
