import React, { forwardRef, useRef } from "react";
import { SHOT38_DURATION_SEC, SHOT38_FPS, SHOT38_START_SEC, SHOT38_TOTAL_TICKS, shot38Controller, type Shot38PhaseId } from "../../logic/sotrShot38State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { CompositeStage25D, HdriSkyCanvas, SilhouetteFilterDef, type HdriSkyCanvasHandle, type Stage25DHandle } from "../../stage";
import { Shot38GymLayer } from "./Shot38GymLayer";

export interface HaymitchShot38StageProps {
  phaseMode: Shot38PhaseId;
  playbackTick: number;
  sparkLevel: number;
  showCaptions: boolean;
  showMainTrio: boolean;
  showSparringTributes: boolean;
  showWireBench: boolean;
  showGymBackdrop: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot38StageHandle = Stage25DHandle;

export const HaymitchShot38Stage = forwardRef<HaymitchShot38StageHandle, HaymitchShot38StageProps>((props, ref) => {
  const { phaseMode, playbackTick, sparkLevel, showCaptions, showMainTrio, showSparringTributes, showWireBench, showGymBackdrop, animate, silhouetteMode = false, grainEnabled = true, grainIntensity = 0.42, idPrefix, className = "" } = props;
  const skyRef = useRef<HdriSkyCanvasHandle | null>(null);
  const liveFrame = useShotPlayback60(playbackTick, SHOT38_TOTAL_TICKS, SHOT38_DURATION_SEC, animate && phaseMode === "auto", true);
  const frame = shot38Controller.computeFrame(animate && phaseMode === "auto" ? liveFrame : playbackTick, phaseMode, sparkLevel);

  return (
    <CompositeStage25D ref={ref} testId="haymitch-shot38-stage" className={className} grainEnabled={grainEnabled} grainIntensity={grainIntensity} animateGrain={animate} grainIdPrefix={`${idPrefix}-grain`} backdropLabel={`Shot 38 Academy gym at ${frame.globalTimeSec.toFixed(2)}s`} foregroundLabel="Haymitch meeting twelve-year-old Ampert and Beetee at copper wire station" skyLayer={<HdriSkyCanvas ref={skyRef} preset="alpine-afternoon" showClouds={false} animate={animate} silhouetteMode={silhouetteMode} className="absolute inset-0 z-0 h-full w-full" />} captureSkyCanvas={() => skyRef.current?.captureCanvas() ?? null}
      backdropContent={<><defs><SilhouetteFilterDef id={`${idPrefix}-sil`} preset="architecture" /></defs><rect x="-160" y="-40" width="1020" height="466" fill="#B5AFA6" /></>}
      foregroundContent={
        <>
          <defs>
            <linearGradient id={`${idPrefix}-cap`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#090A0F" stopOpacity="0" /><stop offset="100%" stopColor="#090A0F" stopOpacity="0.92" /></linearGradient>
            <linearGradient id={`${idPrefix}-top`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#090A0F" stopOpacity="0.72" /><stop offset="100%" stopColor="#090A0F" stopOpacity="0" /></linearGradient>
          </defs>
          <g filter={silhouetteMode ? `url(#${idPrefix}-sil)` : undefined} transform={`translate(343, 193) scale(${frame.zoom.toFixed(4)}) translate(-343, -193)`}>
            <Shot38GymLayer idPrefix={idPrefix} frame={frame} showMainTrio={showMainTrio} showSparringTributes={showSparringTributes} showWireBench={showWireBench} showGymBackdrop={showGymBackdrop} />
          </g>
          {showCaptions && (
            <g pointerEvents="none" data-testid="shot38-caption-overlay">
              <rect x="0" y="0" width="686" height="44" fill={`url(#${idPrefix}-top)`} />
              <rect x="0" y="314" width="686" height="72" fill={`url(#${idPrefix}-cap)`} />
              <text x="20" y="23" fill="#F5D37A" fontSize="8.8" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.4">{`Shot 38 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT38_START_SEC + SHOT38_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT38_TOTAL_TICKS} (${SHOT38_FPS}fps) · ${frame.phaseLabel}`}</text>
              <text x="343" y="352" textAnchor="middle" fill="#F7F2E8" fontSize="9.4" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">During training, Haymitch met twelve-year-old Ampert from District 3.</text>
              <text x="343" y="366" textAnchor="middle" fill="#F7F2E8" fontSize="9.4" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">Ampert was the son of Beetee, a past winner who had tried to break the Capitol&apos;s wire system.</text>
              <rect x="20" y="375" width="646" height="2.4" rx="1.2" fill="#FFFFFF" fillOpacity="0.18" />
              <rect x="20" y="375" width={Math.max(8, Math.round(frame.progress * 646))} height="2.4" rx="1.2" fill="#F5B942" />
            </g>
          )}
        </>
      }
    />
  );
});
HaymitchShot38Stage.displayName = "HaymitchShot38Stage";
