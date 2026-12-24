export type Shot2CutId = "auto" | "fuse" | "squirrels" | "forcefield";

export interface Shot2Settings {
  cutMode: Shot2CutId;
  playbackTick: number; // 0 .. SHOT2_TOTAL_TICKS - 1 (60 fps frames across 5.0s)
  fxIntensity: number; // 0.4 .. 1.6
  showCaptions: boolean;
  showSparks: boolean;
  showPetals: boolean;
  showSquirrels: boolean;
  showForceField: boolean;
  playing: boolean;
}

export const SHOT2_FPS = 60;
export const SHOT2_START_SEC = 5.0;
export const SHOT2_DURATION_SEC = 5.0;
export const SHOT2_TOTAL_TICKS = SHOT2_FPS * SHOT2_DURATION_SEC; // 300 frames (100 per cut)
export const SHOT2_TICK_MS = 1000 / SHOT2_FPS; // 16.67ms
const SHOT2_BEAT_COUNT = 30;
const SHOT2_FRAMES_PER_CUT = SHOT2_TOTAL_TICKS / 3; // 100 frames per cut

export const SHOT2_VO_SEGMENTS = [
  {
    startTick: 0,
    endTick: 9,
    cut: "fuse" as const,
    text: "He planted a charge under the ground,",
  },
  {
    startTick: 10,
    endTick: 19,
    cut: "squirrels" as const,
    text: "fought mutant animals,",
  },
  {
    startTick: 20,
    endTick: 29,
    cut: "forcefield" as const,
    text: "and used the Capitol's own wall as a weapon.",
  },
] as const;

export const DEFAULT_SHOT2_SETTINGS: Shot2Settings = {
  cutMode: "auto",
  playbackTick: 145,
  fxIntensity: 1.15,
  showCaptions: true,
  showSparks: true,
  showPetals: true,
  showSquirrels: true,
  showForceField: true,
  playing: true,
};

export interface PlaneTransform2D {
  scale: number;
  tx: number;
  ty: number;
}

export interface Shot2FrameState {
  frameIndex: number; // 0 .. 299 (60 fps)
  tick: number; // 0 .. 29 logical beat index
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  activeCut: Exclude<Shot2CutId, "auto">;
  cutProgress: number; // 0 .. 1 within active cut
  cutLabel: string;
  voText: string;
  flashCutOpacity: number;
  shakeX: number;
  shakeY: number;
  // Cut 1: Flint & Copper Fuse
  strikerDown: number; // 0 .. 1
  sparkBurst: number; // 0 .. 1
  fuseBurnProgress: number; // 0 .. 1
  // Cut 2: Axe vs Golden Squirrels
  axeSwingDeg: number;
  haymitchLeanDeg: number;
  slashTrailOpacity: number;
  squirrelLeapT: number; // 0 .. 1
  petalScatterT: number; // 0 .. 1
  // Cut 3: Cliff Force Field Rebound
  axeX: number;
  axeY: number;
  axeSpinDeg: number;
  axeRebounded: boolean;
  fieldImpactT: number; // 0 (pre-hit) .. 1 (full ripple decay)
  fieldGlow: number;
  haymitchDuckY: number;
  // Differential parallax planes
  bgPlane: PlaneTransform2D;
  midPlane: PlaneTransform2D;
  heroPlane: PlaneTransform2D;
  fgPlane: PlaneTransform2D;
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

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - clamp01(t), 3);
}

/**
 * Object-oriented deterministic 60 fps timeline solver for Shot 2 (00:05 - 00:10):
 * 300 smooth frames split evenly across 3 kinetic cuts (100 frames each):
 *   1. Flint sparking copper fuse on sunflower bomb under Sub-A hatch
 *   2. Golden-blond curly Haymitch swinging steel axe through golden squirrel mutts
 *   3. Spinning steel axe rebounding off shimmering blue hexagonal cliff force field
 */
export class Shot2TimelineController {
  public readonly startSec = SHOT2_START_SEC;
  public readonly durationSec = SHOT2_DURATION_SEC;
  public readonly totalTicks = SHOT2_TOTAL_TICKS;

  public resolveTick(cutMode: Shot2CutId, rawTick: number): number {
    if (cutMode === "fuse") {
      const local = Math.floor(rawTick) % SHOT2_FRAMES_PER_CUT;
      return local < 0 ? local + SHOT2_FRAMES_PER_CUT : local;
    }
    if (cutMode === "squirrels") {
      const local = Math.floor(rawTick) % SHOT2_FRAMES_PER_CUT;
      return SHOT2_FRAMES_PER_CUT + (local < 0 ? local + SHOT2_FRAMES_PER_CUT : local);
    }
    if (cutMode === "forcefield") {
      const local = Math.floor(rawTick) % SHOT2_FRAMES_PER_CUT;
      return SHOT2_FRAMES_PER_CUT * 2 + (local < 0 ? local + SHOT2_FRAMES_PER_CUT : local);
    }
    const mod = Math.floor(rawTick) % this.totalTicks;
    return mod < 0 ? mod + this.totalTicks : mod;
  }

  public computeFrame(
    rawTick: number,
    cutMode: Shot2CutId,
    fxIntensity = 1.0
  ): Shot2FrameState {
    const frameIndex = this.resolveTick(cutMode, rawTick);
    const fx = clampRange(fxIntensity, 0.4, 1.6);
    const progress = frameIndex / (this.totalTicks - 1);
    const localTimeSec = Number((progress * this.durationSec).toFixed(2));
    const globalTimeSec = Number((this.startSec + localTimeSec).toFixed(2));

    const beatT = progress * (SHOT2_BEAT_COUNT - 1);
    const tick = Math.min(SHOT2_BEAT_COUNT - 1, Math.floor(beatT));

    const activeCut: Exclude<Shot2CutId, "auto"> =
      frameIndex < SHOT2_FRAMES_PER_CUT
        ? "fuse"
        : frameIndex < SHOT2_FRAMES_PER_CUT * 2
          ? "squirrels"
          : "forcefield";
    const cutStartFrame =
      activeCut === "fuse"
        ? 0
        : activeCut === "squirrels"
          ? SHOT2_FRAMES_PER_CUT
          : SHOT2_FRAMES_PER_CUT * 2;
    const cutFrame = frameIndex - cutStartFrame;
    const cutProgress = clamp01(cutFrame / (SHOT2_FRAMES_PER_CUT - 1));
    const cutBeatT = cutProgress * 9; // Continuous 0..9 within active cut

    // Brief smooth editorial flash fading across 5 frames at cut boundaries (auto mode)
    const framesPastCut =
      cutMode === "auto" && activeCut !== "fuse" ? cutFrame : 999;
    const flashCutOpacity =
      framesPastCut < 6 ? Number((0.42 * (1 - framesPastCut / 6)).toFixed(3)) : 0;

    // Smooth kinetic impact shake scaled per cut beat
    const shakeAmp =
      activeCut === "fuse"
        ? (cutBeatT >= 2.5 && cutBeatT <= 4.5) || (cutBeatT >= 6.5 && cutBeatT <= 7.8)
          ? 5.2
          : 1.4
        : activeCut === "squirrels"
          ? cutBeatT >= 2.8 && cutBeatT <= 6.2
            ? 7.5
            : 2.2
          : cutBeatT >= 3.8 && cutBeatT <= 5.5
            ? 9.2
            : 2.0;
    const shakeX = Number((Math.sin(beatT * 4.8) * shakeAmp * fx).toFixed(2));
    const shakeY = Number((Math.cos(beatT * 6.3) * shakeAmp * 0.65 * fx).toFixed(2));

    // ---- Cut 1: Flint sparking copper fuse (smooth 60 fps strike cycle) ----
    const strikePhase = (cutBeatT % 5) / 5; // 0 .. 1
    const strikerDown = clamp01(0.12 + Math.pow(Math.sin(strikePhase * Math.PI), 1.4) * 0.88);
    const sparkPulse = Math.max(0, Math.sin((strikePhase - 0.15) * Math.PI * 1.4));
    const sparkBurst = clamp01((sparkPulse * 0.92 + (cutBeatT >= 5 ? 0.35 : 0.12)) * fx);
    const fuseBurnProgress = clamp01(0.18 + cutProgress * 0.72);

    // ---- Cut 2: Smooth axe cleave & squirrel leap ----
    let axeSwingDeg = -58;
    let haymitchLeanDeg = -10;
    let slashTrailOpacity = 0;
    if (cutBeatT <= 1.2) {
      axeSwingDeg = lerp(-62, -74, cutBeatT / 1.2);
      haymitchLeanDeg = lerp(-10, -14, cutBeatT / 1.2);
    } else if (cutBeatT <= 3.0) {
      const t = (cutBeatT - 1.2) / 1.8;
      axeSwingDeg = lerp(-74, 34, easeOutCubic(t));
      haymitchLeanDeg = lerp(-14, 10, t);
      slashTrailOpacity = lerp(0.15, 0.96, t);
    } else if (cutBeatT <= 5.0) {
      const t = (cutBeatT - 3.0) / 2.0;
      axeSwingDeg = lerp(34, 76, t);
      haymitchLeanDeg = lerp(10, 14, t);
      slashTrailOpacity = lerp(0.96, 0.45, t);
    } else {
      const t = (cutBeatT - 5.0) / 4.0;
      axeSwingDeg = lerp(76, 38, t);
      haymitchLeanDeg = lerp(14, 2, t);
      slashTrailOpacity = Math.max(0, lerp(0.45, 0, t));
    }
    const squirrelLeapT = easeOutCubic(cutBeatT / 8.5);
    const petalScatterT = clamp01((cutBeatT - 1.5) / 7.5);

    // ---- Cut 3: Spinning axe rebounding off glowing blue cliff force field ----
    const impactX = 544;
    const impactY = 176;
    const axeRebounded = cutBeatT >= 4;
    let axeX = 210;
    let axeY = 192;
    let axeSpinDeg = cutBeatT * 128;
    let fieldImpactT = 0;
    let fieldGlow = 0.42;
    if (!axeRebounded) {
      const f = clamp01(cutBeatT / 4);
      axeX = 185 + (impactX - 185) * f;
      axeY = 196 - Math.sin(f * Math.PI * 0.5) * 20;
      axeSpinDeg = cutBeatT * 112;
      fieldGlow = 0.36 + f * 0.34;
    } else {
      const b = clamp01((cutBeatT - 4) / 5);
      axeX = impactX - (impactX - 118) * easeOutCubic(b);
      axeY = impactY - Math.sin(b * Math.PI) * 38 + b * 14;
      axeSpinDeg = 448 - (cutBeatT - 4) * 165;
      fieldImpactT = b;
      fieldGlow = clamp01((1.0 - b * 0.48) * fx);
    }
    const haymitchDuckY =
      cutBeatT < 1.5
        ? 0
        : cutBeatT < 2.6
          ? lerp(0, 26, easeOutCubic((cutBeatT - 1.5) / 1.1))
          : cutBeatT <= 6
            ? 26
            : lerp(26, 22, (cutBeatT - 6) / 3);

    // 4-plane smooth push-in parallax per cut
    const push = easeOutCubic(cutProgress);
    const bgPlane: PlaneTransform2D = {
      scale: Number((1.0 + push * 0.04).toFixed(4)),
      tx: Number((shakeX * 0.35).toFixed(2)),
      ty: Number((shakeY * 0.35).toFixed(2)),
    };
    const midPlane: PlaneTransform2D = {
      scale: Number((1.0 + push * 0.09).toFixed(4)),
      tx: Number((shakeX * 0.65 - push * 6).toFixed(2)),
      ty: Number((shakeY * 0.65).toFixed(2)),
    };
    const heroPlane: PlaneTransform2D = {
      scale: Number((1.02 + push * 0.13).toFixed(4)),
      tx: Number((shakeX * 0.95 + (activeCut === "squirrels" ? push * 8 : 0)).toFixed(2)),
      ty: Number((shakeY * 0.95).toFixed(2)),
    };
    const fgPlane: PlaneTransform2D = {
      scale: Number((1.04 + push * 0.19).toFixed(4)),
      tx: Number((shakeX * 1.28).toFixed(2)),
      ty: Number((shakeY * 1.18).toFixed(2)),
    };

    const cutLabel =
      activeCut === "fuse"
        ? "Cut 1 · Flint & Copper Fuse"
        : activeCut === "squirrels"
          ? "Cut 2 · Golden Squirrel Mutts"
          : "Cut 3 · Cliff Force Field";

    const voEntry =
      SHOT2_VO_SEGMENTS.find((s) => s.cut === activeCut) ??
      SHOT2_VO_SEGMENTS[0];

    return {
      frameIndex,
      tick,
      globalTimeSec,
      localTimeSec,
      progress: Number(progress.toFixed(4)),
      activeCut,
      cutProgress: Number(cutProgress.toFixed(4)),
      cutLabel,
      voText: voEntry.text,
      flashCutOpacity,
      shakeX,
      shakeY,
      strikerDown: Number(strikerDown.toFixed(3)),
      sparkBurst: Number(sparkBurst.toFixed(3)),
      fuseBurnProgress: Number(fuseBurnProgress.toFixed(3)),
      axeSwingDeg: Number(axeSwingDeg.toFixed(2)),
      haymitchLeanDeg: Number(haymitchLeanDeg.toFixed(2)),
      slashTrailOpacity: Number(slashTrailOpacity.toFixed(3)),
      squirrelLeapT: Number(squirrelLeapT.toFixed(4)),
      petalScatterT: Number(petalScatterT.toFixed(4)),
      axeX: Number(axeX.toFixed(1)),
      axeY: Number(axeY.toFixed(1)),
      axeSpinDeg: Number(axeSpinDeg.toFixed(1)),
      axeRebounded,
      fieldImpactT: Number(fieldImpactT.toFixed(4)),
      fieldGlow: Number(fieldGlow.toFixed(3)),
      haymitchDuckY: Number(haymitchDuckY.toFixed(2)),
      bgPlane,
      midPlane,
      heroPlane,
      fgPlane,
    };
  }

  public toSvgTransform(plane: PlaneTransform2D, cx = 343, cy = 193): string {
    return `translate(${cx + plane.tx}, ${cy + plane.ty}) scale(${plane.scale}) translate(${-cx}, ${-cy})`;
  }

  public sanitizeSettings(raw: Partial<Shot2Settings> | null | undefined): Shot2Settings {
    if (!raw || typeof raw !== "object") return { ...DEFAULT_SHOT2_SETTINGS };
    const cutMode: Shot2CutId =
      raw.cutMode === "auto" ||
      raw.cutMode === "fuse" ||
      raw.cutMode === "squirrels" ||
      raw.cutMode === "forcefield"
        ? raw.cutMode
        : DEFAULT_SHOT2_SETTINGS.cutMode;

    return {
      cutMode,
      playbackTick: Math.round(
        clampRange(raw.playbackTick ?? DEFAULT_SHOT2_SETTINGS.playbackTick, 0, this.totalTicks - 1)
      ),
      fxIntensity: clampRange(raw.fxIntensity ?? DEFAULT_SHOT2_SETTINGS.fxIntensity, 0.4, 1.6),
      showCaptions: typeof raw.showCaptions === "boolean" ? raw.showCaptions : DEFAULT_SHOT2_SETTINGS.showCaptions,
      showSparks: typeof raw.showSparks === "boolean" ? raw.showSparks : DEFAULT_SHOT2_SETTINGS.showSparks,
      showPetals: typeof raw.showPetals === "boolean" ? raw.showPetals : DEFAULT_SHOT2_SETTINGS.showPetals,
      showSquirrels: typeof raw.showSquirrels === "boolean" ? raw.showSquirrels : DEFAULT_SHOT2_SETTINGS.showSquirrels,
      showForceField: typeof raw.showForceField === "boolean" ? raw.showForceField : DEFAULT_SHOT2_SETTINGS.showForceField,
      playing: typeof raw.playing === "boolean" ? raw.playing : DEFAULT_SHOT2_SETTINGS.playing,
    };
  }
}

export const shot2Controller = new Shot2TimelineController();
