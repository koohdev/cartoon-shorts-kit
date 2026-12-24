import assert from "node:assert/strict";
import test from "node:test";
import {
  DEFAULT_SHOT12_SETTINGS,
  SHOT12_DURATION_SEC,
  SHOT12_FPS,
  SHOT12_START_SEC,
  SHOT12_TOTAL_TICKS,
  SHOT12_VO_TEXT,
  shot12Controller,
} from "./sotrShot12State.ts";

test("shot12Controller runs 60fps across 5.0 seconds (00:55 - 01:00)", () => {
  assert.equal(SHOT12_FPS, 60);
  assert.equal(SHOT12_START_SEC, 55.0);
  assert.equal(SHOT12_DURATION_SEC, 5.0);
  assert.equal(SHOT12_TOTAL_TICKS, 300);

  const start = shot12Controller.computeFrame(0, "auto");
  const end = shot12Controller.computeFrame(299, "auto");
  assert.equal(start.globalTimeSec, 55.0);
  assert.equal(end.globalTimeSec, 60.0);
  assert.equal(start.voText, SHOT12_VO_TEXT);
  assert.ok(start.voText.includes("coal mine fire"));
});

test("shot12Controller drives spinning wheel, swinging bell, rescue drag, and smoke monotonically", () => {
  const f0 = shot12Controller.computeFrame(0, "auto");
  const f1 = shot12Controller.computeFrame(140, "auto");
  const f2 = shot12Controller.computeFrame(290, "auto");

  // Spinning steel wheel & smoke/splinter cycles strictly advance
  assert.ok(f1.wheelDeg > f0.wheelDeg);
  assert.ok(f2.wheelDeg > f1.wheelDeg);
  assert.ok(f2.smokePhase > f1.smokePhase && f1.smokePhase > f0.smokePhase);
  assert.ok(f2.splinterPhase > f1.splinterPhase);
  assert.ok(f2.dustPhase > f1.dustPhase && f1.dustPhase > f0.dustPhase);
  assert.ok(f2.familyRunPhase > f1.familyRunPhase);
  assert.ok(f2.runPhaseA > f1.runPhaseA && f1.runPhaseA > f0.runPhaseA);
  assert.ok(f2.runPhaseInj > f1.runPhaseInj && f2.runPhaseB > f1.runPhaseB);

  // Rescue miners drag injured teammate forward cleanly
  assert.ok(f2.rescueOffsetX > f1.rescueOffsetX && f1.rescueOffsetX >= f0.rescueOffsetX);

  // Warning bell swings safely within bounds
  for (let t = 0; t < SHOT12_TOTAL_TICKS; t += 15) {
    const f = shot12Controller.computeFrame(t, "auto");
    assert.ok(f.bellSwingDeg >= -28.1 && f.bellSwingDeg <= 28.1);
    assert.ok(f.mudSplash >= 0 && f.mudSplash <= 1);
  }
});

test("shot12Controller resolves shaft, rescue, and bell camera presets", () => {
  const shaft = shot12Controller.computeFrame(0, "shaft");
  const rescue = shot12Controller.computeFrame(0, "rescue");
  const bell = shot12Controller.computeFrame(0, "bell");

  assert.equal(shaft.frameIndex, 54);
  assert.equal(rescue.frameIndex, 162);
  assert.equal(bell.frameIndex, 246);
  assert.notEqual(shaft.minePlane.tx, rescue.minePlane.tx);
  assert.notEqual(bell.minePlane.ty, rescue.minePlane.ty);
});

test("shot12Controller sanitizes malformed settings safely", () => {
  const cleaned = shot12Controller.sanitizeSettings({
    phaseMode: "invalid" as never,
    playbackTick: 9999,
    fireIntensity: -2,
    smokeDensity: 12,
    showCaptions: "yes" as never,
  });
  assert.equal(cleaned.phaseMode, DEFAULT_SHOT12_SETTINGS.phaseMode);
  assert.equal(cleaned.playbackTick, SHOT12_TOTAL_TICKS - 1);
  assert.equal(cleaned.fireIntensity, 0.4);
  assert.equal(cleaned.smokeDensity, 1.8);
  assert.equal(cleaned.showCaptions, true);
});
