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

  activeShotRef.current = activeShot;
  onActivateRef.current = onActivateShot;

  const stopReel = () => {
    setReelPlaying(false);
    shotStartTsRef.current = 0;
    setShotElapsedMs(0);
  };

  const startReel = () => {
    const startShot: SotrShotTag = activeShot === "library" ? "shot1" : activeShot;
    shotStartTsRef.current = performance.now();
    setShotElapsedMs(0);
    onActivateRef.current(startShot);
    setReelPlaying(true);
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
      const elapsed = Math.max(0, now - shotStartTsRef.current);

      if (elapsed >= reelController.shotDurationMs) {
        const curr = activeShotRef.current === "library" ? "shot1" : activeShotRef.current;
        const next = reelController.getNextShot(curr, true) ?? "shot1";
        shotStartTsRef.current = now;
        setShotElapsedMs(0);
        onActivateRef.current(next);
      } else {
        setShotElapsedMs(elapsed);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [reelPlaying]);

  const currentTag: SotrShotTag = activeShot === "library" ? "shot1" : activeShot;
  const reelStatus: ReelStatus = reelController.computeStatus(currentTag, shotElapsedMs);

  return { reelPlaying, reelStatus, startReel, stopReel, toggleReel };
}
