export type Shot25PhaseId = "auto" | "aim" | "intercept";

export interface Shot25Settings {
  phaseMode: Shot25PhaseId;
  playbackTick: number;
  impactLevel: number;
  showCaptions: boolean;
  showHeroes: boolean;
  showCrowd: boolean;
  showPeacekeepers: boolean;
  showGritFx: boolean;
  playing: boolean;
}

export const SHOT25_FPS = 60;
export const SHOT25_START_SEC = 120.0;
export const SHOT25_DURATION_SEC = 5.0;
export const SHOT25_TOTAL_TICKS = SHOT25_FPS * SHOT25_DURATION_SEC;
export const SHOT25_VO_TEXT =
  "A Peacekeeper raised his gun at Lenore Dove. Haymitch ran in front of her to stop him.";

export const DEFAULT_SHOT25_SETTINGS: Shot25Settings = {
  phaseMode: "auto",
  playbackTick: 192,
  impactLevel: 1.0,
  showCaptions: true,
  showHeroes: true,
  showCrowd: true,
  showPeacekeepers: true,
  showGritFx: true,
  playing: true,
};

export interface Shot25FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  activeFocus: "aim" | "intercept";
  phaseLabel: string;
  voText: string;
  haymitchX: number;
  haymitchY: number;
  haymitchRunWeight: number;
  haymitchStridePhase: number;
  rifleTiltDeg: number;
  pkRecoilX: number;
  guardTenseT: number;
  impactBurst: number;
  shakeX: number;
  shakeY: number;
  zoom: number;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

export class Shot25TimelineController {
  public sanitizeSettings(raw: Partial<Shot25Settings> | null | undefined): Shot25Settings {
    const validModes: Shot25PhaseId[] = ["auto", "aim", "intercept"];
    return {
      phaseMode:
        raw?.phaseMode && validModes.includes(raw.phaseMode)
          ? raw.phaseMode
          : DEFAULT_SHOT25_SETTINGS.phaseMode,
      playbackTick: clamp(
        typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick)
          ? Math.round(raw.playbackTick)
          : DEFAULT_SHOT25_SETTINGS.playbackTick,
        0,
        SHOT25_TOTAL_TICKS - 1
      ),
      impactLevel: clamp(
        typeof raw?.impactLevel === "number" && Number.isFinite(raw.impactLevel)
          ? raw.impactLevel
          : DEFAULT_SHOT25_SETTINGS.impactLevel,
        0.4,
        1.6
      ),
      showCaptions: typeof raw?.showCaptions === "boolean" ? raw.showCaptions : true,
      showHeroes: typeof raw?.showHeroes === "boolean" ? raw.showHeroes : true,
      showCrowd: typeof raw?.showCrowd === "boolean" ? raw.showCrowd : true,
      showPeacekeepers: typeof raw?.showPeacekeepers === "boolean" ? raw.showPeacekeepers : true,
      showGritFx: typeof raw?.showGritFx === "boolean" ? raw.showGritFx : true,
      playing: typeof raw?.playing === "boolean" ? raw.playing : true,
    };
  }

  public computeFrame(
    rawTick: number,
    phaseMode: Shot25PhaseId,
    impactLevel = 1.0
  ): Shot25FrameState {
    const tick =
      phaseMode === "aim"
        ? 64
        : phaseMode === "intercept"
          ? 220
          : clamp(Math.round(rawTick), 0, SHOT25_TOTAL_TICKS - 1);
    const progress = tick / (SHOT25_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT25_DURATION_SEC;
    const globalTimeSec = SHOT25_START_SEC + localTimeSec;
    const impact = clamp(impactLevel, 0.4, 1.6);

    const activeFocus: "aim" | "intercept" =
      phaseMode === "aim"
        ? "aim"
        : phaseMode === "intercept"
          ? "intercept"
          : progress < 0.40
            ? "aim"
            : "intercept";

    // Grounded fast sprint from left (x=96) straight between Lenore Dove (x=242) and lead Peacekeeper (x=438)
    // ZERO airborne leap/frog-hop — feet drive across the wet cobbles with a crisp running stride
    const runT = smoothstep((progress - 0.14) / 0.34);
    const haymitchX = 96 + runT * 212;
    const haymitchY = 312;
    const haymitchRunWeight = progress < 0.14 ? 0 : progress > 0.50 ? 0 : clamp(1 - smoothstep((progress - 0.42) / 0.08), 0, 1);
    const haymitchStridePhase = runT * Math.PI * 5.5;

    // Rifle swings from leveled (-72deg aiming left) upward skyward (-14deg) when Haymitch slaps barrel
    const rifleTiltDeg = -72 + smoothstep((progress - 0.42) / 0.20) * 58;
    const pkRecoilX = smoothstep((progress - 0.42) / 0.22) * 24;
    const guardTenseT = smoothstep((progress - 0.46) / 0.26);
    const impactBurst =
      progress >= 0.42 && progress < 0.68
        ? clamp(Math.sin(((progress - 0.42) / 0.26) * Math.PI) * impact, 0, 1)
        : 0;
    const shakeX = (Math.sin(localTimeSec * 12) * 0.8 + impactBurst * 2.8) * impact;
    const shakeY = (Math.cos(localTimeSec * 9.5) * 0.6 + impactBurst * 1.6) * impact;
    const zoom = 1.03 + runT * 0.05;

    return {
      frameIndex: tick,
      globalTimeSec,
      localTimeSec,
      progress,
      activeFocus,
      phaseLabel:
        activeFocus === "aim"
          ? "Peacekeeper Raises Rifle Toward Lenore"
          : "Haymitch Slaps the Barrel Skyward",
      voText: SHOT25_VO_TEXT,
      haymitchX,
      haymitchY,
      haymitchRunWeight,
      haymitchStridePhase,
      rifleTiltDeg,
      pkRecoilX,
      guardTenseT,
      impactBurst,
      shakeX,
      shakeY,
      zoom,
    };
  }
}

export const shot25Controller = new Shot25TimelineController();
