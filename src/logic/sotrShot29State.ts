export type Shot29PhaseId = "auto" | "lineup" | "pullback";

export interface Shot29Settings {
  phaseMode: Shot29PhaseId;
  playbackTick: number;
  mistLevel: number;
  showCaptions: boolean;
  showFourTributes: boolean;
  showGuardsAndDrusilla: boolean;
  showCrowdSquare: boolean;
  showBannersAndMist: boolean;
  playing: boolean;
}

export const SHOT29_FPS = 60;
export const SHOT29_START_SEC = 140.0;
export const SHOT29_DURATION_SEC = 5.0;
export const SHOT29_TOTAL_TICKS = SHOT29_FPS * SHOT29_DURATION_SEC;
export const SHOT29_VO_TEXT = "Four tributes stand in silence beneath the 50th Games banners.";

export const DEFAULT_SHOT29_SETTINGS: Shot29Settings = {
  phaseMode: "auto",
  playbackTick: 196,
  mistLevel: 1.0,
  showCaptions: true,
  showFourTributes: true,
  showGuardsAndDrusilla: true,
  showCrowdSquare: true,
  showBannersAndMist: true,
  playing: true,
};

export interface Shot29FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  activeFocus: "lineup" | "pullback";
  phaseLabel: string;
  voText: string;
  pullbackT: number;
  bannerSwayDeg: number;
  mistDriftX: number;
  drusillaStepX: number;
  zoom: number;
}

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const smoothstep = (t: number) => {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
};

export class Shot29TimelineController {
  public sanitizeSettings(raw: Partial<Shot29Settings> | null | undefined): Shot29Settings {
    const valid: Shot29PhaseId[] = ["auto", "lineup", "pullback"];
    return {
      phaseMode: raw?.phaseMode && valid.includes(raw.phaseMode) ? raw.phaseMode : DEFAULT_SHOT29_SETTINGS.phaseMode,
      playbackTick: clamp(typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick) ? Math.round(raw.playbackTick) : DEFAULT_SHOT29_SETTINGS.playbackTick, 0, SHOT29_TOTAL_TICKS - 1),
      mistLevel: clamp(typeof raw?.mistLevel === "number" && Number.isFinite(raw.mistLevel) ? raw.mistLevel : DEFAULT_SHOT29_SETTINGS.mistLevel, 0.3, 1.6),
      showCaptions: typeof raw?.showCaptions === "boolean" ? raw.showCaptions : true,
      showFourTributes: typeof raw?.showFourTributes === "boolean" ? raw.showFourTributes : true,
      showGuardsAndDrusilla: typeof raw?.showGuardsAndDrusilla === "boolean" ? raw.showGuardsAndDrusilla : true,
      showCrowdSquare: typeof raw?.showCrowdSquare === "boolean" ? raw.showCrowdSquare : true,
      showBannersAndMist: typeof raw?.showBannersAndMist === "boolean" ? raw.showBannersAndMist : true,
      playing: typeof raw?.playing === "boolean" ? raw.playing : true,
    };
  }

  public computeFrame(rawTick: number, phaseMode: Shot29PhaseId, mistLevel = 1.0): Shot29FrameState {
    const tick = phaseMode === "lineup" ? 68 : phaseMode === "pullback" ? 250 : clamp(Math.round(rawTick), 0, SHOT29_TOTAL_TICKS - 1);
    const progress = tick / (SHOT29_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT29_DURATION_SEC;
    const globalTimeSec = SHOT29_START_SEC + localTimeSec;
    const mist = clamp(mistLevel, 0.3, 1.6);
    const activeFocus: "lineup" | "pullback" = phaseMode === "lineup" ? "lineup" : phaseMode === "pullback" ? "pullback" : progress < 0.45 ? "lineup" : "pullback";
    const pullbackT = smoothstep(progress);
    return {
      frameIndex: tick,
      globalTimeSec,
      localTimeSec,
      progress,
      activeFocus,
      phaseLabel: activeFocus === "lineup" ? "Four Tributes Lined Up · 4 Guards Flanking" : "Wide Pull-Back Over Silent District 12 Square",
      voText: SHOT29_VO_TEXT,
      pullbackT,
      bannerSwayDeg: Math.sin(localTimeSec * 1.9) * 3.1 * mist,
      mistDriftX: (progress * 44 - 22) * mist,
      drusillaStepX: pullbackT * 22,
      zoom: 1.12 - pullbackT * 0.12,
    };
  }
}

export const shot29Controller = new Shot29TimelineController();
