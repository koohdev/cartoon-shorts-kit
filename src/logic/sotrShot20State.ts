export type Shot20PhaseId = "auto" | "wyatt" | "woodbine";

export interface Shot20Settings {
  phaseMode: Shot20PhaseId;
  playbackTick: number;
  tensionLevel: number;
  showCaptions: boolean;
  showHeroes: boolean;
  showBoysCrowd: boolean;
  showPeacekeepers: boolean;
  showRopeBarrier: boolean;
  playing: boolean;
}

export const SHOT20_FPS = 60;
export const SHOT20_START_SEC = 95.0;
export const SHOT20_DURATION_SEC = 5.0;
export const SHOT20_TOTAL_TICKS = SHOT20_FPS * SHOT20_DURATION_SEC;
export const SHOT20_VO_TEXT =
  "Then, eighteen-year-old Wyatt Callow. The last name was a boy named Woodbine Chance.";

export const DEFAULT_SHOT20_SETTINGS: Shot20Settings = {
  phaseMode: "auto",
  playbackTick: 195,
  tensionLevel: 1.0,
  showCaptions: true,
  showHeroes: true,
  showBoysCrowd: true,
  showPeacekeepers: true,
  showRopeBarrier: true,
  playing: true,
};

export interface Shot20PlaneTransform {
  tx: number;
  ty: number;
  scale: number;
}

export interface Shot20FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  activeFocus: "wyatt" | "whip" | "woodbine";
  phaseLabel: string;
  voText: string;
  panX: number; // world shift: negative looks right (Wyatt), positive looks left (Woodbine)
  whipBlurAmount: number;
  handheldX: number;
  handheldY: number;
  wyattWalkProgress: number;
  wyattStepY: number;
  crowdStepBackPx: number;
  woodbineGlanceProgress: number;
  woodbineBreathY: number;
  blinkClosed: boolean;
  backPlane: Shot20PlaneTransform;
  midPlane: Shot20PlaneTransform;
  ropePlane: Shot20PlaneTransform;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

export class Shot20TimelineController {
  public sanitizeSettings(raw: Partial<Shot20Settings> | null | undefined): Shot20Settings {
    const validModes: Shot20PhaseId[] = ["auto", "wyatt", "woodbine"];
    return {
      phaseMode:
        raw?.phaseMode && validModes.includes(raw.phaseMode)
          ? raw.phaseMode
          : DEFAULT_SHOT20_SETTINGS.phaseMode,
      playbackTick: clamp(
        typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick)
          ? Math.round(raw.playbackTick)
          : DEFAULT_SHOT20_SETTINGS.playbackTick,
        0,
        SHOT20_TOTAL_TICKS - 1
      ),
      tensionLevel: clamp(
        typeof raw?.tensionLevel === "number" && Number.isFinite(raw.tensionLevel)
          ? raw.tensionLevel
          : DEFAULT_SHOT20_SETTINGS.tensionLevel,
        0.4,
        1.6
      ),
      showCaptions: typeof raw?.showCaptions === "boolean" ? raw.showCaptions : true,
      showHeroes: typeof raw?.showHeroes === "boolean" ? raw.showHeroes : true,
      showBoysCrowd: typeof raw?.showBoysCrowd === "boolean" ? raw.showBoysCrowd : true,
      showPeacekeepers: typeof raw?.showPeacekeepers === "boolean" ? raw.showPeacekeepers : true,
      showRopeBarrier: typeof raw?.showRopeBarrier === "boolean" ? raw.showRopeBarrier : true,
      playing: typeof raw?.playing === "boolean" ? raw.playing : true,
    };
  }

  public computeFrame(
    rawTick: number,
    phaseMode: Shot20PhaseId,
    tensionLevel = 1.0
  ): Shot20FrameState {
    const tick =
      phaseMode === "wyatt"
        ? 54
        : phaseMode === "woodbine"
          ? 240
          : clamp(Math.round(rawTick), 0, SHOT20_TOTAL_TICKS - 1);
    const progress = tick / (SHOT20_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT20_DURATION_SEC;
    const globalTimeSec = SHOT20_START_SEC + localTimeSec;
    const tension = clamp(tensionLevel, 0.4, 1.6);

    // 0.00 - 0.36: Wyatt marches grimly right toward stage stairs
    // 0.36 - 0.54: Rapid lateral whip-pan leftward across roped boys section
    // 0.54 - 1.00: Lock onto isolated Woodbine Chance eyeing the shadowed side alley
    const whipT = smoothstep((progress - 0.36) / 0.18);
    const activeFocus: "wyatt" | "whip" | "woodbine" =
      phaseMode === "wyatt"
        ? "wyatt"
        : phaseMode === "woodbine"
          ? "woodbine"
          : progress < 0.36
            ? "wyatt"
            : progress < 0.54
              ? "whip"
              : "woodbine";

    const panX = -98 + whipT * 204; // sweeps from right (-98) to left (+106)
    const whipDerivative = activeFocus === "whip" ? Math.sin(((progress - 0.36) / 0.18) * Math.PI) : 0;
    const whipBlurAmount = whipDerivative * tension;

    // Restrained handheld tension drift (subtle, no erratic jitter)
    const handheldX = Math.sin(localTimeSec * 2.9) * 1.15 * tension;
    const handheldY = Math.cos(localTimeSec * 2.3) * 0.9 * tension;

    const wyattWalkProgress = clamp(progress / 0.48, 0, 1);
    const wyattStepY = -Math.abs(Math.sin(localTimeSec * 4.4)) * 2.1;

    const isolateT = smoothstep((progress - 0.52) / 0.30);
    const crowdStepBackPx = (phaseMode === "woodbine" ? 28 : isolateT * 30) * tension;
    const woodbineGlanceProgress = phaseMode === "woodbine" ? 1 : smoothstep((progress - 0.62) / 0.25);
    const woodbineBreathY = Math.sin(localTimeSec * 5.2) * 1.0;

    const blinkClosed =
      (localTimeSec > 1.25 && localTimeSec < 1.38) ||
      (localTimeSec > 3.7 && localTimeSec < 3.82);

    const baseZoom = activeFocus === "woodbine" ? 1.06 : 1.03;

    return {
      frameIndex: tick,
      globalTimeSec,
      localTimeSec,
      progress,
      activeFocus,
      phaseLabel:
        activeFocus === "wyatt"
          ? "Wyatt Callow (18) · Marching to Stage"
          : activeFocus === "whip"
            ? "Whip-Pan · Across Boys' Roped Section"
            : "Woodbine Chance · Isolated by Side Alley",
      voText: SHOT20_VO_TEXT,
      panX,
      whipBlurAmount,
      handheldX,
      handheldY,
      wyattWalkProgress,
      wyattStepY,
      crowdStepBackPx,
      woodbineGlanceProgress,
      woodbineBreathY,
      blinkClosed,
      backPlane: {
        tx: panX * 0.58 + handheldX * 0.5,
        ty: handheldY * 0.4,
        scale: baseZoom,
      },
      midPlane: {
        tx: panX + handheldX,
        ty: handheldY,
        scale: baseZoom,
      },
      ropePlane: {
        tx: panX * 1.24 + handheldX * 1.3,
        ty: handheldY * 1.2,
        scale: baseZoom + 0.02,
      },
    };
  }

  public toSvgTransform(plane: Shot20PlaneTransform): string {
    return `translate(${(343 + plane.tx).toFixed(2)}, ${(193 + plane.ty).toFixed(2)}) scale(${plane.scale.toFixed(4)}) translate(-343, -193)`;
  }
}

export const shot20Controller = new Shot20TimelineController();
