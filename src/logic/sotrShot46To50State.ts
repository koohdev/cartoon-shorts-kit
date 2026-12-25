import {
  BaseShotTimelineController,
  SHOT_CLAMP,
  SHOT_LERP,
  SHOT_SMOOTHSTEP,
  type BaseShot41To50Settings,
} from "./sotrShot41To50Base";

/* ── SHOT 46: Cornucopia Sprint, Slide & Grab ────────────────────────────── */
export type Shot46PhaseId = "auto" | "slide" | "escape";
export type Shot46Settings = BaseShot41To50Settings<Shot46PhaseId>;
export const SHOT46_START_SEC = 268.0;
export const SHOT46_DURATION_SEC = 8.0;
export const SHOT46_TOTAL_TICKS = 480;
export const SHOT46_VO_TEXT =
  "He ran straight to the white spiked Cornucopia, grabbed a pack and a weapon, and sprinted for the trees.";
export const DEFAULT_SHOT46_SETTINGS: Shot46Settings = {
  phaseMode: "auto", playbackTick: 240, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot46FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "slide" | "escape"; phaseLabel: string; voText: string;
  slideT: number; escapeT: number; haymitchX: number; spearX: number;
  hasPack: boolean; stridePhase: number; petalBurst: number; zoom: number;
}
class Shot46Controller extends BaseShotTimelineController<Shot46PhaseId, Shot46FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot46PhaseId, intensity = 1.0): Shot46FrameState {
    const tick = phaseMode === "slide" ? 160 : phaseMode === "escape" ? 390 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const globalTimeSec = this.startSec + localTimeSec;
    const slideT = SHOT_SMOOTHSTEP((progress - 0.14) / 0.34);
    const escapeT = SHOT_SMOOTHSTEP((progress - 0.56) / 0.38);
    const activeFocus: "slide" | "escape" = phaseMode === "slide" ? "slide" : phaseMode === "escape" ? "escape" : progress < 0.54 ? "slide" : "escape";
    return {
      frameIndex: tick, globalTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "slide" ? "Snatches Pack & Axe Under Spear" : "Sprints Hard for the Woods",
      voText: this.voText, slideT, escapeT,
      haymitchX: SHOT_LERP(148, 336, slideT) + escapeT * 214,
      spearX: SHOT_LERP(504, 186, SHOT_SMOOTHSTEP((progress - 0.12) / 0.44)),
      hasPack: progress >= 0.38,
      stridePhase: localTimeSec * 12.0,
      petalBurst: (0.4 + slideT * 0.6) * SHOT_CLAMP(intensity, 0.3, 1.6),
      zoom: 1.03 + slideT * 0.04 - escapeT * 0.03,
    };
  }
}
export const shot46Controller = new Shot46Controller({
  startSec: SHOT46_START_SEC, durationSec: SHOT46_DURATION_SEC, voText: SHOT46_VO_TEXT,
  validPhases: ["auto", "slide", "escape"], defaultSettings: DEFAULT_SHOT46_SETTINGS,
});

/* ── SHOT 47: The Bloodbath — Blades Clash at Cornucopia ─────────────────── */
export type Shot47PhaseId = "auto" | "clash" | "maysilee";
export type Shot47Settings = BaseShot41To50Settings<Shot47PhaseId>;
export const SHOT47_START_SEC = 276.0;
export const SHOT47_DURATION_SEC = 8.0;
export const SHOT47_TOTAL_TICKS = 480;
export const SHOT47_VO_TEXT = "Behind him, swords and spears clashed.";
export const DEFAULT_SHOT47_SETTINGS: Shot47Settings = {
  phaseMode: "auto", playbackTick: 220, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot47FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "clash" | "maysilee"; phaseLabel: string; voText: string;
  clashPulse: number; swordAngleDeg: number; maysileeX: number;
  dustDriftX: number; stridePhase: number; zoom: number;
}
class Shot47Controller extends BaseShotTimelineController<Shot47PhaseId, Shot47FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot47PhaseId, intensity = 1.0): Shot47FrameState {
    const tick = phaseMode === "clash" ? 130 : phaseMode === "maysilee" ? 360 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const globalTimeSec = this.startSec + localTimeSec;
    const activeFocus: "clash" | "maysilee" = phaseMode === "clash" ? "clash" : phaseMode === "maysilee" ? "maysilee" : progress < 0.56 ? "clash" : "maysilee";
    const swing = Math.sin(localTimeSec * 4.4);
    return {
      frameIndex: tick, globalTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "clash" ? "Panache & Careers Clash at Crates" : "Maysilee Bolts With Blowgun",
      voText: this.voText,
      clashPulse: Math.pow(Math.abs(Math.cos(localTimeSec * 4.4)), 2) * SHOT_CLAMP(intensity, 0.3, 1.6),
      swordAngleDeg: -26 + swing * 24,
      maysileeX: SHOT_LERP(416, 616, SHOT_SMOOTHSTEP((progress - 0.18) / 0.72)),
      dustDriftX: localTimeSec * 6.5,
      stridePhase: localTimeSec * 10.6,
      zoom: 1.02 + progress * 0.04,
    };
  }
}
export const shot47Controller = new Shot47Controller({
  startSec: SHOT47_START_SEC, durationSec: SHOT47_DURATION_SEC, voText: SHOT47_VO_TEXT,
  validPhases: ["auto", "clash", "maysilee"], defaultSettings: DEFAULT_SHOT47_SETTINGS,
});

/* ── SHOT 48: Eighteen Fallen — Aerial Pull-Back Over Scarred Ring ───────── */
export type Shot48PhaseId = "auto" | "ring" | "wide";
export type Shot48Settings = BaseShot41To50Settings<Shot48PhaseId>;
export const SHOT48_START_SEC = 284.0;
export const SHOT48_DURATION_SEC = 8.0;
export const SHOT48_TOTAL_TICKS = 480;
export const SHOT48_VO_TEXT = "Eighteen kids fell in the first minutes.";
export const DEFAULT_SHOT48_SETTINGS: Shot48Settings = {
  phaseMode: "auto", playbackTick: 280, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot48FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "ring" | "wide"; phaseLabel: string; voText: string;
  zoom: number; rotateDeg: number; smokeDrift: number; cannonPulse: number;
}
class Shot48Controller extends BaseShotTimelineController<Shot48PhaseId, Shot48FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot48PhaseId, intensity = 1.0): Shot48FrameState {
    const tick = phaseMode === "ring" ? 60 : phaseMode === "wide" ? 410 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const globalTimeSec = this.startSec + localTimeSec;
    const k = SHOT_CLAMP(intensity, 0.3, 1.6);
    const activeFocus: "ring" | "wide" = phaseMode === "ring" ? "ring" : phaseMode === "wide" ? "wide" : progress < 0.45 ? "ring" : "wide";
    return {
      frameIndex: tick, globalTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "ring" ? "14 Careers Hold the Cornucopia" : "18 Fallen Across Scarred Petals",
      voText: this.voText,
      zoom: SHOT_LERP(1.18, 0.78, SHOT_SMOOTHSTEP(progress)),
      rotateDeg: SHOT_LERP(-6, 8, progress),
      smokeDrift: localTimeSec * 0.45 * k,
      cannonPulse: (0.45 + 0.55 * Math.sin(localTimeSec * 3.1)) * k,
    };
  }
}
export const shot48Controller = new Shot48Controller({
  startSec: SHOT48_START_SEC, durationSec: SHOT48_DURATION_SEC, voText: SHOT48_VO_TEXT,
  validPhases: ["auto", "ring", "wide"], defaultSettings: DEFAULT_SHOT48_SETTINGS,
});

/* ── SHOT 49: Escape Into the Woods — Gnarled Trunks & Fern Chase ────────── */
export type Shot49PhaseId = "auto" | "sprint" | "shelter";
export type Shot49Settings = BaseShot41To50Settings<Shot49PhaseId>;
export const SHOT49_START_SEC = 292.0;
export const SHOT49_DURATION_SEC = 4.0;
export const SHOT49_TOTAL_TICKS = 240;
export const SHOT49_VO_TEXT = "He plunged deep into the woods, leaving the meadow behind.";
export const DEFAULT_SHOT49_SETTINGS: Shot49Settings = {
  phaseMode: "auto", playbackTick: 110, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot49FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "sprint" | "shelter"; phaseLabel: string; voText: string;
  scrollX: number; haymitchX: number; lookBackDeg: number;
  stridePhase: number; fernSway: number; zoom: number;
}
class Shot49Controller extends BaseShotTimelineController<Shot49PhaseId, Shot49FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot49PhaseId, intensity = 1.0): Shot49FrameState {
    const tick = phaseMode === "sprint" ? 60 : phaseMode === "shelter" ? 210 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const globalTimeSec = this.startSec + localTimeSec;
    const activeFocus: "sprint" | "shelter" = phaseMode === "sprint" ? "sprint" : phaseMode === "shelter" ? "shelter" : progress < 0.65 ? "sprint" : "shelter";
    const stopT = SHOT_SMOOTHSTEP((progress - 0.62) / 0.32);
    return {
      frameIndex: tick, globalTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "sprint" ? "Vaulting Mossy Roots Into Shade" : "Pauses Checking Behind Him",
      voText: this.voText,
      scrollX: SHOT_LERP(0, 168, SHOT_SMOOTHSTEP(progress)),
      haymitchX: SHOT_LERP(210, 344, progress),
      lookBackDeg: stopT * -14,
      stridePhase: localTimeSec * 12.2 * (1 - stopT * 0.85),
      fernSway: Math.sin(localTimeSec * 4.2) * SHOT_CLAMP(intensity, 0.3, 1.6),
      zoom: 1.02 + stopT * 0.05,
    };
  }
}
export const shot49Controller = new Shot49Controller({
  startSec: SHOT49_START_SEC, durationSec: SHOT49_DURATION_SEC, voText: SHOT49_VO_TEXT,
  validPhases: ["auto", "sprint", "shelter"], defaultSettings: DEFAULT_SHOT49_SETTINGS,
});

/* ── SHOT 50: The Clear Creek & White Rabbit (Act 2 Sting into Act 3) ────── */
export type Shot50PhaseId = "auto" | "canteen" | "rabbit";
export type Shot50Settings = BaseShot41To50Settings<Shot50PhaseId>;
export const SHOT50_START_SEC = 296.0;
export const SHOT50_DURATION_SEC = 4.0;
export const SHOT50_TOTAL_TICKS = 240;
export const SHOT50_VO_TEXT = "The water looked crystal clean—just as a white rabbit hopped to the bank.";
export const DEFAULT_SHOT50_SETTINGS: Shot50Settings = {
  phaseMode: "auto", playbackTick: 165, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot50FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "canteen" | "rabbit"; phaseLabel: string; voText: string;
  rabbitX: number; rabbitHopY: number; ripplePhase: number; earTwitchDeg: number; zoom: number;
}
class Shot50Controller extends BaseShotTimelineController<Shot50PhaseId, Shot50FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot50PhaseId, intensity = 1.0): Shot50FrameState {
    const tick = phaseMode === "canteen" ? 45 : phaseMode === "rabbit" ? 205 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const globalTimeSec = this.startSec + localTimeSec;
    const hopT = SHOT_SMOOTHSTEP((progress - 0.16) / 0.56);
    const hops = Math.abs(Math.sin(hopT * Math.PI * 2.5)) * (1 - Math.max(0, (hopT - 0.78) / 0.22));
    const activeFocus: "canteen" | "rabbit" = phaseMode === "canteen" ? "canteen" : phaseMode === "rabbit" ? "rabbit" : progress < 0.42 ? "canteen" : "rabbit";
    return {
      frameIndex: tick, globalTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "canteen" ? "Haymitch Opens His Empty Canteen" : "White Rabbit Approaches the Creek",
      voText: this.voText,
      rabbitX: SHOT_LERP(572, 428, hopT),
      rabbitHopY: -hops * 16,
      ripplePhase: localTimeSec * 2.8 * SHOT_CLAMP(intensity, 0.3, 1.6),
      earTwitchDeg: Math.sin(localTimeSec * 6.5) * 8,
      zoom: SHOT_LERP(1.0, 1.09, SHOT_SMOOTHSTEP(progress)),
    };
  }
}
export const shot50Controller = new Shot50Controller({
  startSec: SHOT50_START_SEC, durationSec: SHOT50_DURATION_SEC, voText: SHOT50_VO_TEXT,
  validPhases: ["auto", "canteen", "rabbit"], defaultSettings: DEFAULT_SHOT50_SETTINGS,
});
