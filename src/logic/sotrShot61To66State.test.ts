import assert from "node:assert/strict";
import test from "node:test";
import {
  SHOT61_TOTAL_TICKS, shot61Controller,
  SHOT62_TOTAL_TICKS, shot62Controller,
  SHOT63_TOTAL_TICKS, shot63Controller,
  SHOT64_TOTAL_TICKS, shot64Controller,
  SHOT65_TOTAL_TICKS, shot65Controller,
  SHOT66_TOTAL_TICKS, shot66Controller,
} from "./sotrShot61To66State";

test("shot61Controller drives midnight hatch pry -> ladder descent smoothly", () => {
  const pry = shot61Controller.computeFrame(60, "pry", 1.0);
  const mid = shot61Controller.computeFrame(260, "auto", 1.0);
  const desc = shot61Controller.computeFrame(420, "descend", 1.0);
  assert.equal(SHOT61_TOTAL_TICKS, 480);
  assert.equal(pry.activeFocus, "pry");
  assert.equal(desc.activeFocus, "descend");
  assert.ok(desc.hatchOpen > pry.hatchOpen, "hatch widens across shot 61");
  assert.ok(desc.haymitchY > pry.haymitchY, "Haymitch descends down ladder");
  assert.ok(mid.torchFlicker > 0.5);
});

test("shot62Controller drives catwalk sprint, sunflower charge strap, and 60s fuse", () => {
  const strap = shot62Controller.computeFrame(140, "strap", 1.0);
  const fuse = shot62Controller.computeFrame(410, "fuse", 1.0);
  assert.equal(SHOT62_TOTAL_TICKS, 480);
  assert.equal(strap.activeFocus, "strap");
  assert.equal(fuse.activeFocus, "fuse");
  assert.ok(fuse.fuseLit === 1 && fuse.fuseBurn > 0.5);
  assert.ok(fuse.countdownSec < 60 && fuse.countdownSec >= 48);
  assert.equal(fuse.haymitchFacing, -1, "Haymitch retreats left after lighting fuse");
});

test("shot63Controller swings torch against bat mutts and cinches leather belt", () => {
  const bats = shot63Controller.computeFrame(120, "bats", 1.0);
  const belt = shot63Controller.computeFrame(410, "belt", 1.0);
  assert.equal(SHOT63_TOTAL_TICKS, 480);
  assert.equal(bats.activeFocus, "bats");
  assert.equal(belt.activeFocus, "belt");
  assert.ok(belt.beltCinch > 0.8);
  assert.ok(belt.fusePulse > bats.fusePulse);
});

test("shot64Controller erupts tank shockwave and drives upward tidal flood", () => {
  const blast = shot64Controller.computeFrame(65, "blast", 1.0);
  const flood = shot64Controller.computeFrame(340, "flood", 1.0);
  assert.equal(SHOT64_TOTAL_TICKS, 480);
  assert.ok(blast.blastFlash > 0.6);
  assert.ok(flood.waterRise > 0.85);
});

test("shot65 & shot66 controllers animate flood outbreak, axe hacks, and golden swarm", () => {
  const em = shot65Controller.computeFrame(70, "emerge", 1.0);
  const sw = shot65Controller.computeFrame(390, "swarm", 1.0);
  assert.equal(SHOT65_TOTAL_TICKS, 480);
  assert.ok(sw.squirrelWaveX < em.squirrelWaveX, "squirrel wave surges left toward Ampert");
  assert.ok(sw.ampertPanic > em.ampertPanic);

  const slash = shot66Controller.computeFrame(120, "slash", 1.0);
  const engulf = shot66Controller.computeFrame(410, "engulf", 1.0);
  assert.equal(SHOT66_TOTAL_TICKS, 480);
  assert.equal(slash.activeFocus, "slash");
  assert.equal(engulf.activeFocus, "engulf");
  assert.ok(engulf.ampertOpacity < slash.ampertOpacity, "Ampert vanishes behind swirling swarm");

  const clean = shot66Controller.sanitizeSettings({ intensity: 99, playbackTick: -5 });
  assert.equal(clean.intensity, 1.6);
  assert.equal(clean.playbackTick, 0);
});
