import test from "node:test";
import assert from "node:assert/strict";
import { shot21Controller } from "./sotrShot21State";
import { shot22Controller } from "./sotrShot22State";
import { shot23Controller } from "./sotrShot23State";
import { shot24Controller } from "./sotrShot24State";
import { shot25Controller } from "./sotrShot25State";
import { shot26Controller } from "./sotrShot26State";
import { SHOT_SEQUENCE } from "./sotrReelController";
import { resolveInitialViewFromSearch } from "./studioState";

test("shot21 controller computes vault and sprint chase progression", () => {
  const vault = shot21Controller.computeFrame(0, "vault", 1.0);
  const sprint = shot21Controller.computeFrame(0, "sprint", 1.0);
  assert.equal(vault.activeFocus, "vault");
  assert.equal(sprint.activeFocus, "sprint");
  assert.ok(sprint.woodbineX < vault.woodbineX, "Woodbine moves left toward side alley");
  assert.ok(Number.isFinite(vault.shakeX) && Number.isFinite(sprint.woodbineY));
});

test("shot22 controller computes sniper flash and alley dust cutaway", () => {
  const sniper = shot22Controller.computeFrame(108, "auto", 1.2);
  const cutaway = shot22Controller.computeFrame(0, "cutaway", 1.0);
  assert.equal(sniper.activeFocus, "sniper");
  assert.ok(sniper.muzzleFlash > 0.2);
  assert.equal(cutaway.activeFocus, "cutaway");
  assert.ok(cutaway.dustRiseProgress > 0.5);
});

test("shot23 controller moves Woodbine's mother from crowd to kneel beside him with stride", () => {
  const impact = shot23Controller.computeFrame(0, "impact", 1.0);
  const running = shot23Controller.computeFrame(95, "auto", 1.0);
  const mother = shot23Controller.computeFrame(0, "mother", 1.0);
  assert.equal(impact.activeFocus, "impact");
  assert.equal(mother.activeFocus, "mother");
  assert.ok(running.motherRunWeight > 0.3, "Mother should have active running stride mid-rush");
  assert.ok(mother.motherX > impact.motherX);
  assert.ok(mother.motherKneelT > 0.9);
  assert.equal(mother.motherRunWeight, 0);
});

test("shot24 controller drives Lenore Dove running beside Woodbine's mother without overlap", () => {
  const rush = shot24Controller.computeFrame(0, "rush", 1.0);
  const tug = shot24Controller.computeFrame(0, "tug", 1.0);
  assert.equal(rush.activeFocus, "rush");
  assert.equal(tug.activeFocus, "tug");
  assert.ok(rush.lenoreRunWeight > 0.2, "Lenore Dove runs in with active stride");
  assert.ok(tug.lenoreX > rush.lenoreX);
  assert.ok(tug.lenoreX < 302 + tug.motherShiftX, "Lenore stays cleanly to the left of Woodbine's mother");
});

test("shot25 controller keeps Haymitch grounded (no jumping) while deflecting rifle upward", () => {
  const aim = shot25Controller.computeFrame(0, "aim", 1.0);
  const intercept = shot25Controller.computeFrame(0, "intercept", 1.0);
  assert.equal(aim.activeFocus, "aim");
  assert.equal(intercept.activeFocus, "intercept");
  assert.ok(intercept.rifleTiltDeg > aim.rifleTiltDeg, "Rifle tilts skyward after Haymitch deflection");
  assert.ok(intercept.haymitchX > aim.haymitchX);
  for (let tick = 0; tick < 300; tick += 10) {
    const f = shot25Controller.computeFrame(tick, "auto", 1.0);
    assert.equal(f.haymitchY, 312, `Haymitch jumped at tick ${tick}`);
  }
});

test("shot26 controller closes guards inward and pins Haymitch down", () => {
  const strike = shot26Controller.computeFrame(0, "strike", 1.0);
  const pinned = shot26Controller.computeFrame(0, "pinned", 1.0);
  assert.equal(strike.activeFocus, "strike");
  assert.equal(pinned.activeFocus, "pinned");
  assert.ok(pinned.haymitchDropT > strike.haymitchDropT);
  assert.ok(pinned.guardCloseT > strike.guardCloseT);
});

test("reel sequence and view alias resolver include shots 21 through 26", () => {
  for (const s of ["shot21", "shot22", "shot23", "shot24", "shot25", "shot26"] as const) {
    assert.ok(SHOT_SEQUENCE.includes(s), `${s} missing from SHOT_SEQUENCE`);
    assert.equal(resolveInitialViewFromSearch(`?view=${s}`, "camp"), "haymitch");
  }
});
