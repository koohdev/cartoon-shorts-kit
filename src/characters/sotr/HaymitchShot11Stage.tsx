import React, { forwardRef, useRef } from "react";
import {
  SHOT11_DURATION_SEC,
  SHOT11_FPS,
  SHOT11_START_SEC,
  SHOT11_TOTAL_TICKS,
  shot11Controller,
  type Shot11PhaseId,
} from "../../logic/sotrShot11State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { SHOT11_HEARTH_FRAG } from "../../shaders/sotrShot11Glsl";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { Shot11FamilyAndTable } from "./Shot11FamilyAndTable";
import { Shot11KitchenBackdrop } from "./Shot11KitchenBackdrop";
import { SotrShaderCanvas, type SotrShaderCanvasHandle } from "./SotrShaderCanvas";

export interface HaymitchShot11StageProps {
  phaseMode: Shot11PhaseId;
  playbackTick: number;
  fireIntensity: number;
  steamIntensity: number;
  showCaptions: boolean;
  showMugsCutlery: boolean;
  showFamilyCast: boolean;
  showHearthAndPot: boolean;
  showWindowAndLaundry: boolean;
  showHearthFx: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot11StageHandle = Stage25DHandle;

/**
 * Shot 11 — Abernathy Family Seam Kitchen (00:50 - 00:55 · 60 fps):
 * 5-layer composite 2.5D tracking shot:
 *   Layer 0: Golden-afternoon HDRI sky glowing behind the paned kitchen window
 *   Layer 1: Wooden plank kitchen, brick hearth, steaming cast-iron pot, hanging skillets,
 *            laced curtains, neighbor Seam clapboard shacks & fluttering laundry line
 *   Layer 2: Custom GLSL crackling hearth fire, rising chimney sparks, curling oat steam & morning shaft
 *   Layer 3: Universal 2.5D CharacterRig cast — Ma stirring oats / wiping flour, laughing
 *            Haymitch ruffling Sid's hair, hopping 10-year-old Sid waving a golden birthday biscuit,
 *            scarred oak table, steaming tin mugs & wooden cutlery
 *   Layer 4: Analog cinema film grain & optional backlit silhouettes
 */
export const HaymitchShot11Stage = forwardRef<HaymitchShot11StageHandle, HaymitchShot11StageProps>(
  (
    {
      phaseMode,
      playbackTick,
      fireIntensity,
      steamIntensity,
      showCaptions,
      showMugsCutlery,
      showFamilyCast,
      showHearthAndPot,
      showWindowAndLaundry,
      showHearthFx,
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
      SHOT11_TOTAL_TICKS,
      SHOT11_DURATION_SEC,
      animate && phaseMode === "auto",
      true
    );

    const activeTick = animate && phaseMode === "auto" ? liveFrame : playbackTick;
    const frame = shot11Controller.computeFrame(
      activeTick,
      phaseMode,
      fireIntensity,
      steamIntensity
    );

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot11-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 11 Abernathy Seam kitchen at ${frame.globalTimeSec.toFixed(2)}s — ${frame.phaseLabel}`}
        foregroundLabel="Ma Abernathy stirring steaming oats over a brick hearth, ten-year-old Sid hopping around the scarred oak table waving a birthday biscuit at laughing dark-curly-haired Haymitch"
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
              <g transform={shot11Controller.toSvgTransform(frame.roomPlane)}>
                <Shot11KitchenBackdrop
                  idPrefix={`${idPrefix}-back`}
                  frame={frame}
                  showHearthAndPot={showHearthAndPot}
                  showWindowAndLaundry={showWindowAndLaundry}
                />
              </g>
            </g>
          </>
        }
        shaderLayer={
          showHearthFx ? (
            <SotrShaderCanvas
              ref={shaderRef}
              testId="shot11-shader-canvas"
              fragmentShader={SHOT11_HEARTH_FRAG}
              uniforms={{
                uFire: fireIntensity,
                uSteam: steamIntensity,
                uFlicker: frame.fireFlicker,
                uSilhouette: silhouetteMode ? 1.0 : 0.0,
                uCamTx: frame.roomPlane.tx,
                uCamTy: frame.roomPlane.ty,
                uCamScale: frame.roomPlane.scale,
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

            <g transform={shot11Controller.toSvgTransform(frame.heroPlane)}>
              <Shot11FamilyAndTable
                idPrefix={`${idPrefix}-fg`}
                frame={frame}
                showFamilyCast={showFamilyCast}
                showMugsCutlery={showMugsCutlery}
                silhouetteMode={silhouetteMode}
              />
            </g>

            {showCaptions && (
              <g pointerEvents="none" data-testid="shot11-caption-overlay">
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
                  {`Shot 11 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT11_START_SEC + SHOT11_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT11_TOTAL_TICKS} (${SHOT11_FPS}fps) · ${frame.phaseLabel}`}
                </text>
                <text
                  x="343"
                  y="362"
                  textAnchor="middle"
                  fill="#F7F2E8"
                  fontSize="11.6"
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

HaymitchShot11Stage.displayName = "HaymitchShot11Stage";
