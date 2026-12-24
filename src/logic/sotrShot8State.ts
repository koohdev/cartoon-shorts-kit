import type { PlaneTransform2D } from "./sotrShot2State";

export type Shot8PhaseId = "auto" | "wide" | "boys" | "girls";

export interface Shot8Settings {
  phaseMode: Shot8PhaseId;
  playbackTick: number; // 0 .. SHOT8_TOTAL_TICKS - 1 (60 fps frames across 5.0s)
  windStrength: number; // 0.3 .. 1.8
  slipDensity: number; // 0.4 .. 1.6
  showCaptions: boolean;
  showBowls: boolean;
  showPeacekeepers: boolean;
  showStage: boolean;
  showWarmWindows: boolean;
  showWhipFx: boolean;
  playing: boolean;
}

export const SHOT8_FPS = 60;
export const SHOT8_START_SEC = 35.0;
export const SHOT8_DURATION_SEC = 5.0;
export const SHOT8_TOTAL_TICKS = SHOT8_FPS * SHOT8_DURATION_SEC; // 300 frames
export const SHOT8_TICK_MS = 1000 / SHOT8_FPS;

export const SHOT8_VO_SEGMENTS = [
  {
    startFrame: 0,
    endFrame: 158,
    text: "So this year, every district had to send twice as many kids.",
  },
  {
    startFrame: 159,
    endFrame: 299,
    text: "Two boys and two girls from each district.",
  },
] as const;

export const DEFAULT_SHOT8_SETTINGS: Shot8Settings = {
  phaseMode: "auto",
  playbackTick: 184,
  windStrength: 1.15,
  slipDensity: 1.15,
  showCaptions: true,
  showBowls: true,
  showPeacekeepers: true,
  showStage: true,
  showWarmWindows: true,
  showWhipFx: true,
  playing: true,
};

export interface Shot8FrameState {
  frameIndex: number; // 0 .. 299 (60 fps)
  globalTimeSec: number;
  localTimeSec: number;
  progress: number; // 0 .. 1
  phaseLabel: string;
  voText: string;
  panOffsetX: number; // horizontal camera pan coordinate (-145..+145 -> settles at 0)
  whipVelocity: number; // 0..1 directional speed-streak intensity during fast whip-pan
  windGust: number; // 0..1.8 harsh wind gust rattling slips inside crystal bowls
  paperFlutter: number; // animated lift & rattle phase for folded white paper slips
  pkFormationShift: number; // 0..1 Peacekeepers stepping closer together gripping rifles
  crowdMurmur: number; // anxious swaying wave along distant crowd heads
  rimGlintPhase: number; // 0..1 moving specular gleam sweeping curved crystal rims
  bgPlane: PlaneTransform2D; // Overcast Justice Building facade & flanking 2.5D houses
  stagePlane: PlaneTransform2D; // Timber reaping stage & white-armored Peacekeeper line
  bowlPlane: PlaneTransform2D; // Four oversized gleaming crystal glass reaping bowls
  fgPlane: PlaneTransform2D; // Glinting rim flares & wind-blown edge paper slips
}

function clamp01(v: number): number {
  if (!Number.isFinite(v)) return 0;
  return Math.min(1, Math.max(0, v));
}

function clampRange(v: number, min: number, max: number): number {
  if (!Number.isFinite(v)) return min;
  return Math.min(max, Math.max(min, v));
}

function easeOutCubic(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

function easeInOutQuint(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 16 * x * x * x * x * x : 1 - Math.pow(-2 * x + 2, 5) / 2;
}

/**
 * Deterministic 60 fps OOP timeline controller for Shot 8 (00:35 - 00:40):
 * Fast whip-pan across four gleaming crystal reaping bowls lined up on the weathered
 * wooden District 12 stage as harsh wind rattles thousands of folded white paper slips.
 */
export class Shot8TimelineController {
  public readonly startSec = SHOT8_START_SEC;
  public readonly durationSec = SHOT8_DURATION_SEC;
  public readonly totalTicks = SHOT8_TOTAL_TICKS;

  public resolveFrameIndex(phaseMode: Shot8PhaseId, rawFrame: number): number {
    if (phaseMode === "wide") return 240;
    if (phaseMode === "boys") return 34;
    if (phaseMode === "girls") return 132;
    const mod = Math.floor(rawFrame) % this.totalTicks;
    return mod < 0 ? mod + this.totalTicks : mod;
  }

  public computeFrame(
    rawFrame: number,
    phaseMode: Shot8PhaseId,
    windStrength = 1.15,
    slipDensity = 1.15
  ): Shot8FrameState {
    const frameIndex = this.resolveFrameIndex(phaseMode, rawFrame);
    const windGain = clampRange(windStrength, 0.3, 1.8);
    const _slipGain = clampRange(slipDensity, 0.4, 1.6);
    const progress = frameIndex / (this.totalTicks - 1);
    const localTimeSec = Number((progress * this.durationSec).toFixed(2));
    const globalTimeSec = Number((this.startSec + localTimeSec).toFixed(2));

    // Three-beat whip-pan curve:
    //  0.00..0.28 -> pause framing Boys I & II on left
    //  0.28..0.52 -> fast whip-pan sweeping RIGHT across center stage toward Girls I & II
    //  0.52..0.72 -> snap settle over Girls I & II
    //  0.72..1.00 -> slight pullback whip settling symmetrically framing ALL 4 crystal bowls
    let panOffsetX = 0;
    let whipVelocity = 0;
    let zoomBoost = 0;

    if (phaseMode === "boys") {
      panOffsetX = 272;
      zoomBoost = 0.58;
      whipVelocity = 0.06;
    } else if (phaseMode === "girls") {
      panOffsetX = -272;
      zoomBoost = 0.58;
      whipVelocity = 0.06;
    } else if (phaseMode === "wide") {
      panOffsetX = 0;
      zoomBoost = 0;
      whipVelocity = 0;
    } else if (progress < 0.28) {
      const p = progress / 0.28;
      panOffsetX = 272 - p * 26;
      zoomBoost = 0.54 - p * 0.04;
      whipVelocity = 0.06;
    } else if (progress < 0.52) {
      const p = (progress - 0.28) / 0.24;
      const e = easeInOutQuint(p);
      panOffsetX = 246 - e * 518;
      zoomBoost = 0.50 + Math.sin(p * Math.PI) * 0.04;
      whipVelocity = Math.sin(p * Math.PI);
    } else if (progress < 0.72) {
      const p = (progress - 0.52) / 0.20;
      panOffsetX = -272 + easeOutCubic(p) * 38;
      zoomBoost = 0.50 - p * 0.12;
      whipVelocity = (1 - p) * 0.24;
    } else {
      const p = (progress - 0.72) / 0.28;
      const e = easeOutCubic(p);
      panOffsetX = -234 * (1 - e);
      zoomBoost = 0.38 * (1 - e);
      whipVelocity = Math.sin(p * Math.PI) * 0.34;
    }

    const gustWave =
      0.78 +
      0.26 * Math.sin(progress * Math.PI * 4.0 + 0.4) +
      0.16 * Math.cos(progress * Math.PI * 6.0 + 1.1);
    const windGust = Number((clampRange(gustWave, 0.35, 1.45) * windGain).toFixed(3));
    // Strictly monotonic linear phase (0 .. 2*PI*4) so slips NEVER stall, snap, or reverse mid-gust
    const paperFlutter = Number((progress * Math.PI * 2 * 2).toFixed(4));
    const pkFormationShift = Number(easeOutCubic(clamp01((frameIndex - 36) / 190)).toFixed(3));
    const crowdMurmur = Number((Math.sin(progress * Math.PI * 6.0) * 1.4 + _slipGain * 0).toFixed(2));
    const rimGlintPhase = Number(((progress * 2.0) % 1).toFixed(4));

    // Parallax plane separation gives genuine 2.5D whip-pan velocity depth
    // Upward ty lift on close-ups keeps sculpted marble pedestals & brass plaques above the caption bar
    const bgPlane: PlaneTransform2D = {
      scale: Number((1.04 + zoomBoost * 0.35).toFixed(4)),
      tx: Number((panOffsetX * 0.34).toFixed(2)),
      ty: Number((-zoomBoost * 16).toFixed(2)),
    };
    const stagePlane: PlaneTransform2D = {
      scale: Number((1.03 + zoomBoost * 0.65).toFixed(4)),
      tx: Number((panOffsetX * 0.68).toFixed(2)),
      ty: Number((-zoomBoost * 62).toFixed(2)),
    };
    const bowlPlane: PlaneTransform2D = {
      scale: Number((1.0 + zoomBoost * 1.0).toFixed(4)),
      tx: Number((panOffsetX * 1.0).toFixed(2)),
      ty: Number((-zoomBoost * 96).toFixed(2)),
    };
    const fgPlane: PlaneTransform2D = {
      scale: Number((1.0 + zoomBoost * 1.15).toFixed(4)),
      tx: Number((panOffsetX * 1.28).toFixed(2)),
      ty: Number((-zoomBoost * 78).toFixed(2)),
    };

    const phaseLabel =
      phaseMode === "boys"
        ? "Boys Bowls I & II"
        : phaseMode === "girls"
          ? "Girls Bowls I & II"
          : phaseMode === "wide"
            ? "Four Crystal Bowls"
            : progress < 0.28
              ? "Boys Bowls Close-Up"
              : progress < 0.54
                ? "Fast Whip-Pan"
                : progress < 0.74
                  ? "Girls Bowls Settle"
                  : "Four Crystal Bowls";

    const voEntry =
      SHOT8_VO_SEGMENTS.find((s) => frameIndex >= s.startFrame && frameIndex <= s.endFrame) ??
      SHOT8_VO_SEGMENTS[0];

    return {
      frameIndex,
      globalTimeSec,
      localTimeSec,
      progress: Number(progress.toFixed(4)),
      phaseLabel,
      voText: voEntry.text,
      panOffsetX: Number(panOffsetX.toFixed(2)),
      whipVelocity: Number(clamp01(whipVelocity).toFixed(3)),
      windGust,
      paperFlutter,
      pkFormationShift,
      crowdMurmur,
      rimGlintPhase,
      bgPlane,
      stagePlane,
      bowlPlane,
      fgPlane,
    };
  }

  public toSvgTransform(plane: PlaneTransform2D, cx = 343, cy = 224): string {
    return `translate(${cx + plane.tx}, ${cy + plane.ty}) scale(${plane.scale}) translate(${-cx}, ${-cy})`;
  }

  public sanitizeSettings(raw: Partial<Shot8Settings> | null | undefined): Shot8Settings {
    if (!raw || typeof raw !== "object") return { ...DEFAULT_SHOT8_SETTINGS };
    const phaseMode: Shot8PhaseId =
      raw.phaseMode === "auto" ||
      raw.phaseMode === "wide" ||
      raw.phaseMode === "boys" ||
      raw.phaseMode === "girls"
        ? raw.phaseMode
        : DEFAULT_SHOT8_SETTINGS.phaseMode;

    return {
      phaseMode,
      playbackTick: Math.round(
        clampRange(raw.playbackTick ?? DEFAULT_SHOT8_SETTINGS.playbackTick, 0, this.totalTicks - 1)
      ),
      windStrength: clampRange(
        raw.windStrength ?? DEFAULT_SHOT8_SETTINGS.windStrength,
        0.3,
        1.8
      ),
      slipDensity: clampRange(raw.slipDensity ?? DEFAULT_SHOT8_SETTINGS.slipDensity, 0.4, 1.6),
      showCaptions:
        typeof raw.showCaptions === "boolean" ? raw.showCaptions : DEFAULT_SHOT8_SETTINGS.showCaptions,
      showBowls:
        typeof raw.showBowls === "boolean" ? raw.showBowls : DEFAULT_SHOT8_SETTINGS.showBowls,
      showPeacekeepers:
        typeof raw.showPeacekeepers === "boolean"
          ? raw.showPeacekeepers
          : DEFAULT_SHOT8_SETTINGS.showPeacekeepers,
      showStage:
        typeof raw.showStage === "boolean" ? raw.showStage : DEFAULT_SHOT8_SETTINGS.showStage,
      showWarmWindows:
        typeof raw.showWarmWindows === "boolean"
          ? raw.showWarmWindows
          : DEFAULT_SHOT8_SETTINGS.showWarmWindows,
      showWhipFx:
        typeof raw.showWhipFx === "boolean" ? raw.showWhipFx : DEFAULT_SHOT8_SETTINGS.showWhipFx,
      playing: typeof raw.playing === "boolean" ? raw.playing : DEFAULT_SHOT8_SETTINGS.playing,
    };
  }
}

export const shot8Controller = new Shot8TimelineController();
