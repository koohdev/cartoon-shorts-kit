import {
  BaseShotTimelineController,
  SHOT_CLAMP,
  SHOT_LERP,
  SHOT_SMOOTHSTEP,
  type BaseShot41To50Settings,
} from "./sotrShot41To50Base";

/* ── SHOT 61: Midnight at Sub-A Hatch — Pry Open & Climb Down ────────────── */
export type Shot61PhaseId = "auto" | "pry" | "descend";
export type Shot61Settings = BaseShot41To50Settings<Shot61PhaseId>;
export const SHOT61_START_SEC = 379.0;
export const SHOT61_DURATION_SEC = 8.0;
export const SHOT61_TOTAL_TICKS = 480;
export const SHOT61_VO_TEXT =
  "At midnight on Day 4, they pried open the hidden steel door. Haymitch climbed down the iron ladder alone into a dark tunnel called Sub-A.";
export const DEFAULT_SHOT61_SETTINGS: Shot61Settings = {
  phaseMode: "auto", playbackTick: 220, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot61FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "pry" | "descend"; phaseLabel: string; voText: string;
  hatchOpen: number; pryAngleDeg: number; pryEffort: number;
  haymitchX: number; haymitchY: number; haymitchScale: number; haymitchOpacity: number;
  climbPhase: number; isClimbing: boolean; ampertLookDeg: number; torchFlicker: number;
  camX: number; camY: number; zoom: number;
}
class Shot61Controller extends BaseShotTimelineController<Shot61PhaseId, Shot61FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot61PhaseId, intensity = 1.0): Shot61FrameState {
    const tick = phaseMode === "pry" ? 110 : phaseMode === "descend" ? 375 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const globalTimeSec = this.startSec + localTimeSec;
    const k = SHOT_CLAMP(intensity, 0.3, 1.6);
    const pryT = SHOT_SMOOTHSTEP(progress / 0.44);
    const climbT = SHOT_SMOOTHSTEP((progress - 0.46) / 0.50);
    const isClimbing = progress >= 0.46;
    const activeFocus: "pry" | "descend" = phaseMode === "pry" ? "pry" : phaseMode === "descend" ? "descend" : progress < 0.48 ? "pry" : "descend";
    return {
      frameIndex: tick, globalTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "pry" ? "Midnight · Prying Jammed Steel Hatch" : "Descending Into Dark Sub-A Shaft",
      voText: this.voText,
      hatchOpen: Number((0.28 + pryT * 0.72).toFixed(3)),
      pryAngleDeg: Number((-28 + pryT * 38 + Math.sin(localTimeSec * 8.5) * (1 - pryT) * 3.5).toFixed(2)),
      pryEffort: Number((Math.sin(localTimeSec * 6.2) * (1 - climbT)).toFixed(3)),
      haymitchX: Number(SHOT_LERP(274, 344, SHOT_SMOOTHSTEP((progress - 0.34) / 0.16)).toFixed(2)),
      haymitchY: Number((278 + climbT * 108).toFixed(2)),
      haymitchScale: Number(SHOT_LERP(0.96, 0.80, climbT).toFixed(3)),
      haymitchOpacity: Number((climbT > 0.78 ? SHOT_LERP(1, 0.25, (climbT - 0.78) / 0.22) : 1).toFixed(3)),
      climbPhase: Number((localTimeSec * 6.8 * (isClimbing ? 1 : 0)).toFixed(3)),
      isClimbing,
      ampertLookDeg: Number((Math.sin(localTimeSec * 1.9) * 8).toFixed(2)),
      torchFlicker: Number((0.88 + Math.sin(localTimeSec * 16.5) * 0.12 * k).toFixed(3)),
      camX: Number(SHOT_LERP(326, 346, climbT).toFixed(1)),
      camY: Number(SHOT_LERP(194, 212, climbT).toFixed(1)),
      zoom: Number(SHOT_LERP(1.03, 1.18, climbT).toFixed(3)),
    };
  }
}
export const shot61Controller = new Shot61Controller({
  startSec: SHOT61_START_SEC, durationSec: SHOT61_DURATION_SEC, voText: SHOT61_VO_TEXT,
  validPhases: ["auto", "pry", "descend"], defaultSettings: DEFAULT_SHOT61_SETTINGS,
});

/* ── SHOT 62: Cavernous Sub-A Vault — Strap Sunflower Charge & Light Fuse ── */
export type Shot62PhaseId = "auto" | "strap" | "fuse";
export type Shot62Settings = BaseShot41To50Settings<Shot62PhaseId>;
export const SHOT62_START_SEC = 387.0;
export const SHOT62_DURATION_SEC = 8.0;
export const SHOT62_TOTAL_TICKS = 480;
export const SHOT62_VO_TEXT =
  "He found the giant steel water tank that powered the arena. He strapped the charge to the tank and lit the sixty-second fuse.";
export const DEFAULT_SHOT62_SETTINGS: Shot62Settings = {
  phaseMode: "auto", playbackTick: 245, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot62FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "strap" | "fuse"; phaseLabel: string; voText: string;
  haymitchX: number; haymitchFacing: -1 | 1; stridePhase: number; bodyTiltDeg: number;
  chargeAttached: number; flintStrike: number; fuseLit: number; fuseBurn: number;
  gaugeNeedleDeg: number; tankVibeX: number; countdownSec: number; zoom: number; camX: number;
}
class Shot62Controller extends BaseShotTimelineController<Shot62PhaseId, Shot62FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot62PhaseId, intensity = 1.0): Shot62FrameState {
    const tick = phaseMode === "strap" ? 165 : phaseMode === "fuse" ? 390 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const globalTimeSec = this.startSec + localTimeSec;
    const k = SHOT_CLAMP(intensity, 0.3, 1.6);
    const approachT = SHOT_SMOOTHSTEP(progress / 0.34);
    const attachT = SHOT_SMOOTHSTEP((progress - 0.30) / 0.22);
    const fuseT = SHOT_SMOOTHSTEP((progress - 0.56) / 0.42);
    const retreatT = SHOT_SMOOTHSTEP((progress - 0.72) / 0.28);
    const isMoving = progress < 0.34 || progress > 0.72;
    const flintStrike = progress >= 0.48 && progress <= 0.62 ? Math.pow(Math.abs(Math.sin((progress - 0.48) * Math.PI * 14)), 2) : 0;
    const activeFocus: "strap" | "fuse" = phaseMode === "strap" ? "strap" : phaseMode === "fuse" ? "fuse" : progress < 0.54 ? "strap" : "fuse";
    return {
      frameIndex: tick, globalTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "strap" ? "Strapping Sunflower Charge to HYDRO-04" : "Fuse Lit · Racing 60-Second Sprint",
      voText: this.voText,
      haymitchX: Number((progress < 0.72 ? SHOT_LERP(142, 338, approachT) : SHOT_LERP(338, 126, retreatT)).toFixed(2)),
      haymitchFacing: progress > 0.72 ? -1 : 1,
      stridePhase: Number((localTimeSec * (isMoving ? 10.8 : 0)).toFixed(3)),
      bodyTiltDeg: Number((isMoving ? (progress > 0.72 ? -9.5 : 8.5) : 5.0).toFixed(2)),
      chargeAttached: Number(attachT.toFixed(3)),
      flintStrike: Number(flintStrike.toFixed(3)),
      fuseLit: Number((progress >= 0.55 ? 1 : 0).toFixed(2)),
      fuseBurn: Number(fuseT.toFixed(3)),
      gaugeNeedleDeg: Number((58 + Math.sin(localTimeSec * 22.0) * 14 * k + fuseT * 28).toFixed(1)),
      tankVibeX: Number((Math.sin(localTimeSec * 42.0) * (0.9 + fuseT * 1.4) * k).toFixed(2)),
      countdownSec: Math.max(48, Math.round(60 - fuseT * 11)),
      zoom: Number(SHOT_LERP(1.04, 1.15, attachT * (1 - retreatT * 0.7)).toFixed(3)),
      camX: Number(SHOT_LERP(332, 378, attachT * (1 - retreatT * 0.55)).toFixed(1)),
    };
  }
}
export const shot62Controller = new Shot62Controller({
  startSec: SHOT62_START_SEC, durationSec: SHOT62_DURATION_SEC, voText: SHOT62_VO_TEXT,
  validPhases: ["auto", "strap", "fuse"], defaultSettings: DEFAULT_SHOT62_SETTINGS,
});

/* ── SHOT 63: Vertical Shaft — Bat Mutt Swarm & Belt Buckle ──────────────── */
export type Shot63PhaseId = "auto" | "bats" | "belt";
export type Shot63Settings = BaseShot41To50Settings<Shot63PhaseId>;
export const SHOT63_START_SEC = 395.0;
export const SHOT63_DURATION_SEC = 8.0;
export const SHOT63_TOTAL_TICKS = 480;
export const SHOT63_VO_TEXT =
  "On his way up the ladder, bat mutts swarmed him in the dark. He swung a burning stick to fight them off, then strapped his belt to the ladder rungs.";
export const DEFAULT_SHOT63_SETTINGS: Shot63Settings = {
  phaseMode: "auto", playbackTick: 210, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot63FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "bats" | "belt"; phaseLabel: string; voText: string;
  torchAngleDeg: number; torchGlow: number; beltCinch: number; fusePulse: number;
  climbOffsetY: number; batFlapPhase: number; shakeX: number; shakeY: number; zoom: number;
}
class Shot63Controller extends BaseShotTimelineController<Shot63PhaseId, Shot63FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot63PhaseId, intensity = 1.0): Shot63FrameState {
    const tick = phaseMode === "bats" ? 130 : phaseMode === "belt" ? 395 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const globalTimeSec = this.startSec + localTimeSec;
    const k = SHOT_CLAMP(intensity, 0.3, 1.6);
    const beltT = SHOT_SMOOTHSTEP((progress - 0.56) / 0.36);
    const activeFocus: "bats" | "belt" = phaseMode === "bats" ? "bats" : phaseMode === "belt" ? "belt" : progress < 0.58 ? "bats" : "belt";
    const slashWave = Math.sin(localTimeSec * 8.6);
    return {
      frameIndex: tick, globalTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "bats" ? "Swinging Torch Against Bat Mutts" : "Strapping Belt Tight to Ladder Rungs",
      voText: this.voText,
      torchAngleDeg: Number((-54 + slashWave * 48 * (1 - beltT * 0.72)).toFixed(2)),
      torchGlow: Number(((0.85 + Math.sin(localTimeSec * 19.0) * 0.15) * k).toFixed(3)),
      beltCinch: Number(beltT.toFixed(3)),
      fusePulse: Number((0.45 + 0.55 * Math.pow(progress, 1.4) + Math.sin(localTimeSec * 14) * 0.18).toFixed(3)),
      climbOffsetY: Number(SHOT_LERP(28, -14, SHOT_SMOOTHSTEP(progress / 0.55)).toFixed(2)),
      batFlapPhase: Number((localTimeSec * 13.5).toFixed(3)),
      shakeX: Number((Math.sin(localTimeSec * 29.0) * (1.2 + (1 - beltT) * 1.4) * k).toFixed(2)),
      shakeY: Number((Math.cos(localTimeSec * 24.0) * (0.9 + beltT * 1.1) * k).toFixed(2)),
      zoom: Number(SHOT_LERP(1.04, 1.16, beltT).toFixed(3)),
    };
  }
}
export const shot63Controller = new Shot63Controller({
  startSec: SHOT63_START_SEC, durationSec: SHOT63_DURATION_SEC, voText: SHOT63_VO_TEXT,
  validPhases: ["auto", "bats", "belt"], defaultSettings: DEFAULT_SHOT63_SETTINGS,
});

/* ── SHOT 64: Detonation & Tidal Floodwater Blast Up Shaft ───────────────── */
export type Shot64PhaseId = "auto" | "blast" | "flood";
export type Shot64Settings = BaseShot41To50Settings<Shot64PhaseId>;
export const SHOT64_START_SEC = 403.0;
export const SHOT64_DURATION_SEC = 8.0;
export const SHOT64_TOTAL_TICKS = 480;
export const SHOT64_VO_TEXT =
  "The charge blew. A giant wall of clean water blasted through the tunnel and swept the bats away.";
export const DEFAULT_SHOT64_SETTINGS: Shot64Settings = {
  phaseMode: "auto", playbackTick: 230, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot64FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "blast" | "flood"; phaseLabel: string; voText: string;
  blastFlash: number; waterRise: number; debrisT: number; whipDeg: number;
  shakeX: number; shakeY: number; arcFlash: number; zoom: number;
}
class Shot64Controller extends BaseShotTimelineController<Shot64PhaseId, Shot64FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot64PhaseId, intensity = 1.0): Shot64FrameState {
    const tick = phaseMode === "blast" ? 65 : phaseMode === "flood" ? 310 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const globalTimeSec = this.startSec + localTimeSec;
    const k = SHOT_CLAMP(intensity, 0.3, 1.6);
    const blastFlash = Math.exp(-Math.pow((progress - 0.14) / 0.14, 2)) * k;
    const waterRise = SHOT_SMOOTHSTEP((progress - 0.12) / 0.56);
    const activeFocus: "blast" | "flood" = phaseMode === "blast" ? "blast" : phaseMode === "flood" ? "flood" : progress < 0.34 ? "blast" : "flood";
    return {
      frameIndex: tick, globalTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "blast" ? "Sunflower Charge Detonates HYDRO-04" : "Tidal Wall Blasts Up Sub-A Shaft",
      voText: this.voText,
      blastFlash: Number(SHOT_CLAMP(blastFlash, 0, 1.3).toFixed(3)),
      waterRise: Number(waterRise.toFixed(3)),
      debrisT: Number(((progress * 1.45) % 1).toFixed(3)),
      whipDeg: Number((Math.sin(localTimeSec * 16.0) * (6 + waterRise * 8)).toFixed(2)),
      shakeX: Number((Math.sin(localTimeSec * 46.0) * (3.6 * Math.max(0.25, blastFlash + waterRise * 0.45)) * k).toFixed(2)),
      shakeY: Number((Math.cos(localTimeSec * 39.0) * (2.8 * Math.max(0.2, blastFlash + waterRise * 0.38)) * k).toFixed(2)),
      arcFlash: Number((Math.sin(localTimeSec * 28.0) > 0.35 ? 1 : 0.2).toFixed(2)),
      zoom: Number(SHOT_LERP(1.06, 1.0, SHOT_SMOOTHSTEP((progress - 0.1) / 0.7)).toFixed(3)),
    };
  }
}
export const shot64Controller = new Shot64Controller({
  startSec: SHOT64_START_SEC, durationSec: SHOT64_DURATION_SEC, voText: SHOT64_VO_TEXT,
  validPhases: ["auto", "blast", "flood"], defaultSettings: DEFAULT_SHOT64_SETTINGS,
});

/* ── SHOT 65: Hatch Breach & Golden Squirrel Mutt Outbreak ───────────────── */
export type Shot65PhaseId = "auto" | "emerge" | "swarm";
export type Shot65Settings = BaseShot41To50Settings<Shot65PhaseId>;
export const SHOT65_START_SEC = 411.0;
export const SHOT65_DURATION_SEC = 8.0;
export const SHOT65_TOTAL_TICKS = 480;
export const SHOT65_VO_TEXT =
  "Haymitch climbed out—and heard Ampert scream. To punish Haymitch, the Gamemakers sent a pack of golden squirrel mutts.";
export const DEFAULT_SHOT65_SETTINGS: Shot65Settings = {
  phaseMode: "auto", playbackTick: 260, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot65FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "emerge" | "swarm"; phaseLabel: string; voText: string;
  emergeT: number; swarmT: number; foamPulse: number; haymitchFacing: -1 | 1;
  haymitchX: number; haymitchY: number; stridePhase: number; ampertPanic: number;
  squirrelWaveX: number; zoom: number; camX: number;
}
class Shot65Controller extends BaseShotTimelineController<Shot65PhaseId, Shot65FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot65PhaseId, intensity = 1.0): Shot65FrameState {
    const tick = phaseMode === "emerge" ? 90 : phaseMode === "swarm" ? 375 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const globalTimeSec = this.startSec + localTimeSec;
    const k = SHOT_CLAMP(intensity, 0.3, 1.6);
    const emergeT = SHOT_SMOOTHSTEP(progress / 0.36);
    const swarmT = SHOT_SMOOTHSTEP((progress - 0.28) / 0.68);
    const activeFocus: "emerge" | "swarm" = phaseMode === "emerge" ? "emerge" : phaseMode === "swarm" ? "swarm" : progress < 0.42 ? "emerge" : "swarm";
    return {
      frameIndex: tick, globalTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "emerge" ? "Soaked Haymitch Hauls Out of Hatch" : "Liquid-Gold Squirrel Mutts Surge!",
      voText: this.voText,
      emergeT: Number(emergeT.toFixed(3)),
      swarmT: Number(swarmT.toFixed(3)),
      foamPulse: Number(((0.65 + 0.35 * Math.sin(localTimeSec * 9.5)) * k).toFixed(3)),
      haymitchFacing: 1,
      haymitchX: Number(SHOT_LERP(172, 276, swarmT).toFixed(2)),
      haymitchY: Number((SHOT_LERP(292, 318, emergeT)).toFixed(2)),
      stridePhase: Number((localTimeSec * (swarmT > 0.08 ? 10.6 : 2.2)).toFixed(3)),
      ampertPanic: Number((0.4 + swarmT * 0.6).toFixed(3)),
      squirrelWaveX: Number(SHOT_LERP(760, 420, swarmT).toFixed(1)),
      zoom: Number(SHOT_LERP(1.04, 1.0, swarmT * 0.6).toFixed(3)),
      camX: Number(SHOT_LERP(304, 376, swarmT).toFixed(1)),
    };
  }
}
export const shot65Controller = new Shot65Controller({
  startSec: SHOT65_START_SEC, durationSec: SHOT65_DURATION_SEC, voText: SHOT65_VO_TEXT,
  validPhases: ["auto", "emerge", "swarm"], defaultSettings: DEFAULT_SHOT65_SETTINGS,
});

/* ── SHOT 66: Golden Swarm Bypasses Haymitch & Engulfs Ampert ────────────── */
export type Shot66PhaseId = "auto" | "slash" | "engulf";
export type Shot66Settings = BaseShot41To50Settings<Shot66PhaseId>;
export const SHOT66_START_SEC = 419.0;
export const SHOT66_DURATION_SEC = 8.0;
export const SHOT66_TOTAL_TICKS = 480;
export const SHOT66_VO_TEXT =
  "Haymitch swung his axe at them, but the squirrels ignored him completely. They swarmed over Ampert, and he was gone in seconds.";
export const DEFAULT_SHOT66_SETTINGS: Shot66Settings = {
  phaseMode: "auto", playbackTick: 240, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot66FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "slash" | "engulf"; phaseLabel: string; voText: string;
  axeSwingDeg: number; slashBurst: number; swarmDensity: number; ampertOpacity: number;
  retreatT: number; dirtBurst: number; shakeX: number; zoom: number;
}
class Shot66Controller extends BaseShotTimelineController<Shot66PhaseId, Shot66FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot66PhaseId, intensity = 1.0): Shot66FrameState {
    const tick = phaseMode === "slash" ? 130 : phaseMode === "engulf" ? 370 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const globalTimeSec = this.startSec + localTimeSec;
    const k = SHOT_CLAMP(intensity, 0.3, 1.6);
    const cycle = (localTimeSec * 2.15) % 1;
    const chop = cycle < 0.35 ? SHOT_LERP(-148, 38, SHOT_SMOOTHSTEP(cycle / 0.35)) : SHOT_LERP(38, -148, SHOT_SMOOTHSTEP((cycle - 0.35) / 0.65));
    const slashBurst = cycle > 0.25 && cycle < 0.52 ? Math.pow(Math.sin(((cycle - 0.25) / 0.27) * Math.PI), 2) * k : 0;
    const engulfT = SHOT_SMOOTHSTEP((progress - 0.26) / 0.44);
    const retreatT = SHOT_SMOOTHSTEP((progress - 0.72) / 0.28);
    const activeFocus: "slash" | "engulf" = phaseMode === "slash" ? "slash" : phaseMode === "engulf" ? "engulf" : progress < 0.46 ? "slash" : "engulf";
    return {
      frameIndex: tick, globalTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "slash" ? "Axe Strikes Dirt · Swarm Flows Past" : "Golden Vortex Engulfs Ampert",
      voText: this.voText,
      axeSwingDeg: Number(chop.toFixed(2)),
      slashBurst: Number(slashBurst.toFixed(3)),
      swarmDensity: Number(SHOT_CLAMP(0.45 + engulfT * 0.55 - retreatT * 0.35, 0.2, 1.0).toFixed(3)),
      ampertOpacity: Number(SHOT_LERP(1, 0.08, SHOT_SMOOTHSTEP((progress - 0.48) / 0.36)).toFixed(3)),
      retreatT: Number(retreatT.toFixed(3)),
      dirtBurst: Number((slashBurst * 0.95).toFixed(3)),
      shakeX: Number((Math.sin(localTimeSec * 36.0) * slashBurst * 3.0).toFixed(2)),
      zoom: Number(SHOT_LERP(1.02, 1.12, engulfT * (1 - retreatT * 0.5)).toFixed(3)),
    };
  }
}
export const shot66Controller = new Shot66Controller({
  startSec: SHOT66_START_SEC, durationSec: SHOT66_DURATION_SEC, voText: SHOT66_VO_TEXT,
  validPhases: ["auto", "slash", "engulf"], defaultSettings: DEFAULT_SHOT66_SETTINGS,
});
