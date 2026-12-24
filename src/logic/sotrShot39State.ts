export type Shot39PhaseId = "auto" | "diagram" | "camera";

export interface Shot39Settings {
  phaseMode: Shot39PhaseId;
  playbackTick: number;
  tensionLevel: number;
  showCaptions: boolean;
  showAmpertAndBeetee: boolean;
  showDiagramProp: boolean;
  showSecurityCam: boolean;
  showGymBackdrop: boolean;
  playing: boolean;
}

export const SHOT39_FPS = 60;
export const SHOT39_START_SEC = 213.0;
export const SHOT39_DURATION_SEC = 8.0;
export const SHOT39_TOTAL_TICKS = SHOT39_FPS * SHOT39_DURATION_SEC;
export const SHOT39_VO_TEXT =
  "The Capitol put Ampert in the Games to punish his father. Beetee and Ampert had a secret plan: destroy the arena from the inside so the Games would stop.";

export const DEFAULT_SHOT39_SETTINGS: Shot39Settings = {
  phaseMode: "auto",
  playbackTick: 240,
  tensionLevel: 1.0,
  showCaptions: true,
  showAmpertAndBeetee: true,
  showDiagramProp: true,
  showSecurityCam: true,
  showGymBackdrop: true,
  playing: true,
};

export interface Shot39FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  activeFocus: "diagram" | "camera";
  phaseLabel: string;
  voText: string;
  pulse: number;
  camSweepDeg: number;
  beeteeShiftX: number;
  zoom: number;
}

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const smoothstep = (t: number) => {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
};

export class Shot39TimelineController {
  public sanitizeSettings(raw: Partial<Shot39Settings> | null | undefined): Shot39Settings {
    const valid: Shot39PhaseId[] = ["auto", "diagram", "camera"];
    return {
      phaseMode: raw?.phaseMode && valid.includes(raw.phaseMode) ? raw.phaseMode : DEFAULT_SHOT39_SETTINGS.phaseMode,
      playbackTick: clamp(typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick) ? Math.round(raw.playbackTick) : DEFAULT_SHOT39_SETTINGS.playbackTick, 0, SHOT39_TOTAL_TICKS - 1),
      tensionLevel: clamp(typeof raw?.tensionLevel === "number" && Number.isFinite(raw.tensionLevel) ? raw.tensionLevel : DEFAULT_SHOT39_SETTINGS.tensionLevel, 0.4, 1.6),
      showCaptions: typeof raw?.showCaptions === "boolean" ? raw.showCaptions : true,
      showAmpertAndBeetee: typeof raw?.showAmpertAndBeetee === "boolean" ? raw.showAmpertAndBeetee : true,
      showDiagramProp: typeof raw?.showDiagramProp === "boolean" ? raw.showDiagramProp : true,
      showSecurityCam: typeof raw?.showSecurityCam === "boolean" ? raw.showSecurityCam : true,
      showGymBackdrop: typeof raw?.showGymBackdrop === "boolean" ? raw.showGymBackdrop : true,
      playing: typeof raw?.playing === "boolean" ? raw.playing : true,
    };
  }

  public computeFrame(rawTick: number, phaseMode: Shot39PhaseId, tensionLevel = 1.0): Shot39FrameState {
    const tick = phaseMode === "diagram" ? 120 : phaseMode === "camera" ? 360 : clamp(Math.round(rawTick), 0, SHOT39_TOTAL_TICKS - 1);
    const progress = tick / (SHOT39_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT39_DURATION_SEC;
    const globalTimeSec = SHOT39_START_SEC + localTimeSec;
    const shiftT = smoothstep((progress - 0.35) / 0.4);
    const activeFocus: "diagram" | "camera" = phaseMode === "diagram" ? "diagram" : phaseMode === "camera" ? "camera" : progress < 0.5 ? "diagram" : "camera";
    return {
      frameIndex: tick,
      globalTimeSec,
      localTimeSec,
      progress,
      activeFocus,
      phaseLabel: activeFocus === "diagram" ? "Ampert Points at Underground Water Tank" : "Beetee Shields Fuse From Wall Camera",
      voText: SHOT39_VO_TEXT,
      pulse: localTimeSec * 4.5 * clamp(tensionLevel, 0.4, 1.6),
      camSweepDeg: Math.sin(localTimeSec * 1.4) * 14,
      beeteeShiftX: shiftT * 18,
      zoom: 1.04 + progress * 0.05,
    };
  }
}

export const shot39Controller = new Shot39TimelineController();
