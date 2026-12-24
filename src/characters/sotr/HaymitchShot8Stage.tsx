import React, { forwardRef, useRef } from "react";
import {
  SHOT8_DURATION_SEC,
  SHOT8_FPS,
  SHOT8_START_SEC,
  SHOT8_TOTAL_TICKS,
  shot8Controller,
  type Shot8PhaseId,
} from "../../logic/sotrShot8State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { SHOT8_FX_FRAG } from "../../shaders/sotrGlsl";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { Shot8CrystalBowlsLayer, Shot8ForegroundSlipsLayer } from "./Shot8CrystalBowls";
import { Shot8JusticeBackdrop } from "./Shot8JusticeBackdrop";
import { Shot8PeacekeepersStage } from "./Shot8PeacekeepersStage";
import { SotrShaderCanvas, type SotrShaderCanvasHandle } from "./SotrShaderCanvas";

export interface HaymitchShot8StageProps {
  phaseMode: Shot8PhaseId;
  playbackTick: number;
  windStrength: number;
  slipDensity: number;
  showCaptions: boolean;
  showBowls: boolean;
  showPeacekeepers: boolean;
  showStage: boolean;
  showWarmWindows: boolean;
  showWhipFx: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot8StageHandle = Stage25DHandle;

/**
 * Shot 8 — Four Crystal Reaping Bowls Whip-Pan (00:35 - 00:40 · 60 fps):
 * Fast whip-pan across four oversized crystal bowls lined up on the weathered wooden
 * District 12 stage as harsh wind rattles thousands of folded white paper slips inside.
 */
export const HaymitchShot8Stage = forwardRef<HaymitchShot8StageHandle, HaymitchShot8StageProps>(
  (
    {
      phaseMode,
      playbackTick,
      windStrength,
      slipDensity,
      showCaptions,
      showBowls,
      showPeacekeepers,
      showStage,
      showWarmWindows,
      showWhipFx,
      animate,
      silhouetteMode = false,
      grainEnabled = true,
      grainIntensity = 0.36,
      idPrefix,
      className = "",
    },
    ref
  ) => {
    const skyRef = useRef<HdriSkyCanvasHandle | null>(null);
    const shaderRef = useRef<SotrShaderCanvasHandle | null>(null);
    const liveFrame = useShotPlayback60(
      playbackTick,
      SHOT8_TOTAL_TICKS,
      SHOT8_DURATION_SEC,
      animate && phaseMode === "auto"
    );

    const activeFrame = animate && phaseMode === "auto" ? liveFrame : playbackTick;
    const frame = shot8Controller.computeFrame(
      activeFrame,
      phaseMode,
      windStrength,
      slipDensity
    );

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot8-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 8 District 12 four crystal reaping bowls at ${frame.globalTimeSec.toFixed(2)}s — ${frame.phaseLabel}`}
        foregroundLabel="Fast 2.5D whip-pan across four gleaming crystal reaping bowls packed with folded white paper slips, white-armored Peacekeepers, and warm-lit brick Justice Building"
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
        shaderBehindBackdrop={false}
        useShaderInPngExport
        backdropContent={
          <>
            <defs>
              <SilhouetteFilterDef id={`${idPrefix}-back-sil`} preset="architecture" />
            </defs>
            <g filter={silhouetteMode ? `url(#${idPrefix}-back-sil)` : undefined}>
              <g transform={shot8Controller.toSvgTransform(frame.bgPlane)}>
                <Shot8JusticeBackdrop
                  idPrefix={`${idPrefix}-bg`}
                  frame={frame}
                  showWarmWindows={showWarmWindows}
                />
              </g>
            </g>
          </>
        }
        shaderLayer={
          showWhipFx ? (
            <SotrShaderCanvas
              ref={shaderRef}
              testId="shot8-shader-canvas"
              fragmentShader={SHOT8_FX_FRAG}
              uniforms={{
                uWhipVel: frame.whipVelocity,
                uWind: windStrength,
                uWarmWindows: showWarmWindows ? 1.0 : 0.0,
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
                <stop offset="0%" stopColor="#07080D" stopOpacity="0" />
                <stop offset="100%" stopColor="#07080D" stopOpacity="0.90" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-top-scrim`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#07080D" stopOpacity="0.76" />
                <stop offset="100%" stopColor="#07080D" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Layer 3: Weathered wooden reaping stage & rigid white-armored Peacekeeper line */}
            <g transform={shot8Controller.toSvgTransform(frame.stagePlane)} opacity={0.999}>
              <Shot8PeacekeepersStage
                idPrefix={`${idPrefix}-pk`}
                frame={frame}
                showPeacekeepers={showPeacekeepers}
                showStage={showStage}
              />
            </g>

            {/* Layer 2: Four oversized gleaming crystal reaping bowls packed with slips */}
            {showBowls && (
              <g transform={shot8Controller.toSvgTransform(frame.bowlPlane)} opacity={0.999}>
                <Shot8CrystalBowlsLayer
                  idPrefix={`${idPrefix}-bw`}
                  frame={frame}
                  slipDensity={slipDensity}
                />
              </g>
            )}

            {/* Layer 1: Glinting curved crystal edge flares & wind-blown paper slips */}
            {showBowls && (
              <g transform={shot8Controller.toSvgTransform(frame.fgPlane)}>
                <Shot8ForegroundSlipsLayer idPrefix={`${idPrefix}-fg`} frame={frame} />
              </g>
            )}

            {/* Crisp cinematic vignette */}
            <rect
              width="686"
              height="386"
              fill="none"
              stroke="#06080E"
              strokeWidth="22"
              opacity="0.46"
              pointerEvents="none"
            />

            {showCaptions && (
              <g pointerEvents="none" data-testid="shot8-caption-overlay">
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
                  {`Shot 8 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT8_START_SEC + SHOT8_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT8_TOTAL_TICKS} (${SHOT8_FPS}fps) · ${frame.phaseLabel}`}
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

HaymitchShot8Stage.displayName = "HaymitchShot8Stage";
