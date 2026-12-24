import React, { forwardRef, useRef } from "react";
import { SHOT33_DURATION_SEC, SHOT33_FPS, SHOT33_START_SEC, SHOT33_TOTAL_TICKS, shot33Controller, type Shot33PhaseId } from "../../logic/sotrShot33State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { CompositeStage25D, HdriSkyCanvas, SilhouetteFilterDef, type HdriSkyCanvasHandle, type Stage25DHandle } from "../../stage";
import { Shot33ParadeBoltLayer } from "./Shot33ParadeBoltLayer";

export interface HaymitchShot33StageProps {
  phaseMode: Shot33PhaseId;
  playbackTick: number;
  chaosLevel: number;
  showCaptions: boolean;
  showCartAndHorses: boolean;
  showBalconyElites: boolean;
  showFlaresAndConfetti: boolean;
  showAvenueBackdrop: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot33StageHandle = Stage25DHandle;

export const HaymitchShot33Stage = forwardRef<HaymitchShot33StageHandle, HaymitchShot33StageProps>((props, ref) => {
  const { phaseMode, playbackTick, chaosLevel, showCaptions, showCartAndHorses, showBalconyElites, showFlaresAndConfetti, showAvenueBackdrop, animate, silhouetteMode = false, grainEnabled = true, grainIntensity = 0.44, idPrefix, className = "" } = props;
  const skyRef = useRef<HdriSkyCanvasHandle | null>(null);
  const liveFrame = useShotPlayback60(playbackTick, SHOT33_TOTAL_TICKS, SHOT33_DURATION_SEC, animate && phaseMode === "auto", true);
  const frame = shot33Controller.computeFrame(animate && phaseMode === "auto" ? liveFrame : playbackTick, phaseMode, chaosLevel);

  return (
    <CompositeStage25D ref={ref} testId="haymitch-shot33-stage" className={className} grainEnabled={grainEnabled} grainIntensity={grainIntensity} animateGrain={animate} grainIdPrefix={`${idPrefix}-grain`} backdropLabel={`Shot 33 parade bolt at ${frame.globalTimeSec.toFixed(2)}s`} foregroundLabel="Panicked horses bolting down Capitol Avenue amidst crimson flares and confetti" skyLayer={<HdriSkyCanvas ref={skyRef} preset="alpine-afternoon" showClouds={false} animate={animate} silhouetteMode={silhouetteMode} className="absolute inset-0 z-0 h-full w-full" />} captureSkyCanvas={() => skyRef.current?.captureCanvas() ?? null}
      backdropContent={<><defs><SilhouetteFilterDef id={`${idPrefix}-sil`} preset="architecture" /></defs><rect x="-160" y="-40" width="1020" height="466" fill="#1A1538" /></>}
      foregroundContent={
        <>
          <defs>
            <linearGradient id={`${idPrefix}-cap`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#090A0F" stopOpacity="0" /><stop offset="100%" stopColor="#090A0F" stopOpacity="0.92" /></linearGradient>
            <linearGradient id={`${idPrefix}-top`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#090A0F" stopOpacity="0.72" /><stop offset="100%" stopColor="#090A0F" stopOpacity="0" /></linearGradient>
          </defs>
          <g filter={silhouetteMode ? `url(#${idPrefix}-sil)` : undefined} transform={`translate(${(343 + frame.shakeX).toFixed(1)}, ${(193 + frame.shakeY).toFixed(1)}) scale(${frame.zoom.toFixed(4)}) translate(-343, -193)`}>
            <Shot33ParadeBoltLayer idPrefix={idPrefix} frame={frame} showCartAndHorses={showCartAndHorses} showBalconyElites={showBalconyElites} showFlaresAndConfetti={showFlaresAndConfetti} showAvenueBackdrop={showAvenueBackdrop} />
          </g>
          {showCaptions && (
            <g pointerEvents="none" data-testid="shot33-caption-overlay">
              <rect x="0" y="0" width="686" height="44" fill={`url(#${idPrefix}-top)`} />
              <rect x="0" y="314" width="686" height="72" fill={`url(#${idPrefix}-cap)`} />
              <text x="20" y="23" fill="#F5D37A" fontSize="8.8" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.4">{`Shot 33 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT33_START_SEC + SHOT33_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT33_TOTAL_TICKS} (${SHOT33_FPS}fps) · ${frame.phaseLabel}`}</text>
              <text x="343" y="352" textAnchor="middle" fill="#F7F2E8" fontSize="9.8" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">As the cart rolled down the wide street, loud fireworks and flares went off in the crowd.</text>
              <text x="343" y="366" textAnchor="middle" fill="#F7F2E8" fontSize="9.8" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">The horses panicked and bolted.</text>
              <rect x="20" y="375" width="646" height="2.4" rx="1.2" fill="#FFFFFF" fillOpacity="0.18" />
              <rect x="20" y="375" width={Math.max(8, Math.round(frame.progress * 646))} height="2.4" rx="1.2" fill="#F5B942" />
            </g>
          )}
        </>
      }
    />
  );
});
HaymitchShot33Stage.displayName = "HaymitchShot33Stage";
