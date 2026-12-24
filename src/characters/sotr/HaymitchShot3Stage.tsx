import React, { forwardRef, useRef } from "react";
import {
  SHOT3_DURATION_SEC,
  SHOT3_FPS,
  SHOT3_START_SEC,
  SHOT3_TOTAL_TICKS,
  shot3Controller,
  type Shot3PhaseId,
} from "../../logic/sotrShot3State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { SHOT3_FX_FRAG } from "../../shaders/sotrGlsl";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { Shot3HaymitchOlder } from "./Shot3HaymitchOlder";
import { Shot3KitchenBackdrop } from "./Shot3KitchenBackdrop";
import { SotrShaderCanvas, type SotrShaderCanvasHandle } from "./SotrShaderCanvas";

export interface HaymitchShot3StageProps {
  phaseMode: Shot3PhaseId;
  playbackTick: number;
  rainIntensity: number;
  lampWarmth: number;
  showCaptions: boolean;
  showBottles: boolean;
  showFlint: boolean;
  showWindowRain: boolean;
  showShelves: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot3StageHandle = Stage25DHandle;

/**
 * Shot 3 — Victors' Village Kitchen (00:10 - 00:15 · 50th Hunger Games)
 * 5-layer composite 2.5D stage:
 *   Layer 0: Stormy District 12 HDRI sky visible behind paned window
 *   Layer 1: Peeling wallpaper, wainscoting, crooked shelves (reused Camp props), swaying pines, mine lights
 *   Layer 2: Custom GLSL window rain streaks, beaded glass drops, cool spill & flickering warm lamp halo
 *   Layer 3: Older grizzled dark-haired Haymitch pouring liquor, tapping brass flint striker, cluttered bottles
 *   Layer 4: Analog cinema film grain & moody vignette
 */
export const HaymitchShot3Stage = forwardRef<HaymitchShot3StageHandle, HaymitchShot3StageProps>(
  (
    {
      phaseMode,
      playbackTick,
      rainIntensity,
      lampWarmth,
      showCaptions,
      showBottles,
      showFlint,
      showWindowRain,
      showShelves,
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
      SHOT3_TOTAL_TICKS,
      SHOT3_DURATION_SEC,
      animate && phaseMode === "auto"
    );

    const activeTick = animate && phaseMode === "auto" ? liveFrame : playbackTick;
    const frame = shot3Controller.computeFrame(activeTick, phaseMode, rainIntensity, lampWarmth);

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot3-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 3 Victors' Village kitchen at ${frame.globalTimeSec.toFixed(1)}s — ${frame.phaseLabel}`}
        foregroundLabel="Older dark-haired Haymitch pouring clear white liquor beside a rain-streaked window while tapping his brass flint striker"
        skyLayer={
          <HdriSkyCanvas
            ref={skyRef}
            preset="alpine-afternoon"
            showClouds
            animate={animate}
            silhouetteMode
            className="absolute inset-0 z-0 h-full w-full"
          />
        }
        captureSkyCanvas={() => skyRef.current?.captureCanvas() ?? null}
        captureShaderCanvas={() => shaderRef.current?.captureCanvas() ?? null}
        shaderBehindBackdrop
        useShaderInPngExport
        backdropContent={
          <>
            <defs>
              <SilhouetteFilterDef id={`${idPrefix}-back-sil`} preset="architecture" />
            </defs>
            <g filter={silhouetteMode ? `url(#${idPrefix}-back-sil)` : undefined}>
              <g transform={shot3Controller.toSvgTransform(frame.roomPlane)}>
                <Shot3KitchenBackdrop
                  idPrefix={`${idPrefix}-back`}
                  frame={frame}
                  showShelves={showShelves}
                />
              </g>
            </g>
          </>
        }
        shaderLayer={
          <SotrShaderCanvas
            ref={shaderRef}
            testId="shot3-shader-canvas"
            fragmentShader={SHOT3_FX_FRAG}
            uniforms={{
              uRain: rainIntensity,
              uLampWarmth: lampWarmth,
              uLampFlicker: frame.lampFlicker,
              uShowRain: showWindowRain ? 1.0 : 0.0,
            }}
            animate={animate}
            className="absolute inset-0 z-[2] h-full w-full"
          />
        }
        foregroundContent={
          <>
            <defs>
              <SilhouetteFilterDef
                id={`${idPrefix}-hero-sil`}
                preset="character"
                rimColor="#FFD28A"
                rimOpacity={0.85}
                rimRadius={1.35}
              />
              <radialGradient id={`${idPrefix}-lamp-halo`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFF0B8" stopOpacity={(0.46 * Math.min(1.4, lampWarmth * frame.lampFlicker)).toFixed(2)} />
                <stop offset="35%" stopColor="#FFA43B" stopOpacity={(0.24 * Math.min(1.4, lampWarmth * frame.lampFlicker)).toFixed(2)} />
                <stop offset="100%" stopColor="#D96218" stopOpacity="0" />
              </radialGradient>
              <radialGradient id={`${idPrefix}-win-spill`} cx="22%" cy="46%" r="55%">
                <stop offset="0%" stopColor="#6BB4E6" stopOpacity={showWindowRain ? "0.18" : "0.10"} />
                <stop offset="100%" stopColor="#264C70" stopOpacity="0" />
              </radialGradient>
              <linearGradient id={`${idPrefix}-caption-scrim`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#070A12" stopOpacity="0" />
                <stop offset="100%" stopColor="#070A12" stopOpacity="0.88" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-top-scrim`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#070A12" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#070A12" stopOpacity="0" />
              </linearGradient>
            </defs>

            <g transform={shot3Controller.toSvgTransform(frame.heroPlane)}>
              {/* Subtle cool blue daylight spill coming IN through window onto oak table & Haymitch's shoulder */}
              <rect x="0" y="0" width="686" height="386" fill={`url(#${idPrefix}-win-spill)`} pointerEvents="none" />
              <Shot3HaymitchOlder
                idPrefix={`${idPrefix}-fg`}
                frame={frame}
                showBottles={showBottles}
                showFlint={showFlint}
                silhouetteMode={silhouetteMode}
              />
              {/* Warm flickering volumetric oil lamp halo & floating lamplit dust motes */}
              <circle cx="558" cy="252" r="142" fill={`url(#${idPrefix}-lamp-halo)`} pointerEvents="none" />
              <g pointerEvents="none">
                {[
                  [472, 198], [504, 152], [536, 186], [588, 174], [612, 224],
                  [448, 246], [524, 218], [296, 168], [268, 214],
                ].map(([dx, dy], idx) => (
                  <circle
                    key={idx}
                    cx={dx + Math.sin(frame.progress * Math.PI * 3.5 + idx) * 6}
                    cy={dy - ((frame.progress * 54 + idx * 9) % 24)}
                    r={idx % 3 === 0 ? 1.5 : 1.0}
                    fill={idx >= 7 ? "#A8DCFF" : "#FFE69E"}
                    opacity={idx >= 7 ? "0.42" : "0.52"}
                  />
                ))}
              </g>
            </g>

            {/* Moody interior widescreen vignette */}
            <rect
              width="686"
              height="386"
              fill="none"
              stroke="#05070D"
              strokeWidth="26"
              opacity="0.48"
              pointerEvents="none"
            />

            {showCaptions && (
              <g pointerEvents="none" data-testid="shot3-caption-overlay">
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
                  {`Shot 3 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT3_START_SEC + SHOT3_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT3_TOTAL_TICKS} (${SHOT3_FPS}fps) · ${frame.phaseLabel}`}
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

HaymitchShot3Stage.displayName = "HaymitchShot3Stage";
