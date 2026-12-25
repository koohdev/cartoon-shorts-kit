import {
  BaseShotTimelineController,
  SHOT_CLAMP,
  SHOT_EASE_OUT_CUBIC,
  SHOT_LERP,
  SHOT_SMOOTHSTEP,
  type BaseShot41To50Settings,
} from "./sotrShot41To50Base";

export const SHOT90_START_SEC = 593;
export const SHOT90_DURATION_SEC = 7;
export const SHOT90_FPS = 60;
export const SHOT90_TOTAL_TICKS = SHOT90_DURATION_SEC * SHOT90_FPS; // 420

export type Shot90PhaseId = "auto" | "match_cut" | "pour" | "look_up" | "sunrise_fade";

export type Shot90Settings = BaseShot41To50Settings<Shot90PhaseId>;

export interface Shot90FrameState {
  tick: number;
  frameIndex: number;
  progress: number;
  localTimeSec: number;
  globalTimeSec: number;
  phase: Exclude<Shot90PhaseId, "auto">;
  phaseLabel: string;
  /** Circular match-dissolve reveal from 16yo Haymitch into older Haymitch (0 = young close-up, 1 = full kitchen) */
  irisReveal: number;
  /** Opacity of the ghostly 16yo Haymitch match-cut layer */
  youngGhostOpacity: number;
  /** Right forearm rotation angle (deg) in Haymitch body space */
  armAngleDeg: number;
  /** Liquor bottle tilt angle (deg) — holds paused tilted over glass rim during look_up & sunrise_fade */
  bottleTiltDeg: number;
  /** Clear liquor pouring stream opacity (1 pouring steadily, 0 frozen above rim) */
  pourStreamOpacity: number;
  /** Single glistening droplet hanging at bottle lip when pour freezes */
  hangingDropPhase: number;
  /** Tumbler fill level (0.28..0.82) */
  glassFillLevel: number;
  /** Liquid surface ripple intensity (peaks while pouring, settles calmly on freeze) */
  rippleIntensity: number;
  /** Head nod & turn toward TV (0 = staring numbly at glass, 1 = locked intently onto Katniss on TV) */
  headLookUp: number;
  /** Natural eye blink factor (0 = open, 1 = closed blink) */
  eyeBlink: number;
  /** Subtle glistening sunrise glint in older Haymitch's eyes */
  eyeDawnGlint: number;
  /** Subtle breathing heave in torso/shoulders */
  breathY: number;
  /** Vintage CRT TV flicker multiplier */
  tvFlicker: number;
  /** Katniss raising her arm to volunteer inside the District 12 broadcast (0..1) */
  katnissRaiseArm: number;
  /** Normalized pouring rain phase for diagonal streaks & glass droplets */
  rainPhase: number;
  /** Pine bough wind sway outside window (deg) */
  pineSwayDeg: number;
  /** Breaking sunrise golden glow creeping past rain-streaked glass (0..1) */
  sunriseGlow: number;
  /** Theatrical fade-to-black at the end beat (0..1; capped softly on static preview so frame stays inspectable) */
  fadeToBlack: number;
  /** Subtle slow push-in cinema camera */
  cameraScale: number;
  cameraX: number;
  cameraY: number;
}

export const DEFAULT_SHOT90_SETTINGS: Shot90Settings = {
  phaseMode: "auto",
  playbackTick: 252, // default lands right on the iconic mid-pour freeze staring up at Katniss on TV
  intensity: 1.0,
  showCaptions: true,
  layerHero: true,     // Older Haymitch + match-cut 16yo Haymitch
  layerSupport: true,  // Vintage CRT TV w/ Katniss & distinct District 12 crowd NPCs
  layerFx: true,       // Pouring clear liquor, rain streaks, dual light rays & motes
  layerBackdrop: true, // 2.5D Victors' Village kitchen shell, window & 2.5D exterior houses
  playing: false,
};

const SHOT90_VO_TEXT =
  "That is the secret Haymitch kept for twenty-four years — holding on for the day someone finally gave him a chance to finish what he started.";

export const SHOT90_FULL_VO_TEXT =
  "That is the secret Haymitch kept for twenty-four years. Not even Katniss Everdeen knew the full truth when she watched his tape on the train. The Capitol wanted everyone to believe Haymitch gave up and drank his life away. In reality, he stayed quiet, played the part they forced on him, and held on for the day someone finally gave him a chance to finish what he started.";

export class Shot90FinaleController extends BaseShotTimelineController<Shot90PhaseId, Shot90FrameState> {
  constructor() {
    super({
      startSec: SHOT90_START_SEC,
      durationSec: SHOT90_DURATION_SEC,
      fps: SHOT90_FPS,
      voText: SHOT90_VO_TEXT,
      validPhases: ["auto", "match_cut", "pour", "look_up", "sunrise_fade"],
      defaultSettings: DEFAULT_SHOT90_SETTINGS,
    });
  }

  public computeFrame(rawTick: number, phaseMode: Shot90PhaseId, intensity = 1): Shot90FrameState {
    const safeTick = Number.isFinite(rawTick) ? rawTick : 0;
    const clampedTick = SHOT_CLAMP(safeTick, 0, this.totalTicks - 1);
    const baseProgress = clampedTick / Math.max(1, this.totalTicks - 1);

    // Phase-button locks choose an iconic inspectable frame while keeping animations gently breathing
    let p = baseProgress;
    if (phaseMode === "match_cut") p = 0.085;
    else if (phaseMode === "pour") p = 0.32;
    else if (phaseMode === "look_up") p = 0.62;
    else if (phaseMode === "sunrise_fade") p = 0.875;

    const localTimeSec = p * this.durationSec;
    const globalTimeSec = this.startSec + localTimeSec;

    let phase: Exclude<Shot90PhaseId, "auto"> = "match_cut";
    let phaseLabel = "24 Years Later · Match Cut";
    if (p >= 0.78) {
      phase = "sunrise_fade";
      phaseLabel = "Breaking Sunrise · Fade Out";
    } else if (p >= 0.46) {
      phase = "look_up";
      phaseLabel = "Mid-Pour Freeze · Katniss on TV";
    } else if (p >= 0.17) {
      phase = "pour";
      phaseLabel = "Victors' Village · Pouring Liquor";
    }

    // 1. Circular match-dissolve opening from 16yo Haymitch into older grizzled Haymitch
    const irisReveal = phaseMode === "match_cut" ? 0.56 : SHOT_EASE_OUT_CUBIC(SHOT_CLAMP(p / 0.19, 0, 1));
    const youngGhostOpacity = phaseMode === "match_cut" ? 0.68 : Math.max(0, 1 - SHOT_SMOOTHSTEP(SHOT_CLAMP((p - 0.03) / 0.15, 0, 1)));

    // 2. Pouring kinematics — steady pour through 0.46, then iconic freeze tilted right above the rim
    const pourStopT = SHOT_SMOOTHSTEP(SHOT_CLAMP((p - 0.45) / 0.06, 0, 1));
    const pourStartT = SHOT_SMOOTHSTEP(SHOT_CLAMP((p - 0.13) / 0.07, 0, 1));
    const pourActive = pourStartT * (1 - pourStopT);
    const pourStreamOpacity = SHOT_CLAMP(pourActive, 0, 1);

    // Bottle tilts down steadily during pour, then stays frozen poised above the glass rim
    const pourTiltIn = SHOT_SMOOTHSTEP(SHOT_CLAMP((p - 0.10) / 0.10, 0, 1));
    const bottleTiltDeg = SHOT_LERP(-64, -106, pourTiltIn) + Math.sin(localTimeSec * 1.4) * (0.6 * pourActive);
    const armAngleDeg = SHOT_LERP(70, 79, pourTiltIn);

    // Single hanging drop forms right after stream freezes above the glass rim
    const dropWindow = SHOT_CLAMP((p - 0.48) / 0.30, 0, 1);
    const hangingDropPhase = pourStopT > 0.35 ? (dropWindow * 1.8) % 1 : 0;

    // Glass steadily fills during pour, then holds glistening liquid with calming concentric ripples
    const fillProg = SHOT_SMOOTHSTEP(SHOT_CLAMP((p - 0.14) / 0.34, 0, 1));
    const glassFillLevel = SHOT_LERP(0.26, 0.78, fillProg);
    const rippleIntensity = SHOT_CLAMP(0.18 + pourActive * 0.82 * (0.85 + 0.15 * Math.sin(localTimeSec * 18)), 0.1, 1.0);

    // 3. Head lift & gaze lock onto glowing flickering TV as Katniss volunteers
    const headLookUp = SHOT_SMOOTHSTEP(SHOT_CLAMP((p - 0.44) / 0.14, 0, 1));

    // Natural single human blink near p=0.36 (never jittery)
    const blinkWin = Math.abs(p - 0.36);
    const eyeBlink = blinkWin < 0.022 ? Math.cos((blinkWin / 0.022) * Math.PI * 0.5) : 0;

    // 4. Dual lighting & exterior storm -> breaking sunrise
    const sunriseGlow = SHOT_CLAMP(SHOT_SMOOTHSTEP(SHOT_CLAMP((p - 0.54) / 0.38, 0, 1)) * 0.92 * intensity, 0, 1);
    const eyeDawnGlint = SHOT_CLAMP(0.15 + headLookUp * 0.48 + sunriseGlow * 0.52, 0, 1);
    const breathY = Math.sin(localTimeSec * 1.55) * (phase === "look_up" ? 0.55 : 1.15);

    // Subtle organic vintage CRT phosphor flicker
    const tvFlicker =
      0.92 +
      Math.sin(localTimeSec * 11.4) * 0.045 +
      Math.sin(localTimeSec * 23.7 + 1.2) * 0.028 +
      (headLookUp * 0.08);

    // Katniss raises her hand steadily across the early/mid broadcast
    const katnissRaiseArm = SHOT_SMOOTHSTEP(SHOT_CLAMP((p - 0.08) / 0.34, 0, 1));

    // Smooth ambient storm rain & pine sway
    const rainPhase = (localTimeSec * 2.15) % 1;
    const pineSwayDeg = Math.sin(localTimeSec * 1.35) * 3.1 + Math.sin(localTimeSec * 2.4 + 0.8) * 1.0;

    // Theatrical fade-to-black only in the final second (kept gently open on "sunrise_fade" preview)
    const rawFade = SHOT_SMOOTHSTEP(SHOT_CLAMP((p - 0.885) / 0.115, 0, 1));
    const fadeToBlack = phaseMode === "sunrise_fade" ? 0.22 : rawFade;

    // Gentle theatrical slow push-in toward Haymitch's eyes & TV glow
    const camEase = SHOT_SMOOTHSTEP(p);
    const cameraScale = SHOT_LERP(1.0, 1.085, camEase);
    const cameraX = SHOT_LERP(0, -14, camEase);
    const cameraY = SHOT_LERP(0, -6, camEase);

    return {
      tick: Math.round(clampedTick),
      frameIndex: Math.floor(clampedTick),
      progress: p,
      localTimeSec,
      globalTimeSec,
      phase,
      phaseLabel,
      irisReveal,
      youngGhostOpacity,
      armAngleDeg,
      bottleTiltDeg,
      pourStreamOpacity,
      hangingDropPhase,
      glassFillLevel,
      rippleIntensity,
      headLookUp,
      eyeBlink,
      eyeDawnGlint,
      breathY,
      tvFlicker,
      katnissRaiseArm,
      rainPhase,
      pineSwayDeg,
      sunriseGlow,
      fadeToBlack,
      cameraScale,
      cameraX,
      cameraY,
    };
  }
}

export const shot90Controller = new Shot90FinaleController();
