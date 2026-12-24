import assert from "node:assert/strict";
import test from "node:test";
import {
  DEFAULT_SHOT8_SETTINGS,
  SHOT8_DURATION_SEC,
  SHOT8_FPS,
  SHOT8_TOTAL_TICKS,
  shot8Controller,
} from "./sotrShot8State.ts";

test("shot8Controller uses 60fps across 5 seconds (300 frames)", () => {
  assert.equal(SHOT8_FPS, 60);
  assert.equal(SHOT8_DURATION_SEC, 5.0);
  assert.equal(SHOT8_TOTAL_TICKS, 300);
});

test("shot8Controller sweeps from boys bowls through fast whip-pan to symmetric wide", () => {
  const start = shot8Controller.computeFrame(0, "auto");
  const whip = shot8Controller.computeFrame(120, "auto");
  const end = shot8Controller.computeFrame(299, "auto");
  assert.ok(start.panOffsetX > 80, "starts framing left boys bowls");
  assert.ok(whip.whipVelocity > 0.5, "mid whip-pan carries brisk horizontal velocity");
  assert.equal(end.panOffsetX, 0, "settles centered showing all four crystal bowls");
});

test("shot8Controller provides phase modes and exact VO segments", () => {
  const boys = shot8Controller.computeFrame(0, "boys");
  const girls = shot8Controller.computeFrame(0, "girls");
  const wide = shot8Controller.computeFrame(0, "wide");
  assert.ok(boys.panOffsetX > 0);
  assert.ok(girls.panOffsetX < 0);
  assert.equal(wide.panOffsetX, 0);
  assert.match(boys.voText, /twice as many kids/i);
  assert.match(wide.voText, /Two boys and two girls/i);
});

test("shot8Controller sanitizes malformed settings safely", () => {
  const cleaned = shot8Controller.sanitizeSettings({
    phaseMode: "bogus" as never,
    playbackTick: 9999,
    windStrength: -5,
    slipDensity: Number.NaN,
  });
  assert.equal(cleaned.phaseMode, DEFAULT_SHOT8_SETTINGS.phaseMode);
  assert.equal(cleaned.playbackTick, SHOT8_TOTAL_TICKS - 1);
  assert.equal(cleaned.windStrength, 0.3);
  assert.equal(cleaned.slipDensity, 0.4);
});
