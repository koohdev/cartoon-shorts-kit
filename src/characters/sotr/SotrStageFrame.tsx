import React, { forwardRef, useRef } from "react";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type HdriSkyPresetId,
  type Stage25DHandle,
} from "../../stage";

export interface SotrStageFrameProps {
  shotNum: number;
  startSec: number;
  durationSec: number;
  totalTicks: number;
  frameIndex: number;
  globalTimeSec: number;
  progress: number;
  phaseLabel: string;
  voText: string;
  backdropLabel: string;
  foregroundLabel: string;
  skyPreset: HdriSkyPresetId;
  showClouds?: boolean;
  backdropFill: string;
  cameraTransform?: string;
  showCaptions: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  shaderLayer?: React.ReactNode;
  shaderBehindBackdrop?: boolean;
  captureShaderCanvas?: () => HTMLCanvasElement | null;
  className?: string;
  children: React.ReactNode;
}

/**
 * Reusable theatrical 16:9 2.5D stage shell keeping Shot 41–60 stage modules concise,
 * consistent, and well below the 24 KB modularity ceiling.
 */
export const SotrStageFrame = forwardRef<Stage25DHandle, SotrStageFrameProps>((p, ref) => {
  const skyRef = useRef<HdriSkyCanvasHandle | null>(null);
  const {
    shotNum, startSec, durationSec, totalTicks, frameIndex, globalTimeSec, progress,
    phaseLabel, voText, backdropLabel, foregroundLabel, skyPreset, showClouds = false,
    backdropFill, cameraTransform, showCaptions, animate, silhouetteMode = false,
    grainEnabled = true, grainIntensity = 0.42, idPrefix, shaderLayer, shaderBehindBackdrop = false,
    captureShaderCanvas, className = "", children,
  } = p;

  return (
    <CompositeStage25D
      ref={ref}
      testId={`haymitch-shot${shotNum}-stage`}
      className={className}
      grainEnabled={grainEnabled}
      grainIntensity={grainIntensity}
      animateGrain={animate}
      grainIdPrefix={`${idPrefix}-grain`}
      backdropLabel={backdropLabel}
      foregroundLabel={foregroundLabel}
      skyLayer={
        <HdriSkyCanvas
          ref={skyRef}
          preset={skyPreset}
          showClouds={showClouds}
          animate={animate}
          silhouetteMode={silhouetteMode}
          className="absolute inset-0 z-0 h-full w-full"
        />
      }
      shaderLayer={shaderLayer}
      shaderBehindBackdrop={shaderBehindBackdrop}
      captureShaderCanvas={captureShaderCanvas}
      captureSkyCanvas={() => skyRef.current?.captureCanvas() ?? null}
      backdropContent={
        <>
          <defs>
            <SilhouetteFilterDef id={`${idPrefix}-sil`} preset="architecture" />
          </defs>
          <rect x="-180" y="-60" width="1060" height="520" fill={backdropFill} />
        </>
      }
      foregroundContent={
        <>
          <defs>
            <linearGradient id={`${idPrefix}-cap`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#090A0F" stopOpacity="0" />
              <stop offset="100%" stopColor="#090A0F" stopOpacity="0.92" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-top`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#090A0F" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#090A0F" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g
            filter={silhouetteMode ? `url(#${idPrefix}-sil)` : undefined}
            transform={cameraTransform}
          >
            {children}
          </g>
          {showCaptions && (
            <g pointerEvents="none" data-testid={`shot${shotNum}-caption-overlay`}>
              <rect x="0" y="0" width="686" height="44" fill={`url(#${idPrefix}-top)`} />
              <rect x="0" y="314" width="686" height="72" fill={`url(#${idPrefix}-cap)`} />
              <text
                x="20"
                y="23"
                fill="#F5D37A"
                fontSize="8.8"
                fontWeight="700"
                fontFamily="'Plus Jakarta Sans', sans-serif"
                letterSpacing="0.4"
              >
                {`Shot ${shotNum} · ${globalTimeSec.toFixed(2)}s / ${(startSec + durationSec).toFixed(1)}s · f${frameIndex + 1}/${totalTicks} (60fps) · ${phaseLabel}`}
              </text>
              <text
                x="343"
                y="360"
                textAnchor="middle"
                fill="#F7F2E8"
                fontSize={voText.length > 118 ? "8.2" : voText.length > 96 ? "9.2" : "10.6"}
                fontWeight="600"
                fontFamily="'Plus Jakarta Sans', sans-serif"
              >
                {voText}
              </text>
              <rect x="20" y="374" width="646" height="2.4" rx="1.2" fill="#FFFFFF" fillOpacity="0.18" />
              <rect
                x="20"
                y="374"
                width={Math.max(8, Math.round(progress * 646))}
                height="2.4"
                rx="1.2"
                fill="#F5B942"
              />
            </g>
          )}
        </>
      }
    />
  );
});
SotrStageFrame.displayName = "SotrStageFrame";
