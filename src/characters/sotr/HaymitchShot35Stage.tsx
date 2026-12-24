import React, { forwardRef, useRef } from "react";
import { SHOT35_DURATION_SEC, SHOT35_FPS, SHOT35_START_SEC, SHOT35_TOTAL_TICKS, shot35Controller, type Shot35PhaseId } from "../../logic/sotrShot35State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { CompositeStage25D, HdriSkyCanvas, SilhouetteFilterDef, type HdriSkyCanvasHandle, type Stage25DHandle } from "../../stage";
import { Shot35CarryLayer } from "./Shot35CarryLayer";

export interface HaymitchShot35StageProps {
  phaseMode: Shot35PhaseId;
  playbackTick: number;
  smokeLevel: number;
  showCaptions: boolean;
  showHaymitchAndLouella: boolean;
  showPeacekeepers: boolean;
  showCrowdBackdrop: boolean;
  showSmokeFx: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot35StageHandle = Stage25DHandle;

export const HaymitchShot35Stage = forwardRef<HaymitchShot35StageHandle, HaymitchShot35StageProps>((props, ref) => {
  const { phaseMode, playbackTick, smokeLevel, showCaptions, showHaymitchAndLouella, showPeacekeepers, showCrowdBackdrop, showSmokeFx, animate, silhouetteMode = false, grainEnabled = true, grainIntensity = 0.45, idPrefix, className = "" } = props;
  const skyRef = useRef<HdriSkyCanvasHandle | null>(null);
  const liveFrame = useShotPlayback60(playbackTick, SHOT35_TOTAL_TICKS, SHOT35_DURATION_SEC, animate && phaseMode === "auto", true);
  const frame = shot35Controller.computeFrame(animate && phaseMode === "auto" ? liveFrame : playbackTick, phaseMode, smokeLevel);

  return (
    <CompositeStage25D ref={ref} testId="haymitch-shot35-stage" className={className} grainEnabled={grainEnabled} grainIntensity={grainIntensity} animateGrain={animate} grainIdPrefix={`${idPrefix}-grain`} backdropLabel={`Shot 35 Haymitch carries Louella at ${frame.globalTimeSec.toFixed(2)}s`} foregroundLabel="Haymitch carrying Louella past four shocked parting Peacekeepers" skyLayer={<HdriSkyCanvas ref={skyRef} preset="alpine-afternoon" showClouds={false} animate={animate} silhouetteMode={silhouetteMode} className="absolute inset-0 z-0 h-full w-full" />} captureSkyCanvas={() => skyRef.current?.captureCanvas() ?? null}
      backdropContent={<><defs><SilhouetteFilterDef id={`${idPrefix}-sil`} preset="architecture" /></defs><rect x="-160" y="-40" width="1020" height="466" fill="#1A1538" /></>}
      foregroundContent={
        <>
          <defs>
            <linearGradient id={`${idPrefix}-cap`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#090A0F" stopOpacity="0" /><stop offset="100%" stopColor="#090A0F" stopOpacity="0.92" /></linearGradient>
            <linearGradient id={`${idPrefix}-top`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#090A0F" stopOpacity="0.72" /><stop offset="100%" stopColor="#090A0F" stopOpacity="0" /></linearGradient>
          </defs>
          <g filter={silhouetteMode ? `url(#${idPrefix}-sil)` : undefined} transform={`translate(343, 193) scale(${frame.zoom.toFixed(4)}) translate(-343, -193)`}>
            <Shot35CarryLayer idPrefix={idPrefix} frame={frame} showHaymitchAndLouella={showHaymitchAndLouella} showPeacekeepers={showPeacekeepers} showCrowdBackdrop={showCrowdBackdrop} showSmokeFx={showSmokeFx} />
          </g>
          {showCaptions && (
            <g pointerEvents="none" data-testid="shot35-caption-overlay">
              <rect x="0" y="0" width="686" height="44" fill={`url(#${idPrefix}-top)`} />
              <rect x="0" y="314" width="686" height="72" fill={`url(#${idPrefix}-cap)`} />
              <text x="20" y="23" fill="#F5D37A" fontSize="8.8" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.4">{`Shot 35 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT35_START_SEC + SHOT35_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT35_TOTAL_TICKS} (${SHOT35_FPS}fps) · ${frame.phaseLabel}`}</text>
              <text x="343" y="352" textAnchor="middle" fill="#F7F2E8" fontSize="9.8" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">Haymitch did not run away.</text>
              <text x="343" y="366" textAnchor="middle" fill="#F7F2E8" fontSize="9.8" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">He picked up Louella&apos;s small body and carried her past the shocked Peacekeepers.</text>
              <rect x="20" y="375" width="646" height="2.4" rx="1.2" fill="#FFFFFF" fillOpacity="0.18" />
              <rect x="20" y="375" width={Math.max(8, Math.round(frame.progress * 646))} height="2.4" rx="1.2" fill="#F5B942" />
            </g>
          )}
        </>
      }
    />
  );
});
HaymitchShot35Stage.displayName = "HaymitchShot35Stage";
