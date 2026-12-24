export type Shot35PhaseId = "auto" | "lift" | "march";

export interface Shot35Settings {
  phaseMode: Shot35PhaseId;
  playbackTick: number;
  smokeLevel: number;
  showCaptions: boolean;
  showHaymitchAndLouella: boolean;
  showPeacekeepers: boolean;
  showCrowdBackdrop: boolean;
  showSmokeFx: boolean;
  playing: boolean;
}

export const SHOT35_FPS = 60;
export const SHOT35_START_SEC = 181.0;
export const SHOT35_DURATION_SEC = 8.0;
export const SHOT35_TOTAL_TICKS = SHOT35_FPS * SHOT35_DURATION_SEC;
export const SHOT35_VO_TEXT =
  "Haymitch did not run away. He picked up Louella's small body and carried her past the shocked Peacekeepers.";

export const DEFAULT_SHOT35_SETTINGS: Shot35Settings = {
  phaseMode: "auto",
  playbackTick: 240,
  smokeLevel: 1.0,
  showCaptions: true,
  showHaymitchAndLouella: true,
  showPeacekeepers: true,
  showCrowdBackdrop: true,
  showSmokeFx: true,
  playing: true,
};

export interface Shot35FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  activeFocus: "lift" | "march";
  phaseLabel: string;
  voText: string;
  marchX: number;
  stridePhase: number;
  guardPartX: number;
  smokeDriftX: number;
  zoom: number;
}

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const smoothstep = (t: number) => {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
};

export class Shot35TimelineController {
  public sanitizeSettings(raw: Partial<Shot35Settings> | null | undefined): Shot35Settings {
    const valid: Shot35PhaseId[] = ["auto", "lift", "march"];
    return {
      phaseMode: raw?.phaseMode && valid.includes(raw.phaseMode) ? raw.phaseMode : DEFAULT_SHOT35_SETTINGS.phaseMode,
      playbackTick: clamp(typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick) ? Math.round(raw.playbackTick) : DEFAULT_SHOT35_SETTINGS.playbackTick, 0, SHOT35_TOTAL_TICKS - 1),
      smokeLevel: clamp(typeof raw?.smokeLevel === "number" && Number.isFinite(raw.smokeLevel) ? raw.smokeLevel : DEFAULT_SHOT35_SETTINGS.smokeLevel, 0.3, 1.6),
      showCaptions: typeof raw?.showCaptions === "boolean" ? raw.showCaptions : true,
      showHaymitchAndLouella: typeof raw?.showHaymitchAndLouella === "boolean" ? raw.showHaymitchAndLouella : true,
      showPeacekeepers: typeof raw?.showPeacekeepers === "boolean" ? raw.showPeacekeepers : true,
      showCrowdBackdrop: typeof raw?.showCrowdBackdrop === "boolean" ? raw.showCrowdBackdrop : true,
      showSmokeFx: typeof raw?.showSmokeFx === "boolean" ? raw.showSmokeFx : true,
      playing: typeof raw?.playing === "boolean" ? raw.playing : true,
    };
  }

  public computeFrame(rawTick: number, phaseMode: Shot35PhaseId, smokeLevel = 1.0): Shot35FrameState {
    const tick = phaseMode === "lift" ? 60 : phaseMode === "march" ? 360 : clamp(Math.round(rawTick), 0, SHOT35_TOTAL_TICKS - 1);
    const progress = tick / (SHOT35_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT35_DURATION_SEC;
    const globalTimeSec = SHOT35_START_SEC + localTimeSec;
    const activeFocus: "lift" | "march" = phaseMode === "lift" ? "lift" : phaseMode === "march" ? "march" : progress < 0.25 ? "lift" : "march";
    const partT = smoothstep((progress - 0.18) / 0.55);
    return {
      frameIndex: tick,
      globalTimeSec,
      localTimeSec,
      progress,
      activeFocus,
      phaseLabel: activeFocus === "lift" ? "Haymitch Lifts Louella Firmly" : "Strides Past 4 Shocked Peacekeepers",
      voText: SHOT35_VO_TEXT,
      marchX: 256 + progress * 164,
      stridePhase: progress * Math.PI * 6.5,
      guardPartX: partT * 26,
      smokeDriftX: localTimeSec * 9.5 * clamp(smokeLevel, 0.3, 1.6),
      zoom: 1.02 + progress * 0.05,
    };
  }
}

export const shot35Controller = new Shot35TimelineController();
