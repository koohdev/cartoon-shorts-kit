import React, { forwardRef, useRef } from "react";
import { SHOT40_DURATION_SEC, SHOT40_FPS, SHOT40_START_SEC, SHOT40_TOTAL_TICKS, shot40Controller, type Shot40PhaseId } from "../../logic/sotrShot40State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { CompositeStage25D, HdriSkyCanvas, SilhouetteFilterDef, type HdriSkyCanvasHandle, type Stage25DHandle } from "../../stage";
import { Shot40PactLayer } from "./Shot40PactLayer";

export interface HaymitchShot40StageProps {
  phaseMode: Shot40PhaseId;
  playbackTick: number;
  chalkLevel: number;
  showCaptions: boolean;
  showHaymitchAndAmpert: boolean;
  showCareersBackdrop: boolean;
  showChalkFx: boolean;
  showGymBackdrop: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot40StageHandle = Stage25DHandle;

export const HaymitchShot40Stage = forwardRef<HaymitchShot40StageHandle, HaymitchShot40StageProps>((props, ref) => {
  const { phaseMode, playbackTick, chalkLevel, showCaptions, showHaymitchAndAmpert, showCareersBackdrop, showChalkFx, showGymBackdrop, animate, silhouetteMode = false, grainEnabled = true, grainIntensity = 0.42, idPrefix, className = "" } = props;
  const skyRef = useRef<HdriSkyCanvasHandle | null>(null);
  const liveFrame = useShotPlayback60(playbackTick, SHOT40_TOTAL_TICKS, SHOT40_DURATION_SEC, animate && phaseMode === "auto", true);
  const frame = shot40Controller.computeFrame(animate && phaseMode === "auto" ? liveFrame : playbackTick, phaseMode, chalkLevel);

  return (
    <CompositeStage25D ref={ref} testId="haymitch-shot40-stage" className={className} grainEnabled={grainEnabled} grainIntensity={grainIntensity} animateGrain={animate} grainIdPrefix={`${idPrefix}-grain`} backdropLabel={`Shot 40 alliance pact at ${frame.globalTimeSec.toFixed(2)}s`} foregroundLabel="Haymitch and Ampert clasping wrists beside climbing rope" skyLayer={<HdriSkyCanvas ref={skyRef} preset="alpine-afternoon" showClouds={false} animate={animate} silhouetteMode={silhouetteMode} className="absolute inset-0 z-0 h-full w-full" />} captureSkyCanvas={() => skyRef.current?.captureCanvas() ?? null}
      backdropContent={<><defs><SilhouetteFilterDef id={`${idPrefix}-sil`} preset="architecture" /></defs><rect x="-160" y="-40" width="1020" height="466" fill="#B5AFA6" /></>}
      foregroundContent={
        <>
          <defs>
            <linearGradient id={`${idPrefix}-cap`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#090A0F" stopOpacity="0" /><stop offset="100%" stopColor="#090A0F" stopOpacity="0.92" /></linearGradient>
            <linearGradient id={`${idPrefix}-top`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#090A0F" stopOpacity="0.72" /><stop offset="100%" stopColor="#090A0F" stopOpacity="0" /></linearGradient>
          </defs>
          <g filter={silhouetteMode ? `url(#${idPrefix}-sil)` : undefined} transform={`translate(343, 193) scale(${frame.zoom.toFixed(4)}) translate(-343, -193)`}>
            <Shot40PactLayer idPrefix={idPrefix} frame={frame} showHaymitchAndAmpert={showHaymitchAndAmpert} showCareersBackdrop={showCareersBackdrop} showChalkFx={showChalkFx} showGymBackdrop={showGymBackdrop} />
          </g>
          {showCaptions && (
            <g pointerEvents="none" data-testid="shot40-caption-overlay">
              <rect x="0" y="0" width="686" height="44" fill={`url(#${idPrefix}-top)`} />
              <rect x="0" y="316" width="686" height="70" fill={`url(#${idPrefix}-cap)`} />
              <text x="20" y="23" fill="#F5D37A" fontSize="8.8" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.4">{`Shot 40 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT40_START_SEC + SHOT40_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT40_TOTAL_TICKS} (${SHOT40_FPS}fps) · ${frame.phaseLabel}`}</text>
              <text x="343" y="362" textAnchor="middle" fill="#F7F2E8" fontSize="11.0" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">{frame.voText}</text>
              <rect x="20" y="374" width="646" height="2.4" rx="1.2" fill="#FFFFFF" fillOpacity="0.18" />
              <rect x="20" y="374" width={Math.max(8, Math.round(frame.progress * 646))} height="2.4" rx="1.2" fill="#F5B942" />
            </g>
          )}
        </>
      }
    />
  );
});
HaymitchShot40Stage.displayName = "HaymitchShot40Stage";
