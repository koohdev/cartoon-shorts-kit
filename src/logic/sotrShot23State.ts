export type Shot23PhaseId = "auto" | "impact" | "mother";

export interface Shot23Settings {
  phaseMode: Shot23PhaseId;
  playbackTick: number;
  tensionLevel: number;
  showCaptions: boolean;
  showHeroes: boolean;
  showCrowd: boolean;
  showPeacekeepers: boolean;
  showMudAndRope: boolean;
  playing: boolean;
}

export const SHOT23_FPS = 60;
export const SHOT23_START_SEC = 110.0;
export const SHOT23_DURATION_SEC = 5.0;
export const SHOT23_TOTAL_TICKS = SHOT23_FPS * SHOT23_DURATION_SEC;
export const SHOT23_VO_TEXT =
  "Woodbine dropped in the dirt. His mother screamed and ran to his body.";

export const DEFAULT_SHOT23_SETTINGS: Shot23Settings = {
  phaseMode: "auto",
  playbackTick: 210,
  tensionLevel: 1.0,
  showCaptions: true,
  showHeroes: true,
  showCrowd: true,
  showPeacekeepers: true,
  showMudAndRope: true,
  playing: true,
};

export interface Shot23FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  activeFocus: "impact" | "mother";
  phaseLabel: string;
  voText: string;
  motherX: number;
  motherY: number;
  motherKneelT: number;
  motherRunWeight: number;
  motherStridePhase: number;
  ripplePhase: number;
  splashIntensity: number;
  pkAdvanceX: number;
  pkWalkWeight: number;
  pkStridePhase: number;
  sobbingShakeY: number;
  zoom: number;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

export class Shot23TimelineController {
  public sanitizeSettings(raw: Partial<Shot23Settings> | null | undefined): Shot23Settings {
    const validModes: Shot23PhaseId[] = ["auto", "impact", "mother"];
    return {
      phaseMode:
        raw?.phaseMode && validModes.includes(raw.phaseMode)
          ? raw.phaseMode
          : DEFAULT_SHOT23_SETTINGS.phaseMode,
      playbackTick: clamp(
        typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick)
          ? Math.round(raw.playbackTick)
          : DEFAULT_SHOT23_SETTINGS.playbackTick,
        0,
        SHOT23_TOTAL_TICKS - 1
      ),
      tensionLevel: clamp(
        typeof raw?.tensionLevel === "number" && Number.isFinite(raw.tensionLevel)
          ? raw.tensionLevel
          : DEFAULT_SHOT23_SETTINGS.tensionLevel,
        0.4,
        1.6
      ),
      showCaptions: typeof raw?.showCaptions === "boolean" ? raw.showCaptions : true,
      showHeroes: typeof raw?.showHeroes === "boolean" ? raw.showHeroes : true,
      showCrowd: typeof raw?.showCrowd === "boolean" ? raw.showCrowd : true,
      showPeacekeepers: typeof raw?.showPeacekeepers === "boolean" ? raw.showPeacekeepers : true,
      showMudAndRope: typeof raw?.showMudAndRope === "boolean" ? raw.showMudAndRope : true,
      playing: typeof raw?.playing === "boolean" ? raw.playing : true,
    };
  }

  public computeFrame(
    rawTick: number,
    phaseMode: Shot23PhaseId,
    tensionLevel = 1.0
  ): Shot23FrameState {
    const tick =
      phaseMode === "impact"
        ? 38
        : phaseMode === "mother"
          ? 248
          : clamp(Math.round(rawTick), 0, SHOT23_TOTAL_TICKS - 1);
    const progress = tick / (SHOT23_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT23_DURATION_SEC;
    const globalTimeSec = SHOT23_START_SEC + localTimeSec;
    const tension = clamp(tensionLevel, 0.4, 1.6);

    const activeFocus: "impact" | "mother" =
      phaseMode === "impact"
        ? "impact"
        : phaseMode === "mother"
          ? "mother"
          : progress < 0.34
            ? "impact"
            : "mother";

    const runT = smoothstep((progress - 0.10) / 0.46);
    const motherX = 112 + runT * 184;
    const motherKneelT = smoothstep((progress - 0.52) / 0.24);
    const motherY = 304 + motherKneelT * 10;
    const motherRunWeight = progress < 0.10 ? 0 : progress > 0.56 ? 0 : clamp(1 - motherKneelT * 1.4, 0, 1);
    const motherStridePhase = runT * Math.PI * 5.2;
    const splashIntensity = clamp(1 - progress * 0.72, 0.15, 1.0) * tension;
    const ripplePhase = localTimeSec * 0.85;
    const pkMarchT = smoothstep((progress - 0.08) / 0.76);
    const pkAdvanceX = pkMarchT * 44;
    const pkWalkWeight = progress < 0.08 || progress > 0.86 ? 0 : 1;
    const pkStridePhase = pkMarchT * Math.PI * 4.0;
    const sobbingShakeY = Math.sin(localTimeSec * 9.5) * 1.0 * motherKneelT;
    const zoom = 1.02 + motherKneelT * 0.06;

    return {
      frameIndex: tick,
      globalTimeSec,
      localTimeSec,
      progress,
      activeFocus,
      phaseLabel:
        activeFocus === "impact"
          ? "Impact in the Muddy Street"
          : "Woodbine's Mother Kneels Beside Him",
      voText: SHOT23_VO_TEXT,
      motherX,
      motherY,
      motherKneelT,
      motherRunWeight,
      motherStridePhase,
      ripplePhase,
      splashIntensity,
      pkAdvanceX,
      pkWalkWeight,
      pkStridePhase,
      sobbingShakeY,
      zoom,
    };
  }
}

export const shot23Controller = new Shot23TimelineController();
