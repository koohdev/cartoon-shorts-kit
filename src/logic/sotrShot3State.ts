import { type PlaneTransform2D } from "./sotrShot2State";

export type Shot3PhaseId = "auto" | "pour" | "tap" | "window";

export interface Shot3Settings {
  phaseMode: Shot3PhaseId;
  playbackTick: number; // 0 .. SHOT3_TOTAL_TICKS - 1 (60 fps frames across 5.0s)
  rainIntensity: number; // 0.2 .. 1.6
  lampWarmth: number; // 0.4 .. 1.6
  showCaptions: boolean;
  showBottles: boolean;
  showFlint: boolean;
  showWindowRain: boolean;
  showShelves: boolean;
  playing: boolean;
}

export const SHOT3_FPS = 60;
export const SHOT3_START_SEC = 10.0;
export const SHOT3_DURATION_SEC = 5.0;
export const SHOT3_TOTAL_TICKS = SHOT3_FPS * SHOT3_DURATION_SEC; // 300 frames
export const SHOT3_TICK_MS = 1000 / SHOT3_FPS; // 16.67ms
const SHOT3_BEAT_COUNT = 28;

export const SHOT3_VO_SEGMENTS = [
  {
    startTick: 0,
    endTick: 16,
    text: "Most people only know him as the drunk mentor from District 12.",
  },
  {
    startTick: 17,
    endTick: 27,
    text: "They do not know what broke him—or the secret he kept for twenty-four years.",
  },
] as const;

export const DEFAULT_SHOT3_SETTINGS: Shot3Settings = {
  phaseMode: "auto",
  playbackTick: 129,
  rainIntensity: 1.15,
  lampWarmth: 1.05,
  showCaptions: true,
  showBottles: true,
  showFlint: true,
  showWindowRain: true,
  showShelves: true,
  playing: true,
};

export interface Shot3FrameState {
  frameIndex: number; // 0 .. 299 (60 fps)
  tick: number; // 0 .. 27 logical beat index
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  phaseLabel: string;
  voText: string;
  pushAmount: number; // 0 (wide kitchen) .. 1 (moody close push-in)
  pourActive: boolean;
  pourStreamOpacity: number;
  glassFillLevel: number; // 0.15 .. 0.85
  bottleTiltDeg: number;
  thumbTapOffset: number; // px offset tapping old brass flint striker
  flintRingAlpha: number;
  headNodDeg: number;
  eyeState: "tired" | "blink" | "rub";
  handRubAmount: number; // 0 .. 1
  shoulderBreathY: number;
  pineSwayDeg: number;
  lampFlicker: number; // 0.72 .. 1.08
  distantMinePulse: number;
  bgWindowPlane: PlaneTransform2D;
  roomPlane: PlaneTransform2D;
  heroPlane: PlaneTransform2D;
  fgTablePlane: PlaneTransform2D;
}

function clamp01(v: number): number {
  if (!Number.isFinite(v)) return 0;
  return Math.min(1, Math.max(0, v));
}

function clampRange(v: number, min: number, max: number): number {
  if (!Number.isFinite(v)) return min;
  return Math.min(max, Math.max(min, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * clamp01(t);
}

function easeInOutQuad(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

/**
 * Object-oriented deterministic 60 fps timeline solver for Shot 3 (00:10 - 00:15):
 * Smooth 300-frame moody 2.5D push-in inside the Victors' Village kitchen.
 * Older golden-blond silver-streaked Haymitch pours clear white liquor into a chipped
 * glass beside a rain-streaked paned window while tapping his brass flint striker.
 */
export class Shot3TimelineController {
  public readonly startSec = SHOT3_START_SEC;
  public readonly durationSec = SHOT3_DURATION_SEC;
  public readonly totalTicks = SHOT3_TOTAL_TICKS;

  public resolveTick(phaseMode: Shot3PhaseId, rawTick: number): number {
    if (phaseMode === "pour") return 89;
    if (phaseMode === "tap") return 233;
    if (phaseMode === "window") return 166;
    const mod = Math.floor(rawTick) % this.totalTicks;
    return mod < 0 ? mod + this.totalTicks : mod;
  }

  public computeFrame(
    rawTick: number,
    phaseMode: Shot3PhaseId,
    rainIntensity = 1.0,
    lampWarmth = 1.0
  ): Shot3FrameState {
    const frameIndex = this.resolveTick(phaseMode, rawTick);
    const rain = clampRange(rainIntensity, 0.2, 1.6);
    const warmth = clampRange(lampWarmth, 0.4, 1.6);
    const progress = frameIndex / (this.totalTicks - 1);
    const localTimeSec = Number((progress * this.durationSec).toFixed(2));
    const globalTimeSec = Number((this.startSec + localTimeSec).toFixed(2));
    const beatT = progress * (SHOT3_BEAT_COUNT - 1);
    const tick = Math.min(SHOT3_BEAT_COUNT - 1, Math.floor(beatT));

    // Smooth slow moody 2.5D push-in toward older Haymitch & rain-streaked window
    const pushAmount = easeInOutQuad(progress);

    // Smooth bottle tilt & steady pour envelope across beats 1..17
    const pourActive = beatT >= 2 && beatT <= 15;
    let bottleTiltDeg = 0;
    if (beatT >= 1 && beatT < 2.8) {
      bottleTiltDeg = lerp(0, -78, easeInOutQuad((beatT - 1) / 1.8));
    } else if (beatT >= 2.8 && beatT <= 14.2) {
      bottleTiltDeg = -78;
    } else if (beatT > 14.2 && beatT <= 16.5) {
      bottleTiltDeg = lerp(-78, 0, easeInOutQuad((beatT - 14.2) / 2.3));
    }
    const pourStreamOpacity = pourActive
      ? beatT < 3.0
        ? lerp(0.15, 0.92, (beatT - 2) / 1.0)
        : beatT > 14.0
          ? lerp(0.92, 0.15, (beatT - 14.0) / 1.0)
          : 0.92
      : 0;
    const glassFillLevel = clamp01(
      0.22 + (beatT <= 2 ? 0 : Math.min(1, (beatT - 2) / 13)) * 0.62
    );

    // Smooth rhythmic thumb tap on the old brass flint striker
    const tapPhase = (beatT % 4) / 4; // 0 .. 1
    const tapHit = tapPhase >= 0.12 && tapPhase <= 0.42
      ? Math.sin(((tapPhase - 0.12) / 0.3) * Math.PI)
      : 0;
    const thumbTapOffset = Number((tapHit * 3.4).toFixed(2));
    const flintRingAlpha = Number((tapHit * 0.68).toFixed(3));

    // Smooth heavy breathing & tired head tilt / eye rub
    const shoulderBreathY = Number((Math.sin(progress * Math.PI * 3.0) * 1.6).toFixed(2));
    const headNodDeg = Number(
      (pourActive ? 6.5 : 3.5 + Math.sin(progress * Math.PI * 2.0) * 2.2).toFixed(2)
    );

    let eyeState: Shot3FrameState["eyeState"] = "tired";
    let handRubAmount = 0;
    if (beatT >= 18.5 && beatT <= 24.5) {
      eyeState = "rub";
      if (beatT < 19.6) handRubAmount = (beatT - 18.5) / 1.1;
      else if (beatT > 23.4) handRubAmount = (24.5 - beatT) / 1.1;
      else handRubAmount = 0.8 + Math.sin((beatT - 19.6) * Math.PI * 1.6) * 0.2;
    } else if (tick === 6 || tick === 14 || tick === 26) {
      eyeState = "blink";
    }

    // Smoothly swaying pine silhouettes outside the paned window scaled by rain wind
    const pineSwayDeg = Number(
      (Math.sin(beatT * 0.42) * 3.8 * (0.6 + rain * 0.45)).toFixed(2)
    );

    // Warm oil-lamp flicker vs distant mine lights outside
    const lampFlicker = Number(
      ((0.92 + Math.sin(beatT * 1.83) * 0.08 + Math.cos(beatT * 3.11) * 0.05) * warmth).toFixed(3)
    );
    const distantMinePulse = Number((0.65 + 0.35 * Math.sin(beatT * 0.65)).toFixed(2));

    // Differential 2.5D push-in planes anchored between Haymitch & the window
    const baseZoom = phaseMode === "window" ? 0.14 : 0;

    const bgWindowPlane: PlaneTransform2D = {
      scale: Number((1.0 + pushAmount * 0.04 + baseZoom * 0.5).toFixed(4)),
      tx: Number((phaseMode === "window" ? 36 : -pushAmount * 6).toFixed(2)),
      ty: 0,
    };
    const roomPlane: PlaneTransform2D = {
      scale: Number((1.0 + pushAmount * 0.1 + baseZoom).toFixed(4)),
      tx: Number((phaseMode === "window" ? 64 : -pushAmount * 14).toFixed(2)),
      ty: Number((-pushAmount * 3).toFixed(2)),
    };
    const heroPlane: PlaneTransform2D = {
      scale: Number((1.0 + pushAmount * 0.16 + baseZoom * 0.8).toFixed(4)),
      tx: Number((phaseMode === "window" ? 40 : -pushAmount * 22).toFixed(2)),
      ty: Number((pushAmount * 2).toFixed(2)),
    };
    const fgTablePlane: PlaneTransform2D = {
      scale: Number((1.0 + pushAmount * 0.22 + baseZoom * 0.9).toFixed(4)),
      tx: Number((phaseMode === "window" ? 20 : -pushAmount * 28).toFixed(2)),
      ty: Number((pushAmount * 6).toFixed(2)),
    };

    const phaseLabel = pourActive
      ? "Pouring White Liquor"
      : eyeState === "rub"
        ? "Remembering the Arena"
        : phaseMode === "window"
          ? "District 12 Rain"
          : "Victors' Village Kitchen";

    const voEntry =
      SHOT3_VO_SEGMENTS.find((s) => tick >= s.startTick && tick <= s.endTick) ??
      SHOT3_VO_SEGMENTS[0];

    return {
      frameIndex,
      tick,
      globalTimeSec,
      localTimeSec,
      progress: Number(progress.toFixed(4)),
      phaseLabel,
      voText: voEntry.text,
      pushAmount: Number(pushAmount.toFixed(4)),
      pourActive,
      pourStreamOpacity: Number(pourStreamOpacity.toFixed(3)),
      glassFillLevel: Number(glassFillLevel.toFixed(3)),
      bottleTiltDeg: Number(bottleTiltDeg.toFixed(2)),
      thumbTapOffset,
      flintRingAlpha,
      headNodDeg,
      eyeState,
      handRubAmount: Number(clamp01(handRubAmount).toFixed(3)),
      shoulderBreathY,
      pineSwayDeg,
      lampFlicker,
      distantMinePulse,
      bgWindowPlane,
      roomPlane,
      heroPlane,
      fgTablePlane,
    };
  }

  public toSvgTransform(plane: PlaneTransform2D, cx = 356, cy = 196): string {
    return `translate(${cx + plane.tx}, ${cy + plane.ty}) scale(${plane.scale}) translate(${-cx}, ${-cy})`;
  }

  public sanitizeSettings(raw: Partial<Shot3Settings> | null | undefined): Shot3Settings {
    if (!raw || typeof raw !== "object") return { ...DEFAULT_SHOT3_SETTINGS };
    const phaseMode: Shot3PhaseId =
      raw.phaseMode === "auto" ||
      raw.phaseMode === "pour" ||
      raw.phaseMode === "tap" ||
      raw.phaseMode === "window"
        ? raw.phaseMode
        : DEFAULT_SHOT3_SETTINGS.phaseMode;

    return {
      phaseMode,
      playbackTick: Math.round(
        clampRange(raw.playbackTick ?? DEFAULT_SHOT3_SETTINGS.playbackTick, 0, this.totalTicks - 1)
      ),
      rainIntensity: clampRange(raw.rainIntensity ?? DEFAULT_SHOT3_SETTINGS.rainIntensity, 0.2, 1.6),
      lampWarmth: clampRange(raw.lampWarmth ?? DEFAULT_SHOT3_SETTINGS.lampWarmth, 0.4, 1.6),
      showCaptions: typeof raw.showCaptions === "boolean" ? raw.showCaptions : DEFAULT_SHOT3_SETTINGS.showCaptions,
      showBottles: typeof raw.showBottles === "boolean" ? raw.showBottles : DEFAULT_SHOT3_SETTINGS.showBottles,
      showFlint: typeof raw.showFlint === "boolean" ? raw.showFlint : DEFAULT_SHOT3_SETTINGS.showFlint,
      showWindowRain: typeof raw.showWindowRain === "boolean" ? raw.showWindowRain : DEFAULT_SHOT3_SETTINGS.showWindowRain,
      showShelves: typeof raw.showShelves === "boolean" ? raw.showShelves : DEFAULT_SHOT3_SETTINGS.showShelves,
      playing: typeof raw.playing === "boolean" ? raw.playing : DEFAULT_SHOT3_SETTINGS.playing,
    };
  }
}

export const shot3Controller = new Shot3TimelineController();
