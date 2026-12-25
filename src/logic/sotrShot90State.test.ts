import test from "node:test";
import assert from "node:assert/strict";
import {
  SHOT90_DURATION_SEC,
  SHOT90_FPS,
  SHOT90_START_SEC,
  SHOT90_TOTAL_TICKS,
  shot90Controller,
} from "./sotrShot90State";

test("Shot 90 timeline matches exact 09:53 - 10:00 (7s @ 60fps = 420 ticks)", () => {
  assert.equal(SHOT90_START_SEC, 593);
  assert.equal(SHOT90_DURATION_SEC, 7);
  assert.equal(SHOT90_FPS, 60);
  assert.equal(SHOT90_TOTAL_TICKS, 420);
  assert.equal(shot90Controller.totalTicks, 420);
});

test("Shot 90 opens with circular match-dissolve from 16yo Haymitch", () => {
  const start = shot90Controller.computeFrame(0, "auto");
  const matchBeat = shot90Controller.computeFrame(0, "match_cut");
  assert.equal(start.phase, "match_cut");
  assert.ok(start.youngGhostOpacity > 0.9);
  assert.ok(matchBeat.irisReveal > 0.3 && matchBeat.irisReveal < 0.8);
  assert.ok(matchBeat.youngGhostOpacity > 0.5);
});

test("Shot 90 pours clear liquor steadily then freezes mid-pour staring at TV", () => {
  const pour = shot90Controller.computeFrame(0, "pour");
  assert.equal(pour.phase, "pour");
  assert.ok(pour.pourStreamOpacity > 0.8, "Stream must pour steadily during pour beat");
  assert.ok(pour.headLookUp < 0.1, "Haymitch stares down at glass during pour");

  const lookUp = shot90Controller.computeFrame(0, "look_up");
  assert.equal(lookUp.phase, "look_up");
  assert.equal(lookUp.pourStreamOpacity, 0, "Stream must stop cleanly on mid-pour freeze");
  assert.ok(lookUp.bottleTiltDeg < -100, "Bottle must stay tilted above glass rim");
  assert.ok(lookUp.headLookUp > 0.9, "Haymitch locks gaze upward onto Katniss on TV");
  assert.ok(lookUp.glassFillLevel > pour.glassFillLevel, "Glass must hold more liquor after pouring");
  assert.ok(lookUp.katnissRaiseArm > 0.9, "Katniss raises her arm inside District 12 broadcast");
});

test("Shot 90 creeps breaking sunrise glow across glass and fades to black at end", () => {
  const early = shot90Controller.computeFrame(90, "auto");
  const sunrisePreview = shot90Controller.computeFrame(0, "sunrise_fade");
  const finalTick = shot90Controller.computeFrame(SHOT90_TOTAL_TICKS - 1, "auto");

  assert.ok(sunrisePreview.sunriseGlow > early.sunriseGlow + 0.5);
  assert.ok(sunrisePreview.eyeDawnGlint > 0.8);
  assert.ok(sunrisePreview.fadeToBlack < 0.4, "Preview sunrise beat must remain clearly visible");
  assert.equal(finalTick.phase, "sunrise_fade");
  assert.ok(finalTick.fadeToBlack > 0.98, "Auto playback must fade cleanly to black at 10:00");
});

test("Shot 90 sanitizeSettings guards out-of-range and invalid inputs", () => {
  const cleaned = shot90Controller.sanitizeSettings({
    phaseMode: "bogus" as "auto",
    playbackTick: 99999,
    intensity: -4,
  });
  assert.equal(cleaned.phaseMode, "auto");
  assert.equal(cleaned.playbackTick, SHOT90_TOTAL_TICKS - 1);
  assert.equal(cleaned.intensity, 0.3);
});
