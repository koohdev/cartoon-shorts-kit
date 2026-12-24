export type Shot37PhaseId = "auto" | "door" | "reveal";

export interface Shot37Settings {
  phaseMode: Shot37PhaseId;
  playbackTick: number;
  tensionLevel: number;
  showCaptions: boolean;
  showLouLouAndDrusilla: boolean;
  showD12Tributes: boolean;
  showHallwayGuards: boolean;
  showQuartersBackdrop: boolean;
  playing: boolean;
}

export const SHOT37_FPS = 60;
export const SHOT37_START_SEC = 197.0;
export const SHOT37_DURATION_SEC = 8.0;
export const SHOT37_TOTAL_TICKS = SHOT37_FPS * SHOT37_DURATION_SEC;
export const SHOT37_VO_TEXT =
  "Because the Capitol could not admit a tribute died before the Games, they replaced Louella with a scared lookalike girl. The District 12 kids called her Lou Lou.";

export const DEFAULT_SHOT37_SETTINGS: Shot37Settings = {
  phaseMode: "auto",
  playbackTick: 280,
  tensionLevel: 1.0,
  showCaptions: true,
  showLouLouAndDrusilla: true,
  showD12Tributes: true,
  showHallwayGuards: true,
  showQuartersBackdrop: true,
  playing: true,
};

export interface Shot37FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  activeFocus: "door" | "reveal";
  phaseLabel: string;
  voText: string;
  doorOpenT: number;
  trembleX: number;
  zoom: number;
}

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const smoothstep = (t: number) => {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
};

export class Shot37TimelineController {
  public sanitizeSettings(raw: Partial<Shot37Settings> | null | undefined): Shot37Settings {
    const valid: Shot37PhaseId[] = ["auto", "door", "reveal"];
    return {
      phaseMode: raw?.phaseMode && valid.includes(raw.phaseMode) ? raw.phaseMode : DEFAULT_SHOT37_SETTINGS.phaseMode,
      playbackTick: clamp(typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick) ? Math.round(raw.playbackTick) : DEFAULT_SHOT37_SETTINGS.playbackTick, 0, SHOT37_TOTAL_TICKS - 1),
      tensionLevel: clamp(typeof raw?.tensionLevel === "number" && Number.isFinite(raw.tensionLevel) ? raw.tensionLevel : DEFAULT_SHOT37_SETTINGS.tensionLevel, 0.4, 1.6),
      showCaptions: typeof raw?.showCaptions === "boolean" ? raw.showCaptions : true,
      showLouLouAndDrusilla: typeof raw?.showLouLouAndDrusilla === "boolean" ? raw.showLouLouAndDrusilla : true,
      showD12Tributes: typeof raw?.showD12Tributes === "boolean" ? raw.showD12Tributes : true,
      showHallwayGuards: typeof raw?.showHallwayGuards === "boolean" ? raw.showHallwayGuards : true,
      showQuartersBackdrop: typeof raw?.showQuartersBackdrop === "boolean" ? raw.showQuartersBackdrop : true,
      playing: typeof raw?.playing === "boolean" ? raw.playing : true,
    };
  }

  public computeFrame(rawTick: number, phaseMode: Shot37PhaseId, tensionLevel = 1.0): Shot37FrameState {
    const tick = phaseMode === "door" ? 70 : phaseMode === "reveal" ? 360 : clamp(Math.round(rawTick), 0, SHOT37_TOTAL_TICKS - 1);
    const progress = tick / (SHOT37_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT37_DURATION_SEC;
    const globalTimeSec = SHOT37_START_SEC + localTimeSec;
    const doorOpenT = smoothstep(progress / 0.42);
    const activeFocus: "door" | "reveal" = phaseMode === "door" ? "door" : phaseMode === "reveal" ? "reveal" : progress < 0.36 ? "door" : "reveal";
    return {
      frameIndex: tick,
      globalTimeSec,
      localTimeSec,
      progress,
      activeFocus,
      phaseLabel: activeFocus === "door" ? "Heavy Oak Doors Swing Open" : "Trembling Lookalike Lou Lou Revealed",
      voText: SHOT37_VO_TEXT,
      doorOpenT,
      trembleX: Math.sin(localTimeSec * 22) * 1.1 * clamp(tensionLevel, 0.4, 1.6),
      zoom: 1.0 + progress * 0.06,
    };
  }
}

export const shot37Controller = new Shot37TimelineController();
