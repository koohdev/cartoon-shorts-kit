import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_HAYMITCH_SETTINGS,
  SHOT1_DURATION_SEC,
  SHOT1_FPS,
  SHOT1_TOTAL_TICKS,
  computeShot1State,
  planeTransformCss,
  resolvePhaseTick,
  sanitizeHaymitchSettings,
} from "./haymitchShot1State";

test("Shot 1 timeline runs at 60 fps (300 frames over 5.0s) and cycles cleanly", () => {
  const start = computeShot1State(0, "auto");
  const next = computeShot1State(1, "auto");
  const end = computeShot1State(SHOT1_TOTAL_TICKS - 1, "auto");
  const wrapped = computeShot1State(SHOT1_TOTAL_TICKS, "auto");

  assert.equal(SHOT1_FPS, 60);
  assert.equal(SHOT1_TOTAL_TICKS, 300);
  assert.equal(start.timeSec, 0);
  assert.equal(end.timeSec, SHOT1_DURATION_SEC);
  assert.equal(wrapped.frameIndex, 0);
  assert.ok(next.progress > start.progress);
  assert.equal(start.dollyAmount, 0);
  assert.equal(end.dollyAmount, 1);
});

test("Shot 1 detonation triggers smooth blast spike, rupture opening, water surge, and head whip", () => {
  const pre = computeShot1State(10, "auto");
  const blast = computeShot1State(35, "auto");
  const blastNext = computeShot1State(36, "auto");
  const wide = computeShot1State(268, "auto");

  assert.ok(blast.blastFlash > pre.blastFlash);
  assert.ok(blast.ruptureOpen > pre.ruptureOpen);
  assert.ok(wide.waterSurge > pre.waterSurge);
  assert.ok(blast.headWhipDeg < -18);
  assert.notEqual(blast.cableSwingDeg, blastNext.cableSwingDeg);
  assert.equal(blast.eyeState, "squint");
  assert.equal(blast.gripWhiteKnuckle, 1);
  assert.ok(pre.voText.includes("Haymitch Abernathy"));
  assert.ok(wide.voText.includes("break the whole arena"));
});

test("Shot 1 differential 2.5D parallax scales foreground faster than background", () => {
  const tight = computeShot1State(0, "auto");
  const wide = computeShot1State(280, "auto");

  assert.ok(tight.fgPlane.scale > tight.heroPlane.scale);
  assert.ok(tight.heroPlane.scale > tight.tankPlane.scale);
  assert.ok(tight.tankPlane.scale > tight.bgPlane.scale);
  assert.equal(wide.bgPlane.scale, 1);
  assert.equal(wide.tankPlane.scale, 1);
  assert.equal(wide.heroPlane.scale, 1);
  assert.equal(wide.fgPlane.scale, 1);
  assert.ok(planeTransformCss(wide.heroPlane).includes("scale(1)"));
});

test("resolvePhaseTick maps camera phase presets deterministically at 60 fps", () => {
  assert.equal(resolvePhaseTick("impact", 200), 41);
  assert.equal(resolvePhaseTick("dolly", 0), 155);
  assert.equal(resolvePhaseTick("wide", 30), 268);
  assert.equal(resolvePhaseTick("auto", -1), SHOT1_TOTAL_TICKS - 1);
});

test("sanitizeHaymitchSettings validates enums, clamps sliders, and handles invalid inputs", () => {
  const sanitized = sanitizeHaymitchSettings({
    cameraPhase: "dolly",
    playbackTick: 999,
    blastIntensity: 4.5,
    waterIntensity: -2,
    showCaptions: false,
    showDebris: false,
    showBatMutts: false,
    showCables: false,
    playing: false,
  });

  assert.equal(sanitized.cameraPhase, "dolly");
  assert.equal(sanitized.playbackTick, SHOT1_TOTAL_TICKS - 1);
  assert.equal(sanitized.blastIntensity, 1.6);
  assert.equal(sanitized.waterIntensity, 0.3);
  assert.equal(sanitized.showCaptions, false);
  assert.equal(sanitized.showDebris, false);
  assert.equal(sanitized.showBatMutts, false);
  assert.equal(sanitized.showCables, false);
  assert.equal(sanitized.playing, false);

  const fallback = sanitizeHaymitchSettings({
    cameraPhase: "zoom" as never,
    blastIntensity: Number.NaN,
  });
  assert.equal(fallback.cameraPhase, DEFAULT_HAYMITCH_SETTINGS.cameraPhase);
  assert.equal(fallback.blastIntensity, 0.4);
  assert.deepEqual(sanitizeHaymitchSettings(null), DEFAULT_HAYMITCH_SETTINGS);
});
