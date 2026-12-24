import assert from "node:assert/strict";
import test from "node:test";
import {
  DEFAULT_SHOT16_SETTINGS,
  SHOT16_DURATION_SEC,
  SHOT16_FPS,
  SHOT16_START_SEC,
  SHOT16_TOTAL_TICKS,
  SHOT16_VO_TEXT,
  shot16Controller,
} from "./sotrShot16State.ts";

test("shot16Controller runs 60fps across 5.0 seconds (01:15 - 01:20)", () => {
  assert.equal(SHOT16_FPS, 60);
  assert.equal(SHOT16_START_SEC, 75.0);
  assert.equal(SHOT16_DURATION_SEC, 5.0);
  assert.equal(SHOT16_TOTAL_TICKS, 300);

  const start = shot16Controller.computeFrame(0, "auto");
  const end = shot16Controller.computeFrame(299, "auto");
  assert.equal(start.globalTimeSec, 75.0);
  assert.equal(end.globalTimeSec, 80.0);
  assert.equal(start.voText, SHOT16_VO_TEXT);
  assert.ok(start.voText.includes("Covey"));
});

test("shot16Controller drives bellows, strumming, claps, and ribbon waves within smooth bounds", () => {
  const f0 = shot16Controller.computeFrame(0, "auto");
  const f1 = shot16Controller.computeFrame(140, "auto");
  const f2 = shot16Controller.computeFrame(290, "auto");

  // Monotonic ribbon & chimney smoke motion
  assert.ok(f1.ribbonWavePhase > f0.ribbonWavePhase);
  assert.ok(f2.ribbonWavePhase > f1.ribbonWavePhase);
  assert.ok(f2.chimneySmokePhase > f1.chimneySmokePhase);

  // Camera glides smoothly left-to-right across the porch
  assert.ok(f2.heroPlane.tx < f0.heroPlane.tx);

  for (let t = 0; t < SHOT16_TOTAL_TICKS; t += 12) {
    const f = shot16Controller.computeFrame(t, "auto");
    assert.ok(f.accordionBellows >= 0 && f.accordionBellows <= 1);
    assert.ok(f.clapPhase >= 0 && f.clapPhase <= 1);
    assert.ok(f.strumBlurAlpha >= 0.15 && f.strumBlurAlpha <= 0.9);
    assert.ok(f.footTapDeg >= 0 && f.footTapDeg <= 12.1);
    assert.ok(Math.abs(f.rockingChairDeg) <= 3.3);
  }
});

test("shot16Controller resolves porch, lenore, and covey camera presets", () => {
  const porch = shot16Controller.computeFrame(0, "porch");
  const lenore = shot16Controller.computeFrame(0, "lenore");
  const covey = shot16Controller.computeFrame(0, "covey");

  assert.equal(porch.frameIndex, 42);
  assert.equal(lenore.frameIndex, 154);
  assert.equal(covey.frameIndex, 242);
  assert.ok(lenore.heroPlane.scale > porch.heroPlane.scale);
  assert.notEqual(lenore.heroPlane.tx, covey.heroPlane.tx);
});

test("shot16Controller sanitizes malformed settings safely", () => {
  const cleaned = shot16Controller.sanitizeSettings({
    phaseMode: "broken" as never,
    playbackTick: 5000,
    sunbeamIntensity: -1,
    rhythmSpeed: 9,
    showNeighbors: "yes" as never,
  });

  assert.equal(cleaned.phaseMode, DEFAULT_SHOT16_SETTINGS.phaseMode);
  assert.equal(cleaned.playbackTick, SHOT16_TOTAL_TICKS - 1);
  assert.equal(cleaned.sunbeamIntensity, 0.3);
  assert.equal(cleaned.rhythmSpeed, 1.6);
  assert.equal(cleaned.showNeighbors, true);
});
