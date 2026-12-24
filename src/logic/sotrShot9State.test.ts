import assert from "node:assert/strict";
import test from "node:test";
import {
  DEFAULT_SHOT9_SETTINGS,
  DISTRICT_TRIMS,
  SHOT9_DURATION_SEC,
  SHOT9_FPS,
  SHOT9_TOTAL_TICKS,
  SHOT9_TRIBUTE_COUNT,
  shot9Controller,
} from "./sotrShot9State.ts";

test("shot9Controller uses 60fps across 5 seconds (300 frames) and 48 tributes", () => {
  assert.equal(SHOT9_FPS, 60);
  assert.equal(SHOT9_DURATION_SEC, 5.0);
  assert.equal(SHOT9_TOTAL_TICKS, 300);
  assert.equal(SHOT9_TRIBUTE_COUNT, 48);
  assert.equal(DISTRICT_TRIMS.length, 12);
});

test("shot9Controller flash-cuts in and spins smoothly overhead without reversing", () => {
  const f0 = shot9Controller.computeFrame(0, "auto");
  const f15 = shot9Controller.computeFrame(15, "auto");
  const f150 = shot9Controller.computeFrame(150, "auto");
  const f299 = shot9Controller.computeFrame(299, "auto");
  assert.ok(f0.flashCut > 0.85, "entry frame hits crisp flash-cut bloom");
  assert.ok(f150.flashCut === 0, "flash-cut clears cleanly");
  assert.ok(f0.spinDeg < f15.spinDeg && f15.spinDeg < f150.spinDeg && f150.spinDeg < f299.spinDeg);
  assert.ok(f0.cloakWave < f150.cloakWave && f150.cloakWave < f299.cloakWave);
});

test("shot9Controller assigns 4 tributes per district across all 12 districts", () => {
  const counts = new Map<number, number>();
  for (let i = 0; i < 48; i++) {
    const spec = shot9Controller.getTributeSpec(i);
    counts.set(spec.district, (counts.get(spec.district) ?? 0) + 1);
  }
  assert.equal(counts.size, 12);
  for (let d = 1; d <= 12; d++) {
    assert.equal(counts.get(d), 4);
  }
});

test("shot9Controller sanitizes malformed settings safely", () => {
  const cleaned = shot9Controller.sanitizeSettings({
    phaseMode: "invalid" as never,
    playbackTick: 5000,
    windStrength: -2,
    flowerVibrance: Number.NaN,
  });
  assert.equal(cleaned.phaseMode, DEFAULT_SHOT9_SETTINGS.phaseMode);
  assert.equal(cleaned.playbackTick, SHOT9_TOTAL_TICKS - 1);
  assert.equal(cleaned.windStrength, 0.3);
  assert.equal(cleaned.flowerVibrance, 0.4);
});
