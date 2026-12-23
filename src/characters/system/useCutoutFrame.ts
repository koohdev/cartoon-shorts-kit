import { useEffect, useState } from "react";
import { type CharacterAnimAction, type CutoutFrameState } from "./types";

export const NEUTRAL_CUTOUT_FRAME: CutoutFrameState = {
  tick: 0,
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
};

export const CUTOUT_ANIMATION_OPTIONS: { id: CharacterAnimAction; label: string }[] = [
  { id: "idle", label: "Idle" },
  { id: "walk", label: "Hop-Waddle" },
  { id: "talk", label: "Talk" },
  { id: "flap", label: "Flap Head" },
  { id: "gesture", label: "Gesture" },
  { id: "turn", label: "Flip Turn" },
];

export const CUTOUT_INTERVAL_MS: Record<CharacterAnimAction, number> = {
  walk: 170,
  talk: 145,
  flap: 140,
  gesture: 280,
  turn: 220,
  idle: 240,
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
 */
export function computeCutoutFrame(
  action: CharacterAnimAction,
  tick: number
): CutoutFrameState {
  const safeTick = Math.abs(Math.trunc(tick));
  switch (action) {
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
      // Pop, don't morph: hold-keyframe mouths + quick 2–4° head bob & squash on stressed words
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
      // Canadian/flapping head talk: split horizontally across mouth, top half pivots on hinge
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
      // Two-pose snap shoulder rotation + instant hand swap (mitten -> open/point) on peak frame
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
      // Sudden 1-frame horizontal scale flip (-100% X) + instant eye swap reaction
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
      // Subtle South Park stop-motion idle: occasional single-frame blink / micro eye shift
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
  phaseOffset = 0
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
  return computeCutoutFrame(action, tick);
}
