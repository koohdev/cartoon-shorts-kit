import React, { forwardRef, useRef } from "react";
import {
  SHOT21_DURATION_SEC,
  SHOT21_FPS,
  SHOT21_START_SEC,
  SHOT21_TOTAL_TICKS,
  shot21Controller,
  type Shot21PhaseId,
} from "../../logic/sotrShot21State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { Shot4JusticeBuildingBack } from "./Shot4JusticeBuilding";
import { makeJusticeFrameAdapter } from "./Shot17SeamStreetBackdrop";
import { Shot20BrickShopfronts, WoodenLamppostProp } from "./props/Shot20AlleyProps";
import { MudSplashBurstProp, SnappedHempRopeProp } from "./props/Shot21To26Props";
import { Shot21ChaseLayer } from "./Shot21ChaseLayer";

export interface HaymitchShot21StageProps {
  phaseMode: Shot21PhaseId;
  playbackTick: number;
  shakeLevel: number;
  showCaptions: boolean;
  showWoodbine: boolean;
  showCrowd: boolean;
  showPeacekeepers: boolean;
  showRopeAndMud: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot21StageHandle = Stage25DHandle;

export const HaymitchShot21Stage = forwardRef<HaymitchShot21StageHandle, HaymitchShot21StageProps>(
  (
    {
      phaseMode,
      playbackTick,
      shakeLevel,
      showCaptions,
      showWoodbine,
      showCrowd,
      showPeacekeepers,
      showRopeAndMud,
      animate,
      silhouetteMode = false,
      grainEnabled = true,
      grainIntensity = 0.45,
      idPrefix,
      className = "",
    },
    ref
  ) => {
    const skyRef = useRef<HdriSkyCanvasHandle | null>(null);
    const liveFrame = useShotPlayback60(
      playbackTick,
      SHOT21_TOTAL_TICKS,
      SHOT21_DURATION_SEC,
      animate && phaseMode === "auto",
      true
    );
    const activeTick = animate && phaseMode === "auto" ? liveFrame : playbackTick;
    const frame = shot21Controller.computeFrame(activeTick, phaseMode, shakeLevel);
    const jbFrame = makeJusticeFrameAdapter(frame.localTimeSec * 0.14, frame.progress);

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot21-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 21 Woodbine runs for the side alley at ${frame.globalTimeSec.toFixed(2)}s — ${frame.phaseLabel}`}
        foregroundLabel="Woodbine vaults snapped hemp rope sprinting across muddy cobblestones past startled District 12 crowd and two Peacekeepers"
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
        backdropContent={
          <>
            <defs>
              <SilhouetteFilterDef id={`${idPrefix}-back-sil`} preset="architecture" />
              <linearGradient id={`${idPrefix}-overcast-sky`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3C4450" />
                <stop offset="56%" stopColor="#5B6370" />
                <stop offset="100%" stopColor="#2B3036" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-mud-cobble`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5E5042" />
                <stop offset="45%" stopColor="#463A2E" />
                <stop offset="100%" stopColor="#2C231C" />
              </linearGradient>
            </defs>

            <rect x="-260" y="-40" width="1240" height="320" fill={`url(#${idPrefix}-overcast-sky)`} />

            <g filter={silhouetteMode ? `url(#${idPrefix}-back-sil)` : undefined}>
              <g transform={shot21Controller.toSvgTransform(frame.backPlane)}>
                {/* Reused canonical Scene 4 Justice Building anchored far right */}
                <g transform="translate(612, 240) scale(0.84) translate(-343, -242)">
                  <Shot4JusticeBuildingBack idPrefix={`${idPrefix}-s4jb`} frame={jbFrame} />
                </g>

                {/* Weathered brick shopfronts & narrow escape side alley aligned center-left */}
                <g transform="translate(226, 0)">
                  <Shot20BrickShopfronts idPrefix={`${idPrefix}-shop`} />
                </g>

                <WoodenLamppostProp x={144} y={96} scale={0.96} />
                <WoodenLamppostProp x={452} y={98} scale={0.94} />

                {/* Muddy cobblestone street & scattered ruts */}
                <rect x="-260" y="274" width="1240" height="148" fill={`url(#${idPrefix}-mud-cobble)`} />
                {[288, 308, 330, 354].map((ry, i) => (
                  <path
                    key={ry}
                    d={`M-240 ${ry} Q${220 + i * 25} ${ry - 5 + i * 2} 940 ${ry + 3}`}
                    stroke="#241C16"
                    strokeWidth="2.0"
                    fill="none"
                    opacity="0.45"
                  />
                ))}
                {/* Cobblestone dashes */}
                {Array.from({ length: 28 }).map((_, i) => (
                  <rect
                    key={i}
                    x={-80 + (i * 34) % 860}
                    y={282 + Math.floor(i / 7) * 20}
                    width={18 + (i % 3) * 6}
                    height={7}
                    rx="2.5"
                    fill={i % 2 === 0 ? "#52463A" : "#3E342A"}
                    opacity="0.52"
                  />
                ))}
              </g>
            </g>
          </>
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

            <g transform={shot21Controller.toSvgTransform(frame.midPlane)}>
              <Shot21ChaseLayer
                idPrefix={`${idPrefix}-fg`}
                frame={frame}
                showWoodbine={showWoodbine}
                showCrowd={showCrowd}
                showPeacekeepers={showPeacekeepers}
                showRopeAndMud={showRopeAndMud}
              />
            </g>

            {showRopeAndMud && (
              <g transform={shot21Controller.toSvgTransform(frame.fgPlane)}>
                <SnappedHempRopeProp leftX={-40} rightX={740} y={310} swingDeg={frame.ropeSwingDeg} gapWidth={118} />
                <MudSplashBurstProp x={290} y={346} scale={1.15} intensity={frame.mudIntensity * 0.85} />
              </g>
            )}

            {showCaptions && (
              <g pointerEvents="none" data-testid="shot21-caption-overlay">
                <rect x="0" y="0" width="686" height="44" fill={`url(#${idPrefix}-top-scrim)`} />
                <rect x="0" y="316" width="686" height="70" fill={`url(#${idPrefix}-caption-scrim)`} />
                <text x="20" y="23" fill="#F5D37A" fontSize="8.8" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.45">
                  {`Shot 21 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT21_START_SEC + SHOT21_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT21_TOTAL_TICKS} (${SHOT21_FPS}fps) · ${frame.phaseLabel}`}
                </text>
                <text x="343" y="362" textAnchor="middle" fill="#F7F2E8" fontSize="11.0" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">
                  {frame.voText}
                </text>
                <rect x="20" y="374" width="646" height="2.4" rx="1.2" fill="#FFFFFF" fillOpacity="0.18" />
                <rect x="20" y="374" width={Math.max(8, Math.round(frame.progress * 646))} height="2.4" rx="1.2" fill="#F5B942" />
              </g>
            )}
          </>
        }
      />
    );
  }
);

HaymitchShot21Stage.displayName = "HaymitchShot21Stage";
