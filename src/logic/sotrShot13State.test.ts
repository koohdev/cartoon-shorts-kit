import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_SHOT13_SETTINGS,
  SHOT13_DURATION_SEC,
  SHOT13_FPS,
  SHOT13_START_SEC,
  SHOT13_TOTAL_TICKS,
  SHOT13_VO_TEXT,
  shot13Controller,
} from "./sotrShot13State";

test("shot13Controller runs 5.0s at 60 fps (01:00 - 01:05) with smooth stages", () => {
  assert.equal(SHOT13_FPS, 60);
  assert.equal(SHOT13_START_SEC, 60.0);
  assert.equal(SHOT13_DURATION_SEC, 5.0);
  assert.equal(SHOT13_TOTAL_TICKS, 300);
  assert.ok(SHOT13_VO_TEXT.includes("Hattie Meeny"));

  const start = shot13Controller.computeFrame(0, "auto");
  const mid = shot13Controller.computeFrame(165, "auto");
  const end = shot13Controller.computeFrame(299, "auto");

  assert.equal(start.globalTimeSec, 60.0);
  assert.equal(end.globalTimeSec, 65.0);
  assert.equal(start.haymitchStage, "pack");
  assert.equal(mid.haymitchStage, "sling");
  assert.equal(end.haymitchStage, "exit");
  assert.ok(end.exitProgress > 0.99);
  assert.ok(end.corkSeatDepth > start.corkSeatDepth);
  assert.ok(end.heroPlane.tx < start.heroPlane.tx);
});

test("shot13Controller strikes cork mallet crisply and supports camera presets", () => {
  let maxStrike = 0;
  let minStrike = 1;
  let sawBurst = false;
  for (let i = 0; i < SHOT13_TOTAL_TICKS; i++) {
    const f = shot13Controller.computeFrame(i, "auto");
    maxStrike = Math.max(maxStrike, f.malletStrike);
    minStrike = Math.min(minStrike, f.malletStrike);
    if (f.corkImpactBurst > 0.8) sawBurst = true;
  }
  assert.ok(maxStrike > 0.95);
  assert.ok(minStrike < 0.16);
  assert.ok(sawBurst);

  const still = shot13Controller.computeFrame(0, "still");
  const bench = shot13Controller.computeFrame(0, "bench");
  const door = shot13Controller.computeFrame(0, "door");
  assert.ok(still.heroPlane.scale > 1.2);
  assert.ok(bench.heroPlane.scale > 1.2);
  assert.ok(door.heroPlane.tx < still.heroPlane.tx);
});

test("shot13Controller sanitizes malformed settings safely", () => {
  const clean = shot13Controller.sanitizeSettings({
    phaseMode: "invalid" as never,
    playbackTick: 9999,
    steamDensity: -5,
    lanternWarmth: 99,
    showCaptions: "yes" as never,
  });
  assert.equal(clean.phaseMode, DEFAULT_SHOT13_SETTINGS.phaseMode);
  assert.equal(clean.playbackTick, SHOT13_TOTAL_TICKS - 1);
  assert.equal(clean.steamDensity, 0.3);
  assert.equal(clean.lanternWarmth, 1.8);
  assert.equal(clean.showCaptions, DEFAULT_SHOT13_SETTINGS.showCaptions);
});
