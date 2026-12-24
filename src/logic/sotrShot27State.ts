export type Shot27PhaseId = "auto" | "glare" | "point";

export interface Shot27Settings {
  phaseMode: Shot27PhaseId;
  playbackTick: number;
  tensionLevel: number;
  showCaptions: boolean;
  showDrusillaAndFinger: boolean;
  showTributesOnStage: boolean;
  showCamerasAndCrowd: boolean;
  showBannersFx: boolean;
  playing: boolean;
}

export const SHOT27_FPS = 60;
export const SHOT27_START_SEC = 130.0;
export const SHOT27_DURATION_SEC = 5.0;
export const SHOT27_TOTAL_TICKS = SHOT27_FPS * SHOT27_DURATION_SEC;
export const SHOT27_VO_TEXT = "Drusilla needed a replacement boy. She pointed straight at Haymitch.";

export const DEFAULT_SHOT27_SETTINGS: Shot27Settings = {
  phaseMode: "auto",
  playbackTick: 218,
  tensionLevel: 1.0,
  showCaptions: true,
  showDrusillaAndFinger: true,
  showTributesOnStage: true,
  showCamerasAndCrowd: true,
  showBannersFx: true,
  playing: true,
};

export interface Shot27FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  activeFocus: "glare" | "point";
  phaseLabel: string;
  voText: string;
  pointT: number;
  cameraPanDeg: number;
  bannerSwayDeg: number;
  hatTiltDeg: number;
  reelPhase: number;
  panX: number;
  panY: number;
  zoom: number;
}

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const smoothstep = (t: number) => {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
};

export class Shot27TimelineController {
  public sanitizeSettings(raw: Partial<Shot27Settings> | null | undefined): Shot27Settings {
    const valid: Shot27PhaseId[] = ["auto", "glare", "point"];
    return {
      phaseMode: raw?.phaseMode && valid.includes(raw.phaseMode) ? raw.phaseMode : DEFAULT_SHOT27_SETTINGS.phaseMode,
      playbackTick: clamp(typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick) ? Math.round(raw.playbackTick) : DEFAULT_SHOT27_SETTINGS.playbackTick, 0, SHOT27_TOTAL_TICKS - 1),
      tensionLevel: clamp(typeof raw?.tensionLevel === "number" && Number.isFinite(raw.tensionLevel) ? raw.tensionLevel : DEFAULT_SHOT27_SETTINGS.tensionLevel, 0.4, 1.6),
      showCaptions: typeof raw?.showCaptions === "boolean" ? raw.showCaptions : true,
      showDrusillaAndFinger: typeof raw?.showDrusillaAndFinger === "boolean" ? raw.showDrusillaAndFinger : true,
      showTributesOnStage: typeof raw?.showTributesOnStage === "boolean" ? raw.showTributesOnStage : true,
      showCamerasAndCrowd: typeof raw?.showCamerasAndCrowd === "boolean" ? raw.showCamerasAndCrowd : true,
      showBannersFx: typeof raw?.showBannersFx === "boolean" ? raw.showBannersFx : true,
      playing: typeof raw?.playing === "boolean" ? raw.playing : true,
    };
  }

  public computeFrame(rawTick: number, phaseMode: Shot27PhaseId, tensionLevel = 1.0): Shot27FrameState {
    const tick = phaseMode === "glare" ? 60 : phaseMode === "point" ? 236 : clamp(Math.round(rawTick), 0, SHOT27_TOTAL_TICKS - 1);
    const progress = tick / (SHOT27_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT27_DURATION_SEC;
    const globalTimeSec = SHOT27_START_SEC + localTimeSec;
    const tension = clamp(tensionLevel, 0.4, 1.6);
    const activeFocus: "glare" | "point" = phaseMode === "glare" ? "glare" : phaseMode === "point" ? "point" : progress < 0.42 ? "glare" : "point";
    const pointT = smoothstep((progress - 0.34) / 0.28);
    const whipT = smoothstep(progress / 0.24);
    return {
      frameIndex: tick,
      globalTimeSec,
      localTimeSec,
      progress,
      activeFocus,
      phaseLabel: activeFocus === "glare" ? "Drusilla Glares Over Square" : "Gloved Finger Points Straight at Haymitch",
      voText: SHOT27_VO_TEXT,
      pointT,
      cameraPanDeg: -8 + pointT * 24,
      bannerSwayDeg: Math.sin(localTimeSec * 2.2) * 2.8 * tension,
      hatTiltDeg: Math.sin(localTimeSec * 3.1) * 1.4 - pointT * 3.2,
      reelPhase: localTimeSec * 1.8,
      panX: (1 - whipT) * -20 + pointT * 6,
      panY: (1 - whipT) * 12,
      zoom: 1.02 + pointT * 0.05,
    };
  }
}

export const shot27Controller = new Shot27TimelineController();
