export type ReelShotId =
  | "shot1"
  | "shot2"
  | "shot3"
  | "shot4"
  | "shot5"
  | "shot6"
  | "shot7"
  | "shot8"
  | "shot9";

export const SHOT_SEQUENCE: readonly ReelShotId[] = [
  "shot1",
  "shot2",
  "shot3",
  "shot4",
  "shot5",
  "shot6",
  "shot7",
  "shot8",
  "shot9",
];

export const REEL_SHOT_DURATION_MS = 5000;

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
 * Pure OOP timeline controller for continuous playback across all 9 shots (00:00–00:45).
 */
export class SotrReelController {
  readonly sequence: readonly ReelShotId[];
  readonly shotDurationMs: number;

  constructor(
    sequence: readonly ReelShotId[] = SHOT_SEQUENCE,
    shotDurationMs: number = REEL_SHOT_DURATION_MS
  ) {
    this.sequence = sequence;
    this.shotDurationMs = shotDurationMs;
  }

  get totalDurationMs(): number {
    return this.sequence.length * this.shotDurationMs;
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
    const shotElapsedMs = Math.max(0, Math.min(this.shotDurationMs, rawShotElapsedMs));
    const totalElapsedMs = index * this.shotDurationMs + shotElapsedMs;
    const totalDurationMs = this.totalDurationMs;
    return {
      shot,
      index,
      totalShots: this.sequence.length,
      shotElapsedMs,
      shotProgress: this.shotDurationMs > 0 ? shotElapsedMs / this.shotDurationMs : 0,
      totalElapsedMs,
      totalDurationMs,
      totalProgress: totalDurationMs > 0 ? totalElapsedMs / totalDurationMs : 0,
      timecodeLabel: `${this.formatTimecode(totalElapsedMs)} / ${this.formatTimecode(totalDurationMs)}`,
    };
  }
}

export const reelController = new SotrReelController();
