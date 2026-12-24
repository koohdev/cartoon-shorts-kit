import React, { forwardRef, useRef } from "react";
import {
  SHOT2_DURATION_SEC,
  SHOT2_FPS,
  SHOT2_START_SEC,
  SHOT2_TOTAL_TICKS,
  shot2Controller,
  type Shot2CutId,
} from "../../logic/sotrShot2State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { SHOT2_FX_FRAG } from "../../shaders/sotrGlsl";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { Shot2CutForceFieldBack, Shot2CutForceFieldFront } from "./Shot2CutForceField";
import { Shot2CutFuseBack, Shot2CutFuseFront } from "./Shot2CutFuse";
import { Shot2CutSquirrelsBack, Shot2CutSquirrelsFront } from "./Shot2CutSquirrels";
import { SotrShaderCanvas, type SotrShaderCanvasHandle } from "./SotrShaderCanvas";

export interface HaymitchShot2StageProps {
  cutMode: Shot2CutId;
  playbackTick: number;
  fxIntensity: number;
  showCaptions: boolean;
  showSparks: boolean;
  showPetals: boolean;
  showSquirrels: boolean;
  showForceField: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot2StageHandle = Stage25DHandle;

/**
 * Shot 2 — 3-Cut Kinetic Flash Montage (00:05 - 00:10 · 50th Hunger Games)
 *   Cut 1: Flint sparking copper fuse on Ampert's sunflower bomb
 *   Cut 2: Dark-curly-haired Haymitch slashing golden squirrel mutts
 *   Cut 3: Spinning steel axe rebounding off blue hexagonal cliff force field
 */
export const HaymitchShot2Stage = forwardRef<HaymitchShot2StageHandle, HaymitchShot2StageProps>(
  (
    {
      cutMode,
      playbackTick,
      fxIntensity,
      showCaptions,
      showSparks,
      showPetals,
      showSquirrels,
      showForceField,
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
      SHOT2_TOTAL_TICKS,
      SHOT2_DURATION_SEC,
      animate
    );

    const activeTick = animate ? liveFrame : playbackTick;
    const frame = shot2Controller.computeFrame(activeTick, cutMode, fxIntensity);
    const cutUniform = frame.activeCut === "fuse" ? 0 : frame.activeCut === "squirrels" ? 1 : 2;
    const showHdriSky = frame.activeCut !== "fuse";

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot2-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 2 flash montage at ${frame.globalTimeSec.toFixed(1)}s — ${frame.cutLabel}`}
        foregroundLabel="Shot 2 hero action: flint spark ignition, squirrel mutt axe cleave, and cliff force field rebound"
        skyLayer={
          showHdriSky ? (
            <HdriSkyCanvas
              ref={skyRef}
              preset={frame.activeCut === "squirrels" ? "golden-afternoon" : "alpine-afternoon"}
              showClouds
              animate={animate}
              silhouetteMode={silhouetteMode}
              className="absolute inset-0 z-0 h-full w-full"
            />
          ) : undefined
        }
        captureSkyCanvas={() => (showHdriSky ? skyRef.current?.captureCanvas() ?? null : null)}
        captureShaderCanvas={() => shaderRef.current?.captureCanvas() ?? null}
        useShaderInPngExport
        backdropContent={
          <>
            <defs>
              <SilhouetteFilterDef id={`${idPrefix}-back-sil`} preset="architecture" />
            </defs>
            <g filter={silhouetteMode ? `url(#${idPrefix}-back-sil)` : undefined}>
              <g transform={shot2Controller.toSvgTransform(frame.bgPlane)}>
                {frame.activeCut === "fuse" && (
                  <Shot2CutFuseBack idPrefix={`${idPrefix}-c1`} frame={frame} />
                )}
                {frame.activeCut === "squirrels" && (
                  <Shot2CutSquirrelsBack idPrefix={`${idPrefix}-c2`} frame={frame} />
                )}
                {frame.activeCut === "forcefield" && (
                  <Shot2CutForceFieldBack idPrefix={`${idPrefix}-c3`} frame={frame} />
                )}
              </g>
            </g>
          </>
        }
        shaderLayer={
          <SotrShaderCanvas
            ref={shaderRef}
            testId="shot2-shader-canvas"
            fragmentShader={SHOT2_FX_FRAG}
            uniforms={{
              uCut: cutUniform,
              uFx: fxIntensity,
              uSpark: frame.sparkBurst,
              uFieldGlow: frame.fieldGlow,
              uImpactT: frame.fieldImpactT,
            }}
            animate={animate}
            className="absolute inset-0 z-10 h-full w-full"
          />
        }
        foregroundContent={
          <>
            <defs>
              <SilhouetteFilterDef
                id={`${idPrefix}-hero-sil`}
                preset="character"
                rimColor={frame.activeCut === "forcefield" ? "#7FE6FF" : "#FFB84D"}
                rimOpacity={0.92}
                rimRadius={1.45}
              />
              <linearGradient id={`${idPrefix}-caption-scrim`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#070A12" stopOpacity="0" />
                <stop offset="100%" stopColor="#070A12" stopOpacity="0.88" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-top-scrim`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#070A12" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#070A12" stopOpacity="0" />
              </linearGradient>
            </defs>

            <g transform={shot2Controller.toSvgTransform(frame.heroPlane)}>
              {frame.activeCut === "fuse" && (
                <Shot2CutFuseFront
                  idPrefix={idPrefix}
                  frame={frame}
                  showSparks={showSparks}
                  silhouetteMode={silhouetteMode}
                />
              )}
              {frame.activeCut === "squirrels" && (
                <Shot2CutSquirrelsFront
                  idPrefix={idPrefix}
                  frame={frame}
                  showSquirrels={showSquirrels}
                  showPetals={showPetals}
                  silhouetteMode={silhouetteMode}
                />
              )}
              {frame.activeCut === "forcefield" && (
                <Shot2CutForceFieldFront
                  idPrefix={idPrefix}
                  frame={frame}
                  showForceField={showForceField}
                  silhouetteMode={silhouetteMode}
                />
              )}
            </g>

            {/* Editorial white flash frame on kinetic cut boundaries */}
            {frame.flashCutOpacity > 0 && (
              <rect
                width="686"
                height="386"
                fill="#FFF8E2"
                opacity={frame.flashCutOpacity.toFixed(2)}
                pointerEvents="none"
              />
            )}

            {/* Cinematic vignette */}
            <rect
              width="686"
              height="386"
              fill="none"
              stroke="#05070D"
              strokeWidth="20"
              opacity="0.38"
              pointerEvents="none"
            />

            {showCaptions && (
              <g pointerEvents="none" data-testid="shot2-caption-overlay">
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
                  {`Shot 2 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT2_START_SEC + SHOT2_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT2_TOTAL_TICKS} (${SHOT2_FPS}fps) · ${frame.cutLabel}`}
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

HaymitchShot2Stage.displayName = "HaymitchShot2Stage";
