import React, { forwardRef, useRef } from "react";
import {
  SHOT20_DURATION_SEC,
  SHOT20_FPS,
  SHOT20_START_SEC,
  SHOT20_TOTAL_TICKS,
  shot20Controller,
  type Shot20PhaseId,
} from "../../logic/sotrShot20State";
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
import {
  HempRopeBarrierProp,
  Shot20BrickShopfronts,
  WoodenLamppostProp,
} from "./props/Shot20AlleyProps";
import { Shot20WhipPanBoys } from "./Shot20WhipPanBoys";

export interface HaymitchShot20StageProps {
  phaseMode: Shot20PhaseId;
  playbackTick: number;
  tensionLevel: number;
  showCaptions: boolean;
  showHeroes: boolean;
  showBoysCrowd: boolean;
  showPeacekeepers: boolean;
  showRopeBarrier: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export type HaymitchShot20StageHandle = Stage25DHandle;

export const HaymitchShot20Stage = forwardRef<HaymitchShot20StageHandle, HaymitchShot20StageProps>(
  (
    {
      phaseMode,
      playbackTick,
      tensionLevel,
      showCaptions,
      showHeroes,
      showBoysCrowd,
      showPeacekeepers,
      showRopeBarrier,
      animate,
      silhouetteMode = false,
      grainEnabled = true,
      grainIntensity = 0.44,
      idPrefix,
      className = "",
    },
    ref
  ) => {
    const skyRef = useRef<HdriSkyCanvasHandle | null>(null);
    const liveFrame = useShotPlayback60(
      playbackTick,
      SHOT20_TOTAL_TICKS,
      SHOT20_DURATION_SEC,
      animate && phaseMode === "auto",
      true
    );

    const activeTick = animate && phaseMode === "auto" ? liveFrame : playbackTick;
    const frame = shot20Controller.computeFrame(activeTick, phaseMode, tensionLevel);
    const jbFrame = makeJusticeFrameAdapter(frame.localTimeSec * 0.14, frame.progress);

    return (
      <CompositeStage25D
        ref={ref}
        testId="haymitch-shot20-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Shot 20 Wyatt Callow and Woodbine Chance whip-pan at ${frame.globalTimeSec.toFixed(2)}s — ${frame.phaseLabel}`}
        foregroundLabel="Teenage boys in roped reaping section using CharacterRig as Wyatt marches to stage steps and boys step back from isolated Woodbine"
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
                <stop offset="0%" stopColor="#3E4652" />
                <stop offset="56%" stopColor="#5C6470" />
                <stop offset="100%" stopColor="#2D3138" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-dust-ground`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6F604D" />
                <stop offset="42%" stopColor="#584B3C" />
                <stop offset="100%" stopColor="#3B3126" />
              </linearGradient>
              <filter id={`${idPrefix}-whip-blur`} x="-10%" y="0%" width="120%" height="100%">
                <feGaussianBlur
                  in="SourceGraphic"
                  stdDeviation={`${(frame.whipBlurAmount * 5.2).toFixed(2)} 0`}
                />
              </filter>
            </defs>

            {/* Full-width overcast District 12 sky unifying shopfronts & Scene 4 Justice Building */}
            <rect x="-260" y="-40" width="1240" height="320" fill={`url(#${idPrefix}-overcast-sky)`} />

            <g
              filter={
                silhouetteMode
                  ? `url(#${idPrefix}-back-sil)`
                  : frame.whipBlurAmount > 0.08
                    ? `url(#${idPrefix}-whip-blur)`
                    : undefined
              }
            >
              <g transform={shot20Controller.toSvgTransform(frame.backPlane)}>
                {/* Reused canonical Scene 4 Justice Building anchored right */}
                <g transform="translate(652, 238) scale(0.84) translate(-343, -242)">
                  <Shot4JusticeBuildingBack idPrefix={`${idPrefix}-s4jb`} frame={jbFrame} />
                </g>

                {/* Weathered brick shopfronts shifted so narrow shadowed alley frames Woodbine Chance */}
                <g transform="translate(198, 0)">
                  <Shot20BrickShopfronts idPrefix={`${idPrefix}-shop`} />
                </g>

                {/* Tall wooden lampposts framing the street line */}
                <WoodenLamppostProp x={118} y={96} scale={0.98} />
                <WoodenLamppostProp x={428} y={98} scale={0.95} />
                <WoodenLamppostProp x={604} y={102} scale={0.92} />

                {/* Dusty packed square ground */}
                <rect x="-260" y="274" width="1240" height="148" fill={`url(#${idPrefix}-dust-ground)`} />
                <path d="M-240 282 Q240 272 940 284" stroke="#7E6E58" strokeWidth="2.2" fill="none" opacity="0.45" />
                <path d="M-220 318 Q260 330 920 314" stroke="#2D241C" strokeWidth="2.0" fill="none" opacity="0.35" />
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
              <filter id={`${idPrefix}-fg-whip`} x="-10%" y="0%" width="120%" height="100%">
                <feGaussianBlur
                  in="SourceGraphic"
                  stdDeviation={`${(frame.whipBlurAmount * 6.5).toFixed(2)} 0`}
                />
              </filter>
            </defs>

            <g filter={frame.whipBlurAmount > 0.08 ? `url(#${idPrefix}-fg-whip)` : undefined}>
              <g transform={shot20Controller.toSvgTransform(frame.midPlane)}>
                <Shot20WhipPanBoys
                  idPrefix={`${idPrefix}-fg`}
                  frame={frame}
                  showHeroes={showHeroes}
                  showBoysCrowd={showBoysCrowd}
                  showPeacekeepers={showPeacekeepers}
                />
              </g>

              {showRopeBarrier && (
                <g transform={shot20Controller.toSvgTransform(frame.ropePlane)}>
                  <HempRopeBarrierProp x1={-220} x2={920} y={306} postCount={8} />
                </g>
              )}
            </g>

            {showCaptions && (
              <g pointerEvents="none" data-testid="shot20-caption-overlay">
                <rect x="0" y="0" width="686" height="44" fill={`url(#${idPrefix}-top-scrim)`} />
                <rect x="0" y="316" width="686" height="70" fill={`url(#${idPrefix}-caption-scrim)`} />
                <text x="20" y="23" fill="#F5D37A" fontSize="8.8" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.45">
                  {`Shot 20 · ${frame.globalTimeSec.toFixed(2)}s / ${(SHOT20_START_SEC + SHOT20_DURATION_SEC).toFixed(1)}s · f${frame.frameIndex + 1}/${SHOT20_TOTAL_TICKS} (${SHOT20_FPS}fps) · ${frame.phaseLabel}`}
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

HaymitchShot20Stage.displayName = "HaymitchShot20Stage";
