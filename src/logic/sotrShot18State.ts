export type Shot18PhaseId = "auto" | "stage" | "drusilla" | "bowls";

export interface Shot18Settings {
  phaseMode: Shot18PhaseId;
  playbackTick: number;
  windStrength: number;
  flashIntensity: number;
  showCaptions: boolean;
  showDrusilla: boolean;
  showPeacekeepers: boolean;
  showBowlsAndCameras: boolean;
  showForegroundMic: boolean;
  showStageFx: boolean;
  playing: boolean;
}

export const SHOT18_FPS = 60;
export const SHOT18_START_SEC = 85.0;
export const SHOT18_DURATION_SEC = 5.0;
export const SHOT18_TOTAL_TICKS = SHOT18_FPS * SHOT18_DURATION_SEC;
export const SHOT18_VO_TEXT =
  "Drusilla Sickle, the Capitol escort, stood on the stage and pulled four names from the glass bowls.";

export const DEFAULT_SHOT18_SETTINGS: Shot18Settings = {
  phaseMode: "auto",
  playbackTick: 150,
  windStrength: 1.15,
  flashIntensity: 0.9,
  showCaptions: true,
  showDrusilla: true,
  showPeacekeepers: true,
  showBowlsAndCameras: true,
  showForegroundMic: true,
  showStageFx: true,
  playing: true,
};

export interface PlaneTransform25D {
  tx: number;
  ty: number;
  scale: number;
}

export interface Shot18FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  phaseLabel: string;
  voText: string;
  backPlane: PlaneTransform25D;
  stagePlane: PlaneTransform25D;
  fgPlane: PlaneTransform25D;
  drusillaReachDeg: number; // sweeps into crystal bowl then lifts slip cleanly
  slipRevealProgress: number; // 0 inside bowl .. 1 snapped open beside mic
  drusillaHeadTiltDeg: number;
  drusillaTalkMouth: "closed" | "small" | "open" | "wide";
  drusillaBlink: boolean;
  bannerWavePhase: number;
  cameraReelPhase: number;
  paperFlutter: number;
  pkShiftX: number;
  flashPulse: number;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * clamp(t, 0, 1);
}

function smoothstep(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

function phaseTick(mode: Shot18PhaseId, rawTick: number): number {
  const c = clamp(Math.round(rawTick), 0, SHOT18_TOTAL_TICKS - 1);
  if (mode === "stage") return 34;
  if (mode === "drusilla") return 168;
  if (mode === "bowls") return 246;
  return c;
}

/**
 * Pure OOP 60 fps animation controller for Shot 18 (Drusilla Sickle & Four Crystal Bowls).
 */
export class Shot18TimelineController {
  public sanitizeSettings(raw: Partial<Shot18Settings> | null | undefined): Shot18Settings {
    const validModes: Shot18PhaseId[] = ["auto", "stage", "drusilla", "bowls"];
    return {
      phaseMode:
        raw?.phaseMode && validModes.includes(raw.phaseMode)
          ? raw.phaseMode
          : DEFAULT_SHOT18_SETTINGS.phaseMode,
      playbackTick: clamp(
        typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick)
          ? Math.round(raw.playbackTick)
          : DEFAULT_SHOT18_SETTINGS.playbackTick,
        0,
        SHOT18_TOTAL_TICKS - 1
      ),
      windStrength: clamp(
        typeof raw?.windStrength === "number" && Number.isFinite(raw.windStrength)
          ? raw.windStrength
          : DEFAULT_SHOT18_SETTINGS.windStrength,
        0.3,
        1.8
      ),
      flashIntensity: clamp(
        typeof raw?.flashIntensity === "number" && Number.isFinite(raw.flashIntensity)
          ? raw.flashIntensity
          : DEFAULT_SHOT18_SETTINGS.flashIntensity,
        0.1,
        1.8
      ),
      showCaptions: typeof raw?.showCaptions === "boolean" ? raw.showCaptions : true,
      showDrusilla: typeof raw?.showDrusilla === "boolean" ? raw.showDrusilla : true,
      showPeacekeepers: typeof raw?.showPeacekeepers === "boolean" ? raw.showPeacekeepers : true,
      showBowlsAndCameras: typeof raw?.showBowlsAndCameras === "boolean" ? raw.showBowlsAndCameras : true,
      showForegroundMic: typeof raw?.showForegroundMic === "boolean" ? raw.showForegroundMic : true,
      showStageFx: typeof raw?.showStageFx === "boolean" ? raw.showStageFx : true,
      playing: typeof raw?.playing === "boolean" ? raw.playing : true,
    };
  }

  public computeFrame(
    rawTick: number,
    phaseMode: Shot18PhaseId,
    windStrength = 1.15,
    flashIntensity = 0.9
  ): Shot18FrameState {
    const tick = phaseTick(phaseMode, rawTick);
    const progress = tick / (SHOT18_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT18_DURATION_SEC;
    const globalTimeSec = SHOT18_START_SEC + localTimeSec;

    // Low-angle dramatic push-in onto the creaking timber stage
    const push = smoothstep(progress);
    let cx = lerp(343, 343, push);
    let cy = lerp(218, 206, push);
    let zoom = lerp(1.01, 1.14, push);

    if (phaseMode === "stage") {
      cx = 343;
      cy = 200;
      zoom = 1.0;
    } else if (phaseMode === "drusilla") {
      cx = 343;
      cy = 216;
      zoom = 1.28;
    } else if (phaseMode === "bowls") {
      cx = 343;
      cy = 256;
      zoom = 1.18;
    }

    const toPlane = (factor: number): PlaneTransform25D => {
      const z = 1 + (zoom - 1) * factor;
      return {
        tx: 343 - 343 * z - (cx - 343) * factor * z,
        ty: 193 - 193 * z - (cy - 193) * factor * z,
        scale: z,
      };
    };

    const phaseLabel =
      phaseMode === "stage"
        ? "Reaping Stage · Justice Building"
        : phaseMode === "drusilla"
          ? "Drusilla Sickle · Reading Names"
          : phaseMode === "bowls"
            ? "Four Crystal Bowls · Slips"
            : progress < 0.36
              ? "Reaping Stage · Bowl Reach"
              : progress < 0.72
                ? "Drusilla Sickle · Snapping Slip"
                : "Four Names · Capitol Broadcast";

    // Drusilla sweeps gloved arm smoothly into crystal bowl (0..0.44), lifts & snaps open (0.44..1.0)
    let drusillaReachDeg = -18;
    let slipRevealProgress = 0;
    if (progress < 0.44) {
      const p = smoothstep(progress / 0.44);
      drusillaReachDeg = lerp(-16, -68, p);
      slipRevealProgress = 0;
    } else if (progress < 0.68) {
      const p = smoothstep((progress - 0.44) / 0.24);
      drusillaReachDeg = lerp(-68, -28, p);
      slipRevealProgress = p;
    } else {
      const p = smoothstep((progress - 0.68) / 0.32);
      drusillaReachDeg = lerp(-28, -22, p);
      slipRevealProgress = 1;
    }

    const drusillaHeadTiltDeg = Math.sin(localTimeSec * 1.45) * 3.8;
    const talkIdx = Math.floor(localTimeSec * 3.4) % 4;
    const drusillaTalkMouth: Shot18FrameState["drusillaTalkMouth"] =
      slipRevealProgress > 0.35
        ? talkIdx === 0
          ? "open"
          : talkIdx === 2
            ? "wide"
            : "small"
        : "closed";
    const drusillaBlink = localTimeSec > 2.1 && localTimeSec < 2.24;

    const wind = clamp(windStrength, 0.3, 1.8);
    const bannerWavePhase = localTimeSec * (1.8 + 0.5 * wind);
    const cameraReelPhase = localTimeSec * 4.5;
    const paperFlutter = localTimeSec * (2.2 + 0.6 * wind);
    const pkShiftX = smoothstep((progress - 0.2) / 0.5) * 4.5;
    const flashPulse =
      (Math.exp(-Math.pow((localTimeSec - 1.9) * 5.2, 2)) +
        Math.exp(-Math.pow((localTimeSec - 3.7) * 5.2, 2)) * 0.8) *
      clamp(flashIntensity, 0.1, 1.8);

    return {
      frameIndex: tick,
      globalTimeSec,
      localTimeSec,
      progress,
      phaseLabel,
      voText: SHOT18_VO_TEXT,
      backPlane: toPlane(0.62),
      stagePlane: toPlane(1.0),
      fgPlane: toPlane(1.24),
      drusillaReachDeg,
      slipRevealProgress,
      drusillaHeadTiltDeg,
      drusillaTalkMouth,
      drusillaBlink,
      bannerWavePhase,
      cameraReelPhase,
      paperFlutter,
      pkShiftX,
      flashPulse,
    };
  }

  public toSvgTransform(plane: PlaneTransform25D): string {
    return `translate(${plane.tx.toFixed(2)}, ${plane.ty.toFixed(2)}) scale(${plane.scale.toFixed(4)})`;
  }
}

export const shot18Controller = new Shot18TimelineController();
