import {
  BaseShotTimelineController,
  SHOT_CLAMP,
  SHOT_EASE_OUT_CUBIC,
  SHOT_LERP,
  SHOT_SMOOTHSTEP,
  type BaseShot41To50Settings,
} from "./sotrShot41To50Base";

/* ==================== SHOT 55: Scarlet Bee-Balm Poison Blooms ==================== */
export type Shot55PhaseMode = "auto" | "inhale" | "collapse" | "cradle";
export type Shot55Settings = BaseShot41To50Settings<Shot55PhaseMode>;
export const SHOT55_START_SEC = 331;
export const SHOT55_DURATION_SEC = 8;
export const SHOT55_FPS = 60;
export const SHOT55_TOTAL_TICKS = SHOT55_DURATION_SEC * SHOT55_FPS;
export const DEFAULT_SHOT55_SETTINGS: Shot55Settings = {
  phaseMode: "auto", playbackTick: 0, intensity: 1.0, showCaptions: true,
  layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot55FrameState {
  frameIndex: number; localTimeSec: number; globalTimeSec: number; progress: number; phaseLabel: string;
  cameraScale: number; cameraX: number; cameraY: number;
  louX: number; louY: number; louDrop: number; louLeanDeg: number;
  hayX: number; hayY: number; haySlide: number; hayLeanDeg: number;
  pollenLevel: number; flowerSwayDeg: number;
}
export class SotrShot55Controller extends BaseShotTimelineController<Shot55PhaseMode, Shot55FrameState> {
  constructor() {
    super({
      startSec: SHOT55_START_SEC, durationSec: SHOT55_DURATION_SEC, fps: SHOT55_FPS,
      voText: "She walked straight into a patch of bright red flowers and breathed in the poison air. She collapsed in pain.",
      validPhases: ["auto", "inhale", "collapse", "cradle"], defaultSettings: DEFAULT_SHOT55_SETTINGS,
    });
  }
  public computeFrame(rawTick: number, phaseMode: Shot55PhaseMode, intensity = 1): Shot55FrameState {
    const frameIndex = Math.max(0, Math.min(this.totalTicks - 1, Math.round(rawTick)));
    const localTimeSec = (frameIndex / (this.totalTicks - 1)) * this.durationSec;
    const rawP = frameIndex / (this.totalTicks - 1);
    const p = phaseMode === "inhale" ? 0.14 : phaseMode === "collapse" ? 0.48 : phaseMode === "cradle" ? 0.84 : rawP;
    const inhale = SHOT_SMOOTHSTEP((p - 0.08) / 0.24);
    const collapse = SHOT_SMOOTHSTEP((p - 0.28) / 0.30);
    const slide = SHOT_EASE_OUT_CUBIC((p - 0.44) / 0.32);
    const t = localTimeSec + (phaseMode === "auto" ? 0 : 0.4);
    return {
      frameIndex, localTimeSec, globalTimeSec: this.startSec + localTimeSec, progress: p,
      phaseLabel: p < 0.30 ? "Crimson Pollen" : p < 0.60 ? "Toxic Collapse" : "Haymitch Cradles",
      cameraScale: SHOT_LERP(1.02, 1.13, SHOT_SMOOTHSTEP(p)),
      cameraX: SHOT_LERP(-10, 12, collapse),
      cameraY: SHOT_LERP(0, -14, collapse),
      louX: SHOT_LERP(292, 378, inhale),
      louY: 312 + collapse * 28,
      louDrop: collapse,
      louLeanDeg: SHOT_LERP(4, -22, collapse) + Math.sin(t * 6.0) * (1 - slide) * inhale * 2.2,
      hayX: SHOT_LERP(102, 294, slide),
      hayY: 314 + slide * 22,
      haySlide: slide,
      hayLeanDeg: slide < 0.9 ? SHOT_LERP(22, 14, slide) : 14 + Math.sin(t * 2.2) * 1.4,
      pollenLevel: SHOT_CLAMP((0.35 + inhale * 0.65) * intensity, 0, 1.6),
      flowerSwayDeg: Math.sin(t * 1.9) * 3.8 * intensity,
    };
  }
}
export const shot55Controller = new SotrShot55Controller();

/* ==================== SHOT 56: Hovercraft & Iridescent Butterfly Swarm ==================== */
export type Shot56PhaseMode = "auto" | "hovercraft" | "swarm" | "sprint";
export type Shot56Settings = BaseShot41To50Settings<Shot56PhaseMode>;
export const SHOT56_START_SEC = 339;
export const SHOT56_DURATION_SEC = 8;
export const SHOT56_FPS = 60;
export const SHOT56_TOTAL_TICKS = SHOT56_DURATION_SEC * SHOT56_FPS;
export const DEFAULT_SHOT56_SETTINGS: Shot56Settings = {
  phaseMode: "auto", playbackTick: 0, intensity: 1.0, showCaptions: true,
  layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot56FrameState {
  frameIndex: number; localTimeSec: number; globalTimeSec: number; progress: number; phaseLabel: string;
  cameraScale: number; cameraX: number; cameraY: number;
  hayX: number; hayY: number; runCycle: number; lookBack: number;
  craftX: number; craftY: number; craftHoverY: number; clawDrop: number;
  hatchOpen: number; swarmBurst: number; treeBendDeg: number;
}
export class SotrShot56Controller extends BaseShotTimelineController<Shot56PhaseMode, Shot56FrameState> {
  constructor() {
    super({
      startSec: SHOT56_START_SEC, durationSec: SHOT56_DURATION_SEC, fps: SHOT56_FPS,
      voText: "Haymitch tried to carry her away so the Capitol could not take her body. The Gamemakers sent hundreds of bright butterfly mutts after him.",
      validPhases: ["auto", "hovercraft", "swarm", "sprint"], defaultSettings: DEFAULT_SHOT56_SETTINGS,
    });
  }
  public computeFrame(rawTick: number, phaseMode: Shot56PhaseMode, intensity = 1): Shot56FrameState {
    const frameIndex = Math.max(0, Math.min(this.totalTicks - 1, Math.round(rawTick)));
    const localTimeSec = (frameIndex / (this.totalTicks - 1)) * this.durationSec;
    const rawP = frameIndex / (this.totalTicks - 1);
    const p = phaseMode === "hovercraft" ? 0.20 : phaseMode === "swarm" ? 0.56 : phaseMode === "sprint" ? 0.84 : rawP;
    const t = localTimeSec;
    const burst = SHOT_EASE_OUT_CUBIC((p - 0.14) / 0.52);
    const clawDrop = SHOT_SMOOTHSTEP((p - 0.08) / 0.44);
    const runCycle = p * Math.PI * 16;
    const strideBounce = Math.abs(Math.sin(runCycle)) * 6.5;
    return {
      frameIndex, localTimeSec, globalTimeSec: this.startSec + localTimeSec, progress: p,
      phaseLabel: p < 0.30 ? "Hovercraft Descends" : p < 0.66 ? "Butterfly Swarm" : "Carry Sprint",
      cameraScale: SHOT_LERP(1.0, 1.07, SHOT_SMOOTHSTEP(p)),
      cameraX: SHOT_LERP(8, -14, p),
      cameraY: SHOT_LERP(4, -6, p),
      hayX: SHOT_LERP(238, 412, SHOT_SMOOTHSTEP(p)),
      hayY: 316 - strideBounce,
      runCycle,
      lookBack: SHOT_SMOOTHSTEP((p - 0.38) / 0.26),
      craftX: SHOT_LERP(548, 502, SHOT_SMOOTHSTEP(p)),
      craftY: SHOT_LERP(56, 86, SHOT_SMOOTHSTEP(p)),
      craftHoverY: Math.sin(t * 3.1) * 4.2,
      clawDrop,
      hatchOpen: SHOT_EASE_OUT_CUBIC((p - 0.05) / 0.22),
      swarmBurst: burst,
      treeBendDeg: (-6 - clawDrop * 8 - Math.sin(t * 5.2) * 2.4) * intensity,
    };
  }
}
export const shot56Controller = new SotrShot56Controller();

/* ==================== SHOT 57: Electric Shocks & Gas Plant Pit ==================== */
export type Shot57PhaseMode = "auto" | "shock" | "tumble" | "gas_pit";
export type Shot57Settings = BaseShot41To50Settings<Shot57PhaseMode>;
export const SHOT57_START_SEC = 347;
export const SHOT57_DURATION_SEC = 8;
export const SHOT57_FPS = 60;
export const SHOT57_TOTAL_TICKS = SHOT57_DURATION_SEC * SHOT57_FPS;
export const DEFAULT_SHOT57_SETTINGS: Shot57Settings = {
  phaseMode: "auto", playbackTick: 0, intensity: 1.0, showCaptions: true,
  layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot57FrameState {
  frameIndex: number; localTimeSec: number; globalTimeSec: number; progress: number; phaseLabel: string;
  cameraScale: number; cameraX: number; cameraY: number;
  hayX: number; hayY: number; hayLeanDeg: number; hayCrouch: number;
  shockPulse: number; gasDensity: number; swarmDive: number;
}
export class SotrShot57Controller extends BaseShotTimelineController<Shot57PhaseMode, Shot57FrameState> {
  constructor() {
    super({
      startSec: SHOT57_START_SEC, durationSec: SHOT57_DURATION_SEC, fps: SHOT57_FPS,
      voText: "Every time they touched him, they shocked him with sharp electric bolts. The swarm chased Haymitch into a pit of gas plants.",
      validPhases: ["auto", "shock", "tumble", "gas_pit"], defaultSettings: DEFAULT_SHOT57_SETTINGS,
    });
  }
  public computeFrame(rawTick: number, phaseMode: Shot57PhaseMode, intensity = 1): Shot57FrameState {
    const frameIndex = Math.max(0, Math.min(this.totalTicks - 1, Math.round(rawTick)));
    const localTimeSec = (frameIndex / (this.totalTicks - 1)) * this.durationSec;
    const rawP = frameIndex / (this.totalTicks - 1);
    const p = phaseMode === "shock" ? 0.18 : phaseMode === "tumble" ? 0.50 : phaseMode === "gas_pit" ? 0.84 : rawP;
    const slide = SHOT_SMOOTHSTEP((p - 0.18) / 0.44);
    const crouch = SHOT_SMOOTHSTEP((p - 0.52) / 0.28);
    const shockWave = Math.abs(Math.sin(localTimeSec * 11.5)) * (1 - crouch * 0.45);
    return {
      frameIndex, localTimeSec, globalTimeSec: this.startSec + localTimeSec, progress: p,
      phaseLabel: p < 0.34 ? "Voltage Shocks" : p < 0.66 ? "Slide Into Pit" : "Gas Plant Fumes",
      cameraScale: SHOT_LERP(1.02, 1.12, SHOT_SMOOTHSTEP(p)),
      cameraX: SHOT_LERP(14, -10, slide),
      cameraY: SHOT_LERP(6, -24, slide),
      hayX: SHOT_LERP(182, 326, slide),
      hayY: SHOT_LERP(238, 326, slide),
      hayLeanDeg: SHOT_LERP(-14, 18, slide) * (1 - crouch * 0.4),
      hayCrouch: crouch,
      shockPulse: SHOT_CLAMP((0.35 + shockWave * 0.65) * intensity, 0, 1.6),
      gasDensity: SHOT_CLAMP((0.40 + slide * 0.60) * intensity, 0.2, 1.6),
      swarmDive: SHOT_EASE_OUT_CUBIC(p / 0.72),
    };
  }
}
export const shot57Controller = new SotrShot57Controller();

/* ==================== SHOT 58: Flint Strike & Gas Pit Inferno ==================== */
export type Shot58PhaseMode = "auto" | "strike" | "inferno" | "aftermath";
export type Shot58Settings = BaseShot41To50Settings<Shot58PhaseMode>;
export const SHOT58_START_SEC = 355;
export const SHOT58_DURATION_SEC = 8;
export const SHOT58_FPS = 60;
export const SHOT58_TOTAL_TICKS = SHOT58_DURATION_SEC * SHOT58_FPS;
export const DEFAULT_SHOT58_SETTINGS: Shot58Settings = {
  phaseMode: "auto", playbackTick: 0, intensity: 1.0, showCaptions: true,
  layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot58FrameState {
  frameIndex: number; localTimeSec: number; globalTimeSec: number; progress: number; phaseLabel: string;
  cameraScale: number; cameraX: number; cameraY: number;
  sparkBurst: number; flameHeight: number; cloakShield: number; ashRise: number; strikeTap: number;
}
export class SotrShot58Controller extends BaseShotTimelineController<Shot58PhaseMode, Shot58FrameState> {
  constructor() {
    super({
      startSec: SHOT58_START_SEC, durationSec: SHOT58_DURATION_SEC, fps: SHOT58_FPS,
      voText: "He struck his flint and lit the gas. Fire shot up and drove the swarm away, while his fireproof cloak saved his skin.",
      validPhases: ["auto", "strike", "inferno", "aftermath"], defaultSettings: DEFAULT_SHOT58_SETTINGS,
    });
  }
  public computeFrame(rawTick: number, phaseMode: Shot58PhaseMode, intensity = 1): Shot58FrameState {
    const frameIndex = Math.max(0, Math.min(this.totalTicks - 1, Math.round(rawTick)));
    const localTimeSec = (frameIndex / (this.totalTicks - 1)) * this.durationSec;
    const rawP = frameIndex / (this.totalTicks - 1);
    const p = phaseMode === "strike" ? 0.14 : phaseMode === "inferno" ? 0.52 : phaseMode === "aftermath" ? 0.86 : rawP;
    const ignite = SHOT_EASE_OUT_CUBIC((p - 0.18) / 0.24);
    const settle = 1 - SHOT_SMOOTHSTEP((p - 0.68) / 0.30) * 0.28;
    const sparkWindow = p < 0.34 ? Math.max(0, 1 - Math.abs(p - 0.16) / 0.16) : 0;
    return {
      frameIndex, localTimeSec, globalTimeSec: this.startSec + localTimeSec, progress: p,
      phaseLabel: p < 0.26 ? "Flint Spark" : p < 0.68 ? "Gas Inferno" : "Fireproof Shield",
      cameraScale: SHOT_LERP(1.12, 1.01, ignite),
      cameraX: 0,
      cameraY: SHOT_LERP(-8, 4, ignite),
      sparkBurst: sparkWindow * intensity,
      flameHeight: ignite * settle * intensity,
      cloakShield: SHOT_SMOOTHSTEP((p - 0.16) / 0.18),
      ashRise: SHOT_SMOOTHSTEP((p - 0.24) / 0.72),
      strikeTap: p < 0.24 ? Math.sin(localTimeSec * 24) * 5.2 : 0,
    };
  }
}
export const shot58Controller = new SotrShot58Controller();

/* ==================== SHOT 59: Hidden Steel Door Jammed with Oak Branch ==================== */
export type Shot59PhaseMode = "auto" | "zip" | "jam" | "locked";
export type Shot59Settings = BaseShot41To50Settings<Shot59PhaseMode>;
export const SHOT59_START_SEC = 363;
export const SHOT59_DURATION_SEC = 8;
export const SHOT59_FPS = 60;
export const SHOT59_TOTAL_TICKS = SHOT59_DURATION_SEC * SHOT59_FPS;
export const DEFAULT_SHOT59_SETTINGS: Shot59Settings = {
  phaseMode: "auto", playbackTick: 0, intensity: 1.0, showCaptions: true,
  layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot59FrameState {
  frameIndex: number; localTimeSec: number; globalTimeSec: number; progress: number; phaseLabel: string;
  cameraScale: number; cameraX: number; cameraY: number;
  doorOpen: number; branchThrust: number; sparkLevel: number; bugZip: number; hayX: number; doorShake: number;
}
export class SotrShot59Controller extends BaseShotTimelineController<Shot59PhaseMode, Shot59FrameState> {
  constructor() {
    super({
      startSec: SHOT59_START_SEC, durationSec: SHOT59_DURATION_SEC, fps: SHOT59_FPS,
      voText: "He followed the last few bugs back to a hidden steel door in the dirt and jammed it open with a thick branch.",
      validPhases: ["auto", "zip", "jam", "locked"], defaultSettings: DEFAULT_SHOT59_SETTINGS,
    });
  }
  public computeFrame(rawTick: number, phaseMode: Shot59PhaseMode, intensity = 1): Shot59FrameState {
    const frameIndex = Math.max(0, Math.min(this.totalTicks - 1, Math.round(rawTick)));
    const localTimeSec = (frameIndex / (this.totalTicks - 1)) * this.durationSec;
    const rawP = frameIndex / (this.totalTicks - 1);
    const p = phaseMode === "zip" ? 0.16 : phaseMode === "jam" ? 0.52 : phaseMode === "locked" ? 0.86 : rawP;
    const bugZip = SHOT_SMOOTHSTEP(p / 0.42);
    const branchThrust = SHOT_EASE_OUT_CUBIC((p - 0.30) / 0.24);
    const doorClose = SHOT_SMOOTHSTEP((p - 0.16) / 0.44);
    const jammedOpen = Math.max(0.46, 1 - doorClose * 0.62);
    const sparkLevel = p > 0.38 ? SHOT_CLAMP((1 - Math.abs(p - 0.56) / 0.34) * intensity, 0.25, 1.5) : 0.08;
    const doorShake = p > 0.42 && p < 0.82 ? Math.sin(localTimeSec * 42) * 2.2 * sparkLevel : 0;
    return {
      frameIndex, localTimeSec, globalTimeSec: this.startSec + localTimeSec, progress: p,
      phaseLabel: p < 0.34 ? "Last Bugs Escape" : p < 0.68 ? "Oak Branch Jam" : "Hatch Held Open",
      cameraScale: SHOT_LERP(1.01, 1.11, SHOT_SMOOTHSTEP(p)),
      cameraX: SHOT_LERP(-8, 12, branchThrust),
      cameraY: SHOT_LERP(2, -10, branchThrust),
      doorOpen: jammedOpen,
      branchThrust,
      sparkLevel,
      bugZip,
      hayX: SHOT_LERP(214, 294, branchThrust),
      doorShake,
    };
  }
}
export const shot59Controller = new SotrShot59Controller();

/* ==================== SHOT 60: Ampert & Sunflower Charges ==================== */
export type Shot60PhaseMode = "auto" | "show" | "click" | "nod";
export type Shot60Settings = BaseShot41To50Settings<Shot60PhaseMode>;
export const SHOT60_START_SEC = 371;
export const SHOT60_DURATION_SEC = 8;
export const SHOT60_FPS = 60;
export const SHOT60_TOTAL_TICKS = SHOT60_DURATION_SEC * SHOT60_FPS;
export const DEFAULT_SHOT60_SETTINGS: Shot60Settings = {
  phaseMode: "auto", playbackTick: 0, intensity: 1.0, showCaptions: true,
  layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot60FrameState {
  frameIndex: number; localTimeSec: number; globalTimeSec: number; progress: number; phaseLabel: string;
  cameraScale: number; cameraX: number; cameraY: number;
  capPress: number; fuseLift: number; hayNodDeg: number; goldPulse: number; fernSwayDeg: number;
}
export class SotrShot60Controller extends BaseShotTimelineController<Shot60PhaseMode, Shot60FrameState> {
  constructor() {
    super({
      startSec: SHOT60_START_SEC, durationSec: SHOT60_DURATION_SEC, fps: SHOT60_FPS,
      voText: "On Day 3, Ampert found Haymitch in the woods. Ampert had two hidden charges shaped like sunflowers and a long copper fuse.",
      validPhases: ["auto", "show", "click", "nod"], defaultSettings: DEFAULT_SHOT60_SETTINGS,
    });
  }
  public computeFrame(rawTick: number, phaseMode: Shot60PhaseMode, intensity = 1): Shot60FrameState {
    const frameIndex = Math.max(0, Math.min(this.totalTicks - 1, Math.round(rawTick)));
    const localTimeSec = (frameIndex / (this.totalTicks - 1)) * this.durationSec;
    const rawP = frameIndex / (this.totalTicks - 1);
    const p = phaseMode === "show" ? 0.18 : phaseMode === "click" ? 0.52 : phaseMode === "nod" ? 0.86 : rawP;
    const capPress = SHOT_EASE_OUT_CUBIC((p - 0.24) / 0.26);
    const fuseLift = SHOT_SMOOTHSTEP((p - 0.48) / 0.26) * (1 - SHOT_SMOOTHSTEP((p - 0.82) / 0.18) * 0.25);
    const hayNodDeg = p > 0.68 ? Math.sin((p - 0.68) * Math.PI * 3.1) * 5.2 : 0;
    return {
      frameIndex, localTimeSec, globalTimeSec: this.startSec + localTimeSec, progress: p,
      phaseLabel: p < 0.34 ? "Sunflower Charges" : p < 0.68 ? "Detonator Click" : "Fuse Test & Nod",
      cameraScale: SHOT_LERP(1.01, 1.09, SHOT_SMOOTHSTEP(p)),
      cameraX: SHOT_LERP(-6, 6, p),
      cameraY: SHOT_LERP(0, -10, SHOT_SMOOTHSTEP(p)),
      capPress,
      fuseLift,
      hayNodDeg,
      goldPulse: SHOT_CLAMP((0.62 + 0.38 * Math.sin(localTimeSec * 2.8)) * intensity, 0.3, 1.6),
      fernSwayDeg: Math.sin(localTimeSec * 1.45) * 2.8 * intensity,
    };
  }
}
export const shot60Controller = new SotrShot60Controller();
