export type Shot28PhaseId = "auto" | "stairs" | "lookback";

export interface Shot28Settings {
  phaseMode: Shot28PhaseId;
  playbackTick: number;
  tensionLevel: number;
  showCaptions: boolean;
  showHaymitchAndGuards: boolean;
  showFamilyBelow: boolean;
  showCrowdBackdrop: boolean;
  showStepsAndCuffs: boolean;
  playing: boolean;
}

export const SHOT28_FPS = 60;
export const SHOT28_START_SEC = 135.0;
export const SHOT28_DURATION_SEC = 5.0;
export const SHOT28_TOTAL_TICKS = SHOT28_FPS * SHOT28_DURATION_SEC;
export const SHOT28_VO_TEXT = "Just like that, they dragged him onto the stage.";

export const DEFAULT_SHOT28_SETTINGS: Shot28Settings = {
  phaseMode: "auto",
  playbackTick: 168,
  tensionLevel: 1.0,
  showCaptions: true,
  showHaymitchAndGuards: true,
  showFamilyBelow: true,
  showCrowdBackdrop: true,
  showStepsAndCuffs: true,
  playing: true,
};

export interface Shot28FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  activeFocus: "stairs" | "lookback";
  phaseLabel: string;
  voText: string;
  climbT: number;
  stridePhase: number;
  cuffSwingDeg: number;
  lookBackT: number;
  bannerSwayDeg: number;
  shakeX: number;
  shakeY: number;
  zoom: number;
}

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const smoothstep = (t: number) => {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
};

export class Shot28TimelineController {
  public sanitizeSettings(raw: Partial<Shot28Settings> | null | undefined): Shot28Settings {
    const valid: Shot28PhaseId[] = ["auto", "stairs", "lookback"];
    return {
      phaseMode: raw?.phaseMode && valid.includes(raw.phaseMode) ? raw.phaseMode : DEFAULT_SHOT28_SETTINGS.phaseMode,
      playbackTick: clamp(typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick) ? Math.round(raw.playbackTick) : DEFAULT_SHOT28_SETTINGS.playbackTick, 0, SHOT28_TOTAL_TICKS - 1),
      tensionLevel: clamp(typeof raw?.tensionLevel === "number" && Number.isFinite(raw.tensionLevel) ? raw.tensionLevel : DEFAULT_SHOT28_SETTINGS.tensionLevel, 0.4, 1.6),
      showCaptions: typeof raw?.showCaptions === "boolean" ? raw.showCaptions : true,
      showHaymitchAndGuards: typeof raw?.showHaymitchAndGuards === "boolean" ? raw.showHaymitchAndGuards : true,
      showFamilyBelow: typeof raw?.showFamilyBelow === "boolean" ? raw.showFamilyBelow : true,
      showCrowdBackdrop: typeof raw?.showCrowdBackdrop === "boolean" ? raw.showCrowdBackdrop : true,
      showStepsAndCuffs: typeof raw?.showStepsAndCuffs === "boolean" ? raw.showStepsAndCuffs : true,
      playing: typeof raw?.playing === "boolean" ? raw.playing : true,
    };
  }

  public computeFrame(rawTick: number, phaseMode: Shot28PhaseId, tensionLevel = 1.0): Shot28FrameState {
    const tick = phaseMode === "stairs" ? 84 : phaseMode === "lookback" ? 236 : clamp(Math.round(rawTick), 0, SHOT28_TOTAL_TICKS - 1);
    const progress = tick / (SHOT28_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT28_DURATION_SEC;
    const globalTimeSec = SHOT28_START_SEC + localTimeSec;
    const tension = clamp(tensionLevel, 0.4, 1.6);
    const activeFocus: "stairs" | "lookback" = phaseMode === "stairs" ? "stairs" : phaseMode === "lookback" ? "lookback" : progress < 0.56 ? "stairs" : "lookback";
    const climbT = smoothstep(progress);
    const lookBackT = smoothstep((progress - 0.42) / 0.36);
    return {
      frameIndex: tick,
      globalTimeSec,
      localTimeSec,
      progress,
      activeFocus,
      phaseLabel: activeFocus === "stairs" ? "Two Peacekeepers Haul Haymitch Up the Steps" : "Haymitch Twists Back Toward Ma, Sid & Lenore Dove",
      voText: SHOT28_VO_TEXT,
      climbT,
      stridePhase: climbT * Math.PI * 5.0,
      cuffSwingDeg: Math.sin(localTimeSec * 7.5) * 9.5 * tension,
      lookBackT,
      bannerSwayDeg: Math.sin(localTimeSec * 2.0) * 2.6,
      shakeX: Math.sin(localTimeSec * 6.4) * 1.1 * tension,
      shakeY: Math.cos(localTimeSec * 5.2) * 0.9 * tension,
      zoom: 1.02 + lookBackT * 0.04,
    };
  }
}

export const shot28Controller = new Shot28TimelineController();
