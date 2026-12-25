import {
  BaseShotTimelineController,
  SHOT_CLAMP,
  SHOT_LERP,
  SHOT_SMOOTHSTEP,
  type BaseShot41To50Settings,
} from "./sotrShot41To50Base";

/* ── SHOT 67: Arena Malfunction & Real Black Stars ────────────────────────── */
export type Shot67PhaseId = "auto" | "hack" | "blackout";
export type Shot67Settings = BaseShot41To50Settings<Shot67PhaseId>;
export const SHOT67_START_SEC = 427.0;
export const SHOT67_DURATION_SEC = 7.0;
export const SHOT67_TOTAL_TICKS = 420;
export const SHOT67_VO_TEXT =
  "Haymitch screamed in rage and hacked at the ground. The arena started to break. Trees shot blue sparks. The fake sky turned off, showing real black stars.";
export const DEFAULT_SHOT67_SETTINGS: Shot67Settings = {
  phaseMode: "auto", playbackTick: 210, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot67FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "hack" | "blackout"; phaseLabel: string; voText: string;
  axeSwingDeg: number; strikeImpact: number; sparkIntensity: number;
  skyGlitch: number; hatchFlapDeg: number; steamRise: number; zoom: number; shakeY: number;
}
class Shot67Controller extends BaseShotTimelineController<Shot67PhaseId, Shot67FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot67PhaseId, intensity = 1.0): Shot67FrameState {
    const tick = phaseMode === "hack" ? 110 : phaseMode === "blackout" ? 360 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const k = SHOT_CLAMP(intensity, 0.3, 1.6);
    const swing = Math.sin(localTimeSec * 4.8);
    const impact = Math.pow(Math.max(0, Math.cos(localTimeSec * 4.8 - 0.5)), 4);
    const skyGlitch = SHOT_SMOOTHSTEP((progress - 0.28) / 0.54);
    const activeFocus: "hack" | "blackout" = phaseMode === "hack" ? "hack" : phaseMode === "blackout" ? "blackout" : progress < 0.52 ? "hack" : "blackout";
    return {
      frameIndex: tick, globalTimeSec: this.startSec + localTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "hack" ? "Hacks Sparking Roots & Tree Shorts" : "Fake Sky Glitches to Real Stars",
      voText: this.voText,
      axeSwingDeg: -58 + swing * 52,
      strikeImpact: impact * k,
      sparkIntensity: (0.45 + 0.55 * skyGlitch + impact * 0.45) * k,
      skyGlitch,
      hatchFlapDeg: Math.abs(Math.sin(localTimeSec * 7.2)) * 34 * (0.35 + skyGlitch * 0.65),
      steamRise: (localTimeSec * 0.55) % 1,
      zoom: 1.04 - skyGlitch * 0.05,
      shakeY: impact * 2.2 * k,
    };
  }
}
export const shot67Controller = new Shot67Controller({
  startSec: SHOT67_START_SEC, durationSec: SHOT67_DURATION_SEC, voText: SHOT67_VO_TEXT,
  validPhases: ["auto", "hack", "blackout"], defaultSettings: DEFAULT_SHOT67_SETTINGS,
});

/* ── SHOT 68: Gamemakers Restore Power & Volcano Erupts ──────────────────── */
export type Shot68PhaseId = "auto" | "switches" | "eruption";
export type Shot68Settings = BaseShot41To50Settings<Shot68PhaseId>;
export const SHOT68_START_SEC = 434.0;
export const SHOT68_DURATION_SEC = 8.0;
export const SHOT68_TOTAL_TICKS = 480;
export const SHOT68_VO_TEXT =
  "Then the Gamemakers fixed the power and hit back hard. The snowcapped mountain blew its top. It was a fake volcano.";
export const DEFAULT_SHOT68_SETTINGS: Shot68Settings = {
  phaseMode: "auto", playbackTick: 280, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot68FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "switches" | "eruption"; phaseLabel: string; voText: string;
  controlMix: number; eruptionT: number; switchAngleDeg: number;
  shockwaveRadius: number; quakeX: number; quakeY: number; magmaIntensity: number; zoom: number;
}
class Shot68Controller extends BaseShotTimelineController<Shot68PhaseId, Shot68FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot68PhaseId, intensity = 1.0): Shot68FrameState {
    const tick = phaseMode === "switches" ? 75 : phaseMode === "eruption" ? 365 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const k = SHOT_CLAMP(intensity, 0.3, 1.6);
    const controlMix = phaseMode === "switches" ? 1 : phaseMode === "eruption" ? 0 : 1 - SHOT_SMOOTHSTEP((progress - 0.24) / 0.14);
    const eruptionT = SHOT_SMOOTHSTEP((progress - 0.30) / 0.62);
    const activeFocus: "switches" | "eruption" = phaseMode === "switches" ? "switches" : phaseMode === "eruption" ? "eruption" : controlMix > 0.45 ? "switches" : "eruption";
    return {
      frameIndex: tick, globalTimeSec: this.startSec + localTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "switches" ? "Gamemakers Slam Red Power Switches" : "Snowcapped Peak Blows Into Volcano",
      voText: this.voText, controlMix, eruptionT,
      switchAngleDeg: SHOT_LERP(-36, 36, SHOT_SMOOTHSTEP((progress - 0.06) / 0.16)),
      shockwaveRadius: eruptionT * 420,
      quakeX: Math.sin(localTimeSec * 28) * eruptionT * 2.8 * k,
      quakeY: Math.cos(localTimeSec * 33) * eruptionT * 2.0 * k,
      magmaIntensity: (0.25 + eruptionT * 0.95) * k,
      zoom: SHOT_LERP(1.06, 0.98, eruptionT),
    };
  }
}
export const shot68Controller = new Shot68Controller({
  startSec: SHOT68_START_SEC, durationSec: SHOT68_DURATION_SEC, voText: SHOT68_VO_TEXT,
  validPhases: ["auto", "switches", "eruption"], defaultSettings: DEFAULT_SHOT68_SETTINGS,
});

/* ── SHOT 69: Chemical Lava & Crystal Ash Chase ──────────────────────────── */
export type Shot69PhaseId = "auto" | "surge" | "ash";
export type Shot69Settings = BaseShot41To50Settings<Shot69PhaseId>;
export const SHOT69_START_SEC = 442.0;
export const SHOT69_DURATION_SEC = 4.0;
export const SHOT69_TOTAL_TICKS = 240;
export const SHOT69_VO_TEXT =
  "Burning chemical lava and glass-like ash poured down the slopes, taking out twelve tributes at once.";
export const DEFAULT_SHOT69_SETTINGS: Shot69Settings = {
  phaseMode: "auto", playbackTick: 120, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot69FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "surge" | "ash"; phaseLabel: string; voText: string;
  lavaFlowT: number; stridePhase: number; fleeOffsetX: number; ashIntensity: number; zoom: number;
}
class Shot69Controller extends BaseShotTimelineController<Shot69PhaseId, Shot69FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot69PhaseId, intensity = 1.0): Shot69FrameState {
    const tick = phaseMode === "surge" ? 65 : phaseMode === "ash" ? 195 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const k = SHOT_CLAMP(intensity, 0.3, 1.6);
    const activeFocus: "surge" | "ash" = phaseMode === "surge" ? "surge" : phaseMode === "ash" ? "ash" : progress < 0.55 ? "surge" : "ash";
    return {
      frameIndex: tick, globalTimeSec: this.startSec + localTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "surge" ? "Gel-Lava Surges Down Volcanic Slopes" : "Crystal Ash & 12 Distant Cannons",
      voText: this.voText,
      lavaFlowT: SHOT_SMOOTHSTEP(progress),
      stridePhase: localTimeSec * 12.6,
      fleeOffsetX: SHOT_LERP(-22, 66, progress),
      ashIntensity: (0.45 + progress * 0.55) * k,
      zoom: 1.01 + progress * 0.05,
    };
  }
}
export const shot69Controller = new Shot69Controller({
  startSec: SHOT69_START_SEC, durationSec: SHOT69_DURATION_SEC, voText: SHOT69_VO_TEXT,
  validPhases: ["auto", "surge", "ash"], defaultSettings: DEFAULT_SHOT69_SETTINGS,
});

/* ── SHOT 70: Act 3 Sting — Rain & Northward Resolve ─────────────────────── */
export type Shot70PhaseId = "auto" | "shelter" | "north";
export type Shot70Settings = BaseShot41To50Settings<Shot70PhaseId>;
export const SHOT70_START_SEC = 446.0;
export const SHOT70_DURATION_SEC = 4.0;
export const SHOT70_TOTAL_TICKS = 240;
export const SHOT70_VO_TEXT =
  "Ash-streaked beneath knotted oak roots, Haymitch gripped Ampert's axe and looked north toward the humming hedge.";
export const DEFAULT_SHOT70_SETTINGS: Shot70Settings = {
  phaseMode: "auto", playbackTick: 120, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot70FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "shelter" | "north"; phaseLabel: string; voText: string;
  rainPhase: number; axeLiftT: number; steamPulse: number; zoom: number;
}
class Shot70Controller extends BaseShotTimelineController<Shot70PhaseId, Shot70FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot70PhaseId, intensity = 1.0): Shot70FrameState {
    const tick = phaseMode === "shelter" ? 40 : phaseMode === "north" ? 210 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const k = SHOT_CLAMP(intensity, 0.3, 1.6);
    const axeLiftT = SHOT_SMOOTHSTEP((progress - 0.18) / 0.56);
    const activeFocus: "shelter" | "north" = phaseMode === "shelter" ? "shelter" : phaseMode === "north" ? "north" : progress < 0.48 ? "shelter" : "north";
    return {
      frameIndex: tick, globalTimeSec: this.startSec + localTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "shelter" ? "Cooling Rain Sizzles Over Hot Ash" : "Locks Eyes North on the Hedge Wall",
      voText: this.voText,
      rainPhase: localTimeSec * 2.2 * k,
      axeLiftT,
      steamPulse: (0.4 + 0.6 * Math.abs(Math.sin(localTimeSec * 1.9))) * k,
      zoom: SHOT_LERP(1.06, 1.0, axeLiftT),
    };
  }
}
export const shot70Controller = new Shot70Controller({
  startSec: SHOT70_START_SEC, durationSec: SHOT70_DURATION_SEC, voText: SHOT70_VO_TEXT,
  validPhases: ["auto", "shelter", "north"], defaultSettings: DEFAULT_SHOT70_SETTINGS,
});

/* ── SHOT 71: Slick Black Lava Crust to Hedge Wall ───────────────────────── */
export type Shot71PhaseId = "auto" | "crust" | "gap";
export type Shot71Settings = BaseShot41To50Settings<Shot71PhaseId>;
export const SHOT71_START_SEC = 450.0;
export const SHOT71_DURATION_SEC = 7.0;
export const SHOT71_TOTAL_TICKS = 420;
export const SHOT71_VO_TEXT =
  "Half the arena burned under hard, slippery lava. Haymitch ran north to find the main generator and shut the Games down.";
export const DEFAULT_SHOT71_SETTINGS: Shot71Settings = {
  phaseMode: "auto", playbackTick: 210, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot71FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "crust" | "gap"; phaseLabel: string; voText: string;
  haymitchX: number; leapArcY: number; stridePhase: number; scrollX: number; steamAmt: number; zoom: number;
}
class Shot71Controller extends BaseShotTimelineController<Shot71PhaseId, Shot71FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot71PhaseId, intensity = 1.0): Shot71FrameState {
    const tick = phaseMode === "crust" ? 110 : phaseMode === "gap" ? 365 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const leap = Math.max(0, Math.sin(SHOT_CLAMP((progress - 0.34) / 0.24, 0, 1) * Math.PI));
    const activeFocus: "crust" | "gap" = phaseMode === "crust" ? "crust" : phaseMode === "gap" ? "gap" : progress < 0.56 ? "crust" : "gap";
    return {
      frameIndex: tick, globalTimeSec: this.startSec + localTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "crust" ? "Leaping Smoking Obsidian Lava Cracks" : "Sprinting Into the Northern Hedge Gap",
      voText: this.voText,
      haymitchX: SHOT_LERP(142, 496, SHOT_SMOOTHSTEP(progress)),
      leapArcY: -leap * 22,
      stridePhase: localTimeSec * 12.2,
      scrollX: SHOT_LERP(0, 140, progress),
      steamAmt: SHOT_CLAMP(intensity, 0.3, 1.6),
      zoom: 1.02 + progress * 0.05,
    };
  }
}
export const shot71Controller = new Shot71Controller({
  startSec: SHOT71_START_SEC, durationSec: SHOT71_DURATION_SEC, voText: SHOT71_VO_TEXT,
  validPhases: ["auto", "crust", "gap"], defaultSettings: DEFAULT_SHOT71_SETTINGS,
});

/* ── SHOT 72: Hedge Maze Exit & Career Ambush ────────────────────────────── */
export type Shot72PhaseId = "auto" | "maze" | "ambush";
export type Shot72Settings = BaseShot41To50Settings<Shot72PhaseId>;
export const SHOT72_START_SEC = 457.0;
export const SHOT72_DURATION_SEC = 8.0;
export const SHOT72_TOTAL_TICKS = 480;
export const SHOT72_VO_TEXT =
  "He got lost in a giant green hedge maze until a rabbit led him out. Right at the exit, three big Careers jumped him: Panache, Barba, and Angler.";
export const DEFAULT_SHOT72_SETTINGS: Shot72Settings = {
  phaseMode: "auto", playbackTick: 280, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot72FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "maze" | "ambush"; phaseLabel: string; voText: string;
  rabbitX: number; rabbitHopY: number; exitT: number; ambushT: number; stridePhase: number; zoom: number;
}
class Shot72Controller extends BaseShotTimelineController<Shot72PhaseId, Shot72FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot72PhaseId, intensity = 1.0): Shot72FrameState {
    const tick = phaseMode === "maze" ? 90 : phaseMode === "ambush" ? 390 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const exitT = SHOT_SMOOTHSTEP((progress - 0.14) / 0.36);
    const ambushT = SHOT_SMOOTHSTEP((progress - 0.50) / 0.38);
    const hops = Math.abs(Math.sin(localTimeSec * 8.5));
    const activeFocus: "maze" | "ambush" = phaseMode === "maze" ? "maze" : phaseMode === "ambush" ? "ambush" : progress < 0.48 ? "maze" : "ambush";
    return {
      frameIndex: tick, globalTimeSec: this.startSec + localTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "maze" ? "White Rabbit Leads Out of Hedge Maze" : "Panache, Barba & Angler Ambush",
      voText: this.voText,
      rabbitX: SHOT_LERP(344, 598, exitT),
      rabbitHopY: -hops * 10 * (1 - ambushT * 0.7),
      exitT, ambushT,
      stridePhase: localTimeSec * 11.4 * SHOT_CLAMP(intensity, 0.3, 1.6),
      zoom: SHOT_LERP(1.12, 1.0, ambushT),
    };
  }
}
export const shot72Controller = new Shot72Controller({
  startSec: SHOT72_START_SEC, durationSec: SHOT72_DURATION_SEC, voText: SHOT72_VO_TEXT,
  validPhases: ["auto", "maze", "ambush"], defaultSettings: DEFAULT_SHOT72_SETTINGS,
});

/* ── SHOT 73: Close-Quarters Duel — Barba & Angler ───────────────────────── */
export type Shot73PhaseId = "auto" | "barba" | "angler";
export type Shot73Settings = BaseShot41To50Settings<Shot73PhaseId>;
export const SHOT73_START_SEC = 465.0;
export const SHOT73_DURATION_SEC = 8.0;
export const SHOT73_TOTAL_TICKS = 480;
export const SHOT73_VO_TEXT =
  "Haymitch blocked Barba's trident and struck her down. He cut Angler's leg and stopped him with his axe.";
export const DEFAULT_SHOT73_SETTINGS: Shot73Settings = {
  phaseMode: "auto", playbackTick: 240, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot73FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "barba" | "angler"; phaseLabel: string; voText: string;
  barbaFallT: number; anglerFallT: number; clashSpark: number;
  axeAngleDeg: number; panacheAdvanceT: number; zoom: number;
}
class Shot73Controller extends BaseShotTimelineController<Shot73PhaseId, Shot73FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot73PhaseId, intensity = 1.0): Shot73FrameState {
    const tick = phaseMode === "barba" ? 130 : phaseMode === "angler" ? 360 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const k = SHOT_CLAMP(intensity, 0.3, 1.6);
    const barbaFallT = SHOT_SMOOTHSTEP((progress - 0.30) / 0.24);
    const anglerFallT = SHOT_SMOOTHSTEP((progress - 0.64) / 0.26);
    const activeFocus: "barba" | "angler" = phaseMode === "barba" ? "barba" : phaseMode === "angler" ? "angler" : progress < 0.52 ? "barba" : "angler";
    return {
      frameIndex: tick, globalTimeSec: this.startSec + localTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "barba" ? "Blocks Barba's Trident With Axe" : "Sweeps Angler Back Into Clover",
      voText: this.voText, barbaFallT, anglerFallT,
      clashSpark: (Math.pow(Math.abs(Math.cos(localTimeSec * 4.2)), 4)) * k,
      axeAngleDeg: -36 + Math.sin(localTimeSec * 5.6) * 44,
      panacheAdvanceT: SHOT_SMOOTHSTEP((progress - 0.56) / 0.4),
      zoom: 1.03 + progress * 0.04,
    };
  }
}
export const shot73Controller = new Shot73Controller({
  startSec: SHOT73_START_SEC, durationSec: SHOT73_DURATION_SEC, voText: SHOT73_VO_TEXT,
  validPhases: ["auto", "barba", "angler"], defaultSettings: DEFAULT_SHOT73_SETTINGS,
});

/* ── SHOT 74: Panache Knocks Axe Away — Poison Dart Strikes! ─────────────── */
export type Shot74PhaseId = "auto" | "sword" | "dart";
export type Shot74Settings = BaseShot41To50Settings<Shot74PhaseId>;
export const SHOT74_START_SEC = 473.0;
export const SHOT74_DURATION_SEC = 8.0;
export const SHOT74_TOTAL_TICKS = 480;
export const SHOT74_VO_TEXT =
  "Then huge Panache knocked Haymitch's axe away and raised his sword. Suddenly, a sharp dart hit Panache in the throat.";
export const DEFAULT_SHOT74_SETTINGS: Shot74Settings = {
  phaseMode: "auto", playbackTick: 290, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot74FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "sword" | "dart"; phaseLabel: string; voText: string;
  axeSpinT: number; dartFlightT: number; dartHitT: number; panacheFallT: number;
  swordRaiseDeg: number; hedgeRustle: number; zoom: number;
}
class Shot74Controller extends BaseShotTimelineController<Shot74PhaseId, Shot74FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot74PhaseId, intensity = 1.0): Shot74FrameState {
    const tick = phaseMode === "sword" ? 130 : phaseMode === "dart" ? 345 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const axeSpinT = SHOT_SMOOTHSTEP((progress - 0.08) / 0.3);
    const dartFlightT = SHOT_SMOOTHSTEP((progress - 0.44) / 0.14);
    const dartHitT = SHOT_SMOOTHSTEP((progress - 0.56) / 0.10);
    const panacheFallT = SHOT_SMOOTHSTEP((progress - 0.72) / 0.24);
    const activeFocus: "sword" | "dart" = phaseMode === "sword" ? "sword" : phaseMode === "dart" ? "dart" : progress < 0.5 ? "sword" : "dart";
    return {
      frameIndex: tick, globalTimeSec: this.startSec + localTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "sword" ? "Panache Knocks Axe Away Raising Blade" : "Poison Dart Hits Panache in Throat",
      voText: this.voText, axeSpinT, dartFlightT, dartHitT, panacheFallT,
      swordRaiseDeg: SHOT_LERP(-82, 18, panacheFallT),
      hedgeRustle: Math.sin(localTimeSec * 9.0) * dartHitT * SHOT_CLAMP(intensity, 0.3, 1.6),
      zoom: SHOT_LERP(1.0, 1.08, dartHitT * (1 - panacheFallT * 0.4)),
    };
  }
}
export const shot74Controller = new Shot74Controller({
  startSec: SHOT74_START_SEC, durationSec: SHOT74_DURATION_SEC, voText: SHOT74_VO_TEXT,
  validPhases: ["auto", "sword", "dart"], defaultSettings: DEFAULT_SHOT74_SETTINGS,
});
