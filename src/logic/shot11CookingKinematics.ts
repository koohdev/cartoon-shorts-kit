import { type PlaneTransform25D, type Shot11FrameState } from "./sotrShot11State";

export interface Point2D {
  x: number;
  y: number;
}

export interface MaCookingPose {
  maX: number;
  maY: number;
  maScale: number;
  facingFlip: -1;
  bodyTiltDeg: number;
  /** Desired absolute angle in RigArms for dir=+1 (hearth-side arm holding ladle). */
  stirArmAngleDeg: number;
  /** Delta to pass into CutoutFrameState.rightArmAngleDelta (subtracts RigArms baseRight=3). */
  rightArmAngleDelta: number;
  /** Desired absolute angle in RigArms for dir=-1 (outer arm resting/wiping apron). */
  wipeArmAngleDeg: number;
  /** Delta to pass into CutoutFrameState.leftArmAngleDelta (adds RigArms baseLeft=-3). */
  leftArmAngleDelta: number;
  /** Exact world shoulder & hand positions matching CharacterRig SVG transform math. */
  stirShoulder: Point2D;
  stirHand: Point2D;
  wipeShoulder: Point2D;
  wipeHand: Point2D;
  /** Exact cauldron rim center projected from roomPlane into heroPlane. */
  potRimCenter: Point2D;
  /** Ladle tip entry coordinate inside the simmering oats ellipse. */
  ladleTip: Point2D;
  /** Distance from gripping hand to oats entry point. */
  ladleShaftLen: number;
  /** Angle (deg) from gripping hand toward oats entry point. */
  ladleAngleDeg: number;
  /** 0..1 depth factor inside the oval stir path for subtle oat ripple scaling. */
  stirDepth: number;
  /** Ripple animation radius for the surface swirl right around the wooden ladle shaft. */
  rippleRx: number;
  rippleRy: number;
  /** Slight hand-grip rotation aligned to the ladle shaft. */
  gripAngleDeg: number;
  /** Exact flourish/wipe position near Ma's right apron side. */
  flourPuffPos: Point2D;
}

/** Hearth anchor inside Shot11KitchenBackdrop (roomPlane coordinates). */
export const SHOT11_HEARTH_ORIGIN: Point2D = { x: 120, y: 232 };
/** Local pivot of the swinging cast-iron pot hook inside BrickHearthAndPotProp. */
const POT_PIVOT_LOCAL: Point2D = { x: 0, y: -56 };
/** Local center of the creamy oats surface inside BrickHearthAndPotProp. */
const POT_OATS_LOCAL: Point2D = { x: 0, y: -17.5 };

/** Exact Ma Abernathy rig constants matching sotrShot11Cast.ts + RigBody.tsx. */
export const MA_BASE_X = 192;
export const MA_BASE_Y = 324;
export const MA_SCALE = 1.06;
export const MA_ARM_OFFSET_X = 19.6;
export const MA_SHOULDER_OFFSET_X = MA_ARM_OFFSET_X - 2.2; // 17.4 (matches RigBody.tsx)
export const MA_SHOULDER_Y = -50;
export const MA_HAND_LOCAL_DIST = 25.4; // RigHand mitten center (21.5 + 3.9)
const RIG_BASE_RIGHT_DEG = 3;
const RIG_BASE_LEFT_DEG = -3;

const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;

/**
 * Pure OOP kinematics solver coupling Ma Abernathy's 2.5D CharacterRig arms,
 * her gripping hand, and the wooden stirring ladle directly into the swaying
 * cast-iron cauldron across camera parallax planes (roomPlane -> heroPlane).
 */
export class Shot11CookingKinematics {
  public projectRoomToHero(
    roomPt: Point2D,
    roomPlane: PlaneTransform25D,
    heroPlane: PlaneTransform25D
  ): Point2D {
    const screenX = roomPt.x * roomPlane.scale + roomPlane.tx;
    const screenY = roomPt.y * roomPlane.scale + roomPlane.ty;
    const safeScale = heroPlane.scale > 0.001 ? heroPlane.scale : 1;
    return {
      x: (screenX - heroPlane.tx) / safeScale,
      y: (screenY - heroPlane.ty) / safeScale,
    };
  }

  public computeRigPoint(
    dir: -1 | 1,
    angleDeg: number,
    armLen: number,
    maX: number,
    maY: number,
    maScale: number,
    facingFlip: -1,
    bodyTiltDeg: number
  ): Point2D {
    const armRad = angleDeg * DEG_TO_RAD;
    const localX = dir * MA_SHOULDER_OFFSET_X - armLen * Math.sin(armRad);
    const localY = MA_SHOULDER_Y + armLen * Math.cos(armRad);
    const scaledX = localX * facingFlip;
    const scaledY = localY;
    // CharacterRig applies rotate(bodyTiltDeg * worldFacingFlip) before scale(worldFacingFlip, 1)
    const tiltRad = bodyTiltDeg * facingFlip * DEG_TO_RAD;
    const rotX = scaledX * Math.cos(tiltRad) - scaledY * Math.sin(tiltRad);
    const rotY = scaledX * Math.sin(tiltRad) + scaledY * Math.cos(tiltRad);
    return {
      x: maX + rotX * maScale,
      y: maY + rotY * maScale,
    };
  }

  public computeMaPose(frame: Shot11FrameState): MaCookingPose {
    const maX = MA_BASE_X;
    const maY = MA_BASE_Y + frame.maBreathY;
    const maScale = MA_SCALE;
    const facingFlip = -1 as const;
    const wipe = frame.maFlourWipe;

    // Gentle body sway leaning into the simmering hearth while stirring, leaning slightly upright when laughing
    const bodyTiltDeg = Number((-2.4 + wipe * 3.0 + Math.sin(frame.progress * Math.PI * 6) * 0.75 * (1 - wipe * 0.6)).toFixed(2));

    // Synchronize exact cauldron oats center with pot sway AND roomPlane -> heroPlane parallax
    const swayRad = frame.potSwayDeg * DEG_TO_RAD;
    const relX = POT_OATS_LOCAL.x - POT_PIVOT_LOCAL.x;
    const relY = POT_OATS_LOCAL.y - POT_PIVOT_LOCAL.y;
    const swayedOatsRoom: Point2D = {
      x: SHOT11_HEARTH_ORIGIN.x + POT_PIVOT_LOCAL.x + relX * Math.cos(swayRad) - relY * Math.sin(swayRad),
      y: SHOT11_HEARTH_ORIGIN.y + POT_PIVOT_LOCAL.y + relX * Math.sin(swayRad) + relY * Math.cos(swayRad),
    };
    const potRimCenter = this.projectRoomToHero(swayedOatsRoom, frame.roomPlane, frame.heroPlane);

    // Smooth 2D elliptical stir orbit inside the creamy oats (damped softly during flour-wipe laugh beat)
    const stirPhase = frame.progress * Math.PI * 6;
    const stirAmp = 1 - wipe * 0.78;
    const orbitX = Math.cos(stirPhase) * 9.5 * stirAmp;
    const orbitY = Math.sin(stirPhase) * 1.9 * stirAmp;
    const stirDepth = (Math.sin(stirPhase) + 1) * 0.5;

    const ladleTip: Point2D = {
      x: Number((potRimCenter.x + orbitX).toFixed(2)),
      y: Number((potRimCenter.y + orbitY + 0.4).toFixed(2)),
    };

    // Hearth-side arm (dir=+1, rendered on WORLD LEFT in scale(-1,1)):
    // NEGATIVE angle rotates outward/LEFT toward the cauldron and UP!
    // Reaches naturally toward the cauldron while oscillating gently with the circular stir.
    const stirArmAngleDeg = Number(
      (-114 + Math.cos(stirPhase) * 9.5 * stirAmp + Math.sin(stirPhase) * 4.5 * stirAmp + wipe * 12).toFixed(2)
    );

    // Outer arm (dir=-1, rendered on WORLD RIGHT in scale(-1,1)):
    // POSITIVE angle rotates outward/RIGHT clearly beside her dress/apron!
    // During flour wipe beat, it gently brushes rhythmically along her apron edge.
    const wipeWave = Math.sin(frame.progress * Math.PI * 16) * 8.5 * wipe;
    const wipeArmAngleDeg = Number((26 + wipe * 18 + wipeWave).toFixed(2));

    const stirShoulder = this.computeRigPoint(1, stirArmAngleDeg, 0, maX, maY, maScale, facingFlip, bodyTiltDeg);
    const stirHand = this.computeRigPoint(1, stirArmAngleDeg, MA_HAND_LOCAL_DIST, maX, maY, maScale, facingFlip, bodyTiltDeg);
    const wipeShoulder = this.computeRigPoint(-1, wipeArmAngleDeg, 0, maX, maY, maScale, facingFlip, bodyTiltDeg);
    const wipeHand = this.computeRigPoint(-1, wipeArmAngleDeg, MA_HAND_LOCAL_DIST, maX, maY, maScale, facingFlip, bodyTiltDeg);

    // Ladle originates squarely inside Ma's gripping hand and plunges into the oats
    const dx = ladleTip.x - stirHand.x;
    const dy = ladleTip.y - stirHand.y;
    const ladleShaftLen = Number(Math.hypot(dx, dy).toFixed(2));
    const ladleAngleDeg = Number((Math.atan2(dy, dx) * RAD_TO_DEG).toFixed(2));

    return {
      maX,
      maY,
      maScale,
      facingFlip,
      bodyTiltDeg,
      stirArmAngleDeg,
      rightArmAngleDelta: Number((stirArmAngleDeg - RIG_BASE_RIGHT_DEG).toFixed(2)),
      wipeArmAngleDeg,
      leftArmAngleDelta: Number((wipeArmAngleDeg - RIG_BASE_LEFT_DEG).toFixed(2)),
      stirShoulder,
      stirHand,
      wipeShoulder,
      wipeHand,
      potRimCenter: {
        x: Number(potRimCenter.x.toFixed(2)),
        y: Number(potRimCenter.y.toFixed(2)),
      },
      ladleTip,
      ladleShaftLen,
      ladleAngleDeg,
      stirDepth: Number(stirDepth.toFixed(3)),
      rippleRx: Number((4.8 + Math.abs(Math.sin(stirPhase * 0.5)) * 2.4 * stirAmp).toFixed(2)),
      rippleRy: Number((1.3 + Math.abs(Math.cos(stirPhase * 0.5)) * 0.65 * stirAmp).toFixed(2)),
      gripAngleDeg: ladleAngleDeg,
      flourPuffPos: {
        x: Number((wipeHand.x - 4).toFixed(1)),
        y: Number((wipeHand.y + 1).toFixed(1)),
      },
    };
  }
}

export const shot11CookingKinematics = new Shot11CookingKinematics();
