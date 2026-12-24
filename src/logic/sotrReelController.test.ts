import assert from "node:assert/strict";
import test from "node:test";
import { REEL_SHOT_DURATION_MS, reelController, SHOT_SEQUENCE } from "./sotrReelController.ts";

test("reelController covers all 9 shots for 45 seconds total", () => {
  assert.equal(SHOT_SEQUENCE.length, 9);
  assert.equal(SHOT_SEQUENCE[0], "shot1");
  assert.equal(SHOT_SEQUENCE[8], "shot9");
  assert.equal(reelController.totalDurationMs, 9 * REEL_SHOT_DURATION_MS);
});

test("reelController advances sequentially and loops cleanly after shot9", () => {
  assert.equal(reelController.getNextShot("shot1"), "shot2");
  assert.equal(reelController.getNextShot("shot8"), "shot9");
  assert.equal(reelController.getNextShot("shot9", true), "shot1");
  assert.equal(reelController.getNextShot("shot9", false), null);
});

test("reelController computes accurate total progress and formatted timecodes", () => {
  const s = reelController.computeStatus("shot5", 2500);
  assert.equal(s.index, 4);
  assert.equal(s.shotProgress, 0.5);
  assert.equal(s.totalElapsedMs, 22500);
  assert.equal(s.totalProgress, 0.5);
  assert.equal(s.timecodeLabel, "00:22 / 00:45");
});

test("reelController clamps negative or oversized elapsed times safely", () => {
  const low = reelController.computeStatus("shot1", -1200);
  assert.equal(low.shotElapsedMs, 0);
  assert.equal(low.timecodeLabel, "00:00 / 00:45");
  const high = reelController.computeStatus("shot9", 99999);
  assert.equal(high.shotElapsedMs, REEL_SHOT_DURATION_MS);
  assert.equal(high.totalProgress, 1);
  assert.equal(high.timecodeLabel, "00:45 / 00:45");
});
