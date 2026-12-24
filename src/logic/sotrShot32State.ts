export type Shot32PhaseId = "auto" | "suits" | "horses";

export interface Shot32Settings {
  phaseMode: Shot32PhaseId;
  playbackTick: number;
  energyLevel: number;
  showCaptions: boolean;
  showTributesAndStylists: boolean;
  showCartAndHorses: boolean;
  showTunnelAndSkyline: boolean;
  showDustAndSnortFx: boolean;
  playing: boolean;
}

export const SHOT32_FPS = 60;
export const SHOT32_START_SEC = 157.0;
export const SHOT32_DURATION_SEC = 8.0;
export const SHOT32_TOTAL_TICKS = SHOT32_FPS * SHOT32_DURATION_SEC;
export const SHOT32_VO_TEXT =
  "Stylists put the District 12 kids in black coal miner suits on an old wooden cart pulled by four wild horses.";

export const DEFAULT_SHOT32_SETTINGS: Shot32Settings = {
  phaseMode: "auto",
  playbackTick: 248,
  energyLevel: 1.0,
  showCaptions: true,
  showTributesAndStylists: true,
  showCartAndHorses: true,
  showTunnelAndSkyline: true,
  showDustAndSnortFx: true,
  playing: true,
};

export interface Shot32FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  activeFocus: "suits" | "horses";
  phaseLabel: string;
  voText: string;
  dollyX: number;
  wheelRotDeg: number;
  horseStompPhase: number;
  horseHeadTossDeg: number;
  stylistPhase: number;
  neonPulse: number;
  snortOpacity: number;
  zoom: number;
}

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const smoothstep = (t: number) => {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
};

export class Shot32TimelineController {
  public sanitizeSettings(raw: Partial<Shot32Settings> | null | undefined): Shot32Settings {
    const valid: Shot32PhaseId[] = ["auto", "suits", "horses"];
    return {
      phaseMode: raw?.phaseMode && valid.includes(raw.phaseMode) ? raw.phaseMode : DEFAULT_SHOT32_SETTINGS.phaseMode,
      playbackTick: clamp(typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick) ? Math.round(raw.playbackTick) : DEFAULT_SHOT32_SETTINGS.playbackTick, 0, SHOT32_TOTAL_TICKS - 1),
      energyLevel: clamp(typeof raw?.energyLevel === "number" && Number.isFinite(raw.energyLevel) ? raw.energyLevel : DEFAULT_SHOT32_SETTINGS.energyLevel, 0.4, 1.6),
      showCaptions: typeof raw?.showCaptions === "boolean" ? raw.showCaptions : true,
      showTributesAndStylists: typeof raw?.showTributesAndStylists === "boolean" ? raw.showTributesAndStylists : true,
      showCartAndHorses: typeof raw?.showCartAndHorses === "boolean" ? raw.showCartAndHorses : true,
      showTunnelAndSkyline: typeof raw?.showTunnelAndSkyline === "boolean" ? raw.showTunnelAndSkyline : true,
      showDustAndSnortFx: typeof raw?.showDustAndSnortFx === "boolean" ? raw.showDustAndSnortFx : true,
      playing: typeof raw?.playing === "boolean" ? raw.playing : true,
    };
  }

  public computeFrame(rawTick: number, phaseMode: Shot32PhaseId, energyLevel = 1.0): Shot32FrameState {
    const tick = phaseMode === "suits" ? 110 : phaseMode === "horses" ? 360 : clamp(Math.round(rawTick), 0, SHOT32_TOTAL_TICKS - 1);
    const progress = tick / (SHOT32_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT32_DURATION_SEC;
    const globalTimeSec = SHOT32_START_SEC + localTimeSec;
    const energy = clamp(energyLevel, 0.4, 1.6);
    const activeFocus: "suits" | "horses" = phaseMode === "suits" ? "suits" : phaseMode === "horses" ? "horses" : progress < 0.50 ? "suits" : "horses";
    const panT = smoothstep(progress);
    return {
      frameIndex: tick,
      globalTimeSec,
      localTimeSec,
      progress,
      activeFocus,
      phaseLabel: activeFocus === "suits" ? "Stylists Strap Coal Miner Suits & Helmets" : "Four Wild Black Horses Stamp Before the Timber Cart",
      voText: SHOT32_VO_TEXT,
      dollyX: 16 - panT * 34,
      wheelRotDeg: panT * 96,
      horseStompPhase: localTimeSec * 4.2 * energy,
      horseHeadTossDeg: Math.sin(localTimeSec * 3.8 * energy) * 6.5,
      stylistPhase: localTimeSec * 5.0 * energy,
      neonPulse: localTimeSec * 2.4,
      snortOpacity: clamp(0.32 + Math.abs(Math.sin(localTimeSec * 2.6)) * 0.52, 0.2, 0.86),
      zoom: 1.02 + panT * 0.04,
    };
  }
}

export const shot32Controller = new Shot32TimelineController();
