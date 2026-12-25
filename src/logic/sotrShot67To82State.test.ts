import test from "node:test";
import assert from "node:assert/strict";
import {
  SHOT67_DURATION_SEC, SHOT67_START_SEC, shot67Controller,
  shot68Controller, shot69Controller, shot70Controller,
  shot71Controller, shot72Controller, shot73Controller, shot74Controller,
} from "./sotrShot67To74State";
import {
  shot75Controller, shot76Controller, shot77Controller, shot78Controller,
  shot79Controller, shot80Controller, shot81Controller, SHOT82_START_SEC,
  SHOT82_DURATION_SEC, shot82Controller,
} from "./sotrShot75To82State";

test("Shots 67–82 timeline boundaries match Act 3 finale & Act 4 storyboard (427s -> 546s)", () => {
  assert.equal(SHOT67_START_SEC, 427.0);
  assert.equal(SHOT67_DURATION_SEC, 7.0);
  assert.equal(SHOT82_START_SEC, 538.0);
  assert.equal(SHOT82_START_SEC + SHOT82_DURATION_SEC, 546.0);
  const all = [
    shot67Controller, shot68Controller, shot69Controller, shot70Controller,
    shot71Controller, shot72Controller, shot73Controller, shot74Controller,
    shot75Controller, shot76Controller, shot77Controller, shot78Controller,
    shot79Controller, shot80Controller, shot81Controller, shot82Controller,
  ];
  assert.equal(all.length, 16);
  for (let i = 1; i < all.length; i++) {
    assert.equal(all[i].startSec, all[i - 1].startSec + all[i - 1].durationSec);
  }
});

test("Shots 67–74 key phase overrides and progression math are bounded", () => {
  const f67Hack = shot67Controller.computeFrame(0, "hack", 1);
  const f67Black = shot67Controller.computeFrame(0, "blackout", 1);
  assert.equal(f67Hack.activeFocus, "hack");
  assert.equal(f67Black.activeFocus, "blackout");
  assert.ok(f67Black.skyGlitch > f67Hack.skyGlitch);

  const f68Sw = shot68Controller.computeFrame(0, "switches", 1);
  const f68Er = shot68Controller.computeFrame(0, "eruption", 1);
  assert.equal(f68Sw.controlMix, 1);
  assert.equal(f68Er.controlMix, 0);
  assert.ok(f68Er.eruptionT > 0.7);

  const f72Maze = shot72Controller.computeFrame(0, "maze", 1);
  const f72Amb = shot72Controller.computeFrame(0, "ambush", 1);
  assert.ok(f72Amb.rabbitX > f72Maze.rabbitX);
  assert.ok(f72Amb.ambushT > f72Maze.ambushT);

  const f74Sw = shot74Controller.computeFrame(0, "sword", 1);
  const f74Dt = shot74Controller.computeFrame(0, "dart", 1);
  assert.ok(f74Dt.dartFlightT > f74Sw.dartFlightT);
  assert.ok(f74Dt.dartHitT > 0.5);
});

test("Shots 75–82 key phase overrides and sanitize bounds hold", () => {
  const f75Em = shot75Controller.computeFrame(0, "emerge", 1);
  const f75Al = shot75Controller.computeFrame(0, "alliance", 1);
  assert.ok(f75Al.hayRiseT > f75Em.hayRiseT);

  const f76V = shot76Controller.computeFrame(0, "volley", 1.5);
  const f76C = shot76Controller.computeFrame(0, "counter", 1.5);
  assert.ok(f76C.axeThrowT > f76V.axeThrowT);

  const f78S = shot78Controller.computeFrame(0, "strike", 1);
  const f78G = shot78Controller.computeFrame(0, "teargas", 1);
  assert.ok(f78G.gasDensity > f78S.gasDensity);
  assert.ok(f78G.hovercraftY > f78S.hovercraftY);

  const f80P = shot80Controller.computeFrame(0, "pebble", 1);
  const f80S = shot80Controller.computeFrame(0, "split", 1);
  assert.ok(f80S.maysileeX < f80P.maysileeX);

  const f81D = shot81Controller.computeFrame(0, "dive", 1);
  const f81F = shot81Controller.computeFrame(0, "farewell", 1);
  assert.ok(f81F.calmT > f81D.calmT);

  const f82W = shot82Controller.computeFrame(0, "wellie", 1);
  const f82S = shot82Controller.computeFrame(0, "silka", 1);
  assert.equal(f82W.silkaCutT, 0);
  assert.equal(f82S.silkaCutT, 1);

  const sanitized = shot79Controller.sanitizeSettings({
    playbackTick: 99999,
    intensity: 9.0,
    phaseMode: "bogus" as "auto",
  });
  assert.equal(sanitized.phaseMode, "auto");
  assert.equal(sanitized.intensity, 1.6);
  assert.ok(sanitized.playbackTick <= 539);
});
