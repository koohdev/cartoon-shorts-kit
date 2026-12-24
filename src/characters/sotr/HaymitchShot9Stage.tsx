import React, { forwardRef, useRef } from "react";
import {
  SHOT9_DURATION_SEC,
  SHOT9_FPS,
  SHOT9_START_SEC,
  SHOT9_TOTAL_TICKS,
  shot9Controller,
  type Shot9PhaseId,
} from "../../logic/sotrShot9State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { SHOT9_FX_FRAG } from "../../shaders/sotrGlsl";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { Shot9CornucopiaAndFlowers } from "./Shot9CornucopiaAndFlowers";
import { Shot9LandscapeBackdrop } from "./Shot9LandscapeBackdrop";
import { Shot9CloudPollenLayer, Shot9TributesRingLayer } from "./Shot9TributesAndClouds";
import { SotrShaderCanvas, type SotrShaderCanvasHandle } from "./SotrShaderCanvas";

export interface HaymitchShot9StageProps {
  phaseMode: Shot9PhaseId;
  playbackTick: number;
  windStrength: number;
  flowerVibrance: number;
  showCaptions: boolean;
  showTributes: boolean;
  showCornucopia: boolean;
  showFlowers: boolean;
  showLandscape: boolean;
  showCloudPollen: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot9StageHandle = Stage25DHandle;

/**
 * Shot 9 — Overhead 50th Arena Ring (00:40 - 00:45 · 60 fps):
 * High-speed flash-cut to an overhead spinning circular ring of the 50th meadow
 * with 48 white-cloaked tributes, spiked white-and-blue Cornucopia, vivid toxic
 * flower stripes, gnarled arena woods, and snowcapped volcano.
 */
export const HaymitchShot9Stage = forwardRef<HaymitchShot9StageHandle, HaymitchShot9StageProps>(
  (
    {
      phaseMode,
      playbackTick,
      windStrength,
      flowerVibrance,
      showCaptions,
      showTributes,
      showCornucopia,
      showFlowers,
      showLandscape,
      showCloudPollen,
      animate,
      silhouetteMode = false,
      grainEnabled = true,
      grainIntensity = 0.30,
      idPrefix,
      className = "",
    },
    ref
  ) => {
    const skyRef = useRef<HdriSkyCanvasHandle | null>(null);
    const shaderRef = useRef<SotrShaderCanvasHandle | null>(null);
    const liveFrame = useShotPlayback60(
      playbackTick,
      SHOT9_TOTAL_TICKS,
      SHOT9_DURATION_SEC,
      animate && phaseMode === "auto"
    );

    const activeFrame = animate && phaseMode === "auto" ? liveFrame : playbackTick;
    const frame = shot9Controller.computeFrame(
      activeFrame,
      phaseMode,
      windStrength,
      flowerVibrance
    );

    const ringTransform = `translate(343, 184) scale(${frame.zoom}) translate(${frame.focusX}, ${-frame.focusY}) rotate(${frame.spinDeg})`;

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot9-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 9 50th Hunger Games overhead meadow ring at ${frame.globalTimeSec.toFixed(2)}s — ${frame.phaseLabel}`}
        foregroundLabel="Overhead circular 2.5D shot of 48 white-cloaked tributes around the spiked white-and-blue Cornucopia, toxic flower stripes, gnarled woods, and snowcapped volcano"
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
              <g transform={ringTransform}>
                <Shot9LandscapeBackdrop
                  idPrefix={`${idPrefix}-land`}
                  frame={frame}
                  showLandscape={showLandscape}
                />
              </g>
            </g>
          </>
        }
        shaderLayer={
          showCloudPollen ? (
            <SotrShaderCanvas
              ref={shaderRef}
              testId="shot9-shader-canvas"
              fragmentShader={SHOT9_FX_FRAG}
              uniforms={{
                uFlashCut: frame.flashCut,
                uSpinRad: (frame.spinDeg * Math.PI) / 180,
                uWind: windStrength,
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
                <stop offset="0%" stopColor="#07080D" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#07080D" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Layer 3 & 2 rotating smoothly overhead together so tributes stay locked on steel pedestals */}
            <g transform={ringTransform} opacity={0.999}>
              <Shot9CornucopiaAndFlowers
                idPrefix={`${idPrefix}-cf`}
                frame={frame}
                showFlowers={showFlowers}
                showCornucopia={showCornucopia}
                flowerVibrance={flowerVibrance}
              />
              {showTributes && <Shot9TributesRingLayer frame={frame} radius={152} />}
            </g>

            {/* Layer 1: Drifting white cloud wisps & wind-swept meadow pollen */}
            {showCloudPollen && <Shot9CloudPollenLayer frame={frame} />}

            {/* Crisp subtle lens vignette */}
            <rect
              width="686"
              height="386"
              fill="none"
              stroke="#06080E"
              strokeWidth="20"
              opacity="0.38"
              pointerEvents="none"
            />

            {showCaptions && (
              <g pointerEvents="none" data-testid="shot9-caption-overlay">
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
                  {`Shot 9 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT9_START_SEC + SHOT9_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT9_TOTAL_TICKS} (${SHOT9_FPS}fps) · ${frame.phaseLabel}`}
                </text>
                <text
                  x="343"
                  y="362"
                  textAnchor="middle"
                  fill="#F7F2E8"
                  fontSize="12.6"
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

HaymitchShot9Stage.displayName = "HaymitchShot9Stage";
