import test from "node:test";
import assert from "node:assert/strict";
import {
  shot55Controller,
  shot56Controller,
  shot57Controller,
  shot58Controller,
  shot59Controller,
  shot60Controller,
  SHOT55_TOTAL_TICKS,
  SHOT56_TOTAL_TICKS,
  SHOT57_TOTAL_TICKS,
  SHOT58_TOTAL_TICKS,
  SHOT59_TOTAL_TICKS,
  SHOT60_TOTAL_TICKS,
} from "./sotrShot55To60State";

test("Shots 55-60 controllers run at 60 fps for 8s (480 ticks each)", () => {
  const specs = [
    [shot55Controller, SHOT55_TOTAL_TICKS, 331],
    [shot56Controller, SHOT56_TOTAL_TICKS, 339],
    [shot57Controller, SHOT57_TOTAL_TICKS, 347],
    [shot58Controller, SHOT58_TOTAL_TICKS, 355],
    [shot59Controller, SHOT59_TOTAL_TICKS, 363],
    [shot60Controller, SHOT60_TOTAL_TICKS, 371],
  ] as const;

  for (const [ctrl, ticks, startSec] of specs) {
    assert.equal(ctrl.fps, 60);
    assert.equal(ctrl.durationSec, 8);
    assert.equal(ctrl.totalTicks, 480);
    assert.equal(ticks, 480);
    assert.equal(ctrl.startSec, startSec);
  }
});

test("Shots 55-60 key beat kinematics progress cleanly and sanitize out-of-range settings", () => {
  const s55Start = shot55Controller.computeFrame(0, "auto");
  const s55End = shot55Controller.computeFrame(479, "auto");
  assert.ok(s55End.louDrop > s55Start.louDrop);
  assert.ok(s55End.haySlide > s55Start.haySlide);

  const s56Burst = shot56Controller.computeFrame(240, "swarm");
  assert.ok(s56Burst.swarmBurst > 0.7);
  assert.ok(s56Burst.hatchOpen > 0.8);

  const s57Pit = shot57Controller.computeFrame(0, "gas_pit");
  assert.ok(s57Pit.hayCrouch > 0.7);
  assert.ok(s57Pit.gasDensity > 0.7);

  const s58Strike = shot58Controller.computeFrame(0, "strike");
  const s58Inferno = shot58Controller.computeFrame(0, "inferno");
  assert.ok(s58Strike.sparkBurst > 0.4);
  assert.ok(s58Inferno.flameHeight > s58Strike.flameHeight);
  assert.ok(s58Inferno.cloakShield > 0.8);

  const s59Jam = shot59Controller.computeFrame(0, "locked");
  assert.ok(s59Jam.branchThrust > 0.9);
  assert.ok(s59Jam.doorOpen >= 0.46 && s59Jam.doorOpen < 0.9);

  const s60Click = shot60Controller.computeFrame(0, "click");
  const s60Nod = shot60Controller.computeFrame(0, "nod");
  assert.ok(s60Click.capPress > 0.85);
  assert.ok(s60Nod.fuseLift > 0.6);

  const bad = shot58Controller.sanitizeSettings({
    phaseMode: "invalid" as "auto",
    playbackTick: 9999,
    intensity: 5.0,
    showCaptions: "bad" as unknown as boolean,
  });
  assert.equal(bad.phaseMode, "auto");
  assert.equal(bad.playbackTick, 479);
  assert.equal(bad.intensity, 1.6);
  assert.equal(bad.showCaptions, true);
});
