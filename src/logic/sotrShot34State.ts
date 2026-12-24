export type Shot34PhaseId = "auto" | "crash" | "reach";

export interface Shot34Settings {
  phaseMode: Shot34PhaseId;
  playbackTick: number;
  dustLevel: number;
  showCaptions: boolean;
  showWreckAndTributes: boolean;
  showElitesAndGuards: boolean;
  showConfettiFx: boolean;
  showAvenueBackdrop: boolean;
  playing: boolean;
}

export const SHOT34_FPS = 60;
export const SHOT34_START_SEC = 173.0;
export const SHOT34_DURATION_SEC = 8.0;
export const SHOT34_TOTAL_TICKS = SHOT34_FPS * SHOT34_DURATION_SEC;
export const SHOT34_VO_TEXT =
  "The cart tipped over hard on the stone road. Haymitch and Louella flew onto the ground. Louella hit her head on the stone and died on the spot.";

export const DEFAULT_SHOT34_SETTINGS: Shot34Settings = {
  phaseMode: "auto",
  playbackTick: 290,
  dustLevel: 1.0,
  showCaptions: true,
  showWreckAndTributes: true,
  showElitesAndGuards: true,
  showConfettiFx: true,
  showAvenueBackdrop: true,
  playing: true,
};

export interface Shot34FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  activeFocus: "crash" | "reach";
  phaseLabel: string;
  voText: string;
  crawlT: number;
  haymitchX: number;
  confettiDropY: number;
  dustOpacity: number;
  zoom: number;
}

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const smoothstep = (t: number) => {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
};

export class Shot34TimelineController {
  public sanitizeSettings(raw: Partial<Shot34Settings> | null | undefined): Shot34Settings {
    const valid: Shot34PhaseId[] = ["auto", "crash", "reach"];
    return {
      phaseMode: raw?.phaseMode && valid.includes(raw.phaseMode) ? raw.phaseMode : DEFAULT_SHOT34_SETTINGS.phaseMode,
      playbackTick: clamp(typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick) ? Math.round(raw.playbackTick) : DEFAULT_SHOT34_SETTINGS.playbackTick, 0, SHOT34_TOTAL_TICKS - 1),
      dustLevel: clamp(typeof raw?.dustLevel === "number" && Number.isFinite(raw.dustLevel) ? raw.dustLevel : DEFAULT_SHOT34_SETTINGS.dustLevel, 0.3, 1.6),
      showCaptions: typeof raw?.showCaptions === "boolean" ? raw.showCaptions : true,
      showWreckAndTributes: typeof raw?.showWreckAndTributes === "boolean" ? raw.showWreckAndTributes : true,
      showElitesAndGuards: typeof raw?.showElitesAndGuards === "boolean" ? raw.showElitesAndGuards : true,
      showConfettiFx: typeof raw?.showConfettiFx === "boolean" ? raw.showConfettiFx : true,
      showAvenueBackdrop: typeof raw?.showAvenueBackdrop === "boolean" ? raw.showAvenueBackdrop : true,
      playing: typeof raw?.playing === "boolean" ? raw.playing : true,
    };
  }

  public computeFrame(rawTick: number, phaseMode: Shot34PhaseId, dustLevel = 1.0): Shot34FrameState {
    const tick = phaseMode === "crash" ? 80 : phaseMode === "reach" ? 370 : clamp(Math.round(rawTick), 0, SHOT34_TOTAL_TICKS - 1);
    const progress = tick / (SHOT34_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT34_DURATION_SEC;
    const globalTimeSec = SHOT34_START_SEC + localTimeSec;
    const dust = clamp(dustLevel, 0.3, 1.6);
    const crawlT = smoothstep((progress - 0.12) / 0.65);
    const activeFocus: "crash" | "reach" = phaseMode === "crash" ? "crash" : phaseMode === "reach" ? "reach" : progress < 0.4 ? "crash" : "reach";
    return {
      frameIndex: tick,
      globalTimeSec,
      localTimeSec,
      progress,
      activeFocus,
      phaseLabel: activeFocus === "crash" ? "Cart Tips & Splinters Across Wet Marble" : "Haymitch Scrambles to Fallen Louella",
      voText: SHOT34_VO_TEXT,
      crawlT,
      haymitchX: 252 + crawlT * 74,
      confettiDropY: localTimeSec * 24,
      dustOpacity: clamp(0.45 * (1 - progress * 0.4) * dust, 0.12, 0.72),
      zoom: 1.03 + crawlT * 0.06,
    };
  }
}

export const shot34Controller = new Shot34TimelineController();
