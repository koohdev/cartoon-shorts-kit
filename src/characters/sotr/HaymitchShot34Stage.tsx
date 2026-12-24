import React, { forwardRef, useRef } from "react";
import { SHOT34_DURATION_SEC, SHOT34_FPS, SHOT34_START_SEC, SHOT34_TOTAL_TICKS, shot34Controller, type Shot34PhaseId } from "../../logic/sotrShot34State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { CompositeStage25D, HdriSkyCanvas, SilhouetteFilterDef, type HdriSkyCanvasHandle, type Stage25DHandle } from "../../stage";
import { Shot34CrashLayer } from "./Shot34CrashLayer";

export interface HaymitchShot34StageProps {
  phaseMode: Shot34PhaseId;
  playbackTick: number;
  dustLevel: number;
  showCaptions: boolean;
  showWreckAndTributes: boolean;
  showElitesAndGuards: boolean;
  showConfettiFx: boolean;
  showAvenueBackdrop: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot34StageHandle = Stage25DHandle;

export const HaymitchShot34Stage = forwardRef<HaymitchShot34StageHandle, HaymitchShot34StageProps>((props, ref) => {
  const { phaseMode, playbackTick, dustLevel, showCaptions, showWreckAndTributes, showElitesAndGuards, showConfettiFx, showAvenueBackdrop, animate, silhouetteMode = false, grainEnabled = true, grainIntensity = 0.46, idPrefix, className = "" } = props;
  const skyRef = useRef<HdriSkyCanvasHandle | null>(null);
  const liveFrame = useShotPlayback60(playbackTick, SHOT34_TOTAL_TICKS, SHOT34_DURATION_SEC, animate && phaseMode === "auto", true);
  const frame = shot34Controller.computeFrame(animate && phaseMode === "auto" ? liveFrame : playbackTick, phaseMode, dustLevel);

  return (
    <CompositeStage25D ref={ref} testId="haymitch-shot34-stage" className={className} grainEnabled={grainEnabled} grainIntensity={grainIntensity} animateGrain={animate} grainIdPrefix={`${idPrefix}-grain`} backdropLabel={`Shot 34 cart crash at ${frame.globalTimeSec.toFixed(2)}s`} foregroundLabel="Overturned wooden cart and Haymitch scrambling toward fallen Louella on wet marble" skyLayer={<HdriSkyCanvas ref={skyRef} preset="alpine-afternoon" showClouds={false} animate={animate} silhouetteMode={silhouetteMode} className="absolute inset-0 z-0 h-full w-full" />} captureSkyCanvas={() => skyRef.current?.captureCanvas() ?? null}
      backdropContent={<><defs><SilhouetteFilterDef id={`${idPrefix}-sil`} preset="architecture" /></defs><rect x="-160" y="-40" width="1020" height="466" fill="#1A1538" /></>}
      foregroundContent={
        <>
          <defs>
            <linearGradient id={`${idPrefix}-cap`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#090A0F" stopOpacity="0" /><stop offset="100%" stopColor="#090A0F" stopOpacity="0.92" /></linearGradient>
            <linearGradient id={`${idPrefix}-top`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#090A0F" stopOpacity="0.72" /><stop offset="100%" stopColor="#090A0F" stopOpacity="0" /></linearGradient>
          </defs>
          <g filter={silhouetteMode ? `url(#${idPrefix}-sil)` : undefined} transform={`translate(343, 193) scale(${frame.zoom.toFixed(4)}) translate(-343, -193)`}>
            <Shot34CrashLayer idPrefix={idPrefix} frame={frame} showWreckAndTributes={showWreckAndTributes} showElitesAndGuards={showElitesAndGuards} showConfettiFx={showConfettiFx} showAvenueBackdrop={showAvenueBackdrop} />
          </g>
          {showCaptions && (
            <g pointerEvents="none" data-testid="shot34-caption-overlay">
              <rect x="0" y="0" width="686" height="44" fill={`url(#${idPrefix}-top)`} />
              <rect x="0" y="314" width="686" height="72" fill={`url(#${idPrefix}-cap)`} />
              <text x="20" y="23" fill="#F5D37A" fontSize="8.8" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.4">{`Shot 34 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT34_START_SEC + SHOT34_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT34_TOTAL_TICKS} (${SHOT34_FPS}fps) · ${frame.phaseLabel}`}</text>
              <text x="343" y="352" textAnchor="middle" fill="#F7F2E8" fontSize="9.6" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">The cart tipped over hard on the stone road. Haymitch and Louella flew onto the ground.</text>
              <text x="343" y="366" textAnchor="middle" fill="#F7F2E8" fontSize="9.6" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">Louella hit her head on the stone and died on the spot.</text>
              <rect x="20" y="375" width="646" height="2.4" rx="1.2" fill="#FFFFFF" fillOpacity="0.18" />
              <rect x="20" y="375" width={Math.max(8, Math.round(frame.progress * 646))} height="2.4" rx="1.2" fill="#F5B942" />
            </g>
          )}
        </>
      }
    />
  );
});
HaymitchShot34Stage.displayName = "HaymitchShot34Stage";
