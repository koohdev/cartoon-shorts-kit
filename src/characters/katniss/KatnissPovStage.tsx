import React, { forwardRef, useEffect, useRef, useState } from "react";
import {
  CLOCK_MOODS,
  DEFAULT_CLOCK_BACKGROUND_LAYERS,
  type ClockCameraMode,
  type ClockHazardMode,
  type ClockMoodId,
} from "../../logic/clockState";
import { type ClockExtraObjectId } from "../../logic/clockLandmarks";
import {
  KATNISS_ACT_MAP,
  KATNISS_ACT_ORDER,
  getNextKatnissAct,
  type KatnissActId,
} from "../../logic/katnissState";
import { type CampLandmarkId } from "../../logic/studioState";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import { ClockBackdrop } from "../clock/ClockBackdrop";
import { ClockCornucopia } from "../clock/ClockCornucopia";
import { ClockDefs } from "../clock/ClockDefs";
import { ClockInteriorBackdrop } from "../clock/ClockInteriorBackdrop";
import { ClockInteriorRoom } from "../clock/ClockInteriorRoom";
import { ClockPropsBack, ClockPropsFront } from "../clock/ClockProps";
import { ClockShaderCanvas, type ClockShaderCanvasHandle } from "../clock/ClockShaderCanvas";
import {
  ClockTributePovBackdrop,
  ClockTributePovForeground,
} from "../clock/ClockTributePov";
import { KatnissCountdownAct, KatnissSwimAct } from "./KatnissArenaActs";
import { KatnissBangleAct, KatnissBloodbathAct } from "./KatnissRoomActs";
import { KatnissTubeAct } from "./KatnissTubeAct";

export interface KatnissPovStageProps {
  act: KatnissActId;
  autoPlay: boolean;
  showCaptions: boolean;
  showLightningTree: boolean;
  mood: ClockMoodId;
  katnissVariant: string;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  onAdvanceAct?: (nextAct: KatnissActId) => void;
  onSelectLandmark?: (id: CampLandmarkId) => void;
  className?: string;
}

export type KatnissPovStageHandle = Stage25DHandle;

/**
 * Multi-Layer 2.5D Story Stage — Katniss Everdeen POV (75th Hunger Games / Catching Fire):
 * Plays through the canonical 5-act entrance & Cornucopia sequence:
 *   1. Launch Tube Ascent -> 2. 60-Second Pedestal Countdown -> 3. Saltwater Swim & Dash ->
 *   4. Inside the Room: Bow Grab & Finnick's Gold Bangle -> 5. Holding Off the Careers.
 */
export const KatnissPovStage = forwardRef<KatnissPovStageHandle, KatnissPovStageProps>(
  (
    {
      act,
      autoPlay,
      showCaptions,
      showLightningTree,
      mood,
      katnissVariant,
      animate,
      silhouetteMode = false,
      grainEnabled = true,
      grainIntensity = 0.42,
      idPrefix,
      onAdvanceAct,
      onSelectLandmark,
      className = "",
    },
    ref
  ) => {
    const skyCanvasRef = useRef<HdriSkyCanvasHandle | null>(null);
    const shaderCanvasRef = useRef<ClockShaderCanvasHandle | null>(null);
    const [tick, setTick] = useState(0);

    // Reset stepped stop-motion counter whenever the active story act changes
    useEffect(() => {
      setTick(0);
    }, [act]);

    // Stepped stop-motion clock matching the rest of Doomstyle Studio
    useEffect(() => {
      if (!animate) return;
      const timer = window.setInterval(() => {
        setTick((t) => t + 1);
      }, 185);
      return () => window.clearInterval(timer);
    }, [animate]);

    // Auto-advance sequentially through all 5 story acts when autoPlay is enabled
    useEffect(() => {
      if (!autoPlay || !animate || !onAdvanceAct) return;
      const limit = KATNISS_ACT_MAP[act].durationTicks;
      if (tick >= limit) {
        onAdvanceAct(getNextKatnissAct(act));
      }
    }, [act, animate, autoPlay, onAdvanceAct, tick]);

    const palette = CLOCK_MOODS[mood];
    const actMeta = KATNISS_ACT_MAP[act];
    const isTube = act === "tube";
    const isCountdown = act === "countdown";
    const isSwim = act === "swim";
    const isBangle = act === "bangle";
    const isBloodbath = act === "bloodbath";
    const isInterior = isBangle || isBloodbath;

    const cameraMode: ClockCameraMode = isCountdown
      ? "tribute"
      : isInterior
        ? "interior"
        : "cornucopia";
    const hazardMode: ClockHazardMode = isBloodbath ? "lightning" : "tidal";
    const hazardIntensity = isBloodbath ? 0.92 : isSwim ? 0.55 : 0.36;
    const mistIntensity = isTube ? 0 : 0.48;

    const useLiveHdriSky = !isTube && Boolean(palette.hdriPreset);
    const useShaderCanvas = !isTube;

    const enabledObjects: Partial<Record<ClockExtraObjectId, boolean>> = {
      clock_forcefield: true,
      clock_lightning_tree: showLightningTree,
      clock_tribute_pedestals: true,
      clock_weapon_rack: !isInterior,
      clock_supply_crates: !isInterior,
      clock_wire_coil: !isInterior,
      clock_bow_quiver: false,
      clock_spile_tap: false,
      clock_beacon_flare: false,
      clock_raft_debris: false,
    };

    const selectLandmark = onSelectLandmark
      ? (id: CampLandmarkId) => onSelectLandmark(id)
      : undefined;

    const actIndex = KATNISS_ACT_ORDER.indexOf(act);
    const actProgress = Math.min(1, tick / Math.max(1, actMeta.durationTicks));

    return (
      <CompositeStage25D
        ref={ref}
        testId="katniss-pov-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel={`Katniss POV Act ${actMeta.step}: ${actMeta.title}`}
        foregroundLabel="Katniss Everdeen story choreography, Cornucopia chamber, and 75th Hunger Games cast"
        skyLayer={
          useLiveHdriSky && palette.hdriPreset ? (
            <HdriSkyCanvas
              ref={skyCanvasRef}
              preset={palette.hdriPreset}
              showClouds
              animate={animate}
              silhouetteMode={silhouetteMode}
              className="absolute inset-0 z-0 h-full w-full"
            />
          ) : undefined
        }
        captureSkyCanvas={
          useLiveHdriSky ? () => skyCanvasRef.current?.captureCanvas() ?? null : undefined
        }
        captureShaderCanvas={
          useShaderCanvas ? () => shaderCanvasRef.current?.captureCanvas() ?? null : undefined
        }
        useShaderInPngExport={useShaderCanvas}
        backdropContent={
          <>
            <ClockDefs
              idPrefix={`${idPrefix}-back`}
              mood={palette}
              hazardMode={hazardMode}
              hazardIntensity={hazardIntensity}
            />
            {silhouetteMode && (
              <defs>
                <SilhouetteFilterDef id={`${idPrefix}-back-sil`} preset="architecture" />
              </defs>
            )}
            <g filter={silhouetteMode ? `url(#${idPrefix}-back-sil)` : undefined}>
              {isTube && <rect width="686" height="386" fill="#0B0F18" />}
              {isCountdown && (
                <ClockTributePovBackdrop
                  idPrefix={`${idPrefix}-back`}
                  mood={palette}
                  hazardMode={hazardMode}
                  clockHour={12}
                  useLiveHdriSky={useLiveHdriSky}
                  backgroundLayers={DEFAULT_CLOCK_BACKGROUND_LAYERS}
                  enabledObjects={enabledObjects}
                  animate={animate}
                  onSelectLandmark={selectLandmark}
                />
              )}
              {isSwim && (
                <ClockBackdrop
                  idPrefix={`${idPrefix}-back`}
                  mood={palette}
                  hazardMode={hazardMode}
                  clockHour={12}
                  useLiveHdriSky={useLiveHdriSky}
                  backgroundLayers={DEFAULT_CLOCK_BACKGROUND_LAYERS}
                  enabledObjects={enabledObjects}
                  animate={animate}
                  onSelectLandmark={selectLandmark}
                />
              )}
              {isInterior && (
                <ClockInteriorBackdrop
                  idPrefix={`${idPrefix}-back`}
                  mood={palette}
                  hazardMode={hazardMode}
                  clockHour={12}
                  useLiveHdriSky={useLiveHdriSky}
                  backgroundLayers={DEFAULT_CLOCK_BACKGROUND_LAYERS}
                  enabledObjects={enabledObjects}
                  animate={animate}
                  onSelectLandmark={selectLandmark}
                />
              )}
            </g>
          </>
        }
        shaderLayer={
          useShaderCanvas ? (
            <ClockShaderCanvas
              ref={shaderCanvasRef}
              animate={animate}
              cameraMode={cameraMode}
              hazardMode={hazardMode}
              hazardIntensity={hazardIntensity}
              mistIntensity={mistIntensity}
              clockHour={12}
              showLightningTree={showLightningTree}
              className="absolute inset-0 z-10 h-full w-full"
            />
          ) : undefined
        }
        foregroundContent={
          <>
            <ClockDefs
              idPrefix={`${idPrefix}-front`}
              mood={palette}
              hazardMode={hazardMode}
              hazardIntensity={hazardIntensity}
            />
            {silhouetteMode && (
              <defs>
                <SilhouetteFilterDef id={`${idPrefix}-front-sil`} preset="props" />
              </defs>
            )}

            {isTube && (
              <KatnissTubeAct
                idPrefix={`${idPrefix}-tube`}
                mood={palette}
                katnissVariant={katnissVariant}
                tick={tick}
                animate={animate}
                silhouetteMode={silhouetteMode}
              />
            )}

            {isCountdown && (
              <>
                <g filter={silhouetteMode ? `url(#${idPrefix}-front-sil)` : undefined}>
                  <ClockTributePovForeground
                    mood={palette}
                    enabledObjects={enabledObjects}
                    animate={animate}
                    onSelectLandmark={selectLandmark}
                  />
                </g>
                <KatnissCountdownAct
                  idPrefix={`${idPrefix}-cd`}
                  mood={palette}
                  katnissVariant={katnissVariant}
                  tick={tick}
                  animate={animate}
                  silhouetteMode={silhouetteMode}
                />
              </>
            )}

            {isSwim && (
              <>
                <g filter={silhouetteMode ? `url(#${idPrefix}-front-sil)` : undefined}>
                  <ClockCornucopia
                    idPrefix={`${idPrefix}-front`}
                    mood={palette}
                    onSelectLandmark={selectLandmark}
                  />
                  <ClockPropsBack
                    idPrefix={`${idPrefix}-front`}
                    mood={palette}
                    enabledObjects={enabledObjects}
                    animate={animate}
                    onSelectLandmark={selectLandmark}
                  />
                </g>
                <KatnissSwimAct
                  idPrefix={`${idPrefix}-swim`}
                  mood={palette}
                  katnissVariant={katnissVariant}
                  tick={tick}
                  animate={animate}
                  silhouetteMode={silhouetteMode}
                />
                <g filter={silhouetteMode ? `url(#${idPrefix}-front-sil)` : undefined}>
                  <ClockPropsFront
                    idPrefix={`${idPrefix}-front`}
                    mood={palette}
                    enabledObjects={enabledObjects}
                    animate={animate}
                    onSelectLandmark={selectLandmark}
                  />
                </g>
              </>
            )}

            {isInterior && (
              <>
                <g filter={silhouetteMode ? `url(#${idPrefix}-front-sil)` : undefined}>
                  <ClockInteriorRoom
                    idPrefix={`${idPrefix}-front`}
                    mood={palette}
                    enabledObjects={enabledObjects}
                    animate={animate}
                    onSelectLandmark={selectLandmark}
                  />
                </g>
                {isBangle ? (
                  <KatnissBangleAct
                    idPrefix={`${idPrefix}-bangle`}
                    katnissVariant={katnissVariant}
                    tick={tick}
                    animate={animate}
                    silhouetteMode={silhouetteMode}
                  />
                ) : (
                  <KatnissBloodbathAct
                    idPrefix={`${idPrefix}-bloodbath`}
                    katnissVariant={katnissVariant}
                    tick={tick}
                    animate={animate}
                    silhouetteMode={silhouetteMode}
                  />
                )}
              </>
            )}

            {/* Optional Cinematic Story Captions & 5-Act Progress Bar */}
            {showCaptions && (
              <g pointerEvents="none" data-testid="katniss-caption-overlay">
                <rect
                  x="12"
                  y="10"
                  width="216"
                  height="22"
                  rx="4"
                  fill="#0B0F1A"
                  fillOpacity="0.72"
                  stroke="#F5B942"
                  strokeOpacity="0.4"
                  strokeWidth="0.9"
                />
                <text
                  x="22"
                  y="24.5"
                  fill="#F5D37A"
                  fontSize="9.5"
                  fontWeight="700"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="0.5"
                >
                  {`ACT ${actMeta.step}/5 · ${actMeta.title.toUpperCase()}`}
                </text>

                {/* Bottom widescreen subtitle strip */}
                <rect
                  x="12"
                  y="354"
                  width="662"
                  height="24"
                  rx="4"
                  fill="#090D17"
                  fillOpacity="0.78"
                />
                <text
                  x="343"
                  y="368.5"
                  textAnchor="middle"
                  fill="#F4EFE4"
                  fontSize="9.4"
                  fontWeight="500"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                >
                  {actMeta.caption}
                </text>

                {/* 5-segment act progress indicator */}
                {KATNISS_ACT_ORDER.map((id, idx) => {
                  const segW = 124;
                  const segX = 20 + idx * 130;
                  const fillW =
                    idx < actIndex ? segW : idx === actIndex ? Math.round(segW * actProgress) : 0;
                  return (
                    <g key={id}>
                      <rect
                        x={segX}
                        y="374"
                        width={segW}
                        height="2.2"
                        rx="1.1"
                        fill="#FFFFFF"
                        fillOpacity="0.16"
                      />
                      {fillW > 0 && (
                        <rect
                          x={segX}
                          y="374"
                          width={fillW}
                          height="2.2"
                          rx="1.1"
                          fill="#F5B942"
                        />
                      )}
                    </g>
                  );
                })}
              </g>
            )}
          </>
        }
      />
    );
  }
);

KatnissPovStage.displayName = "KatnissPovStage";
