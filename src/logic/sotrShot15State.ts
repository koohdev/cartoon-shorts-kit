export const SHOT15_FPS = 60;
export const SHOT15_START_SEC = 70.0;
export const SHOT15_DURATION_SEC = 5.0;
export const SHOT15_TOTAL_TICKS = SHOT15_FPS * SHOT15_DURATION_SEC; // 300 frames

export const SHOT15_VO_TEXT =
  "He only wanted to keep his family safe and spend time with his girlfriend, Lenore Dove.";

export type Shot15PhaseId = "auto" | "sprint" | "spin" | "geese";

export interface Shot15Settings {
  phaseMode: Shot15PhaseId;
  playbackTick: number;
  sunlightIntensity: number;
  breezeStrength: number;
  showCaptions: boolean;
  showCouple: boolean;
  showWillowsAndHills: boolean;
  showGeese: boolean;
  showWildflowers: boolean;
  showSunbeamFx: boolean;
  playing: boolean;
}

export const DEFAULT_SHOT15_SETTINGS: Shot15Settings = {
  phaseMode: "auto",
  playbackTick: 0,
  sunlightIntensity: 1.05,
  breezeStrength: 1.0,
  showCaptions: true,
  showCouple: true,
  showWillowsAndHills: true,
  showGeese: true,
  showWildflowers: true,
  showSunbeamFx: true,
  playing: true,
};

export interface PlaneTransform25D {
  tx: number;
  ty: number;
  scale: number;
}

export interface Shot15FrameState {
  frameIndex: number;
  progress: number;
  globalTimeSec: number;
  phaseLabel: string;
  voText: string;

  // 4-plane golden-hour parallax glide
  hillsPlane: PlaneTransform25D;
  willowPlane: PlaneTransform25D;
  heroPlane: PlaneTransform25D;
  fgPlane: PlaneTransform25D;

  // Hero couple choreography (sprint -> clasp hands -> joyful spin)
  haymitchX: number;
  lenoreX: number;
  haymitchStridePhase: number;
  lenoreSpinPhase: number;
  handsJoined: boolean;
  handJoinBlend: number;
  armSwingDeg: number;
  skirtFlare: number;
  hairLiftDeg: number;
  grassPartSpread: number;
  breathY: number;
  blinkClosed: boolean;

  // Geese & meadow ambient motion (strictly monotonic with time)
  gooseWalkPhase: number;
  gooseOffsetX: number;
  wingFlapPhase: number;
  honkPulse: number;
  breezePhase: number;
  smokePhase: number;
  pollenPhase: number;
  birdPhase: number;
  sunGlowPulse: number;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Pure OOP timeline & kinematics controller for Shot 15:
 * Golden-Hour Wildflower Meadow with Haymitch & Lenore Dove (01:10 - 01:15 · 60 fps).
 */
export class Shot15TimelineController {
  public readonly fps = SHOT15_FPS;
  public readonly startSec = SHOT15_START_SEC;
  public readonly durationSec = SHOT15_DURATION_SEC;
  public readonly totalTicks = SHOT15_TOTAL_TICKS;

  public sanitizeSettings(raw: Partial<Shot15Settings> | null | undefined): Shot15Settings {
    const validPhases: Shot15PhaseId[] = ["auto", "sprint", "spin", "geese"];
    const phaseMode =
      raw?.phaseMode && validPhases.includes(raw.phaseMode)
        ? raw.phaseMode
        : DEFAULT_SHOT15_SETTINGS.phaseMode;
    const tickNum = Number(raw?.playbackTick);
    const sunNum = Number(raw?.sunlightIntensity);
    const breezeNum = Number(raw?.breezeStrength);

    return {
      phaseMode,
      playbackTick: Number.isFinite(tickNum)
        ? clamp(Math.round(tickNum), 0, this.totalTicks - 1)
        : DEFAULT_SHOT15_SETTINGS.playbackTick,
      sunlightIntensity: Number.isFinite(sunNum)
        ? clamp(sunNum, 0.35, 1.65)
        : DEFAULT_SHOT15_SETTINGS.sunlightIntensity,
      breezeStrength: Number.isFinite(breezeNum)
        ? clamp(breezeNum, 0.35, 1.75)
        : DEFAULT_SHOT15_SETTINGS.breezeStrength,
      showCaptions: typeof raw?.showCaptions === "boolean" ? raw.showCaptions : true,
      showCouple: typeof raw?.showCouple === "boolean" ? raw.showCouple : true,
      showWillowsAndHills:
        typeof raw?.showWillowsAndHills === "boolean" ? raw.showWillowsAndHills : true,
      showGeese: typeof raw?.showGeese === "boolean" ? raw.showGeese : true,
      showWildflowers: typeof raw?.showWildflowers === "boolean" ? raw.showWildflowers : true,
      showSunbeamFx: typeof raw?.showSunbeamFx === "boolean" ? raw.showSunbeamFx : true,
      playing: typeof raw?.playing === "boolean" ? raw.playing : true,
    };
  }

  public toSvgTransform(plane: PlaneTransform25D): string {
    return `translate(${plane.tx.toFixed(2)}, ${plane.ty.toFixed(2)}) scale(${plane.scale.toFixed(4)})`;
  }

  public computeFrame(
    rawTick: number,
    phaseMode: Shot15PhaseId = "auto",
    sunlightIntensity = 1.05,
    breezeStrength = 1.0
  ): Shot15FrameState {
    const wrapped = Number.isFinite(rawTick)
      ? ((rawTick % this.totalTicks) + this.totalTicks) % this.totalTicks
      : 0;

    // Camera preset overrides pick signature beats while preserving smooth motion
    const effectiveTick =
      phaseMode === "sprint"
        ? 56
        : phaseMode === "spin"
          ? 202
          : phaseMode === "geese"
            ? 248
            : wrapped;

    const progress = clamp(effectiveTick / (this.totalTicks - 1), 0, 1);
    const tSec = progress * this.durationSec;
    const globalTimeSec = this.startSec + tSec;

    // 4-plane golden-hour horizontal parallax glide
    const glide = (progress - 0.5) * 2; // -1..+1
    const baseZoom =
      phaseMode === "sprint"
        ? 1.06
        : phaseMode === "spin"
          ? 1.11
          : phaseMode === "geese"
            ? 1.14
            : 1.02 + Math.sin(progress * Math.PI * 0.9) * 0.05;

    const hillsPlane: PlaneTransform25D = {
      tx: -glide * 9.5 + (phaseMode === "geese" ? -26 : 0),
      ty: phaseMode === "geese" ? -4 : 0,
      scale: 1.0 + (baseZoom - 1) * 0.25,
    };
    const willowPlane: PlaneTransform25D = {
      tx: -glide * 17 + (phaseMode === "geese" ? -44 : 0),
      ty: phaseMode === "geese" ? -6 : 0,
      scale: 1.0 + (baseZoom - 1) * 0.48,
    };
    const heroPlane: PlaneTransform25D = {
      tx:
        phaseMode === "spin"
          ? -18
          : phaseMode === "geese"
            ? -82
            : -glide * 24,
      ty: phaseMode === "spin" ? -18 : phaseMode === "geese" ? -10 : -4,
      scale: baseZoom,
    };
    const fgPlane: PlaneTransform25D = {
      tx: -glide * 42 + (phaseMode === "geese" ? -56 : 0),
      ty: 0,
      scale: 1.0 + (baseZoom - 1) * 0.65,
    };

    // Sprint catch-up (0..0.42) -> Hand clasp & laughing spin (0.42..1.0)
    const joinBlend = smoothstep(0.32, 0.48, progress);
    const handsJoined = joinBlend > 0.62;
    const sprintT = smoothstep(0.0, 0.44, progress);

    // At clasp, centers sit ~84px apart so right arms meet cleanly at their shared wrist point!
    const haymitchX = 166 + sprintT * 126 + Math.sin(tSec * 2.1) * 4 * joinBlend;
    const lenoreX = 352 + sprintT * 24 + Math.cos(tSec * 2.1) * 3 * joinBlend;

    const haymitchStridePhase = tSec * (handsJoined ? 1.05 : 2.35);
    const lenoreSpinPhase = tSec * (handsJoined ? 1.25 : 0.85);
    const armSwingDeg = handsJoined ? Math.sin(tSec * 3.4) * 14 : Math.sin(haymitchStridePhase * Math.PI * 2) * 18;
    const skirtFlare = 0.28 + joinBlend * (0.45 + 0.22 * Math.sin(tSec * 4.2));
    const hairLiftDeg = (1 - joinBlend) * 12 + joinBlend * (16 + Math.sin(tSec * 4.8) * 10);
    const grassPartSpread = (1 - joinBlend) * 0.92 + joinBlend * 0.42;

    const breathY = Math.sin(tSec * 2.4) * 1.3;
    const blinkCycle = tSec % 3.6;
    const blinkClosed = blinkCycle > 3.42 && blinkCycle < 3.55;

    // Strictly monotonic goose walk & flapping wings + gentle honk pulses
    const gooseWalkPhase = tSec * 1.4;
    const gooseOffsetX = -tSec * 11.5;
    const wingFlapPhase = tSec * 6.4;
    const honkWave = Math.sin(tSec * 2.6 - 0.6);
    const honkPulse = clamp((honkWave - 0.28) / 0.72, 0, 1);

    const breezePhase = tSec * (1.2 + breezeStrength * 0.85);
    const smokePhase = tSec * 0.28 * Math.max(0.6, breezeStrength);
    const pollenPhase = tSec * 0.55 * breezeStrength;
    const birdPhase = tSec * 0.36;
    const sunGlowPulse = sunlightIntensity * (0.94 + Math.sin(tSec * 1.6) * 0.06);

    const phaseLabel =
      phaseMode === "sprint" || (!handsJoined && phaseMode === "auto")
        ? "Sprint Through Grass"
        : phaseMode === "geese"
          ? "Honking Geese & Willow Roots"
          : "Hand in Hand · Spinning Beneath Willows";

    return {
      frameIndex: Math.floor(effectiveTick),
      progress,
      globalTimeSec,
      phaseLabel,
      voText: SHOT15_VO_TEXT,
      hillsPlane,
      willowPlane,
      heroPlane,
      fgPlane,
      haymitchX,
      lenoreX,
      haymitchStridePhase,
      lenoreSpinPhase,
      handsJoined,
      handJoinBlend: joinBlend,
      armSwingDeg,
      skirtFlare,
      hairLiftDeg,
      grassPartSpread,
      breathY,
      blinkClosed,
      gooseWalkPhase,
      gooseOffsetX,
      wingFlapPhase,
      honkPulse,
      breezePhase,
      smokePhase,
      pollenPhase,
      birdPhase,
      sunGlowPulse,
    };
  }
}

export const shot15Controller = new Shot15TimelineController();
