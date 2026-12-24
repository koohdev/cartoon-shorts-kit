export type Shot10PhaseId = "auto" | "wake" | "boots" | "window";

export interface Shot10Settings {
  phaseMode: Shot10PhaseId;
  playbackTick: number; // 0 .. SHOT10_TOTAL_TICKS - 1 (60 fps across 5.0s)
  dawnStrength: number; // 0.3 .. 1.7
  draftStrength: number; // 0.2 .. 1.8
  showCaptions: boolean;
  showHerbs: boolean;
  showHaymitchAndBed: boolean;
  showRoom: boolean;
  showWindow: boolean;
  showSunbeamFx: boolean;
  playing: boolean;
}

export const SHOT10_FPS = 60;
export const SHOT10_START_SEC = 45.0;
export const SHOT10_DURATION_SEC = 5.0;
export const SHOT10_TOTAL_TICKS = SHOT10_FPS * SHOT10_DURATION_SEC; // 300 frames
export const SHOT10_TICK_MS = 1000 / SHOT10_FPS;

export const SHOT10_VO_TEXT =
  "In District 12, sixteen-year-old Haymitch Abernathy woke up on his birthday.";

export const DEFAULT_SHOT10_SETTINGS: Shot10Settings = {
  phaseMode: "auto",
  playbackTick: 120,
  dawnStrength: 1.15,
  draftStrength: 1.0,
  showCaptions: true,
  showHerbs: true,
  showHaymitchAndBed: true,
  showRoom: true,
  showWindow: true,
  showSunbeamFx: true,
  playing: true,
};

export interface PlaneTransform25D {
  tx: number;
  ty: number;
  scale: number;
}

export interface Shot10FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  phaseLabel: string;
  voText: string;
  // Smooth 2.5D interior dolly camera planes
  windowPlane: PlaneTransform25D;
  roomPlane: PlaneTransform25D;
  heroPlane: PlaneTransform25D;
  fgPlane: PlaneTransform25D;
  // Character choreography & natural secondary motion
  quiltToss: number; // 0 = tucked up, 1 = tossed back onto foot of bed
  stretchAmount: number; // 0..1 waking shoulder/arm stretch peak
  bootLaceProgress: number; // 0 = loose laces, 1 = pulled tight into bow knot
  laceYankPulse: number; // 0..1 fast knot-yank emphasis
  breathY: number; // subtle breathing displacement
  headTiltDeg: number; // grounded natural head angle
  blinkClosed: boolean; // natural stepped blink
  // Exterior & foreground atmospheric motion (monotonic phases!)
  minerWalk: number; // 0..1 continuous trudging walk across window alley
  smokeDrift: number; // monotonic chimney smoke drift
  weedSwayDeg: number; // gentle outdoor morning breeze sway
  herbSwayDeg: number; // foreground dried herb bundle sway
  dawnPulse: number; // subtle golden morning beam intensity shimmer
  dustPhase: number; // monotonic floating dust mote phase
}

function clamp01(v: number): number {
  if (!Number.isFinite(v)) return 0;
  return Math.min(1, Math.max(0, v));
}

function clampRange(v: number, min: number, max: number): number {
  if (!Number.isFinite(v)) return min;
  return Math.min(max, Math.max(min, v));
}

function smoothstep01(t: number): number {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
}

function easeOutCubic(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

/**
 * Pure OOP 60 fps timeline controller for Shot 10 (00:45 - 00:50):
 * Warm morning interior dolly inside the cramped wooden Abernathy house as
 * 16-year-old dark-curly-haired Haymitch wakes on his birthday, tosses back a
 * patched quilt, stretches, and laces his leather boots fast while pale dawn
 * light pours through crooked paned glass onto early miners outside.
 */
export class Shot10TimelineController {
  public readonly startSec = SHOT10_START_SEC;
  public readonly durationSec = SHOT10_DURATION_SEC;
  public readonly totalTicks = SHOT10_TOTAL_TICKS;

  public resolveFrameIndex(phaseMode: Shot10PhaseId, rawFrame: number): number {
    if (phaseMode === "wake") return 56;
    if (phaseMode === "boots") return 212;
    if (phaseMode === "window") return 148;
    const mod = Math.floor(rawFrame) % this.totalTicks;
    return mod < 0 ? mod + this.totalTicks : mod;
  }

  public toSvgTransform(plane: PlaneTransform25D): string {
    return `translate(${plane.tx.toFixed(2)}, ${plane.ty.toFixed(2)}) scale(${plane.scale.toFixed(4)})`;
  }

  public computeFrame(
    rawFrame: number,
    phaseMode: Shot10PhaseId,
    dawnStrength = 1.15,
    draftStrength = 1.0
  ): Shot10FrameState {
    const frameIndex = this.resolveFrameIndex(phaseMode, rawFrame);
    const dawnGain = clampRange(dawnStrength, 0.3, 1.7);
    const draftGain = clampRange(draftStrength, 0.2, 1.8);
    const progress = frameIndex / (this.totalTicks - 1);
    const localTimeSec = Number((progress * this.durationSec).toFixed(2));
    const globalTimeSec = Number((this.startSec + localTimeSec).toFixed(2));

    // Smooth cinematic interior dolly pushing subtly toward Haymitch & morning window
    let zoomBase = 1.0;
    let panX = 0;
    let panY = 0;

    if (phaseMode === "wake") {
      zoomBase = 1.12;
      panX = -32;
      panY = -12;
    } else if (phaseMode === "boots") {
      zoomBase = 1.18;
      panX = -38;
      panY = -18;
    } else if (phaseMode === "window") {
      zoomBase = 1.24;
      panX = 36;
      panY = 6;
    } else {
      const dolly = easeOutCubic(progress);
      zoomBase = 1.0 + dolly * 0.11;
      panX = -6 - dolly * 22;
      panY = -2 - dolly * 8;
    }

    const scaleAt = (mult: number) => 1 + (zoomBase - 1) * mult;
    const makePlane = (depth: number): PlaneTransform25D => {
      const s = scaleAt(depth);
      const cx = 343;
      const cy = 193;
      return {
        tx: cx - cx * s + panX * depth,
        ty: cy - cy * s + panY * depth,
        scale: s,
      };
    };

    // Choreographed birthday morning actions across 5.0 seconds:
    // 0.00 - 0.36: tossing back patched quilt & stretching arms
    // 0.36 - 0.84: sitting forward & lacing leather boots fast
    // 0.84 - 1.00: sharp final knot yank + glancing up toward dawn window
    const quiltToss =
      phaseMode === "boots"
        ? 1
        : phaseMode === "wake"
          ? 0.52
          : smoothstep01(progress / 0.32);

    const stretchRise = smoothstep01((progress - 0.08) / 0.16);
    const stretchFall = 1 - smoothstep01((progress - 0.30) / 0.14);
    const stretchAmount =
      phaseMode === "wake"
        ? 0.92
        : phaseMode === "boots"
          ? 0
          : Number((stretchRise * stretchFall).toFixed(3));

    const bootLaceProgress =
      phaseMode === "boots"
        ? 0.82
        : phaseMode === "wake"
          ? 0.08
          : smoothstep01((progress - 0.36) / 0.48);

    const laceYankWave = Math.sin(progress * Math.PI * 10);
    const laceYankPulse =
      progress >= 0.38 || phaseMode === "boots"
        ? Number((0.5 + 0.5 * Math.max(0, laceYankWave)).toFixed(3))
        : 0;

    // Breathing, head nod & natural blink (not jittery)
    const breathY = Number((Math.sin(progress * Math.PI * 4) * 1.45).toFixed(2));
    const headTiltDeg =
      phaseMode === "boots"
        ? 10.5
        : phaseMode === "wake"
          ? -5.5
          : phaseMode === "window"
            ? -2.0
            : Number((-6 * stretchAmount + 11 * smoothstep01((progress - 0.34) / 0.2) * (1 - smoothstep01((progress - 0.86) / 0.12)) - 2 * smoothstep01((progress - 0.88) / 0.12)).toFixed(2));

    const blinkClosed =
      phaseMode === "auto" && ((frameIndex >= 88 && frameIndex <= 95) || (frameIndex >= 246 && frameIndex <= 253));

    // Strictly monotonic phases for smooth continuous ambient motion
    const minerWalk = Number(progress.toFixed(4));
    const smokeDrift = Number((progress * 38 * draftGain).toFixed(2));
    const weedSwayDeg = Number((Math.sin(progress * Math.PI * 2 * 2) * 3.8 * draftGain).toFixed(2));
    const herbSwayDeg = Number((Math.sin(progress * Math.PI * 2 * 1.5 + 0.6) * 2.9 * draftGain).toFixed(2));
    const dawnPulse = Number(
      ((0.92 + 0.12 * Math.sin(progress * Math.PI * 2)) * dawnGain).toFixed(3)
    );
    const dustPhase = Number((progress * Math.PI * 2).toFixed(4));

    const phaseLabel =
      phaseMode === "wake"
        ? "Birthday Wake & Quilt Toss"
        : phaseMode === "boots"
          ? "Lacing Leather Boots Fast"
          : phaseMode === "window"
            ? "Dawn Window · Early Miners"
            : progress < 0.34
              ? "Waking Up · Tossing Quilt"
              : progress < 0.84
                ? "Lacing Boots Fast"
                : "Knots Tight · Dawn Light";

    return {
      frameIndex,
      globalTimeSec,
      localTimeSec,
      progress: Number(progress.toFixed(4)),
      phaseLabel,
      voText: SHOT10_VO_TEXT,
      windowPlane: makePlane(0.45),
      roomPlane: makePlane(0.82),
      heroPlane: makePlane(1.0),
      fgPlane: makePlane(1.26),
      quiltToss: Number(quiltToss.toFixed(3)),
      stretchAmount,
      bootLaceProgress: Number(bootLaceProgress.toFixed(3)),
      laceYankPulse,
      breathY,
      headTiltDeg,
      blinkClosed,
      minerWalk,
      smokeDrift,
      weedSwayDeg,
      herbSwayDeg,
      dawnPulse,
      dustPhase,
    };
  }

  public sanitizeSettings(raw: Partial<Shot10Settings> | null | undefined): Shot10Settings {
    if (!raw || typeof raw !== "object") return { ...DEFAULT_SHOT10_SETTINGS };
    const phaseMode: Shot10PhaseId =
      raw.phaseMode === "auto" ||
      raw.phaseMode === "wake" ||
      raw.phaseMode === "boots" ||
      raw.phaseMode === "window"
        ? raw.phaseMode
        : DEFAULT_SHOT10_SETTINGS.phaseMode;
    return {
      phaseMode,
      playbackTick: Math.round(
        clampRange(raw.playbackTick ?? DEFAULT_SHOT10_SETTINGS.playbackTick, 0, this.totalTicks - 1)
      ),
      dawnStrength: clampRange(raw.dawnStrength ?? DEFAULT_SHOT10_SETTINGS.dawnStrength, 0.3, 1.7),
      draftStrength: clampRange(raw.draftStrength ?? DEFAULT_SHOT10_SETTINGS.draftStrength, 0.2, 1.8),
      showCaptions:
        typeof raw.showCaptions === "boolean" ? raw.showCaptions : DEFAULT_SHOT10_SETTINGS.showCaptions,
      showHerbs:
        typeof raw.showHerbs === "boolean" ? raw.showHerbs : DEFAULT_SHOT10_SETTINGS.showHerbs,
      showHaymitchAndBed:
        typeof raw.showHaymitchAndBed === "boolean"
          ? raw.showHaymitchAndBed
          : DEFAULT_SHOT10_SETTINGS.showHaymitchAndBed,
      showRoom:
        typeof raw.showRoom === "boolean" ? raw.showRoom : DEFAULT_SHOT10_SETTINGS.showRoom,
      showWindow:
        typeof raw.showWindow === "boolean" ? raw.showWindow : DEFAULT_SHOT10_SETTINGS.showWindow,
      showSunbeamFx:
        typeof raw.showSunbeamFx === "boolean"
          ? raw.showSunbeamFx
          : DEFAULT_SHOT10_SETTINGS.showSunbeamFx,
      playing: typeof raw.playing === "boolean" ? raw.playing : DEFAULT_SHOT10_SETTINGS.playing,
    };
  }
}

export const shot10Controller = new Shot10TimelineController();
