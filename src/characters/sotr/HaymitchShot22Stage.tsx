import React, { forwardRef, useRef } from "react";
import {
  SHOT22_DURATION_SEC,
  SHOT22_FPS,
  SHOT22_START_SEC,
  SHOT22_TOTAL_TICKS,
  shot22Controller,
  type Shot22PhaseId,
} from "../../logic/sotrShot22State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { Shot22RooftopBackdrop, Shot22SniperForeground } from "./Shot22SniperLayer";

export interface HaymitchShot22StageProps {
  phaseMode: Shot22PhaseId;
  playbackTick: number;
  smokeIntensity: number;
  showCaptions: boolean;
  showSniper: boolean;
  showRifleSmoke: boolean;
  showRooftops: boolean;
  showForestMist: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot22StageHandle = Stage25DHandle;

export const HaymitchShot22Stage = forwardRef<HaymitchShot22StageHandle, HaymitchShot22StageProps>(
  (
    {
      phaseMode,
      playbackTick,
      smokeIntensity,
      showCaptions,
      showSniper,
      showRifleSmoke,
      showRooftops,
      showForestMist,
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
      SHOT22_TOTAL_TICKS,
      SHOT22_DURATION_SEC,
      animate && phaseMode === "auto",
      true
    );
    const activeTick = animate && phaseMode === "auto" ? liveFrame : playbackTick;
    const frame = shot22Controller.computeFrame(activeTick, phaseMode, smokeIntensity);

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot22-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 22 rooftop sniper at ${frame.globalTimeSec.toFixed(2)}s — ${frame.phaseLabel}`}
        foregroundLabel="White-armored Peacekeeper sniper braced on Justice Building parapet above misty District 12 rooftops and rising alley dust cutaway"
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
                <stop offset="0%" stopColor="#3B434F" />
                <stop offset="56%" stopColor="#5D6673" />
                <stop offset="100%" stopColor="#2D323A" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-mist`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8E9AA6" stopOpacity="0" />
                <stop offset="50%" stopColor="#8E9AA6" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#6D7680" stopOpacity="0" />
              </linearGradient>
            </defs>

            <rect x="-120" y="-40" width="926" height="320" fill={`url(#${idPrefix}-overcast-sky)`} />

            <g filter={silhouetteMode ? `url(#${idPrefix}-back-sil)` : undefined}>
              <g transform={shot22Controller.toSvgTransform(frame.backPlane)}>
                <Shot22RooftopBackdrop
                  idPrefix={idPrefix}
                  frame={frame}
                  showRooftops={showRooftops}
                  showForestMist={showForestMist}
                />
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

            <g transform={shot22Controller.toSvgTransform(frame.midPlane)}>
              <Shot22SniperForeground
                idPrefix={idPrefix}
                frame={frame}
                smokeIntensity={smokeIntensity}
                showSniper={showSniper}
                showRifleSmoke={showRifleSmoke}
              />
            </g>

            {showCaptions && (
              <g pointerEvents="none" data-testid="shot22-caption-overlay">
                <rect x="0" y="0" width="686" height="44" fill={`url(#${idPrefix}-top-scrim)`} />
                <rect x="0" y="316" width="686" height="70" fill={`url(#${idPrefix}-caption-scrim)`} />
                <text x="20" y="23" fill="#F5D37A" fontSize="8.8" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.45">
                  {`Shot 22 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT22_START_SEC + SHOT22_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT22_TOTAL_TICKS} (${SHOT22_FPS}fps) · ${frame.phaseLabel}`}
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

HaymitchShot22Stage.displayName = "HaymitchShot22Stage";
