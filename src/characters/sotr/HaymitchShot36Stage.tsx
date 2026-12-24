import React, { forwardRef, useRef } from "react";
import { SHOT36_DURATION_SEC, SHOT36_FPS, SHOT36_START_SEC, SHOT36_TOTAL_TICKS, shot36Controller, type Shot36PhaseId } from "../../logic/sotrShot36State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { CompositeStage25D, HdriSkyCanvas, SilhouetteFilterDef, type HdriSkyCanvasHandle, type Stage25DHandle } from "../../stage";
import { Shot36MansionLayer } from "./Shot36MansionLayer";

export interface HaymitchShot36StageProps {
  phaseMode: Shot36PhaseId;
  playbackTick: number;
  petalDensity: number;
  showCaptions: boolean;
  showHaymitchAndLouella: boolean;
  showSnowAndGuards: boolean;
  showGateAndPetals: boolean;
  showMansionBackdrop: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot36StageHandle = Stage25DHandle;

export const HaymitchShot36Stage = forwardRef<HaymitchShot36StageHandle, HaymitchShot36StageProps>((props, ref) => {
  const { phaseMode, playbackTick, petalDensity, showCaptions, showHaymitchAndLouella, showSnowAndGuards, showGateAndPetals, showMansionBackdrop, animate, silhouetteMode = false, grainEnabled = true, grainIntensity = 0.44, idPrefix, className = "" } = props;
  const skyRef = useRef<HdriSkyCanvasHandle | null>(null);
  const liveFrame = useShotPlayback60(playbackTick, SHOT36_TOTAL_TICKS, SHOT36_DURATION_SEC, animate && phaseMode === "auto", true);
  const frame = shot36Controller.computeFrame(animate && phaseMode === "auto" ? liveFrame : playbackTick, phaseMode, petalDensity);

  return (
    <CompositeStage25D ref={ref} testId="haymitch-shot36-stage" className={className} grainEnabled={grainEnabled} grainIntensity={grainIntensity} animateGrain={animate} grainIdPrefix={`${idPrefix}-grain`} backdropLabel={`Shot 36 Snow mansion gates at ${frame.globalTimeSec.toFixed(2)}s`} foregroundLabel="Haymitch laying Louella on President Snow's marble steps staring straight up at Snow" skyLayer={<HdriSkyCanvas ref={skyRef} preset="alpine-afternoon" showClouds={false} animate={animate} silhouetteMode={silhouetteMode} className="absolute inset-0 z-0 h-full w-full" />} captureSkyCanvas={() => skyRef.current?.captureCanvas() ?? null}
      backdropContent={<><defs><SilhouetteFilterDef id={`${idPrefix}-sil`} preset="architecture" /></defs><rect x="-160" y="-40" width="1020" height="466" fill="#1E2038" /></>}
      foregroundContent={
        <>
          <defs>
            <linearGradient id={`${idPrefix}-cap`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#090A0F" stopOpacity="0" /><stop offset="100%" stopColor="#090A0F" stopOpacity="0.92" /></linearGradient>
            <linearGradient id={`${idPrefix}-top`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#090A0F" stopOpacity="0.72" /><stop offset="100%" stopColor="#090A0F" stopOpacity="0" /></linearGradient>
          </defs>
          <g filter={silhouetteMode ? `url(#${idPrefix}-sil)` : undefined} transform={`translate(343, 193) scale(${frame.zoom.toFixed(4)}) translate(-343, -193)`}>
            <Shot36MansionLayer idPrefix={idPrefix} frame={frame} showHaymitchAndLouella={showHaymitchAndLouella} showSnowAndGuards={showSnowAndGuards} showGateAndPetals={showGateAndPetals} showMansionBackdrop={showMansionBackdrop} />
          </g>
          {showCaptions && (
            <g pointerEvents="none" data-testid="shot36-caption-overlay">
              <rect x="0" y="0" width="686" height="44" fill={`url(#${idPrefix}-top)`} />
              <rect x="0" y="314" width="686" height="72" fill={`url(#${idPrefix}-cap)`} />
              <text x="20" y="23" fill="#F5D37A" fontSize="8.8" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.4">{`Shot 36 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT36_START_SEC + SHOT36_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT36_TOTAL_TICKS} (${SHOT36_FPS}fps) · ${frame.phaseLabel}`}</text>
              <text x="343" y="352" textAnchor="middle" fill="#F7F2E8" fontSize="9.6" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">He walked straight to President Snow&apos;s mansion gates and laid her down in front of him.</text>
              <text x="343" y="366" textAnchor="middle" fill="#F7F2E8" fontSize="9.6" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">He stared straight at Snow. Snow never forgot that look.</text>
              <rect x="20" y="375" width="646" height="2.4" rx="1.2" fill="#FFFFFF" fillOpacity="0.18" />
              <rect x="20" y="375" width={Math.max(8, Math.round(frame.progress * 646))} height="2.4" rx="1.2" fill="#F5B942" />
            </g>
          )}
        </>
      }
    />
  );
});
HaymitchShot36Stage.displayName = "HaymitchShot36Stage";
