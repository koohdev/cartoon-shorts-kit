import React, { forwardRef, useRef } from "react";
import {
  SHOT1_DURATION_SEC,
  SHOT1_FPS,
  SHOT1_TOTAL_TICKS,
  computeShot1State,
  planeTransformCss,
  type HaymitchCameraPhase,
} from "../../logic/haymitchShot1State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import {
  CompositeStage25D,
  SilhouetteFilterDef,
  type Stage25DHandle,
} from "../../stage";
import { HaymitchLadderHero } from "./HaymitchLadderHero";
import { SubABackdrop } from "./SubABackdrop";
import { SubADefs } from "./SubADefs";
import { SubAForeground } from "./SubAForeground";
import { SubAPropsBack } from "./SubAPropsBack";
import { SubAShaderCanvas, type SubAShaderCanvasHandle } from "./SubAShaderCanvas";
import { SubABlastAndWaterGlow, SubATankShell } from "./SubATankAndPipes";

export interface HaymitchShot1StageProps {
  cameraPhase: HaymitchCameraPhase;
  playbackTick: number;
  blastIntensity: number;
  waterIntensity: number;
  showCaptions: boolean;
  showDebris: boolean;
  showBatMutts: boolean;
  showCables: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot1StageHandle = Stage25DHandle;

/**
 * Shot 1 — Sub-A Tunnel Detonation (00:00 - 00:05 · 50th Hunger Games / Sunrise on the Reaping)
 * 5-plane 2.5D multi-layer composite stage:
 *   Layer 0/1 (Backdrop SVG): Concrete vaulted arches, seepage cracks, signage, swinging caged bulbs,
 *                             bat mutts, tool locker, chemical drums, flooded trench & riveted water tank
 *   Layer 2 (Three.js GLSL):  Volumetric orange blast glow, shockwave rings, roaring cyan water mist, smoke & embers
 *   Layer 3 (Foreground SVG): Incandescent tank core, pressurized water plume, snapping cables,
 *                             iron escape ladder, Hero Young Haymitch clinging with fireproof cloak & axe,
 *                             flying sheared iron bolts, orange spark streaks & white spray droplets
 *   Layer 4 (Film Grain):     Analog stepped ~10fps cinema grain overlay
 */
export const HaymitchShot1Stage = forwardRef<
  HaymitchShot1StageHandle,
  HaymitchShot1StageProps
>(
  (
    {
      cameraPhase,
      playbackTick,
      blastIntensity,
      waterIntensity,
      showCaptions,
      showDebris,
      showBatMutts,
      showCables,
      animate,
      silhouetteMode = false,
      grainEnabled = true,
      grainIntensity = 0.44,
      idPrefix,
      className = "",
    },
    ref
  ) => {
    const shaderRef = useRef<SubAShaderCanvasHandle | null>(null);
    const liveFrame = useShotPlayback60(
      playbackTick,
      SHOT1_TOTAL_TICKS,
      SHOT1_DURATION_SEC,
      animate && cameraPhase === "auto"
    );

    const activeTick = animate && cameraPhase === "auto" ? liveFrame : playbackTick;
    const frame = computeShot1State(
      activeTick,
      cameraPhase,
      blastIntensity,
      waterIntensity
    );

    const flashOverlayOpacity =
      frame.tick === 2 || frame.tick === 3
        ? Math.min(0.42, (frame.blastFlash - 0.5) * 0.48)
        : 0;

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot1-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 1 Sub-A tunnel explosion at ${frame.timeSec.toFixed(1)}s — ${frame.phaseLabel}`}
        foregroundLabel="Young Haymitch Abernathy clinging to the Sub-A iron escape ladder during the exploding water tank blast"
        captureShaderCanvas={() => shaderRef.current?.captureCanvas() ?? null}
        useShaderInPngExport
        backdropContent={
          <>
            <SubADefs idPrefix={`${idPrefix}-back`} blastFlash={frame.blastFlash} />
            <defs>
              <SilhouetteFilterDef id={`${idPrefix}-back-sil`} preset="architecture" />
            </defs>
            <g filter={silhouetteMode ? `url(#${idPrefix}-back-sil)` : undefined}>
              <g transform={planeTransformCss(frame.bgPlane)}>
                <SubABackdrop
                  idPrefix={`${idPrefix}-back`}
                  frame={frame}
                  showBatMutts={showBatMutts}
                  animate={animate}
                />
                <SubAPropsBack idPrefix={`${idPrefix}-back`} frame={frame} />
              </g>
              <g transform={planeTransformCss(frame.tankPlane)}>
                <SubATankShell
                  idPrefix={`${idPrefix}-back`}
                  frame={frame}
                  showCables={showCables}
                />
              </g>
            </g>
          </>
        }
        shaderLayer={
          <SubAShaderCanvas
            ref={shaderRef}
            animate={animate}
            blastIntensity={blastIntensity}
            waterIntensity={waterIntensity}
            blastFlash={frame.blastFlash}
            progress={frame.progress}
            className="absolute inset-0 z-10 h-full w-full"
          />
        }
        foregroundContent={
          <>
            <SubADefs idPrefix={`${idPrefix}-fg`} blastFlash={frame.blastFlash} />
            <defs>
              <SilhouetteFilterDef id={`${idPrefix}-fg-arch-sil`} preset="props" />
              <SilhouetteFilterDef
                id={`${idPrefix}-fg-hero-sil`}
                preset="character"
                rimColor="#FFB84D"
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

            {/* Self-luminous tank core, pressurized water jet, arcs & swinging cables */}
            <g transform={planeTransformCss(frame.tankPlane)}>
              <SubABlastAndWaterGlow
                idPrefix={`${idPrefix}-fg`}
                frame={frame}
                showCables={showCables}
              />
            </g>

            {/* Hero Young Haymitch strapped to the wet riveted iron escape ladder */}
            <g transform={planeTransformCss(frame.heroPlane)}>
              <HaymitchLadderHero
                idPrefix={`${idPrefix}-fg`}
                frame={frame}
                silhouetteMode={silhouetteMode}
              />
            </g>

            {/* Foreground silhouette framing, flying iron bolts, spark streaks & spray droplets */}
            <g transform={planeTransformCss(frame.fgPlane)}>
              <SubAForeground
                idPrefix={`${idPrefix}-fg`}
                frame={frame}
                showDebris={showDebris}
              />
            </g>

            {/* Brief peak detonation flare */}
            {flashOverlayOpacity > 0 && (
              <rect
                width="686"
                height="386"
                fill="#FFF1C2"
                opacity={flashOverlayOpacity.toFixed(3)}
                pointerEvents="none"
              />
            )}

            {/* Subtle cinematic widescreen vignette */}
            <rect
              width="686"
              height="386"
              fill="none"
              stroke="#05070D"
              strokeWidth="22"
              opacity="0.42"
              pointerEvents="none"
            />

            {/* Optional Shot 1 Story Captions & 5.0s Timeline Hairline */}
            {showCaptions && (
              <g pointerEvents="none" data-testid="shot1-caption-overlay">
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
                  opacity="0.96"
                >
                  {`Shot 1 · Sub-A Tunnel · ${frame.timeSec.toFixed(2)}s / ${SHOT1_DURATION_SEC.toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT1_TOTAL_TICKS} (${SHOT1_FPS}fps) · ${frame.phaseLabel}`}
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
                {/* Crisp 5.0s playback progress bar */}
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

HaymitchShot1Stage.displayName = "HaymitchShot1Stage";
