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
  | "shot16"
  | "shot17"
  | "shot18"
  | "shot19"
  | "shot20";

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
  "shot16",
  "shot17",
  "shot18",
  "shot19",
  "shot20",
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
  shot16: 5000,
  shot17: 5000,
  shot18: 5000,
  shot19: 5000,
  shot20: 5000,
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
