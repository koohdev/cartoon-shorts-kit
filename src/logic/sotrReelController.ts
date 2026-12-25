export type ReelShotId =
  | "shot0"
  | "shot1"
  | "shot2"
  | "shot3"
  | "shot4"
  | "shot5"
  | "shot6"
  | "shot7"
  | "shot8"
  | "shot9"
  | "shot10"
  | "shot11"
  | "shot12"
  | "shot13"
  | "shot14"
  | "shot15"
  | "shot16"
  | "shot17"
  | "shot18"
  | "shot19"
  | "shot20"
  | "shot21"
  | "shot22"
  | "shot23"
  | "shot24"
  | "shot25"
  | "shot26"
  | "shot27"
  | "shot28"
  | "shot29"
  | "shot30"
  | "shot31"
  | "shot32"
  | "shot33"
  | "shot34"
  | "shot35"
  | "shot36"
  | "shot37"
  | "shot38"
  | "shot39"
  | "shot40"
  | "shot41"
  | "shot42"
  | "shot43"
  | "shot44"
  | "shot45"
  | "shot46"
  | "shot47"
  | "shot48"
  | "shot49"
  | "shot50"
  | "shot55"
  | "shot56"
  | "shot57"
  | "shot58"
  | "shot59"
  | "shot60" | "shot61" | "shot62" | "shot63" | "shot64" | "shot65" | "shot66" | "shot67" | "shot68" | "shot69" | "shot70" | "shot71" | "shot72" | "shot73" | "shot74" | "shot75" | "shot76" | "shot77" | "shot78" | "shot79" | "shot80" | "shot81" | "shot82" | "shot90";

export const SHOT_SEQUENCE: readonly ReelShotId[] = [
  "shot0",
  "shot1",
  "shot2",
  "shot3",
  "shot4",
  "shot5",
  "shot6",
  "shot7",
  "shot8",
  "shot9",
  "shot10",
  "shot11",
  "shot12",
  "shot13",
  "shot14",
  "shot15",
  "shot16",
  "shot17",
  "shot18",
  "shot19",
  "shot20",
  "shot21",
  "shot22",
  "shot23",
  "shot24",
  "shot25",
  "shot26",
  "shot27",
  "shot28",
  "shot29",
  "shot30",
  "shot31",
  "shot32",
  "shot33",
  "shot34",
  "shot35",
  "shot36",
  "shot37",
  "shot38",
  "shot39",
  "shot40",
  "shot41",
  "shot42",
  "shot43",
  "shot44",
  "shot45",
  "shot46",
  "shot47",
  "shot48",
  "shot49",
  "shot50",
  "shot55",
  "shot56",
  "shot57",
  "shot58",
  "shot59",
  "shot60", "shot61", "shot62", "shot63", "shot64", "shot65", "shot66", "shot67", "shot68", "shot69", "shot70", "shot71", "shot72", "shot73", "shot74", "shot75", "shot76", "shot77", "shot78", "shot79", "shot80", "shot81", "shot82", "shot90",
];

export const REEL_SHOT_DURATION_MS = 5000;

/**
 * Per-shot durations synced to public/audio/v2.mp3 (exact 57.73s).
 */
export const REEL_SHOT_DURATIONS_MS: Record<ReelShotId, number> = {
  shot0: 5800,
  shot1: 2100,
  shot2: 6800,
  shot3: 9300,
  shot4: 6000,
  shot5: 6000,
  shot6: 5000,
  shot7: 5700,
  shot8: 8180,
  shot9: 2850,
  shot10: 5000,
  shot11: 5000,
  shot12: 5000,
  shot13: 5000,
  shot14: 5000,
  shot15: 5000,
  shot16: 5000,
  shot17: 5000,
  shot18: 5000,
  shot19: 5000,
  shot20: 5000,
  shot21: 5000,
  shot22: 5000,
  shot23: 5000,
  shot24: 5000,
  shot25: 5000,
  shot26: 5000,
  shot27: 5000,
  shot28: 5000,
  shot29: 5000,
  shot30: 5000,
  shot31: 7000,
  shot32: 8000,
  shot33: 8000,
  shot34: 8000,
  shot35: 8000,
  shot36: 8000,
  shot37: 8000,
  shot38: 8000,
  shot39: 8000,
  shot40: 7000,
  shot41: 8000,
  shot42: 8000,
  shot43: 8000,
  shot44: 8000,
  shot45: 8000,
  shot46: 8000,
  shot47: 8000,
  shot48: 8000,
  shot49: 4000,
  shot50: 4000,
  shot55: 8000,
  shot56: 8000,
  shot57: 8000,
  shot58: 8000,
  shot59: 8000,
  shot60: 8000,
  shot61: 8000, shot62: 8000, shot63: 8000, shot64: 8000, shot65: 8000, shot66: 8000,
  shot67: 8000, shot68: 8000, shot69: 8000, shot70: 5000,
  shot71: 4000, shot72: 8000, shot73: 8000, shot74: 5000,
  shot75: 8000, shot76: 8000, shot77: 8000, shot78: 8000,
  shot79: 8000, shot80: 9000, shot81: 8000, shot82: 8000,
  shot90: 7000,
};

export interface ReelStatus {
  shot: ReelShotId;
  index: number;
  totalShots: number;
  shotElapsedMs: number;
  shotProgress: number;
  totalElapsedMs: number;
  totalDurationMs: number;
  totalProgress: number;
  timecodeLabel: string;
}

/**
 * Pure OOP timeline controller for continuous playback across all 9 shots,
 * synced to per-shot voiceover durations.
 */
export class SotrReelController {
  readonly sequence: readonly ReelShotId[];
  readonly shotDurationMs: number;
  readonly shotDurationsMs: Record<ReelShotId, number>;

  constructor(
    sequence: readonly ReelShotId[] = SHOT_SEQUENCE,
    shotDurationMs: number = REEL_SHOT_DURATION_MS,
    shotDurationsMs?: Partial<Record<ReelShotId, number>>
  ) {
    this.sequence = sequence;
    this.shotDurationMs = shotDurationMs;
    this.shotDurationsMs = sequence.reduce(
      (acc, id) => {
        acc[id] = shotDurationsMs?.[id] ?? shotDurationMs;
        return acc;
      },
      {} as Record<ReelShotId, number>
    );
  }

  getShotDurationMs(shot: ReelShotId): number {
    return this.shotDurationsMs[shot] ?? this.shotDurationMs;
  }

  getShotStartMs(shot: ReelShotId): number {
    const idx = this.getIndex(shot);
    let sum = 0;
    for (let i = 0; i < idx; i++) {
      sum += this.getShotDurationMs(this.sequence[i]);
    }
    return sum;
  }

  getShotAtTimeMs(totalMs: number): { shot: ReelShotId; shotElapsedMs: number } {
    let cursor = 0;
    const clamped = Math.max(0, totalMs);
    for (let i = 0; i < this.sequence.length; i++) {
      const id = this.sequence[i];
      const dur = this.getShotDurationMs(id);
      if (clamped < cursor + dur || i === this.sequence.length - 1) {
        return {
          shot: id,
          shotElapsedMs: Math.min(dur, clamped - cursor),
        };
      }
      cursor += dur;
    }
    return { shot: this.sequence[0], shotElapsedMs: 0 };
  }

  get totalDurationMs(): number {
    return this.sequence.reduce((sum, id) => sum + this.getShotDurationMs(id), 0);
  }

  getIndex(shot: ReelShotId): number {
    const idx = this.sequence.indexOf(shot);
    return idx >= 0 ? idx : 0;
  }

  getNextShot(shot: ReelShotId, loop = true): ReelShotId | null {
    const idx = this.getIndex(shot);
    if (idx + 1 < this.sequence.length) return this.sequence[idx + 1];
    return loop ? this.sequence[0] : null;
  }

  formatTimecode(ms: number): string {
    const clampedSec = Math.max(0, Math.floor(ms / 1000));
    const m = Math.floor(clampedSec / 60);
    const s = clampedSec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  computeStatus(shot: ReelShotId, rawShotElapsedMs: number): ReelStatus {
    const index = this.getIndex(shot);
    const shotDur = this.getShotDurationMs(shot);
    const shotElapsedMs = Math.max(0, Math.min(shotDur, rawShotElapsedMs));
    const totalElapsedMs = this.getShotStartMs(shot) + shotElapsedMs;
    const totalDurationMs = this.totalDurationMs;
    return {
      shot,
      index,
      totalShots: this.sequence.length,
      shotElapsedMs,
      shotProgress: shotDur > 0 ? shotElapsedMs / shotDur : 0,
      totalElapsedMs,
      totalDurationMs,
      totalProgress: totalDurationMs > 0 ? totalElapsedMs / totalDurationMs : 0,
      timecodeLabel: `${this.formatTimecode(totalElapsedMs)} / ${this.formatTimecode(totalDurationMs)}`,
    };
  }
}

export const reelController = new SotrReelController(
  SHOT_SEQUENCE,
  REEL_SHOT_DURATION_MS,
  REEL_SHOT_DURATIONS_MS
);
