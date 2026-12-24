import React, { forwardRef, useRef } from "react";
import {
  SHOT19_DURATION_SEC,
  SHOT19_FPS,
  SHOT19_START_SEC,
  SHOT19_TOTAL_TICKS,
  shot19Controller,
  type Shot19PhaseId,
} from "../../logic/sotrShot19State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { Shot4JusticeBuildingBack } from "./Shot4JusticeBuilding";
import { makeJusticeFrameAdapter } from "./Shot17SeamStreetBackdrop";
import { Shot19CrowdAndCuts } from "./Shot19CrowdAndCuts";

export interface HaymitchShot19StageProps {
  phaseMode: Shot19PhaseId;
  playbackTick: number;
  crowdTension: number;
  showCaptions: boolean;
  showHeroes: boolean;
  showCrowd: boolean;
  showPeacekeepers: boolean;
  showAtmosphere: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot19StageHandle = Stage25DHandle;

export const HaymitchShot19Stage = forwardRef<HaymitchShot19StageHandle, HaymitchShot19StageProps>(
  (
    {
      phaseMode,
      playbackTick,
      crowdTension,
      showCaptions,
      showHeroes,
      showCrowd,
      showPeacekeepers,
      showAtmosphere,
      animate,
      silhouetteMode = false,
      grainEnabled = true,
      grainIntensity = 0.42,
      idPrefix,
      className = "",
    },
    ref
  ) => {
    const skyRef = useRef<HdriSkyCanvasHandle | null>(null);
    const liveFrame = useShotPlayback60(
      playbackTick,
      SHOT19_TOTAL_TICKS,
      SHOT19_DURATION_SEC,
      animate && phaseMode === "auto",
      true
    );

    const activeTick = animate && phaseMode === "auto" ? liveFrame : playbackTick;
    const frame = shot19Controller.computeFrame(activeTick, phaseMode, crowdTension);
    const jbFrame = makeJusticeFrameAdapter(frame.progress * 0.8, frame.progress);

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot19-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 19 crowd reaction at ${frame.globalTimeSec.toFixed(2)}s — ${frame.phaseLabel}`}
        foregroundLabel="Two-cut reaping selection reaction featuring Louella McCoy and Maysilee Donner parting the District 12 crowd"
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
        captureShaderCanvas={() => null}
        backdropContent={
          <>
            <defs>
              <SilhouetteFilterDef id={`${idPrefix}-back-sil`} preset="architecture" />
            </defs>
            <g filter={silhouetteMode ? `url(#${idPrefix}-back-sil)` : undefined}>
              <g transform={`translate(${(343 - 343 * frame.cameraZoom + frame.cameraShiftX * 0.6).toFixed(1)}, ${(193 - 193 * frame.cameraZoom).toFixed(1)}) scale(${frame.cameraZoom.toFixed(3)})`}>
                <Shot4JusticeBuildingBack idPrefix={`${idPrefix}-s4jb`} frame={jbFrame} />
                {showAtmosphere && <rect width="686" height="386" fill="#2A303B" opacity="0.18" />}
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

            <g transform={`translate(${(343 - 343 * frame.cameraZoom + frame.cameraShiftX).toFixed(1)}, ${(193 - 193 * frame.cameraZoom).toFixed(1)}) scale(${frame.cameraZoom.toFixed(3)})`}>
              <Shot19CrowdAndCuts
                idPrefix={`${idPrefix}-fg`}
                frame={frame}
                showHeroes={showHeroes}
                showCrowd={showCrowd}
                showPeacekeepers={showPeacekeepers}
                silhouetteMode={silhouetteMode}
              />
            </g>

            {showCaptions && (
              <g pointerEvents="none" data-testid="shot19-caption-overlay">
                <rect x="0" y="0" width="686" height="44" fill={`url(#${idPrefix}-top-scrim)`} />
                <rect x="0" y="316" width="686" height="70" fill={`url(#${idPrefix}-caption-scrim)`} />
                <text x="20" y="23" fill="#F5D37A" fontSize="8.8" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.45">
                  {`Shot 19 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT19_START_SEC + SHOT19_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT19_TOTAL_TICKS} (${SHOT19_FPS}fps) · ${frame.phaseLabel}`}
                </text>
                <text x="343" y="362" textAnchor="middle" fill="#F7F2E8" fontSize="11.2" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">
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

HaymitchShot19Stage.displayName = "HaymitchShot19Stage";
