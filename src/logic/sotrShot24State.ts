export type Shot24PhaseId = "auto" | "rush" | "tug";

export interface Shot24Settings {
  phaseMode: Shot24PhaseId;
  playbackTick: number;
  struggleLevel: number;
  showCaptions: boolean;
  showHeroes: boolean;
  showCrowd: boolean;
  showPeacekeepers: boolean;
  showBarricades: boolean;
  playing: boolean;
}

export const SHOT24_FPS = 60;
export const SHOT24_START_SEC = 115.0;
export const SHOT24_DURATION_SEC = 5.0;
export const SHOT24_TOTAL_TICKS = SHOT24_FPS * SHOT24_DURATION_SEC;
export const SHOT24_VO_TEXT =
  "Lenore Dove ran in to help her pull Woodbine away from the guards.";

export const DEFAULT_SHOT24_SETTINGS: Shot24Settings = {
  phaseMode: "auto",
  playbackTick: 196,
  struggleLevel: 1.0,
  showCaptions: true,
  showHeroes: true,
  showCrowd: true,
  showPeacekeepers: true,
  showBarricades: true,
  playing: true,
};

export interface Shot24FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  activeFocus: "rush" | "tug";
  phaseLabel: string;
  voText: string;
  lenoreX: number;
  lenoreY: number;
  lenoreRunWeight: number;
  lenoreStridePhase: number;
  pullPhase: number;
  skirtSwayDeg: number;
  guardPushX: number;
  guardWalkWeight: number;
  guardStridePhase: number;
  motherShiftX: number;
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

export class Shot24TimelineController {
  public sanitizeSettings(raw: Partial<Shot24Settings> | null | undefined): Shot24Settings {
    const validModes: Shot24PhaseId[] = ["auto", "rush", "tug"];
    return {
      phaseMode:
        raw?.phaseMode && validModes.includes(raw.phaseMode)
          ? raw.phaseMode
          : DEFAULT_SHOT24_SETTINGS.phaseMode,
      playbackTick: clamp(
        typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick)
          ? Math.round(raw.playbackTick)
          : DEFAULT_SHOT24_SETTINGS.playbackTick,
        0,
        SHOT24_TOTAL_TICKS - 1
      ),
      struggleLevel: clamp(
        typeof raw?.struggleLevel === "number" && Number.isFinite(raw.struggleLevel)
          ? raw.struggleLevel
          : DEFAULT_SHOT24_SETTINGS.struggleLevel,
        0.4,
        1.6
      ),
      showCaptions: typeof raw?.showCaptions === "boolean" ? raw.showCaptions : true,
      showHeroes: typeof raw?.showHeroes === "boolean" ? raw.showHeroes : true,
      showCrowd: typeof raw?.showCrowd === "boolean" ? raw.showCrowd : true,
      showPeacekeepers: typeof raw?.showPeacekeepers === "boolean" ? raw.showPeacekeepers : true,
      showBarricades: typeof raw?.showBarricades === "boolean" ? raw.showBarricades : true,
      playing: typeof raw?.playing === "boolean" ? raw.playing : true,
    };
  }

  public computeFrame(
    rawTick: number,
    phaseMode: Shot24PhaseId,
    struggleLevel = 1.0
  ): Shot24FrameState {
    const tick =
      phaseMode === "rush"
        ? 56
        : phaseMode === "tug"
          ? 228
          : clamp(Math.round(rawTick), 0, SHOT24_TOTAL_TICKS - 1);
    const progress = tick / (SHOT24_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT24_DURATION_SEC;
    const globalTimeSec = SHOT24_START_SEC + localTimeSec;
    const struggle = clamp(struggleLevel, 0.4, 1.6);

    const activeFocus: "rush" | "tug" =
      phaseMode === "rush"
        ? "rush"
        : phaseMode === "tug"
          ? "tug"
          : progress < 0.36
            ? "rush"
            : "tug";

    const rushT = smoothstep(progress / 0.42);
    // Lenore enters left -> plants cleanly beside Woodbine's mother (x=302) without clipping through her
    const lenoreX = 96 + rushT * 158;
    const lenoreY = 312 + smoothstep((progress - 0.36) / 0.16) * 4;
    const lenoreRunWeight = progress < 0.44 ? clamp(1 - smoothstep((progress - 0.34) / 0.10), 0, 1) : 0;
    const lenoreStridePhase = rushT * Math.PI * 5.0;
    const pullPhase = progress > 0.36 ? Math.sin(localTimeSec * 7.2) * struggle * smoothstep((progress - 0.36) / 0.14) : 0;
    const skirtSwayDeg = pullPhase * 6.5 + (lenoreRunWeight > 0 ? Math.sin(lenoreStridePhase) * 4.5 : 0);
    const guardPushX = rushT * 24;
    const guardWalkWeight = progress < 0.42 ? 1 : 0;
    const guardStridePhase = rushT * Math.PI * 3.0;
    const motherShiftX = -smoothstep((progress - 0.56) / 0.34) * 14;
    const shakeX = Math.sin(localTimeSec * 9.5) * 0.85 * struggle;
    const shakeY = Math.cos(localTimeSec * 7.4) * 0.6 * struggle;
    const zoom = 1.03 + rushT * 0.04;

    return {
      frameIndex: tick,
      globalTimeSec,
      localTimeSec,
      progress,
      activeFocus,
      phaseLabel:
        activeFocus === "rush"
          ? "Lenore Dove Runs In"
          : "Pulling Woodbine Against the Guards",
      voText: SHOT24_VO_TEXT,
      lenoreX,
      lenoreY,
      lenoreRunWeight,
      lenoreStridePhase,
      pullPhase,
      skirtSwayDeg,
      guardPushX,
      guardWalkWeight,
      guardStridePhase,
      motherShiftX,
      shakeX,
      shakeY,
      zoom,
    };
  }
}

export const shot24Controller = new Shot24TimelineController();
