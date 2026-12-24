import React, { forwardRef, useRef } from "react";
import {
  SHOT4_DURATION_SEC,
  SHOT4_FPS,
  SHOT4_START_SEC,
  SHOT4_TOTAL_TICKS,
  shot4Controller,
  type Shot4PhaseId,
} from "../../logic/sotrShot4State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { SHOT4_FX_FRAG } from "../../shaders/sotrGlsl";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { Shot4Banners, Shot4SquareCrowd } from "./Shot4BannersAndCrowd";
import { Shot4ForegroundRoofs } from "./Shot4ForegroundRoofs";
import { Shot4JusticeBuildingBack } from "./Shot4JusticeBuilding";
import { Shot4SquareProps } from "./Shot4SquareProps";
import { SotrShaderCanvas, type SotrShaderCanvasHandle } from "./SotrShaderCanvas";

export interface HaymitchShot4StageProps {
  phaseMode: Shot4PhaseId;
  playbackTick: number;
  windStrength: number;
  smokeDensity: number;
  showCaptions: boolean;
  showBanners: boolean;
  showCrowd: boolean;
  showRoofs: boolean;
  showSmoke: boolean;
  showLeaves: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot4StageHandle = Stage25DHandle;

/**
 * Shot 4 — District 12 Justice Building Square & 50th Hunger Games Banners (00:15 - 00:20)
 * 60 fps (300 frames) sweeping backward aerial glide over misty slate rooftops toward
 * the weathered brick square as gold-and-purple Quarter Quell banners snap open in crosswind.
 */
export const HaymitchShot4Stage = forwardRef<HaymitchShot4StageHandle, HaymitchShot4StageProps>(
  (
    {
      phaseMode,
      playbackTick,
      windStrength,
      smokeDensity,
      showCaptions,
      showBanners,
      showCrowd,
      showRoofs,
      showSmoke,
      showLeaves,
      animate,
      silhouetteMode = false,
      grainEnabled = true,
      grainIntensity = 0.38,
      idPrefix,
      className = "",
    },
    ref
  ) => {
    const skyRef = useRef<HdriSkyCanvasHandle | null>(null);
    const shaderRef = useRef<SotrShaderCanvasHandle | null>(null);
    const liveFrame = useShotPlayback60(
      playbackTick,
      SHOT4_TOTAL_TICKS,
      SHOT4_DURATION_SEC,
      animate && phaseMode === "auto"
    );

    const activeFrame = animate && phaseMode === "auto" ? liveFrame : playbackTick;
    const frame = shot4Controller.computeFrame(
      activeFrame,
      phaseMode,
      windStrength,
      smokeDensity
    );

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot4-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 4 District 12 Justice Building square at ${frame.globalTimeSec.toFixed(2)}s — ${frame.phaseLabel}`}
        foregroundLabel="Sweeping 2.5D aerial glide over misty District 12 rooftops toward brick square with unfurling 50th Hunger Games gold-and-purple banners"
        skyLayer={
          <HdriSkyCanvas
            ref={skyRef}
            preset="alpine-afternoon"
            showClouds
            animate={animate}
            silhouetteMode
            className="absolute inset-0 z-0 h-full w-full"
          />
        }
        captureSkyCanvas={() => skyRef.current?.captureCanvas() ?? null}
        captureShaderCanvas={() => shaderRef.current?.captureCanvas() ?? null}
        shaderBehindBackdrop
        useShaderInPngExport
        backdropContent={
          <>
            <defs>
              <SilhouetteFilterDef id={`${idPrefix}-back-sil`} preset="architecture" />
            </defs>
            <g filter={silhouetteMode ? `url(#${idPrefix}-back-sil)` : undefined}>
              <g transform={shot4Controller.toSvgTransform(frame.midPlane)}>
                <Shot4JusticeBuildingBack idPrefix={`${idPrefix}-jb`} frame={frame} />
              </g>
            </g>
          </>
        }
        shaderLayer={
          <SotrShaderCanvas
            ref={shaderRef}
            testId="shot4-shader-canvas"
            fragmentShader={SHOT4_FX_FRAG}
            uniforms={{
              uWind: windStrength,
              uSmoke: smokeDensity,
              uCloudShift: frame.cloudShift,
            }}
            animate={animate}
            className="absolute inset-0 z-[2] h-full w-full"
          />
        }
        foregroundContent={
          <>
            <defs>
              <linearGradient id={`${idPrefix}-caption-scrim`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#070A12" stopOpacity="0" />
                <stop offset="100%" stopColor="#070A12" stopOpacity="0.88" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-top-scrim`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#070A12" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#070A12" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Layer 2 & 3 Props/Cast: Locked rigidly to midPlane with Justice Building & steps! */}
            <g transform={shot4Controller.toSvgTransform(frame.midPlane)}>
              <Shot4SquareProps idPrefix={`${idPrefix}-sqp`} clothWavePhase={frame.clothWavePhase} />
              {showCrowd && <Shot4SquareCrowd idPrefix={`${idPrefix}-cr`} frame={frame} />}
              {showBanners && <Shot4Banners idPrefix={`${idPrefix}-bn`} frame={frame} />}
            </g>

            {/* Layer 1: Misty District 12 rooftops, coal smoke & wind-blown leaves */}
            <g transform={shot4Controller.toSvgTransform(frame.fgPlane)}>
              <Shot4ForegroundRoofs
                idPrefix={`${idPrefix}-rf`}
                frame={frame}
                showRoofs={showRoofs}
                showSmoke={showSmoke}
                showLeaves={showLeaves}
              />
            </g>

            {/* Atmospheric widescreen vignette */}
            <rect
              width="686"
              height="386"
              fill="none"
              stroke="#05070D"
              strokeWidth="22"
              opacity="0.4"
              pointerEvents="none"
            />

            {showCaptions && (
              <g pointerEvents="none" data-testid="shot4-caption-overlay">
                <rect x="0" y="0" width="686" height="44" fill={`url(#${idPrefix}-top-scrim)`} />
                <rect x="0" y="316" width="686" height="70" fill={`url(#${idPrefix}-caption-scrim)`} />
                <text
                  x="20"
                  y="23"
                  fill="#F5D37A"
                  fontSize="8.8"
                  fontWeight="700"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="0.45"
                >
                  {`Shot 4 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT4_START_SEC + SHOT4_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT4_TOTAL_TICKS} (${SHOT4_FPS}fps) · ${frame.phaseLabel}`}
                </text>
                <text
                  x="343"
                  y="362"
                  textAnchor="middle"
                  fill="#F7F2E8"
                  fontSize="12.2"
                  fontWeight="600"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                >
                  {frame.voText}
                </text>
                <rect x="20" y="374" width="646" height="2.4" rx="1.2" fill="#FFFFFF" fillOpacity="0.18" />
                <rect
                  x="20"
                  y="374"
                  width={Math.max(8, Math.round(frame.progress * 646))}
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
  }
);

HaymitchShot4Stage.displayName = "HaymitchShot4Stage";
