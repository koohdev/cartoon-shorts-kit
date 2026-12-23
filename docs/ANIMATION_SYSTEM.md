# South Park Stepped Cutout Animation System

This document specifies the exact **stop-motion paper-cutout animation rules** implemented in `src/characters/system/useCutoutFrame.ts` and consumed by `CharacterRig`.

---

## 1. Core Philosophy: Hold Keyframes, Zero Tweening

Authentic paper-cutout animation derives all of its comedic snap and silhouette clarity from **discrete hold keyframes**—never smooth cubic-bezier easing between poses.

- **Pure Deterministic Solver**: `computeCutoutFrame(action, tick)` maps `(CharacterAnimAction, integer tick)` directly to a `CutoutFrameState`.
- **Stepped Clock**: `useCutoutFrame(action, animate, phaseOffset)` increments `tick` on a fixed `setInterval` per action so every transform jumps cleanly in 1 frame.
- **Multi-Character Phase Stagger**: Pass distinct `phaseOffset` values (`0, 2, 4, 6`) when multiple characters share a stage so a squad never moves in robotic unison.

### Hold-Keyframe Clock Intervals

| Action ID | Label | Interval (ms) | Cycle Length (ticks) |
| --- | --- | --- | --- |
| `idle` | Idle | `240 ms` | `18` |
| `walk` | Hop-Waddle | `170 ms` | `4` |
| `talk` | Talk | `145 ms` | `8` |
| `flap` | Flap Head | `140 ms` | `6` |
| `gesture` | Gesture | `280 ms` | `6` |
| `turn` | Flip Turn | `220 ms` | `8` |

---

## 2. Exact Rules for All 6 Animation Modes

### A. Walking & Running — `walk` (The "Hop-Waddle")
1. **No knees or elbows**: When `animAction === "walk"` and `animate === true`, upper leg rectangles are hidden and the torso hem drops to `hemY = -11` so only the flat-bottomed oval feet poke out beneath the coat/suit.
2. **Rock & Hop**: Tilt the entire body side-to-side by **±7°** while hopping vertically (`-6.5px`) on peak steps.
3. **Slide the feet**: Alternate shifting the left and right oval feet forward and up (`±3.5px`) without bending.

| Tick (`tick % 4`) | `bodyTiltDeg` | `bodyBounceY` | Left Foot `(x, y)` | Right Foot `(x, y)` | `headTiltDeg` | `eyeState` |
| --- | --- | --- | --- | --- | --- | --- |
| `0` | `-7°` | `-6.5` | `(-3.5, -3.5)` | `(-2.5, 0)` | `+3°` | `neutral` |
| `1` | `-1.5°` | `0` | `(0, 0)` | `(0, 0)` | `0°` | `squint` |
| `2` | `+7°` | `-6.5` | `(2.5, 0)` | `(3.5, -3.5)` | `-3°` | `neutral` |
| `3` | `+1.5°` | `0` | `(0, 0)` | `(0, 0)` | `0°` | `neutral` |

---

### B. Talking & Head Motion — `talk` ("Pop, Don't Morph")
- **Pop mouth graphics**: Cycle discrete SVG mouth cutouts (`open → small → wide → closed → ooh → open → small → closed`) every `145ms`.
- **Head tilt bob + squash**: On stressed syllables (`step 0, 2, 5`), pop `headTiltDeg` to `±2.5°–3.5°` and `headSquashY` to `1.05`, then snap back to neutral (`0°`, `1.0`).
- **Accent gestures**: Pop arm to `"raised"` with `"point"` (step 2) or `"open"` (step 5) hand swaps.

---

### C. Exaggerated Talking — `flap` (Canadian / Flapping Head)
- Split the head cleanly along `y = -9` using two `<clipPath>` rectangles (`flap-bottom`: `y = -9..+15`, `flap-top`: `y = -76..-9`).
- Paint a dark mouth cavity (`rect x="-17" y="-12" width="34" height="6" fill="#1E0E14"`) between the halves.
- Pivot the top half around a single corner hinge (`flapHingeX = fireOnRight ? -17 : 17`, `y = -9`) by `headFlapDeg`:
  - `step 0`: `-18°`
  - `step 1`: `0°` (shut)
  - `step 2`: `-13°`
  - `step 3`: `-20°` (peak + `eyeState: "wide"`)
  - `step 4, 5`: `0°` (shut)

---

### D. Arm & Hand Gestures — `gesture` (Shoulder-Only Two-Pose Snaps)
- **Shoulder-only rotation**: Arms remain stiff capsules rotating exclusively at `(±armOffsetX, -51)`.
- **Two-pose snap**: Jump directly from idle angle (`±24°` or surfer `±42°`) to raised angle (`±108°`) with zero easing.
- **Instant hand swap**: On the exact frame the arm hits its peak (`step 1, 2`), swap the closed `"mitten"` graphic to `"point"` (extended index finger), and on `step 4` swap to `"open"` (splayed 3-finger or 5-finger hand).
- **Pre-beat eye swap**: Trigger `eyeState: "angry"` on `step 0` (1 frame *before* the arm raises on `step 1`) for crisp comedic timing!

---

### E. Turns & Reactions — `turn` (1-Frame Horizontal Flip)
- **Flip, don't rotate in 3D**: Snap `facingFlip` between `1` and `-1` (`scale(-1, 1)`) in a single frame at `step 4` and `step 0`.
- **Anticipation & reaction**:
  - `preFlip` (`step 3, 7`): Instant `eyeState: "wide"`, `mouthShape: "ooh"`, raised `"open"` hand.
  - `postFlip` (`step 4, 0`): Instant `-100% X` flip + `bodyBounceY: -4` + `headTiltDeg: +3.5°` + `eyeState: "squint"`.

---

### F. Stop-Motion Idle — `idle`
- Neutral silhouette with an occasional 1-frame blink (`eyeState: "squint"` on `tick % 18 === 14`) while ambient character auras (`anim-smoke`) and shader particles keep the scene alive.

---

## 3. CutoutFrameState Interface Reference

```ts
export interface CutoutFrameState {
  tick: number;
  bodyTiltDeg: number;
  bodyBounceY: number;
  bodySquashX: number;
  bodySquashY: number;
  facingFlip: 1 | -1;
  leftFootX: number;
  leftFootY: number;
  rightFootX: number;
  rightFootY: number;
  headTiltDeg: number;
  headSquashY: number;
  headFlapDeg: number;
  mouthShape: "closed" | "small" | "open" | "wide" | "ooh";
  eyeState: "neutral" | "wide" | "squint" | "angry";
  armPose: "down" | "raised";
  handSwap: "mitten" | "open" | "point";
}
```
