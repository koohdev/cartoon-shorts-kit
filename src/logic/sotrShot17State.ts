export type Shot17PhaseId = "auto" | "street" | "gumdrops" | "crowd";

export interface Shot17Settings {
  phaseMode: Shot17PhaseId;
  playbackTick: number; // 0 .. SHOT17_TOTAL_TICKS - 1 (60 fps across 5.0s)
  dustIntensity: number; // 0.2 .. 1.8
  overcastDepth: number; // 0.3 .. 1.8
  showCaptions: boolean;
  showHeroes: boolean;
  showCrowd: boolean;
  showForegroundPassers: boolean;
  showStreetClutter: boolean;
  showDustFx: boolean;
  playing: boolean;
}

export const SHOT17_FPS = 60;
export const SHOT17_START_SEC = 80.0;
export const SHOT17_DURATION_SEC = 5.0;
export const SHOT17_TOTAL_TICKS = SHOT17_FPS * SHOT17_DURATION_SEC; // 300 frames
export const SHOT17_TICK_MS = 1000 / SHOT17_FPS;

export const SHOT17_VO_TEXT =
  "Haymitch loved her more than anything. That morning, he walked to the square with everyone else.";

export const DEFAULT_SHOT17_SETTINGS: Shot17Settings = {
  phaseMode: "auto",
  playbackTick: 140,
  dustIntensity: 1.05,
  overcastDepth: 1.1,
  showCaptions: true,
  showHeroes: true,
  showCrowd: true,
  showForegroundPassers: true,
  showStreetClutter: true,
  showDustFx: true,
  playing: true,
};

export interface PlaneTransform25D {
  tx: number;
  ty: number;
  scale: number;
}

export interface Shot17FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  phaseLabel: string;
  voText: string;
  // Smooth bittersweet 2.5D street tracking planes
  skyPlane: PlaneTransform25D;
  streetPlane: PlaneTransform25D;
  heroPlane: PlaneTransform25D;
  fgPlane: PlaneTransform25D;
  // Intimate gumdrop bag handoff choreography (0..1)
  handoffProgress: number; // 0 = Haymitch holds, 0.5 = fingers meet, 1 = Lenore tucks away
  bagOffsetX: number; // relative to midpoint between heroes
  bagOffsetY: number;
  bagScale: number;
  haymitchArmReach: number; // degrees extending bag gently
  lenoreArmReach: number; // degrees reaching out & tucking bag away
  heroesWalkBobY: number; // smooth slow grounded stroll bob
  heroesBlinkClosed: boolean;
  // Dense solemn crowd marching steadily toward the distant square
  crowdMarchPhase: number; // monotonic walk cycle phase
  crowdAdvanceOffset: number; // subtle forward progression toward square
  // Atmospheric & street details
  dustPhase: number; // monotonic drifting grey road dust
  smokeDrift: number; // chimney smoke rolling gently
  laundrySwayDeg: number; // clothesline garments swaying in breeze
  bannerWavePhase: number; // distant square Quarter Quell banners
  passerLeftX: number; // foreground left passing silhouette shoulder
  passerRightX: number; // foreground right passing silhouette shoulder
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

function phaseTick(mode: Shot17PhaseId, rawTick: number): number {
  const clamped = clamp(Math.round(rawTick), 0, SHOT17_TOTAL_TICKS - 1);
  if (mode === "street") return 38; // 80.63s — wide 2.5D Seam street canyon receding to square
  if (mode === "gumdrops") return 148; // 82.47s — tender close moment handing gumdrop bag
  if (mode === "crowd") return 246; // 84.10s — dense river of 50+ solemn citizens walking together
  return clamped;
}

/**
 * Pure OOP 60 fps animation controller for Shot 17 (Crowded Dusty Reaping Street, 01:20 - 01:25).
 * Drives the intimate gumdrop bag handoff smoothly amidst a solemn marching Seam crowd.
 */
export class Shot17TimelineController {
  public sanitizeSettings(raw: Partial<Shot17Settings> | null | undefined): Shot17Settings {
    const validModes: Shot17PhaseId[] = ["auto", "street", "gumdrops", "crowd"];
    const mode =
      raw?.phaseMode && validModes.includes(raw.phaseMode)
        ? raw.phaseMode
        : DEFAULT_SHOT17_SETTINGS.phaseMode;

    return {
      phaseMode: mode,
      playbackTick: clamp(
        typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick)
          ? Math.round(raw.playbackTick)
          : DEFAULT_SHOT17_SETTINGS.playbackTick,
        0,
        SHOT17_TOTAL_TICKS - 1
      ),
      dustIntensity: clamp(
        typeof raw?.dustIntensity === "number" && Number.isFinite(raw.dustIntensity)
          ? raw.dustIntensity
          : DEFAULT_SHOT17_SETTINGS.dustIntensity,
        0.2,
        1.8
      ),
      overcastDepth: clamp(
        typeof raw?.overcastDepth === "number" && Number.isFinite(raw.overcastDepth)
          ? raw.overcastDepth
          : DEFAULT_SHOT17_SETTINGS.overcastDepth,
        0.3,
        1.8
      ),
      showCaptions:
        typeof raw?.showCaptions === "boolean"
          ? raw.showCaptions
          : DEFAULT_SHOT17_SETTINGS.showCaptions,
      showHeroes:
        typeof raw?.showHeroes === "boolean"
          ? raw.showHeroes
          : DEFAULT_SHOT17_SETTINGS.showHeroes,
      showCrowd:
        typeof raw?.showCrowd === "boolean"
          ? raw.showCrowd
          : DEFAULT_SHOT17_SETTINGS.showCrowd,
      showForegroundPassers:
        typeof raw?.showForegroundPassers === "boolean"
          ? raw.showForegroundPassers
          : DEFAULT_SHOT17_SETTINGS.showForegroundPassers,
      showStreetClutter:
        typeof raw?.showStreetClutter === "boolean"
          ? raw.showStreetClutter
          : DEFAULT_SHOT17_SETTINGS.showStreetClutter,
      showDustFx:
        typeof raw?.showDustFx === "boolean"
          ? raw.showDustFx
          : DEFAULT_SHOT17_SETTINGS.showDustFx,
      playing:
        typeof raw?.playing === "boolean" ? raw.playing : DEFAULT_SHOT17_SETTINGS.playing,
    };
  }

  public computeFrame(
    rawTick: number,
    phaseMode: Shot17PhaseId,
    dustIntensity = 1.05,
    overcastDepth = 1.1
  ): Shot17FrameState {
    const tick = phaseTick(phaseMode, rawTick);
    const progress = tick / (SHOT17_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT17_DURATION_SEC;
    const globalTimeSec = SHOT17_START_SEC + localTimeSec;

    // Quiet bittersweet slow push-in along the crowded street
    const push = smoothstep(progress);
    let camCenterX = lerp(343, 343, push);
    let camCenterY = lerp(190, 206, push);
    let camZoom = lerp(1.01, 1.11, push);

    if (phaseMode === "street") {
      camCenterX = 343;
      camCenterY = 186;
      camZoom = 1.0;
    } else if (phaseMode === "gumdrops") {
      camCenterX = 343;
      camCenterY = 252;
      camZoom = 1.32;
    } else if (phaseMode === "crowd") {
      camCenterX = 348;
      camCenterY = 212;
      camZoom = 1.12;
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
      phaseMode === "street"
        ? "Seam Street · Houses & Elders"
        : phaseMode === "gumdrops"
          ? "Quiet Gift · Paper Bag of Gumdrops"
          : phaseMode === "crowd"
            ? "Solemn River · 56+ Citizens"
            : progress < 0.30
              ? "Overcast Morning · Walk to Square"
              : progress < 0.72
                ? "Haymitch & Lenore · Gumdrops"
                : "Crowded Street · Reaping Dread";

    // Gumdrop bag handoff arc (smooth, tender, unhurried)
    const handoffProgress = smoothstep((progress - 0.14) / 0.68);
    let bagOffsetX = -10;
    let bagOffsetY = -28;
    let bagScale = 1.0;
    let haymitchArmReach = -22;
    let lenoreArmReach = 18;

    if (handoffProgress < 0.45) {
      const p = smoothstep(handoffProgress / 0.45);
      bagOffsetX = lerp(-12, 0, p);
      bagOffsetY = lerp(-26, -32, p);
      bagScale = lerp(0.96, 1.1, p);
      haymitchArmReach = lerp(-16, -42, p);
      lenoreArmReach = lerp(14, 38, p);
    } else if (handoffProgress < 0.72) {
      const p = smoothstep((handoffProgress - 0.45) / 0.27);
      bagOffsetX = lerp(0, 6, p);
      bagOffsetY = lerp(-32, -31, p);
      bagScale = lerp(1.1, 1.06, p);
      haymitchArmReach = lerp(-42, -36, p);
      lenoreArmReach = lerp(38, 42, p);
    } else {
      const p = smoothstep((handoffProgress - 0.72) / 0.28);
      bagOffsetX = lerp(6, 19, p);
      bagOffsetY = lerp(-31, -24, p);
      bagScale = lerp(1.06, 0.9, p);
      haymitchArmReach = lerp(-36, -12, p);
      lenoreArmReach = lerp(42, 16, p);
    }

    // Slow grounded walking cadence (zero stiff jitter)
    const heroesWalkBobY = -Math.abs(Math.sin(localTimeSec * Math.PI * 1.45)) * 2.2;
    const heroesBlinkClosed =
      (localTimeSec > 1.3 && localTimeSec < 1.45) ||
      (localTimeSec > 3.6 && localTimeSec < 3.74);

    // Crowd streams steadily forward toward the distant Justice Building
    const crowdMarchPhase = localTimeSec * 1.45;
    const crowdAdvanceOffset = progress * 14;

    // Subtle atmospheric & foreground passerby drift
    const dustPhase = localTimeSec * (0.65 + dustIntensity * 0.25);
    const smokeDrift = localTimeSec * (0.45 + overcastDepth * 0.2);
    const laundrySwayDeg = Math.sin(localTimeSec * 1.7) * 5.2;
    const bannerWavePhase = localTimeSec * 1.9;

    // Foreground soft-framed shoulders sweeping calmly past left/right edges
    const passerLeftX = lerp(-42, 118, progress);
    const passerRightX = lerp(724, 560, progress);

    return {
      frameIndex: tick,
      globalTimeSec,
      localTimeSec,
      progress,
      phaseLabel,
      voText: SHOT17_VO_TEXT,
      skyPlane: toPlane(0.28),
      streetPlane: toPlane(0.75),
      heroPlane: toPlane(1.0),
      fgPlane: toPlane(1.26),
      handoffProgress,
      bagOffsetX,
      bagOffsetY,
      bagScale,
      haymitchArmReach,
      lenoreArmReach,
      heroesWalkBobY,
      heroesBlinkClosed,
      crowdMarchPhase,
      crowdAdvanceOffset,
      dustPhase,
      smokeDrift,
      laundrySwayDeg,
      bannerWavePhase,
      passerLeftX,
      passerRightX,
    };
  }

  public toSvgTransform(plane: PlaneTransform25D): string {
    return `translate(${plane.tx.toFixed(2)}, ${plane.ty.toFixed(2)}) scale(${plane.scale.toFixed(4)})`;
  }
}

export const shot17Controller = new Shot17TimelineController();
