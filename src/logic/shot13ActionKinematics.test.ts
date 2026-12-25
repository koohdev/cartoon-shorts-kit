import test from "node:test";
import assert from "node:assert/strict";
import { shot13Controller, SHOT13_TOTAL_TICKS } from "./sotrShot13State";
import {
  HATTIE_HAND_LOCAL_DIST,
  HATTIE_SCALE,
  SHOT13_DOOR_CENTER_X,
  shot13ActionKinematics,
} from "./shot13ActionKinematics";

test("shot13ActionKinematics keeps both of Hattie's arms visible and locks arm lengths", () => {
  for (let t = 0; t < SHOT13_TOTAL_TICKS; t += 6) {
    const f = shot13Controller.computeFrame(t, "auto");
    const hattie = shot13ActionKinematics.computeHattiePose(f);
    assert.ok(hattie.malletHand.x > hattie.malletShoulder.x + 14);
    assert.ok(hattie.steadyHand.x < hattie.steadyShoulder.x - 10);

    const malletLen = Math.hypot(
      hattie.malletHand.x - hattie.malletShoulder.x,
      hattie.malletHand.y - hattie.malletShoulder.y
    );
    const steadyLen = Math.hypot(
      hattie.steadyHand.x - hattie.steadyShoulder.x,
      hattie.steadyHand.y - hattie.steadyShoulder.y
    );
    assert.ok(Math.abs(malletLen - HATTIE_HAND_LOCAL_DIST * HATTIE_SCALE) < 0.25);
    assert.ok(Math.abs(steadyLen - HATTIE_HAND_LOCAL_DIST * HATTIE_SCALE) < 0.25);
  }
});

test("shot13ActionKinematics drives Haymitch pack -> shoulder sling -> running stride exit", () => {
  const fPack = shot13Controller.computeFrame(40, "auto");
  const fExit = shot13Controller.computeFrame(295, "auto");
  const pack = shot13ActionKinematics.computeHaymitchPose(fPack);
  const exit = shot13ActionKinematics.computeHaymitchPose(fExit);

  assert.equal(pack.facingFlip, -1);
  assert.equal(pack.satchelOnShoulder, false);
  assert.ok(pack.primaryHand.x < pack.x - 14);
  assert.ok(pack.secondaryHand.x > pack.x + 10);

  assert.equal(exit.facingFlip, 1);
  assert.equal(exit.satchelOnShoulder, true);
  assert.ok(exit.x >= SHOT13_DOOR_CENTER_X - 8);
  assert.ok(exit.satchelPos.y < pack.satchelPos.y);

  // Confirm running stride feet move dynamically during exit phase
  let sawStride = false;
  for (let t = 200; t < 295; t += 5) {
    const pose = shot13ActionKinematics.computeHaymitchPose(shot13Controller.computeFrame(t, "auto"));
    if (Math.abs(pose.leftFootX - pose.rightFootX) > 6) sawStride = true;
  }
  assert.ok(sawStride, "Haymitch should have animated running feet stride exiting the shed");
});
