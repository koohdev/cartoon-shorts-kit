export type Shot22PhaseId = "auto" | "sniper" | "cutaway";

export interface Shot22Settings {
  phaseMode: Shot22PhaseId;
  playbackTick: number;
  smokeIntensity: number;
  showCaptions: boolean;
  showSniper: boolean;
  showRifleSmoke: boolean;
  showRooftops: boolean;
  showForestMist: boolean;
  playing: boolean;
}

export const SHOT22_FPS = 60;
export const SHOT22_START_SEC = 105.0;
export const SHOT22_DURATION_SEC = 5.0;
export const SHOT22_TOTAL_TICKS = SHOT22_FPS * SHOT22_DURATION_SEC;
export const SHOT22_VO_TEXT =
  "Before he reached the corner, a Peacekeeper sniper on the roof took him down.";

export const DEFAULT_SHOT22_SETTINGS: Shot22Settings = {
  phaseMode: "auto",
  playbackTick: 148,
  smokeIntensity: 1.0,
  showCaptions: true,
  showSniper: true,
  showRifleSmoke: true,
  showRooftops: true,
  showForestMist: true,
  playing: true,
};

export interface Shot22PlaneTransform {
  tx: number;
  ty: number;
  scale: number;
}

export interface Shot22FrameState {
  frameIndex: number;
  globalTimeSec: number;
  localTimeSec: number;
  progress: number;
  activeFocus: "sniper" | "cutaway";
  phaseLabel: string;
  voText: string;
  recoilPx: number;
  muzzleFlash: number;
  shellProgress: number;
  dustRiseProgress: number;
  tiltY: number;
  backPlane: Shot22PlaneTransform;
  midPlane: Shot22PlaneTransform;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

export class Shot22TimelineController {
  public sanitizeSettings(raw: Partial<Shot22Settings> | null | undefined): Shot22Settings {
    const validModes: Shot22PhaseId[] = ["auto", "sniper", "cutaway"];
    return {
      phaseMode:
        raw?.phaseMode && validModes.includes(raw.phaseMode)
          ? raw.phaseMode
          : DEFAULT_SHOT22_SETTINGS.phaseMode,
      playbackTick: clamp(
        typeof raw?.playbackTick === "number" && Number.isFinite(raw.playbackTick)
          ? Math.round(raw.playbackTick)
          : DEFAULT_SHOT22_SETTINGS.playbackTick,
        0,
        SHOT22_TOTAL_TICKS - 1
      ),
      smokeIntensity: clamp(
        typeof raw?.smokeIntensity === "number" && Number.isFinite(raw.smokeIntensity)
          ? raw.smokeIntensity
          : DEFAULT_SHOT22_SETTINGS.smokeIntensity,
        0.3,
        1.6
      ),
      showCaptions: typeof raw?.showCaptions === "boolean" ? raw.showCaptions : true,
      showSniper: typeof raw?.showSniper === "boolean" ? raw.showSniper : true,
      showRifleSmoke: typeof raw?.showRifleSmoke === "boolean" ? raw.showRifleSmoke : true,
      showRooftops: typeof raw?.showRooftops === "boolean" ? raw.showRooftops : true,
      showForestMist: typeof raw?.showForestMist === "boolean" ? raw.showForestMist : true,
      playing: typeof raw?.playing === "boolean" ? raw.playing : true,
    };
  }

  public computeFrame(
    rawTick: number,
    phaseMode: Shot22PhaseId,
    smokeIntensity = 1.0
  ): Shot22FrameState {
    const tick =
      phaseMode === "sniper"
        ? 112
        : phaseMode === "cutaway"
          ? 248
          : clamp(Math.round(rawTick), 0, SHOT22_TOTAL_TICKS - 1);
    const progress = tick / (SHOT22_TOTAL_TICKS - 1);
    const localTimeSec = progress * SHOT22_DURATION_SEC;
    const globalTimeSec = SHOT22_START_SEC + localTimeSec;
    const smoke = clamp(smokeIntensity, 0.3, 1.6);

    // 0.00 - 0.56: Braced rooftop sniper fires with recoil, gunsmoke & brass shell
    // 0.56 - 1.00: Quick high-angle tilt cutaway to rising dust down the alley corner
    const activeFocus: "sniper" | "cutaway" =
      phaseMode === "sniper"
        ? "sniper"
        : phaseMode === "cutaway"
          ? "cutaway"
          : progress < 0.56
            ? "sniper"
            : "cutaway";

    const shotT = clamp((progress - 0.28) / 0.14, 0, 1);
    const recoilPx = progress >= 0.28 && progress < 0.52 ? Math.sin(shotT * Math.PI) * 14 : 0;
    const muzzleFlash =
      progress >= 0.28 && progress < 0.44
        ? clamp(Math.sin(((progress - 0.28) / 0.16) * Math.PI) * 1.15 * smoke, 0, 1)
        : 0;
    const shellProgress = clamp((progress - 0.30) / 0.34, 0, 1);
    const dustRiseProgress =
      phaseMode === "cutaway" ? 0.78 : smoothstep((progress - 0.50) / 0.42);
    const tiltY = phaseMode === "cutaway" ? -26 : phaseMode === "sniper" ? 10 : 10 - smoothstep((progress - 0.50) / 0.28) * 36;

    const zoom = activeFocus === "cutaway" ? 1.12 : 1.04;

    return {
      frameIndex: tick,
      globalTimeSec,
      localTimeSec,
      progress,
      activeFocus,
      phaseLabel:
        activeFocus === "sniper"
          ? "Justice Building Parapet · Rooftop Sniper"
          : "Cutaway · Rising Dust at Alley Corner",
      voText: SHOT22_VO_TEXT,
      recoilPx,
      muzzleFlash,
      shellProgress,
      dustRiseProgress,
      tiltY,
      backPlane: { tx: 0, ty: tiltY * 0.65, scale: zoom },
      midPlane: { tx: 0, ty: tiltY, scale: zoom },
    };
  }

  public toSvgTransform(plane: Shot22PlaneTransform): string {
    return `translate(${(343 + plane.tx).toFixed(2)}, ${(193 + plane.ty).toFixed(2)}) scale(${plane.scale.toFixed(4)}) translate(-343, -193)`;
  }
}

export const shot22Controller = new Shot22TimelineController();
