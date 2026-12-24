import { type PlaneTransform2D } from "./sotrShot2State";

export type Shot6PhaseId = "auto" | "establish" | "card" | "flash";

export interface Shot6Settings {
  phaseMode: Shot6PhaseId;
  playbackTick: number; // 0 .. SHOT6_TOTAL_TICKS - 1 (60 fps frames across 5.0s)
  flashIntensity: number; // 0.3 .. 1.6
  spotlightIntensity: number; // 0.4 .. 1.5
  showCaptions: boolean;
  showMics: boolean;
  showCrew: boolean;
  showElites: boolean;
  showFlares: boolean;
  playing: boolean;
}

export const SHOT6_FPS = 60;
export const SHOT6_START_SEC = 25.0;
export const SHOT6_DURATION_SEC = 5.0;
export const SHOT6_TOTAL_TICKS = SHOT6_FPS * SHOT6_DURATION_SEC; // 300 frames
export const SHOT6_TICK_MS = 1000 / SHOT6_FPS;

export const SHOT6_VO_SEGMENTS = [
  {
    startFrame: 0,
    endFrame: 158,
    text: "For the 50th Games, President Snow",
  },
  {
    startFrame: 159,
    endFrame: 299,
    text: "read a special card on live TV.",
  },
] as const;

export const DEFAULT_SHOT6_SETTINGS: Shot6Settings = {
  phaseMode: "auto",
  playbackTick: 150,
  flashIntensity: 1.15,
  spotlightIntensity: 1.05,
  showCaptions: true,
  showMics: true,
  showCrew: true,
  showElites: true,
  showFlares: true,
  playing: true,
};

export interface Shot6FrameState {
  frameIndex: number; // 0 .. 299 (60 fps)
  globalTimeSec: number;
  localTimeSec: number;
  progress: number; // 0 .. 1
  phaseLabel: string;
  voText: string;
  pushAmount: number; // 0 (low-angle hall) .. 1 (tight low-angle Snow portrait)
  cardTurnProgress: number; // 0 (facing down) .. 1 (stiff card crisply turned toward camera)
  cameraTrackX: number; // smooth sideways dolly drift of camera crews tracking Snow
  boomTiltDeg: number; // gentle boom mic adjustment angle
  flashBurst: number; // 0..1 peak incandescent flash-bulb burst
  flashIndex: number; // which strobe emitter is peaking (0..3)
  eliteLeanT: number; // spectator lean-forward & fan whisper oscillation
  bgPlane: PlaneTransform2D; // Gold-trimmed balconies packed with elites
  midPlane: PlaneTransform2D; // Uniformed Capitol cameramen & wheeled tripods
  heroPlane: PlaneTransform2D; // President Snow behind carved dark velvet podium
  fgPlane: PlaneTransform2D; // Brass ribbon microphone grilles & flash flares
}

function clamp01(v: number): number {
  if (!Number.isFinite(v)) return 0;
  return Math.min(1, Math.max(0, v));
}

function clampRange(v: number, min: number, max: number): number {
  if (!Number.isFinite(v)) return min;
  return Math.min(max, Math.max(min, v));
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - clamp01(t), 3);
}

function easeInOutQuad(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

const FLASH_PEAKS = [42, 138, 224] as const;

/**
 * Deterministic 60 fps OOP timeline controller for Shot 6 (00:25 - 00:30):
 * Low-angle push-in on President Snow standing behind a carved dark podium draped in velvet,
 * calmly turning the stiff Quarter Quell card without blinking while stationary camera operators
 * pan their turret lenses, 12 distinct wealthy balcony elites whisper behind fans, and press
 * flash bulbs fire in a crisp rhythmic cadence across the hall.
 */
export class Shot6TimelineController {
  public readonly startSec = SHOT6_START_SEC;
  public readonly durationSec = SHOT6_DURATION_SEC;
  public readonly totalTicks = SHOT6_TOTAL_TICKS;

  public resolveFrameIndex(phaseMode: Shot6PhaseId, rawFrame: number): number {
    if (phaseMode === "establish") return 34;
    if (phaseMode === "card") return 152;
    if (phaseMode === "flash") return 224;
    const mod = Math.floor(rawFrame) % this.totalTicks;
    return mod < 0 ? mod + this.totalTicks : mod;
  }

  public computeFrame(
    rawFrame: number,
    phaseMode: Shot6PhaseId,
    flashIntensity = 1.0,
    spotlightIntensity = 1.0
  ): Shot6FrameState {
    const frameIndex = this.resolveFrameIndex(phaseMode, rawFrame);
    const flashGain = clampRange(flashIntensity, 0.3, 1.6);
    const _spotGain = clampRange(spotlightIntensity, 0.4, 1.5);
    const progress = frameIndex / (this.totalTicks - 1);
    const localTimeSec = Number((progress * this.durationSec).toFixed(2));
    const globalTimeSec = Number((this.startSec + localTimeSec).toFixed(2));

    // Steady low-angle push-in magnifying President Snow's authority
    const pushAmount = easeInOutQuad(progress);

    // Snow calmly turns the stiff cream decree card across frames 72..172
    const cardTurnProgress = easeOutCubic((frameIndex - 72) / 100);

    // Grounded camera operators stay planted (no awkward floor sliding); only lens heads & booms gently pan
    const cameraTrackX = 0;
    const boomTiltDeg = Number((Math.sin(progress * Math.PI * 1.4) * 2.4).toFixed(2));

    // Rhythmic press photographer flash cadence (left press -> right press -> upper-left gallery)
    let flashBurst = 0;
    let flashIndex = 0;
    FLASH_PEAKS.forEach((peak, idx) => {
      const dist = Math.abs(frameIndex - peak);
      const val = Math.exp(-Math.pow(dist / 7.5, 2));
      if (val > flashBurst) {
        flashBurst = val;
        flashIndex = idx;
      }
    });
    if (phaseMode === "flash") {
      flashBurst = Math.max(flashBurst, 0.94);
      flashIndex = 0;
    }
    flashBurst = Number(clamp01(flashBurst * flashGain).toFixed(3));

    const eliteLeanT = Number((progress * Math.PI * 2.0).toFixed(4));

    // 4-plane low-angle push-in parallax (origin anchored slightly low for dramatic tilt!)
    const bgPlane: PlaneTransform2D = {
      scale: Number((1.0 + pushAmount * 0.06).toFixed(4)),
      tx: 0,
      ty: Number((pushAmount * -2 + _spotGain * 0).toFixed(2)),
    };
    const midPlane: PlaneTransform2D = {
      scale: Number((1.0 + pushAmount * 0.14).toFixed(4)),
      tx: 0,
      ty: Number((pushAmount * 3).toFixed(2)),
    };
    const heroPlane: PlaneTransform2D = {
      scale: Number((1.0 + pushAmount * 0.22).toFixed(4)),
      tx: 0,
      ty: Number((pushAmount * 7).toFixed(2)),
    };
    const fgPlane: PlaneTransform2D = {
      scale: Number((1.0 + pushAmount * 0.34).toFixed(4)),
      tx: 0,
      ty: Number((pushAmount * 12).toFixed(2)),
    };

    const phaseLabel =
      frameIndex < 92
        ? "Grand Broadcast Hall"
        : frameIndex < 194
          ? "Turning Special Card"
          : "Live Camera Flashes";

    const voEntry =
      SHOT6_VO_SEGMENTS.find((s) => frameIndex >= s.startFrame && frameIndex <= s.endFrame) ??
      SHOT6_VO_SEGMENTS[0];

    return {
      frameIndex,
      globalTimeSec,
      localTimeSec,
      progress: Number(progress.toFixed(4)),
      phaseLabel,
      voText: voEntry.text,
      pushAmount: Number(pushAmount.toFixed(4)),
      cardTurnProgress: Number(cardTurnProgress.toFixed(4)),
      cameraTrackX,
      boomTiltDeg,
      flashBurst,
      flashIndex,
      eliteLeanT,
      bgPlane,
      midPlane,
      heroPlane,
      fgPlane,
    };
  }

  public toSvgTransform(plane: PlaneTransform2D, cx = 343, cy = 228): string {
    return `translate(${cx + plane.tx}, ${cy + plane.ty}) scale(${plane.scale}) translate(${-cx}, ${-cy})`;
  }

  public sanitizeSettings(raw: Partial<Shot6Settings> | null | undefined): Shot6Settings {
    if (!raw || typeof raw !== "object") return { ...DEFAULT_SHOT6_SETTINGS };
    const phaseMode: Shot6PhaseId =
      raw.phaseMode === "auto" ||
      raw.phaseMode === "establish" ||
      raw.phaseMode === "card" ||
      raw.phaseMode === "flash"
        ? raw.phaseMode
        : DEFAULT_SHOT6_SETTINGS.phaseMode;

    return {
      phaseMode,
      playbackTick: Math.round(
        clampRange(raw.playbackTick ?? DEFAULT_SHOT6_SETTINGS.playbackTick, 0, this.totalTicks - 1)
      ),
      flashIntensity: clampRange(
        raw.flashIntensity ?? DEFAULT_SHOT6_SETTINGS.flashIntensity,
        0.3,
        1.6
      ),
      spotlightIntensity: clampRange(
        raw.spotlightIntensity ?? DEFAULT_SHOT6_SETTINGS.spotlightIntensity,
        0.4,
        1.5
      ),
      showCaptions: typeof raw.showCaptions === "boolean" ? raw.showCaptions : DEFAULT_SHOT6_SETTINGS.showCaptions,
      showMics: typeof raw.showMics === "boolean" ? raw.showMics : DEFAULT_SHOT6_SETTINGS.showMics,
      showCrew: typeof raw.showCrew === "boolean" ? raw.showCrew : DEFAULT_SHOT6_SETTINGS.showCrew,
      showElites: typeof raw.showElites === "boolean" ? raw.showElites : DEFAULT_SHOT6_SETTINGS.showElites,
      showFlares: typeof raw.showFlares === "boolean" ? raw.showFlares : DEFAULT_SHOT6_SETTINGS.showFlares,
      playing: typeof raw.playing === "boolean" ? raw.playing : DEFAULT_SHOT6_SETTINGS.playing,
    };
  }
}

export const shot6Controller = new Shot6TimelineController();
