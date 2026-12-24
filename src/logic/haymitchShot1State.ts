export type HaymitchCameraPhase = "auto" | "impact" | "dolly" | "wide";

export interface HaymitchShot1Settings {
  cameraPhase: HaymitchCameraPhase;
  playbackTick: number; // 0 .. SHOT1_TOTAL_TICKS - 1 (60 fps frames across 5.0s)
  blastIntensity: number; // 0.4 .. 1.6
  waterIntensity: number; // 0.3 .. 1.6
  showCaptions: boolean;
  showDebris: boolean;
  showBatMutts: boolean;
  showCables: boolean;
  playing: boolean;
}

export const SHOT1_FPS = 60;
export const SHOT1_DURATION_SEC = 5.0;
export const SHOT1_TOTAL_TICKS = SHOT1_FPS * SHOT1_DURATION_SEC; // 300 frames
export const SHOT1_TICK_MS = 1000 / SHOT1_FPS; // 16.67ms
const SHOT1_BEAT_COUNT = 30; // Logical discrete story beats mapped across 300 frames

export const SHOT1_VO_SEGMENTS = [
  {
    startTick: 0,
    endTick: 18,
    text: "In the 50th Hunger Games, Haymitch Abernathy did not just fight to live.",
  },
  {
    startTick: 19,
    endTick: 29,
    text: "He tried to break the whole arena.",
  },
] as const;

export const DEFAULT_HAYMITCH_SETTINGS: HaymitchShot1Settings = {
  cameraPhase: "auto",
  playbackTick: 185,
  blastIntensity: 1.15,
  waterIntensity: 1.1,
  showCaptions: true,
  showDebris: true,
  showBatMutts: true,
  showCables: true,
  playing: true,
};

export interface PlaneTransform {
  scale: number;
  tx: number;
  ty: number;
}

export interface Shot1FrameState {
  frameIndex: number; // 0 .. 299 (60 fps)
  tick: number; // 0 .. 29 logical beat index (prevents 60 Hz strobing on discrete FX)
  timeSec: number;
  progress: number; // 0 .. 1
  phaseLabel: string;
  voText: string;
  dollyAmount: number; // 0 (tight) .. 1 (wide)
  shakeX: number;
  shakeY: number;
  blastFlash: number; // 0 .. 1
  ruptureOpen: number; // 0 .. 1
  waterSurge: number; // 0.2 .. 1.4
  cableSwingDeg: number;
  bulbFlickerLeft: number; // 0.25 .. 1
  bulbFlickerMid: number;
  bulbFlickerRight: number;
  headWhipDeg: number;
  cloakBillowStep: 0 | 1 | 2 | 3;
  eyeState: "squint" | "wide" | "angry";
  mouthShape: "closed" | "open" | "wide" | "ooh";
  axeTiltDeg: number;
  gripWhiteKnuckle: number; // 0 .. 1
  bodyLeanDeg: number;
  bodyBounceY: number;
  bgPlane: PlaneTransform;
  tankPlane: PlaneTransform;
  heroPlane: PlaneTransform;
  fgPlane: PlaneTransform;
}

function clamp01(v: number): number {
  if (!Number.isFinite(v)) return 0;
  return Math.min(1, Math.max(0, v));
}

function clampRange(v: number, min: number, max: number): number {
  if (!Number.isFinite(v)) return min;
  return Math.min(max, Math.max(min, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * clamp01(t);
}

export function resolvePhaseTick(
  cameraPhase: HaymitchCameraPhase,
  rawTick: number
): number {
  if (cameraPhase === "impact") return 41;
  if (cameraPhase === "dolly") return 155;
  if (cameraPhase === "wide") return 268;
  const mod = Math.floor(rawTick) % SHOT1_TOTAL_TICKS;
  return mod < 0 ? mod + SHOT1_TOTAL_TICKS : mod;
}

/**
 * Pure deterministic 60 fps solver for Shot 1 ("Sub-A Tunnel Detonation", 00:00 - 00:05).
 * Produces smooth 300-frame multi-plane 2.5D parallax camera coordinates, shockwave timing,
 * cable swings, and Haymitch's reaction keyframes while preserving discrete beat cadences.
 */
export function computeShot1State(
  rawTick: number,
  cameraPhase: HaymitchCameraPhase,
  blastIntensity = 1.0,
  waterIntensity = 1.0
): Shot1FrameState {
  const frameIndex = resolvePhaseTick(cameraPhase, rawTick);
  const progress = frameIndex / (SHOT1_TOTAL_TICKS - 1);
  const timeSec = Number((progress * SHOT1_DURATION_SEC).toFixed(2));
  const beatT = progress * (SHOT1_BEAT_COUNT - 1);
  const tick = Math.min(SHOT1_BEAT_COUNT - 1, Math.floor(beatT));

  // Smooth dolly-back curve: tight on Haymitch & glowing seam -> explosive pullback -> full wide tableau
  const rawDolly =
    beatT <= 2
      ? 0
      : beatT <= 22
        ? clamp01((beatT - 2) / 20)
        : 1;
  const dollyAmount = 1 - Math.pow(1 - rawDolly, 1.9);

  // Smooth detonation flash spike peaking around beat 3 then decaying into secondary pulses
  const detonationSpike =
    beatT < 1.6
      ? 0
      : beatT < 3.0
        ? clamp01((beatT - 1.6) / 1.4)
        : beatT < 7.2
          ? clamp01(1.0 - (beatT - 3.0) / 4.2)
          : 0;
  const afterPulse = beatT > 6 ? 0.14 + 0.12 * Math.abs(Math.sin(beatT * 1.37)) : 0.08;
  const blastFlash = clamp01((detonationSpike + afterPulse * (beatT >= 2 ? 1 : 0.4)) * blastIntensity);

  // Smooth damped camera impact shake around center (343, 193)
  const shakeEnv =
    beatT >= 2 && beatT <= 8.5
      ? 1.0 - (beatT - 2) / 6.5
      : beatT >= 14 && beatT <= 16.5
        ? 0.38
        : 0.12;
  const shakeX = Number(
    (Math.sin(beatT * 5.2 + 0.3) * 8.5 * shakeEnv * blastIntensity).toFixed(2)
  );
  const shakeY = Number(
    (Math.cos(beatT * 6.4 + 1.1) * 5.8 * shakeEnv * blastIntensity).toFixed(2)
  );

  // Tank rupture tears wide immediately at beat 2
  const ruptureOpen = beatT < 2 ? 0.18 : clamp01(0.45 + (beatT - 2) * 0.09);

  // Water bursts outward from the split steel shell right after the shockwave
  const waterBase =
    beatT < 2
      ? 0.2
      : beatT < 5
        ? 0.72 + (beatT - 2) * 0.16
        : 1.05 + 0.14 * Math.sin(beatT * 1.7);
  const waterSurge = Number(clampRange(waterBase * waterIntensity, 0.18, 1.6).toFixed(3));

  // Heavy overhead snapped cables swing smoothly away from the blast
  const swingDecay = 1 - progress * 0.32;
  const blastKick =
    beatT >= 1.8 && beatT <= 7
      ? -14 * Math.sin(clamp01((beatT - 1.8) / 5.2) * Math.PI)
      : 0;
  const cableSwingDeg = Number(
    (Math.sin(beatT * 0.92 + 0.5) * 26 * swingDecay + blastKick).toFixed(2)
  );

  // Industrial caged bulbs strobe at logical beat cadence (never strobing at 60 Hz)
  const bulbFlickerLeft =
    tick === 3 || tick === 9 || tick === 17 || tick === 24 ? 0.32 : tick % 5 === 0 ? 0.72 : 1.0;
  const bulbFlickerMid =
    tick === 2 || tick === 4 || tick === 11 || tick === 20 ? 0.24 : tick % 4 === 1 ? 0.68 : 0.96;
  const bulbFlickerRight =
    tick === 5 || tick === 13 || tick === 22 ? 0.38 : tick % 6 === 2 ? 0.76 : 0.98;

  // Smooth continuous Haymitch acting: braces -> whips head left -> fights blast wind
  const headWhipDeg = Number(
    (beatT < 2
      ? lerp(6, -12, beatT / 2)
      : beatT <= 7
        ? -22 + Math.sin(beatT * 2.4) * 2.2
        : beatT <= 18
          ? lerp(-20, -16, (beatT - 7) / 11) + Math.sin(beatT * 1.9) * 2.5
          : -14 + Math.sin(beatT * 1.6) * 2.0
    ).toFixed(2)
  );
  const cloakBillowStep = ((tick * 3 + (tick >= 2 ? 1 : 0)) % 4) as 0 | 1 | 2 | 3;
  const eyeState: Shot1FrameState["eyeState"] =
    tick < 2 ? "wide" : tick <= 8 ? "squint" : tick % 6 === 0 ? "angry" : "squint";
  const mouthShape: Shot1FrameState["mouthShape"] =
    tick < 2 ? "ooh" : tick <= 7 ? "wide" : tick % 4 === 0 ? "open" : "closed";
  const axeTiltDeg = Number(
    (beatT < 2
      ? lerp(-8, -22, beatT / 2)
      : beatT <= 6
        ? -24 + Math.sin(beatT * 3.1) * 1.8
        : -15 + Math.sin(beatT * 1.8) * 3.8
    ).toFixed(2)
  );
  const gripWhiteKnuckle = beatT < 2 ? 0.5 : 1.0;
  const bodyLeanDeg = Number(
    (beatT < 2
      ? lerp(-2, -10, beatT / 2)
      : beatT <= 7
        ? -11 + Math.sin(beatT * 2.6) * 1.2
        : -7 + Math.sin(beatT * 1.5) * 1.6
    ).toFixed(2)
  );
  const bodyBounceY = Number(
    (beatT >= 2 && beatT <= 6
      ? Math.sin(beatT * Math.PI) * -2.2
      : Math.sin(beatT * Math.PI * 0.9) * -1.0
    ).toFixed(2)
  );

  // 4-plane differential parallax transforms anchored to stage center (343, 193)
  const bgScale = Number((1.11 - dollyAmount * 0.11).toFixed(4));
  const tankScale = Number((1.22 - dollyAmount * 0.22).toFixed(4));
  const heroScale = Number((1.30 - dollyAmount * 0.30).toFixed(4));
  const fgScale = Number((1.42 - dollyAmount * 0.42).toFixed(4));

  const bgPlane: PlaneTransform = {
    scale: bgScale,
    tx: Number((shakeX * 0.45).toFixed(2)),
    ty: Number((shakeY * 0.45).toFixed(2)),
  };
  const tankPlane: PlaneTransform = {
    scale: tankScale,
    tx: Number((shakeX * 0.78 - (1 - dollyAmount) * 10).toFixed(2)),
    ty: Number((shakeY * 0.72 + (1 - dollyAmount) * 4).toFixed(2)),
  };
  const heroPlane: PlaneTransform = {
    scale: heroScale,
    tx: Number((shakeX * 1.05 + (1 - dollyAmount) * 28).toFixed(2)),
    ty: Number((shakeY * 0.95 - (1 - dollyAmount) * 6).toFixed(2)),
  };
  const fgPlane: PlaneTransform = {
    scale: fgScale,
    tx: Number((shakeX * 1.38 + (1 - dollyAmount) * 12).toFixed(2)),
    ty: Number((shakeY * 1.25).toFixed(2)),
  };

  const phaseLabel =
    tick < 2
      ? "Fuse Ignition"
      : tick <= 8
        ? "Tank Detonation"
        : tick <= 21
          ? "2.5D Dolly-Back"
          : "Full Rupture";

  const voEntry =
    SHOT1_VO_SEGMENTS.find((s) => tick >= s.startTick && tick <= s.endTick) ??
    SHOT1_VO_SEGMENTS[0];

  return {
    frameIndex,
    tick,
    timeSec,
    progress: Number(progress.toFixed(4)),
    phaseLabel,
    voText: voEntry.text,
    dollyAmount: Number(dollyAmount.toFixed(4)),
    shakeX,
    shakeY,
    blastFlash: Number(blastFlash.toFixed(3)),
    ruptureOpen: Number(ruptureOpen.toFixed(3)),
    waterSurge,
    cableSwingDeg,
    bulbFlickerLeft,
    bulbFlickerMid,
    bulbFlickerRight,
    headWhipDeg,
    cloakBillowStep,
    eyeState,
    mouthShape,
    axeTiltDeg,
    gripWhiteKnuckle,
    bodyLeanDeg,
    bodyBounceY,
    bgPlane,
    tankPlane,
    heroPlane,
    fgPlane,
  };
}

export function planeTransformCss(plane: PlaneTransform, cx = 343, cy = 193): string {
  return `translate(${cx + plane.tx}, ${cy + plane.ty}) scale(${plane.scale}) translate(${-cx}, ${-cy})`;
}

export function sanitizeHaymitchSettings(
  raw: Partial<HaymitchShot1Settings> | null | undefined
): HaymitchShot1Settings {
  if (!raw || typeof raw !== "object") {
    return { ...DEFAULT_HAYMITCH_SETTINGS };
  }
  const cameraPhase: HaymitchCameraPhase =
    raw.cameraPhase === "auto" ||
    raw.cameraPhase === "impact" ||
    raw.cameraPhase === "dolly" ||
    raw.cameraPhase === "wide"
      ? raw.cameraPhase
      : DEFAULT_HAYMITCH_SETTINGS.cameraPhase;

  return {
    cameraPhase,
    playbackTick: Math.round(
      clampRange(raw.playbackTick ?? DEFAULT_HAYMITCH_SETTINGS.playbackTick, 0, SHOT1_TOTAL_TICKS - 1)
    ),
    blastIntensity: clampRange(
      raw.blastIntensity ?? DEFAULT_HAYMITCH_SETTINGS.blastIntensity,
      0.4,
      1.6
    ),
    waterIntensity: clampRange(
      raw.waterIntensity ?? DEFAULT_HAYMITCH_SETTINGS.waterIntensity,
      0.3,
      1.6
    ),
    showCaptions:
      typeof raw.showCaptions === "boolean"
        ? raw.showCaptions
        : DEFAULT_HAYMITCH_SETTINGS.showCaptions,
    showDebris:
      typeof raw.showDebris === "boolean"
        ? raw.showDebris
        : DEFAULT_HAYMITCH_SETTINGS.showDebris,
    showBatMutts:
      typeof raw.showBatMutts === "boolean"
        ? raw.showBatMutts
        : DEFAULT_HAYMITCH_SETTINGS.showBatMutts,
    showCables:
      typeof raw.showCables === "boolean"
        ? raw.showCables
        : DEFAULT_HAYMITCH_SETTINGS.showCables,
    playing:
      typeof raw.playing === "boolean"
        ? raw.playing
        : DEFAULT_HAYMITCH_SETTINGS.playing,
  };
}
