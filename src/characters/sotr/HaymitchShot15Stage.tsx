import React, { forwardRef, useRef } from "react";
import {
  SHOT15_DURATION_SEC,
  SHOT15_FPS,
  SHOT15_START_SEC,
  SHOT15_TOTAL_TICKS,
  shot15Controller,
  type Shot15PhaseId,
} from "../../logic/sotrShot15State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { SHOT15_MEADOW_SUNLIGHT_FRAG } from "../../shaders/sotrShot15Glsl";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { Shot15CoupleAndGeese } from "./Shot15CoupleAndGeese";
import { Shot15ForegroundMeadow } from "./Shot15ForegroundMeadow";
import { Shot15MeadowBackdrop } from "./Shot15MeadowBackdrop";
import { SotrShaderCanvas, type SotrShaderCanvasHandle } from "./SotrShaderCanvas";

export interface HaymitchShot15StageProps {
  phaseMode: Shot15PhaseId;
  playbackTick: number;
  sunlightIntensity: number;
  breezeStrength: number;
  showCaptions: boolean;
  showCouple: boolean;
  showWillowsAndHills: boolean;
  showGeese: boolean;
  showWildflowers: boolean;
  showSunbeamFx: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot15StageHandle = Stage25DHandle;

/**
 * Shot 15 — Golden-Hour Wildflower Meadow with Haymitch & Lenore Dove (01:10 - 01:15 · 60 fps):
 * Bright golden-hour parallax glide across a lush wildflower meadow outside District 12
 * with true 2.5D hillside houses, gnarled weeping willows, honking white geese, and
 * young Haymitch spinning laughing Lenore Dove hand-in-hand.
 */
export const HaymitchShot15Stage = forwardRef<HaymitchShot15StageHandle, HaymitchShot15StageProps>(
  (
    {
      phaseMode,
      playbackTick,
      sunlightIntensity,
      breezeStrength,
      showCaptions,
      showCouple,
      showWillowsAndHills,
      showGeese,
      showWildflowers,
      showSunbeamFx,
      animate,
      silhouetteMode = false,
      grainEnabled = true,
      grainIntensity = 0.28,
      idPrefix,
      className = "",
    },
    ref
  ) => {
    const skyRef = useRef<HdriSkyCanvasHandle | null>(null);
    const shaderRef = useRef<SotrShaderCanvasHandle | null>(null);
    const liveFrame = useShotPlayback60(
      playbackTick,
      SHOT15_TOTAL_TICKS,
      SHOT15_DURATION_SEC,
      animate && phaseMode === "auto",
      true
    );

    const activeTick = animate && phaseMode === "auto" ? liveFrame : playbackTick;
    const frame = shot15Controller.computeFrame(
      activeTick,
      phaseMode,
      sunlightIntensity,
      breezeStrength
    );

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot15-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 15 golden-hour meadow at ${frame.globalTimeSec.toFixed(2)}s — ${frame.phaseLabel}`}
        foregroundLabel="Smiling young Haymitch gripping Lenore Dove's hand beneath gnarled willow trees while white geese honk across clover and wild daisies"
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
              <g transform={shot15Controller.toSvgTransform(frame.willowPlane)}>
                <Shot15MeadowBackdrop
                  idPrefix={`${idPrefix}-bg`}
                  frame={frame}
                  showWillowsAndHills={showWillowsAndHills}
                />
              </g>
            </g>
          </>
        }
        shaderLayer={
          showSunbeamFx ? (
            <SotrShaderCanvas
              ref={shaderRef}
              testId="shot15-shader-canvas"
              fragmentShader={SHOT15_MEADOW_SUNLIGHT_FRAG}
              uniforms={{
                uSun: frame.sunGlowPulse,
                uBreeze: breezeStrength,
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
                <stop offset="0%" stopColor="#0C1009" stopOpacity="0" />
                <stop offset="100%" stopColor="#0C1009" stopOpacity="0.88" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-top-scrim`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0C1009" stopOpacity="0.68" />
                <stop offset="100%" stopColor="#0C1009" stopOpacity="0" />
              </linearGradient>
            </defs>

            <g transform={shot15Controller.toSvgTransform(frame.heroPlane)}>
              <Shot15CoupleAndGeese
                idPrefix={`${idPrefix}-hero`}
                frame={frame}
                showCouple={showCouple}
                showGeese={showGeese}
                silhouetteMode={silhouetteMode}
              />
            </g>

            <g transform={shot15Controller.toSvgTransform(frame.fgPlane)}>
              <Shot15ForegroundMeadow frame={frame} showWildflowers={showWildflowers} />
            </g>

            {showCaptions && (
              <g pointerEvents="none" data-testid="shot15-caption-overlay">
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
                  {`Shot 15 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT15_START_SEC + SHOT15_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT15_TOTAL_TICKS} (${SHOT15_FPS}fps) · ${frame.phaseLabel}`}
                </text>
                <text
                  x="343"
                  y="362"
                  textAnchor="middle"
                  fill="#F7F2E8"
                  fontSize="11.0"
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

HaymitchShot15Stage.displayName = "HaymitchShot15Stage";
