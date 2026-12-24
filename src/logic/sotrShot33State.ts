export type Shot33PhaseId = "auto" | "parade" | "bolt";

export interface Shot33Settings {
  phaseMode: Shot33PhaseId;
  playbackTick: number;
  chaosLevel: number;
  showCaptions: boolean;
  showCartAndHorses: boolean;
  showBalconyElites: boolean;
  showFlaresAndConfetti: boolean;
  showAvenueBackdrop: boolean;
  playing: boolean;
}

export const SHOT33_FPS = 60;
export const SHOT33_START_SEC = 165.0;
export const SHOT33_DURATION_SEC = 8.0;
export const SHOT33_TOTAL_TICKS = SHOT33_FPS * SHOT33_DURATION_SEC;
export const SHOT33_VO_TEXT =
  "As the cart rolled down the wide street, loud fireworks and flares went off in the crowd. The horses panicked and bolted.";

export const DEFAULT_SHOT33_SETTINGS: Shot33Settings = {
  phaseMode: "auto",
  playbackTick: 280,
  chaosLevel: 1.0,
  showCaptions: true,
  showCartAndHorses: true,
  showBalconyElites: true,
  showFlaresAndConfetti: true,
  showAvenueBackdrop: true,
  playing: true,
};

export interface Shot33FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  activeFocus: "parade" | "bolt";
  phaseLabel: string;
  voText: string;
  cartX: number;
  wheelRotDeg: number;
  horseStompPhase: number;
  horseHeadTossDeg: number;
  flareGlow: number;
  shakeX: number;
  shakeY: number;
  zoom: number;
}

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const smoothstep = (t: number) => {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
};

export class Shot33TimelineController {
  public sanitizeSettings(raw: Partial<Shot33Settings> | null | undefined): Shot33Settings {
    const valid: Shot33PhaseId[] = ["auto", "parade", "bolt"];
    return {
      phaseMode: raw?.phaseMode && valid.includes(raw.phaseMode) ? raw.phaseMode : DEFAULT_SHOT33_SETTINGS.phaseMode,
      playbackTick: clamp(typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick) ? Math.round(raw.playbackTick) : DEFAULT_SHOT33_SETTINGS.playbackTick, 0, SHOT33_TOTAL_TICKS - 1),
      chaosLevel: clamp(typeof raw?.chaosLevel === "number" && Number.isFinite(raw.chaosLevel) ? raw.chaosLevel : DEFAULT_SHOT33_SETTINGS.chaosLevel, 0.4, 1.6),
      showCaptions: typeof raw?.showCaptions === "boolean" ? raw.showCaptions : true,
      showCartAndHorses: typeof raw?.showCartAndHorses === "boolean" ? raw.showCartAndHorses : true,
      showBalconyElites: typeof raw?.showBalconyElites === "boolean" ? raw.showBalconyElites : true,
      showFlaresAndConfetti: typeof raw?.showFlaresAndConfetti === "boolean" ? raw.showFlaresAndConfetti : true,
      showAvenueBackdrop: typeof raw?.showAvenueBackdrop === "boolean" ? raw.showAvenueBackdrop : true,
      playing: typeof raw?.playing === "boolean" ? raw.playing : true,
    };
  }

  public computeFrame(rawTick: number, phaseMode: Shot33PhaseId, chaosLevel = 1.0): Shot33FrameState {
    const tick = phaseMode === "parade" ? 90 : phaseMode === "bolt" ? 360 : clamp(Math.round(rawTick), 0, SHOT33_TOTAL_TICKS - 1);
    const progress = tick / (SHOT33_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT33_DURATION_SEC;
    const globalTimeSec = SHOT33_START_SEC + localTimeSec;
    const chaos = clamp(chaosLevel, 0.4, 1.6);
    const boltT = smoothstep((progress - 0.34) / 0.42);
    const activeFocus: "parade" | "bolt" = phaseMode === "parade" ? "parade" : phaseMode === "bolt" ? "bolt" : progress < 0.42 ? "parade" : "bolt";
    return {
      frameIndex: tick,
      globalTimeSec,
      localTimeSec,
      progress,
      activeFocus,
      phaseLabel: activeFocus === "parade" ? "Cart Rolls Down Avenue of the Tributes" : "Crimson Flares Burst · Horses Panic & Bolt",
      voText: SHOT33_VO_TEXT,
      cartX: -24 + progress * 92 + boltT * 34,
      wheelRotDeg: progress * 540 * (1 + boltT * 0.6),
      horseStompPhase: localTimeSec * (4.5 + boltT * 6.5) * chaos,
      horseHeadTossDeg: Math.sin(localTimeSec * 6.8) * (5 + boltT * 10) * chaos,
      flareGlow: clamp(boltT * (0.55 + Math.abs(Math.sin(localTimeSec * 5.2)) * 0.45), 0.12, 1.0) * clamp(chaos, 0.5, 1.2),
      shakeX: Math.sin(localTimeSec * 15) * boltT * 2.2 * chaos,
      shakeY: Math.cos(localTimeSec * 13) * boltT * 1.8 * chaos,
      zoom: 1.02 + boltT * 0.05,
    };
  }
}

export const shot33Controller = new Shot33TimelineController();
