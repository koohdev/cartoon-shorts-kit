import React, { forwardRef, useRef } from "react";
import { SHOT37_DURATION_SEC, SHOT37_FPS, SHOT37_START_SEC, SHOT37_TOTAL_TICKS, shot37Controller, type Shot37PhaseId } from "../../logic/sotrShot37State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { CompositeStage25D, HdriSkyCanvas, SilhouetteFilterDef, type HdriSkyCanvasHandle, type Stage25DHandle } from "../../stage";
import { Shot37LouLouLayer } from "./Shot37LouLouLayer";

export interface HaymitchShot37StageProps {
  phaseMode: Shot37PhaseId;
  playbackTick: number;
  tensionLevel: number;
  showCaptions: boolean;
  showLouLouAndDrusilla: boolean;
  showD12Tributes: boolean;
  showHallwayGuards: boolean;
  showQuartersBackdrop: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot37StageHandle = Stage25DHandle;

export const HaymitchShot37Stage = forwardRef<HaymitchShot37StageHandle, HaymitchShot37StageProps>((props, ref) => {
  const { phaseMode, playbackTick, tensionLevel, showCaptions, showLouLouAndDrusilla, showD12Tributes, showHallwayGuards, showQuartersBackdrop, animate, silhouetteMode = false, grainEnabled = true, grainIntensity = 0.45, idPrefix, className = "" } = props;
  const skyRef = useRef<HdriSkyCanvasHandle | null>(null);
  const liveFrame = useShotPlayback60(playbackTick, SHOT37_TOTAL_TICKS, SHOT37_DURATION_SEC, animate && phaseMode === "auto", true);
  const frame = shot37Controller.computeFrame(animate && phaseMode === "auto" ? liveFrame : playbackTick, phaseMode, tensionLevel);

  return (
    <CompositeStage25D ref={ref} testId="haymitch-shot37-stage" className={className} grainEnabled={grainEnabled} grainIntensity={grainIntensity} animateGrain={animate} grainIdPrefix={`${idPrefix}-grain`} backdropLabel={`Shot 37 Lou Lou reveal at ${frame.globalTimeSec.toFixed(2)}s`} foregroundLabel="Trembling lookalike Lou Lou revealed beside Drusilla and shocked District 12 tributes" skyLayer={<HdriSkyCanvas ref={skyRef} preset="alpine-afternoon" showClouds={false} animate={animate} silhouetteMode={silhouetteMode} className="absolute inset-0 z-0 h-full w-full" />} captureSkyCanvas={() => skyRef.current?.captureCanvas() ?? null}
      backdropContent={<><defs><SilhouetteFilterDef id={`${idPrefix}-sil`} preset="architecture" /></defs><rect x="-160" y="-40" width="1020" height="466" fill="#1E1B24" /></>}
      foregroundContent={
        <>
          <defs>
            <linearGradient id={`${idPrefix}-cap`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#090A0F" stopOpacity="0" /><stop offset="100%" stopColor="#090A0F" stopOpacity="0.92" /></linearGradient>
            <linearGradient id={`${idPrefix}-top`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#090A0F" stopOpacity="0.72" /><stop offset="100%" stopColor="#090A0F" stopOpacity="0" /></linearGradient>
          </defs>
          <g filter={silhouetteMode ? `url(#${idPrefix}-sil)` : undefined} transform={`translate(343, 193) scale(${frame.zoom.toFixed(4)}) translate(-343, -193)`}>
            <Shot37LouLouLayer idPrefix={idPrefix} frame={frame} showLouLouAndDrusilla={showLouLouAndDrusilla} showD12Tributes={showD12Tributes} showHallwayGuards={showHallwayGuards} showQuartersBackdrop={showQuartersBackdrop} />
          </g>
          {showCaptions && (
            <g pointerEvents="none" data-testid="shot37-caption-overlay">
              <rect x="0" y="0" width="686" height="44" fill={`url(#${idPrefix}-top)`} />
              <rect x="0" y="314" width="686" height="72" fill={`url(#${idPrefix}-cap)`} />
              <text x="20" y="23" fill="#F5D37A" fontSize="8.8" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.4">{`Shot 37 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT37_START_SEC + SHOT37_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT37_TOTAL_TICKS} (${SHOT37_FPS}fps) · ${frame.phaseLabel}`}</text>
              <text x="343" y="352" textAnchor="middle" fill="#F7F2E8" fontSize="9.4" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">Because the Capitol could not admit a tribute died before the Games, they replaced Louella</text>
              <text x="343" y="366" textAnchor="middle" fill="#F7F2E8" fontSize="9.4" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">with a scared lookalike girl. The District 12 kids called her Lou Lou.</text>
              <rect x="20" y="375" width="646" height="2.4" rx="1.2" fill="#FFFFFF" fillOpacity="0.18" />
              <rect x="20" y="375" width={Math.max(8, Math.round(frame.progress * 646))} height="2.4" rx="1.2" fill="#F5B942" />
            </g>
          )}
        </>
      }
    />
  );
});
HaymitchShot37Stage.displayName = "HaymitchShot37Stage";
