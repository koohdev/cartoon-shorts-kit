import test from "node:test";
import assert from "node:assert/strict";
import { SHOT19_TOTAL_TICKS, shot19Controller } from "./sotrShot19State";

test("Shot19TimelineController sanitizes out-of-range inputs", () => {
  const s = shot19Controller.sanitizeSettings({ playbackTick: -5, crowdTension: 9 });
  assert.equal(s.playbackTick, 0);
  assert.equal(s.crowdTension, 1.6);
});

test("Shot19TimelineController switches cleanly between Louella and Maysilee cuts", () => {
  const cut1 = shot19Controller.computeFrame(40, "auto", 1.0);
  const cut2 = shot19Controller.computeFrame(SHOT19_TOTAL_TICKS - 40, "auto", 1.0);
  assert.equal(cut1.activeCut, "louella");
  assert.equal(cut2.activeCut, "maysilee");
  assert.equal(shot19Controller.computeFrame(10, "maysilee", 1.0).activeCut, "maysilee");
  assert.equal(shot19Controller.computeFrame(250, "louella", 1.0).activeCut, "louella");
});
