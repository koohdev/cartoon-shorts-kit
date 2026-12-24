export type Shot38PhaseId = "auto" | "gym" | "ampert";

export interface Shot38Settings {
  phaseMode: Shot38PhaseId;
  playbackTick: number;
  sparkLevel: number;
  showCaptions: boolean;
  showMainTrio: boolean;
  showSparringTributes: boolean;
  showWireBench: boolean;
  showGymBackdrop: boolean;
  playing: boolean;
}

export const SHOT38_FPS = 60;
export const SHOT38_START_SEC = 205.0;
export const SHOT38_DURATION_SEC = 8.0;
export const SHOT38_TOTAL_TICKS = SHOT38_FPS * SHOT38_DURATION_SEC;
export const SHOT38_VO_TEXT =
  "During training, Haymitch met twelve-year-old Ampert from District 3. Ampert was the son of Beetee, a past winner who had tried to break the Capitol's wire system.";

export const DEFAULT_SHOT38_SETTINGS: Shot38Settings = {
  phaseMode: "auto",
  playbackTick: 240,
  sparkLevel: 1.0,
  showCaptions: true,
  showMainTrio: true,
  showSparringTributes: true,
  showWireBench: true,
  showGymBackdrop: true,
  playing: true,
};

export interface Shot38FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  activeFocus: "gym" | "ampert";
  phaseLabel: string;
  voText: string;
  panX: number;
  sparkOn: boolean;
  sparPhase: number;
  zoom: number;
}

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const smoothstep = (t: number) => {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
};

export class Shot38TimelineController {
  public sanitizeSettings(raw: Partial<Shot38Settings> | null | undefined): Shot38Settings {
    const valid: Shot38PhaseId[] = ["auto", "gym", "ampert"];
    return {
      phaseMode: raw?.phaseMode && valid.includes(raw.phaseMode) ? raw.phaseMode : DEFAULT_SHOT38_SETTINGS.phaseMode,
      playbackTick: clamp(typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick) ? Math.round(raw.playbackTick) : DEFAULT_SHOT38_SETTINGS.playbackTick, 0, SHOT38_TOTAL_TICKS - 1),
      sparkLevel: clamp(typeof raw?.sparkLevel === "number" && Number.isFinite(raw.sparkLevel) ? raw.sparkLevel : DEFAULT_SHOT38_SETTINGS.sparkLevel, 0.3, 1.6),
      showCaptions: typeof raw?.showCaptions === "boolean" ? raw.showCaptions : true,
      showMainTrio: typeof raw?.showMainTrio === "boolean" ? raw.showMainTrio : true,
      showSparringTributes: typeof raw?.showSparringTributes === "boolean" ? raw.showSparringTributes : true,
      showWireBench: typeof raw?.showWireBench === "boolean" ? raw.showWireBench : true,
      showGymBackdrop: typeof raw?.showGymBackdrop === "boolean" ? raw.showGymBackdrop : true,
      playing: typeof raw?.playing === "boolean" ? raw.playing : true,
    };
  }

  public computeFrame(rawTick: number, phaseMode: Shot38PhaseId, sparkLevel = 1.0): Shot38FrameState {
    const tick = phaseMode === "gym" ? 70 : phaseMode === "ampert" ? 360 : clamp(Math.round(rawTick), 0, SHOT38_TOTAL_TICKS - 1);
    const progress = tick / (SHOT38_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT38_DURATION_SEC;
    const globalTimeSec = SHOT38_START_SEC + localTimeSec;
    const activeFocus: "gym" | "ampert" = phaseMode === "gym" ? "gym" : phaseMode === "ampert" ? "ampert" : progress < 0.44 ? "gym" : "ampert";
    const panT = smoothstep(progress);
    return {
      frameIndex: tick,
      globalTimeSec,
      localTimeSec,
      progress,
      activeFocus,
      phaseLabel: activeFocus === "gym" ? "Sunlit Academy Gym · Tributes Spar" : "Ampert & Beetee at Copper Wire Station",
      voText: SHOT38_VO_TEXT,
      panX: 18 - panT * 36,
      sparkOn: Math.sin(localTimeSec * 9.0 * clamp(sparkLevel, 0.3, 1.6)) > -0.2,
      sparPhase: localTimeSec * 3.8,
      zoom: 1.0 + panT * 0.05,
    };
  }
}

export const shot38Controller = new Shot38TimelineController();
