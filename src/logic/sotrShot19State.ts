export type Shot19PhaseId = "auto" | "louella" | "maysilee";

export interface Shot19Settings {
  phaseMode: Shot19PhaseId;
  playbackTick: number;
  crowdTension: number;
  showCaptions: boolean;
  showHeroes: boolean;
  showCrowd: boolean;
  showPeacekeepers: boolean;
  showAtmosphere: boolean;
  playing: boolean;
}

export const SHOT19_FPS = 60;
export const SHOT19_START_SEC = 90.0;
export const SHOT19_DURATION_SEC = 5.0;
export const SHOT19_TOTAL_TICKS = SHOT19_FPS * SHOT19_DURATION_SEC;
export const SHOT19_VO_TEXT =
  "First, thirteen-year-old Louella McCoy. Next, sixteen-year-old Maysilee Donner.";

export const DEFAULT_SHOT19_SETTINGS: Shot19Settings = {
  phaseMode: "auto",
  playbackTick: 72,
  crowdTension: 1.0,
  showCaptions: true,
  showHeroes: true,
  showCrowd: true,
  showPeacekeepers: true,
  showAtmosphere: true,
  playing: true,
};

export interface Shot19FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  activeCut: "louella" | "maysilee";
  cutLocalProgress: number;
  phaseLabel: string;
  voText: string;
  crowdPartOffset: number; // parting aisle width (px)
  louellaStepY: number;
  louellaTearDrop: number;
  maysileeStrideX: number;
  merrileeReachDeg: number;
  cameraZoom: number;
  cameraShiftX: number;
  blinkClosed: boolean;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

export class Shot19TimelineController {
  public sanitizeSettings(raw: Partial<Shot19Settings> | null | undefined): Shot19Settings {
    const validModes: Shot19PhaseId[] = ["auto", "louella", "maysilee"];
    return {
      phaseMode:
        raw?.phaseMode && validModes.includes(raw.phaseMode)
          ? raw.phaseMode
          : DEFAULT_SHOT19_SETTINGS.phaseMode,
      playbackTick: clamp(
        typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick)
          ? Math.round(raw.playbackTick)
          : DEFAULT_SHOT19_SETTINGS.playbackTick,
        0,
        SHOT19_TOTAL_TICKS - 1
      ),
      crowdTension: clamp(
        typeof raw?.crowdTension === "number" && Number.isFinite(raw.crowdTension)
          ? raw.crowdTension
          : DEFAULT_SHOT19_SETTINGS.crowdTension,
        0.4,
        1.6
      ),
      showCaptions: typeof raw?.showCaptions === "boolean" ? raw.showCaptions : true,
      showHeroes: typeof raw?.showHeroes === "boolean" ? raw.showHeroes : true,
      showCrowd: typeof raw?.showCrowd === "boolean" ? raw.showCrowd : true,
      showPeacekeepers: typeof raw?.showPeacekeepers === "boolean" ? raw.showPeacekeepers : true,
      showAtmosphere: typeof raw?.showAtmosphere === "boolean" ? raw.showAtmosphere : true,
      playing: typeof raw?.playing === "boolean" ? raw.playing : true,
    };
  }

  public computeFrame(
    rawTick: number,
    phaseMode: Shot19PhaseId,
    crowdTension = 1.0
  ): Shot19FrameState {
    const tick =
      phaseMode === "louella"
        ? 72
        : phaseMode === "maysilee"
          ? 224
          : clamp(Math.round(rawTick), 0, SHOT19_TOTAL_TICKS - 1);
    const progress = tick / (SHOT19_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT19_DURATION_SEC;
    const globalTimeSec = SHOT19_START_SEC + localTimeSec;

    const activeCut: "louella" | "maysilee" =
      phaseMode === "louella"
        ? "louella"
        : phaseMode === "maysilee"
          ? "maysilee"
          : progress < 0.5
            ? "louella"
            : "maysilee";

    const cutLocalProgress =
      activeCut === "louella"
        ? clamp(progress / 0.5, 0, 1)
        : clamp((progress - 0.5) / 0.5, 0, 1);

    const ease = smoothstep(cutLocalProgress);
    const tension = clamp(crowdTension, 0.4, 1.6);

    const crowdPartOffset = (10 + ease * 18) * tension;
    const louellaStepY = -Math.abs(Math.sin(localTimeSec * 4.2)) * 2.4;
    const louellaTearDrop = (localTimeSec * 14) % 14;
    const maysileeStrideX = ease * 34;
    const merrileeReachDeg = 28 + Math.sin(localTimeSec * 5.0) * 6;

    const cameraZoom = activeCut === "louella" ? 1.04 + ease * 0.08 : 1.08 + ease * 0.08;
    const cameraShiftX = activeCut === "louella" ? -4 + ease * 8 : 6 - ease * 10;
    const blinkClosed =
      (localTimeSec > 1.1 && localTimeSec < 1.24) ||
      (localTimeSec > 3.6 && localTimeSec < 3.74);

    return {
      frameIndex: tick,
      globalTimeSec,
      localTimeSec,
      progress,
      activeCut,
      cutLocalProgress,
      phaseLabel:
        activeCut === "louella"
          ? "Cut 1 · Louella McCoy (13, Seam)"
          : "Cut 2 · Maysilee Donner (16, Town)",
      voText: SHOT19_VO_TEXT,
      crowdPartOffset,
      louellaStepY,
      louellaTearDrop,
      maysileeStrideX,
      merrileeReachDeg,
      cameraZoom,
      cameraShiftX,
      blinkClosed,
    };
  }
}

export const shot19Controller = new Shot19TimelineController();
