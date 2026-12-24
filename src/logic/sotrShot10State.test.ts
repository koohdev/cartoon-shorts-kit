import assert from "node:assert/strict";
import test from "node:test";
import {
  DEFAULT_SHOT10_SETTINGS,
  SHOT10_DURATION_SEC,
  SHOT10_FPS,
  SHOT10_START_SEC,
  SHOT10_TOTAL_TICKS,
  shot10Controller,
} from "./sotrShot10State.ts";

test("shot10Controller runs 60fps across 5.0 seconds (00:45 - 00:50)", () => {
  assert.equal(SHOT10_FPS, 60);
  assert.equal(SHOT10_START_SEC, 45.0);
  assert.equal(SHOT10_DURATION_SEC, 5.0);
  assert.equal(SHOT10_TOTAL_TICKS, 300);
});

test("shot10Controller sequences quilt toss, stretch, boot lacing, and monotonic miner walk", () => {
  const fStart = shot10Controller.computeFrame(0, "auto");
  const fWake = shot10Controller.computeFrame(54, "auto");
  const fMid = shot10Controller.computeFrame(160, "auto");
  const fEnd = shot10Controller.computeFrame(299, "auto");

  assert.equal(fStart.quiltToss, 0);
  assert.ok(fWake.stretchAmount > 0.5, "Haymitch stretches during wake phase");
  assert.ok(fMid.bootLaceProgress > 0.1 && fMid.bootLaceProgress < 1, "Haymitch laces boots smoothly");
  assert.equal(fEnd.quiltToss, 1);
  assert.equal(fEnd.bootLaceProgress, 1);

  assert.ok(fStart.minerWalk < fWake.minerWalk);
  assert.ok(fWake.minerWalk < fMid.minerWalk);
  assert.ok(fMid.minerWalk < fEnd.minerWalk);
  assert.ok(fStart.smokeDrift < fEnd.smokeDrift);
  assert.ok(fStart.dustPhase < fEnd.dustPhase);
});

test("shot10Controller resolves explicit camera phase presets cleanly", () => {
  const wake = shot10Controller.computeFrame(0, "wake");
  const boots = shot10Controller.computeFrame(0, "boots");
  const win = shot10Controller.computeFrame(0, "window");

  assert.equal(wake.phaseLabel, "Birthday Wake & Quilt Toss");
  assert.equal(boots.phaseLabel, "Lacing Leather Boots Fast");
  assert.equal(win.phaseLabel, "Dawn Window · Early Miners");
  assert.ok(boots.heroPlane.scale > wake.heroPlane.scale);
});

test("shot10Controller sanitizes malformed settings safely", () => {
  const cleaned = shot10Controller.sanitizeSettings({
    phaseMode: "invalid" as never,
    playbackTick: 9999,
    dawnStrength: -1,
    draftStrength: Number.NaN,
    showHerbs: "yes" as never,
  });

  assert.equal(cleaned.phaseMode, DEFAULT_SHOT10_SETTINGS.phaseMode);
  assert.equal(cleaned.playbackTick, SHOT10_TOTAL_TICKS - 1);
  assert.equal(cleaned.dawnStrength, 0.3);
  assert.equal(cleaned.draftStrength, 0.2);
  assert.equal(cleaned.showHerbs, true);
});
