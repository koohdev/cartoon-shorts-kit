import React, { forwardRef, useRef } from "react";
import { REEL_SHOT_DURATIONS_MS } from "../../logic/sotrReelController";
import {
  SHOT10_DURATION_SEC,
  SHOT10_FPS,
  SHOT10_START_SEC,
  SHOT10_TOTAL_TICKS,
  shot10Controller,
  type Shot10PhaseId,
} from "../../logic/sotrShot10State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { SHOT10_SUNBEAM_FRAG } from "../../shaders/sotrShot10Glsl";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { Shot10BedroomBackdrop } from "./Shot10BedroomBackdrop";
import { Shot10ForegroundHerbs } from "./Shot10ForegroundHerbs";
import { Shot10HaymitchAndBed } from "./Shot10HaymitchAndBed";
import { Shot10SeamWindow } from "./Shot10SeamWindow";
import { SotrShaderCanvas, type SotrShaderCanvasHandle } from "./SotrShaderCanvas";

export interface HaymitchShot10StageProps {
  phaseMode: Shot10PhaseId;
  playbackTick: number;
  dawnStrength: number;
  draftStrength: number;
  showCaptions: boolean;
  showHerbs: boolean;
  showHaymitchAndBed: boolean;
  showRoom: boolean;
  showWindow: boolean;
  showSunbeamFx: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot10StageHandle = Stage25DHandle;

/**
 * Shot 10 — Abernathy House Morning Interior (00:45 - 00:50 · 60 fps):
 * Warm morning interior dolly as 16-year-old Haymitch wakes on his birthday,
 * tosses back a patched quilt, stretches, and laces his leather boots fast
 * while dawn light pours through crooked paned glass onto early miners outside.
 */
export const HaymitchShot10Stage = forwardRef<HaymitchShot10StageHandle, HaymitchShot10StageProps>(
  (
    {
      phaseMode,
      playbackTick,
      dawnStrength,
      draftStrength,
      showCaptions,
      showHerbs,
      showHaymitchAndBed,
      showRoom,
      showWindow,
      showSunbeamFx,
      animate,
      silhouetteMode = false,
      grainEnabled = true,
      grainIntensity = 0.32,
      idPrefix,
      className = "",
    },
    ref
  ) => {
    const skyRef = useRef<HdriSkyCanvasHandle | null>(null);
    const shaderRef = useRef<SotrShaderCanvasHandle | null>(null);
    const liveFrame = useShotPlayback60(
      playbackTick,
      SHOT10_TOTAL_TICKS,
      REEL_SHOT_DURATIONS_MS.shot10 / 1000,
      animate && phaseMode === "auto"
    );

    const activeFrame = animate && phaseMode === "auto" ? liveFrame : playbackTick;
    const frame = shot10Controller.computeFrame(
      activeFrame,
      phaseMode,
      dawnStrength,
      draftStrength
    );

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot10-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 10 Abernathy bedroom birthday morning at ${frame.globalTimeSec.toFixed(2)}s — ${frame.phaseLabel}`}
        foregroundLabel="16-year-old dark-curly-haired Haymitch waking on his birthday, tossing back a patched quilt, and lacing leather boots in warm dawn sunlight while early miners trudge past outside"
        skyLayer={
          <HdriSkyCanvas
            ref={skyRef}
            preset="golden-afternoon"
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
              {/* Layer 4: Exterior misty Seam alley & rigged miners behind window cutout */}
              {showWindow && (
                <g transform={shot10Controller.toSvgTransform(frame.windowPlane)}>
                  <Shot10SeamWindow
                    idPrefix={`${idPrefix}-win`}
                    frame={frame}
                    silhouetteMode={silhouetteMode}
                  />
                </g>
              )}

              {/* Layer 3: Peeling timber walls, floorboards, rag rug, shelf & chipped washbasin */}
              <g transform={shot10Controller.toSvgTransform(frame.roomPlane)}>
                <Shot10BedroomBackdrop
                  idPrefix={`${idPrefix}-room`}
                  frame={frame}
                  showRoom={showRoom}
                />
              </g>
            </g>
          </>
        }
        shaderLayer={
          showSunbeamFx ? (
            <SotrShaderCanvas
              ref={shaderRef}
              testId="shot10-shader-canvas"
              fragmentShader={SHOT10_SUNBEAM_FRAG}
              uniforms={{
                uDawn: frame.dawnPulse,
                uDraft: draftStrength,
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
                <stop offset="0%" stopColor="#07080D" stopOpacity="0" />
                <stop offset="100%" stopColor="#07080D" stopOpacity="0.90" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-top-scrim`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#07080D" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#07080D" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Layer 2: Patched quilt bed, rigged 16yo Haymitch & laced leather boots */}
            {showHaymitchAndBed && (
              <g transform={shot10Controller.toSvgTransform(frame.heroPlane)}>
                <Shot10HaymitchAndBed
                  idPrefix={`${idPrefix}-hero`}
                  frame={frame}
                  silhouetteMode={silhouetteMode}
                />
              </g>
            )}

            {/* Layer 1: Swaying foreground dried herbs & golden floating dust motes */}
            <g transform={shot10Controller.toSvgTransform(frame.fgPlane)}>
              <Shot10ForegroundHerbs frame={frame} showHerbs={showHerbs} />
            </g>

            {showCaptions && (
              <g pointerEvents="none" data-testid="shot10-caption-overlay">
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
                  {`Shot 10 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT10_START_SEC + SHOT10_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT10_TOTAL_TICKS} (${SHOT10_FPS}fps) · ${frame.phaseLabel}`}
                </text>
                <text
                  x="343"
                  y="362"
                  textAnchor="middle"
                  fill="#F7F2E8"
                  fontSize="12.0"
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

HaymitchShot10Stage.displayName = "HaymitchShot10Stage";
