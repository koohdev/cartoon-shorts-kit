export type Shot11PhaseId = "auto" | "hearth" | "table" | "window";

export interface Shot11Settings {
  phaseMode: Shot11PhaseId;
  playbackTick: number; // 0 .. SHOT11_TOTAL_TICKS - 1 (60 fps across 5.0s)
  fireIntensity: number; // 0.3 .. 1.7
  steamIntensity: number; // 0.2 .. 1.8
  showCaptions: boolean;
  showMugsCutlery: boolean;
  showFamilyCast: boolean;
  showHearthAndPot: boolean;
  showWindowAndLaundry: boolean;
  showHearthFx: boolean;
  playing: boolean;
}

export const SHOT11_FPS = 60;
export const SHOT11_START_SEC = 50.0;
export const SHOT11_DURATION_SEC = 5.0;
export const SHOT11_TOTAL_TICKS = SHOT11_FPS * SHOT11_DURATION_SEC; // 300 frames
export const SHOT11_TICK_MS = 1000 / SHOT11_FPS;

export const SHOT11_VO_TEXT =
  "He lived in a small wooden house in the Seam with his mother and his little brother, Sid.";

export const DEFAULT_SHOT11_SETTINGS: Shot11Settings = {
  phaseMode: "auto",
  playbackTick: 112,
  fireIntensity: 1.15,
  steamIntensity: 1.05,
  showCaptions: true,
  showMugsCutlery: true,
  showFamilyCast: true,
  showHearthAndPot: true,
  showWindowAndLaundry: true,
  showHearthFx: true,
  playing: true,
};

export interface PlaneTransform25D {
  tx: number;
  ty: number;
  scale: number;
}

export interface Shot11FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  phaseLabel: string;
  voText: string;
  // Smooth 2.5D kitchen tracking camera planes
  windowPlane: PlaneTransform25D;
  roomPlane: PlaneTransform25D;
  heroPlane: PlaneTransform25D;
  fgPlane: PlaneTransform25D;
  // Ma Abernathy choreography (stirring oats + laughing flour wipe)
  maStirAngle: number; // wooden ladle circular sweep (-1..1)
  maFlourWipe: number; // 0 = stirring pot, 1 = wiping flour from apron laughing
  maFlourPuff: number; // 0..1 soft puff of flour dust during wipe beat
  maBreathY: number;
  maHeadTiltDeg: number;
  maBlinkClosed: boolean;
  // Sid Abernathy (10) choreography (darting & hopping around oak table waving birthday biscuit)
  sidX: number; // grounded world X around right oak table end
  sidHopY: number; // <= 0 grounded upward hop displacement
  sidTiltDeg: number; // playful lean into dart/hop
  sidBiscuitWaveDeg: number; // waving birthday biscuit excitedly upward
  sidFacing: 1 | -1; // flips cleanly facing Haymitch
  sidBlinkClosed: boolean;
  // Haymitch (16) choreography (laughing & leaning warmly to ruffle Sid's hair)
  haymitchLaughBob: number; // warm laughing shoulder bounce
  haymitchRuffle: number; // 0..1 right hand reaching down to ruffle Sid's hair
  haymitchHeadTiltDeg: number;
  haymitchBlinkClosed: boolean;
  // Secondary environment & hearth motion (strictly monotonic phases where needed)
  potSwayDeg: number; // subtle cast-iron pot pendulum swing
  fireFlicker: number; // organic crackling hearth glow modulation
  sparkPhase: number; // monotonic rising chimney spark phase
  steamPhase: number; // monotonic rising oat steam phase
  curtainSwayDeg: number; // gentle breeze through laced curtains
  laundryWave: number; // outdoor neighbor clothesline fluttering phase
  smokeDrift: number; // monotonic exterior Seam chimney smoke drift
}

function clamp01(v: number): number {
  if (!Number.isFinite(v)) return 0;
  return Math.min(1, Math.max(0, v));
}

function clampRange(v: number, min: number, max: number): number {
  if (!Number.isFinite(v)) return min;
  return Math.min(max, Math.max(min, v));
}

function smoothstep01(t: number): number {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
}

function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

/**
 * Pure OOP 60 fps timeline controller for Shot 11 (00:50 - 00:55):
 * Cozy bustling Abernathy kitchen tracking shot in the Seam:
 *   - Ma stirs a steaming cast-iron pot over a crackling brick hearth and laughs wiping flour off her apron
 *   - Ten-year-old Sid darts and hops around the scarred oak table waving a small birthday biscuit
 *   - Laughing 16-year-old dark-curly-haired Haymitch ruffles Sid's hair warmly
 *   - Foreground steaming tin mugs & wooden cutlery frame the shot
 *   - Paned window with laced curtains overlooks Seam clapboard shacks & fluttering laundry
 */
export class Shot11TimelineController {
  public readonly startSec = SHOT11_START_SEC;
  public readonly durationSec = SHOT11_DURATION_SEC;
  public readonly totalTicks = SHOT11_TOTAL_TICKS;

  public resolveFrameIndex(phaseMode: Shot11PhaseId, rawFrame: number): number {
    if (phaseMode === "hearth") return 72;
    if (phaseMode === "table") return 196;
    if (phaseMode === "window") return 138;
    const mod = Math.floor(rawFrame) % this.totalTicks;
    return mod < 0 ? mod + this.totalTicks : mod;
  }

  public toSvgTransform(plane: PlaneTransform25D): string {
    return `translate(${plane.tx.toFixed(2)}, ${plane.ty.toFixed(2)}) scale(${plane.scale.toFixed(4)})`;
  }

  public computeFrame(
    rawFrame: number,
    phaseMode: Shot11PhaseId,
    fireIntensity = 1.15,
    steamIntensity = 1.05
  ): Shot11FrameState {
    const frameIndex = this.resolveFrameIndex(phaseMode, rawFrame);
    const fireGain = clampRange(fireIntensity, 0.3, 1.7);
    const steamGain = clampRange(steamIntensity, 0.2, 1.8);
    const progress = frameIndex / (this.totalTicks - 1);
    const localTimeSec = Number((progress * this.durationSec).toFixed(2));
    const globalTimeSec = Number((this.startSec + localTimeSec).toFixed(2));

    // Smooth cozy left-to-right kitchen tracking shot:
    // Begins slightly left favoring Ma at the brick hearth, tracks smoothly right
    // past the steaming oak table to frame laughing Haymitch ruffling hopping Sid's hair.
    let zoomBase = 1.02;
    let panX = 0;
    let panY = 0;

    if (phaseMode === "hearth") {
      zoomBase = 1.2;
      panX = 78;
      panY = -4;
    } else if (phaseMode === "table") {
      zoomBase = 1.22;
      panX = -58;
      panY = -18;
    } else if (phaseMode === "window") {
      zoomBase = 1.3;
      panX = 24;
      panY = 44;
    } else {
      const track = easeInOutCubic(progress);
      zoomBase = 1.02 + Math.sin(progress * Math.PI) * 0.045;
      panX = 24 - track * 48;
      panY = 2 - track * 8;
    }

    const scaleAt = (depth: number) => 1 + (zoomBase - 1) * depth;
    const makePlane = (depth: number): PlaneTransform25D => {
      const s = scaleAt(depth);
      const cx = 343;
      const cy = 193;
      return {
        tx: cx - cx * s + panX * depth,
        ty: cy - cy * s + panY * depth,
        scale: s,
      };
    };

    // Ma Abernathy: steady circular ladle stir (0.00 - 0.56), laugh & apron flour wipe (0.56 - 0.90)
    const maStirAngle = Number(Math.sin(progress * Math.PI * 6).toFixed(3));
    const wipeIn = smoothstep01((progress - 0.52) / 0.14);
    const wipeOut = 1 - smoothstep01((progress - 0.84) / 0.14);
    const maFlourWipe =
      phaseMode === "hearth"
        ? 0.25
        : Number((wipeIn * wipeOut).toFixed(3));
    const maFlourPuff =
      maFlourWipe > 0.2
        ? Number((Math.sin(clamp01((progress - 0.56) / 0.24) * Math.PI) * maFlourWipe).toFixed(3))
        : 0;
    const maBreathY = Number((Math.sin(progress * Math.PI * 4) * 1.1).toFixed(2));
    const maHeadTiltDeg = Number((-2.5 + maFlourWipe * 6.5 + Math.sin(progress * Math.PI * 4) * 1.8).toFixed(2));
    const maBlinkClosed =
      phaseMode === "auto" && ((frameIndex >= 98 && frameIndex <= 105) || (frameIndex >= 242 && frameIndex <= 249));

    // Sid Abernathy (10): darts playfully around oak table end toward Haymitch with crisp joyful hops
    const dartWave = easeInOutCubic(progress);
    const hopCycles = 6;
    const hopRaw = Math.abs(Math.sin(progress * Math.PI * hopCycles));
    const sidHopY = Number((-Math.pow(hopRaw, 1.35) * 12.5).toFixed(2));
    const sidX =
      phaseMode === "table"
        ? 508
        : Number((546 - dartWave * 42 + Math.sin(progress * Math.PI * 3) * 8).toFixed(2));
    const sidTiltDeg = Number((Math.sin(progress * Math.PI * hopCycles) * 5.8 - 2.2).toFixed(2));
    const sidBiscuitWaveDeg = Number((-18 + Math.sin(progress * Math.PI * 8) * 18).toFixed(2));
    const sidFacing: 1 | -1 = -1; // turned cheerfully toward Haymitch & the table
    const sidBlinkClosed =
      phaseMode === "auto" && frameIndex >= 146 && frameIndex <= 152;

    // Haymitch (16): laughs warmly and reaches down to ruffle Sid's hair (peaks around 0.42..0.88)
    const ruffleRise = smoothstep01((progress - 0.34) / 0.16);
    const ruffleFall = 1 - smoothstep01((progress - 0.88) / 0.12);
    const haymitchRuffle =
      phaseMode === "table"
        ? 0.92
        : phaseMode === "hearth"
          ? 0.12
          : Number((ruffleRise * ruffleFall).toFixed(3));
    const haymitchLaughBob = Number((Math.sin(progress * Math.PI * 8) * 1.45 * (0.4 + 0.6 * haymitchRuffle)).toFixed(2));
    const haymitchHeadTiltDeg = Number((2.5 + haymitchRuffle * 5.2 + Math.sin(progress * Math.PI * 4) * 1.2).toFixed(2));
    const haymitchBlinkClosed =
      phaseMode === "auto" && frameIndex >= 210 && frameIndex <= 217;

    // Secondary hearth, pot, steam, curtains, laundry & smoke motion
    const potSwayDeg = Number((Math.sin(progress * Math.PI * 2 * 1.5) * 1.45).toFixed(2));
    const fireFlicker = Number(
      ((0.92 + 0.08 * Math.sin(progress * Math.PI * 10) + 0.05 * Math.cos(progress * Math.PI * 17)) * fireGain).toFixed(3)
    );
    const sparkPhase = Number((progress * Math.PI * 2 * fireGain).toFixed(4));
    const steamPhase = Number((progress * Math.PI * 2 * steamGain).toFixed(4));
    const curtainSwayDeg = Number((Math.sin(progress * Math.PI * 2 * 1.5 + 0.4) * 2.6).toFixed(2));
    const laundryWave = Number((progress * Math.PI * 2).toFixed(4));
    const smokeDrift = Number((progress * 42).toFixed(2));

    const phaseLabel =
      phaseMode === "hearth"
        ? "Brick Hearth · Ma Stirring Oats"
        : phaseMode === "table"
          ? "Birthday Biscuit · Haymitch & Sid"
          : phaseMode === "window"
            ? "Seam Window · Fluttering Laundry"
            : progress < 0.34
              ? "Cozy Hearth · Boiling Oats"
              : progress < 0.68
                ? "Sid Darts · Biscuit Wave"
                : "Flour Wipe · Ruffling Sid's Hair";

    return {
      frameIndex,
      globalTimeSec,
      localTimeSec,
      progress: Number(progress.toFixed(4)),
      phaseLabel,
      voText: SHOT11_VO_TEXT,
      windowPlane: makePlane(0.42),
      roomPlane: makePlane(0.84),
      heroPlane: makePlane(1.0),
      fgPlane: makePlane(1.26),
      maStirAngle,
      maFlourWipe,
      maFlourPuff,
      maBreathY,
      maHeadTiltDeg,
      maBlinkClosed,
      sidX,
      sidHopY,
      sidTiltDeg,
      sidBiscuitWaveDeg,
      sidFacing,
      sidBlinkClosed,
      haymitchLaughBob,
      haymitchRuffle,
      haymitchHeadTiltDeg,
      haymitchBlinkClosed,
      potSwayDeg,
      fireFlicker,
      sparkPhase,
      steamPhase,
      curtainSwayDeg,
      laundryWave,
      smokeDrift,
    };
  }

  public sanitizeSettings(raw: Partial<Shot11Settings> | null | undefined): Shot11Settings {
    if (!raw || typeof raw !== "object") return { ...DEFAULT_SHOT11_SETTINGS };
    const phaseMode: Shot11PhaseId =
      raw.phaseMode === "auto" ||
      raw.phaseMode === "hearth" ||
      raw.phaseMode === "table" ||
      raw.phaseMode === "window"
        ? raw.phaseMode
        : DEFAULT_SHOT11_SETTINGS.phaseMode;
    return {
      phaseMode,
      playbackTick: Math.round(
        clampRange(raw.playbackTick ?? DEFAULT_SHOT11_SETTINGS.playbackTick, 0, this.totalTicks - 1)
      ),
      fireIntensity: clampRange(raw.fireIntensity ?? DEFAULT_SHOT11_SETTINGS.fireIntensity, 0.3, 1.7),
      steamIntensity: clampRange(raw.steamIntensity ?? DEFAULT_SHOT11_SETTINGS.steamIntensity, 0.2, 1.8),
      showCaptions:
        typeof raw.showCaptions === "boolean" ? raw.showCaptions : DEFAULT_SHOT11_SETTINGS.showCaptions,
      showMugsCutlery:
        typeof raw.showMugsCutlery === "boolean"
          ? raw.showMugsCutlery
          : DEFAULT_SHOT11_SETTINGS.showMugsCutlery,
      showFamilyCast:
        typeof raw.showFamilyCast === "boolean"
          ? raw.showFamilyCast
          : DEFAULT_SHOT11_SETTINGS.showFamilyCast,
      showHearthAndPot:
        typeof raw.showHearthAndPot === "boolean"
          ? raw.showHearthAndPot
          : DEFAULT_SHOT11_SETTINGS.showHearthAndPot,
      showWindowAndLaundry:
        typeof raw.showWindowAndLaundry === "boolean"
          ? raw.showWindowAndLaundry
          : DEFAULT_SHOT11_SETTINGS.showWindowAndLaundry,
      showHearthFx:
        typeof raw.showHearthFx === "boolean" ? raw.showHearthFx : DEFAULT_SHOT11_SETTINGS.showHearthFx,
      playing: typeof raw.playing === "boolean" ? raw.playing : DEFAULT_SHOT11_SETTINGS.playing,
    };
  }
}

export const shot11Controller = new Shot11TimelineController();
