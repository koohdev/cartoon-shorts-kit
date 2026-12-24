import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_SHOT5_SETTINGS,
  SHOT5_DURATION_SEC,
  SHOT5_FPS,
  SHOT5_START_SEC,
  SHOT5_TOTAL_TICKS,
  shot5Controller,
} from "./sotrShot5State";

test("Shot5TimelineController runs 60fps across 300 frames (00:20 - 00:25)", () => {
  assert.equal(SHOT5_FPS, 60);
  assert.equal(SHOT5_START_SEC, 20.0);
  assert.equal(SHOT5_DURATION_SEC, 5.0);
  assert.equal(SHOT5_TOTAL_TICKS, 300);

  const start = shot5Controller.computeFrame(0, "auto", 1.0, 1.0);
  const seal = shot5Controller.computeFrame(168, "auto", 1.15, 1.0);
  const end = shot5Controller.computeFrame(299, "auto", 1.0, 1.0);

  assert.equal(start.globalTimeSec, 20.0);
  assert.equal(end.globalTimeSec, 25.0);
  assert.equal(start.voText, "Every twenty-five years, the Capitol changes the rules of the Hunger Games");
  assert.equal(end.voText, "to make them worse.");

  // Dolly-in moves steadily closer
  assert.ok(end.heroPlane.scale > seal.heroPlane.scale);
  assert.ok(seal.heroPlane.scale > start.heroPlane.scale);
  assert.ok(end.fgPlane.scale > end.bgPlane.scale);

  // Drawer opens, wax seal cracks, card pulls up
  assert.equal(start.drawerOpen, 0);
  assert.ok(seal.drawerOpen > 0.95);
  assert.ok(seal.sealCrack > 0.8);
  assert.equal(end.cardReveal, 1);
  assert.ok(end.airshipDrift > start.airshipDrift);
});

test("Shot5TimelineController resolves pinned phases and sanitizes settings", () => {
  assert.equal(shot5Controller.resolveFrameIndex("drawer", 0), 66);
  assert.equal(shot5Controller.resolveFrameIndex("seal", 0), 168);
  assert.equal(shot5Controller.resolveFrameIndex("reveal", 0), 262);
  assert.equal(shot5Controller.resolveFrameIndex("auto", -1), 299);
  assert.equal(shot5Controller.resolveFrameIndex("auto", 300), 0);

  const s = shot5Controller.sanitizeSettings({
    phaseMode: "reveal",
    playbackTick: 500,
    sunbeamIntensity: 9,
    drawerDepth: 0.05,
    showWaxFlakes: false,
  });
  assert.equal(s.phaseMode, "reveal");
  assert.equal(s.playbackTick, SHOT5_TOTAL_TICKS - 1);
  assert.equal(s.sunbeamIntensity, 1.6);
  assert.equal(s.drawerDepth, 0.5);
  assert.equal(s.showWaxFlakes, false);
  assert.equal(s.showHands, DEFAULT_SHOT5_SETTINGS.showHands);
});
