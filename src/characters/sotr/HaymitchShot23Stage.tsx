import React, { forwardRef, useRef } from "react";
import {
  SHOT23_DURATION_SEC,
  SHOT23_FPS,
  SHOT23_START_SEC,
  SHOT23_TOTAL_TICKS,
  shot23Controller,
  type Shot23PhaseId,
} from "../../logic/sotrShot23State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { Shot23To26AlleyBackdrop } from "./Shot23To26AlleyBackdrop";
import { Shot23ImpactLayer } from "./Shot23ImpactLayer";

export interface HaymitchShot23StageProps {
  phaseMode: Shot23PhaseId;
  playbackTick: number;
  tensionLevel: number;
  showCaptions: boolean;
  showHeroes: boolean;
  showCrowd: boolean;
  showPeacekeepers: boolean;
  showMudAndRope: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot23StageHandle = Stage25DHandle;

export const HaymitchShot23Stage = forwardRef<HaymitchShot23StageHandle, HaymitchShot23StageProps>(
  (
    {
      phaseMode,
      playbackTick,
      tensionLevel,
      showCaptions,
      showHeroes,
      showCrowd,
      showPeacekeepers,
      showMudAndRope,
      animate,
      silhouetteMode = false,
      grainEnabled = true,
      grainIntensity = 0.45,
      idPrefix,
      className = "",
    },
    ref
  ) => {
    const skyRef = useRef<HdriSkyCanvasHandle | null>(null);
    const liveFrame = useShotPlayback60(
      playbackTick,
      SHOT23_TOTAL_TICKS,
      SHOT23_DURATION_SEC,
      animate && phaseMode === "auto",
      true
    );
    const activeTick = animate && phaseMode === "auto" ? liveFrame : playbackTick;
    const frame = shot23Controller.computeFrame(activeTick, phaseMode, tensionLevel);

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot23-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 23 Woodbine falls in mud at ${frame.globalTimeSec.toFixed(2)}s — ${frame.phaseLabel}`}
        foregroundLabel="Collapsed Woodbine and weeping mother in muddy street before horrified crowd and advancing Peacekeeper wall"
        skyLayer={
          <HdriSkyCanvas
            ref={skyRef}
            preset="alpine-afternoon"
            showClouds
            animate={animate}
            silhouetteMode={silhouetteMode}
            className="absolute inset-0 z-0 h-full w-full"
          />
        }
        captureSkyCanvas={() => skyRef.current?.captureCanvas() ?? null}
        backdropContent={
          <>
            <defs>
              <SilhouetteFilterDef id={`${idPrefix}-back-sil`} preset="architecture" />
              <linearGradient id={`${idPrefix}-overcast-sky`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B424D" />
                <stop offset="100%" stopColor="#2A2F36" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-mud-street`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5B4D3F" />
                <stop offset="48%" stopColor="#43362B" />
                <stop offset="100%" stopColor="#292019" />
              </linearGradient>
            </defs>

            <rect x="-160" y="-40" width="1020" height="120" fill={`url(#${idPrefix}-overcast-sky)`} />
            <g filter={silhouetteMode ? `url(#${idPrefix}-back-sil)` : undefined}>
              <g transform={`translate(343, 193) scale(${frame.zoom.toFixed(4)}) translate(-343, -193)`}>
                <Shot23To26AlleyBackdrop idPrefix={idPrefix} />
              </g>
            </g>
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

            <g transform={`translate(343, 193) scale(${frame.zoom.toFixed(4)}) translate(-343, -193)`}>
              <Shot23ImpactLayer
                idPrefix={idPrefix}
                frame={frame}
                showHeroes={showHeroes}
                showCrowd={showCrowd}
                showPeacekeepers={showPeacekeepers}
                showMudAndRope={showMudAndRope}
              />
            </g>

            {showCaptions && (
              <g pointerEvents="none" data-testid="shot23-caption-overlay">
                <rect x="0" y="0" width="686" height="44" fill={`url(#${idPrefix}-top-scrim)`} />
                <rect x="0" y="316" width="686" height="70" fill={`url(#${idPrefix}-caption-scrim)`} />
                <text x="20" y="23" fill="#F5D37A" fontSize="8.8" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.45">
                  {`Shot 23 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT23_START_SEC + SHOT23_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT23_TOTAL_TICKS} (${SHOT23_FPS}fps) · ${frame.phaseLabel}`}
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

HaymitchShot23Stage.displayName = "HaymitchShot23Stage";
