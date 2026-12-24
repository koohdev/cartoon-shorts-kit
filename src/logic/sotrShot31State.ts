export type Shot31PhaseId = "auto" | "board" | "depart";

export interface Shot31Settings {
  phaseMode: Shot31PhaseId;
  playbackTick: number;
  steamDensity: number;
  showCaptions: boolean;
  showTributesAndGuards: boolean;
  showStationCrowd: boolean;
  showTrainAndDepot: boolean;
  showSteamFx: boolean;
  playing: boolean;
}

export const SHOT31_FPS = 60;
export const SHOT31_START_SEC = 150.0;
export const SHOT31_DURATION_SEC = 7.0;
export const SHOT31_TOTAL_TICKS = SHOT31_FPS * SHOT31_DURATION_SEC;
export const SHOT31_VO_TEXT = "Guards pushed Haymitch, Maysilee, Wyatt, and Louella onto a fast train to the Capitol.";

export const DEFAULT_SHOT31_SETTINGS: Shot31Settings = {
  phaseMode: "auto",
  playbackTick: 186,
  steamDensity: 1.0,
  showCaptions: true,
  showTributesAndGuards: true,
  showStationCrowd: true,
  showTrainAndDepot: true,
  showSteamFx: true,
  playing: true,
};

export interface Shot31FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  activeFocus: "board" | "depart";
  phaseLabel: string;
  voText: string;
  boardT: number;
  doorOpenT: number;
  trainDepartX: number;
  stridePhase: number;
  steamShiftX: number;
  steamOpacity: number;
  zoom: number;
}

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const smoothstep = (t: number) => {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
};

export class Shot31TimelineController {
  public sanitizeSettings(raw: Partial<Shot31Settings> | null | undefined): Shot31Settings {
    const valid: Shot31PhaseId[] = ["auto", "board", "depart"];
    return {
      phaseMode: raw?.phaseMode && valid.includes(raw.phaseMode) ? raw.phaseMode : DEFAULT_SHOT31_SETTINGS.phaseMode,
      playbackTick: clamp(typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick) ? Math.round(raw.playbackTick) : DEFAULT_SHOT31_SETTINGS.playbackTick, 0, SHOT31_TOTAL_TICKS - 1),
      steamDensity: clamp(typeof raw?.steamDensity === "number" && Number.isFinite(raw.steamDensity) ? raw.steamDensity : DEFAULT_SHOT31_SETTINGS.steamDensity, 0.3, 1.6),
      showCaptions: typeof raw?.showCaptions === "boolean" ? raw.showCaptions : true,
      showTributesAndGuards: typeof raw?.showTributesAndGuards === "boolean" ? raw.showTributesAndGuards : true,
      showStationCrowd: typeof raw?.showStationCrowd === "boolean" ? raw.showStationCrowd : true,
      showTrainAndDepot: typeof raw?.showTrainAndDepot === "boolean" ? raw.showTrainAndDepot : true,
      showSteamFx: typeof raw?.showSteamFx === "boolean" ? raw.showSteamFx : true,
      playing: typeof raw?.playing === "boolean" ? raw.playing : true,
    };
  }

  public computeFrame(rawTick: number, phaseMode: Shot31PhaseId, steamDensity = 1.0): Shot31FrameState {
    const tick = phaseMode === "board" ? 130 : phaseMode === "depart" ? 360 : clamp(Math.round(rawTick), 0, SHOT31_TOTAL_TICKS - 1);
    const progress = tick / (SHOT31_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT31_DURATION_SEC;
    const globalTimeSec = SHOT31_START_SEC + localTimeSec;
    const steam = clamp(steamDensity, 0.3, 1.6);
    const activeFocus: "board" | "depart" = phaseMode === "board" ? "board" : phaseMode === "depart" ? "depart" : progress < 0.68 ? "board" : "depart";
    const boardT = smoothstep(progress / 0.62);
    const doorOpenT = progress < 0.62 ? 0.92 : Math.max(0, 0.92 * (1 - smoothstep((progress - 0.62) / 0.16)));
    const departT = smoothstep((progress - 0.72) / 0.28);
    return {
      frameIndex: tick,
      globalTimeSec,
      localTimeSec,
      progress,
      activeFocus,
      phaseLabel: activeFocus === "board" ? "Two Peacekeepers Escort Four Tributes Aboard" : "Sliding Doors Seal · Capitol Train Accelerates",
      voText: SHOT31_VO_TEXT,
      boardT,
      doorOpenT,
      trainDepartX: departT * -110,
      stridePhase: boardT * Math.PI * 5.0,
      steamShiftX: progress * 86,
      steamOpacity: clamp(0.32 + departT * 0.45, 0.24, 0.85) * clamp(steam, 0.4, 1.3),
      zoom: 1.02 + boardT * 0.03,
    };
  }
}

export const shot31Controller = new Shot31TimelineController();
