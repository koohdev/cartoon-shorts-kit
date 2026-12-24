import { type PlaneTransform2D } from "./sotrShot2State";

export type Shot4PhaseId = "auto" | "glide" | "unfurl" | "square";

export interface Shot4Settings {
  phaseMode: Shot4PhaseId;
  playbackTick: number; // 0 .. SHOT4_TOTAL_TICKS - 1 (60 fps frames across 5.0s)
  windStrength: number; // 0.3 .. 1.6
  smokeDensity: number; // 0.2 .. 1.6
  showCaptions: boolean;
  showBanners: boolean;
  showCrowd: boolean;
  showRoofs: boolean;
  showSmoke: boolean;
  showLeaves: boolean;
  playing: boolean;
}

export const SHOT4_FPS = 60;
export const SHOT4_START_SEC = 15.0;
export const SHOT4_DURATION_SEC = 5.0;
export const SHOT4_TOTAL_TICKS = SHOT4_FPS * SHOT4_DURATION_SEC; // 300 frames
export const SHOT4_TICK_MS = 1000 / SHOT4_FPS;

export const SHOT4_VO_SEGMENTS = [
  {
    startFrame: 0,
    endFrame: 170,
    text: "The story starts twenty-four years before Katniss Everdeen.",
  },
  {
    startFrame: 171,
    endFrame: 299,
    text: "It was the Second Quarter Quell.",
  },
] as const;

export const DEFAULT_SHOT4_SETTINGS: Shot4Settings = {
  phaseMode: "auto",
  playbackTick: 162,
  windStrength: 1.15,
  smokeDensity: 1.05,
  showCaptions: true,
  showBanners: true,
  showCrowd: true,
  showRoofs: true,
  showSmoke: true,
  showLeaves: true,
  playing: true,
};

export interface Shot4FrameState {
  frameIndex: number; // 0 .. 299 (60 fps)
  globalTimeSec: number;
  localTimeSec: number;
  progress: number; // 0 .. 1
  phaseLabel: string;
  voText: string;
  glideAmount: number; // 0 (tight rooftop/building) .. 1 (wide aerial backward pullback)
  unfurlProgress: number; // 0 (rolled tight) .. 1 (fully snapped open)
  bannerSnapOvershoot: number; // crisp whip impulse when iron bar snaps down
  clothWavePhase: number;
  crowdShuffleT: number;
  smokeDriftX: number;
  leafT: number;
  cloudShift: number;
  bgPlane: PlaneTransform2D; // Appalachian ridges & overcast horizon
  midPlane: PlaneTransform2D; // Brick Justice Building & packed square crowd
  heroPlane: PlaneTransform2D; // Stone columns & unfurling gold/purple banners
  fgPlane: PlaneTransform2D; // Misty District 12 rooftops, coal smoke & wind-blown leaves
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
  return 1 - Math.pow(1 - clamp01(t), 3);
}

function easeOutBack(t: number): number {
  const x = clamp01(t);
  const c1 = 1.6;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

/**
 * Object-oriented deterministic 60 fps timeline solver for Shot 4 (00:15 - 00:20):
 * Sweeping 2.5D aerial glide rolling backward over misty District 12 rooftops toward
 * the brick Justice Building square as retro gold-and-purple "50th Hunger Games" banners
 * unfurl sharply from stone columns in crosswind.
 */
export class Shot4TimelineController {
  public readonly startSec = SHOT4_START_SEC;
  public readonly durationSec = SHOT4_DURATION_SEC;
  public readonly totalTicks = SHOT4_TOTAL_TICKS;

  public resolveFrameIndex(phaseMode: Shot4PhaseId, rawFrame: number): number {
    if (phaseMode === "glide") return 42;
    if (phaseMode === "unfurl") return 148;
    if (phaseMode === "square") return 268;
    const mod = Math.floor(rawFrame) % this.totalTicks;
    return mod < 0 ? mod + this.totalTicks : mod;
  }

  public computeFrame(
    rawFrame: number,
    phaseMode: Shot4PhaseId,
    windStrength = 1.0,
    smokeDensity = 1.0
  ): Shot4FrameState {
    const frameIndex = this.resolveFrameIndex(phaseMode, rawFrame);
    const wind = clampRange(windStrength, 0.3, 1.6);
    const smoke = clampRange(smokeDensity, 0.2, 1.6);
    const progress = frameIndex / (this.totalTicks - 1);
    const localTimeSec = Number((progress * this.durationSec).toFixed(2));
    const globalTimeSec = Number((this.startSec + localTimeSec).toFixed(2));

    // Sweeping backward aerial glide rolling steadily from tight building/roofs to wide square
    const glideAmount = easeOutCubic(progress);

    // Banners stay furled briefly, then snap violently open across frames 48..145
    const rawUnfurl = clamp01((frameIndex - 38) / 96);
    const unfurlProgress = clamp01(easeOutBack(rawUnfurl));
    const bannerSnapOvershoot =
      rawUnfurl > 0.72 && rawUnfurl < 1.0
        ? Math.sin(((rawUnfurl - 0.72) / 0.28) * Math.PI) * 0.24 * wind
        : 0;

    // Crosswind cloth ripple phase & cloud shift speed scaled by wind
    const clothWavePhase = Number((progress * Math.PI * 10.0 * (0.65 + wind * 0.45)).toFixed(3));
    const crowdShuffleT = Number((progress * Math.PI * 6.0).toFixed(3));
    const smokeDriftX = Number((progress * 118 * (0.7 + wind * 0.45) * (0.8 + smoke * 0.2)).toFixed(2));
    const leafT = progress;
    const cloudShift = Number((progress * 1.4 * wind).toFixed(3));

    // 4-plane aerial backward pullback parallax (foreground rooftops roll widest outward!)
    const bgPlane: PlaneTransform2D = {
      scale: Number((1.10 - glideAmount * 0.10).toFixed(4)),
      tx: Number((Math.sin(progress * Math.PI) * -4).toFixed(2)),
      ty: Number(((1 - glideAmount) * 6).toFixed(2)),
    };
    const midPlane: PlaneTransform2D = {
      scale: Number((1.22 - glideAmount * 0.22).toFixed(4)),
      tx: 0,
      ty: Number(((1 - glideAmount) * 14).toFixed(2)),
    };
    const heroPlane: PlaneTransform2D = {
      scale: Number((1.30 - glideAmount * 0.30).toFixed(4)),
      tx: 0,
      ty: Number(((1 - glideAmount) * 18).toFixed(2)),
    };
    const fgPlane: PlaneTransform2D = {
      scale: Number((1.46 - glideAmount * 0.46).toFixed(4)),
      tx: 0,
      ty: Number(((1 - glideAmount) * 32).toFixed(2)),
    };

    const phaseLabel =
      frameIndex < 75
        ? "Rooftop Aerial Glide"
        : frameIndex < 175
          ? "Banners Unfurling"
          : "District 12 Square";

    const voEntry =
      SHOT4_VO_SEGMENTS.find(
        (s) => frameIndex >= s.startFrame && frameIndex <= s.endFrame
      ) ?? SHOT4_VO_SEGMENTS[0];

    return {
      frameIndex,
      globalTimeSec,
      localTimeSec,
      progress: Number(progress.toFixed(4)),
      phaseLabel,
      voText: voEntry.text,
      glideAmount: Number(glideAmount.toFixed(4)),
      unfurlProgress: Number(unfurlProgress.toFixed(4)),
      bannerSnapOvershoot: Number(bannerSnapOvershoot.toFixed(3)),
      clothWavePhase,
      crowdShuffleT,
      smokeDriftX,
      leafT,
      cloudShift,
      bgPlane,
      midPlane,
      heroPlane,
      fgPlane,
    };
  }

  public toSvgTransform(plane: PlaneTransform2D, cx = 343, cy = 193): string {
    return `translate(${cx + plane.tx}, ${cy + plane.ty}) scale(${plane.scale}) translate(${-cx}, ${-cy})`;
  }

  public sanitizeSettings(raw: Partial<Shot4Settings> | null | undefined): Shot4Settings {
    if (!raw || typeof raw !== "object") return { ...DEFAULT_SHOT4_SETTINGS };
    const phaseMode: Shot4PhaseId =
      raw.phaseMode === "auto" ||
      raw.phaseMode === "glide" ||
      raw.phaseMode === "unfurl" ||
      raw.phaseMode === "square"
        ? raw.phaseMode
        : DEFAULT_SHOT4_SETTINGS.phaseMode;

    return {
      phaseMode,
      playbackTick: Math.round(
        clampRange(raw.playbackTick ?? DEFAULT_SHOT4_SETTINGS.playbackTick, 0, this.totalTicks - 1)
      ),
      windStrength: clampRange(raw.windStrength ?? DEFAULT_SHOT4_SETTINGS.windStrength, 0.3, 1.6),
      smokeDensity: clampRange(raw.smokeDensity ?? DEFAULT_SHOT4_SETTINGS.smokeDensity, 0.2, 1.6),
      showCaptions: typeof raw.showCaptions === "boolean" ? raw.showCaptions : DEFAULT_SHOT4_SETTINGS.showCaptions,
      showBanners: typeof raw.showBanners === "boolean" ? raw.showBanners : DEFAULT_SHOT4_SETTINGS.showBanners,
      showCrowd: typeof raw.showCrowd === "boolean" ? raw.showCrowd : DEFAULT_SHOT4_SETTINGS.showCrowd,
      showRoofs: typeof raw.showRoofs === "boolean" ? raw.showRoofs : DEFAULT_SHOT4_SETTINGS.showRoofs,
      showSmoke: typeof raw.showSmoke === "boolean" ? raw.showSmoke : DEFAULT_SHOT4_SETTINGS.showSmoke,
      showLeaves: typeof raw.showLeaves === "boolean" ? raw.showLeaves : DEFAULT_SHOT4_SETTINGS.showLeaves,
      playing: typeof raw.playing === "boolean" ? raw.playing : DEFAULT_SHOT4_SETTINGS.playing,
    };
  }
}

export const shot4Controller = new Shot4TimelineController();
