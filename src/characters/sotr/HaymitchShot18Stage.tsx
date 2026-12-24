import React, { forwardRef, useRef } from "react";
import {
  SHOT18_DURATION_SEC,
  SHOT18_FPS,
  SHOT18_START_SEC,
  SHOT18_TOTAL_TICKS,
  shot18Controller,
  type Shot18PhaseId,
} from "../../logic/sotrShot18State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { SHOT18_REAPING_STAGE_FRAG } from "../../shaders/sotrShot18Glsl";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { Shot4JusticeBuildingBack } from "./Shot4JusticeBuilding";
import { QuarterQuellBanner } from "./Shot4BannersAndCrowd";
import { makeJusticeFrameAdapter } from "./Shot17SeamStreetBackdrop";
import { Shot18DrusillaAndStage } from "./Shot18DrusillaAndStage";
import { SotrShaderCanvas, type SotrShaderCanvasHandle } from "./SotrShaderCanvas";

export interface HaymitchShot18StageProps {
  phaseMode: Shot18PhaseId;
  playbackTick: number;
  windStrength: number;
  flashIntensity: number;
  showCaptions: boolean;
  showDrusilla: boolean;
  showPeacekeepers: boolean;
  showBowlsAndCameras: boolean;
  showForegroundMic: boolean;
  showStageFx: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot18StageHandle = Stage25DHandle;

export const HaymitchShot18Stage = forwardRef<HaymitchShot18StageHandle, HaymitchShot18StageProps>(
  (
    {
      phaseMode,
      playbackTick,
      windStrength,
      flashIntensity,
      showCaptions,
      showDrusilla,
      showPeacekeepers,
      showBowlsAndCameras,
      showForegroundMic,
      showStageFx,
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
    const shaderRef = useRef<SotrShaderCanvasHandle | null>(null);
    const liveFrame = useShotPlayback60(
      playbackTick,
      SHOT18_TOTAL_TICKS,
      SHOT18_DURATION_SEC,
      animate && phaseMode === "auto",
      true
    );

    const activeTick = animate && phaseMode === "auto" ? liveFrame : playbackTick;
    const frame = shot18Controller.computeFrame(activeTick, phaseMode, windStrength, flashIntensity);
    const jbFrame = makeJusticeFrameAdapter(frame.bannerWavePhase * 0.25, frame.progress);

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot18-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 18 Drusilla Sickle reaping stage at ${frame.globalTimeSec.toFixed(2)}s — ${frame.phaseLabel}`}
        foregroundLabel="Drusilla Sickle reaching into the crystal reaping bowls beside white-armored Peacekeepers and whirring Capitol broadcast cameras"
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
        captureShaderCanvas={() => shaderRef.current?.captureCanvas() ?? null}
        shaderBehindBackdrop={false}
        useShaderInPngExport
        backdropContent={
          <>
            <defs>
              <SilhouetteFilterDef id={`${idPrefix}-back-sil`} preset="architecture" />
            </defs>
            <g filter={silhouetteMode ? `url(#${idPrefix}-back-sil)` : undefined}>
              <g transform={shot18Controller.toSvgTransform(frame.backPlane)}>
                {/* Reused canonical Scene 4 Justice Building towering behind stage */}
                <g transform="translate(343, 250) scale(1.18) translate(-343, -242)">
                  <Shot4JusticeBuildingBack idPrefix={`${idPrefix}-s4jb`} frame={jbFrame} />
                </g>
                {/* Flanking Quarter Quell banners whipping behind stone columns */}
                <QuarterQuellBanner idPrefix={`${idPrefix}-bn-l`} x={228} y={64} unfurl={1} wavePhase={frame.bannerWavePhase} snapOvershoot={0} />
                <QuarterQuellBanner idPrefix={`${idPrefix}-bn-r`} x={458} y={64} unfurl={1} wavePhase={frame.bannerWavePhase + 0.8} snapOvershoot={0} />
              </g>
            </g>
          </>
        }
        shaderLayer={
          showStageFx ? (
            <SotrShaderCanvas
              ref={shaderRef}
              testId="shot18-shader-canvas"
              fragmentShader={SHOT18_REAPING_STAGE_FRAG}
              uniforms={{
                uWind: windStrength,
                uFlash: frame.flashPulse,
                uSilhouette: silhouetteMode ? 1.0 : 0.0,
              }}
              animate={animate}
              className="absolute inset-0 z-[10] h-full w-full pointer-events-none"
            />
          ) : undefined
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

            <g transform={shot18Controller.toSvgTransform(frame.stagePlane)}>
              <Shot18DrusillaAndStage
                idPrefix={`${idPrefix}-fg`}
                frame={frame}
                showDrusilla={showDrusilla}
                showPeacekeepers={showPeacekeepers}
                showBowlsAndCameras={showBowlsAndCameras}
                showForegroundMic={showForegroundMic}
                silhouetteMode={silhouetteMode}
              />
            </g>

            {showCaptions && (
              <g pointerEvents="none" data-testid="shot18-caption-overlay">
                <rect x="0" y="0" width="686" height="44" fill={`url(#${idPrefix}-top-scrim)`} />
                <rect x="0" y="316" width="686" height="70" fill={`url(#${idPrefix}-caption-scrim)`} />
                <text x="20" y="23" fill="#F5D37A" fontSize="8.8" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.45">
                  {`Shot 18 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT18_START_SEC + SHOT18_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT18_TOTAL_TICKS} (${SHOT18_FPS}fps) · ${frame.phaseLabel}`}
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

HaymitchShot18Stage.displayName = "HaymitchShot18Stage";
