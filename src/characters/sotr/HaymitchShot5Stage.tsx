import React, { forwardRef, useRef } from "react";
import {
  SHOT5_DURATION_SEC,
  SHOT5_FPS,
  SHOT5_START_SEC,
  SHOT5_TOTAL_TICKS,
  shot5Controller,
  type Shot5PhaseId,
} from "../../logic/sotrShot5State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { SHOT5_FX_FRAG } from "../../shaders/sotrGlsl";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { Shot5ArchiveBackdrop } from "./Shot5ArchiveBackdrop";
import { Shot5DrawerAndHands } from "./Shot5DrawerAndHands";
import { SotrShaderCanvas, type SotrShaderCanvasHandle } from "./SotrShaderCanvas";

export interface HaymitchShot5StageProps {
  phaseMode: Shot5PhaseId;
  playbackTick: number;
  sunbeamIntensity: number;
  drawerDepth: number;
  showCaptions: boolean;
  showHands: boolean;
  showWaxFlakes: boolean;
  showAirships: boolean;
  showDustMotes: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot5StageHandle = Stage25DHandle;

/**
 * Shot 5 — Grand Dark Capitol Archive Room & Brass Vault Drawer "L" (00:20 - 00:25 · 60 fps)
 * Tight dramatic 2.5D dolly-in as white-gloved hands slide open drawer "L", crack the crimson
 * wax seal scattering flakes onto mahogany, and draw out the yellowing Quarter Quell decree.
 */
export const HaymitchShot5Stage = forwardRef<HaymitchShot5StageHandle, HaymitchShot5StageProps>(
  (
    {
      phaseMode,
      playbackTick,
      sunbeamIntensity,
      drawerDepth,
      showCaptions,
      showHands,
      showWaxFlakes,
      showAirships,
      showDustMotes,
      animate,
      silhouetteMode = false,
      grainEnabled = true,
      grainIntensity = 0.4,
      idPrefix,
      className = "",
    },
    ref
  ) => {
    const skyRef = useRef<HdriSkyCanvasHandle | null>(null);
    const shaderRef = useRef<SotrShaderCanvasHandle | null>(null);
    const liveFrame = useShotPlayback60(
      playbackTick,
      SHOT5_TOTAL_TICKS,
      SHOT5_DURATION_SEC,
      animate && phaseMode === "auto"
    );

    const activeFrame = animate && phaseMode === "auto" ? liveFrame : playbackTick;
    const frame = shot5Controller.computeFrame(
      activeFrame,
      phaseMode,
      sunbeamIntensity,
      drawerDepth
    );

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot5-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 5 Capitol Archive room at ${frame.globalTimeSec.toFixed(2)}s — ${frame.phaseLabel}`}
        foregroundLabel="White-gloved hands sliding open brass vault drawer L and breaking a crimson wax seal on a yellowing Quarter Quell envelope"
        skyLayer={
          <HdriSkyCanvas
            ref={skyRef}
            preset="golden-afternoon"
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
              <g transform={shot5Controller.toSvgTransform(frame.midPlane)}>
                <Shot5ArchiveBackdrop
                  idPrefix={`${idPrefix}-arch`}
                  frame={frame}
                  showAirships={showAirships}
                />
              </g>
            </g>
          </>
        }
        shaderLayer={
          <SotrShaderCanvas
            ref={shaderRef}
            testId="shot5-shader-canvas"
            fragmentShader={SHOT5_FX_FRAG}
            uniforms={{
              uSunbeam: sunbeamIntensity,
              uLightShift: frame.lightShift,
            }}
            animate={animate}
            className="absolute inset-0 z-[2] h-full w-full pointer-events-none"
          />
        }
        foregroundContent={
          <>
            <defs>
              <linearGradient id={`${idPrefix}-caption-scrim`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#07050A" stopOpacity="0" />
                <stop offset="100%" stopColor="#07050A" stopOpacity="0.9" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-top-scrim`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#07050A" stopOpacity="0.78" />
                <stop offset="100%" stopColor="#07050A" stopOpacity="0" />
              </linearGradient>
            </defs>

            <g transform={shot5Controller.toSvgTransform(frame.heroPlane)}>
              <Shot5DrawerAndHands
                idPrefix={`${idPrefix}-fg`}
                frame={frame}
                showHands={showHands}
                showWaxFlakes={showWaxFlakes}
                showDustMotes={showDustMotes}
              />
            </g>

            {/* Rich cinematic dark Capitol archive vignette */}
            <rect
              width="686"
              height="386"
              fill="none"
              stroke="#050307"
              strokeWidth="28"
              opacity="0.54"
              pointerEvents="none"
            />

            {showCaptions && (
              <g pointerEvents="none" data-testid="shot5-caption-overlay">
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
                  {`Shot 5 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT5_START_SEC + SHOT5_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT5_TOTAL_TICKS} (${SHOT5_FPS}fps) · ${frame.phaseLabel}`}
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

HaymitchShot5Stage.displayName = "HaymitchShot5Stage";
