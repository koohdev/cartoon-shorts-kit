import React, { forwardRef, useRef } from "react";
import {
  SHOT26_DURATION_SEC,
  SHOT26_FPS,
  SHOT26_START_SEC,
  SHOT26_TOTAL_TICKS,
  shot26Controller,
  type Shot26PhaseId,
} from "../../logic/sotrShot26State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { Shot23To26AlleyBackdrop } from "./Shot23To26AlleyBackdrop";
import { Shot26PinLayer } from "./Shot26PinLayer";

export interface HaymitchShot26StageProps {
  phaseMode: Shot26PhaseId;
  playbackTick: number;
  impactLevel: number;
  showCaptions: boolean;
  showHaymitchAndGuards: boolean;
  showLenoreAndCousins: boolean;
  showCrowdAndShields: boolean;
  showMudFx: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot26StageHandle = Stage25DHandle;

export const HaymitchShot26Stage = forwardRef<HaymitchShot26StageHandle, HaymitchShot26StageProps>(
  (
    {
      phaseMode,
      playbackTick,
      impactLevel,
      showCaptions,
      showHaymitchAndGuards,
      showLenoreAndCousins,
      showCrowdAndShields,
      showMudFx,
      animate,
      silhouetteMode = false,
      grainEnabled = true,
      grainIntensity = 0.46,
      idPrefix,
      className = "",
    },
    ref
  ) => {
    const skyRef = useRef<HdriSkyCanvasHandle | null>(null);
    const liveFrame = useShotPlayback60(
      playbackTick,
      SHOT26_TOTAL_TICKS,
      SHOT26_DURATION_SEC,
      animate && phaseMode === "auto",
      true
    );
    const activeTick = animate && phaseMode === "auto" ? liveFrame : playbackTick;
    const frame = shot26Controller.computeFrame(activeTick, phaseMode, impactLevel);

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot26-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 26 guards pin Haymitch at ${frame.globalTimeSec.toFixed(2)}s — ${frame.phaseLabel}`}
        foregroundLabel="Three white Peacekeepers striking and pinning Haymitch down in the muddy square while Covey cousins hold back Lenore Dove behind riot shields"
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
                <stop offset="0%" stopColor="#3B434E" />
                <stop offset="56%" stopColor="#5C6470" />
                <stop offset="100%" stopColor="#2C3037" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-mud-cobble`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5B4D3F" />
                <stop offset="48%" stopColor="#42352A" />
                <stop offset="100%" stopColor="#271F18" />
              </linearGradient>
            </defs>

            <rect x="-160" y="-40" width="1020" height="120" fill={`url(#${idPrefix}-overcast-sky)`} />
            <g filter={silhouetteMode ? `url(#${idPrefix}-back-sil)` : undefined}>
              <g transform={`translate(${(343 + frame.shakeX * 0.4).toFixed(1)}, ${(193 + frame.shakeY * 0.4).toFixed(1)}) scale(${frame.zoom.toFixed(4)}) translate(-343, -193)`}>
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

            <g transform={`translate(${(343 + frame.shakeX).toFixed(1)}, ${(193 + frame.shakeY).toFixed(1)}) scale(${frame.zoom.toFixed(4)}) translate(-343, -193)`}>
              <Shot26PinLayer
                idPrefix={idPrefix}
                frame={frame}
                showHaymitchAndGuards={showHaymitchAndGuards}
                showLenoreAndCousins={showLenoreAndCousins}
                showCrowdAndShields={showCrowdAndShields}
                showMudFx={showMudFx}
              />
            </g>

            {showCaptions && (
              <g pointerEvents="none" data-testid="shot26-caption-overlay">
                <rect x="0" y="0" width="686" height="44" fill={`url(#${idPrefix}-top-scrim)`} />
                <rect x="0" y="316" width="686" height="70" fill={`url(#${idPrefix}-caption-scrim)`} />
                <text x="20" y="23" fill="#F5D37A" fontSize="8.8" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.45">
                  {`Shot 26 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT26_START_SEC + SHOT26_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT26_TOTAL_TICKS} (${SHOT26_FPS}fps) · ${frame.phaseLabel}`}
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

HaymitchShot26Stage.displayName = "HaymitchShot26Stage";
