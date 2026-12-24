import React, { forwardRef, useMemo, useRef } from "react";
import { shot4Controller } from "../../logic/sotrShot4State";
import {
  SHOT29_DURATION_SEC,
  SHOT29_FPS,
  SHOT29_START_SEC,
  SHOT29_TOTAL_TICKS,
  shot29Controller,
  type Shot29PhaseId,
} from "../../logic/sotrShot29State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { Shot4JusticeBuildingBack } from "./Shot4JusticeBuilding";
import { Shot29LineupLayer } from "./Shot29LineupLayer";

export interface HaymitchShot29StageProps {
  phaseMode: Shot29PhaseId;
  playbackTick: number;
  mistLevel: number;
  showCaptions: boolean;
  showFourTributes: boolean;
  showGuardsAndDrusilla: boolean;
  showCrowdSquare: boolean;
  showBannersAndMist: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot29StageHandle = Stage25DHandle;

export const HaymitchShot29Stage = forwardRef<HaymitchShot29StageHandle, HaymitchShot29StageProps>(
  (props, ref) => {
    const {
      phaseMode, playbackTick, mistLevel, showCaptions,
      showFourTributes, showGuardsAndDrusilla, showCrowdSquare, showBannersAndMist,
      animate, silhouetteMode = false, grainEnabled = true, grainIntensity = 0.45, idPrefix, className = "",
    } = props;
    const skyRef = useRef<HdriSkyCanvasHandle | null>(null);
    const liveFrame = useShotPlayback60(playbackTick, SHOT29_TOTAL_TICKS, SHOT29_DURATION_SEC, animate && phaseMode === "auto", true);
    const activeTick = animate && phaseMode === "auto" ? liveFrame : playbackTick;
    const frame = shot29Controller.computeFrame(activeTick, phaseMode, mistLevel);
    const backFrame = useMemo(() => shot4Controller.computeFrame(180, "auto", 0.85, 0.9), []);

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot29-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 29 four tributes lineup at ${frame.globalTimeSec.toFixed(2)}s`}
        foregroundLabel="Haymitch, Louella, Maysilee, and Wyatt standing beneath giant 50 banners flanked by 4 Peacekeepers"
        skyLayer={<HdriSkyCanvas ref={skyRef} preset="alpine-afternoon" showClouds animate={animate} silhouetteMode={silhouetteMode} className="absolute inset-0 z-0 h-full w-full" />}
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
            </defs>
            <rect x="-160" y="-40" width="1020" height="290" fill={`url(#${idPrefix}-overcast-sky)`} />
            <g filter={silhouetteMode ? `url(#${idPrefix}-back-sil)` : undefined} transform={`translate(343, 193) scale(${(0.96 + (1 - frame.pullbackT) * 0.08).toFixed(4)}) translate(-343, -193)`}>
              <Shot4JusticeBuildingBack idPrefix={`${idPrefix}-jb`} frame={backFrame} />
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
              <Shot29LineupLayer
                idPrefix={idPrefix}
                frame={frame}
                showFourTributes={showFourTributes}
                showGuardsAndDrusilla={showGuardsAndDrusilla}
                showCrowdSquare={showCrowdSquare}
                showBannersAndMist={showBannersAndMist}
              />
            </g>
            {showCaptions && (
              <g pointerEvents="none" data-testid="shot29-caption-overlay">
                <rect x="0" y="0" width="686" height="44" fill={`url(#${idPrefix}-top-scrim)`} />
                <rect x="0" y="316" width="686" height="70" fill={`url(#${idPrefix}-caption-scrim)`} />
                <text x="20" y="23" fill="#F5D37A" fontSize="8.8" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.45">
                  {`Shot 29 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT29_START_SEC + SHOT29_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT29_TOTAL_TICKS} (${SHOT29_FPS}fps) · ${frame.phaseLabel}`}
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

HaymitchShot29Stage.displayName = "HaymitchShot29Stage";
