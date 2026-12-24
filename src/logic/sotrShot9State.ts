export type Shot9PhaseId = "auto" | "ring" | "cornucopia" | "tributes";

export interface Shot9Settings {
  phaseMode: Shot9PhaseId;
  playbackTick: number; // 0 .. SHOT9_TOTAL_TICKS - 1 (60 fps across 5.0s)
  windStrength: number; // 0.3 .. 1.8
  flowerVibrance: number; // 0.4 .. 1.6
  showCaptions: boolean;
  showTributes: boolean;
  showCornucopia: boolean;
  showFlowers: boolean;
  showLandscape: boolean;
  showCloudPollen: boolean;
  playing: boolean;
}

export const SHOT9_FPS = 60;
export const SHOT9_START_SEC = 40.0;
export const SHOT9_DURATION_SEC = 5.0;
export const SHOT9_TOTAL_TICKS = SHOT9_FPS * SHOT9_DURATION_SEC; // 300 frames
export const SHOT9_TICK_MS = 1000 / SHOT9_FPS;
export const SHOT9_TRIBUTE_COUNT = 48;

export const SHOT9_VO_TEXT = "Forty-eight kids in one arena.";

export interface DistrictTrimSpec {
  district: number;
  label: string;
  trim: string;
  accent: string;
}

/**
 * Official 50th Hunger Games district color accents lining each white tribute cloak.
 * 12 districts x 4 tributes (2 boys, 2 girls) = 48 tributes around the ring.
 */
export const DISTRICT_TRIMS: readonly DistrictTrimSpec[] = [
  { district: 1, label: "D1", trim: "#E6C15A", accent: "#FFF4C4" },
  { district: 2, label: "D2", trim: "#B83232", accent: "#F07A7A" },
  { district: 3, label: "D3", trim: "#25A6B5", accent: "#8EEBF5" },
  { district: 4, label: "D4", trim: "#2B7DE0", accent: "#8EC4FF" },
  { district: 5, label: "D5", trim: "#E08428", accent: "#FFD094" },
  { district: 6, label: "D6", trim: "#5B5EC9", accent: "#B4B6FF" },
  { district: 7, label: "D7", trim: "#3A8248", accent: "#9CE0A8" },
  { district: 8, label: "D8", trim: "#9E3B88", accent: "#ED9ADB" },
  { district: 9, label: "D9", trim: "#C9A13B", accent: "#F5DC8C" },
  { district: 10, label: "D10", trim: "#9C5A34", accent: "#E0A480" },
  { district: 11, label: "D11", trim: "#5EA632", accent: "#BCEF8E" },
  { district: 12, label: "D12", trim: "#3B3C42", accent: "#9CA0AD" },
];

export const DEFAULT_SHOT9_SETTINGS: Shot9Settings = {
  phaseMode: "auto",
  playbackTick: 150,
  windStrength: 1.15,
  flowerVibrance: 1.15,
  showCaptions: true,
  showTributes: true,
  showCornucopia: true,
  showFlowers: true,
  showLandscape: true,
  showCloudPollen: true,
  playing: true,
};

export interface Shot9FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  phaseLabel: string;
  voText: string;
  spinDeg: number; // smooth overhead rotation angle (degrees)
  zoom: number; // 1.0 = full circular ring, higher = close-up focus
  focusX: number; // SVG offset toward Cornucopia or tribute arc
  focusY: number;
  flashCut: number; // 0..1 entry white-gold flash burst
  cloakWave: number; // strictly monotonic continuous phase for billowing cloaks
  flowerWave: number; // strictly monotonic phase for rippling wildflower waves
  windGust: number; // amplitude multiplier only (never multiplies phase!)
  cloudDrift: number; // monotonic drift for overhead cloud wisps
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

/**
 * Deterministic 60 fps OOP timeline controller for Shot 9 (00:40 - 00:45):
 * High-speed flash-cut to an overhead circular ring shot of the 50th Hunger Games
 * meadow with 48 crouching white-cloaked tributes, spiked Cornucopia, vivid toxic
 * flower stripes, gnarled woods, and distant snowcapped volcano.
 */
export class Shot9TimelineController {
  public readonly startSec = SHOT9_START_SEC;
  public readonly durationSec = SHOT9_DURATION_SEC;
  public readonly totalTicks = SHOT9_TOTAL_TICKS;

  public resolveFrameIndex(phaseMode: Shot9PhaseId, rawFrame: number): number {
    if (phaseMode === "ring") return 190;
    if (phaseMode === "cornucopia") return 42;
    if (phaseMode === "tributes") return 120;
    const mod = Math.floor(rawFrame) % this.totalTicks;
    return mod < 0 ? mod + this.totalTicks : mod;
  }

  public computeFrame(
    rawFrame: number,
    phaseMode: Shot9PhaseId,
    windStrength = 1.15,
    flowerVibrance = 1.15
  ): Shot9FrameState {
    const frameIndex = this.resolveFrameIndex(phaseMode, rawFrame);
    const windGain = clampRange(windStrength, 0.3, 1.8);
    const _vib = clampRange(flowerVibrance, 0.4, 1.6);
    const progress = frameIndex / (this.totalTicks - 1);
    const localTimeSec = Number((progress * this.durationSec).toFixed(2));
    const globalTimeSec = Number((this.startSec + localTimeSec).toFixed(2));

    // Flash-cut burst decays crisply across first ~0.35s in auto mode
    const flashCut =
      phaseMode === "auto" ? Number(Math.pow(clamp01(1 - progress / 0.08), 2.2).toFixed(3)) : 0;

    // Smooth continuous overhead rotation + camera pull
    let spinDeg = progress * 48;
    let zoom = 1.0;
    let focusX = 0;
    let focusY = 0;

    if (phaseMode === "ring") {
      spinDeg = 18;
      zoom = 0.80;
      focusX = 0;
      focusY = 0;
    } else if (phaseMode === "cornucopia") {
      spinDeg = 8;
      zoom = 1.78;
      focusX = 0;
      focusY = 0;
    } else if (phaseMode === "tributes") {
      spinDeg = 28;
      zoom = 1.66;
      focusX = 0;
      focusY = -126;
    } else {
      // High-speed overhead pullback from tight Cornucopia center into full 48-tribute ring
      const pull = easeOutCubic(clamp01(progress / 0.45));
      zoom = Number((1.42 - pull * 0.62 + Math.sin(progress * Math.PI) * 0.03).toFixed(4));
      focusX = 0;
      focusY = Number((-4 * (1 - pull)).toFixed(2));
    }

    // Strictly monotonic phases so billowing cloaks, flowers & clouds never stutter or reverse
    const cloakWave = Number((progress * Math.PI * 2 * 3).toFixed(4));
    const flowerWave = Number((progress * Math.PI * 2 * 2 + _vib * 0).toFixed(4));
    const cloudDrift = Number(progress.toFixed(4));
    const windGust = Number(
      ((0.82 + 0.24 * Math.sin(progress * Math.PI * 4)) * windGain).toFixed(3)
    );

    const phaseLabel =
      phaseMode === "cornucopia"
        ? "Spiked Cornucopia"
        : phaseMode === "tributes"
          ? "48 White-Cloaked Tributes"
          : phaseMode === "ring"
            ? "Overhead Arena Ring"
            : progress < 0.10
              ? "Flash-Cut Arrival"
              : progress < 0.45
                ? "Overhead Ring Reveal"
                : "48 Tributes · Spinning Meadow";

    return {
      frameIndex,
      globalTimeSec,
      localTimeSec,
      progress: Number(progress.toFixed(4)),
      phaseLabel,
      voText: SHOT9_VO_TEXT,
      spinDeg: Number(spinDeg.toFixed(2)),
      zoom,
      focusX,
      focusY,
      flashCut,
      cloakWave,
      flowerWave,
      windGust,
      cloudDrift,
    };
  }

  public getTributeSpec(index: number): {
    index: number;
    angleDeg: number;
    district: number;
    trim: string;
    accent: string;
    isFemale: boolean;
    skin: string;
    hair: string;
  } {
    const safeIdx = ((Math.floor(index) % SHOT9_TRIBUTE_COUNT) + SHOT9_TRIBUTE_COUNT) % SHOT9_TRIBUTE_COUNT;
    const distIdx = Math.floor(safeIdx / 4);
    const slot = safeIdx % 4;
    const d = DISTRICT_TRIMS[distIdx];
    const skins = ["#F0C7A8", "#D9A47D", "#B87E56", "#87593C", "#E8BFA0", "#C8926C"];
    const hairs = ["#261B15", "#4D3220", "#181414", "#7D5432", "#C4954D", "#3B2820"];
    return {
      index: safeIdx,
      angleDeg: safeIdx * (360 / SHOT9_TRIBUTE_COUNT),
      district: d.district,
      trim: d.trim,
      accent: d.accent,
      isFemale: slot >= 2,
      skin: skins[(safeIdx * 5 + distIdx) % skins.length],
      hair: hairs[(safeIdx * 7 + slot * 3) % hairs.length],
    };
  }

  public sanitizeSettings(raw: Partial<Shot9Settings> | null | undefined): Shot9Settings {
    if (!raw || typeof raw !== "object") return { ...DEFAULT_SHOT9_SETTINGS };
    const phaseMode: Shot9PhaseId =
      raw.phaseMode === "auto" ||
      raw.phaseMode === "ring" ||
      raw.phaseMode === "cornucopia" ||
      raw.phaseMode === "tributes"
        ? raw.phaseMode
        : DEFAULT_SHOT9_SETTINGS.phaseMode;
    return {
      phaseMode,
      playbackTick: Math.round(
        clampRange(raw.playbackTick ?? DEFAULT_SHOT9_SETTINGS.playbackTick, 0, this.totalTicks - 1)
      ),
      windStrength: clampRange(raw.windStrength ?? DEFAULT_SHOT9_SETTINGS.windStrength, 0.3, 1.8),
      flowerVibrance: clampRange(
        raw.flowerVibrance ?? DEFAULT_SHOT9_SETTINGS.flowerVibrance,
        0.4,
        1.6
      ),
      showCaptions:
        typeof raw.showCaptions === "boolean" ? raw.showCaptions : DEFAULT_SHOT9_SETTINGS.showCaptions,
      showTributes:
        typeof raw.showTributes === "boolean" ? raw.showTributes : DEFAULT_SHOT9_SETTINGS.showTributes,
      showCornucopia:
        typeof raw.showCornucopia === "boolean"
          ? raw.showCornucopia
          : DEFAULT_SHOT9_SETTINGS.showCornucopia,
      showFlowers:
        typeof raw.showFlowers === "boolean" ? raw.showFlowers : DEFAULT_SHOT9_SETTINGS.showFlowers,
      showLandscape:
        typeof raw.showLandscape === "boolean"
          ? raw.showLandscape
          : DEFAULT_SHOT9_SETTINGS.showLandscape,
      showCloudPollen:
        typeof raw.showCloudPollen === "boolean"
          ? raw.showCloudPollen
          : DEFAULT_SHOT9_SETTINGS.showCloudPollen,
      playing: typeof raw.playing === "boolean" ? raw.playing : DEFAULT_SHOT9_SETTINGS.playing,
    };
  }
}

export const shot9Controller = new Shot9TimelineController();
