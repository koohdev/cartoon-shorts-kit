export type Shot12PhaseId = "auto" | "shaft" | "rescue" | "bell";

export interface Shot12Settings {
  phaseMode: Shot12PhaseId;
  playbackTick: number; // 0 .. SHOT12_TOTAL_TICKS - 1 (60 fps across 5.0s)
  fireIntensity: number; // 0.4 .. 1.8
  smokeDensity: number; // 0.3 .. 1.8
  showCaptions: boolean;
  showRescueMiners: boolean;
  showWheelAndBell: boolean;
  showSootSplinters: boolean;
  showUphillFamilies: boolean;
  showMineFireFx: boolean;
  playing: boolean;
}

export const SHOT12_FPS = 60;
export const SHOT12_START_SEC = 55.0;
export const SHOT12_DURATION_SEC = 5.0;
export const SHOT12_TOTAL_TICKS = SHOT12_FPS * SHOT12_DURATION_SEC; // 300 frames
export const SHOT12_TICK_MS = 1000 / SHOT12_FPS;

export const SHOT12_VO_TEXT =
  "His father had died in a coal mine fire years before.";

export const DEFAULT_SHOT12_SETTINGS: Shot12Settings = {
  phaseMode: "auto",
  playbackTick: 108,
  fireIntensity: 1.25,
  smokeDensity: 1.15,
  showCaptions: true,
  showRescueMiners: true,
  showWheelAndBell: true,
  showSootSplinters: true,
  showUphillFamilies: true,
  showMineFireFx: true,
  playing: true,
};

export interface PlaneTransform25D {
  tx: number;
  ty: number;
  scale: number;
}

export interface Shot12FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  phaseLabel: string;
  voText: string;
  // Smooth 2.5D flashback camera planes with subtle explosive rumble tremor
  hillPlane: PlaneTransform25D;
  minePlane: PlaneTransform25D;
  heroPlane: PlaneTransform25D;
  fgPlane: PlaneTransform25D;
  // Environmental machinery & fire surge
  wheelDeg: number; // spinning rusted steel headframe wheel (monotonic)
  bellSwingDeg: number; // wildly swinging iron warning bell (-28..28 deg)
  bellClapperDeg: number; // lagging clapper whip
  bellRingPulse: number; // 0..1 visual sound ring emitted at peak swing
  fireSurge: number; // dynamic roaring flame pulse
  // Rescue miners hauling injured teammate through mud puddles
  rescueOffsetX: number; // horizontal stumble/drag progress (0..38 px)
  rescuerBobY: number; // heavy lugging gait bounce
  rescuerCough: number; // 0..1 periodic coughing jolt
  rescuerBlinkClosed: boolean;
  mudSplash: number; // 0..1 splash peak timed with footsteps
  waverArmDeg: number; // lead miner beckoning uphill Seam families
  // Monotonic atmospheric cycles
  familyRunPhase: number; // Seam families rushing uphill
  smokePhase: number; // thick black coal smoke billowing upward
  splinterPhase: number; // subtle drifting charred ash flakes
  dustPhase: number; // atmospheric fire-lit dust mote drift (matching Shot 10)
  // Running gait kinematics (pure OOP, zero awkward jitter)
  runPhaseA: number;
  runPhaseInj: number;
  runPhaseB: number;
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

function phaseTick(mode: Shot12PhaseId, rawTick: number): number {
  const clamped = clamp(Math.round(rawTick), 0, SHOT12_TOTAL_TICKS - 1);
  if (mode === "shaft") return 54; // 55.90s — roaring shaft explosion & splinters
  if (mode === "rescue") return 162; // 57.70s — soot-covered miners dragging injured teammate through mud
  if (mode === "bell") return 246; // 59.10s — warning bell ringing wildly & spinning wheel
  return clamped;
}

/**
 * Pure OOP 60 fps animation controller for Shot 12 (Coal Mine Fire Flashback, 00:55 - 01:00).
 */
export class Shot12TimelineController {
  public sanitizeSettings(raw: Partial<Shot12Settings> | null | undefined): Shot12Settings {
    const validModes: Shot12PhaseId[] = ["auto", "shaft", "rescue", "bell"];
    const mode =
      raw?.phaseMode && validModes.includes(raw.phaseMode)
        ? raw.phaseMode
        : DEFAULT_SHOT12_SETTINGS.phaseMode;
    return {
      phaseMode: mode,
      playbackTick: clamp(
        typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick)
          ? Math.round(raw.playbackTick)
          : DEFAULT_SHOT12_SETTINGS.playbackTick,
        0,
        SHOT12_TOTAL_TICKS - 1
      ),
      fireIntensity: clamp(
        typeof raw?.fireIntensity === "number" && Number.isFinite(raw.fireIntensity)
          ? raw.fireIntensity
          : DEFAULT_SHOT12_SETTINGS.fireIntensity,
        0.4,
        1.8
      ),
      smokeDensity: clamp(
        typeof raw?.smokeDensity === "number" && Number.isFinite(raw.smokeDensity)
          ? raw.smokeDensity
          : DEFAULT_SHOT12_SETTINGS.smokeDensity,
        0.3,
        1.8
      ),
      showCaptions:
        typeof raw?.showCaptions === "boolean"
          ? raw.showCaptions
          : DEFAULT_SHOT12_SETTINGS.showCaptions,
      showRescueMiners:
        typeof raw?.showRescueMiners === "boolean"
          ? raw.showRescueMiners
          : DEFAULT_SHOT12_SETTINGS.showRescueMiners,
      showWheelAndBell:
        typeof raw?.showWheelAndBell === "boolean"
          ? raw.showWheelAndBell
          : DEFAULT_SHOT12_SETTINGS.showWheelAndBell,
      showSootSplinters:
        typeof raw?.showSootSplinters === "boolean"
          ? raw.showSootSplinters
          : DEFAULT_SHOT12_SETTINGS.showSootSplinters,
      showUphillFamilies:
        typeof raw?.showUphillFamilies === "boolean"
          ? raw.showUphillFamilies
          : DEFAULT_SHOT12_SETTINGS.showUphillFamilies,
      showMineFireFx:
        typeof raw?.showMineFireFx === "boolean"
          ? raw.showMineFireFx
          : DEFAULT_SHOT12_SETTINGS.showMineFireFx,
      playing:
        typeof raw?.playing === "boolean" ? raw.playing : DEFAULT_SHOT12_SETTINGS.playing,
    };
  }

  public computeFrame(
    rawTick: number,
    phaseMode: Shot12PhaseId,
    fireIntensity = 1.25,
    smokeDensity = 1.15
  ): Shot12FrameState {
    const tick = phaseTick(phaseMode, rawTick);
    const progress = tick / (SHOT12_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT12_DURATION_SEC;
    const globalTimeSec = SHOT12_START_SEC + localTimeSec;

    // Subtle moody flashback push-in & lateral drift
    const push = smoothstep(progress);
    let camCenterX = lerp(328, 356, push);
    let camCenterY = lerp(200, 196, push);
    let camZoom = lerp(1.03, 1.10, push);

    if (phaseMode === "shaft") {
      camCenterX = 250;
      camCenterY = 204;
      camZoom = 1.18;
    } else if (phaseMode === "rescue") {
      camCenterX = 392;
      camCenterY = 236;
      camZoom = 1.18;
    } else if (phaseMode === "bell") {
      camCenterX = 310;
      camCenterY = 148;
      camZoom = 1.22;
    }

    // Subtle low-frequency earth rumble shake (never nauseating)
    const tremorX =
      Math.sin(localTimeSec * 19.0) * 1.1 * Math.min(1.4, fireIntensity) * 0.55;
    const tremorY =
      Math.cos(localTimeSec * 23.0) * 0.85 * Math.min(1.4, fireIntensity) * 0.5;

    const toPlane = (factor: number): PlaneTransform25D => {
      const z = 1 + (camZoom - 1) * factor;
      const dx = (camCenterX - 343) * factor + tremorX * factor;
      const dy = (camCenterY - 193) * factor + tremorY * factor;
      return {
        tx: 343 - 343 * z - dx * z,
        ty: 193 - 193 * z - dy * z,
        scale: z,
      };
    };

    const phaseLabel =
      phaseMode === "shaft"
        ? "Mine Shaft · Roaring Timber Fire"
        : phaseMode === "rescue"
          ? "Soot Miners · Dragging Injured"
          : phaseMode === "bell"
            ? "Warning Bell · Spinning Wheel"
            : progress < 0.34
              ? "Flashback · Collapsed Shaft Fire"
              : progress < 0.72
                ? "Mud Puddles · Urgent Rescue"
                : "Ringing Bell · Seam Families Rush";

    // Monotonic spinning mine headframe wheel (fast erratic haul speed)
    const wheelDeg = localTimeSec * 112.0;

    // Wildly swinging heavy iron warning bell with lagging clapper
    const bellWave = Math.sin(localTimeSec * Math.PI * 2.6);
    const bellSwingDeg = bellWave * 28.0;
    const bellClapperDeg = Math.sin(localTimeSec * Math.PI * 2.6 - 0.55) * 38.0;
    const bellRingPulse = Math.pow(Math.abs(bellWave), 4.0);

    // Dynamic roaring fire surge
    const fireSurge =
      (0.86 +
        0.16 * Math.sin(localTimeSec * 11.4) +
        0.1 * Math.cos(localTimeSec * 18.2)) *
      fireIntensity;

    // Rescue crew dragging injured teammate rightward away from the flaming shaft
    const dragP = smoothstep(progress);
    const rescueOffsetX = lerp(0, 38, dragP);
    const stepWave = Math.sin(localTimeSec * Math.PI * 2.8);
    const rescuerBobY = -Math.abs(stepWave) * 5.2;
    const mudSplash = Math.pow(Math.max(0, Math.abs(Math.cos(localTimeSec * Math.PI * 2.8))), 3.0);

    // Periodic coughing jolt for the struggling miners
    const coughPulse = Math.max(0, Math.sin(localTimeSec * Math.PI * 1.4 - 0.4));
    const rescuerCough = Math.pow(coughPulse, 6.0);
    const rescuerBlinkClosed =
      (localTimeSec > 0.75 && localTimeSec < 0.90) ||
      (localTimeSec > 2.6 && localTimeSec < 2.78) ||
      (localTimeSec > 4.2 && localTimeSec < 4.35);

    const waverArmDeg = -46 + Math.sin(localTimeSec * Math.PI * 3.8) * 16;

    return {
      frameIndex: tick,
      globalTimeSec,
      localTimeSec,
      progress,
      phaseLabel,
      voText: SHOT12_VO_TEXT,
      hillPlane: toPlane(0.55),
      minePlane: toPlane(0.82),
      heroPlane: toPlane(1.0),
      fgPlane: toPlane(1.22),
      wheelDeg,
      bellSwingDeg,
      bellClapperDeg,
      bellRingPulse,
      fireSurge,
      rescueOffsetX,
      rescuerBobY,
      rescuerCough,
      rescuerBlinkClosed,
      mudSplash,
      waverArmDeg,
      familyRunPhase: localTimeSec * 1.4,
      smokePhase: localTimeSec * (0.9 + smokeDensity * 0.35),
      splinterPhase: localTimeSec * 1.6,
      dustPhase: localTimeSec * 1.15,
      runPhaseA: localTimeSec * 2.15,
      runPhaseInj: localTimeSec * 2.15 + 0.34,
      runPhaseB: localTimeSec * 2.45 + 0.62,
    };
  }

  public toSvgTransform(plane: PlaneTransform25D): string {
    return `translate(${plane.tx.toFixed(2)}, ${plane.ty.toFixed(2)}) scale(${plane.scale.toFixed(4)})`;
  }
}

export const shot12Controller = new Shot12TimelineController();
