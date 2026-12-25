import {
  BaseShotTimelineController,
  SHOT_CLAMP,
  SHOT_LERP,
  SHOT_SMOOTHSTEP,
  type BaseShot41To50Settings,
} from "./sotrShot41To50Base";

/* ── SHOT 75: Maysilee Steps Out With Wooden Blowgun ─────────────────────── */
export type Shot75PhaseId = "auto" | "emerge" | "alliance";
export type Shot75Settings = BaseShot41To50Settings<Shot75PhaseId>;
export const SHOT75_START_SEC = 481.0;
export const SHOT75_DURATION_SEC = 7.0;
export const SHOT75_TOTAL_TICKS = 420;
export const SHOT75_VO_TEXT =
  "Maysilee Donner stepped out of the bushes holding a wooden blowgun dipped in arena poison. She saved Haymitch's life.";
export const DEFAULT_SHOT75_SETTINGS: Shot75Settings = {
  phaseMode: "auto", playbackTick: 210, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot75FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "emerge" | "alliance"; phaseLabel: string; voText: string;
  emergeT: number; handReachT: number; hayRiseT: number; fernPart: number; zoom: number;
}
class Shot75Controller extends BaseShotTimelineController<Shot75PhaseId, Shot75FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot75PhaseId, intensity = 1.0): Shot75FrameState {
    const tick = phaseMode === "emerge" ? 90 : phaseMode === "alliance" ? 360 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const emergeT = SHOT_SMOOTHSTEP((progress - 0.08) / 0.42);
    const handReachT = SHOT_SMOOTHSTEP((progress - 0.44) / 0.30);
    const hayRiseT = SHOT_SMOOTHSTEP((progress - 0.62) / 0.34);
    const activeFocus: "emerge" | "alliance" = phaseMode === "emerge" ? "emerge" : phaseMode === "alliance" ? "alliance" : progress < 0.5 ? "emerge" : "alliance";
    return {
      frameIndex: tick, globalTimeSec: this.startSec + localTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "emerge" ? "Maysilee Steps Out Lowering Blowgun" : "Pulls Haymitch Upright as Allies",
      voText: this.voText, emergeT, handReachT, hayRiseT,
      fernPart: emergeT * SHOT_CLAMP(intensity, 0.3, 1.6),
      zoom: SHOT_LERP(1.06, 1.01, hayRiseT),
    };
  }
}
export const shot75Controller = new Shot75Controller({
  startSec: SHOT75_START_SEC, durationSec: SHOT75_DURATION_SEC, voText: SHOT75_VO_TEXT,
  validPhases: ["auto", "emerge", "alliance"], defaultSettings: DEFAULT_SHOT75_SETTINGS,
});

/* ── SHOT 76: Bear-Sized Porcupine Mutt Battle ───────────────────────────── */
export type Shot76PhaseId = "auto" | "volley" | "counter";
export type Shot76Settings = BaseShot41To50Settings<Shot76PhaseId>;
export const SHOT76_START_SEC = 488.0;
export const SHOT76_DURATION_SEC = 8.0;
export const SHOT76_TOTAL_TICKS = 480;
export const SHOT76_VO_TEXT =
  "From that moment, Haymitch and Maysilee fought as a team. They fought off a bear-sized porcupine mutt shooting metal quills.";
export const DEFAULT_SHOT76_SETTINGS: Shot76Settings = {
  phaseMode: "auto", playbackTick: 240, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot76FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "volley" | "counter"; phaseLabel: string; voText: string;
  quillPhase: number; axeThrowT: number; beastRecoilT: number; tarpFlex: number; zoom: number;
}
class Shot76Controller extends BaseShotTimelineController<Shot76PhaseId, Shot76FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot76PhaseId, intensity = 1.0): Shot76FrameState {
    const tick = phaseMode === "volley" ? 130 : phaseMode === "counter" ? 370 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const k = SHOT_CLAMP(intensity, 0.3, 1.6);
    const axeThrowT = SHOT_SMOOTHSTEP((progress - 0.48) / 0.24);
    const beastRecoilT = SHOT_SMOOTHSTEP((progress - 0.68) / 0.26);
    const activeFocus: "volley" | "counter" = phaseMode === "volley" ? "volley" : phaseMode === "counter" ? "counter" : progress < 0.52 ? "volley" : "counter";
    return {
      frameIndex: tick, globalTimeSec: this.startSec + localTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "volley" ? "Tarp Deflects Metal Quill Volley" : "Axe Throw Drives Porcupine Mutt Back",
      voText: this.voText,
      quillPhase: (localTimeSec * 2.4 * k) % 1,
      axeThrowT, beastRecoilT,
      tarpFlex: Math.abs(Math.sin(localTimeSec * 10.5)) * 5 * k,
      zoom: 1.02 + Math.sin(progress * Math.PI) * 0.04,
    };
  }
}
export const shot76Controller = new Shot76Controller({
  startSec: SHOT76_START_SEC, durationSec: SHOT76_DURATION_SEC, voText: SHOT76_VO_TEXT,
  validPhases: ["auto", "volley", "counter"], defaultSettings: DEFAULT_SHOT76_SETTINGS,
});

/* ── SHOT 77: Four Tributes Crash Three Gamemakers at Berm Hatch ─────────── */
export type Shot77PhaseId = "auto" | "crash" | "standoff";
export type Shot77Settings = BaseShot41To50Settings<Shot77PhaseId>;
export const SHOT77_START_SEC = 496.0;
export const SHOT77_DURATION_SEC = 9.0;
export const SHOT77_TOTAL_TICKS = 540;
export const SHOT77_VO_TEXT =
  "Later, while running from Careers Silka and Maritte, all four tributes crashed into three Gamemakers fixing a broken trap in the woods.";
export const DEFAULT_SHOT77_SETTINGS: Shot77Settings = {
  phaseMode: "auto", playbackTick: 270, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot77FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "crash" | "standoff"; phaseLabel: string; voText: string;
  rushT: number; stridePhase: number; panicJolt: number; petalScatter: number; zoom: number;
}
class Shot77Controller extends BaseShotTimelineController<Shot77PhaseId, Shot77FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot77PhaseId, intensity = 1.0): Shot77FrameState {
    const tick = phaseMode === "crash" ? 130 : phaseMode === "standoff" ? 430 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const rushT = SHOT_SMOOTHSTEP((progress - 0.04) / 0.56);
    const activeFocus: "crash" | "standoff" = phaseMode === "crash" ? "crash" : phaseMode === "standoff" ? "standoff" : progress < 0.55 ? "crash" : "standoff";
    return {
      frameIndex: tick, globalTimeSec: this.startSec + localTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "crash" ? "Four Tributes Burst Through Poppies" : "Three Shocked Gamemakers Drop Tools",
      voText: this.voText, rushT,
      stridePhase: localTimeSec * 11.8 * (1 - rushT * 0.72),
      panicJolt: Math.sin(localTimeSec * 14) * rushT,
      petalScatter: (0.4 + rushT * 0.6) * SHOT_CLAMP(intensity, 0.3, 1.6),
      zoom: SHOT_LERP(1.0, 1.05, rushT),
    };
  }
}
export const shot77Controller = new Shot77Controller({
  startSec: SHOT77_START_SEC, durationSec: SHOT77_DURATION_SEC, voText: SHOT77_VO_TEXT,
  validPhases: ["auto", "crash", "standoff"], defaultSettings: DEFAULT_SHOT77_SETTINGS,
});

/* ── SHOT 78: Gamemakers Clash & Hovercraft Tear Gas ─────────────────────── */
export type Shot78PhaseId = "auto" | "strike" | "teargas";
export type Shot78Settings = BaseShot41To50Settings<Shot78PhaseId>;
export const SHOT78_START_SEC = 505.0;
export const SHOT78_DURATION_SEC = 8.0;
export const SHOT78_TOTAL_TICKS = 480;
export const SHOT78_VO_TEXT =
  "Maritte struck one Gamemaker with her trident, Maysilee hit the second with a poison dart, and the third fell headfirst into a pit—before a hovercraft dropped tear gas and forced them all to run.";
export const DEFAULT_SHOT78_SETTINGS: Shot78Settings = {
  phaseMode: "auto", playbackTick: 280, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot78FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "strike" | "teargas"; phaseLabel: string; voText: string;
  strikeT: number; pitFallT: number; hovercraftY: number; gasDensity: number;
  treeBendDeg: number; fleeX: number; zoom: number;
}
class Shot78Controller extends BaseShotTimelineController<Shot78PhaseId, Shot78FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot78PhaseId, intensity = 1.0): Shot78FrameState {
    const tick = phaseMode === "strike" ? 120 : phaseMode === "teargas" ? 390 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const k = SHOT_CLAMP(intensity, 0.3, 1.6);
    const strikeT = SHOT_SMOOTHSTEP((progress - 0.06) / 0.34);
    const pitFallT = SHOT_SMOOTHSTEP((progress - 0.24) / 0.28);
    const gasT = SHOT_SMOOTHSTEP((progress - 0.44) / 0.42);
    const activeFocus: "strike" | "teargas" = phaseMode === "strike" ? "strike" : phaseMode === "teargas" ? "teargas" : progress < 0.48 ? "strike" : "teargas";
    return {
      frameIndex: tick, globalTimeSec: this.startSec + localTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "strike" ? "Trident, Poison Dart & Berm Pit Fall" : "Hovercraft Drops Choking Tear Gas",
      voText: this.voText, strikeT, pitFallT,
      hovercraftY: SHOT_LERP(-68, 74, SHOT_SMOOTHSTEP((progress - 0.36) / 0.38)),
      gasDensity: (0.08 + gasT * 0.92) * k,
      treeBendDeg: gasT * 10 + Math.sin(localTimeSec * 8) * gasT * 2.5,
      fleeX: gasT * 84,
      zoom: SHOT_LERP(1.04, 0.98, gasT),
    };
  }
}
export const shot78Controller = new Shot78Controller({
  startSec: SHOT78_START_SEC, durationSec: SHOT78_DURATION_SEC, voText: SHOT78_VO_TEXT,
  validPhases: ["auto", "strike", "teargas"], defaultSettings: DEFAULT_SHOT78_SETTINGS,
});

/* ── SHOT 79: Blowtorch Through Hedge & Exploding Ladybugs ───────────────── */
export type Shot79PhaseId = "auto" | "torch" | "bugs";
export type Shot79Settings = BaseShot41To50Settings<Shot79PhaseId>;
export const SHOT79_START_SEC = 513.0;
export const SHOT79_DURATION_SEC = 9.0;
export const SHOT79_TOTAL_TICKS = 540;
export const SHOT79_VO_TEXT =
  "Haymitch and Maysilee then used a captured blowtorch and burning sticks to cut straight through the hedge wall, knocking exploding red ladybug mutts off their clothes as they pushed forward.";
export const DEFAULT_SHOT79_SETTINGS: Shot79Settings = {
  phaseMode: "auto", playbackTick: 270, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot79FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "torch" | "bugs"; phaseLabel: string; voText: string;
  torchSweepDeg: number; popPulse: number; pushProgress: number; flameScale: number; zoom: number;
}
class Shot79Controller extends BaseShotTimelineController<Shot79PhaseId, Shot79FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot79PhaseId, intensity = 1.0): Shot79FrameState {
    const tick = phaseMode === "torch" ? 130 : phaseMode === "bugs" ? 390 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const k = SHOT_CLAMP(intensity, 0.3, 1.6);
    const activeFocus: "torch" | "bugs" = phaseMode === "torch" ? "torch" : phaseMode === "bugs" ? "bugs" : progress < 0.5 ? "torch" : "bugs";
    return {
      frameIndex: tick, globalTimeSec: this.startSec + localTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "torch" ? "Blowtorch Cuts Burning Hedge Tunnel" : "Swatting Exploding Ladybug Mutts",
      voText: this.voText,
      torchSweepDeg: -16 + Math.sin(localTimeSec * 4.4) * 18,
      popPulse: Math.pow(Math.abs(Math.sin(localTimeSec * 5.2)), 3) * k,
      pushProgress: progress,
      flameScale: (0.85 + Math.sin(localTimeSec * 19) * 0.16) * k,
      zoom: SHOT_LERP(1.0, 1.07, progress),
    };
  }
}
export const shot79Controller = new Shot79Controller({
  startSec: SHOT79_START_SEC, durationSec: SHOT79_DURATION_SEC, voText: SHOT79_VO_TEXT,
  validPhases: ["auto", "torch", "bugs"], defaultSettings: DEFAULT_SHOT79_SETTINGS,
});

/* ── SHOT 80: Steep Limestone Cliff & Maysilee Splits Off ────────────────── */
export type Shot80PhaseId = "auto" | "pebble" | "split";
export type Shot80Settings = BaseShot41To50Settings<Shot80PhaseId>;
export const SHOT80_START_SEC = 522.0;
export const SHOT80_DURATION_SEC = 8.0;
export const SHOT80_TOTAL_TICKS = 480;
export const SHOT80_VO_TEXT =
  "On Day 6, they reached the far edge of the arena—a steep stone cliff dropping into nothing. They argued over what to do next, and Maysilee split off, walking back into the hedge first.";
export const DEFAULT_SHOT80_SETTINGS: Shot80Settings = {
  phaseMode: "auto", playbackTick: 240, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot80FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "pebble" | "split"; phaseLabel: string; voText: string;
  pebbleX: number; pebbleY: number; ripplePulse: number; maysileeX: number; stridePhase: number; zoom: number;
}
class Shot80Controller extends BaseShotTimelineController<Shot80PhaseId, Shot80FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot80PhaseId, intensity = 1.0): Shot80FrameState {
    const tick = phaseMode === "pebble" ? 120 : phaseMode === "split" ? 405 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const pT = SHOT_CLAMP(progress / 0.42, 0, 1);
    const bounce = pT < 0.55 ? pT / 0.55 : 1 - (pT - 0.55) / 0.45 * 0.65;
    const splitT = SHOT_SMOOTHSTEP((progress - 0.48) / 0.46);
    const activeFocus: "pebble" | "split" = phaseMode === "pebble" ? "pebble" : phaseMode === "split" ? "split" : progress < 0.5 ? "pebble" : "split";
    return {
      frameIndex: tick, globalTimeSec: this.startSec + localTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "pebble" ? "Pebble Rebounds Off Invisible Air" : "Maysilee Walks Back Into Hedge",
      voText: this.voText,
      pebbleX: SHOT_LERP(368, 526, bounce),
      pebbleY: 224 - Math.sin(bounce * Math.PI) * 34,
      ripplePulse: Math.max(0, 1 - Math.abs(pT - 0.55) * 4.5) * SHOT_CLAMP(intensity, 0.3, 1.6),
      maysileeX: SHOT_LERP(286, 118, splitT),
      stridePhase: localTimeSec * 9.8 * (splitT > 0.02 && splitT < 0.98 ? 1 : 0),
      zoom: SHOT_LERP(1.04, 0.98, splitT),
    };
  }
}
export const shot80Controller = new Shot80Controller({
  startSec: SHOT80_START_SEC, durationSec: SHOT80_DURATION_SEC, voText: SHOT80_VO_TEXT,
  validPhases: ["auto", "pebble", "split"], defaultSettings: DEFAULT_SHOT80_SETTINGS,
});

/* ── SHOT 81: Waterbird Mutts & Maysilee Farewell ────────────────────────── */
export type Shot81PhaseId = "auto" | "dive" | "farewell";
export type Shot81Settings = BaseShot41To50Settings<Shot81PhaseId>;
export const SHOT81_START_SEC = 530.0;
export const SHOT81_DURATION_SEC = 8.0;
export const SHOT81_TOTAL_TICKS = 480;
export const SHOT81_VO_TEXT =
  "Moments later, she screamed. Knife-beaked waterbird mutts dived out of the sky and attacked her inside the hedge. Haymitch sprinted back, swinging his axe wildly, and held Maysilee's hand as she slipped away.";
export const DEFAULT_SHOT81_SETTINGS: Shot81Settings = {
  phaseMode: "auto", playbackTick: 290, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot81FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "dive" | "farewell"; phaseLabel: string; voText: string;
  diveT: number; calmT: number; axeSlashDeg: number; featherDrift: number; zoom: number;
}
class Shot81Controller extends BaseShotTimelineController<Shot81PhaseId, Shot81FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot81PhaseId, intensity = 1.0): Shot81FrameState {
    const tick = phaseMode === "dive" ? 120 : phaseMode === "farewell" ? 395 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const calmT = SHOT_SMOOTHSTEP((progress - 0.50) / 0.34);
    const activeFocus: "dive" | "farewell" = phaseMode === "dive" ? "dive" : phaseMode === "farewell" ? "farewell" : progress < 0.52 ? "dive" : "farewell";
    return {
      frameIndex: tick, globalTimeSec: this.startSec + localTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "dive" ? "Knife-Beaked Waterbirds Dive on Hedge" : "Holding Maysilee's Hand in Feathers",
      voText: this.voText,
      diveT: progress,
      calmT,
      axeSlashDeg: (-42 + Math.sin(localTimeSec * 9.5) * 48) * (1 - calmT),
      featherDrift: (localTimeSec * 0.65) * SHOT_CLAMP(intensity, 0.3, 1.6),
      zoom: SHOT_LERP(1.0, 1.08, calmT),
    };
  }
}
export const shot81Controller = new Shot81Controller({
  startSec: SHOT81_START_SEC, durationSec: SHOT81_DURATION_SEC, voText: SHOT81_VO_TEXT,
  validPhases: ["auto", "dive", "farewell"], defaultSettings: DEFAULT_SHOT81_SETTINGS,
});

/* ── SHOT 82: Wellie & Silka Confrontation ───────────────────────────────── */
export type Shot82PhaseId = "auto" | "wellie" | "silka";
export type Shot82Settings = BaseShot41To50Settings<Shot82PhaseId>;
export const SHOT82_START_SEC = 538.0;
export const SHOT82_DURATION_SEC = 8.0;
export const SHOT82_TOTAL_TICKS = 480;
export const SHOT82_VO_TEXT =
  "With Maysilee gone, Haymitch found twelve-year-old Wellie from District 6, weak and starving in the woods. He tried to protect her, but District 1's Silka Sharp hunted them down and ended her—leaving only Haymitch and Silka alive.";
export const DEFAULT_SHOT82_SETTINGS: Shot82Settings = {
  phaseMode: "auto", playbackTick: 280, intensity: 1.0,
  showCaptions: true, layerHero: true, layerSupport: true, layerFx: true, layerBackdrop: true, playing: true,
};
export interface Shot82FrameState {
  frameIndex: number; globalTimeSec: number; localTimeSec: number; progress: number;
  activeFocus: "wellie" | "silka"; phaseLabel: string; voText: string;
  silkaCutT: number; silkaStepX: number; axeSpinDeg: number; mistPulse: number; zoom: number;
}
class Shot82Controller extends BaseShotTimelineController<Shot82PhaseId, Shot82FrameState> {
  public computeFrame(rawTick: number, phaseMode: Shot82PhaseId, intensity = 1.0): Shot82FrameState {
    const tick = phaseMode === "wellie" ? 110 : phaseMode === "silka" ? 395 : SHOT_CLAMP(Math.round(rawTick), 0, this.totalTicks - 1);
    const progress = tick / (this.totalTicks - 1);
    const localTimeSec = progress * this.durationSec;
    const silkaCutT = phaseMode === "wellie" ? 0 : phaseMode === "silka" ? 1 : SHOT_SMOOTHSTEP((progress - 0.44) / 0.16);
    const activeFocus: "wellie" | "silka" = phaseMode === "wellie" ? "wellie" : phaseMode === "silka" ? "silka" : silkaCutT < 0.5 ? "wellie" : "silka";
    return {
      frameIndex: tick, globalTimeSec: this.startSec + localTimeSec, localTimeSec, progress, activeFocus,
      phaseLabel: activeFocus === "wellie" ? "Sheltering Frail Wellie Beneath Roots" : "Silka Emerges — Final Two Alive",
      voText: this.voText, silkaCutT,
      silkaStepX: SHOT_LERP(566, 458, SHOT_SMOOTHSTEP((progress - 0.48) / 0.44)),
      axeSpinDeg: Math.sin(localTimeSec * 4.2) * 24,
      mistPulse: (0.45 + 0.55 * Math.sin(localTimeSec * 2.1)) * SHOT_CLAMP(intensity, 0.3, 1.6),
      zoom: SHOT_LERP(1.02, 1.07, silkaCutT),
    };
  }
}
export const shot82Controller = new Shot82Controller({
  startSec: SHOT82_START_SEC, durationSec: SHOT82_DURATION_SEC, voText: SHOT82_VO_TEXT,
  validPhases: ["auto", "wellie", "silka"], defaultSettings: DEFAULT_SHOT82_SETTINGS,
});
