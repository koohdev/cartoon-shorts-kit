import { type CharacterAnimAction, type CutoutFrameState } from "./types";

export const COMBAT_ANIMATION_OPTIONS: { id: CharacterAnimAction; label: string }[] = [
  { id: "duel", label: "Duel" },
  { id: "slash", label: "Slash" },
  { id: "strike", label: "Heavy Strike" },
  { id: "shoot", label: "Ranged Attack" },
  { id: "block", label: "Block / Parry" },
  { id: "hit", label: "Hit Recoil" },
];

export function isCombatAction(action: CharacterAnimAction): boolean {
  return (
    action === "duel" ||
    action === "slash" ||
    action === "strike" ||
    action === "shoot" ||
    action === "block" ||
    action === "hit"
  );
}

/**
 * Pure deterministic stepped keyframe solver for combat & weapon actions.
 * Keeps every pose snappy and readable with distinct wind-up, strike/clash,
 * follow-through, and recovery hold frames.
 */
export function computeCombatCutoutFrame(
  action: CharacterAnimAction,
  safeTick: number,
  range: number,
  base: CutoutFrameState
): CutoutFrameState | null {
  switch (action) {
    case "duel": {
      // 12-step choreographed duel: ready -> close in -> wind up -> lunge clash -> recoil -> guard -> repeat
      const step = safeTick % 12;
      const duelReach = Math.min(range * 0.68, 52);

      if (step === 0 || step === 1) {
        // Guard stance bouncing slightly
        return {
          ...base,
          tick: safeTick,
          offsetX: Math.round(duelReach * 0.15),
          bodyTiltDeg: 3,
          bodyBounceY: step === 1 ? -2.5 : 0,
          eyeState: "angry",
          mouthShape: "closed",
          rightArmAngleDelta: -58,
          leftArmAngleDelta: 22,
          weaponAngleOffset: -18,
          combatVfx: "none",
          vfxIntensity: 0,
        };
      }
      if (step === 2) {
        // Wind-up pull back
        return {
          ...base,
          tick: safeTick,
          offsetX: Math.round(duelReach * 0.25),
          bodyTiltDeg: -10,
          bodyBounceY: -2,
          headTiltDeg: -5,
          eyeState: "angry",
          mouthShape: "open",
          rightArmAngleDelta: -116,
          leftArmAngleDelta: 34,
          weaponAngleOffset: -42,
          leftFootX: -5,
          rightFootX: 4,
        };
      }
      if (step === 3 || step === 4) {
        // Explosive forward lunge & weapon clash!
        const peak = step === 3;
        return {
          ...base,
          tick: safeTick,
          offsetX: Math.round(duelReach),
          bodyTiltDeg: peak ? 14 : 11,
          bodyBounceY: peak ? -5.5 : -2,
          bodySquashX: peak ? 1.07 : 1.03,
          bodySquashY: peak ? 0.94 : 0.97,
          headTiltDeg: 6,
          eyeState: "angry",
          mouthShape: peak ? "wide" : "open",
          rightArmAngleDelta: peak ? -26 : -40,
          leftArmAngleDelta: 40,
          weaponAngleOffset: peak ? 32 : 20,
          leftFootX: -7,
          rightFootX: 7,
          combatVfx: peak ? "impact" : "slash",
          vfxIntensity: peak ? 1 : 0.65,
        };
      }
      if (step === 5 || step === 6) {
        // Lock blades pushback spark
        return {
          ...base,
          tick: safeTick,
          offsetX: Math.round(duelReach * 0.82),
          bodyTiltDeg: 6,
          bodyBounceY: step === 5 ? -1.5 : 0,
          eyeState: "squint",
          mouthShape: "small",
          rightArmAngleDelta: -48,
          leftArmAngleDelta: 26,
          weaponAngleOffset: 10,
          combatVfx: step === 5 ? "block" : "none",
          vfxIntensity: step === 5 ? 0.72 : 0,
        };
      }
      if (step === 7) {
        // Quick second wind-up (low diagonal cut)
        return {
          ...base,
          tick: safeTick,
          offsetX: Math.round(duelReach * 0.45),
          bodyTiltDeg: -8,
          bodyBounceY: -3,
          eyeState: "angry",
          mouthShape: "closed",
          rightArmAngleDelta: 28,
          leftArmAngleDelta: -24,
          weaponAngleOffset: 48,
        };
      }
      if (step === 8 || step === 9) {
        // Uppercut slash clash!
        const peak = step === 8;
        return {
          ...base,
          tick: safeTick,
          offsetX: Math.round(duelReach * 0.95),
          bodyTiltDeg: peak ? 12 : 8,
          bodyBounceY: peak ? -8 : -3,
          eyeState: "wide",
          mouthShape: "wide",
          rightArmAngleDelta: peak ? -88 : -74,
          leftArmAngleDelta: 30,
          weaponAngleOffset: peak ? -28 : -16,
          combatVfx: peak ? "slash" : "impact",
          vfxIntensity: peak ? 0.95 : 0.55,
        };
      }
      // Step 10-11: Hop back recoil & reset
      return {
        ...base,
        tick: safeTick,
        offsetX: step === 10 ? Math.round(duelReach * 0.35) : 0,
        bodyTiltDeg: step === 10 ? -9 : -2,
        bodyBounceY: step === 10 ? -5.5 : 0,
        eyeState: step === 10 ? "wide" : "angry",
        mouthShape: step === 10 ? "ooh" : "closed",
        rightArmAngleDelta: -42,
        leftArmAngleDelta: 18,
        weaponAngleOffset: -12,
        combatVfx: step === 10 ? "hit" : "none",
        vfxIntensity: step === 10 ? 0.45 : 0,
      };
    }

    case "slash": {
      // 8-step dramatic weapon slash combo
      const step = safeTick % 8;
      if (step === 0) {
        return {
          ...base,
          tick: safeTick,
          bodyTiltDeg: -9,
          bodyBounceY: -1.5,
          eyeState: "angry",
          rightArmAngleDelta: -118,
          leftArmAngleDelta: 25,
          weaponAngleOffset: -45,
        };
      }
      if (step === 1 || step === 2) {
        const peak = step === 1;
        return {
          ...base,
          tick: safeTick,
          offsetX: peak ? 18 : 22,
          bodyTiltDeg: peak ? 13 : 9,
          bodyBounceY: peak ? -4 : -1,
          bodySquashX: peak ? 1.06 : 1.02,
          bodySquashY: peak ? 0.95 : 0.98,
          eyeState: "angry",
          mouthShape: peak ? "wide" : "open",
          rightArmAngleDelta: peak ? -8 : 16,
          leftArmAngleDelta: 34,
          weaponAngleOffset: peak ? 40 : 54,
          leftFootX: -5,
          rightFootX: 6,
          combatVfx: "slash",
          vfxIntensity: peak ? 1 : 0.55,
        };
      }
      if (step === 3) {
        return {
          ...base,
          tick: safeTick,
          offsetX: 12,
          bodyTiltDeg: 4,
          eyeState: "squint",
          rightArmAngleDelta: 22,
          weaponAngleOffset: 36,
        };
      }
      if (step === 4) {
        // Backhand wind-up
        return {
          ...base,
          tick: safeTick,
          offsetX: 6,
          bodyTiltDeg: -6,
          eyeState: "angry",
          rightArmAngleDelta: 28,
          leftArmAngleDelta: -22,
          weaponAngleOffset: 50,
        };
      }
      if (step === 5 || step === 6) {
        const peak = step === 5;
        return {
          ...base,
          tick: safeTick,
          offsetX: peak ? 24 : 14,
          bodyTiltDeg: peak ? 10 : 4,
          bodyBounceY: peak ? -6 : -1,
          eyeState: "angry",
          mouthShape: peak ? "open" : "closed",
          rightArmAngleDelta: peak ? -96 : -78,
          leftArmAngleDelta: 28,
          weaponAngleOffset: peak ? -34 : -22,
          combatVfx: peak ? "slash" : "impact",
          vfxIntensity: peak ? 0.95 : 0.5,
        };
      }
      return {
        ...base,
        tick: safeTick,
        offsetX: 0,
        bodyTiltDeg: 0,
        eyeState: "angry",
        rightArmAngleDelta: -36,
        weaponAngleOffset: -8,
      };
    }

    case "strike": {
      // 8-step overhead heavy weapon slam with hop & ground shockwave
      const step = safeTick % 8;
      if (step === 0 || step === 1) {
        return {
          ...base,
          tick: safeTick,
          bodyTiltDeg: step === 1 ? -11 : -6,
          bodyBounceY: step === 1 ? -10 : -4,
          bodySquashX: 0.94,
          bodySquashY: 1.07,
          eyeState: "angry",
          mouthShape: "open",
          rightArmAngleDelta: -136,
          leftArmAngleDelta: 112,
          weaponAngleOffset: -24,
        };
      }
      if (step === 2 || step === 3) {
        const impact = step === 2;
        return {
          ...base,
          tick: safeTick,
          offsetX: 16,
          bodyTiltDeg: impact ? 16 : 12,
          bodyBounceY: impact ? 2.5 : 1,
          bodySquashX: impact ? 1.12 : 1.06,
          bodySquashY: impact ? 0.89 : 0.95,
          headTiltDeg: 7,
          eyeState: impact ? "wide" : "angry",
          mouthShape: impact ? "wide" : "open",
          rightArmAngleDelta: impact ? 14 : 8,
          leftArmAngleDelta: -18,
          weaponAngleOffset: impact ? 58 : 48,
          leftFootX: -6,
          rightFootX: 7,
          combatVfx: "slam",
          vfxIntensity: impact ? 1 : 0.58,
        };
      }
      return {
        ...base,
        tick: safeTick,
        offsetX: step < 6 ? 8 : 0,
        bodyTiltDeg: step < 6 ? 5 : 0,
        eyeState: "angry",
        rightArmAngleDelta: -24,
        leftArmAngleDelta: 12,
        weaponAngleOffset: 10,
      };
    }

    case "shoot": {
      // 8-step aimed energy blaster / cosmic beam burst with kickback recoil
      const step = safeTick % 8;
      const firing = step === 1 || step === 4 || step === 5;
      const recoil = step === 2 || step === 6;
      return {
        ...base,
        tick: safeTick,
        offsetX: recoil ? -6 : firing ? -2 : 0,
        bodyTiltDeg: recoil ? -8 : firing ? -3 : 2,
        bodyBounceY: firing ? -2 : recoil ? -1.5 : 0,
        headTiltDeg: firing ? 2 : -2,
        eyeState: firing ? "squint" : "angry",
        mouthShape: firing ? "open" : recoil ? "ooh" : "closed",
        rightArmAngleDelta: recoil ? -66 : firing ? -48 : -44,
        leftArmAngleDelta: firing ? 18 : 8,
        weaponAngleOffset: recoil ? -20 : 0,
        combatVfx: firing ? "blast" : "none",
        vfxIntensity: step === 4 ? 1 : firing ? 0.85 : 0,
      };
    }

    case "block": {
      // 8-step braced defensive guard + parry spark flash
      const step = safeTick % 8;
      const parry = step === 2 || step === 3 || step === 6;
      return {
        ...base,
        tick: safeTick,
        offsetX: parry ? -5 : 0,
        bodyTiltDeg: parry ? -7 : -3,
        bodyBounceY: parry ? 1.5 : 0,
        bodySquashX: parry ? 1.07 : 1.02,
        bodySquashY: parry ? 0.93 : 0.98,
        eyeState: parry ? "squint" : "angry",
        mouthShape: parry ? "small" : "closed",
        rightArmAngleDelta: -68,
        leftArmAngleDelta: 46,
        weaponAngleOffset: -26,
        leftFootX: -5,
        rightFootX: 5,
        combatVfx: parry ? "block" : "none",
        vfxIntensity: step === 2 ? 1 : step === 6 ? 0.8 : 0.5,
      };
    }

    case "hit": {
      // 8-step knockback hit recoil & stunned recovery
      const step = safeTick % 8;
      const struck = step === 1 || step === 2 || step === 5;
      return {
        ...base,
        tick: safeTick,
        offsetX: step === 1 ? -14 : step === 2 ? -18 : step === 5 ? -10 : -2,
        bodyTiltDeg: struck ? -16 : -4,
        bodyBounceY: step === 1 || step === 5 ? -8.5 : step === 2 ? -3 : 0,
        headTiltDeg: struck ? -12 : 3,
        eyeState: struck ? "wide" : "squint",
        mouthShape: struck ? "ooh" : "small",
        armPose: struck ? "raised" : "down",
        handSwap: "open",
        rightArmAngleDelta: struck ? -22 : 0,
        leftArmAngleDelta: struck ? 22 : 0,
        combatVfx: struck ? "hit" : "none",
        vfxIntensity: step === 1 ? 1 : step === 5 ? 0.8 : 0.5,
      };
    }

    default:
      return null;
  }
}
