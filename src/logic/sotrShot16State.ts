export type Shot16PhaseId = "auto" | "porch" | "lenore" | "covey";

export interface Shot16Settings {
  phaseMode: Shot16PhaseId;
  playbackTick: number; // 0 .. SHOT16_TOTAL_TICKS - 1 (60 fps across 5.0s)
  sunbeamIntensity: number; // 0.3 .. 1.8
  rhythmSpeed: number; // 0.5 .. 1.6
  showCaptions: boolean;
  showBandAndLenore: boolean;
  showNeighbors: boolean;
  showRibbonsAndFg: boolean;
  showPorchClutter: boolean;
  showGoldenFx: boolean;
  playing: boolean;
}

export const SHOT16_FPS = 60;
export const SHOT16_START_SEC = 75.0;
export const SHOT16_DURATION_SEC = 5.0;
export const SHOT16_TOTAL_TICKS = SHOT16_FPS * SHOT16_DURATION_SEC; // 300 frames
export const SHOT16_TICK_MS = 1000 / SHOT16_FPS;

export const SHOT16_VO_TEXT =
  "Lenore Dove belonged to a musical group called the Covey. She wore bright patchwork dresses, played music, and spoke out against the Capitol.";

export const DEFAULT_SHOT16_SETTINGS: Shot16Settings = {
  phaseMode: "auto",
  playbackTick: 112,
  sunbeamIntensity: 1.18,
  rhythmSpeed: 1.0,
  showCaptions: true,
  showBandAndLenore: true,
  showNeighbors: true,
  showRibbonsAndFg: true,
  showPorchClutter: true,
  showGoldenFx: true,
  playing: true,
};

export interface PlaneTransform25D {
  tx: number;
  ty: number;
  scale: number;
}

export interface Shot16FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  phaseLabel: string;
  voText: string;
  // Smooth 2.5D medium tracking planes across the Covey wooden porch
  hillsPlane: PlaneTransform25D;
  housePlane: PlaneTransform25D;
  heroPlane: PlaneTransform25D;
  fgPlane: PlaneTransform25D;
  // Musical animation states (smooth, joyful, grounded — zero awkward jerks)
  accordionBellows: number; // 0 (squeezed) .. 1 (expanded)
  accordionTiltDeg: number; // subtle sway matching breath
  lenoreBobY: number; // gentle grounded bounce on wooden porch
  lenoreHeadTiltDeg: number;
  lenoreSinging: "open" | "wide" | "ooh" | "small";
  lenoreBlinkClosed: boolean;
  // Covey guitarists strumming rhythm
  strumLeftArmDeg: number;
  strumRightArmDeg: number;
  strumBlurAlpha: number; // 0..1 string motion blur peak on downstroke
  cousinBobY: number;
  // Smiling neighbors tapping boots & clapping along on dirt path
  clapPhase: number; // 0..1 hands meeting smoothly on beat
  footTapDeg: number; // alternating boot tap angle
  neighborNodDeg: number;
  // Environmental golden-hour motion
  ribbonWavePhase: number; // monotonic phase for colorful hanging ribbons
  flowerSwayRad: number; // gentle breeze across wildflowers & dandelions
  rockingChairDeg: number; // subtle idle creak sway on the porch rocker
  chimneySmokePhase: number;
  lanternGlow: number; // 0.85..1.18 warm flickering oil lamp glow
  gooseBobY: number;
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

function phaseTick(mode: Shot16PhaseId, rawTick: number): number {
  const clamped = clamp(Math.round(rawTick), 0, SHOT16_TOTAL_TICKS - 1);
  if (mode === "porch") return 42; // 75.70s — vibrant wide Covey porch & yard
  if (mode === "lenore") return 154; // 77.57s — close tracking on Lenore Dove & accordion
  if (mode === "covey") return 242; // 79.03s — Covey guitarists, clutter & clapping neighbors
  return clamped;
}

/**
 * Pure OOP 60 fps animation controller for Shot 16 (Covey Wooden Porch, 01:15 - 01:20).
 * Keeps musical rhythm synchronized cleanly across accordion, guitars, claps, and foot taps.
 */
export class Shot16TimelineController {
  public sanitizeSettings(raw: Partial<Shot16Settings> | null | undefined): Shot16Settings {
    const validModes: Shot16PhaseId[] = ["auto", "porch", "lenore", "covey"];
    const mode =
      raw?.phaseMode && validModes.includes(raw.phaseMode)
        ? raw.phaseMode
        : DEFAULT_SHOT16_SETTINGS.phaseMode;

    return {
      phaseMode: mode,
      playbackTick: clamp(
        typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick)
          ? Math.round(raw.playbackTick)
          : DEFAULT_SHOT16_SETTINGS.playbackTick,
        0,
        SHOT16_TOTAL_TICKS - 1
      ),
      sunbeamIntensity: clamp(
        typeof raw?.sunbeamIntensity === "number" && Number.isFinite(raw.sunbeamIntensity)
          ? raw.sunbeamIntensity
          : DEFAULT_SHOT16_SETTINGS.sunbeamIntensity,
        0.3,
        1.8
      ),
      rhythmSpeed: clamp(
        typeof raw?.rhythmSpeed === "number" && Number.isFinite(raw.rhythmSpeed)
          ? raw.rhythmSpeed
          : DEFAULT_SHOT16_SETTINGS.rhythmSpeed,
        0.5,
        1.6
      ),
      showCaptions:
        typeof raw?.showCaptions === "boolean"
          ? raw.showCaptions
          : DEFAULT_SHOT16_SETTINGS.showCaptions,
      showBandAndLenore:
        typeof raw?.showBandAndLenore === "boolean"
          ? raw.showBandAndLenore
          : DEFAULT_SHOT16_SETTINGS.showBandAndLenore,
      showNeighbors:
        typeof raw?.showNeighbors === "boolean"
          ? raw.showNeighbors
          : DEFAULT_SHOT16_SETTINGS.showNeighbors,
      showRibbonsAndFg:
        typeof raw?.showRibbonsAndFg === "boolean"
          ? raw.showRibbonsAndFg
          : DEFAULT_SHOT16_SETTINGS.showRibbonsAndFg,
      showPorchClutter:
        typeof raw?.showPorchClutter === "boolean"
          ? raw.showPorchClutter
          : DEFAULT_SHOT16_SETTINGS.showPorchClutter,
      showGoldenFx:
        typeof raw?.showGoldenFx === "boolean"
          ? raw.showGoldenFx
          : DEFAULT_SHOT16_SETTINGS.showGoldenFx,
      playing:
        typeof raw?.playing === "boolean" ? raw.playing : DEFAULT_SHOT16_SETTINGS.playing,
    };
  }

  public computeFrame(
    rawTick: number,
    phaseMode: Shot16PhaseId,
    sunbeamIntensity = 1.18,
    rhythmSpeed = 1.0
  ): Shot16FrameState {
    const tick = phaseTick(phaseMode, rawTick);
    const progress = tick / (SHOT16_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT16_DURATION_SEC;
    const globalTimeSec = SHOT16_START_SEC + localTimeSec;

    // Gentle warm medium tracking shot gliding left-to-right across the porch
    const track = smoothstep(progress);
    let camCenterX = lerp(318, 366, track);
    let camCenterY = lerp(200, 194, track);
    let camZoom = lerp(1.03, 1.09, track);

    if (phaseMode === "porch") {
      camCenterX = 343;
      camCenterY = 194;
      camZoom = 1.01;
    } else if (phaseMode === "lenore") {
      camCenterX = 336;
      camCenterY = 212;
      camZoom = 1.24;
    } else if (phaseMode === "covey") {
      camCenterX = 412;
      camCenterY = 224;
      camZoom = 1.18;
    }

    const toPlane = (factor: number): PlaneTransform25D => {
      const z = 1 + (camZoom - 1) * factor;
      const dx = (camCenterX - 343) * factor;
      const dy = (camCenterY - 193) * factor;
      return {
        tx: 343 - 343 * z - dx * z,
        ty: 193 - 193 * z - dy * z,
        scale: z,
      };
    };

    const phaseLabel =
      phaseMode === "porch"
        ? "Covey Shack · Golden Porch Wide"
        : phaseMode === "lenore"
          ? "Lenore Dove · Red Accordion"
          : phaseMode === "covey"
            ? "Covey Cousins · Guitars & Neighbors"
            : progress < 0.34
              ? "Covey Porch · Ribbons & Wildflowers"
              : progress < 0.72
                ? "Lenore Dove · Patchwork & Song"
                : "Neighbors · Clapping & Foot-Tapping";

    // Unified musical beat clock (116 BPM folk jig feel = ~1.933 beats/sec)
    const speed = clamp(rhythmSpeed, 0.5, 1.6);
    const beatRad = localTimeSec * Math.PI * 1.933 * speed;
    const halfBeatRad = beatRad * 0.5;

    // Accordion bellows expand/squeeze cleanly with Lenore Dove's breathing phrasing
    const accordionBellows = 0.5 + 0.5 * Math.sin(halfBeatRad * 1.25);
    const accordionTiltDeg = Math.sin(halfBeatRad * 1.25 + 0.4) * 4.5;
    const lenoreBobY = -Math.abs(Math.sin(beatRad)) * 2.8;
    const lenoreHeadTiltDeg = Math.sin(halfBeatRad) * 5.2;

    // Singing mouth cycle mapped gently across phrase beats (no frantic flickering)
    const phraseStep = Math.floor(localTimeSec * 3.8 * speed) % 6;
    const lenoreSinging: Shot16FrameState["lenoreSinging"] =
      phraseStep === 0 || phraseStep === 3
        ? "open"
        : phraseStep === 1
          ? "wide"
          : phraseStep === 4
            ? "ooh"
            : "small";

    const lenoreBlinkClosed =
      (localTimeSec > 1.1 && localTimeSec < 1.24) ||
      (localTimeSec > 3.3 && localTimeSec < 3.44);

    // Guitar strumming synced on the offbeat/beat for both cousins
    const strumA = Math.sin(beatRad * 2.0);
    const strumB = Math.sin(beatRad * 2.0 + 0.55);
    const strumLeftArmDeg = strumA * 11.5;
    const strumRightArmDeg = strumB * 10.5;
    const strumBlurAlpha = clamp(Math.abs(Math.cos(beatRad * 2.0)) * 0.85, 0.15, 0.9);
    const cousinBobY = -Math.abs(Math.sin(beatRad + 0.25)) * 2.0;

    // Neighbors clapping & tapping boots happily on beat
    const clapPhase = clamp(Math.pow(0.5 + 0.5 * Math.sin(beatRad * 2.0 - 0.3), 1.6), 0, 1);
    const footTapDeg = Math.max(0, Math.sin(beatRad * 2.0)) * 12;
    const neighborNodDeg = Math.sin(beatRad) * 4.2;

    // Environmental golden-hour motion
    const ribbonWavePhase = localTimeSec * (1.5 + 0.25 * speed);
    const flowerSwayRad = Math.sin(localTimeSec * 1.65) * 0.08;
    const rockingChairDeg = Math.sin(localTimeSec * 1.35) * 3.2;
    const chimneySmokePhase = localTimeSec * 0.72;
    const lanternGlow =
      (0.92 + 0.08 * Math.sin(localTimeSec * 7.2) + 0.05 * Math.cos(localTimeSec * 11.3)) *
      clamp(sunbeamIntensity, 0.5, 1.5);
    const gooseBobY = -Math.abs(Math.sin(localTimeSec * 2.4)) * 2.2;

    return {
      frameIndex: tick,
      globalTimeSec,
      localTimeSec,
      progress,
      phaseLabel,
      voText: SHOT16_VO_TEXT,
      hillsPlane: toPlane(0.42),
      housePlane: toPlane(0.78),
      heroPlane: toPlane(1.0),
      fgPlane: toPlane(1.24),
      accordionBellows,
      accordionTiltDeg,
      lenoreBobY,
      lenoreHeadTiltDeg,
      lenoreSinging,
      lenoreBlinkClosed,
      strumLeftArmDeg,
      strumRightArmDeg,
      strumBlurAlpha,
      cousinBobY,
      clapPhase,
      footTapDeg,
      neighborNodDeg,
      ribbonWavePhase,
      flowerSwayRad,
      rockingChairDeg,
      chimneySmokePhase,
      lanternGlow,
      gooseBobY,
    };
  }

  public toSvgTransform(plane: PlaneTransform25D): string {
    return `translate(${plane.tx.toFixed(2)}, ${plane.ty.toFixed(2)}) scale(${plane.scale.toFixed(4)})`;
  }
}

export const shot16Controller = new Shot16TimelineController();
