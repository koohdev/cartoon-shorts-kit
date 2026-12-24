import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_SHOT4_SETTINGS,
  SHOT4_DURATION_SEC,
  SHOT4_FPS,
  SHOT4_START_SEC,
  SHOT4_TOTAL_TICKS,
  shot4Controller,
} from "./sotrShot4State";

test("Shot4TimelineController runs 60fps across 300 frames (00:15 - 00:20)", () => {
  assert.equal(SHOT4_FPS, 60);
  assert.equal(SHOT4_START_SEC, 15.0);
  assert.equal(SHOT4_DURATION_SEC, 5.0);
  assert.equal(SHOT4_TOTAL_TICKS, 300);

  const start = shot4Controller.computeFrame(0, "auto", 1.0, 1.0);
  const mid = shot4Controller.computeFrame(148, "auto", 1.2, 1.0);
  const end = shot4Controller.computeFrame(299, "auto", 1.0, 1.0);

  assert.equal(start.globalTimeSec, 15.0);
  assert.equal(end.globalTimeSec, 20.0);
  assert.equal(start.voText, "The story starts twenty-four years before Katniss Everdeen.");
  assert.equal(end.voText, "It was the Second Quarter Quell.");

  // Backward aerial glide zooms out smoothly from tight rooftops to wide square
  assert.ok(start.fgPlane.scale > mid.fgPlane.scale);
  assert.ok(mid.fgPlane.scale > end.fgPlane.scale);
  assert.ok(start.midPlane.scale > end.midPlane.scale);

  // Foreground moves widest (strong 2.5D parallax separation)
  assert.ok(start.fgPlane.scale - end.fgPlane.scale > start.bgPlane.scale - end.bgPlane.scale);

  // Banners start furled and snap fully open by end
  assert.equal(start.unfurlProgress, 0);
  assert.ok(mid.unfurlProgress > 0.9);
  assert.equal(end.unfurlProgress, 1);

  // Smoke & clouds advance with frame
  assert.ok(end.smokeDriftX > start.smokeDriftX);
  assert.ok(end.cloudShift > start.cloudShift);
});

test("Shot4TimelineController resolves pinned phases and sanitizes settings", () => {
  assert.equal(shot4Controller.resolveFrameIndex("glide", 200), 42);
  assert.equal(shot4Controller.resolveFrameIndex("unfurl", 0), 148);
  assert.equal(shot4Controller.resolveFrameIndex("square", 12), 268);
  assert.equal(shot4Controller.resolveFrameIndex("auto", -1), 299);
  assert.equal(shot4Controller.resolveFrameIndex("auto", 300), 0);

  const sanitized = shot4Controller.sanitizeSettings({
    phaseMode: "unfurl",
    playbackTick: 999,
    windStrength: 9.9,
    smokeDensity: -2,
    showBanners: false,
  });
  assert.equal(sanitized.phaseMode, "unfurl");
  assert.equal(sanitized.playbackTick, SHOT4_TOTAL_TICKS - 1);
  assert.equal(sanitized.windStrength, 1.6);
  assert.equal(sanitized.smokeDensity, 0.2);
  assert.equal(sanitized.showBanners, false);
  assert.equal(sanitized.showCrowd, DEFAULT_SHOT4_SETTINGS.showCrowd);
});
