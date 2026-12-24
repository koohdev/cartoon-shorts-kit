import assert from "node:assert/strict";
import test from "node:test";
import {
  MA_HAND_LOCAL_DIST,
  MA_SCALE,
  shot11CookingKinematics,
} from "./shot11CookingKinematics";
import { SHOT11_TOTAL_TICKS, shot11Controller } from "./sotrShot11State";

test("Ma Abernathy keeps both arms clearly visible outside her torso on every frame", () => {
  for (let tick = 0; tick < SHOT11_TOTAL_TICKS; tick += 5) {
    const frame = shot11Controller.computeFrame(tick, "auto");
    const pose = shot11CookingKinematics.computeMaPose(frame);

    // Hearth-side stirring hand stays strictly LEFT of torso center & clearly outside dress (-17 * scale)
    assert.ok(
      pose.stirHand.x < pose.maX - 24,
      `tick ${tick}: stirring hand (${pose.stirHand.x}) must extend left of torso (${pose.maX})`
    );
    // Outer arm stays strictly RIGHT of torso center & clearly outside dress (+17 * scale)
    assert.ok(
      pose.wipeHand.x > pose.maX + 20,
      `tick ${tick}: outer hand (${pose.wipeHand.x}) must extend right of torso (${pose.maX})`
    );
    // Exact arm segment length remains locked to CharacterRig geometry
    const stirLen = Math.hypot(
      pose.stirHand.x - pose.stirShoulder.x,
      pose.stirHand.y - pose.stirShoulder.y
    );
    const wipeLen = Math.hypot(
      pose.wipeHand.x - pose.wipeShoulder.x,
      pose.wipeHand.y - pose.wipeShoulder.y
    );
    const expectedLen = MA_HAND_LOCAL_DIST * MA_SCALE;
    assert.ok(Math.abs(stirLen - expectedLen) < 0.25, `tick ${tick}: stir arm len ${stirLen}`);
    assert.ok(Math.abs(wipeLen - expectedLen) < 0.25, `tick ${tick}: wipe arm len ${wipeLen}`);
  }
});

test("Wooden ladle connects Ma's gripping hand smoothly into the swaying cauldron oats", () => {
  let minTipX = Infinity;
  let maxTipX = -Infinity;

  for (const mode of ["auto", "hearth", "table", "window"] as const) {
    for (let tick = 0; tick < SHOT11_TOTAL_TICKS; tick += 15) {
      const frame = shot11Controller.computeFrame(tick, mode);
      const pose = shot11CookingKinematics.computeMaPose(frame);

      const offsetFromPotX = pose.ladleTip.x - pose.potRimCenter.x;
      const offsetFromPotY = pose.ladleTip.y - pose.potRimCenter.y;
      assert.ok(
        Math.abs(offsetFromPotX) <= 10.5,
        `mode ${mode} tick ${tick}: ladle tip x offset ${offsetFromPotX} outside cauldron oats`
      );
      assert.ok(
        Math.abs(offsetFromPotY) <= 3.0,
        `mode ${mode} tick ${tick}: ladle tip y offset ${offsetFromPotY} outside cauldron oats`
      );
      // Realistic wooden spoon length (never a 90px floating broomstick or zero-length stub)
      assert.ok(
        pose.ladleShaftLen >= 42 && pose.ladleShaftLen <= 76,
        `mode ${mode} tick ${tick}: ladle shaft len ${pose.ladleShaftLen}`
      );
      if (mode === "auto" && tick < 120) {
        minTipX = Math.min(minTipX, offsetFromPotX);
        maxTipX = Math.max(maxTipX, offsetFromPotX);
      }
    }
  }

  assert.ok(maxTipX - minTipX > 14, "Ladle sweeps smoothly across cauldron oats during stir cycle");
});

test("RigArms angle deltas cancel baseRight/baseLeft accurately", () => {
  const frame = shot11Controller.computeFrame(30, "auto");
  const pose = shot11CookingKinematics.computeMaPose(frame);
  assert.ok(Math.abs(3 + pose.rightArmAngleDelta - pose.stirArmAngleDeg) < 0.05);
  assert.ok(Math.abs(-3 + pose.leftArmAngleDelta - pose.wipeArmAngleDeg) < 0.05);
});
