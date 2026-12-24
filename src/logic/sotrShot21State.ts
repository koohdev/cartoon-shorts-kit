export type Shot21PhaseId = "auto" | "vault" | "sprint";

export interface Shot21Settings {
  phaseMode: Shot21PhaseId;
  playbackTick: number;
  shakeLevel: number;
  showCaptions: boolean;
  showWoodbine: boolean;
  showCrowd: boolean;
  showPeacekeepers: boolean;
  showRopeAndMud: boolean;
  playing: boolean;
}

export const SHOT21_FPS = 60;
export const SHOT21_START_SEC = 100.0;
export const SHOT21_DURATION_SEC = 5.0;
export const SHOT21_TOTAL_TICKS = SHOT21_FPS * SHOT21_DURATION_SEC;
export const SHOT21_VO_TEXT =
  "Woodbine did not walk to the stage. He turned and ran for a side alley.";

export const DEFAULT_SHOT21_SETTINGS: Shot21Settings = {
  phaseMode: "auto",
  playbackTick: 168,
  shakeLevel: 1.0,
  showCaptions: true,
  showWoodbine: true,
  showCrowd: true,
  showPeacekeepers: true,
  showRopeAndMud: true,
  playing: true,
};

export interface Shot21PlaneTransform {
  tx: number;
  ty: number;
  scale: number;
}

export interface Shot21FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  activeFocus: "vault" | "sprint";
  phaseLabel: string;
  voText: string;
  shakeX: number;
  shakeY: number;
  woodbineX: number;
  woodbineY: number;
  woodbineTiltDeg: number;
  stridePhase: number;
  ropeSwingDeg: number;
  mudIntensity: number;
  pkAdvanceX: number;
  backPlane: Shot21PlaneTransform;
  midPlane: Shot21PlaneTransform;
  fgPlane: Shot21PlaneTransform;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

export class Shot21TimelineController {
  public sanitizeSettings(raw: Partial<Shot21Settings> | null | undefined): Shot21Settings {
    const validModes: Shot21PhaseId[] = ["auto", "vault", "sprint"];
    return {
      phaseMode:
        raw?.phaseMode && validModes.includes(raw.phaseMode)
          ? raw.phaseMode
          : DEFAULT_SHOT21_SETTINGS.phaseMode,
      playbackTick: clamp(
        typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick)
          ? Math.round(raw.playbackTick)
          : DEFAULT_SHOT21_SETTINGS.playbackTick,
        0,
        SHOT21_TOTAL_TICKS - 1
      ),
      shakeLevel: clamp(
        typeof raw?.shakeLevel === "number" && Number.isFinite(raw.shakeLevel)
          ? raw.shakeLevel
          : DEFAULT_SHOT21_SETTINGS.shakeLevel,
        0.3,
        1.6
      ),
      showCaptions: typeof raw?.showCaptions === "boolean" ? raw.showCaptions : true,
      showWoodbine: typeof raw?.showWoodbine === "boolean" ? raw.showWoodbine : true,
      showCrowd: typeof raw?.showCrowd === "boolean" ? raw.showCrowd : true,
      showPeacekeepers: typeof raw?.showPeacekeepers === "boolean" ? raw.showPeacekeepers : true,
      showRopeAndMud: typeof raw?.showRopeAndMud === "boolean" ? raw.showRopeAndMud : true,
      playing: typeof raw?.playing === "boolean" ? raw.playing : true,
    };
  }

  public computeFrame(
    rawTick: number,
    phaseMode: Shot21PhaseId,
    shakeLevel = 1.0
  ): Shot21FrameState {
    const tick =
      phaseMode === "vault"
        ? 62
        : phaseMode === "sprint"
          ? 222
          : clamp(Math.round(rawTick), 0, SHOT21_TOTAL_TICKS - 1);
    const progress = tick / (SHOT21_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT21_DURATION_SEC;
    const globalTimeSec = SHOT21_START_SEC + localTimeSec;
    const shake = clamp(shakeLevel, 0.3, 1.6);

    const activeFocus: "vault" | "sprint" =
      phaseMode === "vault"
        ? "vault"
        : phaseMode === "sprint"
          ? "sprint"
          : progress < 0.42
            ? "vault"
            : "sprint";

    // Woodbine bolts left-to-right-back toward the shadowed side alley (x=462 -> x=242)
    const runT = smoothstep(progress);
    const woodbineX = 432 - runT * 168;
    const vaultArc = progress < 0.42 ? Math.sin((progress / 0.42) * Math.PI) * 34 : 0;
    const woodbineY = 294 - vaultArc - runT * 12;
    const stridePhase = localTimeSec * 12.0;
    const woodbineTiltDeg = activeFocus === "vault" ? -16 : -20;

    // Restrained kinetic shaky-cam chase vibration
    const shakeX = (Math.sin(localTimeSec * 13.0) * 2.1 + Math.cos(localTimeSec * 7.2) * 1.1) * shake;
    const shakeY = (Math.cos(localTimeSec * 11.4) * 1.7 + Math.sin(localTimeSec * 5.8) * 0.9) * shake;

    const ropeSwingDeg = 22 * Math.sin(localTimeSec * 4.6) * (1 - progress * 0.35);
    const mudIntensity = clamp(0.55 + Math.abs(Math.sin(stridePhase)) * 0.45, 0.35, 1.0);
    const pkAdvanceX = runT * 74;

    const panX = 18 - runT * 42;
    const zoom = 1.05 + runT * 0.04;

    return {
      frameIndex: tick,
      globalTimeSec,
      localTimeSec,
      progress,
      activeFocus,
      phaseLabel:
        activeFocus === "vault"
          ? "Vaulting the Hemp Barricade"
          : "Sprinting Toward the Narrow Side Alley",
      voText: SHOT21_VO_TEXT,
      shakeX,
      shakeY,
      woodbineX,
      woodbineY,
      woodbineTiltDeg,
      stridePhase,
      ropeSwingDeg,
      mudIntensity,
      pkAdvanceX,
      backPlane: { tx: panX * 0.52 + shakeX * 0.45, ty: shakeY * 0.45, scale: zoom },
      midPlane: { tx: panX + shakeX, ty: shakeY, scale: zoom },
      fgPlane: { tx: panX * 1.28 + shakeX * 1.35, ty: shakeY * 1.2, scale: zoom + 0.03 },
    };
  }

  public toSvgTransform(plane: Shot21PlaneTransform): string {
    return `translate(${(343 + plane.tx).toFixed(2)}, ${(193 + plane.ty).toFixed(2)}) scale(${plane.scale.toFixed(4)}) translate(-343, -193)`;
  }
}

export const shot21Controller = new Shot21TimelineController();
