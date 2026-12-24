import React, { forwardRef, useRef } from "react";
import {
  SHOT12_DURATION_SEC,
  SHOT12_FPS,
  SHOT12_START_SEC,
  SHOT12_TOTAL_TICKS,
  shot12Controller,
  type Shot12PhaseId,
} from "../../logic/sotrShot12State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { SHOT12_MINE_FIRE_FRAG } from "../../shaders/sotrShot12Glsl";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { Shot12MineBackdrop } from "./Shot12MineBackdrop";
import { Shot12MinersAndFg } from "./Shot12MinersAndFg";
import { SotrShaderCanvas, type SotrShaderCanvasHandle } from "./SotrShaderCanvas";

export interface HaymitchShot12StageProps {
  phaseMode: Shot12PhaseId;
  playbackTick: number;
  fireIntensity: number;
  smokeDensity: number;
  showCaptions: boolean;
  showRescueMiners: boolean;
  showWheelAndBell: boolean;
  showSootSplinters: boolean;
  showUphillFamilies: boolean;
  showMineFireFx: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot12StageHandle = Stage25DHandle;

/**
 * Shot 12 — Coal Mine Fire Flashback (00:55 - 01:00 · 60 fps):
 * 5-layer composite 2.5D flashback cut at District 12 Shaft 4:
 *   Layer 0: HDRI sky heavily overcast by storm/smoke veil
 *   Layer 1: Dark Appalachian ridge, uphill anxious Seam families, timber headframe,
 *            spinning rusted steel wheel, swinging warning bell & burning timber portal
 *   Layer 2: Camera-locked custom GLSL roaring tunnel flames, billowing black coal smoke & embers
 *   Layer 3: Universal 2.5D CharacterRig soot-covered rescue miners dragging injured teammate
 *            through fire-lit mud puddles + foreground flying burning wood splinters
 *   Layer 4: Analog cinema film grain & optional backlit silhouettes
 */
export const HaymitchShot12Stage = forwardRef<HaymitchShot12StageHandle, HaymitchShot12StageProps>(
  (
    {
      phaseMode,
      playbackTick,
      fireIntensity,
      smokeDensity,
      showCaptions,
      showRescueMiners,
      showWheelAndBell,
      showSootSplinters,
      showUphillFamilies,
      showMineFireFx,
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
      SHOT12_TOTAL_TICKS,
      SHOT12_DURATION_SEC,
      animate && phaseMode === "auto",
      true
    );

    const activeTick = animate && phaseMode === "auto" ? liveFrame : playbackTick;
    const frame = shot12Controller.computeFrame(
      activeTick,
      phaseMode,
      fireIntensity,
      smokeDensity
    );

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot12-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 12 coal mine fire flashback at ${frame.globalTimeSec.toFixed(2)}s — ${frame.phaseLabel}`}
        foregroundLabel="Coughing soot-covered miners dragging an injured teammate through mud puddles away from roaring coal mine flames as a warning bell swings wildly"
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
              <g transform={shot12Controller.toSvgTransform(frame.minePlane)}>
                <Shot12MineBackdrop
                  idPrefix={`${idPrefix}-back`}
                  frame={frame}
                  showWheelAndBell={showWheelAndBell}
                  showUphillFamilies={showUphillFamilies}
                  silhouetteMode={silhouetteMode}
                />
              </g>
            </g>
          </>
        }
        shaderLayer={
          showMineFireFx ? (
            <SotrShaderCanvas
              ref={shaderRef}
              testId="shot12-shader-canvas"
              fragmentShader={SHOT12_MINE_FIRE_FRAG}
              uniforms={{
                uFire: fireIntensity,
                uSmoke: smokeDensity,
                uSurge: frame.fireSurge,
                uSilhouette: silhouetteMode ? 1.0 : 0.0,
                uCamTx: frame.minePlane.tx,
                uCamTy: frame.minePlane.ty,
                uCamScale: frame.minePlane.scale,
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
                <stop offset="100%" stopColor="#090706" stopOpacity="0.90" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-top-scrim`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#090706" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#090706" stopOpacity="0" />
              </linearGradient>
            </defs>

            <g transform={shot12Controller.toSvgTransform(frame.heroPlane)}>
              <Shot12MinersAndFg
                idPrefix={`${idPrefix}-fg`}
                frame={frame}
                showRescueMiners={showRescueMiners}
                showSootSplinters={showSootSplinters}
                silhouetteMode={silhouetteMode}
              />
            </g>

            {showCaptions && (
              <g pointerEvents="none" data-testid="shot12-caption-overlay">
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
                  {`Shot 12 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT12_START_SEC + SHOT12_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT12_TOTAL_TICKS} (${SHOT12_FPS}fps) · ${frame.phaseLabel}`}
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

HaymitchShot12Stage.displayName = "HaymitchShot12Stage";
