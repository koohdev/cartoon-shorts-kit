import {
  BaseShotTimelineController,
  SHOT_CLAMP,
  SHOT_EASE_OUT_CUBIC,
  SHOT_LERP,
  SHOT_SMOOTHSTEP,
  type BaseShot41To50Settings,
} from "./sotrShot41To50Base";

/* ── SHOT 41: Training Brawl — Panache Attacks, Peacekeepers Stun ────────── */
export type Shot41PhaseId = "auto" | "lunge" | "stun";
export type Shot41Settings = BaseShot41To50Settings<Shot41PhaseId>;
export const SHOT41_START_SEC = 228.0;
export const SHOT41_DURATION_SEC = 8.0;
export const SHOT41_TOTAL_TICKS = 480;
export const SHOT41_VO_TEXT =
  "At the training test, a huge District 1 boy named Panache attacked Haymitch. Guards shocked Panache and dragged him off.";
export const DEFAULT_SHOT41_SETTINGS: Shot41Settings = {
  phaseMode: "auto", playbackTick: 280, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot41FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "lunge" | "stun"; phaseLabel: string; voText: string;
  lungeT: number; stunT: number; dragT: number;
  haymitchX: number; panacheX: number; panacheTiltDeg: number; guardAdvanceT: number;
  arcFlicker: number; rackShakeDeg: number; chalkPuff: number;
  stridePhase: number; zoom: number; shakeX: number; shakeY: number;
}
class Shot41Controller extends BaseShotTimelineController<Shot41PhaseId, Shot41FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot41PhaseId, intensity = 1.0): Shot41FrameState {
    const tick = phaseMode === "lunge" ? 110 : phaseMode === "stun" ? 310 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const globalTimeSec = this.startSec + localTimeSec;
    const lungeT = SHOT_SMOOTHSTEP((progress - 0.04) / 0.30);
    const stunT = SHOT_SMOOTHSTEP((progress - 0.34) / 0.24);
    const dragT = SHOT_SMOOTHSTEP((progress - 0.68) / 0.28);
    const k = SHOT_CLAMP(intensity, 0.3, 1.6);
    const activeFocus: "lunge" | "stun" = phaseMode === "lunge" ? "lunge" : phaseMode === "stun" ? "stun" : progress < 0.38 ? "lunge" : "stun";
    const shockOsc = Math.sin(localTimeSec * 42) * stunT * (1 - dragT * 0.55);
    return {
      frameIndex: tick, globalTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "lunge" ? "Panache Lunges at Haymitch" : dragT > 0.25 ? "Guards Haul Panache Away" : "Blue Stun Batons Drop Panache",
      voText: this.voText, lungeT, stunT, dragT,
      haymitchX: SHOT_LERP(286, 206, lungeT) - stunT * 10,
      panacheX: SHOT_LERP(468, 344, lungeT) + dragT * 124,
      panacheTiltDeg: -6 * lungeT + stunT * 18 * (1 - dragT * 0.3) + shockOsc * 2.2,
      guardAdvanceT: SHOT_SMOOTHSTEP((progress - 0.28) / 0.22),
      arcFlicker: (0.4 + 0.6 * Math.abs(Math.sin(localTimeSec * 36))) * stunT * k,
      rackShakeDeg: Math.sin(localTimeSec * 28) * Math.exp(-Math.max(0, progress - 0.34) * 4) * (progress > 0.18 ? 3.2 : 0) * k,
      chalkPuff: Math.min(1.4, (lungeT * 0.6 + stunT * 0.5) * k),
      stridePhase: localTimeSec * 7.2,
      zoom: 1.03 + lungeT * 0.05 + stunT * 0.03,
      shakeX: shockOsc * 1.4 * k,
      shakeY: Math.cos(localTimeSec * 38) * stunT * (1 - dragT * 0.6) * 0.9 * k,
    };
  }
}
export const shot41Controller = new Shot41Controller({
  startSec: SHOT41_START_SEC, durationSec: SHOT41_DURATION_SEC, voText: SHOT41_VO_TEXT,
  validPhases: ["auto", "lunge", "stun"], defaultSettings: DEFAULT_SHOT41_SETTINGS,
});

/* ── SHOT 42: Score of 1 — Holographic Scoreboard & Defiant Couch ────────── */
export type Shot42PhaseId = "auto" | "scoreboard" | "smirk";
export type Shot42Settings = BaseShot41To50Settings<Shot42PhaseId>;
export const SHOT42_START_SEC = 236.0;
export const SHOT42_DURATION_SEC = 8.0;
export const SHOT42_TOTAL_TICKS = 480;
export const SHOT42_VO_TEXT =
  "When the scores came out, the Gamemakers gave Haymitch a score of 1—the lowest score possible. They wanted him to look weak.";
export const DEFAULT_SHOT42_SETTINGS: Shot42Settings = {
  phaseMode: "auto", playbackTick: 260, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot42FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "scoreboard" | "smirk"; phaseLabel: string; voText: string;
  panT: number; holoPulse: number; scanOffset: number;
  rollY: number; rollRotDeg: number; smirkHeadDeg: number; zoom: number;
}
class Shot42Controller extends BaseShotTimelineController<Shot42PhaseId, Shot42FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot42PhaseId, intensity = 1.0): Shot42FrameState {
    const tick = phaseMode === "scoreboard" ? 70 : phaseMode === "smirk" ? 340 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const globalTimeSec = this.startSec + localTimeSec;
    const panT = SHOT_SMOOTHSTEP((progress - 0.16) / 0.46);
    const activeFocus: "scoreboard" | "smirk" = phaseMode === "scoreboard" ? "scoreboard" : phaseMode === "smirk" ? "smirk" : progress < 0.42 ? "scoreboard" : "smirk";
    const tossLoop = (localTimeSec * 0.85) % 1;
    const tossArc = Math.sin(tossLoop * Math.PI);
    return {
      frameIndex: tick, globalTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "scoreboard" ? "Holo-Board Flashes Score: 1" : "Haymitch Smirks on Lounge Couch",
      voText: this.voText, panT,
      holoPulse: (0.72 + 0.28 * Math.sin(localTimeSec * 4.8)) * SHOT_CLAMP(intensity, 0.3, 1.6),
      scanOffset: (localTimeSec * 42) % 120,
      rollY: -tossArc * 26,
      rollRotDeg: tossLoop * 180,
      smirkHeadDeg: -3 + panT * 5,
      zoom: 1.04 + (1 - panT) * 0.04,
    };
  }
}
export const shot42Controller = new Shot42Controller({
  startSec: SHOT42_START_SEC, durationSec: SHOT42_DURATION_SEC, voText: SHOT42_VO_TEXT,
  validPhases: ["auto", "scoreboard", "smirk"], defaultSettings: DEFAULT_SHOT42_SETTINGS,
});

/* ── SHOT 43: Vertical Elevator Lift into Emerald Daylight ───────────────── */
export type Shot43PhaseId = "auto" | "tube" | "emerge";
export type Shot43Settings = BaseShot41To50Settings<Shot43PhaseId>;
export const SHOT43_START_SEC = 244.0;
export const SHOT43_DURATION_SEC = 8.0;
export const SHOT43_TOTAL_TICKS = 480;
export const SHOT43_VO_TEXT =
  "The next morning, forty-eight kids rose into the arena. It looked like a dream.";
export const DEFAULT_SHOT43_SETTINGS: Shot43Settings = {
  phaseMode: "auto", playbackTick: 320, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot43FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "tube" | "emerge"; phaseLabel: string; voText: string;
  liftT: number; daylightBloom: number; windSway: number;
  pedestalOffsetY: number; worldOffsetY: number; zoom: number;
}
class Shot43Controller extends BaseShotTimelineController<Shot43PhaseId, Shot43FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot43PhaseId, intensity = 1.0): Shot43FrameState {
    const tick = phaseMode === "tube" ? 65 : phaseMode === "emerge" ? 390 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const globalTimeSec = this.startSec + localTimeSec;
    const liftT = SHOT_EASE_OUT_CUBIC(SHOT_CLAMP((progress - 0.05) / 0.72, 0, 1));
    const activeFocus: "tube" | "emerge" = phaseMode === "tube" ? "tube" : phaseMode === "emerge" ? "emerge" : liftT < 0.45 ? "tube" : "emerge";
    return {
      frameIndex: tick, globalTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "tube" ? "Hydraulic Launch Tube Ascends" : "48 White-Cloaked Tributes Emerge",
      voText: this.voText, liftT,
      daylightBloom: SHOT_SMOOTHSTEP((liftT - 0.28) / 0.52) * SHOT_CLAMP(intensity, 0.3, 1.6),
      windSway: Math.sin(localTimeSec * 2.6) * (0.2 + 0.8 * liftT) * SHOT_CLAMP(intensity, 0.3, 1.6),
      pedestalOffsetY: SHOT_LERP(86, 0, liftT),
      worldOffsetY: SHOT_LERP(-145, 0, liftT),
      zoom: SHOT_LERP(1.12, 1.0, liftT),
    };
  }
}
export const shot43Controller = new Shot43Controller({
  startSec: SHOT43_START_SEC, durationSec: SHOT43_DURATION_SEC, voText: SHOT43_VO_TEXT,
  validPhases: ["auto", "tube", "emerge"], defaultSettings: DEFAULT_SHOT43_SETTINGS,
});

/* ── SHOT 44: The Poison Paradise Meadow (2.5D Horizontal Parallax) ──────── */
export type Shot44PhaseId = "auto" | "flowers" | "mountain";
export type Shot44Settings = BaseShot41To50Settings<Shot44PhaseId>;
export const SHOT44_START_SEC = 252.0;
export const SHOT44_DURATION_SEC = 8.0;
export const SHOT44_TOTAL_TICKS = 480;
export const SHOT44_VO_TEXT =
  "Bright green grass stretched for miles. Bright red, yellow, and purple flowers grew in long rows. Blue clouds floated over a tall, snowcapped mountain.";
export const DEFAULT_SHOT44_SETTINGS: Shot44Settings = {
  phaseMode: "auto", playbackTick: 240, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot44FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "flowers" | "mountain"; phaseLabel: string; voText: string;
  panX: number; wavePhase: number; cloudDrift: number; butterflyT: number; zoom: number;
}
class Shot44Controller extends BaseShotTimelineController<Shot44PhaseId, Shot44FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot44PhaseId, intensity = 1.0): Shot44FrameState {
    const tick = phaseMode === "flowers" ? 90 : phaseMode === "mountain" ? 370 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const globalTimeSec = this.startSec + localTimeSec;
    const k = SHOT_CLAMP(intensity, 0.3, 1.6);
    const activeFocus: "flowers" | "mountain" = phaseMode === "flowers" ? "flowers" : phaseMode === "mountain" ? "mountain" : progress < 0.5 ? "flowers" : "mountain";
    return {
      frameIndex: tick, globalTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "flowers" ? "Toxic Flower Rows Ripple Like Waves" : "Snowcapped Peak Beneath Blue Clouds",
      voText: this.voText,
      panX: SHOT_LERP(-36, 38, SHOT_SMOOTHSTEP(progress)),
      wavePhase: localTimeSec * 2.1 * k,
      cloudDrift: localTimeSec * 4.5,
      butterflyT: localTimeSec * 1.4,
      zoom: SHOT_LERP(1.04, 1.0, progress * 0.6),
    };
  }
}
export const shot44Controller = new Shot44Controller({
  startSec: SHOT44_START_SEC, durationSec: SHOT44_DURATION_SEC, voText: SHOT44_VO_TEXT,
  validPhases: ["auto", "flowers", "mountain"], defaultSettings: DEFAULT_SHOT44_SETTINGS,
});

/* ── SHOT 45: Countdown & Sprinter's Crouch ──────────────────────────────── */
export type Shot45PhaseId = "auto" | "crouch" | "launch";
export type Shot45Settings = BaseShot41To50Settings<Shot45PhaseId>;
export const SHOT45_START_SEC = 260.0;
export const SHOT45_DURATION_SEC = 8.0;
export const SHOT45_TOTAL_TICKS = 480;
export const SHOT45_VO_TEXT =
  "Many kids just stood there and stared at the view. Haymitch did not wait.";
export const DEFAULT_SHOT45_SETTINGS: Shot45Settings = {
  phaseMode: "auto", playbackTick: 320, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot45FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "crouch" | "launch"; phaseLabel: string; voText: string;
  countdownLabel: string; crouchT: number; launchT: number; gongRing: number;
  haymitchX: number; stridePhase: number; dustKick: number; zoom: number;
}
class Shot45Controller extends BaseShotTimelineController<Shot45PhaseId, Shot45FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot45PhaseId, intensity = 1.0): Shot45FrameState {
    const tick = phaseMode === "crouch" ? 160 : phaseMode === "launch" ? 410 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const globalTimeSec = this.startSec + localTimeSec;
    const crouchT = SHOT_SMOOTHSTEP((progress - 0.08) / 0.34);
    const launchT = SHOT_SMOOTHSTEP((progress - 0.64) / 0.28);
    const countdownLabel = progress < 0.25 ? "3" : progress < 0.46 ? "2" : progress < 0.64 ? "1" : "GONG";
    const activeFocus: "crouch" | "launch" = phaseMode === "crouch" ? "crouch" : phaseMode === "launch" ? "launch" : progress < 0.64 ? "crouch" : "launch";
    const k = SHOT_CLAMP(intensity, 0.3, 1.6);
    return {
      frameIndex: tick, globalTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "crouch" ? `Countdown ${countdownLabel} · Coiled Crouch` : "Gong! Haymitch Explodes First",
      voText: this.voText, countdownLabel, crouchT, launchT,
      gongRing: progress >= 0.64 ? Math.max(0, 1 - (progress - 0.64) * 3.0) * k : 0,
      haymitchX: SHOT_LERP(416, 260, launchT),
      stridePhase: localTimeSec * 12.5,
      dustKick: launchT * k,
      zoom: SHOT_LERP(1.0, 1.08, crouchT * (1 - launchT * 0.45)),
    };
  }
}
export const shot45Controller = new Shot45Controller({
  startSec: SHOT45_START_SEC, durationSec: SHOT45_DURATION_SEC, voText: SHOT45_VO_TEXT,
  validPhases: ["auto", "crouch", "launch"], defaultSettings: DEFAULT_SHOT45_SETTINGS,
});
