import { useEffect, useRef, useState } from "react";

/**
 * Delta-timed 60 fps playback loop backed by `requestAnimationFrame`.
 * Loops cleanly over `totalFrames` frames across `durationSec` seconds,
 * clamping large frame gaps so tab switches never jump erratically.
 */
export function useShotPlayback60(
  initialFrame: number,
  totalFrames: number,
  durationSec: number,
  active: boolean,
  loop = false,
  resetKey = 0
): number {
  const [frame, setFrame] = useState<number>(initialFrame);
  const accumSecRef = useRef<number>(
    totalFrames > 1 ? (initialFrame / (totalFrames - 1)) * durationSec : 0
  );

  useEffect(() => {
    setFrame(initialFrame);
    accumSecRef.current =
      totalFrames > 1 ? (initialFrame / (totalFrames - 1)) * durationSec : 0;
  }, [initialFrame, totalFrames, durationSec, resetKey]);

  useEffect(() => {
    if (!active || totalFrames <= 1 || durationSec <= 0) return;
    let rafId = 0;
    let lastTs = performance.now();

    const step = (now: number) => {
      const dtSec = Math.min(0.1, Math.max(0, (now - lastTs) / 1000));
      lastTs = now;
      if (loop) {
        accumSecRef.current = (accumSecRef.current + dtSec) % durationSec;
      } else {
        accumSecRef.current = Math.min(durationSec, accumSecRef.current + dtSec);
      }
      const nextFrame = Math.min(
        totalFrames - 1,
        Math.floor((accumSecRef.current / durationSec) * totalFrames)
      );
      setFrame((prev) => (prev === nextFrame ? prev : nextFrame));
      if (loop || accumSecRef.current < durationSec) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [active, totalFrames, durationSec, loop, resetKey]);

  return frame;
}
