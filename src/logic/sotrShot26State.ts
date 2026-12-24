export type Shot26PhaseId = "auto" | "strike" | "pinned";

export interface Shot26Settings {
  phaseMode: Shot26PhaseId;
  playbackTick: number;
  impactLevel: number;
  showCaptions: boolean;
  showHaymitchAndGuards: boolean;
  showLenoreAndCousins: boolean;
  showCrowdAndShields: boolean;
  showMudFx: boolean;
  playing: boolean;
}

export const SHOT26_FPS = 60;
export const SHOT26_START_SEC = 125.0;
export const SHOT26_DURATION_SEC = 5.0;
export const SHOT26_TOTAL_TICKS = SHOT26_FPS * SHOT26_DURATION_SEC;
export const SHOT26_VO_TEXT = "The guards hit Haymitch and pinned him down.";

export const DEFAULT_SHOT26_SETTINGS: Shot26Settings = {
  phaseMode: "auto",
  playbackTick: 214,
  impactLevel: 1.0,
  showCaptions: true,
  showHaymitchAndGuards: true,
  showLenoreAndCousins: true,
  showCrowdAndShields: true,
  showMudFx: true,
  playing: true,
};

export interface Shot26FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  activeFocus: "strike" | "pinned";
  phaseLabel: string;
  voText: string;
  haymitchDropT: number;
  guardCloseT: number;
  guardWalkWeight: number;
  guardStridePhase: number;
  batonSwingDeg: number;
  lenoreThrashDeg: number;
  mudSplashIntensity: number;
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

export class Shot26TimelineController {
  public sanitizeSettings(raw: Partial<Shot26Settings> | null | undefined): Shot26Settings {
    const validModes: Shot26PhaseId[] = ["auto", "strike", "pinned"];
    return {
      phaseMode:
        raw?.phaseMode && validModes.includes(raw.phaseMode)
          ? raw.phaseMode
          : DEFAULT_SHOT26_SETTINGS.phaseMode,
      playbackTick: clamp(
        typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick)
          ? Math.round(raw.playbackTick)
          : DEFAULT_SHOT26_SETTINGS.playbackTick,
        0,
        SHOT26_TOTAL_TICKS - 1
      ),
      impactLevel: clamp(
        typeof raw?.impactLevel === "number" && Number.isFinite(raw.impactLevel)
          ? raw.impactLevel
          : DEFAULT_SHOT26_SETTINGS.impactLevel,
        0.4,
        1.6
      ),
      showCaptions: typeof raw?.showCaptions === "boolean" ? raw.showCaptions : true,
      showHaymitchAndGuards:
        typeof raw?.showHaymitchAndGuards === "boolean" ? raw.showHaymitchAndGuards : true,
      showLenoreAndCousins:
        typeof raw?.showLenoreAndCousins === "boolean" ? raw.showLenoreAndCousins : true,
      showCrowdAndShields:
        typeof raw?.showCrowdAndShields === "boolean" ? raw.showCrowdAndShields : true,
      showMudFx: typeof raw?.showMudFx === "boolean" ? raw.showMudFx : true,
      playing: typeof raw?.playing === "boolean" ? raw.playing : true,
    };
  }

  public computeFrame(
    rawTick: number,
    phaseMode: Shot26PhaseId,
    impactLevel = 1.0
  ): Shot26FrameState {
    const tick =
      phaseMode === "strike"
        ? 62
        : phaseMode === "pinned"
          ? 244
          : clamp(Math.round(rawTick), 0, SHOT26_TOTAL_TICKS - 1);
    const progress = tick / (SHOT26_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT26_DURATION_SEC;
    const globalTimeSec = SHOT26_START_SEC + localTimeSec;
    const impact = clamp(impactLevel, 0.4, 1.6);

    const activeFocus: "strike" | "pinned" =
      phaseMode === "strike"
        ? "strike"
        : phaseMode === "pinned"
          ? "pinned"
          : progress < 0.38
            ? "strike"
            : "pinned";

    const haymitchDropT = smoothstep((progress - 0.14) / 0.40);
    const guardCloseT = smoothstep((progress - 0.06) / 0.44);
    const guardWalkWeight = progress >= 0.06 && progress <= 0.50 ? 1 : 0;
    const guardStridePhase = guardCloseT * Math.PI * 3.0;
    const batonSwingDeg =
      progress < 0.36 ? -82 + smoothstep(progress / 0.32) * 114 : 32;
    const lenoreThrashDeg = Math.sin(localTimeSec * 8.2) * 6.5 * impact;
    const mudSplashIntensity = clamp(0.4 + Math.sin(progress * Math.PI) * 0.6, 0.3, 1.0) * impact;
    const shakeX = Math.sin(localTimeSec * 10.5) * (0.7 + (1 - haymitchDropT) * 1.4) * impact;
    const shakeY = Math.cos(localTimeSec * 8.6) * (0.5 + (1 - haymitchDropT) * 1.1) * impact;
    const zoom = 1.03 + haymitchDropT * 0.05;

    return {
      frameIndex: tick,
      globalTimeSec,
      localTimeSec,
      progress,
      activeFocus,
      phaseLabel:
        activeFocus === "strike"
          ? "Baton Strike Drops Haymitch"
          : "Three Guards Pin Haymitch · One Holds Shield",
      voText: SHOT26_VO_TEXT,
      haymitchDropT,
      guardCloseT,
      guardWalkWeight,
      guardStridePhase,
      batonSwingDeg,
      lenoreThrashDeg,
      mudSplashIntensity,
      shakeX,
      shakeY,
      zoom,
    };
  }
}

export const shot26Controller = new Shot26TimelineController();
