import assert from "node:assert/strict";
import test from "node:test";
import {
  DEFAULT_SHOT17_SETTINGS,
  SHOT17_DURATION_SEC,
  SHOT17_FPS,
  SHOT17_START_SEC,
  SHOT17_TOTAL_TICKS,
  SHOT17_VO_TEXT,
  shot17Controller,
} from "./sotrShot17State.ts";

test("shot17Controller runs 60fps across 5.0 seconds (01:20 - 01:25)", () => {
  assert.equal(SHOT17_FPS, 60);
  assert.equal(SHOT17_START_SEC, 80.0);
  assert.equal(SHOT17_DURATION_SEC, 5.0);
  assert.equal(SHOT17_TOTAL_TICKS, 300);

  const start = shot17Controller.computeFrame(0, "auto");
  const end = shot17Controller.computeFrame(299, "auto");
  assert.equal(start.globalTimeSec, 80.0);
  assert.equal(end.globalTimeSec, 85.0);
  assert.equal(start.voText, SHOT17_VO_TEXT);
  assert.ok(start.voText.includes("Haymitch loved her"));
});

test("shot17Controller advances gumdrop handoff, crowd march, dust, and passersby monotonically", () => {
  const f0 = shot17Controller.computeFrame(0, "auto");
  const f1 = shot17Controller.computeFrame(150, "auto");
  const f2 = shot17Controller.computeFrame(299, "auto");

  assert.equal(f0.handoffProgress, 0);
  assert.ok(f1.handoffProgress > 0.3 && f1.handoffProgress < 0.8);
  assert.equal(f2.handoffProgress, 1);

  // Bag travels cleanly from Haymitch (left) across to Lenore Dove (right)
  assert.ok(f2.bagOffsetX > f1.bagOffsetX && f1.bagOffsetX > f0.bagOffsetX);

  // Crowd, dust, smoke, and foreground passersby all progress cleanly
  assert.ok(f2.crowdMarchPhase > f1.crowdMarchPhase && f1.crowdMarchPhase > f0.crowdMarchPhase);
  assert.ok(f2.dustPhase > f1.dustPhase && f1.dustPhase > f0.dustPhase);
  assert.ok(f2.passerLeftX > f0.passerLeftX);
  assert.ok(f2.passerRightX < f0.passerRightX);
});

test("shot17Controller resolves street, gumdrops, and crowd camera presets", () => {
  const street = shot17Controller.computeFrame(0, "street");
  const gumdrops = shot17Controller.computeFrame(0, "gumdrops");
  const crowd = shot17Controller.computeFrame(0, "crowd");

  assert.equal(street.frameIndex, 38);
  assert.equal(gumdrops.frameIndex, 148);
  assert.equal(crowd.frameIndex, 246);
  assert.ok(gumdrops.heroPlane.scale > street.heroPlane.scale);
  assert.notEqual(gumdrops.heroPlane.ty, crowd.heroPlane.ty);
});

test("shot17Controller sanitizes malformed settings safely", () => {
  const cleaned = shot17Controller.sanitizeSettings({
    phaseMode: "invalid" as never,
    playbackTick: -45,
    dustIntensity: 8.5,
    overcastDepth: -0.2,
    showCrowd: "yes" as never,
  });

  assert.equal(cleaned.phaseMode, DEFAULT_SHOT17_SETTINGS.phaseMode);
  assert.equal(cleaned.playbackTick, 0);
  assert.equal(cleaned.dustIntensity, 1.8);
  assert.equal(cleaned.overcastDepth, 0.3);
  assert.equal(cleaned.showCrowd, true);
});
