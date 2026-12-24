import assert from "node:assert/strict";
import test from "node:test";
import {
  DEFAULT_SHOT7_SETTINGS,
  SHOT7_DURATION_SEC,
  SHOT7_FPS,
  SHOT7_START_SEC,
  SHOT7_TOTAL_TICKS,
  shot7Controller,
} from "./sotrShot7State";

test("Shot7TimelineController runs 60fps across 300 frames (00:30 - 00:35)", () => {
  assert.equal(SHOT7_FPS, 60);
  assert.equal(SHOT7_START_SEC, 30.0);
  assert.equal(SHOT7_DURATION_SEC, 5.0);
  assert.equal(SHOT7_TOTAL_TICKS, 300);

  const start = shot7Controller.computeFrame(0, "auto");
  const end = shot7Controller.computeFrame(299, "auto");

  assert.equal(start.globalTimeSec, 30.0);
  assert.equal(end.globalTimeSec, 35.0);
  assert.ok(end.smokeDrift > start.smokeDrift);
  assert.ok(end.fistTension >= start.fistTension);
  assert.match(start.voText, /two rebels died/);
  assert.match(end.voText, /Capitol citizen/);
});

test("Shot7TimelineController resolves pinned phases and sanitizes settings", () => {
  const wide = shot7Controller.computeFrame(0, "wide");
  const screen = shot7Controller.computeFrame(0, "screen");
  const crowd = shot7Controller.computeFrame(0, "crowd");

  assert.equal(wide.phaseLabel, "Outdoor Seam Broadcast");
  assert.equal(screen.phaseLabel, "Snow Static Projection");
  assert.equal(crowd.phaseLabel, "Silent Miners & Kids");

  const clean = shot7Controller.sanitizeSettings({
    phaseMode: "bogus" as "auto",
    playbackTick: -50,
    staticIntensity: 9,
    screenGlow: 0.01,
    showSmoke: false,
  });
  assert.equal(clean.phaseMode, DEFAULT_SHOT7_SETTINGS.phaseMode);
  assert.equal(clean.playbackTick, 0);
  assert.equal(clean.staticIntensity, 1.6);
  assert.equal(clean.screenGlow, 0.4);
  assert.equal(clean.showSmoke, false);
});
