export type Shot40PhaseId = "auto" | "ask" | "pact";

export interface Shot40Settings {
  phaseMode: Shot40PhaseId;
  playbackTick: number;
  chalkLevel: number;
  showCaptions: boolean;
  showHaymitchAndAmpert: boolean;
  showCareersBackdrop: boolean;
  showChalkFx: boolean;
  showGymBackdrop: boolean;
  playing: boolean;
}

export const SHOT40_FPS = 60;
export const SHOT40_START_SEC = 221.0;
export const SHOT40_DURATION_SEC = 7.0;
export const SHOT40_TOTAL_TICKS = SHOT40_FPS * SHOT40_DURATION_SEC;
export const SHOT40_VO_TEXT = "Ampert asked Haymitch to help. Haymitch said yes.";

export const DEFAULT_SHOT40_SETTINGS: Shot40Settings = {
  phaseMode: "auto",
  playbackTick: 240,
  chalkLevel: 1.0,
  showCaptions: true,
  showHaymitchAndAmpert: true,
  showCareersBackdrop: true,
  showChalkFx: true,
  showGymBackdrop: true,
  playing: true,
};

export interface Shot40FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  activeFocus: "ask" | "pact";
  phaseLabel: string;
  voText: string;
  claspT: number;
  nodDeg: number;
  chalkDriftY: number;
  zoom: number;
}

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const smoothstep = (t: number) => {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
};

export class Shot40TimelineController {
  public sanitizeSettings(raw: Partial<Shot40Settings> | null | undefined): Shot40Settings {
    const valid: Shot40PhaseId[] = ["auto", "ask", "pact"];
    return {
      phaseMode: raw?.phaseMode && valid.includes(raw.phaseMode) ? raw.phaseMode : DEFAULT_SHOT40_SETTINGS.phaseMode,
      playbackTick: clamp(typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick) ? Math.round(raw.playbackTick) : DEFAULT_SHOT40_SETTINGS.playbackTick, 0, SHOT40_TOTAL_TICKS - 1),
      chalkLevel: clamp(typeof raw?.chalkLevel === "number" && Number.isFinite(raw.chalkLevel) ? raw.chalkLevel : DEFAULT_SHOT40_SETTINGS.chalkLevel, 0.3, 1.6),
      showCaptions: typeof raw?.showCaptions === "boolean" ? raw.showCaptions : true,
      showHaymitchAndAmpert: typeof raw?.showHaymitchAndAmpert === "boolean" ? raw.showHaymitchAndAmpert : true,
      showCareersBackdrop: typeof raw?.showCareersBackdrop === "boolean" ? raw.showCareersBackdrop : true,
      showChalkFx: typeof raw?.showChalkFx === "boolean" ? raw.showChalkFx : true,
      showGymBackdrop: typeof raw?.showGymBackdrop === "boolean" ? raw.showGymBackdrop : true,
      playing: typeof raw?.playing === "boolean" ? raw.playing : true,
    };
  }

  public computeFrame(rawTick: number, phaseMode: Shot40PhaseId, chalkLevel = 1.0): Shot40FrameState {
    const tick = phaseMode === "ask" ? 80 : phaseMode === "pact" ? 310 : clamp(Math.round(rawTick), 0, SHOT40_TOTAL_TICKS - 1);
    const progress = tick / (SHOT40_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT40_DURATION_SEC;
    const globalTimeSec = SHOT40_START_SEC + localTimeSec;
    const claspT = smoothstep((progress - 0.18) / 0.42);
    const activeFocus: "ask" | "pact" = phaseMode === "ask" ? "ask" : phaseMode === "pact" ? "pact" : progress < 0.42 ? "ask" : "pact";
    return {
      frameIndex: tick,
      globalTimeSec,
      localTimeSec,
      progress,
      activeFocus,
      phaseLabel: activeFocus === "ask" ? "Ampert Extends Chalk-Dusted Hand" : "Wrist Clasp Locks the Alliance",
      voText: SHOT40_VO_TEXT,
      claspT,
      nodDeg: Math.sin(clamp((progress - 0.52) / 0.25, 0, 1) * Math.PI) * 7.5,
      chalkDriftY: localTimeSec * 12 * clamp(chalkLevel, 0.3, 1.6),
      zoom: 1.02 + claspT * 0.06,
    };
  }
}

export const shot40Controller = new Shot40TimelineController();
