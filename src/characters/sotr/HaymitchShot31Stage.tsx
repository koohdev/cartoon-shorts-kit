import React, { forwardRef, useRef } from "react";
import {
  SHOT31_DURATION_SEC,
  SHOT31_FPS,
  SHOT31_START_SEC,
  SHOT31_TOTAL_TICKS,
  shot31Controller,
  type Shot31PhaseId,
} from "../../logic/sotrShot31State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { Shot31TrainLayer } from "./Shot31TrainLayer";

export interface HaymitchShot31StageProps {
  phaseMode: Shot31PhaseId;
  playbackTick: number;
  steamDensity: number;
  showCaptions: boolean;
  showTributesAndGuards: boolean;
  showStationCrowd: boolean;
  showTrainAndDepot: boolean;
  showSteamFx: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot31StageHandle = Stage25DHandle;

export const HaymitchShot31Stage = forwardRef<HaymitchShot31StageHandle, HaymitchShot31StageProps>(
  (props, ref) => {
    const {
      phaseMode, playbackTick, steamDensity, showCaptions,
      showTributesAndGuards, showStationCrowd, showTrainAndDepot, showSteamFx,
      animate, silhouetteMode = false, grainEnabled = true, grainIntensity = 0.46, idPrefix, className = "",
    } = props;
    const skyRef = useRef<HdriSkyCanvasHandle | null>(null);
    const liveFrame = useShotPlayback60(playbackTick, SHOT31_TOTAL_TICKS, SHOT31_DURATION_SEC, animate && phaseMode === "auto", true);
    const activeTick = animate && phaseMode === "auto" ? liveFrame : playbackTick;
    const frame = shot31Controller.computeFrame(activeTick, phaseMode, steamDensity);

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot31-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 31 District 12 train boarding at ${frame.globalTimeSec.toFixed(2)}s`}
        foregroundLabel="Two Peacekeepers boarding four tributes into silver Capitol train while crowd weeps behind iron gate"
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
            <g
              filter={silhouetteMode ? `url(#${idPrefix}-back-sil)` : undefined}
              transform={`translate(343, 193) scale(${frame.zoom.toFixed(4)}) translate(-343, -193)`}
            >
              <Shot31TrainLayer
                idPrefix={idPrefix}
                frame={frame}
                showTributesAndGuards={showTributesAndGuards}
                showStationCrowd={showStationCrowd}
                showTrainAndDepot={showTrainAndDepot}
                showSteamFx={showSteamFx}
              />
            </g>
            {showCaptions && (
              <g pointerEvents="none" data-testid="shot31-caption-overlay">
                <rect x="0" y="0" width="686" height="44" fill={`url(#${idPrefix}-top-scrim)`} />
                <rect x="0" y="316" width="686" height="70" fill={`url(#${idPrefix}-caption-scrim)`} />
                <text x="20" y="23" fill="#F5D37A" fontSize="8.8" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.45">
                  {`Shot 31 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT31_START_SEC + SHOT31_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT31_TOTAL_TICKS} (${SHOT31_FPS}fps) · ${frame.phaseLabel}`}
                </text>
                <text x="343" y="362" textAnchor="middle" fill="#F7F2E8" fontSize="10.4" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">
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

HaymitchShot31Stage.displayName = "HaymitchShot31Stage";
