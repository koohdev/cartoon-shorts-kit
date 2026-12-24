import test from "node:test";
import assert from "node:assert/strict";
import { SHOT20_TOTAL_TICKS, shot20Controller } from "./sotrShot20State";

test("Shot20TimelineController sanitizes settings safely", () => {
  const s = shot20Controller.sanitizeSettings({ playbackTick: 5000, tensionLevel: 0.1 });
  assert.equal(s.playbackTick, SHOT20_TOTAL_TICKS - 1);
  assert.equal(s.tensionLevel, 0.4);
});

test("Shot20TimelineController sweeps whip-pan from Wyatt right to Woodbine left", () => {
  const wyattFrame = shot20Controller.computeFrame(20, "auto", 1.0);
  const whipFrame = shot20Controller.computeFrame(Math.round(SHOT20_TOTAL_TICKS * 0.45), "auto", 1.0);
  const woodbineFrame = shot20Controller.computeFrame(260, "auto", 1.0);

  assert.equal(wyattFrame.activeFocus, "wyatt");
  assert.equal(whipFrame.activeFocus, "whip");
  assert.equal(woodbineFrame.activeFocus, "woodbine");
  assert.ok(woodbineFrame.panX > wyattFrame.panX);
  assert.ok(whipFrame.whipBlurAmount > 0.2);
  assert.ok(woodbineFrame.crowdStepBackPx > wyattFrame.crowdStepBackPx);
});
