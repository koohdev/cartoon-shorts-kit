/**
 * Pure grounded walk / march / run cycle generator for CharacterRig limbs.
 * Ensures at least one foot stays firmly planted on y = 0 at all times (footY <= 0)
 * and prevents floating hops or statue-like sliding across the ground plane.
 */
export interface GroundedStridePose {
  leftFootX: number;
  rightFootX: number;
  leftFootY: number;
  rightFootY: number;
  leftArmAngleDelta: number;
  rightArmAngleDelta: number;
  bodyBounceY: number;
}

export class GroundedWalkCycle {
  public sample(
    phaseRad: number,
    weight = 1.0,
    strideX = 9.0,
    liftY = 4.2,
    armSwingDeg = 22.0,
    bounceY = 1.6
  ): GroundedStridePose {
    const w = Math.max(0, Math.min(1, weight));
    const s = Math.sin(phaseRad);
    const c = Math.cos(phaseRad);

    // Planted foot always rests at y = 0; swinging foot lifts smoothly upward (negative SVG Y)
    const leftLift = Math.max(0, s) * -liftY * w;
    const rightLift = Math.max(0, -s) * -liftY * w;
    const doubleSupportDip = Math.abs(c) * bounceY * w;

    return {
      leftFootX: Number((s * strideX * w).toFixed(2)),
      rightFootX: Number((-s * strideX * w).toFixed(2)),
      leftFootY: Number(leftLift.toFixed(2)),
      rightFootY: Number(rightLift.toFixed(2)),
      leftArmAngleDelta: Number((-s * armSwingDeg * w).toFixed(2)),
      rightArmAngleDelta: Number((s * armSwingDeg * w).toFixed(2)),
      bodyBounceY: Number(doubleSupportDip.toFixed(2)),
    };
  }

  public isGrounded(pose: GroundedStridePose): boolean {
    return pose.leftFootY === 0 || pose.rightFootY === 0;
  }
}

export const groundedWalkCycle = new GroundedWalkCycle();
