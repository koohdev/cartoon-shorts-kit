import React, { forwardRef, useMemo, useRef } from "react";
import { shot4Controller } from "../../logic/sotrShot4State";
import {
  SHOT28_DURATION_SEC,
  SHOT28_FPS,
  SHOT28_START_SEC,
  SHOT28_TOTAL_TICKS,
  shot28Controller,
  type Shot28PhaseId,
} from "../../logic/sotrShot28State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { Shot4JusticeBuildingBack } from "./Shot4JusticeBuilding";
import { Shot28StairsLayer } from "./Shot28StairsLayer";

export interface HaymitchShot28StageProps {
  phaseMode: Shot28PhaseId;
  playbackTick: number;
  tensionLevel: number;
  showCaptions: boolean;
  showHaymitchAndGuards: boolean;
  showFamilyBelow: boolean;
  showCrowdBackdrop: boolean;
  showStepsAndCuffs: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot28StageHandle = Stage25DHandle;

export const HaymitchShot28Stage = forwardRef<HaymitchShot28StageHandle, HaymitchShot28StageProps>(
  (props, ref) => {
    const {
      phaseMode, playbackTick, tensionLevel, showCaptions,
      showHaymitchAndGuards, showFamilyBelow, showCrowdBackdrop, showStepsAndCuffs,
      animate, silhouetteMode = false, grainEnabled = true, grainIntensity = 0.45, idPrefix, className = "",
    } = props;
    const skyRef = useRef<HdriSkyCanvasHandle | null>(null);
    const liveFrame = useShotPlayback60(playbackTick, SHOT28_TOTAL_TICKS, SHOT28_DURATION_SEC, animate && phaseMode === "auto", true);
    const activeTick = animate && phaseMode === "auto" ? liveFrame : playbackTick;
    const frame = shot28Controller.computeFrame(activeTick, phaseMode, tensionLevel);
    const backFrame = useMemo(() => shot4Controller.computeFrame(140, "auto", 0.9, 0.85), []);

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot28-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 28 Haymitch dragged up stairs at ${frame.globalTimeSec.toFixed(2)}s`}
        foregroundLabel="Two Peacekeepers hauling handcuffed Haymitch up wooden reaping steps while Ma, Sid, and Lenore Dove cry below"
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
            <g filter={silhouetteMode ? `url(#${idPrefix}-back-sil)` : undefined} transform={`translate(${(frame.shakeX * 0.3).toFixed(1)}, ${(frame.shakeY * 0.3).toFixed(1)})`}>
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
            <g transform={`translate(${(343 + frame.shakeX).toFixed(1)}, ${(193 + frame.shakeY).toFixed(1)}) scale(${frame.zoom.toFixed(4)}) translate(-343, -193)`}>
              <Shot28StairsLayer
                idPrefix={idPrefix}
                frame={frame}
                showHaymitchAndGuards={showHaymitchAndGuards}
                showFamilyBelow={showFamilyBelow}
                showCrowdBackdrop={showCrowdBackdrop}
                showStepsAndCuffs={showStepsAndCuffs}
              />
            </g>
            {showCaptions && (
              <g pointerEvents="none" data-testid="shot28-caption-overlay">
                <rect x="0" y="0" width="686" height="44" fill={`url(#${idPrefix}-top-scrim)`} />
                <rect x="0" y="316" width="686" height="70" fill={`url(#${idPrefix}-caption-scrim)`} />
                <text x="20" y="23" fill="#F5D37A" fontSize="8.8" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.45">
                  {`Shot 28 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT28_START_SEC + SHOT28_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT28_TOTAL_TICKS} (${SHOT28_FPS}fps) · ${frame.phaseLabel}`}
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

HaymitchShot28Stage.displayName = "HaymitchShot28Stage";
