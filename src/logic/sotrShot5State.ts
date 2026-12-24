import { type PlaneTransform2D } from "./sotrShot2State";

export type Shot5PhaseId = "auto" | "drawer" | "seal" | "reveal";

export interface Shot5Settings {
  phaseMode: Shot5PhaseId;
  playbackTick: number; // 0 .. SHOT5_TOTAL_TICKS - 1 (60 fps frames across 5.0s)
  sunbeamIntensity: number; // 0.3 .. 1.6
  drawerDepth: number; // 0.5 .. 1.4
  showCaptions: boolean;
  showHands: boolean;
  showWaxFlakes: boolean;
  showAirships: boolean;
  showDustMotes: boolean;
  playing: boolean;
}

export const SHOT5_FPS = 60;
export const SHOT5_START_SEC = 20.0;
export const SHOT5_DURATION_SEC = 5.0;
export const SHOT5_TOTAL_TICKS = SHOT5_FPS * SHOT5_DURATION_SEC; // 300 frames
export const SHOT5_TICK_MS = 1000 / SHOT5_FPS;

export const SHOT5_VO_SEGMENTS = [
  {
    startFrame: 0,
    endFrame: 176,
    text: "Every twenty-five years, the Capitol changes the rules of the Hunger Games",
  },
  {
    startFrame: 177,
    endFrame: 299,
    text: "to make them worse.",
  },
] as const;

export const DEFAULT_SHOT5_SETTINGS: Shot5Settings = {
  phaseMode: "auto",
  playbackTick: 168,
  sunbeamIntensity: 1.15,
  drawerDepth: 1.0,
  showCaptions: true,
  showHands: true,
  showWaxFlakes: true,
  showAirships: true,
  showDustMotes: true,
  playing: true,
};

export interface Shot5FrameState {
  frameIndex: number; // 0 .. 299 (60 fps)
  globalTimeSec: number;
  localTimeSec: number;
  progress: number; // 0 .. 1
  phaseLabel: string;
  voText: string;
  dollyAmount: number; // 0 (wide archive) .. 1 (tight dramatic close-up)
  drawerOpen: number; // 0 (closed) .. 1 (fully slid out)
  drawerClinkImpulse: number; // crisp metallic settle bounce
  envelopeLift: number; // 0 (inside drawer) .. 1 (held in golden light)
  sealCrack: number; // 0 (intact crimson seal) .. 1 (cracked open with flying flakes)
  cardReveal: number; // 0 (folded in envelope) .. 1 (pulled open displaying L / 50th)
  waxScatterT: number; // 0 .. 1 fall progress onto dark wood
  airshipDrift: number; // 0 .. 1 horizontal sky glide
  lightShift: number; // shifts golden sunbeam across open card
  bgPlane: PlaneTransform2D; // Capitol windows, spires & moving airships
  midPlane: PlaneTransform2D; // Mahogany cabinet drawers lined with Roman numerals
  heroPlane: PlaneTransform2D; // Sliding vault drawer "L", white-gloved hands & wax-sealed envelope
  fgPlane: PlaneTransform2D; // Swirling dust motes & gleaming brass lock handle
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

/**
 * Deterministic 60 fps OOP timeline controller for Shot 5 (00:20 - 00:25):
 * Tight dramatic 2.5D dolly-in inside a grand dark Capitol archive room as white-gloved hands
 * slide open brass vault drawer "L", crack the crimson wax seal (scattering red flakes),
 * and pull out the yellowing Quarter Quell parchment card under shifting golden afternoon light.
 */
export class Shot5TimelineController {
  public readonly startSec = SHOT5_START_SEC;
  public readonly durationSec = SHOT5_DURATION_SEC;
  public readonly totalTicks = SHOT5_TOTAL_TICKS;

  public resolveFrameIndex(phaseMode: Shot5PhaseId, rawFrame: number): number {
    if (phaseMode === "drawer") return 66;
    if (phaseMode === "seal") return 168;
    if (phaseMode === "reveal") return 262;
    const mod = Math.floor(rawFrame) % this.totalTicks;
    return mod < 0 ? mod + this.totalTicks : mod;
  }

  public computeFrame(
    rawFrame: number,
    phaseMode: Shot5PhaseId,
    sunbeamIntensity = 1.0,
    drawerDepth = 1.0
  ): Shot5FrameState {
    const frameIndex = this.resolveFrameIndex(phaseMode, rawFrame);
    const beam = clampRange(sunbeamIntensity, 0.3, 1.6);
    const depth = clampRange(drawerDepth, 0.5, 1.4);
    const progress = frameIndex / (this.totalTicks - 1);
    const localTimeSec = Number((progress * this.durationSec).toFixed(2));
    const globalTimeSec = Number((this.startSec + localTimeSec).toFixed(2));

    // Steady dramatic dolly-in toward drawer L & wax seal
    const dollyAmount = easeInOutQuad(progress);

    // Drawer slides smoothly out across frames 14..96 with crisp metallic clink settle
    const rawDrawer = clamp01((frameIndex - 14) / 82);
    const drawerOpen = Number((easeOutCubic(rawDrawer) * depth).toFixed(4));
    const drawerClinkImpulse =
      rawDrawer > 0.85 && rawDrawer < 1.0
        ? Math.sin(((rawDrawer - 0.85) / 0.15) * Math.PI) * 2.4
        : 0;

    // Envelope lifts out across frames 72..148
    const envelopeLift = easeOutCubic((frameIndex - 72) / 76);

    // Crimson wax seal cracks sharply across frames 138..178 scattering red flakes
    const sealCrack = easeOutCubic((frameIndex - 138) / 40);
    const waxScatterT = clamp01((frameIndex - 144) / 72);

    // Parchment card slides up out of yellowed envelope across frames 178..258
    const cardReveal = easeOutCubic((frameIndex - 178) / 80);

    const airshipDrift = Number(progress.toFixed(4));
    const lightShift = Number(((-0.5 + progress * 1.15) * Math.min(1.3, 0.65 + beam * 0.45)).toFixed(3));

    // 4-plane tight dramatic dolly-in parallax
    const bgPlane: PlaneTransform2D = {
      scale: Number((1.0 + dollyAmount * 0.08).toFixed(4)),
      tx: Number((dollyAmount * -4).toFixed(2)),
      ty: Number((dollyAmount * 2).toFixed(2)),
    };
    const midPlane: PlaneTransform2D = {
      scale: Number((1.0 + dollyAmount * 0.16).toFixed(4)),
      tx: 0,
      ty: Number((dollyAmount * 5).toFixed(2)),
    };
    const heroPlane: PlaneTransform2D = {
      scale: Number((1.0 + dollyAmount * 0.24).toFixed(4)),
      tx: 0,
      ty: Number((dollyAmount * 8).toFixed(2)),
    };
    const fgPlane: PlaneTransform2D = {
      scale: Number((1.0 + dollyAmount * 0.34).toFixed(4)),
      tx: 0,
      ty: Number((dollyAmount * 12).toFixed(2)),
    };

    const phaseLabel =
      frameIndex < 110
        ? 'Drawer "L" Opening'
        : frameIndex < 185
          ? "Breaking Wax Seal"
          : "Quarter Quell Card";

    const voEntry =
      SHOT5_VO_SEGMENTS.find((s) => frameIndex >= s.startFrame && frameIndex <= s.endFrame) ??
      SHOT5_VO_SEGMENTS[0];

    return {
      frameIndex,
      globalTimeSec,
      localTimeSec,
      progress: Number(progress.toFixed(4)),
      phaseLabel,
      voText: voEntry.text,
      dollyAmount: Number(dollyAmount.toFixed(4)),
      drawerOpen,
      drawerClinkImpulse: Number(drawerClinkImpulse.toFixed(3)),
      envelopeLift: Number(envelopeLift.toFixed(4)),
      sealCrack: Number(sealCrack.toFixed(4)),
      cardReveal: Number(cardReveal.toFixed(4)),
      waxScatterT: Number(waxScatterT.toFixed(4)),
      airshipDrift,
      lightShift,
      bgPlane,
      midPlane,
      heroPlane,
      fgPlane,
    };
  }

  public toSvgTransform(plane: PlaneTransform2D, cx = 343, cy = 212): string {
    return `translate(${cx + plane.tx}, ${cy + plane.ty}) scale(${plane.scale}) translate(${-cx}, ${-cy})`;
  }

  public sanitizeSettings(raw: Partial<Shot5Settings> | null | undefined): Shot5Settings {
    if (!raw || typeof raw !== "object") return { ...DEFAULT_SHOT5_SETTINGS };
    const phaseMode: Shot5PhaseId =
      raw.phaseMode === "auto" ||
      raw.phaseMode === "drawer" ||
      raw.phaseMode === "seal" ||
      raw.phaseMode === "reveal"
        ? raw.phaseMode
        : DEFAULT_SHOT5_SETTINGS.phaseMode;

    return {
      phaseMode,
      playbackTick: Math.round(
        clampRange(raw.playbackTick ?? DEFAULT_SHOT5_SETTINGS.playbackTick, 0, this.totalTicks - 1)
      ),
      sunbeamIntensity: clampRange(
        raw.sunbeamIntensity ?? DEFAULT_SHOT5_SETTINGS.sunbeamIntensity,
        0.3,
        1.6
      ),
      drawerDepth: clampRange(raw.drawerDepth ?? DEFAULT_SHOT5_SETTINGS.drawerDepth, 0.5, 1.4),
      showCaptions: typeof raw.showCaptions === "boolean" ? raw.showCaptions : DEFAULT_SHOT5_SETTINGS.showCaptions,
      showHands: typeof raw.showHands === "boolean" ? raw.showHands : DEFAULT_SHOT5_SETTINGS.showHands,
      showWaxFlakes: typeof raw.showWaxFlakes === "boolean" ? raw.showWaxFlakes : DEFAULT_SHOT5_SETTINGS.showWaxFlakes,
      showAirships: typeof raw.showAirships === "boolean" ? raw.showAirships : DEFAULT_SHOT5_SETTINGS.showAirships,
      showDustMotes: typeof raw.showDustMotes === "boolean" ? raw.showDustMotes : DEFAULT_SHOT5_SETTINGS.showDustMotes,
      playing: typeof raw.playing === "boolean" ? raw.playing : DEFAULT_SHOT5_SETTINGS.playing,
    };
  }
}

export const shot5Controller = new Shot5TimelineController();
