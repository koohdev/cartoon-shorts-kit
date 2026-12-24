import React, { forwardRef, useRef } from "react";
import {
  SHOT30_DURATION_SEC,
  SHOT30_FPS,
  SHOT30_START_SEC,
  SHOT30_TOTAL_TICKS,
  shot30Controller,
  type Shot30PhaseId,
} from "../../logic/sotrShot30State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { Shot30StingLayer } from "./Shot30StingLayer";

export interface HaymitchShot30StageProps {
  phaseMode: Shot30PhaseId;
  playbackTick: number;
  steamDensity: number;
  showCaptions: boolean;
  showHaymitchCloseup: boolean;
  showTrainAndStation: boolean;
  showGuardsAndTributes: boolean;
  showSteamWipe: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot30StageHandle = Stage25DHandle;

export const HaymitchShot30Stage = forwardRef<HaymitchShot30StageHandle, HaymitchShot30StageProps>(
  (props, ref) => {
    const {
      phaseMode, playbackTick, steamDensity, showCaptions,
      showHaymitchCloseup, showTrainAndStation, showGuardsAndTributes, showSteamWipe,
      animate, silhouetteMode = false, grainEnabled = true, grainIntensity = 0.46, idPrefix, className = "",
    } = props;
    const skyRef = useRef<HdriSkyCanvasHandle | null>(null);
    const liveFrame = useShotPlayback60(playbackTick, SHOT30_TOTAL_TICKS, SHOT30_DURATION_SEC, animate && phaseMode === "auto", true);
    const activeTick = animate && phaseMode === "auto" ? liveFrame : playbackTick;
    const frame = shot30Controller.computeFrame(activeTick, phaseMode, steamDensity);

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot30-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 30 Act 1 sting at ${frame.globalTimeSec.toFixed(2)}s`}
        foregroundLabel="Bruised Haymitch close-up dissolving via locomotive steam onto silver Capitol train"
        skyLayer={<HdriSkyCanvas ref={skyRef} preset="alpine-afternoon" showClouds animate={animate} silhouetteMode={silhouetteMode} className="absolute inset-0 z-0 h-full w-full" />}
        captureSkyCanvas={() => skyRef.current?.captureCanvas() ?? null}
        backdropContent={
          <>
            <defs>
              <SilhouetteFilterDef id={`${idPrefix}-back-sil`} preset="architecture" />
              <linearGradient id={`${idPrefix}-station-sky`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B4552" />
                <stop offset="60%" stopColor="#636D7A" />
                <stop offset="100%" stopColor="#31363E" />
              </linearGradient>
            </defs>
            <rect x="-160" y="-40" width="1020" height="280" fill={`url(#${idPrefix}-station-sky)`} />
          </>
        }
        foregroundContent={
          <>
            <defs>
              <linearGradient id={`${idPrefix}-caption-scrim`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#090A0F" stopOpacity="0" />
                <stop offset="100%" stopColor="#090A0F" stopOpacity="0.90" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-top-scrim`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#090A0F" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#090A0F" stopOpacity="0" />
              </linearGradient>
            </defs>
            <g filter={silhouetteMode ? `url(#${idPrefix}-back-sil)` : undefined}>
              <Shot30StingLayer
                idPrefix={idPrefix}
                frame={frame}
                showHaymitchCloseup={showHaymitchCloseup}
                showTrainAndStation={showTrainAndStation}
                showGuardsAndTributes={showGuardsAndTributes}
                showSteamWipe={showSteamWipe}
              />
            </g>
            {showCaptions && (
              <g pointerEvents="none" data-testid="shot30-caption-overlay">
                <rect x="0" y="0" width="686" height="44" fill={`url(#${idPrefix}-top-scrim)`} />
                <rect x="0" y="316" width="686" height="70" fill={`url(#${idPrefix}-caption-scrim)`} />
                <text x="20" y="23" fill="#F5D37A" fontSize="8.8" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.45">
                  {`Shot 30 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT30_START_SEC + SHOT30_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT30_TOTAL_TICKS} (${SHOT30_FPS}fps) · ${frame.phaseLabel}`}
                </text>
                <text x="343" y="362" textAnchor="middle" fill="#F7F2E8" fontSize="11.0" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">
                  {frame.voText}
                </text>
                <rect x="20" y="374" width="646" height="2.4" rx="1.2" fill="#FFFFFF" fillOpacity="0.18" />
                <rect x="20" y="374" width={Math.max(8, Math.round(frame.progress * 646))} height="2.4" rx="1.2" fill="#F5B942" />
              </g>
            )}
          </>
        }
      />
    );
  }
);

HaymitchShot30Stage.displayName = "HaymitchShot30Stage";
