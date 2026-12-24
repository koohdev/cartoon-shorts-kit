import { NEUTRAL_CUTOUT_FRAME, type CutoutFrameState } from "../system";

export type RoomPostStyle =
  | "bow-volley"
  | "guard-parry"
  | "trident-duel"
  | "axe-slam"
  | "spear-sweep"
  | "dagger-flurry"
  | "skirmish-recoil"
  | "knife-volley"
  | "evade-carry"
  | "warn-gesture"
  | "shelter-hold";

export function buildSprintFrame(tick: number, dir: 1 | -1, urgent: boolean): CutoutFrameState {
  const s = tick % 4;
  const tilt = s === 0 ? -9 : s === 1 ? -3 : s === 2 ? 9 : 3;
  const bounce = s === 0 || s === 2 ? (urgent ? -7 : -4.5) : 0;
  const swing = s === 0 ? 36 : s === 2 ? -36 : 0;
  return {
    ...NEUTRAL_CUTOUT_FRAME,
    tick,
    facingFlip: dir,
    bodyTiltDeg: tilt + dir * (urgent ? 5 : 2),
    bodyBounceY: bounce,
    leftFootX: s === 0 ? -5 : s === 2 ? 4 : 0,
    leftFootY: s === 0 ? -4 : 0,
    rightFootX: s === 2 ? 5 : s === 0 ? -4 : 0,
    rightFootY: s === 2 ? -4 : 0,
    headTiltDeg: dir * 4,
    eyeState: urgent ? "angry" : "wide",
    mouthShape: urgent && s === 0 ? "open" : "closed",
    leftArmAngleDelta: swing,
    rightArmAngleDelta: -swing,
  };
}

export function buildGrabFrame(tick: number, dir: 1 | -1, picked: boolean): CutoutFrameState {
  return {
    ...NEUTRAL_CUTOUT_FRAME,
    tick,
    facingFlip: dir,
    bodyTiltDeg: picked ? -4 : 16,
    bodyBounceY: picked ? -3 : 4,
    bodySquashX: picked ? 0.96 : 1.08,
    bodySquashY: picked ? 1.05 : 0.91,
    headTiltDeg: picked ? -3 : 10,
    eyeState: picked ? "wide" : "squint",
    mouthShape: picked ? "open" : "small",
    rightArmAngleDelta: picked ? -68 : 42,
    leftArmAngleDelta: picked ? 18 : -16,
    handSwap: picked ? "mitten" : "open",
    weaponAngleOffset: picked ? -26 : 0,
  };
}

/**
 * Distinct per-tribute post-grab choreography:
 * Every fighter has their own tempo, posture, and VFX; non-fighters never emit combat VFX.
 */
export function buildPostStyleFrame(
  style: RoomPostStyle,
  activeTick: number,
  dir: 1 | -1
): { frame: CutoutFrameState; offsetX: number; offsetY: number; facing: 1 | -1 } {
  switch (style) {
    case "bow-volley": {
      const s = activeTick % 10;
      const drawing = s === 1 || s === 2 || s === 6;
      const loosing = s === 3 || s === 7;
      const recoil = s === 4 || s === 8;
      return {
        offsetX: recoil ? -5 * dir : 0,
        offsetY: drawing ? 1.5 : 0,
        facing: dir,
        frame: {
          ...NEUTRAL_CUTOUT_FRAME,
          tick: activeTick,
          facingFlip: dir,
          bodyTiltDeg: recoil ? -7 : drawing ? -2 : 2,
          bodyBounceY: loosing ? -2.5 : drawing ? 1.5 : 0,
          eyeState: drawing || loosing ? "squint" : "angry",
          mouthShape: loosing ? "open" : "closed",
          rightArmAngleDelta: loosing ? -50 : drawing ? -48 : -24,
          leftArmAngleDelta: drawing ? 24 : 10,
          weaponAngleOffset: loosing ? -2 : drawing ? 0 : 12,
          combatVfx: loosing ? "arrow" : "none",
          vfxIntensity: s === 3 ? 1 : loosing ? 0.85 : 0,
        },
      };
    }

    case "guard-parry": {
      const s = activeTick % 9;
      const parry = s === 2 || s === 3 || s === 6;
      return {
        offsetX: parry ? -4 * dir : 2 * dir,
        offsetY: 0,
        facing: dir,
        frame: {
          ...NEUTRAL_CUTOUT_FRAME,
          tick: activeTick,
          facingFlip: dir,
          bodyTiltDeg: parry ? -8 : -2,
          bodyBounceY: parry ? 2 : 0,
          bodySquashX: parry ? 1.08 : 1.02,
          bodySquashY: parry ? 0.92 : 0.98,
          eyeState: parry ? "squint" : "angry",
          mouthShape: parry ? "small" : "closed",
          rightArmAngleDelta: parry ? -76 : -54,
          leftArmAngleDelta: parry ? 52 : 34,
          weaponAngleOffset: parry ? -32 : -18,
          leftFootX: -5,
          rightFootX: 5,
          combatVfx: parry ? "block" : "none",
          vfxIntensity: s === 2 ? 1 : parry ? 0.72 : 0,
        },
      };
    }

    case "trident-duel": {
      const s = activeTick % 10;
      const windup = s === 1 || s === 6;
      const lunge = s === 2 || s === 3 || s === 7;
      const lock = s === 4;
      const hopBack = s === 8;
      return {
        offsetX: lunge ? 18 * dir : lock ? 12 * dir : hopBack ? -6 * dir : 4 * dir,
        offsetY: 0,
        facing: dir,
        frame: {
          ...NEUTRAL_CUTOUT_FRAME,
          tick: activeTick,
          facingFlip: dir,
          bodyTiltDeg: lunge ? 14 : windup ? -10 : hopBack ? -8 : 4,
          bodyBounceY: s === 2 ? -7 : s === 7 ? -5 : hopBack ? -4 : 0,
          bodySquashX: s === 2 ? 1.08 : 1,
          bodySquashY: s === 2 ? 0.93 : 1,
          eyeState: hopBack ? "wide" : "angry",
          mouthShape: s === 2 || s === 7 ? "wide" : "closed",
          rightArmAngleDelta: windup ? -112 : lunge ? -24 : lock ? -52 : -44,
          leftArmAngleDelta: lunge ? 38 : 22,
          weaponAngleOffset: windup ? -38 : lunge ? 34 : 8,
          combatVfx: s === 2 ? "impact" : s === 7 ? "slash" : lock ? "block" : "none",
          vfxIntensity: s === 2 ? 1 : s === 7 ? 0.88 : lock ? 0.6 : 0,
        },
      };
    }

    case "spear-sweep": {
      const s = activeTick % 8;
      const coil = s === 0 || s === 4;
      const sweep = s === 1 || s === 2 || s === 5;
      return {
        offsetX: sweep ? 14 * dir : coil ? -4 * dir : 4 * dir,
        offsetY: 0,
        facing: dir,
        frame: {
          ...NEUTRAL_CUTOUT_FRAME,
          tick: activeTick,
          facingFlip: dir,
          bodyTiltDeg: sweep ? 13 : coil ? -11 : 3,
          bodyBounceY: s === 1 ? -4 : s === 5 ? -6 : 0,
          eyeState: "angry",
          mouthShape: s === 1 || s === 5 ? "wide" : "closed",
          rightArmAngleDelta: coil ? -122 : s === 5 ? -92 : 12,
          leftArmAngleDelta: sweep ? 34 : -18,
          weaponAngleOffset: coil ? -46 : s === 5 ? -28 : 48,
          combatVfx: sweep ? "slash" : "none",
          vfxIntensity: s === 1 ? 1 : s === 5 ? 0.9 : 0.55,
        },
      };
    }

    case "axe-slam": {
      const s = activeTick % 9;
      const leap = s === 1 || s === 2;
      const slam = s === 3 || s === 4;
      return {
        offsetX: slam ? 14 * dir : leap ? 6 * dir : 0,
        offsetY: 0,
        facing: dir,
        frame: {
          ...NEUTRAL_CUTOUT_FRAME,
          tick: activeTick,
          facingFlip: dir,
          bodyTiltDeg: leap ? -12 : slam ? 17 : 2,
          bodyBounceY: s === 2 ? -12 : s === 1 ? -6 : slam ? 3 : 0,
          bodySquashX: s === 3 ? 1.14 : leap ? 0.93 : 1,
          bodySquashY: s === 3 ? 0.87 : leap ? 1.08 : 1,
          headTiltDeg: slam ? 8 : -5,
          eyeState: s === 3 ? "wide" : "angry",
          mouthShape: leap || slam ? "wide" : "closed",
          rightArmAngleDelta: leap ? -142 : slam ? 18 : -32,
          leftArmAngleDelta: leap ? 116 : -14,
          weaponAngleOffset: leap ? -26 : slam ? 62 : 10,
          combatVfx: slam ? "slam" : "none",
          vfxIntensity: s === 3 ? 1 : 0.62,
        },
      };
    }

    case "dagger-flurry": {
      const s = activeTick % 7;
      const pivotFlip: 1 | -1 = s === 5 ? ((dir * -1) as 1 | -1) : dir;
      const cut = s === 1 || s === 3 || s === 6;
      return {
        offsetX: s === 1 ? 16 * dir : s === 3 ? 22 * dir : s === 5 ? -6 * dir : 6 * dir,
        offsetY: cut ? 2 : 0,
        facing: pivotFlip,
        frame: {
          ...NEUTRAL_CUTOUT_FRAME,
          tick: activeTick,
          facingFlip: pivotFlip,
          bodyTiltDeg: cut ? 15 : s === 5 ? -10 : -4,
          bodyBounceY: cut ? -3 : s === 5 ? -6 : 1,
          eyeState: s === 5 ? "wide" : "angry",
          mouthShape: cut ? "open" : "closed",
          rightArmAngleDelta: s === 1 ? -14 : s === 3 ? -96 : s === 6 ? 12 : -54,
          leftArmAngleDelta: cut ? 36 : -16,
          weaponAngleOffset: s === 1 ? 46 : s === 3 ? -36 : s === 6 ? 52 : -14,
          combatVfx: cut ? "slash" : "none",
          vfxIntensity: s === 3 ? 1 : 0.78,
        },
      };
    }

    case "skirmish-recoil": {
      const s = activeTick % 10;
      const lunge = s === 1 || s === 2;
      const hit = s === 4 || s === 5 || s === 6;
      return {
        offsetX: lunge ? 14 * dir : hit ? -12 * dir : 0,
        offsetY: 0,
        facing: dir,
        frame: {
          ...NEUTRAL_CUTOUT_FRAME,
          tick: activeTick,
          facingFlip: dir,
          bodyTiltDeg: lunge ? 12 : hit ? -16 : 0,
          bodyBounceY: s === 4 ? -8 : lunge ? -3 : 0,
          headTiltDeg: hit ? -11 : 4,
          eyeState: hit ? "wide" : "angry",
          mouthShape: hit ? "ooh" : lunge ? "open" : "closed",
          rightArmAngleDelta: lunge ? -24 : hit ? -16 : -48,
          leftArmAngleDelta: hit ? 24 : 14,
          weaponAngleOffset: lunge ? 34 : hit ? -28 : -8,
          combatVfx: s === 1 ? "impact" : hit ? "hit" : "none",
          vfxIntensity: s === 4 ? 1 : s === 1 ? 0.85 : 0.6,
        },
      };
    }

    case "knife-volley": {
      const s = activeTick % 6;
      const flick = s === 1 || s === 4;
      const sidestep = s === 2 || s === 3 ? 10 : -6;
      return {
        offsetX: sidestep * dir,
        offsetY: s === 2 ? -2 : 0,
        facing: dir,
        frame: {
          ...NEUTRAL_CUTOUT_FRAME,
          tick: activeTick,
          facingFlip: dir,
          bodyTiltDeg: flick ? 11 : -4,
          bodyBounceY: flick ? -4 : 0,
          eyeState: flick ? "squint" : "angry",
          mouthShape: flick ? "small" : "closed",
          rightArmAngleDelta: flick ? -36 : -88,
          leftArmAngleDelta: flick ? 26 : -14,
          weaponAngleOffset: flick ? 28 : -34,
          combatVfx: flick ? "knife" : "none",
          vfxIntensity: flick ? 0.86 : 0,
        },
      };
    }

    case "evade-carry": {
      const s = activeTick % 12;
      const stride = activeTick % 4;
      const pacingDir: 1 | -1 = s < 6 ? -1 : 1;
      const drift = Math.round(((s < 6 ? s : 12 - s) / 6) * -18);
      return {
        offsetX: drift,
        offsetY: 0,
        facing: pacingDir,
        frame: {
          ...NEUTRAL_CUTOUT_FRAME,
          tick: activeTick,
          facingFlip: pacingDir,
          bodyTiltDeg: stride === 0 ? -4 : stride === 2 ? 4 : -1,
          bodyBounceY: stride === 0 || stride === 2 ? -3 : 0,
          leftFootX: stride === 0 ? -3 : stride === 2 ? 2 : 0,
          rightFootX: stride === 2 ? 3 : stride === 0 ? -2 : 0,
          headTiltDeg: s === 5 || s === 11 ? 5 : -2,
          eyeState: s === 5 || s === 11 ? "wide" : "squint",
          mouthShape: "closed",
          rightArmAngleDelta: -42,
          leftArmAngleDelta: 24,
          propBobY: stride === 0 || stride === 2 ? -2 : 1,
          combatVfx: "none",
          vfxIntensity: 0,
        },
      };
    }

    case "warn-gesture": {
      const s = activeTick % 8;
      const point = s === 1 || s === 2 || s === 5;
      const mouths: CutoutFrameState["mouthShape"][] = [
        "open",
        "small",
        "ooh",
        "closed",
        "open",
        "wide",
        "small",
        "closed",
      ];
      return {
        offsetX: s >= 4 ? -6 : 4,
        offsetY: 0,
        facing: s >= 4 ? -1 : 1,
        frame: {
          ...NEUTRAL_CUTOUT_FRAME,
          tick: activeTick,
          facingFlip: s >= 4 ? -1 : 1,
          bodyTiltDeg: point ? -4 : 2,
          bodyBounceY: point ? -2.5 : 0,
          headTiltDeg: point ? -5 : 4,
          eyeState: point ? "wide" : "neutral",
          mouthShape: mouths[s],
          armPose: point ? "raised" : "down",
          handSwap: point ? "point" : "open",
          rightArmAngleDelta: point ? -52 : -24,
          leftArmAngleDelta: point ? 28 : 0,
          combatVfx: "none",
          vfxIntensity: 0,
        },
      };
    }

    case "shelter-hold":
    default: {
      const s = activeTick % 10;
      const lift = s === 3 || s === 4 || s === 5;
      return {
        offsetX: 0,
        offsetY: 0,
        facing: 1,
        frame: {
          ...NEUTRAL_CUTOUT_FRAME,
          tick: activeTick,
          facingFlip: 1,
          bodyTiltDeg: lift ? 2 : -1.5,
          bodyBounceY: lift ? -1.5 : 0,
          headTiltDeg: lift ? -3 : 2,
          eyeState: s === 8 ? "squint" : "neutral",
          mouthShape: "closed",
          carryMode: "one-hand",
          rightArmAngleDelta: lift ? -36 : -18,
          leftArmAngleDelta: 6,
          combatVfx: "none",
          vfxIntensity: 0,
        },
      };
    }
  }
}
