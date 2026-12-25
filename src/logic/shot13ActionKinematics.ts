import { type Shot13FrameState } from "./sotrShot13State";

export interface Point2D {
  x: number;
  y: number;
}

export interface HattiePose {
  x: number;
  y: number;
  scale: number;
  facingFlip: 1;
  bodyTiltDeg: number;
  malletArmAngleDeg: number;
  rightArmAngleDelta: number;
  steadyArmAngleDeg: number;
  leftArmAngleDelta: number;
  malletShoulder: Point2D;
  malletHand: Point2D;
  steadyShoulder: Point2D;
  steadyHand: Point2D;
  corkTop: Point2D;
  malletAngleDeg: number;
}

export interface HaymitchShedPose {
  x: number;
  y: number;
  scale: number;
  facingFlip: -1 | 1;
  bodyTiltDeg: number;
  rightArmAngleDelta: number;
  leftArmAngleDelta: number;
  rightArmAngleDeg: number;
  leftArmAngleDeg: number;
  leftFootX: number;
  rightFootX: number;
  leftFootY: number;
  rightFootY: number;
  primaryHand: Point2D;
  secondaryHand: Point2D;
  satchelPos: Point2D;
  satchelRotDeg: number;
  satchelScale: number;
  satchelOnShoulder: boolean;
  opacity: number;
  shadowScale: number;
}

export const SHOT13_BENCH_TOP_Y = 310;
export const SHOT13_HERO_JUG_POS: Point2D = { x: 334, y: SHOT13_BENCH_TOP_Y };
export const SHOT13_SPARE_JUG_POS: Point2D = { x: 254, y: SHOT13_BENCH_TOP_Y };
export const SHOT13_DOOR_CENTER_X = 532;

export const HATTIE_BASE_X = 290;
export const HATTIE_BASE_Y = 330;
export const HATTIE_SCALE = 1.05;
export const HATTIE_ARM_OFFSET_X = 19.6;
export const HATTIE_SHOULDER_OFFSET_X = HATTIE_ARM_OFFSET_X - 2.2;
export const HATTIE_SHOULDER_Y = -50;
export const HATTIE_HAND_LOCAL_DIST = 25.4;

export const HAYMITCH13_PACK_X = 432;
export const HAYMITCH13_EXIT_X = 538;
export const HAYMITCH13_BASE_Y = 346;
export const HAYMITCH13_SCALE = 1.0;
export const HAYMITCH13_ARM_OFFSET_X = 15.2;
export const HAYMITCH13_SHOULDER_OFFSET_X = HAYMITCH13_ARM_OFFSET_X - 2.2;
export const HAYMITCH13_SHOULDER_Y = -50;
export const HAYMITCH13_HAND_LOCAL_DIST = 25.4;

const RIG_BASE_RIGHT_DEG = 3;
const RIG_BASE_LEFT_DEG = -3;
const DEG_TO_RAD = Math.PI / 180;

function lerp(a: number, b: number, t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return a + (b - a) * c;
}

/**
 * Pure OOP kinematics solver for Shot 13:
 *   - Guarantees BOTH Hattie's and Haymitch's arms stay clearly outside their torsos.
 *   - Drives smooth sinusoidal foot stride (`leftFootX`/`rightFootX`, boot lift)
 *     matching ENV_25D_ROOM_AND_EXTERIOR_SPEC.md section 5 while Haymitch dashes out.
 *   - Locks Hattie's wooden cork mallet to her gripping hand and Haymitch's burlap
 *     satchel smoothly from benchtop onto his shoulder.
 */
export class Shot13ActionKinematics {
  public computeRigPoint(
    dir: -1 | 1,
    angleDeg: number,
    armLen: number,
    shoulderOffsetX: number,
    charX: number,
    charY: number,
    charScale: number,
    facingFlip: -1 | 1,
    bodyTiltDeg: number
  ): Point2D {
    const armRad = angleDeg * DEG_TO_RAD;
    const localX = dir * shoulderOffsetX - armLen * Math.sin(armRad);
    const localY = HAYMITCH13_SHOULDER_Y + armLen * Math.cos(armRad);
    const scaledX = localX * facingFlip;
    const scaledY = localY;
    const tiltRad = bodyTiltDeg * facingFlip * DEG_TO_RAD;
    const rotX = scaledX * Math.cos(tiltRad) - scaledY * Math.sin(tiltRad);
    const rotY = scaledX * Math.sin(tiltRad) + scaledY * Math.cos(tiltRad);
    return {
      x: Number((charX + rotX * charScale).toFixed(2)),
      y: Number((charY + rotY * charScale).toFixed(2)),
    };
  }

  public computeHattiePose(frame: Shot13FrameState): HattiePose {
    const x = HATTIE_BASE_X;
    const y = HATTIE_BASE_Y + frame.hattieBreathY;
    const scale = HATTIE_SCALE;
    const facingFlip = 1 as const;
    const strike = frame.malletStrike;
    const bodyTiltDeg = Number((1.6 + strike * 2.2).toFixed(2));

    const malletArmAngleDeg = Number(lerp(-144, -88, strike).toFixed(2));
    const steadyArmAngleDeg = Number((46 + strike * 6).toFixed(2));

    const malletShoulder = this.computeRigPoint(1, malletArmAngleDeg, 0, HATTIE_SHOULDER_OFFSET_X, x, y, scale, facingFlip, bodyTiltDeg);
    const malletHand = this.computeRigPoint(1, malletArmAngleDeg, HATTIE_HAND_LOCAL_DIST, HATTIE_SHOULDER_OFFSET_X, x, y, scale, facingFlip, bodyTiltDeg);
    const steadyShoulder = this.computeRigPoint(-1, steadyArmAngleDeg, 0, HATTIE_SHOULDER_OFFSET_X, x, y, scale, facingFlip, bodyTiltDeg);
    const steadyHand = this.computeRigPoint(-1, steadyArmAngleDeg, HATTIE_HAND_LOCAL_DIST, HATTIE_SHOULDER_OFFSET_X, x, y, scale, facingFlip, bodyTiltDeg);

    return {
      x,
      y,
      scale,
      facingFlip,
      bodyTiltDeg,
      malletArmAngleDeg,
      rightArmAngleDelta: Number((malletArmAngleDeg - RIG_BASE_RIGHT_DEG).toFixed(2)),
      steadyArmAngleDeg,
      leftArmAngleDelta: Number((steadyArmAngleDeg - RIG_BASE_LEFT_DEG).toFixed(2)),
      malletShoulder,
      malletHand,
      steadyShoulder,
      steadyHand,
      corkTop: {
        x: SHOT13_HERO_JUG_POS.x,
        y: Number((SHOT13_HERO_JUG_POS.y - 36 + frame.corkSeatDepth * 4.2).toFixed(2)),
      },
      malletAngleDeg: Number(lerp(-48, 8, strike).toFixed(2)),
    };
  }

  public computeHaymitchPose(frame: Shot13FrameState): HaymitchShedPose {
    const stride = frame.haymitchStridePhase;
    const isPacking = frame.haymitchStage === "pack";
    const isSlinging = frame.haymitchStage === "sling";
    const isExiting = frame.haymitchStage === "exit";
    const exitP = frame.exitProgress;

    const facingFlip: -1 | 1 = isPacking ? -1 : 1;
    const x = Number(
      (isPacking ? HAYMITCH13_PACK_X - Math.sin(frame.packCycle * Math.PI) * 5 : lerp(HAYMITCH13_PACK_X, HAYMITCH13_EXIT_X, exitP)).toFixed(2)
    );
    const exitBob = isExiting ? -Math.abs(Math.sin(stride)) * 5.2 : 0;
    const packBob = isPacking ? Math.sin(frame.packCycle * Math.PI * 2) * 1.4 : 0;
    const y = Number((HAYMITCH13_BASE_Y + exitBob + packBob - exitP * 18).toFixed(2));
    const scale = Number(lerp(HAYMITCH13_SCALE, 0.84, exitP).toFixed(3));

    const bodyTiltDeg = Number(
      (isPacking
        ? -3.5 + Math.sin(frame.packCycle * Math.PI) * 4.5
        : isSlinging
          ? -2.0 + frame.slingProgress * 9.0
          : 9.5 + Math.sin(stride) * 2.4
      ).toFixed(2)
    );

    const footSwing = isExiting ? Math.sin(stride) : 0;
    const leftFootX = Number((footSwing * 9.2).toFixed(2));
    const rightFootX = Number((-footSwing * 9.2).toFixed(2));
    const leftFootY = Number((isExiting ? -Math.max(0, Math.cos(stride)) * 5.8 : 0).toFixed(2));
    const rightFootY = Number((isExiting ? -Math.max(0, -Math.cos(stride)) * 5.8 : 0).toFixed(2));

    let rightArmAngleDeg: number;
    let leftArmAngleDeg: number;
    if (isPacking) {
      rightArmAngleDeg = Number((-82 + Math.sin(frame.packCycle * Math.PI * 2) * 24).toFixed(2));
      leftArmAngleDeg = Number((38 - Math.sin(frame.packCycle * Math.PI * 2) * 8).toFixed(2));
    } else if (isSlinging) {
      rightArmAngleDeg = Number(lerp(-58, -118, frame.slingProgress).toFixed(2));
      leftArmAngleDeg = Number(lerp(34, 48, frame.slingProgress).toFixed(2));
    } else {
      const swing = Math.sin(stride) * 22;
      rightArmAngleDeg = Number((-108 + swing * 0.35).toFixed(2));
      leftArmAngleDeg = Number((32 - swing).toFixed(2));
    }

    const primaryHand = this.computeRigPoint(1, rightArmAngleDeg, HAYMITCH13_HAND_LOCAL_DIST, HAYMITCH13_SHOULDER_OFFSET_X, x, y, scale, facingFlip, bodyTiltDeg);
    const secondaryHand = this.computeRigPoint(-1, leftArmAngleDeg, HAYMITCH13_HAND_LOCAL_DIST, HAYMITCH13_SHOULDER_OFFSET_X, x, y, scale, facingFlip, bodyTiltDeg);

    const benchSatchel: Point2D = { x: 374, y: SHOT13_BENCH_TOP_Y - 30 };
    const shoulderOffset: Point2D = {
      x: x - 14 * scale,
      y: y - 56 * scale + (isExiting ? Math.sin(stride * 2) * 1.4 : 0),
    };
    const carryBlend = isPacking ? 0 : isSlinging ? frame.slingProgress : 1;
    const satchelPos: Point2D = {
      x: Number(lerp(benchSatchel.x, shoulderOffset.x, carryBlend).toFixed(2)),
      y: Number(lerp(benchSatchel.y, shoulderOffset.y, carryBlend).toFixed(2)),
    };
    const satchelRotDeg = Number(
      (lerp(-4, -24, carryBlend) + (isExiting ? Math.sin(stride) * 5.2 : Math.sin(frame.packCycle * Math.PI) * 2.2)).toFixed(2)
    );
    const satchelScale = Number(lerp(1.02, 0.86, exitP).toFixed(3));
    const opacity = exitP > 0.72 ? Number(lerp(1, 0.45, (exitP - 0.72) / 0.28).toFixed(3)) : 1;

    return {
      x,
      y,
      scale,
      facingFlip,
      bodyTiltDeg,
      rightArmAngleDeg,
      leftArmAngleDeg,
      rightArmAngleDelta: Number((rightArmAngleDeg - RIG_BASE_RIGHT_DEG).toFixed(2)),
      leftArmAngleDelta: Number((leftArmAngleDeg - RIG_BASE_LEFT_DEG).toFixed(2)),
      leftFootX,
      rightFootX,
      leftFootY,
      rightFootY,
      primaryHand,
      secondaryHand,
      satchelPos,
      satchelRotDeg,
      satchelScale,
      satchelOnShoulder: carryBlend > 0.45,
      opacity,
      shadowScale: Number(lerp(1.0, 0.72, exitP).toFixed(3)),
    };
  }
}

export const shot13ActionKinematics = new Shot13ActionKinematics();
