export type Shot13PhaseId = "auto" | "still" | "bench" | "door";

export interface Shot13Settings {
  phaseMode: Shot13PhaseId;
  playbackTick: number; // 0 .. SHOT13_TOTAL_TICKS - 1 (60 fps across 5.0s)
  steamDensity: number; // 0.3 .. 1.8
  lanternWarmth: number; // 0.4 .. 1.8
  showCaptions: boolean;
  showCastAndSatchel: boolean;
  showStillAndBarrels: boolean;
  showAlleyAndMiners: boolean;
  showForegroundWeeds: boolean;
  showStillShaderFx: boolean;
  playing: boolean;
}

export const SHOT13_FPS = 60;
export const SHOT13_START_SEC = 60.0;
export const SHOT13_DURATION_SEC = 5.0;
export const SHOT13_TOTAL_TICKS = SHOT13_FPS * SHOT13_DURATION_SEC; // 300 frames
export const SHOT13_TICK_MS = 1000 / SHOT13_FPS;

export const SHOT13_VO_TEXT =
  "Haymitch worked hard to feed his family. He worked for Hattie Meeny, the local liquor maker in District 12.";

export const DEFAULT_SHOT13_SETTINGS: Shot13Settings = {
  phaseMode: "auto",
  playbackTick: 72,
  steamDensity: 1.15,
  lanternWarmth: 1.15,
  showCaptions: true,
  showCastAndSatchel: true,
  showStillAndBarrels: true,
  showAlleyAndMiners: true,
  showForegroundWeeds: true,
  showStillShaderFx: true,
  playing: true,
};

export interface PlaneTransform25D {
  tx: number;
  ty: number;
  scale: number;
}

export interface Shot13FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  phaseLabel: string;
  voText: string;
  alleyPlane: PlaneTransform25D;
  shedPlane: PlaneTransform25D;
  heroPlane: PlaneTransform25D;
  fgPlane: PlaneTransform25D;
  steamPhase: number;
  fireFlicker: number;
  lanternSwingDeg: number;
  lanternFlicker: number;
  weedSwayDeg: number;
  malletStrike: number;
  corkImpactBurst: number;
  corkSeatDepth: number;
  hattieBreathY: number;
  hattieBlinkClosed: boolean;
  haymitchStage: "pack" | "sling" | "exit";
  packCycle: number;
  slingProgress: number;
  exitProgress: number;
  haymitchStridePhase: number;
  clinkPulse: number;
  haymitchBlinkClosed: boolean;
  minerAPos: number;
  minerBPos: number;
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

function phaseTick(mode: Shot13PhaseId, rawTick: number): number {
  const clamped = clamp(Math.round(rawTick), 0, SHOT13_TOTAL_TICKS - 1);
  if (mode === "still") return 34;
  if (mode === "bench") return 118;
  if (mode === "door") return 244;
  return clamped;
}

/**
 * Pure OOP 60 fps timeline & tracking camera controller for Shot 13:
 * Hattie Meeny's hidden District 12 liquor back-shed (01:00 - 01:05).
 */
export class Shot13TimelineController {
  public sanitizeSettings(raw: Partial<Shot13Settings> | null | undefined): Shot13Settings {
    const validModes: Shot13PhaseId[] = ["auto", "still", "bench", "door"];
    const mode =
      raw?.phaseMode && validModes.includes(raw.phaseMode)
        ? raw.phaseMode
        : DEFAULT_SHOT13_SETTINGS.phaseMode;
    return {
      phaseMode: mode,
      playbackTick: clamp(
        typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick)
          ? Math.round(raw.playbackTick)
          : DEFAULT_SHOT13_SETTINGS.playbackTick,
        0,
        SHOT13_TOTAL_TICKS - 1
      ),
      steamDensity: clamp(
        typeof raw?.steamDensity === "number" && Number.isFinite(raw.steamDensity)
          ? raw.steamDensity
          : DEFAULT_SHOT13_SETTINGS.steamDensity,
        0.3,
        1.8
      ),
      lanternWarmth: clamp(
        typeof raw?.lanternWarmth === "number" && Number.isFinite(raw.lanternWarmth)
          ? raw.lanternWarmth
          : DEFAULT_SHOT13_SETTINGS.lanternWarmth,
        0.4,
        1.8
      ),
      showCaptions:
        typeof raw?.showCaptions === "boolean"
          ? raw.showCaptions
          : DEFAULT_SHOT13_SETTINGS.showCaptions,
      showCastAndSatchel:
        typeof raw?.showCastAndSatchel === "boolean"
          ? raw.showCastAndSatchel
          : DEFAULT_SHOT13_SETTINGS.showCastAndSatchel,
      showStillAndBarrels:
        typeof raw?.showStillAndBarrels === "boolean"
          ? raw.showStillAndBarrels
          : DEFAULT_SHOT13_SETTINGS.showStillAndBarrels,
      showAlleyAndMiners:
        typeof raw?.showAlleyAndMiners === "boolean"
          ? raw.showAlleyAndMiners
          : DEFAULT_SHOT13_SETTINGS.showAlleyAndMiners,
      showForegroundWeeds:
        typeof raw?.showForegroundWeeds === "boolean"
          ? raw.showForegroundWeeds
          : DEFAULT_SHOT13_SETTINGS.showForegroundWeeds,
      showStillShaderFx:
        typeof raw?.showStillShaderFx === "boolean"
          ? raw.showStillShaderFx
          : DEFAULT_SHOT13_SETTINGS.showStillShaderFx,
      playing:
        typeof raw?.playing === "boolean" ? raw.playing : DEFAULT_SHOT13_SETTINGS.playing,
    };
  }

  public computeFrame(
    rawTick: number,
    phaseMode: Shot13PhaseId,
    steamDensity = 1.15,
    lanternWarmth = 1.15
  ): Shot13FrameState {
    const tick = phaseTick(phaseMode, rawTick);
    const progress = tick / (SHOT13_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT13_DURATION_SEC;
    const globalTimeSec = SHOT13_START_SEC + localTimeSec;

    const track = smoothstep(progress);
    let camCenterX = lerp(322, 368, track);
    let camCenterY = lerp(202, 198, track);
    let camZoom = lerp(1.03, 1.07, Math.sin(track * Math.PI) * 0.6 + track * 0.4);

    if (phaseMode === "still") {
      camCenterX = 216;
      camCenterY = 206;
      camZoom = 1.24;
    } else if (phaseMode === "bench") {
      camCenterX = 336;
      camCenterY = 228;
      camZoom = 1.28;
    } else if (phaseMode === "door") {
      camCenterX = 468;
      camCenterY = 214;
      camZoom = 1.24;
    }

    const driftX = Math.sin(localTimeSec * 2.1) * 1.2;
    const driftY = Math.cos(localTimeSec * 1.7) * 0.8;

    const toPlane = (factor: number): PlaneTransform25D => {
      const z = 1 + (camZoom - 1) * factor;
      const dx = (camCenterX - 343) * factor + driftX * factor;
      const dy = (camCenterY - 193) * factor + driftY * factor;
      return {
        tx: Number((343 - 343 * z - dx * z).toFixed(2)),
        ty: Number((193 - 193 * z - dy * z).toFixed(2)),
        scale: Number(z.toFixed(4)),
      };
    };

    const haymitchStage: "pack" | "sling" | "exit" =
      progress < 0.50 ? "pack" : progress < 0.64 ? "sling" : "exit";

    const packCycle = clamp((progress % 0.25) / 0.25, 0, 1);
    const slingProgress = smoothstep((progress - 0.50) / 0.14);
    const exitProgress = smoothstep((progress - 0.64) / 0.34);

    const hammerPhase = (localTimeSec * 1.15) % 1;
    let malletStrike = 0;
    if (hammerPhase < 0.42) {
      malletStrike = smoothstep(1 - hammerPhase / 0.42) * 0.15;
    } else if (hammerPhase < 0.60) {
      malletStrike = smoothstep((hammerPhase - 0.42) / 0.18);
    } else if (hammerPhase < 0.72) {
      malletStrike = 1.0 - smoothstep((hammerPhase - 0.60) / 0.12) * 0.22;
    } else {
      malletStrike = (1.0 - smoothstep((hammerPhase - 0.72) / 0.28)) * 0.78;
    }
    const corkImpactBurst =
      hammerPhase >= 0.56 && hammerPhase <= 0.74
        ? Math.sin(((hammerPhase - 0.56) / 0.18) * Math.PI)
        : 0;
    const corkSeatDepth = clamp((localTimeSec * 1.15) / 3.2, 0.18, 1.0);

    const clinkWave =
      Math.max(0, Math.sin(localTimeSec * Math.PI * 2.4)) * (haymitchStage === "exit" ? 0.92 : 0.75);
    const clinkPulse = Math.pow(clinkWave, 4.0);

    const fireFlicker =
      0.88 +
      0.11 * Math.sin(localTimeSec * 12.6) +
      0.07 * Math.cos(localTimeSec * 19.3);
    const lanternFlicker =
      (0.92 +
        0.06 * Math.sin(localTimeSec * 7.8) +
        0.04 * Math.cos(localTimeSec * 14.1)) *
      lanternWarmth;

    const phaseLabel =
      phaseMode === "still"
        ? "Copper Still · Steaming Coils"
        : phaseMode === "bench"
          ? "Workbench · Corking Clear Jugs"
          : phaseMode === "door"
            ? "Side Door · Slipping Into Alley"
            : haymitchStage === "pack"
              ? "Back-Shed · Corking & Packing"
              : haymitchStage === "sling"
                ? "Satchel · Heavy Clinking Load"
                : "Side Door · Into Misty Alley";

    return {
      frameIndex: tick,
      globalTimeSec,
      localTimeSec,
      progress,
      phaseLabel,
      voText: SHOT13_VO_TEXT,
      alleyPlane: toPlane(0.58),
      shedPlane: toPlane(0.84),
      heroPlane: toPlane(1.0),
      fgPlane: toPlane(1.22),
      steamPhase: localTimeSec * (0.9 + steamDensity * 0.35),
      fireFlicker,
      lanternSwingDeg: Math.sin(localTimeSec * Math.PI * 0.85) * 4.2,
      lanternFlicker,
      weedSwayDeg: Math.sin(localTimeSec * 2.2) * 5.8 + Math.cos(localTimeSec * 3.7) * 1.9,
      malletStrike: Number(clamp(malletStrike, 0, 1).toFixed(3)),
      corkImpactBurst: Number(clamp(corkImpactBurst, 0, 1).toFixed(3)),
      corkSeatDepth: Number(corkSeatDepth.toFixed(3)),
      hattieBreathY: Number((Math.sin(localTimeSec * Math.PI * 1.6) * 1.25).toFixed(2)),
      hattieBlinkClosed:
        (localTimeSec > 1.1 && localTimeSec < 1.26) ||
        (localTimeSec > 3.6 && localTimeSec < 3.75),
      haymitchStage,
      packCycle: Number(packCycle.toFixed(3)),
      slingProgress: Number(slingProgress.toFixed(3)),
      exitProgress: Number(exitProgress.toFixed(3)),
      haymitchStridePhase: localTimeSec * Math.PI * 3.8,
      clinkPulse: Number(clinkPulse.toFixed(3)),
      haymitchBlinkClosed:
        (localTimeSec > 0.6 && localTimeSec < 0.74) ||
        (localTimeSec > 2.95 && localTimeSec < 3.10),
      minerAPos: clamp((progress * 0.85 + 0.14) % 1.0, 0, 1),
      minerBPos: clamp((1.0 - progress * 0.72 + 0.08) % 1.0, 0, 1),
    };
  }

  public toSvgTransform(plane: PlaneTransform25D): string {
    return `translate(${plane.tx.toFixed(2)}, ${plane.ty.toFixed(2)}) scale(${plane.scale.toFixed(4)})`;
  }
}

export const shot13Controller = new Shot13TimelineController();
