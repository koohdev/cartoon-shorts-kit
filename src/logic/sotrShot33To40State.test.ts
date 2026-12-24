import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { shot33Controller, SHOT33_START_SEC, SHOT33_TOTAL_TICKS } from "./sotrShot33State";
import { shot34Controller, SHOT34_START_SEC, SHOT34_TOTAL_TICKS } from "./sotrShot34State";
import { shot35Controller, SHOT35_START_SEC, SHOT35_TOTAL_TICKS } from "./sotrShot35State";
import { shot36Controller, SHOT36_START_SEC, SHOT36_TOTAL_TICKS } from "./sotrShot36State";
import { shot37Controller, SHOT37_START_SEC, SHOT37_TOTAL_TICKS } from "./sotrShot37State";
import { shot38Controller, SHOT38_START_SEC, SHOT38_TOTAL_TICKS } from "./sotrShot38State";
import { shot39Controller, SHOT39_START_SEC, SHOT39_TOTAL_TICKS } from "./sotrShot39State";
import { shot40Controller, SHOT40_START_SEC, SHOT40_TOTAL_TICKS } from "./sotrShot40State";
import { reelController } from "./sotrReelController";
import { groundedWalkCycle } from "./sotrWalkCycle";

describe("Shots 33–40 OOP timeline controllers", () => {
  it("aligns exact timestamps and durations continuously from 165.0s to 228.0s", () => {
    assert.equal(SHOT33_START_SEC, 165.0);
    assert.equal(SHOT33_TOTAL_TICKS, 480);
    assert.equal(SHOT34_START_SEC, 173.0);
    assert.equal(SHOT34_TOTAL_TICKS, 480);
    assert.equal(SHOT35_START_SEC, 181.0);
    assert.equal(SHOT35_TOTAL_TICKS, 480);
    assert.equal(SHOT36_START_SEC, 189.0);
    assert.equal(SHOT36_TOTAL_TICKS, 480);
    assert.equal(SHOT37_START_SEC, 197.0);
    assert.equal(SHOT37_TOTAL_TICKS, 480);
    assert.equal(SHOT38_START_SEC, 205.0);
    assert.equal(SHOT38_TOTAL_TICKS, 480);
    assert.equal(SHOT39_START_SEC, 213.0);
    assert.equal(SHOT39_TOTAL_TICKS, 480);
    assert.equal(SHOT40_START_SEC, 221.0);
    assert.equal(SHOT40_TOTAL_TICKS, 420);

    assert.equal(reelController.getShotDurationMs("shot33"), 8000);
    assert.equal(reelController.getShotDurationMs("shot39"), 8000);
    assert.equal(reelController.getShotDurationMs("shot40"), 7000);
  });

  it("Shot 33 accelerates cart and flares during bolt phase", () => {
    const parade = shot33Controller.computeFrame(0, "parade", 1.0);
    const bolt = shot33Controller.computeFrame(0, "bolt", 1.0);
    assert.equal(parade.activeFocus, "parade");
    assert.equal(bolt.activeFocus, "bolt");
    assert.ok(bolt.wheelRotDeg > parade.wheelRotDeg);
    assert.ok(bolt.flareGlow >= parade.flareGlow);
  });

  it("Shot 34 advances Haymitch reach toward Louella", () => {
    const crash = shot34Controller.computeFrame(0, "crash", 1.0);
    const reach = shot34Controller.computeFrame(0, "reach", 1.0);
    assert.ok(reach.crawlT > crash.crawlT);
    assert.ok(reach.haymitchX > crash.haymitchX);
  });

  it("Shot 35 uses a grounded walk cycle while parting 4 Peacekeepers", () => {
    const lift = shot35Controller.computeFrame(0, "lift", 1.0);
    const march = shot35Controller.computeFrame(0, "march", 1.0);
    assert.ok(march.marchX > lift.marchX);
    assert.ok(march.guardPartX > lift.guardPartX);
    const stride = groundedWalkCycle.sample(march.stridePhase, 0.9, 6, 3.8, 12, 1.0);
    assert.ok(groundedWalkCycle.isGrounded(stride));
  });

  it("Shot 36 rises from laying Louella down to facing Snow", () => {
    const laydown = shot36Controller.computeFrame(0, "laydown", 1.0);
    const stare = shot36Controller.computeFrame(0, "stare", 1.0);
    assert.ok(stare.riseT > laydown.riseT);
    assert.equal(stare.activeFocus, "stare");
  });

  it("Shot 37 swings oak door open to reveal Lou Lou", () => {
    const door = shot37Controller.computeFrame(0, "door", 1.0);
    const reveal = shot37Controller.computeFrame(0, "reveal", 1.0);
    assert.ok(reveal.doorOpenT > door.doorOpenT);
    assert.equal(reveal.activeFocus, "reveal");
  });

  it("Shot 38 pans across sunlit gym toward Ampert and Beetee", () => {
    const gym = shot38Controller.computeFrame(0, "gym", 1.0);
    const ampert = shot38Controller.computeFrame(0, "ampert", 1.0);
    assert.notEqual(ampert.panX, gym.panX);
    assert.equal(ampert.activeFocus, "ampert");
  });

  it("Shot 39 shifts Beetee to shield wire bench as camera sweeps", () => {
    const diagram = shot39Controller.computeFrame(0, "diagram", 1.0);
    const camera = shot39Controller.computeFrame(0, "camera", 1.0);
    assert.equal(diagram.activeFocus, "diagram");
    assert.equal(camera.activeFocus, "camera");
    assert.notEqual(camera.camSweepDeg, diagram.camSweepDeg);
  });

  it("Shot 40 smoothly clasps wrists for the secret pact", () => {
    const ask = shot40Controller.computeFrame(0, "ask", 1.0);
    const pact = shot40Controller.computeFrame(0, "pact", 1.0);
    assert.ok(pact.claspT > ask.claspT);
    assert.equal(pact.activeFocus, "pact");
  });
});
