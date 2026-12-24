import test from "node:test";
import assert from "node:assert/strict";
import { SHOT18_TOTAL_TICKS, shot18Controller } from "./sotrShot18State";

test("Shot18TimelineController sanitizes settings and clamps numeric ranges", () => {
  const s = shot18Controller.sanitizeSettings({
    playbackTick: 9999,
    windStrength: -2,
    flashIntensity: 5,
  });
  assert.equal(s.playbackTick, SHOT18_TOTAL_TICKS - 1);
  assert.ok(s.windStrength >= 0.3 && s.windStrength <= 1.8);
  assert.ok(s.flashIntensity >= 0.1 && s.flashIntensity <= 1.8);
});

test("Shot18TimelineController computes valid transforms for all phase modes", () => {
  for (const mode of ["auto", "stage", "drusilla", "bowls"] as const) {
    const frame = shot18Controller.computeFrame(120, mode, 1.0, 1.0);
    assert.ok(frame.progress >= 0 && frame.progress <= 1);
    assert.ok(shot18Controller.toSvgTransform(frame.stagePlane).includes("translate("));
  }
});
