import React, { forwardRef, useRef } from "react";
import {
  SHOT14_DURATION_SEC,
  SHOT14_FPS,
  SHOT14_START_SEC,
  SHOT14_TOTAL_TICKS,
  shot14Controller,
  type Shot14PhaseId,
} from "../../logic/sotrShot14State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { SHOT14_ALLEY_SMOKE_FRAG } from "../../shaders/sotrShot14Glsl";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { Shot14AlleyBackdrop } from "./Shot14AlleyBackdrop";
import { Shot14TradeHero } from "./Shot14TradeHero";
import { SotrShaderCanvas, type SotrShaderCanvasHandle } from "./SotrShaderCanvas";

export interface HaymitchShot14StageProps {
  phaseMode: Shot14PhaseId;
  playbackTick: number;
  smokeDensity: number;
  lanternWarmth: number;
  showCaptions: boolean;
  showHeroes: boolean;
  showPassersby: boolean;
  showStalls: boolean;
  showClotheslines: boolean;
  showAlleyFx: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot14StageHandle = Stage25DHandle;

/**
 * Shot 14 — District 12 Back-Alley Trade (01:05 - 01:10 · 60 fps):
 * 5-layer composite 2.5D scene:
 *   Layer 0: Clear-night HDRI sky peeking between overhanging alley eaves
 *   Layer 1: 3 staggered TRUE 2.5D Seam houses, flanking perspective brick/clapboard walls,
 *            corrugated tin overhangs, RealisticMultiPaneWindows, receding cobblestone floor,
 *            swaying clotheslines, 2.5D stalls, 6 walking rigged passersby & iron lanterns
 *   Layer 2: Camera-locked custom GLSL coal-smoke haze, warm lantern blooms, light-cone
 *            dust motes & glass-clink glint flare
 *   Layer 3: Universal 2.5D CharacterRig Young Haymitch (grimacing, wiping tongue on sleeve)
 *            & Grizzled Coal Miner (grinning wide, tucking jug in coat, clapping shoulder)
 *            plus true 2.5D foreground wooden crate & oak barrel rim
 *   Layer 4: Film grain, captions & optional backlit silhouettes
 */
export const HaymitchShot14Stage = forwardRef<HaymitchShot14StageHandle, HaymitchShot14StageProps>(
  (
    {
      phaseMode,
      playbackTick,
      smokeDensity,
      lanternWarmth,
      showCaptions,
      showHeroes,
      showPassersby,
      showStalls,
      showClotheslines,
      showAlleyFx,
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
      SHOT14_TOTAL_TICKS,
      SHOT14_DURATION_SEC,
      animate && phaseMode === "auto",
      true
    );

    const activeTick = animate && phaseMode === "auto" ? liveFrame : playbackTick;
    const frame = shot14Controller.computeFrame(
      activeTick,
      phaseMode,
      smokeDensity,
      lanternWarmth
    );

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot14-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 14 District 12 smoky back-alley trade at ${frame.globalTimeSec.toFixed(2)}s — ${frame.phaseLabel}`}
        foregroundLabel="Young Haymitch trading two clinking white liquor jugs for coins with a grinning grizzled coal miner, then grimacing sharply and wiping his tongue on his sleeve"
        skyLayer={
          <HdriSkyCanvas
            ref={skyRef}
            preset="clear-night"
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
              <g transform={shot14Controller.toSvgTransform(frame.backPlane)}>
                <Shot14AlleyBackdrop
                  idPrefix={`${idPrefix}-back`}
                  frame={frame}
                  showPassersby={showPassersby}
                  showStalls={showStalls}
                  showClotheslines={showClotheslines}
                  silhouetteMode={silhouetteMode}
                />
              </g>
            </g>
          </>
        }
        shaderLayer={
          showAlleyFx ? (
            <SotrShaderCanvas
              ref={shaderRef}
              testId="shot14-shader-canvas"
              fragmentShader={SHOT14_ALLEY_SMOKE_FRAG}
              uniforms={{
                uSmoke: smokeDensity,
                uWarmth: lanternWarmth,
                uFlicker: frame.lanternFlicker,
                uClink: frame.clinkFlare,
                uSilhouette: silhouetteMode ? 1.0 : 0.0,
                uCamTx: frame.backPlane.tx,
                uCamTy: frame.backPlane.ty,
                uCamScale: frame.backPlane.scale,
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
                <stop offset="0%" stopColor="#090708" stopOpacity="0" />
                <stop offset="100%" stopColor="#090708" stopOpacity="0.90" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-top-scrim`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#090708" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#090708" stopOpacity="0" />
              </linearGradient>
            </defs>

            <g transform={shot14Controller.toSvgTransform(frame.heroPlane)}>
              <Shot14TradeHero
                idPrefix={`${idPrefix}-fg`}
                frame={frame}
                showHeroes={showHeroes}
                silhouetteMode={silhouetteMode}
              />
            </g>

            {showCaptions && (
              <g pointerEvents="none" data-testid="shot14-caption-overlay">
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
                  {`Shot 14 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT14_START_SEC + SHOT14_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT14_TOTAL_TICKS} (${SHOT14_FPS}fps) · ${frame.phaseLabel}`}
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

HaymitchShot14Stage.displayName = "HaymitchShot14Stage";
