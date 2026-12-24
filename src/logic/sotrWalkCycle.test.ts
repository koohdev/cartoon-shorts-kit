import test from "node:test";
import assert from "node:assert/strict";
import { groundedWalkCycle } from "./sotrWalkCycle";

test("groundedWalkCycle always keeps at least one foot planted on the ground", () => {
  for (let i = 0; i <= 40; i++) {
    const phase = (i / 40) * Math.PI * 4;
    const pose = groundedWalkCycle.sample(phase, 1.0, 10, 4.5, 24, 1.5);
    assert.ok(groundedWalkCycle.isGrounded(pose), `Frame ${i} floated off ground`);
    assert.ok(pose.leftFootY <= 0 && pose.rightFootY <= 0);
  }
});

test("groundedWalkCycle produces alternating strides and zeroes out when stopped", () => {
  const a = groundedWalkCycle.sample(Math.PI * 0.5, 1.0);
  const b = groundedWalkCycle.sample(Math.PI * 1.5, 1.0);
  assert.ok(a.leftFootX > 0 && a.rightFootX < 0);
  assert.ok(b.leftFootX < 0 && b.rightFootX > 0);
  assert.ok(Math.abs(a.leftArmAngleDelta + a.rightArmAngleDelta) < 0.01);

  const stopped = groundedWalkCycle.sample(1.23, 0);
  assert.equal(stopped.leftFootX, 0);
  assert.equal(stopped.rightFootX, 0);
  assert.equal(stopped.leftFootY, 0);
  assert.equal(stopped.rightFootY, 0);
});
