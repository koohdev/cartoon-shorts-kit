import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { shot27Controller, SHOT27_START_SEC, SHOT27_TOTAL_TICKS } from "./sotrShot27State";
import { shot28Controller, SHOT28_START_SEC, SHOT28_TOTAL_TICKS } from "./sotrShot28State";
import { shot29Controller, SHOT29_START_SEC, SHOT29_TOTAL_TICKS } from "./sotrShot29State";
import { shot30Controller, SHOT30_START_SEC, SHOT30_TOTAL_TICKS } from "./sotrShot30State";
import { shot31Controller, SHOT31_START_SEC, SHOT31_TOTAL_TICKS } from "./sotrShot31State";
import { shot32Controller, SHOT32_START_SEC, SHOT32_TOTAL_TICKS } from "./sotrShot32State";
import { reelController } from "./sotrReelController";
import { groundedWalkCycle } from "./sotrWalkCycle";

describe("Shots 27–32 OOP timeline controllers", () => {
  it("aligns exact storyboard timestamps and durations continuously from 130.0s to 165.0s", () => {
    assert.equal(SHOT27_START_SEC, 130.0);
    assert.equal(SHOT27_TOTAL_TICKS, 300);
    assert.equal(SHOT28_START_SEC, 135.0);
    assert.equal(SHOT28_TOTAL_TICKS, 300);
    assert.equal(SHOT29_START_SEC, 140.0);
    assert.equal(SHOT29_TOTAL_TICKS, 300);
    assert.equal(SHOT30_START_SEC, 145.0);
    assert.equal(SHOT30_TOTAL_TICKS, 300);
    assert.equal(SHOT31_START_SEC, 150.0);
    assert.equal(SHOT31_TOTAL_TICKS, 420);
    assert.equal(SHOT32_START_SEC, 157.0);
    assert.equal(SHOT32_TOTAL_TICKS, 480);

    assert.equal(reelController.getShotDurationMs("shot31"), 7000);
    assert.equal(reelController.getShotDurationMs("shot32"), 8000);
  });

  it("Shot 27 transitions smoothly from glare to decisive scarlet-gloved point", () => {
    const glare = shot27Controller.computeFrame(0, "glare", 1.0);
    const point = shot27Controller.computeFrame(0, "point", 1.0);
    assert.equal(glare.activeFocus, "glare");
    assert.equal(point.activeFocus, "point");
    assert.ok(glare.pointT < 0.05);
    assert.ok(point.pointT > 0.95);
    assert.ok(point.cameraPanDeg > glare.cameraPanDeg);
  });

  it("Shot 28 climbs steps with grounded stride phase and lookback twist", () => {
    const start = shot28Controller.computeFrame(0, "auto", 1.0);
    const end = shot28Controller.computeFrame(299, "auto", 1.0);
    assert.ok(end.climbT > start.climbT);
    assert.ok(end.lookBackT > 0.95);
    const stride = groundedWalkCycle.sample(end.stridePhase, 0.9, 6, 3.8, 12, 1.0);
    assert.ok(groundedWalkCycle.isGrounded(stride));
  });

  it("Shot 29 pulls back smoothly from tight lineup to wide silent square", () => {
    const tight = shot29Controller.computeFrame(0, "lineup", 1.0);
    const wide = shot29Controller.computeFrame(0, "pullback", 1.0);
    assert.ok(tight.zoom > wide.zoom);
    assert.ok(wide.drusillaStepX > tight.drusillaStepX);
  });

  it("Shot 30 peaks white locomotive steam wipe across Act 1 → Act 2 cut", () => {
    const early = shot30Controller.computeFrame(0, "closeup", 1.0);
    const mid = shot30Controller.computeFrame(150, "auto", 1.0);
    const late = shot30Controller.computeFrame(0, "train", 1.0);
    assert.equal(early.trainRevealT, 0);
    assert.equal(late.trainRevealT, 1);
    assert.ok(mid.steamWipeOpacity > early.steamWipeOpacity);
    assert.ok(mid.steamWipeOpacity > late.steamWipeOpacity);
  });

  it("Shot 31 seals sliding train doors before accelerating left out of station", () => {
    const board = shot31Controller.computeFrame(0, "board", 1.0);
    const depart = shot31Controller.computeFrame(0, "depart", 1.0);
    assert.ok(board.doorOpenT > 0.5);
    assert.equal(depart.doorOpenT, 0);
    assert.ok(depart.trainDepartX < -10);
  });

  it("Shot 32 dollies smoothly from miner suits to four wild stamping black horses", () => {
    const suits = shot32Controller.computeFrame(0, "suits", 1.0);
    const horses = shot32Controller.computeFrame(0, "horses", 1.0);
    assert.equal(suits.activeFocus, "suits");
    assert.equal(horses.activeFocus, "horses");
    assert.ok(horses.wheelRotDeg > suits.wheelRotDeg);
    assert.ok(horses.dollyX < suits.dollyX);
  });
});
