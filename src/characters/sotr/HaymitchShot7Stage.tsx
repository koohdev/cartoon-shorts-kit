import React, { forwardRef, useRef } from "react";
import {
  SHOT7_DURATION_SEC,
  SHOT7_FPS,
  SHOT7_START_SEC,
  SHOT7_TOTAL_TICKS,
  shot7Controller,
  type Shot7PhaseId,
} from "../../logic/sotrShot7State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { SHOT7_FX_FRAG } from "../../shaders/sotrGlsl";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { Shot7BroadcastScreen } from "./Shot7BroadcastScreen";
import { Shot7CrowdLayer, Shot7ForegroundRailAndBacks } from "./Shot7CrowdAndRail";
import { Shot7SeamBackdrop } from "./Shot7SeamBackdrop";
import { SotrShaderCanvas, type SotrShaderCanvasHandle } from "./SotrShaderCanvas";

export interface HaymitchShot7StageProps {
  phaseMode: Shot7PhaseId;
  playbackTick: number;
  staticIntensity: number;
  screenGlow: number;
  showCaptions: boolean;
  showRail: boolean;
  showScreen: boolean;
  showCrowd: boolean;
  showShacks: boolean;
  showSmoke: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot7StageHandle = Stage25DHandle;

/**
 * Shot 7 — Outdoor District 12 Wall Broadcast (00:30 - 00:35 · 60 fps):
 * Giant weathered brick wall screen projecting Snow's stern face over 42 unique
 * soot-stained miners, mothers hugging young kids, elders, and foreground fence rail.
 */
export const HaymitchShot7Stage = forwardRef<HaymitchShot7StageHandle, HaymitchShot7StageProps>(
  (
    {
      phaseMode,
      playbackTick,
      staticIntensity,
      screenGlow,
      showCaptions,
      showRail,
      showScreen,
      showCrowd,
      showShacks,
      showSmoke,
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
      SHOT7_TOTAL_TICKS,
      SHOT7_DURATION_SEC,
      animate && phaseMode === "auto"
    );

    const activeFrame = animate && phaseMode === "auto" ? liveFrame : playbackTick;
    const frame = shot7Controller.computeFrame(
      activeFrame,
      phaseMode,
      staticIntensity,
      screenGlow
    );

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot7-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 7 District 12 Wall Broadcast at ${frame.globalTimeSec.toFixed(2)}s — ${frame.phaseLabel}`}
        foregroundLabel="Giant flickering wall broadcast screen projecting President Snow over 42 distinct District 12 miners, mothers hugging young children, sagging clapboard shacks, and foreground wooden fence rail"
        skyLayer={
          <HdriSkyCanvas
            ref={skyRef}
            preset="golden-afternoon"
            showClouds={false}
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
              <g transform={shot7Controller.toSvgTransform(frame.bgPlane)}>
                <Shot7SeamBackdrop
                  idPrefix={`${idPrefix}-bg`}
                  frame={frame}
                  showShacks={showShacks}
                  showSmoke={showSmoke}
                />
              </g>
            </g>
            {/* Layer 2: Giant riveted brick wall screen projecting stern President Snow */}
            {showScreen && (
              <g transform={shot7Controller.toSvgTransform(frame.screenPlane)}>
                <Shot7BroadcastScreen idPrefix={`${idPrefix}-scr`} frame={frame} />
              </g>
            )}
          </>
        }
        shaderLayer={
          <SotrShaderCanvas
            ref={shaderRef}
            testId="shot7-shader-canvas"
            fragmentShader={SHOT7_FX_FRAG}
            uniforms={{
              uFlicker: showScreen ? frame.staticFlicker : 0,
              uScreenGlow: showScreen ? screenGlow : 0,
            }}
            animate={animate}
            className="absolute inset-0 z-[10] h-full w-full pointer-events-none"
          />
        }
        foregroundContent={
          <>
            <defs>
              <linearGradient id={`${idPrefix}-caption-scrim`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#07080D" stopOpacity="0" />
                <stop offset="100%" stopColor="#07080D" stopOpacity="0.92" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-top-scrim`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#07080D" stopOpacity="0.78" />
                <stop offset="100%" stopColor="#07080D" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Layer 3: 42 unique District 12 miners, mothers hugging kids, elders & workers */}
            {showCrowd && (
              <g transform={shot7Controller.toSvgTransform(frame.crowdPlane)} opacity={0.999}>
                <Shot7CrowdLayer idPrefix={`${idPrefix}-cr`} frame={frame} />
              </g>
            )}

            {/* Layer 1: Foreground wooden fence rail, textured miners' caps & rough hands */}
            {showRail && (
              <g transform={shot7Controller.toSvgTransform(frame.fgPlane)}>
                <Shot7ForegroundRailAndBacks idPrefix={`${idPrefix}-fg`} frame={frame} />
              </g>
            )}

            {/* Cool overcast Seam vignette */}
            <rect
              width="686"
              height="386"
              fill="none"
              stroke="#07090F"
              strokeWidth="24"
              opacity="0.54"
              pointerEvents="none"
            />

            {showCaptions && (
              <g pointerEvents="none" data-testid="shot7-caption-overlay">
                <rect x="0" y="0" width="686" height="44" fill={`url(#${idPrefix}-top-scrim)`} />
                <rect x="0" y="316" width="686" height="70" fill={`url(#${idPrefix}-caption-scrim)`} />
                <text
                  x="20"
                  y="23"
                  fill="#B8D7F0"
                  fontSize="8.8"
                  fontWeight="700"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="0.45"
                >
                  {`Shot 7 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT7_START_SEC + SHOT7_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT7_TOTAL_TICKS} (${SHOT7_FPS}fps) · ${frame.phaseLabel}`}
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

HaymitchShot7Stage.displayName = "HaymitchShot7Stage";
