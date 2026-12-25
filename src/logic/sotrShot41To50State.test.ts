import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  SHOT41_START_SEC, SHOT41_TOTAL_TICKS, shot41Controller,
  SHOT42_START_SEC, SHOT42_TOTAL_TICKS, shot42Controller,
  SHOT43_START_SEC, SHOT43_TOTAL_TICKS, shot43Controller,
  SHOT44_START_SEC, SHOT44_TOTAL_TICKS, shot44Controller,
  SHOT45_START_SEC, SHOT45_TOTAL_TICKS, shot45Controller,
} from "./sotrShot41To45State";
import {
  SHOT46_START_SEC, SHOT46_TOTAL_TICKS, shot46Controller,
  SHOT47_START_SEC, SHOT47_TOTAL_TICKS, shot47Controller,
  SHOT48_START_SEC, SHOT48_TOTAL_TICKS, shot48Controller,
  SHOT49_START_SEC, SHOT49_TOTAL_TICKS, shot49Controller,
  SHOT50_START_SEC, SHOT50_TOTAL_TICKS, shot50Controller,
} from "./sotrShot46To50State";
import { groundedWalkCycle } from "./sotrWalkCycle";

describe("Shots 41–50 OOP timeline controllers", () => {
  it("aligns Act 2 finale timestamps continuously from 228.0s to 300.0s", () => {
    assert.equal(SHOT41_START_SEC, 228.0);
    assert.equal(SHOT41_TOTAL_TICKS, 480);
    assert.equal(SHOT42_START_SEC, 236.0);
    assert.equal(SHOT42_TOTAL_TICKS, 480);
    assert.equal(SHOT43_START_SEC, 244.0);
    assert.equal(SHOT43_TOTAL_TICKS, 480);
    assert.equal(SHOT44_START_SEC, 252.0);
    assert.equal(SHOT44_TOTAL_TICKS, 480);
    assert.equal(SHOT45_START_SEC, 260.0);
    assert.equal(SHOT45_TOTAL_TICKS, 480);
    assert.equal(SHOT46_START_SEC, 268.0);
    assert.equal(SHOT46_TOTAL_TICKS, 480);
    assert.equal(SHOT47_START_SEC, 276.0);
    assert.equal(SHOT47_TOTAL_TICKS, 480);
    assert.equal(SHOT48_START_SEC, 284.0);
    assert.equal(SHOT48_TOTAL_TICKS, 480);
    assert.equal(SHOT49_START_SEC, 292.0);
    assert.equal(SHOT49_TOTAL_TICKS, 240);
    assert.equal(SHOT50_START_SEC, 296.0);
    assert.equal(SHOT50_TOTAL_TICKS, 240);
  });

  it("sanitizes invalid settings safely back to bounds", () => {
    const clean = shot41Controller.sanitizeSettings({
      phaseMode: "invalid" as never,
      playbackTick: 99999,
      intensity: 50,
    });
    assert.equal(clean.phaseMode, "auto");
    assert.equal(clean.playbackTick, SHOT41_TOTAL_TICKS - 1);
    assert.equal(clean.intensity, 1.6);
  });

  it("Shot 41 advances Panache lunge into electric baton stun", () => {
    const lunge = shot41Controller.computeFrame(0, "lunge", 1.0);
    const stun = shot41Controller.computeFrame(0, "stun", 1.0);
    assert.equal(lunge.activeFocus, "lunge");
    assert.equal(stun.activeFocus, "stun");
    assert.ok(stun.arcFlicker > lunge.arcFlicker);
    assert.ok(stun.guardAdvanceT > lunge.guardAdvanceT);
  });

  it("Shot 42 pans from Score 1 hologram to defiant couch smirk", () => {
    const board = shot42Controller.computeFrame(0, "scoreboard", 1.0);
    const smirk = shot42Controller.computeFrame(0, "smirk", 1.0);
    assert.ok(smirk.panT > board.panT);
  });

  it("Shot 43 rises vertically out of launch tube into sunlit arena", () => {
    const tube = shot43Controller.computeFrame(0, "tube", 1.0);
    const emerge = shot43Controller.computeFrame(0, "emerge", 1.0);
    assert.ok(emerge.liftT > tube.liftT);
    assert.ok(emerge.daylightBloom > tube.daylightBloom);
    assert.ok(emerge.pedestalOffsetY < tube.pedestalOffsetY);
  });

  it("Shot 44 glides horizontally across flower meadow toward mountain", () => {
    const fl = shot44Controller.computeFrame(0, "flowers", 1.0);
    const mt = shot44Controller.computeFrame(0, "mountain", 1.0);
    assert.ok(mt.panX > fl.panX);
    assert.ok(mt.wavePhase > fl.wavePhase);
  });

  it("Shot 45 transitions from coiled countdown crouch to gong launch", () => {
    const crouch = shot45Controller.computeFrame(0, "crouch", 1.0);
    const launch = shot45Controller.computeFrame(0, "launch", 1.0);
    assert.ok(launch.launchT > crouch.launchT);
    assert.equal(launch.countdownLabel, "GONG");
    assert.ok(launch.haymitchX < crouch.haymitchX);
  });

  it("Shot 46 slides under spear, grabs pack, and escapes right with grounded stride", () => {
    const slide = shot46Controller.computeFrame(0, "slide", 1.0);
    const escape = shot46Controller.computeFrame(0, "escape", 1.0);
    assert.ok(escape.haymitchX > slide.haymitchX);
    assert.equal(escape.hasPack, true);
    assert.ok(groundedWalkCycle.isGrounded(groundedWalkCycle.sample(escape.stridePhase)));
  });

  it("Shot 47 advances Maysilee fleeing with blowgun", () => {
    const clash = shot47Controller.computeFrame(0, "clash", 1.0);
    const mays = shot47Controller.computeFrame(0, "maysilee", 1.0);
    assert.ok(mays.maysileeX > clash.maysileeX);
  });

  it("Shot 48 pulls aerial camera outward from 14 Careers to full 18-fallen ring", () => {
    const ring = shot48Controller.computeFrame(0, "ring", 1.0);
    const wide = shot48Controller.computeFrame(0, "wide", 1.0);
    assert.ok(wide.zoom < ring.zoom);
  });

  it("Shot 49 scrolls forest layers and pauses to glance backward", () => {
    const sprint = shot49Controller.computeFrame(0, "sprint", 1.0);
    const shelter = shot49Controller.computeFrame(0, "shelter", 1.0);
    assert.ok(shelter.scrollX > sprint.scrollX);
    assert.ok(shelter.lookBackDeg < sprint.lookBackDeg);
  });

  it("Shot 50 hops the white rabbit closer to the crystal creek", () => {
    const canteen = shot50Controller.computeFrame(0, "canteen", 1.0);
    const rabbit = shot50Controller.computeFrame(0, "rabbit", 1.0);
    assert.ok(rabbit.rabbitX < canteen.rabbitX);
  });
});
