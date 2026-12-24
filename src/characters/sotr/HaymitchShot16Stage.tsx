import React, { forwardRef, useRef } from "react";
import {
  SHOT16_DURATION_SEC,
  SHOT16_FPS,
  SHOT16_START_SEC,
  SHOT16_TOTAL_TICKS,
  shot16Controller,
  type Shot16PhaseId,
} from "../../logic/sotrShot16State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { SHOT16_GOLDEN_PORCH_FRAG } from "../../shaders/sotrShot16Glsl";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { Shot16BandAndNeighbors } from "./Shot16BandAndNeighbors";
import { Shot16CoveyHouseBackdrop } from "./Shot16CoveyHouseBackdrop";
import { SotrShaderCanvas, type SotrShaderCanvasHandle } from "./SotrShaderCanvas";

export interface HaymitchShot16StageProps {
  phaseMode: Shot16PhaseId;
  playbackTick: number;
  sunbeamIntensity: number;
  rhythmSpeed: number;
  showCaptions: boolean;
  showBandAndLenore: boolean;
  showNeighbors: boolean;
  showRibbonsAndFg: boolean;
  showPorchClutter: boolean;
  showGoldenFx: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot16StageHandle = Stage25DHandle;

/**
 * Shot 16 — Covey Wooden Porch (01:15 - 01:20 · 60 fps):
 * 5-layer composite 2.5D golden-hour tracking shot:
 *   Layer 0: Procedural golden-afternoon HDRI sky
 *   Layer 1: 2.5D Covey house with receding gable, painted teal shutters, flower boxes,
 *            lit cozy windows, rocking chair, rain barrel, crates, lantern & wildflowers
 *   Layer 2: Custom GLSL slanted golden-hour sunbeams, lantern bloom & drifting pollen
 *   Layer 3: Lenore Dove pumping red accordion, Covey cousins strumming guitars,
 *            smiling clapping neighbors & foreground fluttering ribbons/dandelions
 *   Layer 4: Analog cinema film grain & backlit silhouette mode support
 */
export const HaymitchShot16Stage = forwardRef<HaymitchShot16StageHandle, HaymitchShot16StageProps>(
  (
    {
      phaseMode,
      playbackTick,
      sunbeamIntensity,
      rhythmSpeed,
      showCaptions,
      showBandAndLenore,
      showNeighbors,
      showRibbonsAndFg,
      showPorchClutter,
      showGoldenFx,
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
      SHOT16_TOTAL_TICKS,
      SHOT16_DURATION_SEC,
      animate && phaseMode === "auto",
      true
    );

    const activeTick = animate && phaseMode === "auto" ? liveFrame : playbackTick;
    const frame = shot16Controller.computeFrame(
      activeTick,
      phaseMode,
      sunbeamIntensity,
      rhythmSpeed
    );

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot16-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 16 Covey wooden porch at ${frame.globalTimeSec.toFixed(2)}s — ${frame.phaseLabel}`}
        foregroundLabel="Lenore Dove in her emerald-indigo patchwork dress pumping a red accordion while Covey cousins strum guitars and neighbors clap around wildflowers"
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
              <g transform={shot16Controller.toSvgTransform(frame.housePlane)}>
                <Shot16CoveyHouseBackdrop
                  idPrefix={`${idPrefix}-back`}
                  frame={frame}
                  showPorchClutter={showPorchClutter}
                />
              </g>
            </g>
          </>
        }
        shaderLayer={
          showGoldenFx ? (
            <SotrShaderCanvas
              ref={shaderRef}
              testId="shot16-shader-canvas"
              fragmentShader={SHOT16_GOLDEN_PORCH_FRAG}
              uniforms={{
                uSunbeam: sunbeamIntensity,
                uLantern: frame.lanternGlow,
                uSilhouette: silhouetteMode ? 1.0 : 0.0,
                uCamTx: frame.housePlane.tx,
                uCamTy: frame.housePlane.ty,
                uCamScale: frame.housePlane.scale,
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
                <stop offset="0%" stopColor="#120C06" stopOpacity="0" />
                <stop offset="100%" stopColor="#120C06" stopOpacity="0.88" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-top-scrim`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#120C06" stopOpacity="0.68" />
                <stop offset="100%" stopColor="#120C06" stopOpacity="0" />
              </linearGradient>
            </defs>

            <g transform={shot16Controller.toSvgTransform(frame.heroPlane)}>
              <Shot16BandAndNeighbors
                idPrefix={`${idPrefix}-fg`}
                frame={frame}
                showBandAndLenore={showBandAndLenore}
                showNeighbors={showNeighbors}
                showRibbonsAndFg={showRibbonsAndFg}
                silhouetteMode={silhouetteMode}
              />
            </g>

            {showCaptions && (
              <g pointerEvents="none" data-testid="shot16-caption-overlay">
                <rect x="0" y="0" width="686" height="44" fill={`url(#${idPrefix}-top-scrim)`} />
                <rect x="0" y="312" width="686" height="74" fill={`url(#${idPrefix}-caption-scrim)`} />
                <text
                  x="20"
                  y="23"
                  fill="#FFE08C"
                  fontSize="8.8"
                  fontWeight="700"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="0.45"
                >
                  {`Shot 16 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT16_START_SEC + SHOT16_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT16_TOTAL_TICKS} (${SHOT16_FPS}fps) · ${frame.phaseLabel}`}
                </text>
                <text
                  x="343"
                  y="350"
                  textAnchor="middle"
                  fill="#FAF5EB"
                  fontSize="10.2"
                  fontWeight="600"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                >
                  Lenore Dove belonged to a musical group called the Covey. She wore bright
                </text>
                <text
                  x="343"
                  y="364"
                  textAnchor="middle"
                  fill="#FAF5EB"
                  fontSize="10.2"
                  fontWeight="600"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                >
                  patchwork dresses, played music, and spoke out against the Capitol.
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

HaymitchShot16Stage.displayName = "HaymitchShot16Stage";
