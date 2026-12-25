export const SHOT14_START_SEC = 65;
export const SHOT14_DURATION_SEC = 5;
export const SHOT14_FPS = 60;
export const SHOT14_TOTAL_TICKS = SHOT14_DURATION_SEC * SHOT14_FPS;

export type Shot14PhaseId = "auto" | "trade" | "grimace" | "alley";

export interface Shot14CameraPlane {
  tx: number;
  ty: number;
  scale: number;
}

export interface Shot14Settings {
  phaseMode: Shot14PhaseId;
  playbackTick: number;
  smokeDensity: number;
  lanternWarmth: number;
  showCaptions: boolean;
  showHeroes: boolean;
  showPassersby: boolean;
  showStalls: boolean;
  showClotheslines: boolean;
  showAlleyFx: boolean;
  playing: boolean;
}

export const DEFAULT_SHOT14_SETTINGS: Shot14Settings = {
  phaseMode: "auto",
  playbackTick: 108,
  smokeDensity: 1.0,
  lanternWarmth: 1.05,
  showCaptions: true,
  showHeroes: true,
  showPassersby: true,
  showStalls: true,
  showClotheslines: true,
  showAlleyFx: true,
  playing: true,
};

export interface Shot14FrameState {
  frameIndex: number;
  progress: number;
  localTimeSec: number;
  globalTimeSec: number;
  resolvedPhase: Exclude<Shot14PhaseId, "auto">;
  phaseLabel: string;
  voText: string;
  /** 0..1 progress of jug handoff across trade */
  tradeMix: number;
  /** 0..1 intensity of coin slide/glint */
  coinSlide: number;
  /** 0..1 splash droplet burst off jug lip onto Haymitch's thumb */
  splashStrength: number;
  /** 0..1 intensity of Haymitch grimace nose-scrunch + head shiver */
  grimaceStrength: number;
  /** 0..1 Haymitch raising charcoal sleeve across tongue/chin */
  sleeveWipe: number;
  /** 0..1 miner hearty laugh + jug tucking into coat */
  minerLaugh: number;
  /** 0..1 miner shoulder-clap reach */
  shoulderClap: number;
  /** 0..1 glass clink specular flare */
  clinkFlare: number;
  /** continuous cloth/lantern sway phase in radians */
  swayPhase: number;
  /** 0..1 flicker scalar for hanging oil lanterns */
  lanternFlicker: number;
  /** continuous walk cycle phase (cycles) for passersby */
  walkCycle: number;
  /** gentle camera micro-shake during shiver/clap */
  shiverX: number;
  backPlane: Shot14CameraPlane;
  heroPlane: Shot14CameraPlane;
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / Math.max(0.0001, edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Pure OOP timeline & camera controller for Shot 14:
 * District 12 back-alley white-liquor trade (01:05 - 01:10 · 60 fps · 300 ticks).
 */
export class SotrShot14Controller {
  sanitizeSettings(raw: Partial<Shot14Settings> | null | undefined): Shot14Settings {
    if (!raw || typeof raw !== "object") return { ...DEFAULT_SHOT14_SETTINGS };
    const validPhases: Shot14PhaseId[] = ["auto", "trade", "grimace", "alley"];
    const phaseMode =
      raw.phaseMode && validPhases.includes(raw.phaseMode)
        ? raw.phaseMode
        : DEFAULT_SHOT14_SETTINGS.phaseMode;
    return {
      phaseMode,
      playbackTick: clamp(
        Math.round(
          typeof raw.playbackTick === "number" && Number.isFinite(raw.playbackTick)
            ? raw.playbackTick
            : DEFAULT_SHOT14_SETTINGS.playbackTick
        ),
        0,
        SHOT14_TOTAL_TICKS - 1
      ),
      smokeDensity: clamp(
        typeof raw.smokeDensity === "number" && Number.isFinite(raw.smokeDensity)
          ? raw.smokeDensity
          : DEFAULT_SHOT14_SETTINGS.smokeDensity,
        0.3,
        1.8
      ),
      lanternWarmth: clamp(
        typeof raw.lanternWarmth === "number" && Number.isFinite(raw.lanternWarmth)
          ? raw.lanternWarmth
          : DEFAULT_SHOT14_SETTINGS.lanternWarmth,
        0.4,
        1.8
      ),
      showCaptions:
        typeof raw.showCaptions === "boolean"
          ? raw.showCaptions
          : DEFAULT_SHOT14_SETTINGS.showCaptions,
      showHeroes:
        typeof raw.showHeroes === "boolean" ? raw.showHeroes : DEFAULT_SHOT14_SETTINGS.showHeroes,
      showPassersby:
        typeof raw.showPassersby === "boolean"
          ? raw.showPassersby
          : DEFAULT_SHOT14_SETTINGS.showPassersby,
      showStalls:
        typeof raw.showStalls === "boolean" ? raw.showStalls : DEFAULT_SHOT14_SETTINGS.showStalls,
      showClotheslines:
        typeof raw.showClotheslines === "boolean"
          ? raw.showClotheslines
          : DEFAULT_SHOT14_SETTINGS.showClotheslines,
      showAlleyFx:
        typeof raw.showAlleyFx === "boolean"
          ? raw.showAlleyFx
          : DEFAULT_SHOT14_SETTINGS.showAlleyFx,
      playing: typeof raw.playing === "boolean" ? raw.playing : DEFAULT_SHOT14_SETTINGS.playing,
    };
  }

  toSvgTransform(plane: Shot14CameraPlane): string {
    return `translate(${plane.tx.toFixed(2)}, ${plane.ty.toFixed(2)}) scale(${plane.scale.toFixed(4)})`;
  }

  computeFrame(
    rawTick: number,
    phaseMode: Shot14PhaseId,
    _smokeDensity: number,
    _lanternWarmth: number
  ): Shot14FrameState {
    const wrapped =
      ((rawTick % SHOT14_TOTAL_TICKS) + SHOT14_TOTAL_TICKS) % SHOT14_TOTAL_TICKS;
    const progress = wrapped / (SHOT14_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT14_DURATION_SEC;
    const globalTimeSec = SHOT14_START_SEC + localTimeSec;

    let resolvedPhase: Exclude<Shot14PhaseId, "auto">;
    if (phaseMode === "auto") {
      if (progress < 0.36) resolvedPhase = "trade";
      else if (progress < 0.72) resolvedPhase = "grimace";
      else resolvedPhase = "alley";
    } else {
      resolvedPhase = phaseMode;
    }

    // Three expressive storyboard beats driven smoothly by progress (or held nicely for manual presets)
    const beatP =
      phaseMode === "trade"
        ? 0.22
        : phaseMode === "grimace"
          ? 0.56
          : phaseMode === "alley"
            ? 0.84
            : progress;

    const tradeMix = smoothstep(0.04, 0.34, beatP);
    const coinSlide = smoothstep(0.08, 0.42, beatP);
    const clinkFlare =
      Math.exp(-Math.pow((beatP - 0.19) / 0.045, 2)) +
      0.55 * Math.exp(-Math.pow((beatP - 0.27) / 0.035, 2));
    const splashStrength = Math.exp(-Math.pow((beatP - 0.36) / 0.065, 2));
    const grimaceStrength = smoothstep(0.32, 0.48, beatP) * (1 - 0.25 * smoothstep(0.82, 0.99, beatP));
    const sleeveWipe =
      smoothstep(0.56, 0.72, beatP) * (1 - 0.35 * smoothstep(0.90, 1.0, beatP));
    const minerLaugh = smoothstep(0.34, 0.52, beatP);
    const shoulderClap = smoothstep(0.60, 0.76, beatP) * (1 - 0.35 * smoothstep(0.88, 1.0, beatP));

    const shiverAmp = Math.sin(localTimeSec * 28.0) * Math.exp(-Math.pow((beatP - 0.52) / 0.14, 2));
    const shiverX = phaseMode === "grimace" ? Math.sin(rawTick * 0.45) * 0.9 : shiverAmp * 1.15;

    const swayPhase = localTimeSec * 1.75;
    const lanternFlicker =
      0.92 + Math.sin(localTimeSec * 7.3) * 0.05 + Math.cos(localTimeSec * 13.1) * 0.03;
    const walkCycle = localTimeSec * 0.52;

    // Camera framing per preset (keeps background alley & 2.5D houses legible in every mode)
    let targetBack: Shot14CameraPlane;
    let targetHero: Shot14CameraPlane;
    let phaseLabel: string;

    if (resolvedPhase === "trade") {
      phaseLabel = "Back-Alley Trade";
      const push = phaseMode === "auto" ? smoothstep(0.0, 0.36, progress) : 0.4;
      targetBack = {
        tx: lerp(-12, -24, push),
        ty: lerp(-6, -12, push),
        scale: lerp(1.04, 1.07, push),
      };
      targetHero = {
        tx: lerp(-14, -30, push),
        ty: lerp(-8, -16, push),
        scale: lerp(1.04, 1.09, push),
      };
    } else if (resolvedPhase === "grimace") {
      phaseLabel = "Grimace & Sleeve Wipe";
      const drift = phaseMode === "auto" ? smoothstep(0.36, 0.72, progress) : 0.55;
      targetBack = {
        tx: lerp(-24, -40, drift),
        ty: lerp(-12, -22, drift),
        scale: lerp(1.07, 1.12, drift),
      };
      targetHero = {
        tx: lerp(-30, -52, drift),
        ty: lerp(-16, -28, drift),
        scale: lerp(1.09, 1.16, drift),
      };
    } else {
      phaseLabel = "Wide Seam Alley";
      const pull = phaseMode === "auto" ? smoothstep(0.72, 1.0, progress) : 0.85;
      targetBack = {
        tx: lerp(-28, -4, pull),
        ty: lerp(-14, -2, pull),
        scale: lerp(1.08, 1.01, pull),
      };
      targetHero = {
        tx: lerp(-32, -6, pull),
        ty: lerp(-16, -3, pull),
        scale: lerp(1.09, 1.02, pull),
      };
    }

    return {
      frameIndex: Math.floor(wrapped),
      progress,
      localTimeSec,
      globalTimeSec,
      resolvedPhase,
      phaseLabel,
      voText: "He hated the taste of alcohol back then.",
      tradeMix,
      coinSlide,
      splashStrength,
      grimaceStrength,
      sleeveWipe,
      minerLaugh,
      shoulderClap,
      clinkFlare: clamp(clinkFlare, 0, 1.25),
      swayPhase,
      lanternFlicker,
      walkCycle,
      shiverX,
      backPlane: targetBack,
      heroPlane: targetHero,
    };
  }
}

export const shot14Controller = new SotrShot14Controller();
