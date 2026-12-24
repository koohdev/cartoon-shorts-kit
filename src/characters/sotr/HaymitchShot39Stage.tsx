import React, { forwardRef, useRef } from "react";
import { SHOT39_DURATION_SEC, SHOT39_FPS, SHOT39_START_SEC, SHOT39_TOTAL_TICKS, shot39Controller, type Shot39PhaseId } from "../../logic/sotrShot39State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { CompositeStage25D, HdriSkyCanvas, SilhouetteFilterDef, type HdriSkyCanvasHandle, type Stage25DHandle } from "../../stage";
import { Shot39PlanLayer } from "./Shot39PlanLayer";

export interface HaymitchShot39StageProps {
  phaseMode: Shot39PhaseId;
  playbackTick: number;
  tensionLevel: number;
  showCaptions: boolean;
  showAmpertAndBeetee: boolean;
  showDiagramProp: boolean;
  showSecurityCam: boolean;
  showGymBackdrop: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot39StageHandle = Stage25DHandle;

export const HaymitchShot39Stage = forwardRef<HaymitchShot39StageHandle, HaymitchShot39StageProps>((props, ref) => {
  const { phaseMode, playbackTick, tensionLevel, showCaptions, showAmpertAndBeetee, showDiagramProp, showSecurityCam, showGymBackdrop, animate, silhouetteMode = false, grainEnabled = true, grainIntensity = 0.42, idPrefix, className = "" } = props;
  const skyRef = useRef<HdriSkyCanvasHandle | null>(null);
  const liveFrame = useShotPlayback60(playbackTick, SHOT39_TOTAL_TICKS, SHOT39_DURATION_SEC, animate && phaseMode === "auto", true);
  const frame = shot39Controller.computeFrame(animate && phaseMode === "auto" ? liveFrame : playbackTick, phaseMode, tensionLevel);

  return (
    <CompositeStage25D ref={ref} testId="haymitch-shot39-stage" className={className} grainEnabled={grainEnabled} grainIntensity={grainIntensity} animateGrain={animate} grainIdPrefix={`${idPrefix}-grain`} backdropLabel={`Shot 39 secret arena plan at ${frame.globalTimeSec.toFixed(2)}s`} foregroundLabel="Ampert and Beetee pointing at underground water-tank schematic shielded from wall camera" skyLayer={<HdriSkyCanvas ref={skyRef} preset="alpine-afternoon" showClouds={false} animate={animate} silhouetteMode={silhouetteMode} className="absolute inset-0 z-0 h-full w-full" />} captureSkyCanvas={() => skyRef.current?.captureCanvas() ?? null}
      backdropContent={<><defs><SilhouetteFilterDef id={`${idPrefix}-sil`} preset="architecture" /></defs><rect x="-160" y="-40" width="1020" height="466" fill="#B5AFA6" /></>}
      foregroundContent={
        <>
          <defs>
            <linearGradient id={`${idPrefix}-cap`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#090A0F" stopOpacity="0" /><stop offset="100%" stopColor="#090A0F" stopOpacity="0.92" /></linearGradient>
            <linearGradient id={`${idPrefix}-top`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#090A0F" stopOpacity="0.72" /><stop offset="100%" stopColor="#090A0F" stopOpacity="0" /></linearGradient>
          </defs>
          <g filter={silhouetteMode ? `url(#${idPrefix}-sil)` : undefined} transform={`translate(343, 193) scale(${frame.zoom.toFixed(4)}) translate(-343, -193)`}>
            <Shot39PlanLayer idPrefix={idPrefix} frame={frame} showAmpertAndBeetee={showAmpertAndBeetee} showDiagramProp={showDiagramProp} showSecurityCam={showSecurityCam} showGymBackdrop={showGymBackdrop} />
          </g>
          {showCaptions && (
            <g pointerEvents="none" data-testid="shot39-caption-overlay">
              <rect x="0" y="0" width="686" height="44" fill={`url(#${idPrefix}-top)`} />
              <rect x="0" y="314" width="686" height="72" fill={`url(#${idPrefix}-cap)`} />
              <text x="20" y="23" fill="#F5D37A" fontSize="8.8" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.4">{`Shot 39 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT39_START_SEC + SHOT39_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT39_TOTAL_TICKS} (${SHOT39_FPS}fps) · ${frame.phaseLabel}`}</text>
              <text x="343" y="352" textAnchor="middle" fill="#F7F2E8" fontSize="9.4" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">The Capitol put Ampert in the Games to punish his father.</text>
              <text x="343" y="366" textAnchor="middle" fill="#F7F2E8" fontSize="9.4" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">Beetee and Ampert had a secret plan: destroy the arena from the inside so the Games would stop.</text>
              <rect x="20" y="375" width="646" height="2.4" rx="1.2" fill="#FFFFFF" fillOpacity="0.18" />
              <rect x="20" y="375" width={Math.max(8, Math.round(frame.progress * 646))} height="2.4" rx="1.2" fill="#F5B942" />
            </g>
          )}
        </>
      }
    />
  );
});
HaymitchShot39Stage.displayName = "HaymitchShot39Stage";
