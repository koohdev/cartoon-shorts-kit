import React, { forwardRef, useRef } from "react";
import {
  SHOT13_DURATION_SEC,
  SHOT13_FPS,
  SHOT13_START_SEC,
  SHOT13_TOTAL_TICKS,
  shot13Controller,
  type Shot13PhaseId,
} from "../../logic/sotrShot13State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { SHOT13_STILL_FRAG } from "../../shaders/sotrShot13Glsl";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { Shot13CastAndFg } from "./Shot13CastAndFg";
import { Shot13ShedBackdrop } from "./Shot13ShedBackdrop";
import { SotrShaderCanvas, type SotrShaderCanvasHandle } from "./SotrShaderCanvas";

export interface HaymitchShot13StageProps {
  phaseMode: Shot13PhaseId;
  playbackTick: number;
  steamDensity: number;
  lanternWarmth: number;
  showCaptions: boolean;
  showCastAndSatchel: boolean;
  showStillAndBarrels: boolean;
  showAlleyAndMiners: boolean;
  showForegroundWeeds: boolean;
  showStillShaderFx: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot13StageHandle = Stage25DHandle;

/**
 * Shot 13 — Hattie Meeny's Hidden District 12 Liquor Back-Shed (01:00 - 01:05 · 60 fps):
 * 5-layer composite 2.5D tracking shot:
 *   Layer 0: Cool alpine-afternoon HDRI sky glowing behind dusty paned window & ajar side door
 *   Layer 1: True 5-plane perspective timber shed, evenodd cutouts revealing 2.5D Seam neighbor
 *            houses & passing rigged miners, 2.5D brick firebox copper still & oak barrels
 *   Layer 2: Custom GLSL curling fbm() coil steam, amber firebox spill, lantern halos,
 *            diagonal window sunbeam with cone-gated dust motes & alley mist
 *   Layer 3: Swinging lanterns, rigged Hattie Meeny corking jugs, reused Young Haymitch
 *            packing & bolting with full boot stride, 2.5D workbench & mossy stone steps
 *   Layer 4: Analog cinema film grain & optional backlit silhouettes
 */
export const HaymitchShot13Stage = forwardRef<HaymitchShot13StageHandle, HaymitchShot13StageProps>(
  (
    {
      phaseMode,
      playbackTick,
      steamDensity,
      lanternWarmth,
      showCaptions,
      showCastAndSatchel,
      showStillAndBarrels,
      showAlleyAndMiners,
      showForegroundWeeds,
      showStillShaderFx,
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
      SHOT13_TOTAL_TICKS,
      SHOT13_DURATION_SEC,
      animate && phaseMode === "auto",
      true
    );

    const activeTick = animate && phaseMode === "auto" ? liveFrame : playbackTick;
    const frame = shot13Controller.computeFrame(
      activeTick,
      phaseMode,
      steamDensity,
      lanternWarmth
    );

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot13-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 13 Hattie Meeny's District 12 liquor back-shed at ${frame.globalTimeSec.toFixed(2)}s — ${frame.phaseLabel}`}
        foregroundLabel="Hattie Meeny corking clear glass moonshine jugs beside a steaming copper still while young Haymitch packs a heavy burlap satchel and slips out the side door"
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
              <g transform={shot13Controller.toSvgTransform(frame.shedPlane)}>
                <Shot13ShedBackdrop
                  idPrefix={`${idPrefix}-back`}
                  frame={frame}
                  showStillAndBarrels={showStillAndBarrels}
                  showAlleyAndMiners={showAlleyAndMiners}
                />
              </g>
            </g>
          </>
        }
        shaderLayer={
          showStillShaderFx ? (
            <SotrShaderCanvas
              ref={shaderRef}
              testId="shot13-shader-canvas"
              fragmentShader={SHOT13_STILL_FRAG}
              uniforms={{
                uSteam: steamDensity,
                uLantern: lanternWarmth,
                uFire: frame.fireFlicker,
                uSilhouette: silhouetteMode ? 1.0 : 0.0,
                uCamTx: frame.shedPlane.tx,
                uCamTy: frame.shedPlane.ty,
                uCamScale: frame.shedPlane.scale,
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
                <stop offset="0%" stopColor="#090706" stopOpacity="0" />
                <stop offset="100%" stopColor="#090706" stopOpacity="0.88" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-top-scrim`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#090706" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#090706" stopOpacity="0" />
              </linearGradient>
            </defs>

            <g transform={shot13Controller.toSvgTransform(frame.heroPlane)}>
              <Shot13CastAndFg
                idPrefix={`${idPrefix}-fg`}
                frame={frame}
                showCastAndSatchel={showCastAndSatchel}
                showForegroundWeeds={showForegroundWeeds}
                silhouetteMode={silhouetteMode}
              />
            </g>

            {showCaptions && (
              <g pointerEvents="none" data-testid="shot13-caption-overlay">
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
                  {`Shot 13 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT13_START_SEC + SHOT13_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT13_TOTAL_TICKS} (${SHOT13_FPS}fps) · ${frame.phaseLabel}`}
                </text>
                <text
                  x="343"
                  y="362"
                  textAnchor="middle"
                  fill="#F7F2E8"
                  fontSize="10.8"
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

HaymitchShot13Stage.displayName = "HaymitchShot13Stage";
