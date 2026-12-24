import { useEffect, useState } from "react";
import { computeCombatCutoutFrame } from "./combatFrames";
import { type CharacterAnimAction, type CutoutFrameState } from "./types";

export const NEUTRAL_CUTOUT_FRAME: CutoutFrameState = {
  tick: 0,
  offsetX: 0,
  bodyTiltDeg: 0,
  bodyBounceY: 0,
  bodySquashX: 1,
  bodySquashY: 1,
  facingFlip: 1,
  leftFootX: 0,
  leftFootY: 0,
  rightFootX: 0,
  rightFootY: 0,
  headTiltDeg: 0,
  headSquashY: 1,
  headFlapDeg: 0,
  mouthShape: "closed",
  eyeState: "neutral",
  armPose: "down",
  handSwap: "mitten",
  leftArmAngleDelta: 0,
  rightArmAngleDelta: 0,
  carryMode: "none",
  propBobY: 0,
  combatVfx: "none",
  vfxIntensity: 0,
  weaponAngleOffset: 0,
};

export const CUTOUT_ANIMATION_OPTIONS: { id: CharacterAnimAction; label: string }[] = [
  { id: "idle", label: "Idle" },
  { id: "stroll", label: "Walk L → R" },
  { id: "march", label: "March Across" },
  { id: "carry", label: "Carry Walk" },
  { id: "hold", label: "Hold Prop" },
  { id: "cheer", label: "Cheer & Wave" },
  { id: "walk", label: "Hop-Waddle" },
  { id: "talk", label: "Talk" },
  { id: "flap", label: "Flap Head" },
  { id: "gesture", label: "Gesture" },
  { id: "turn", label: "Flip Turn" },
];

export const CUTOUT_INTERVAL_MS: Record<CharacterAnimAction, number> = {
  walk: 170,
  stroll: 165,
  march: 150,
  carry: 195,
  hold: 230,
  cheer: 185,
  talk: 145,
  flap: 140,
  gesture: 280,
  turn: 220,
  idle: 240,
  duel: 155,
  slash: 135,
  strike: 165,
  shoot: 150,
  block: 180,
  hit: 150,
};

const TALK_MOUTHS: CutoutFrameState["mouthShape"][] = [
  "open",
  "small",
  "wide",
  "closed",
  "ooh",
  "open",
  "small",
  "closed",
];

/**
 * Pure deterministic South Park stepped cutout keyframe solver.
 * Zero smooth tweening: every motion snaps cleanly on hold keyframes.
 * Supports side-to-side horizontal walking (`stroll`, `march`), two-handed carrying (`carry`),
 * one-hand prop holding (`hold`), cheering (`cheer`), and classic cutout actions.
 */
export function computeCutoutFrame(
  action: CharacterAnimAction,
  tick: number,
  walkRange = 76
): CutoutFrameState {
  const safeTick = Math.abs(Math.trunc(tick));
  const range = Math.max(20, Math.min(260, walkRange));

  const combatFrame = computeCombatCutoutFrame(action, safeTick, range, NEUTRAL_CUTOUT_FRAME);
  if (combatFrame) return combatFrame;

  switch (action) {
    case "stroll": {
      // 28-step left-to-right patrol: 12 steps right -> 2 beat turn -> 12 steps left -> 2 beat turn
      const cycle = safeTick % 28;
      const stride = safeTick % 4;
      const isRightLeg = cycle < 12;
      const isRightPause = cycle === 12 || cycle === 13;
      const isLeftLeg = cycle >= 14 && cycle < 26;

      let progress = -1;
      let facingFlip: 1 | -1 = 1;
      let moving = true;

      if (isRightLeg) {
        progress = -1 + (cycle / 11) * 2;
        facingFlip = 1;
      } else if (isRightPause) {
        progress = 1;
        facingFlip = cycle === 13 ? -1 : 1;
        moving = false;
      } else if (isLeftLeg) {
        progress = 1 - ((cycle - 14) / 11) * 2;
        facingFlip = -1;
      } else {
        progress = -1;
        facingFlip = cycle === 27 ? 1 : -1;
        moving = false;
      }

      const offsetX = Math.round(progress * range);
      if (!moving) {
        return {
          ...NEUTRAL_CUTOUT_FRAME,
          tick: safeTick,
          offsetX,
          facingFlip,
          headTiltDeg: facingFlip * 2.5,
          eyeState: "wide",
        };
      }

      const bodyTiltDeg = stride === 0 ? -6.5 : stride === 1 ? -1.5 : stride === 2 ? 6.5 : 1.5;
      const bodyBounceY = stride === 0 || stride === 2 ? -5.8 : 0;
      const swing = stride === 0 ? 22 : stride === 2 ? -22 : 0;
      return {
        ...NEUTRAL_CUTOUT_FRAME,
        tick: safeTick,
        offsetX,
        facingFlip,
        bodyTiltDeg,
        bodyBounceY,
        leftFootX: stride === 0 ? -4 : stride === 2 ? 3 : 0,
        leftFootY: stride === 0 ? -3.5 : 0,
        rightFootX: stride === 2 ? 4 : stride === 0 ? -3 : 0,
        rightFootY: stride === 2 ? -3.5 : 0,
        headTiltDeg: stride === 0 ? 2.5 : stride === 2 ? -2.5 : 0,
        leftArmAngleDelta: swing,
        rightArmAngleDelta: -swing,
        propBobY: bodyBounceY * 0.35,
      };
    }

    case "march": {
      // 20-step continuous left-to-right parade walk across the stage
      const cycle = safeTick % 20;
      const stride = safeTick % 4;
      const progress = -1 + (cycle / 19) * 2;
      const offsetX = Math.round(progress * range * 1.15);
      const bodyTiltDeg = stride === 0 ? -7.5 : stride === 1 ? -2 : stride === 2 ? 7.5 : 2;
      const bodyBounceY = stride === 0 || stride === 2 ? -7 : 0;
      const swing = stride === 0 ? 34 : stride === 2 ? -34 : 0;
      return {
        ...NEUTRAL_CUTOUT_FRAME,
        tick: safeTick,
        offsetX,
        facingFlip: 1,
        bodyTiltDeg,
        bodyBounceY,
        leftFootX: stride === 0 ? -4.5 : stride === 2 ? 3.5 : 0,
        leftFootY: stride === 0 ? -4.2 : 0,
        rightFootX: stride === 2 ? 4.5 : stride === 0 ? -3.5 : 0,
        rightFootY: stride === 2 ? -4.2 : 0,
        headTiltDeg: stride === 0 ? 3 : stride === 2 ? -3 : 0,
        leftArmAngleDelta: swing,
        rightArmAngleDelta: -swing,
        mouthShape: stride === 0 ? "small" : "closed",
        propBobY: bodyBounceY * 0.4,
      };
    }

    case "carry": {
      // 28-step heavy two-handed carrying walk left-to-right & back
      const cycle = safeTick % 28;
      const stride = safeTick % 4;
      const isRight = cycle < 13;
      const isTurn = cycle === 13 || cycle === 27;
      const progress = isRight
        ? -1 + (cycle / 12) * 2
        : cycle === 13
          ? 1
          : cycle < 27
            ? 1 - ((cycle - 14) / 12) * 2
            : -1;
      const facingFlip: 1 | -1 = isRight || cycle === 27 ? 1 : -1;
      const offsetX = Math.round(progress * range * 0.9);
      const stepBounce = isTurn ? -1.5 : stride === 0 || stride === 2 ? -3.6 : 0.8;
      const tilt = isTurn ? 0 : stride === 0 ? -4.5 : stride === 2 ? 4.5 : 0;

      return {
        ...NEUTRAL_CUTOUT_FRAME,
        tick: safeTick,
        offsetX,
        facingFlip,
        bodyTiltDeg: tilt - 2.5,
        bodyBounceY: stepBounce,
        leftFootX: isTurn ? 0 : stride === 0 ? -3.2 : stride === 2 ? 2.4 : 0,
        leftFootY: isTurn ? 0 : stride === 0 ? -2.6 : 0,
        rightFootX: isTurn ? 0 : stride === 2 ? 3.2 : stride === 0 ? -2.4 : 0,
        rightFootY: isTurn ? 0 : stride === 2 ? -2.6 : 0,
        headTiltDeg: stride === 1 || stride === 3 ? 2 : -1.5,
        eyeState: stride === 1 ? "squint" : "neutral",
        carryMode: "two-hand",
        propBobY: stride === 0 || stride === 2 ? -2.2 : 1.1,
      };
    }

    case "hold": {
      // 10-step one-handed prop holding & lifting inspect cycle
      const step = safeTick % 10;
      const lifted = step >= 2 && step <= 6;
      const peak = step === 4 || step === 5;
      return {
        ...NEUTRAL_CUTOUT_FRAME,
        tick: safeTick,
        carryMode: "one-hand",
        bodyBounceY: peak ? -2.5 : 0,
        bodyTiltDeg: lifted ? 2.2 : -1.2,
        headTiltDeg: peak ? -4 : lifted ? -2 : 1.5,
        eyeState: peak ? "wide" : step === 8 ? "squint" : "neutral",
        mouthShape: peak ? "ooh" : step === 3 ? "small" : "closed",
        handSwap: lifted ? "open" : "mitten",
        rightArmAngleDelta: peak ? -62 : lifted ? -44 : -22,
        leftArmAngleDelta: peak ? 10 : 0,
        propBobY: peak ? -2.5 : 0,
      };
    }

    case "cheer": {
      // 8-step exuberant wave & celebratory hop
      const step = safeTick % 8;
      const hop = step === 1 || step === 5;
      const waveOut = step % 2 === 0;
      return {
        ...NEUTRAL_CUTOUT_FRAME,
        tick: safeTick,
        bodyBounceY: hop ? -7.5 : 0,
        bodyTiltDeg: waveOut ? 4.5 : -4.5,
        headTiltDeg: waveOut ? -4 : 4,
        armPose: "raised",
        handSwap: "open",
        rightArmAngleDelta: waveOut ? -16 : 14,
        leftArmAngleDelta: waveOut ? 14 : -16,
        mouthShape: hop ? "wide" : "open",
        eyeState: hop ? "wide" : "neutral",
      };
    }

    case "walk": {
      // Hop-Waddle: ±7° body tilt, vertical hop, sliding oval feet, zero knees/elbows
      const step = safeTick % 4;
      const bodyTiltDeg = step === 0 ? -7 : step === 1 ? -1.5 : step === 2 ? 7 : 1.5;
      const bodyBounceY = step === 0 || step === 2 ? -6.5 : 0;
      const leftFootX = step === 0 ? -3.5 : step === 2 ? 2.5 : 0;
      const leftFootY = step === 0 ? -3.5 : 0;
      const rightFootX = step === 2 ? 3.5 : step === 0 ? -2.5 : 0;
      const rightFootY = step === 2 ? -3.5 : 0;
      return {
        ...NEUTRAL_CUTOUT_FRAME,
        tick: safeTick,
        bodyTiltDeg,
        bodyBounceY,
        leftFootX,
        leftFootY,
        rightFootX,
        rightFootY,
        headTiltDeg: step === 0 ? 3 : step === 2 ? -3 : 0,
        eyeState: step === 1 ? "squint" : "neutral",
      };
    }

    case "talk": {
      const step = safeTick % 8;
      const stressed = step === 0 || step === 2 || step === 5;
      const mouthShape = TALK_MOUTHS[step];
      return {
        ...NEUTRAL_CUTOUT_FRAME,
        tick: safeTick,
        mouthShape,
        headTiltDeg: step === 0 ? -3.5 : step === 2 ? 3.5 : step === 5 ? -2.5 : 0,
        headSquashY: stressed ? 1.05 : 1,
        eyeState: step === 2 ? "wide" : step === 5 ? "squint" : "neutral",
        armPose: step === 2 || step === 5 ? "raised" : "down",
        handSwap: step === 2 ? "point" : step === 5 ? "open" : "mitten",
      };
    }

    case "flap": {
      const step = safeTick % 6;
      const flapOpen = step === 0 || step === 2 || step === 3;
      return {
        ...NEUTRAL_CUTOUT_FRAME,
        tick: safeTick,
        headFlapDeg: step === 0 ? -18 : step === 2 ? -13 : step === 3 ? -20 : 0,
        headTiltDeg: flapOpen ? -2.5 : 0,
        headSquashY: flapOpen ? 1.03 : 1,
        mouthShape: flapOpen ? "wide" : "closed",
        eyeState: step === 3 ? "wide" : "neutral",
        armPose: flapOpen ? "raised" : "down",
        handSwap: flapOpen ? "open" : "mitten",
      };
    }

    case "gesture": {
      const step = safeTick % 6;
      const raised = step === 1 || step === 2 || step === 4;
      const handSwap = step === 1 || step === 2 ? "point" : step === 4 ? "open" : "mitten";
      return {
        ...NEUTRAL_CUTOUT_FRAME,
        tick: safeTick,
        armPose: raised ? "raised" : "down",
        handSwap,
        headTiltDeg: step === 1 || step === 2 ? -3.5 : step === 4 ? 3 : 0,
        mouthShape: step === 2 ? "open" : step === 4 ? "wide" : "closed",
        eyeState:
          step === 0 || step === 1 || step === 2
            ? "angry"
            : step === 4
              ? "wide"
              : "neutral",
        bodyBounceY: step === 1 || step === 4 ? -3 : 0,
      };
    }

    case "turn": {
      const step = safeTick % 8;
      const facingFlip: 1 | -1 = step >= 4 ? -1 : 1;
      const preFlip = step === 3 || step === 7;
      const postFlip = step === 4 || step === 0;
      return {
        ...NEUTRAL_CUTOUT_FRAME,
        tick: safeTick,
        facingFlip,
        eyeState: preFlip ? "wide" : postFlip ? "squint" : "neutral",
        headTiltDeg: postFlip ? 3.5 : 0,
        mouthShape: preFlip ? "ooh" : "closed",
        bodyBounceY: postFlip ? -4 : 0,
        armPose: preFlip ? "raised" : "down",
        handSwap: preFlip ? "open" : "mitten",
      };
    }

    case "idle":
    default: {
      const step = safeTick % 18;
      return {
        ...NEUTRAL_CUTOUT_FRAME,
        tick: safeTick,
        eyeState: step === 14 ? "squint" : "neutral",
      };
    }
  }
}

/**
 * Stepped stop-motion cutout clock (zero smooth tweening).
 * Every movement pops cleanly on hold keyframes like South Park paper cutouts.
 */
export function useCutoutFrame(
  action: CharacterAnimAction,
  animate: boolean,
  phaseOffset = 0,
  walkRange = 76
): CutoutFrameState {
  const [tick, setTick] = useState(phaseOffset);

  useEffect(() => {
    if (!animate) return;
    const intervalMs = CUTOUT_INTERVAL_MS[action] ?? 240;

    const id = window.setInterval(() => {
      setTick((prev) => prev + 1);
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [action, animate]);

  if (!animate) {
    return NEUTRAL_CUTOUT_FRAME;
  }
  return computeCutoutFrame(action, tick, walkRange);
}
