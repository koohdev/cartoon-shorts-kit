/**
 * Shared timeline helpers and base OOP contract for Shots 41–50.
 */
export const SHOT_CLAMP = (v: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, v));

export const SHOT_SMOOTHSTEP = (t: number): number => {
  const c = SHOT_CLAMP(t, 0, 1);
  return c * c * (3 - 2 * c);
};

export const SHOT_EASE_OUT_CUBIC = (t: number): number => {
  const c = SHOT_CLAMP(t, 0, 1);
  return 1 - Math.pow(1 - c, 3);
};

export const SHOT_LERP = (a: number, b: number, t: number): number =>
  a + (b - a) * SHOT_CLAMP(t, 0, 1);

export interface BaseShot41To50Settings<TPhase extends string> {
  phaseMode: TPhase;
  playbackTick: number;
  intensity: number;
  showCaptions: boolean;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
  playing: boolean;
}

export abstract class BaseShotTimelineController<
  TPhase extends string,
  TFrame,
> {
  public readonly startSec: number;
  public readonly durationSec: number;
  public readonly fps: number;
  public readonly totalTicks: number;
  public readonly voText: string;
  protected readonly validPhases: readonly TPhase[];
  protected readonly defaultSettings: BaseShot41To50Settings<TPhase>;

  constructor(opts: {
    startSec: number;
    durationSec: number;
    fps?: number;
    voText: string;
    validPhases: readonly TPhase[];
    defaultSettings: BaseShot41To50Settings<TPhase>;
  }) {
    this.startSec = opts.startSec;
    this.durationSec = opts.durationSec;
    this.fps = opts.fps ?? 60;
    this.totalTicks = Math.round(this.fps * this.durationSec);
    this.voText = opts.voText;
    this.validPhases = opts.validPhases;
    this.defaultSettings = opts.defaultSettings;
  }

  public sanitizeSettings(
    raw: Partial<BaseShot41To50Settings<TPhase>> | null | undefined
  ): BaseShot41To50Settings<TPhase> {
    const d = this.defaultSettings;
    return {
      phaseMode:
        raw?.phaseMode && this.validPhases.includes(raw.phaseMode)
          ? raw.phaseMode
          : d.phaseMode,
      playbackTick: SHOT_CLAMP(
        typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick)
          ? Math.round(raw.playbackTick)
          : d.playbackTick,
        0,
        this.totalTicks - 1
      ),
      intensity: SHOT_CLAMP(
        typeof raw?.intensity === "number" && Number.isFinite(raw.intensity)
          ? raw.intensity
          : d.intensity,
        0.3,
        1.6
      ),
      showCaptions: typeof raw?.showCaptions === "boolean" ? raw.showCaptions : d.showCaptions,
      layerHero: typeof raw?.layerHero === "boolean" ? raw.layerHero : d.layerHero,
      layerSupport: typeof raw?.layerSupport === "boolean" ? raw.layerSupport : d.layerSupport,
      layerFx: typeof raw?.layerFx === "boolean" ? raw.layerFx : d.layerFx,
      layerBackdrop: typeof raw?.layerBackdrop === "boolean" ? raw.layerBackdrop : d.layerBackdrop,
      playing: typeof raw?.playing === "boolean" ? raw.playing : d.playing,
    };
  }

  public abstract computeFrame(
    rawTick: number,
    phaseMode: TPhase,
    intensity?: number
  ): TFrame;
}
