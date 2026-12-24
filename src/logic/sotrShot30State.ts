export type Shot30PhaseId = "auto" | "closeup" | "train";

export interface Shot30Settings {
  phaseMode: Shot30PhaseId;
  playbackTick: number;
  steamDensity: number;
  showCaptions: boolean;
  showHaymitchCloseup: boolean;
  showTrainAndStation: boolean;
  showGuardsAndTributes: boolean;
  showSteamWipe: boolean;
  playing: boolean;
}

export const SHOT30_FPS = 60;
export const SHOT30_START_SEC = 145.0;
export const SHOT30_DURATION_SEC = 5.0;
export const SHOT30_TOTAL_TICKS = SHOT30_FPS * SHOT30_DURATION_SEC;
export const SHOT30_VO_TEXT = "Act 1 Sting · Steam rolls across the gleaming Capitol train.";

export const DEFAULT_SHOT30_SETTINGS: Shot30Settings = {
  phaseMode: "auto",
  playbackTick: 214,
  steamDensity: 1.0,
  showCaptions: true,
  showHaymitchCloseup: true,
  showTrainAndStation: true,
  showGuardsAndTributes: true,
  showSteamWipe: true,
  playing: true,
};

export interface Shot30FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  activeFocus: "closeup" | "train";
  phaseLabel: string;
  voText: string;
  trainRevealT: number;
  steamWipeOpacity: number;
  steamRiseY: number;
  reelPhase: number;
  closeupScale: number;
  trainSlideX: number;
}

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const smoothstep = (t: number) => {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
};

export class Shot30TimelineController {
  public sanitizeSettings(raw: Partial<Shot30Settings> | null | undefined): Shot30Settings {
    const valid: Shot30PhaseId[] = ["auto", "closeup", "train"];
    return {
      phaseMode: raw?.phaseMode && valid.includes(raw.phaseMode) ? raw.phaseMode : DEFAULT_SHOT30_SETTINGS.phaseMode,
      playbackTick: clamp(typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick) ? Math.round(raw.playbackTick) : DEFAULT_SHOT30_SETTINGS.playbackTick, 0, SHOT30_TOTAL_TICKS - 1),
      steamDensity: clamp(typeof raw?.steamDensity === "number" && Number.isFinite(raw.steamDensity) ? raw.steamDensity : DEFAULT_SHOT30_SETTINGS.steamDensity, 0.3, 1.6),
      showCaptions: typeof raw?.showCaptions === "boolean" ? raw.showCaptions : true,
      showHaymitchCloseup: typeof raw?.showHaymitchCloseup === "boolean" ? raw.showHaymitchCloseup : true,
      showTrainAndStation: typeof raw?.showTrainAndStation === "boolean" ? raw.showTrainAndStation : true,
      showGuardsAndTributes: typeof raw?.showGuardsAndTributes === "boolean" ? raw.showGuardsAndTributes : true,
      showSteamWipe: typeof raw?.showSteamWipe === "boolean" ? raw.showSteamWipe : true,
      playing: typeof raw?.playing === "boolean" ? raw.playing : true,
    };
  }

  public computeFrame(rawTick: number, phaseMode: Shot30PhaseId, steamDensity = 1.0): Shot30FrameState {
    const tick = phaseMode === "closeup" ? 56 : phaseMode === "train" ? 248 : clamp(Math.round(rawTick), 0, SHOT30_TOTAL_TICKS - 1);
    const progress = tick / (SHOT30_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT30_DURATION_SEC;
    const globalTimeSec = SHOT30_START_SEC + localTimeSec;
    const steam = clamp(steamDensity, 0.3, 1.6);
    const activeFocus: "closeup" | "train" = phaseMode === "closeup" ? "closeup" : phaseMode === "train" ? "train" : progress < 0.46 ? "closeup" : "train";
    const trainRevealT = phaseMode === "closeup" ? 0 : phaseMode === "train" ? 1 : smoothstep((progress - 0.38) / 0.28);
    const cutDist = Math.abs(progress - 0.50);
    const steamWipeOpacity = (phaseMode === "closeup" ? 0.22 * steam : phaseMode === "train" ? 0.26 * steam : clamp((1 - cutDist / 0.22) * 0.92 + 0.18, 0.18, 0.95) * clamp(steam, 0.5, 1.2));
    return {
      frameIndex: tick,
      globalTimeSec,
      localTimeSec,
      progress,
      activeFocus,
      phaseLabel: activeFocus === "closeup" ? "Close-Up · Haymitch Glares Into Capitol Lens" : "Silver Capitol Train Blasts Steam at District 12 Depot",
      voText: SHOT30_VO_TEXT,
      trainRevealT,
      steamWipeOpacity,
      steamRiseY: (1 - progress) * 28,
      reelPhase: localTimeSec * 2.2,
      closeupScale: 1.0 + progress * 0.12,
      trainSlideX: (1 - trainRevealT) * 48,
    };
  }
}

export const shot30Controller = new Shot30TimelineController();
