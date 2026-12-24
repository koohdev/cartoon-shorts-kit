import { useEffect, useRef, useState } from "react";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import { type SotrViewId } from "../components/sotrStudioHelpers";
import { reelController, type ReelStatus } from "./sotrReelController";

interface UseSotrContinuousReelOptions {
  activeShot: SotrViewId;
  onActivateShot: (shot: SotrShotTag) => void;
}

/**
 * Manages delta-timed continuous auto-advance playback across Shots 1–9 (00:00–00:45).
 */
export function useSotrContinuousReel({
  activeShot,
  onActivateShot,
}: UseSotrContinuousReelOptions) {
  const [reelPlaying, setReelPlaying] = useState(false);
  const [shotElapsedMs, setShotElapsedMs] = useState(0);
  const shotStartTsRef = useRef(0);
  const activeShotRef = useRef<SotrViewId>(activeShot);
  const onActivateRef = useRef(onActivateShot);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  activeShotRef.current = activeShot;
  onActivateRef.current = onActivateShot;

  const ensureAudio = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio("/audio/v2.mp3");
      audioRef.current.preload = "auto";
    }
    return audioRef.current;
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const stopReel = () => {
    setReelPlaying(false);
    shotStartTsRef.current = 0;
    setShotElapsedMs(0);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  const startReel = () => {
    const startShot: SotrShotTag = activeShot === "library" ? "shot0" : activeShot;
    shotStartTsRef.current = performance.now();
    setShotElapsedMs(0);
    onActivateRef.current(startShot);
    setReelPlaying(true);
    const audio = ensureAudio();
    audio.currentTime = reelController.getShotStartMs(startShot) / 1000;
    audio.play().catch(() => {});
  };

  const toggleReel = () => {
    if (reelPlaying) stopReel();
    else startReel();
  };

  useEffect(() => {
    if (!reelPlaying) return;
    shotStartTsRef.current = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const audio = audioRef.current;
      if (audio && !audio.paused && audio.readyState >= 2) {
        const audioMs = audio.currentTime * 1000;
        const { shot, shotElapsedMs: nextElapsed } = reelController.getShotAtTimeMs(audioMs);
        if (shot !== activeShotRef.current) {
          onActivateRef.current(shot);
        }
        setShotElapsedMs(nextElapsed);
        if (audio.ended || audioMs >= reelController.totalDurationMs) {
          audio.currentTime = 0;
          audio.play().catch(() => {});
          shotStartTsRef.current = now;
          onActivateRef.current("shot0");
          setShotElapsedMs(0);
        }
      } else {
        const curr = activeShotRef.current === "library" ? "shot0" : activeShotRef.current;
        const currDur = reelController.getShotDurationMs(curr);
        const elapsed = Math.max(0, now - shotStartTsRef.current);

        if (elapsed >= currDur) {
          const next = reelController.getNextShot(curr, true) ?? "shot0";
          shotStartTsRef.current = now;
          setShotElapsedMs(0);
          onActivateRef.current(next);
          if (next === "shot0" && audio) {
            audio.currentTime = 0;
            audio.play().catch(() => {});
          }
        } else {
          setShotElapsedMs(elapsed);
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [reelPlaying]);

  const currentTag: SotrShotTag = activeShot === "library" ? "shot0" : activeShot;
  const reelStatus: ReelStatus = reelController.computeStatus(currentTag, shotElapsedMs);

  return { reelPlaying, reelStatus, startReel, stopReel, toggleReel };
}
