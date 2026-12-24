import React, { forwardRef, useRef } from "react";
import {
  SHOT32_DURATION_SEC,
  SHOT32_FPS,
  SHOT32_START_SEC,
  SHOT32_TOTAL_TICKS,
  shot32Controller,
  type Shot32PhaseId,
} from "../../logic/sotrShot32State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { Shot32PrepTunnelLayer } from "./Shot32PrepTunnelLayer";

export interface HaymitchShot32StageProps {
  phaseMode: Shot32PhaseId;
  playbackTick: number;
  energyLevel: number;
  showCaptions: boolean;
  showTributesAndStylists: boolean;
  showCartAndHorses: boolean;
  showTunnelAndSkyline: boolean;
  showDustAndSnortFx: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot32StageHandle = Stage25DHandle;

export const HaymitchShot32Stage = forwardRef<HaymitchShot32StageHandle, HaymitchShot32StageProps>(
  (props, ref) => {
    const {
      phaseMode, playbackTick, energyLevel, showCaptions,
      showTributesAndStylists, showCartAndHorses, showTunnelAndSkyline, showDustAndSnortFx,
      animate, silhouetteMode = false, grainEnabled = true, grainIntensity = 0.44, idPrefix, className = "",
    } = props;
    const skyRef = useRef<HdriSkyCanvasHandle | null>(null);
    const liveFrame = useShotPlayback60(playbackTick, SHOT32_TOTAL_TICKS, SHOT32_DURATION_SEC, animate && phaseMode === "auto", true);
    const activeTick = animate && phaseMode === "auto" ? liveFrame : playbackTick;
    const frame = shot32Controller.computeFrame(activeTick, phaseMode, energyLevel);

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot32-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 32 Capitol prep tunnel at ${frame.globalTimeSec.toFixed(2)}s`}
        foregroundLabel="Stylists strapping coal miner suits on four tributes beside timber cart and four wild black horses"
        skyLayer={<HdriSkyCanvas ref={skyRef} preset="alpine-afternoon" showClouds={false} animate={animate} silhouetteMode={silhouetteMode} className="absolute inset-0 z-0 h-full w-full" />}
        captureSkyCanvas={() => skyRef.current?.captureCanvas() ?? null}
        backdropContent={
          <>
            <defs>
              <SilhouetteFilterDef id={`${idPrefix}-back-sil`} preset="architecture" />
            </defs>
            <rect x="-160" y="-40" width="1020" height="466" fill="#18121E" />
          </>
        }
        foregroundContent={
          <>
            <defs>
              <linearGradient id={`${idPrefix}-caption-scrim`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#090A0F" stopOpacity="0" />
                <stop offset="100%" stopColor="#090A0F" stopOpacity="0.92" />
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
              <Shot32PrepTunnelLayer
                idPrefix={idPrefix}
                frame={frame}
                showTributesAndStylists={showTributesAndStylists}
                showCartAndHorses={showCartAndHorses}
                showTunnelAndSkyline={showTunnelAndSkyline}
                showDustAndSnortFx={showDustAndSnortFx}
              />
            </g>
            {showCaptions && (
              <g pointerEvents="none" data-testid="shot32-caption-overlay">
                <rect x="0" y="0" width="686" height="44" fill={`url(#${idPrefix}-top-scrim)`} />
                <rect x="0" y="316" width="686" height="70" fill={`url(#${idPrefix}-caption-scrim)`} />
                <text x="20" y="23" fill="#F5D37A" fontSize="8.8" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.45">
                  {`Shot 32 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT32_START_SEC + SHOT32_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT32_TOTAL_TICKS} (${SHOT32_FPS}fps) · ${frame.phaseLabel}`}
                </text>
                <text x="343" y="362" textAnchor="middle" fill="#F7F2E8" fontSize="9.8" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">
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

HaymitchShot32Stage.displayName = "HaymitchShot32Stage";
