import React, { forwardRef, useRef } from "react";
import {
  SHOT6_DURATION_SEC,
  SHOT6_FPS,
  SHOT6_START_SEC,
  SHOT6_TOTAL_TICKS,
  shot6Controller,
  type Shot6PhaseId,
} from "../../logic/sotrShot6State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { SHOT6_FX_FRAG } from "../../shaders/sotrGlsl";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { Shot6BroadcastBackdrop } from "./Shot6BroadcastBackdrop";
import {
  Shot6CameraCrew,
  Shot6ForegroundMicsAndFlares,
  Shot6PresidentSnowHero,
} from "./Shot6SnowAndCrew";
import { SotrShaderCanvas, type SotrShaderCanvasHandle } from "./SotrShaderCanvas";

export interface HaymitchShot6StageProps {
  phaseMode: Shot6PhaseId;
  playbackTick: number;
  flashIntensity: number;
  spotlightIntensity: number;
  showCaptions: boolean;
  showMics: boolean;
  showCrew: boolean;
  showElites: boolean;
  showFlares: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot6StageHandle = Stage25DHandle;

/**
 * Shot 6 — Capitol Live Broadcast: President Snow reads the 50th Quarter Quell card (00:25 - 00:30 · 60 fps)
 */
export const HaymitchShot6Stage = forwardRef<HaymitchShot6StageHandle, HaymitchShot6StageProps>(
  (
    {
      phaseMode,
      playbackTick,
      flashIntensity,
      spotlightIntensity,
      showCaptions,
      showMics,
      showCrew,
      showElites,
      showFlares,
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
      SHOT6_TOTAL_TICKS,
      SHOT6_DURATION_SEC,
      animate && phaseMode === "auto"
    );

    const activeFrame = animate && phaseMode === "auto" ? liveFrame : playbackTick;
    const frame = shot6Controller.computeFrame(
      activeFrame,
      phaseMode,
      flashIntensity,
      spotlightIntensity
    );

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot6-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 6 Capitol Live Broadcast at ${frame.globalTimeSec.toFixed(2)}s — ${frame.phaseLabel}`}
        foregroundLabel="Low-angle push-in on President Snow turning the stiff 50th Quarter Quell card behind a velvet podium flanked by vintage brass microphones, wheeled camera crews, and flashing bulbs"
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
              <g transform={shot6Controller.toSvgTransform(frame.bgPlane)}>
                <Shot6BroadcastBackdrop
                  idPrefix={`${idPrefix}-bg`}
                  frame={frame}
                  showElites={showElites}
                />
              </g>
            </g>
          </>
        }
        shaderLayer={
          <SotrShaderCanvas
            ref={shaderRef}
            testId="shot6-shader-canvas"
            fragmentShader={SHOT6_FX_FRAG}
            uniforms={{
              uFlash: showFlares ? frame.flashBurst : 0,
              uSpotlight: spotlightIntensity,
              uFlashIdx: frame.flashIndex,
            }}
            animate={animate}
            className="absolute inset-0 z-[2] h-full w-full pointer-events-none"
          />
        }
        foregroundContent={
          <>
            <defs>
              <linearGradient id={`${idPrefix}-caption-scrim`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#070408" stopOpacity="0" />
                <stop offset="100%" stopColor="#070408" stopOpacity="0.9" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-top-scrim`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#070408" stopOpacity="0.78" />
                <stop offset="100%" stopColor="#070408" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Layer 3: Rolling Capitol cameramen & boom rigs tracking Snow */}
            {showCrew && (
              <g transform={shot6Controller.toSvgTransform(frame.midPlane)}>
                <Shot6CameraCrew idPrefix={`${idPrefix}-cw`} frame={frame} />
              </g>
            )}

            {/* Layer 2: President Snow turning stiff decree card behind velvet podium */}
            <g transform={shot6Controller.toSvgTransform(frame.heroPlane)}>
              <Shot6PresidentSnowHero idPrefix={`${idPrefix}-hr`} frame={frame} />
            </g>

            {/* Layer 1: Foreground brass ribbon mics & incandescent flash flares */}
            <g transform={shot6Controller.toSvgTransform(frame.fgPlane)}>
              <Shot6ForegroundMicsAndFlares
                idPrefix={`${idPrefix}-fg`}
                frame={frame}
                showMics={showMics}
                showFlares={showFlares}
              />
            </g>

            {/* Grand broadcast hall vignette */}
            <rect
              width="686"
              height="386"
              fill="none"
              stroke="#060205"
              strokeWidth="26"
              opacity="0.52"
              pointerEvents="none"
            />

            {showCaptions && (
              <g pointerEvents="none" data-testid="shot6-caption-overlay">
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
                  {`Shot 6 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT6_START_SEC + SHOT6_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT6_TOTAL_TICKS} (${SHOT6_FPS}fps) · ${frame.phaseLabel}`}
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

HaymitchShot6Stage.displayName = "HaymitchShot6Stage";
