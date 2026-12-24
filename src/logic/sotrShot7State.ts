import { type PlaneTransform2D } from "./sotrShot2State";
import { type CutoutEyeState, type CutoutMouthShape } from "../characters/system/types";

export type Shot7PhaseId = "auto" | "wide" | "screen" | "crowd";

export interface Shot7Settings {
  phaseMode: Shot7PhaseId;
  playbackTick: number; // 0 .. SHOT7_TOTAL_TICKS - 1 (60 fps frames across 5.0s)
  staticIntensity: number; // 0.2 .. 1.6
  screenGlow: number; // 0.4 .. 1.6
  showCaptions: boolean;
  showRail: boolean;
  showScreen: boolean;
  showCrowd: boolean;
  showShacks: boolean;
  showSmoke: boolean;
  playing: boolean;
}

export const SHOT7_FPS = 60;
export const SHOT7_START_SEC = 30.0;
export const SHOT7_DURATION_SEC = 5.0;
export const SHOT7_TOTAL_TICKS = SHOT7_FPS * SHOT7_DURATION_SEC; // 300 frames
export const SHOT7_TICK_MS = 1000 / SHOT7_FPS;

export const SHOT7_VO_SEGMENTS = [
  {
    startFrame: 0,
    endFrame: 158,
    text: "He said that two rebels died",
  },
  {
    startFrame: 159,
    endFrame: 299,
    text: "for every Capitol citizen in the old war.",
  },
] as const;

export const DEFAULT_SHOT7_SETTINGS: Shot7Settings = {
  phaseMode: "auto",
  playbackTick: 120,
  staticIntensity: 1.0,
  screenGlow: 1.15,
  showCaptions: true,
  showRail: true,
  showScreen: true,
  showCrowd: true,
  showShacks: true,
  showSmoke: true,
  playing: true,
};

export interface Shot7FrameState {
  frameIndex: number; // 0 .. 299 (60 fps)
  globalTimeSec: number;
  localTimeSec: number;
  progress: number; // 0 .. 1
  phaseLabel: string;
  voText: string;
  staticFlicker: number; // 0..1 CRT interference wave
  scanOffsetY: number; // rolling static band Y inside broadcast screen
  smokeDrift: number; // chimney coal smoke horizontal drift
  hugSway: number; // mothers pulling young kids tight
  fistTension: number; // 0..1 angry miners clenching fists & muttering
  headShakeDeg: number; // subtle grim crowd head-shake angle
  snowMouthShape: CutoutMouthShape; // animated broadcast lip-sync matching VO syllables
  snowEyeState: CutoutEyeState; // stern speaking brow/eye shift
  snowHeadTiltDeg: number; // commanding micro-nod while delivering the decree
  bgPlane: PlaneTransform2D; // Sagging clapboard shacks & rusted roofs
  screenPlane: PlaneTransform2D; // Giant brick wall broadcast screen
  crowdPlane: PlaneTransform2D; // 42+ unique District 12 citizens
  fgPlane: PlaneTransform2D; // Foreground fence rail, caps & rough hands
}

function clamp01(v: number): number {
  if (!Number.isFinite(v)) return 0;
  return Math.min(1, Math.max(0, v));
}

function clampRange(v: number, min: number, max: number): number {
  if (!Number.isFinite(v)) return min;
  return Math.min(max, Math.max(min, v));
}

function easeInOutQuad(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

/**
 * Deterministic 60 fps OOP timeline controller for Shot 7 (00:30 - 00:35):
 * Hard cut to an outdoor District 12 weathered brick wall broadcast screen projecting
 * President Snow's stern face over 42+ soot-stained citizens gripping wooden fences
 * and pulling young children tight under their wool shawls.
 */
export class Shot7TimelineController {
  public readonly startSec = SHOT7_START_SEC;
  public readonly durationSec = SHOT7_DURATION_SEC;
  public readonly totalTicks = SHOT7_TOTAL_TICKS;

  public resolveFrameIndex(phaseMode: Shot7PhaseId, rawFrame: number): number {
    if (phaseMode === "wide") return 32;
    if (phaseMode === "screen") return 148;
    if (phaseMode === "crowd") return 238;
    const mod = Math.floor(rawFrame) % this.totalTicks;
    return mod < 0 ? mod + this.totalTicks : mod;
  }

  public computeFrame(
    rawFrame: number,
    phaseMode: Shot7PhaseId,
    staticIntensity = 1.0,
    screenGlow = 1.15
  ): Shot7FrameState {
    const frameIndex = this.resolveFrameIndex(phaseMode, rawFrame);
    const statGain = clampRange(staticIntensity, 0.2, 1.6);
    const _glowGain = clampRange(screenGlow, 0.4, 1.6);
    const progress = frameIndex / (this.totalTicks - 1);
    const localTimeSec = Number((progress * this.durationSec).toFixed(2));
    const globalTimeSec = Number((this.startSec + localTimeSec).toFixed(2));

    // Deterministic CRT static interference pulses (subtle flicker across grim faces)
    const flickerBase =
      0.24 +
      0.18 * Math.sin(frameIndex * 0.43) +
      0.12 * Math.sin(frameIndex * 1.17 + 0.9) +
      (frameIndex % 47 < 3 ? 0.36 : 0);
    const staticFlicker = Number(clamp01(flickerBase * statGain).toFixed(3));
    const scanOffsetY = Number(((frameIndex * 2.15) % 136).toFixed(1));

    const smokeDrift = Number((progress * 48).toFixed(2));
    const hugSway = Number((Math.sin(progress * Math.PI * 2.0) * 1.8).toFixed(2));
    const fistTension = Number(clamp01(0.25 + 0.75 * easeInOutQuad((frameIndex - 48) / 180)).toFixed(3));
    const headShakeDeg = Number((Math.sin(progress * Math.PI * 3.2) * 3.4).toFixed(2));

    // Subtle slow ominous push-in deepening tension across the Seam crowd
    const push =
      phaseMode === "screen"
        ? 0.65
        : phaseMode === "crowd"
          ? 0.85
          : easeInOutQuad(progress) * 0.38;

    const bgPlane: PlaneTransform2D = {
      scale: Number((1.0 + push * 0.04).toFixed(4)),
      tx: 0,
      ty: Number((push * -2).toFixed(2)),
    };
    const screenPlane: PlaneTransform2D = {
      scale: Number((1.0 + push * 0.09).toFixed(4)),
      tx: 0,
      ty: phaseMode === "screen" ? 8 : Number((push * 2).toFixed(2)),
    };
    const crowdPlane: PlaneTransform2D = {
      scale: Number((1.0 + push * 0.14).toFixed(4)),
      tx: 0,
      ty: phaseMode === "crowd" ? -14 : Number((push * 4 + _glowGain * 0).toFixed(2)),
    };
    const fgPlane: PlaneTransform2D = {
      scale: Number((1.0 + push * 0.22).toFixed(4)),
      tx: 0,
      ty: phaseMode === "screen" ? 14 : Number((push * 8).toFixed(2)),
    };

    const phaseLabel =
      frameIndex < 92
        ? "Outdoor Seam Broadcast"
        : frameIndex < 194
          ? "Snow Static Projection"
          : "Silent Miners & Kids";

    const voEntry =
      SHOT7_VO_SEGMENTS.find((s) => frameIndex >= s.startFrame && frameIndex <= s.endFrame) ??
      SHOT7_VO_SEGMENTS[0];

    // Deterministic 60fps syllable lip-sync: Snow stays silent during narrator "He said that" (0..59)
    // and speaks ONLY on "two rebels died for every Capitol citizen in the old war." (60..299)
    const isSnowSpeaking = frameIndex >= 60;
    const syllableSeq: CutoutMouthShape[] = [
      "ooh", "open", "small", "open", "wide", "small", "closed", // two rebels died
      "closed", "closed", // dramatic beat
      "small", "open", "small", "wide", "open", "small", "closed", // for every Capitol
      "open", "small", "open", "ooh", "wide", "ooh", "small", "closed", // citizen in the old war
    ];
    const syllableIdx = Math.floor((frameIndex - 60) / 10) % syllableSeq.length;
    const snowMouthShape: CutoutMouthShape =
      phaseMode === "wide"
        ? "closed"
        : phaseMode === "screen"
          ? "ooh"
          : phaseMode === "crowd"
            ? "wide"
            : isSnowSpeaking
              ? syllableSeq[syllableIdx]
              : "closed";
    const snowEyeState: CutoutEyeState = "angry";
    const snowHeadTiltDeg = isSnowSpeaking
      ? Number((Math.sin(progress * Math.PI * 5.0) * 1.8).toFixed(2))
      : 0;

    return {
      frameIndex,
      globalTimeSec,
      localTimeSec,
      progress: Number(progress.toFixed(4)),
      phaseLabel,
      voText: voEntry.text,
      staticFlicker,
      scanOffsetY,
      smokeDrift,
      hugSway,
      fistTension,
      headShakeDeg,
      snowMouthShape,
      snowEyeState,
      snowHeadTiltDeg,
      bgPlane,
      screenPlane,
      crowdPlane,
      fgPlane,
    };
  }

  public toSvgTransform(plane: PlaneTransform2D, cx = 343, cy = 224): string {
    return `translate(${cx + plane.tx}, ${cy + plane.ty}) scale(${plane.scale}) translate(${-cx}, ${-cy})`;
  }

  public sanitizeSettings(raw: Partial<Shot7Settings> | null | undefined): Shot7Settings {
    if (!raw || typeof raw !== "object") return { ...DEFAULT_SHOT7_SETTINGS };
    const phaseMode: Shot7PhaseId =
      raw.phaseMode === "auto" ||
      raw.phaseMode === "wide" ||
      raw.phaseMode === "screen" ||
      raw.phaseMode === "crowd"
        ? raw.phaseMode
        : DEFAULT_SHOT7_SETTINGS.phaseMode;

    return {
      phaseMode,
      playbackTick: Math.round(
        clampRange(raw.playbackTick ?? DEFAULT_SHOT7_SETTINGS.playbackTick, 0, this.totalTicks - 1)
      ),
      staticIntensity: clampRange(
        raw.staticIntensity ?? DEFAULT_SHOT7_SETTINGS.staticIntensity,
        0.2,
        1.6
      ),
      screenGlow: clampRange(raw.screenGlow ?? DEFAULT_SHOT7_SETTINGS.screenGlow, 0.4, 1.6),
      showCaptions:
        typeof raw.showCaptions === "boolean" ? raw.showCaptions : DEFAULT_SHOT7_SETTINGS.showCaptions,
      showRail: typeof raw.showRail === "boolean" ? raw.showRail : DEFAULT_SHOT7_SETTINGS.showRail,
      showScreen:
        typeof raw.showScreen === "boolean" ? raw.showScreen : DEFAULT_SHOT7_SETTINGS.showScreen,
      showCrowd: typeof raw.showCrowd === "boolean" ? raw.showCrowd : DEFAULT_SHOT7_SETTINGS.showCrowd,
      showShacks:
        typeof raw.showShacks === "boolean" ? raw.showShacks : DEFAULT_SHOT7_SETTINGS.showShacks,
      showSmoke: typeof raw.showSmoke === "boolean" ? raw.showSmoke : DEFAULT_SHOT7_SETTINGS.showSmoke,
      playing: typeof raw.playing === "boolean" ? raw.playing : DEFAULT_SHOT7_SETTINGS.playing,
    };
  }
}

export const shot7Controller = new Shot7TimelineController();
