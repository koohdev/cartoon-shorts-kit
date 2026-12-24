export type Shot36PhaseId = "auto" | "laydown" | "stare";

export interface Shot36Settings {
  phaseMode: Shot36PhaseId;
  playbackTick: number;
  petalDensity: number;
  showCaptions: boolean;
  showHaymitchAndLouella: boolean;
  showSnowAndGuards: boolean;
  showGateAndPetals: boolean;
  showMansionBackdrop: boolean;
  playing: boolean;
}

export const SHOT36_FPS = 60;
export const SHOT36_START_SEC = 189.0;
export const SHOT36_DURATION_SEC = 8.0;
export const SHOT36_TOTAL_TICKS = SHOT36_FPS * SHOT36_DURATION_SEC;
export const SHOT36_VO_TEXT =
  "He walked straight to President Snow's mansion gates and laid her down in front of him. He stared straight at Snow. Snow never forgot that look.";

export const DEFAULT_SHOT36_SETTINGS: Shot36Settings = {
  phaseMode: "auto",
  playbackTick: 320,
  petalDensity: 1.0,
  showCaptions: true,
  showHaymitchAndLouella: true,
  showSnowAndGuards: true,
  showGateAndPetals: true,
  showMansionBackdrop: true,
  playing: true,
};

export interface Shot36FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  activeFocus: "laydown" | "stare";
  phaseLabel: string;
  voText: string;
  riseT: number;
  petalDriftY: number;
  zoom: number;
}

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const smoothstep = (t: number) => {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
};

export class Shot36TimelineController {
  public sanitizeSettings(raw: Partial<Shot36Settings> | null | undefined): Shot36Settings {
    const valid: Shot36PhaseId[] = ["auto", "laydown", "stare"];
    return {
      phaseMode: raw?.phaseMode && valid.includes(raw.phaseMode) ? raw.phaseMode : DEFAULT_SHOT36_SETTINGS.phaseMode,
      playbackTick: clamp(typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick) ? Math.round(raw.playbackTick) : DEFAULT_SHOT36_SETTINGS.playbackTick, 0, SHOT36_TOTAL_TICKS - 1),
      petalDensity: clamp(typeof raw?.petalDensity === "number" && Number.isFinite(raw.petalDensity) ? raw.petalDensity : DEFAULT_SHOT36_SETTINGS.petalDensity, 0.3, 1.6),
      showCaptions: typeof raw?.showCaptions === "boolean" ? raw.showCaptions : true,
      showHaymitchAndLouella: typeof raw?.showHaymitchAndLouella === "boolean" ? raw.showHaymitchAndLouella : true,
      showSnowAndGuards: typeof raw?.showSnowAndGuards === "boolean" ? raw.showSnowAndGuards : true,
      showGateAndPetals: typeof raw?.showGateAndPetals === "boolean" ? raw.showGateAndPetals : true,
      showMansionBackdrop: typeof raw?.showMansionBackdrop === "boolean" ? raw.showMansionBackdrop : true,
      playing: typeof raw?.playing === "boolean" ? raw.playing : true,
    };
  }

  public computeFrame(rawTick: number, phaseMode: Shot36PhaseId, petalDensity = 1.0): Shot36FrameState {
    const tick = phaseMode === "laydown" ? 90 : phaseMode === "stare" ? 380 : clamp(Math.round(rawTick), 0, SHOT36_TOTAL_TICKS - 1);
    const progress = tick / (SHOT36_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT36_DURATION_SEC;
    const globalTimeSec = SHOT36_START_SEC + localTimeSec;
    const riseT = smoothstep((progress - 0.32) / 0.34);
    const activeFocus: "laydown" | "stare" = phaseMode === "laydown" ? "laydown" : phaseMode === "stare" ? "stare" : progress < 0.48 ? "laydown" : "stare";
    return {
      frameIndex: tick,
      globalTimeSec,
      localTimeSec,
      progress,
      activeFocus,
      phaseLabel: activeFocus === "laydown" ? "Haymitch Lays Louella on Marble Steps" : "Unbroken Cold Stare Up at President Snow",
      voText: SHOT36_VO_TEXT,
      riseT,
      petalDriftY: localTimeSec * 20 * clamp(petalDensity, 0.3, 1.6),
      zoom: 1.0 + progress * 0.08,
    };
  }
}

export const shot36Controller = new Shot36TimelineController();
