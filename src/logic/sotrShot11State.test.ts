import assert from "node:assert/strict";
import test from "node:test";
import {
  DEFAULT_SHOT11_SETTINGS,
  SHOT11_DURATION_SEC,
  SHOT11_FPS,
  SHOT11_START_SEC,
  SHOT11_TOTAL_TICKS,
  shot11Controller,
} from "./sotrShot11State.ts";

test("shot11Controller runs 60fps across 5.0 seconds (00:50 - 00:55)", () => {
  assert.equal(SHOT11_FPS, 60);
  assert.equal(SHOT11_START_SEC, 50.0);
  assert.equal(SHOT11_DURATION_SEC, 5.0);
  assert.equal(SHOT11_TOTAL_TICKS, 300);
});

test("shot11Controller tracks kitchen left-to-right with Ma stir, flour wipe, Sid hop, and Haymitch hair ruffle", () => {
  const fStart = shot11Controller.computeFrame(0, "auto");
  const fMid = shot11Controller.computeFrame(165, "auto");
  const fLate = shot11Controller.computeFrame(220, "auto");
  const fEnd = shot11Controller.computeFrame(299, "auto");

  // Camera tracks gently left-to-right (tx decreases over time)
  assert.ok(fStart.heroPlane.tx > fEnd.heroPlane.tx, "tracking shot pans from hearth to table");
  assert.ok(fStart.fgPlane.tx > fEnd.fgPlane.tx, "foreground parallax moves faster than mid plane");

  // Ma wipes flour off her apron while laughing in second half
  assert.equal(fStart.maFlourWipe, 0);
  assert.ok(fLate.maFlourWipe > 0.5, "Ma wipes flour during late beat");

  // Sid darts toward Haymitch and hops upward (hopY <= 0)
  assert.ok(fStart.sidX > fEnd.sidX, "Sid darts closer to Haymitch across the oak table");
  assert.ok(fMid.sidHopY <= 0 && fStart.sidHopY <= 0, "Sid stays grounded or hops upward");

  // Haymitch reaches down to ruffle Sid's hair warmly
  assert.equal(fStart.haymitchRuffle, 0);
  assert.ok(fLate.haymitchRuffle > 0.6, "Haymitch ruffles Sid's hair warmly");

  // Strictly monotonic atmospheric phases
  assert.ok(fStart.sparkPhase < fMid.sparkPhase);
  assert.ok(fMid.sparkPhase < fEnd.sparkPhase);
  assert.ok(fStart.steamPhase < fEnd.steamPhase);
  assert.ok(fStart.smokeDrift < fEnd.smokeDrift);
  assert.ok(fStart.laundryWave < fEnd.laundryWave);
});

test("shot11Controller resolves camera phase presets cleanly", () => {
  const hearth = shot11Controller.computeFrame(0, "hearth");
  const table = shot11Controller.computeFrame(0, "table");
  const win = shot11Controller.computeFrame(0, "window");

  assert.equal(hearth.phaseLabel, "Brick Hearth · Ma Stirring Oats");
  assert.equal(table.phaseLabel, "Birthday Biscuit · Haymitch & Sid");
  assert.equal(win.phaseLabel, "Seam Window · Fluttering Laundry");
  assert.ok(hearth.heroPlane.tx > table.heroPlane.tx);
  assert.ok(table.haymitchRuffle > hearth.haymitchRuffle);
});

test("shot11Controller sanitizes malformed settings safely", () => {
  const cleaned = shot11Controller.sanitizeSettings({
    phaseMode: "broken" as never,
    playbackTick: 9999,
    fireIntensity: -2,
    steamIntensity: Number.NaN,
    showFamilyCast: "yes" as never,
  });

  assert.equal(cleaned.phaseMode, DEFAULT_SHOT11_SETTINGS.phaseMode);
  assert.equal(cleaned.playbackTick, SHOT11_TOTAL_TICKS - 1);
  assert.equal(cleaned.fireIntensity, 0.3);
  assert.equal(cleaned.steamIntensity, 0.2);
  assert.equal(cleaned.showFamilyCast, true);
});
