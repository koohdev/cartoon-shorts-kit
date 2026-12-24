import React, { forwardRef, useRef } from "react";
import {
  SHOT17_DURATION_SEC,
  SHOT17_FPS,
  SHOT17_START_SEC,
  SHOT17_TOTAL_TICKS,
  shot17Controller,
  type Shot17PhaseId,
} from "../../logic/sotrShot17State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { SHOT17_OVERCAST_DUST_FRAG } from "../../shaders/sotrShot17Glsl";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { Shot17CrowdAndHeroes } from "./Shot17CrowdAndHeroes";
import { Shot17SeamStreetBackdrop } from "./Shot17SeamStreetBackdrop";
import { SotrShaderCanvas, type SotrShaderCanvasHandle } from "./SotrShaderCanvas";

export interface HaymitchShot17StageProps {
  phaseMode: Shot17PhaseId;
  playbackTick: number;
  dustIntensity: number;
  overcastDepth: number;
  showCaptions: boolean;
  showHeroes: boolean;
  showCrowd: boolean;
  showForegroundPassers: boolean;
  showStreetClutter: boolean;
  showDustFx: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot17StageHandle = Stage25DHandle;

/**
 * Shot 17 — Crowded Dusty Reaping Street (01:20 - 01:25 · 60 fps):
 * 5-layer composite 2.5D bittersweet tracking shot:
 *   Layer 0: Procedural overcast morning HDRI sky
 *   Layer 1: 2.5D perspective Seam street canyon lined with 8 clapboard houses,
 *            closed shutters, watching elders behind paned windows, Justice Building,
 *            clotheslines, streetlamps, puddles & handcart
 *   Layer 2: Custom GLSL overcast ash-sky & drifting grey road dust shader
 *   Layer 3: 56+ solemn District 12 citizens marching toward the square,
 *            Haymitch slipping a paper bag of colorful gumdrops into Lenore Dove's palm,
 *            and foreground passing shoulders/coats/bags framing the lens
 *   Layer 4: Analog cinema film grain & backlit silhouette mode support
 */
export const HaymitchShot17Stage = forwardRef<HaymitchShot17StageHandle, HaymitchShot17StageProps>(
  (
    {
      phaseMode,
      playbackTick,
      dustIntensity,
      overcastDepth,
      showCaptions,
      showHeroes,
      showCrowd,
      showForegroundPassers,
      showStreetClutter,
      showDustFx,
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
      SHOT17_TOTAL_TICKS,
      SHOT17_DURATION_SEC,
      animate && phaseMode === "auto",
      true
    );

    const activeTick = animate && phaseMode === "auto" ? liveFrame : playbackTick;
    const frame = shot17Controller.computeFrame(
      activeTick,
      phaseMode,
      dustIntensity,
      overcastDepth
    );

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot17-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 17 crowded dusty Seam street at ${frame.globalTimeSec.toFixed(2)}s — ${frame.phaseLabel}`}
        foregroundLabel="Haymitch slipping a paper bag of colorful gumdrops into Lenore Dove's palm amidst 56+ solemn District 12 citizens walking to the reaping square"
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
              <g transform={shot17Controller.toSvgTransform(frame.streetPlane)}>
                <Shot17SeamStreetBackdrop
                  idPrefix={`${idPrefix}-back`}
                  frame={frame}
                  showStreetClutter={showStreetClutter}
                />
              </g>
            </g>
          </>
        }
        shaderLayer={
          showDustFx ? (
            <SotrShaderCanvas
              ref={shaderRef}
              testId="shot17-shader-canvas"
              fragmentShader={SHOT17_OVERCAST_DUST_FRAG}
              uniforms={{
                uDust: dustIntensity,
                uOvercast: overcastDepth,
                uSilhouette: silhouetteMode ? 1.0 : 0.0,
                uCamTx: frame.streetPlane.tx,
                uCamTy: frame.streetPlane.ty,
                uCamScale: frame.streetPlane.scale,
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

            <g transform={shot17Controller.toSvgTransform(frame.heroPlane)}>
              <Shot17CrowdAndHeroes
                idPrefix={`${idPrefix}-fg`}
                frame={frame}
                showHeroes={showHeroes}
                showCrowd={showCrowd}
                showForegroundPassers={showForegroundPassers}
                silhouetteMode={silhouetteMode}
              />
            </g>

            {showCaptions && (
              <g pointerEvents="none" data-testid="shot17-caption-overlay">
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
                  {`Shot 17 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT17_START_SEC + SHOT17_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT17_TOTAL_TICKS} (${SHOT17_FPS}fps) · ${frame.phaseLabel}`}
                </text>
                <text
                  x="343"
                  y="362"
                  textAnchor="middle"
                  fill="#F7F2E8"
                  fontSize="11.2"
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

HaymitchShot17Stage.displayName = "HaymitchShot17Stage";
