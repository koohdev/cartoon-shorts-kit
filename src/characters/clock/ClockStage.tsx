import React, { forwardRef, useRef } from "react";
import {
  CLOCK_MOODS,
  DEFAULT_CLOCK_BACKGROUND_LAYERS,
  type ClockBackgroundLayers,
  type ClockCameraMode,
  type ClockCastLayout,
  type ClockHazardMode,
  type ClockMoodId,
} from "../../logic/clockState";
import { type ClockExtraObjectId } from "../../logic/clockLandmarks";
import { type CampLandmarkId, type TravelerPoseId } from "../../logic/studioState";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import {
  type CharacterAnimAction,
  type CharacterHeldPropId,
  type CharacterId,
} from "../system";
import { ClockAerialView } from "./ClockAerialView";
import { ClockBackdrop } from "./ClockBackdrop";
import { ClockCastLayer } from "./ClockCastLayer";
import { ClockCornucopia } from "./ClockCornucopia";
import { ClockDefs } from "./ClockDefs";
import { ClockInteriorBackdrop } from "./ClockInteriorBackdrop";
import { ClockInteriorRoom } from "./ClockInteriorRoom";
import { ClockPropsBack, ClockPropsFront } from "./ClockProps";
import { ClockShaderCanvas, type ClockShaderCanvasHandle } from "./ClockShaderCanvas";
import {
  ClockTributePovBackdrop,
  ClockTributePovForeground,
} from "./ClockTributePov";

export interface ClockStageProps {
  mood: ClockMoodId;
  cameraMode: ClockCameraMode;
  hazardMode: ClockHazardMode;
  clockHour: number;
  hazardIntensity: number;
  mistIntensity: number;
  castLayout: ClockCastLayout;
  leftCharacter: CharacterId;
  rightCharacter: CharacterId;
  soloCharacter: CharacterId;
  variants: Record<CharacterId, string>;
  pose: TravelerPoseId;
  animAction: CharacterAnimAction;
  heldProp?: CharacterHeldPropId;
  roomScramble?: boolean;
  backgroundLayers?: ClockBackgroundLayers;
  enabledObjects?: Partial<Record<ClockExtraObjectId, boolean>>;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  onSelectLandmark?: (id: CampLandmarkId) => void;
  className?: string;
}

export type ClockStageHandle = Stage25DHandle;

/**
 * Multi-Layer 2.5D Composite Stage for The Clock (75th Hunger Games Arena, 686x386):
 * - Supports 4 camera POVs: Cornucopia plaza, Tribute Pedestal POV, Inside Cornucopia Room, and Aerial Dial
 * - Layer 0: Live HDRI Sky (daylight/golden moods for ground-level & interior POVs)
 * - Layer 1: Tropical Jungle Canopy, Saltwater Lagoon, 12 Basalt Spokes & 24 Pedestals
 * - Layer 2: Live GLSL Shader Canvas (Water shimmer, Mist, Lightning, Poison Fog, Blood Rain, Tidal)
 * - Layer 3: Brutalist Cornucopia / Chamber Interior, 10 Arena Props & optional Characters (can be hidden)
 * - Layer 4: Analog Film Grain Overlay
 */
export const ClockStage = forwardRef<ClockStageHandle, ClockStageProps>(
  (
    {
      mood,
      cameraMode,
      hazardMode,
      clockHour,
      hazardIntensity,
      mistIntensity,
      castLayout,
      leftCharacter,
      rightCharacter,
      soloCharacter,
      variants,
      pose,
      animAction,
      heldProp = "none",
      roomScramble = true,
      backgroundLayers = DEFAULT_CLOCK_BACKGROUND_LAYERS,
      enabledObjects,
      animate,
      silhouetteMode = false,
      grainEnabled = true,
      grainIntensity = 0.42,
      idPrefix,
      onSelectLandmark,
      className = "",
    },
    ref
  ) => {
    const skyCanvasRef = useRef<HdriSkyCanvasHandle | null>(null);
    const shaderCanvasRef = useRef<ClockShaderCanvasHandle | null>(null);

    const palette = CLOCK_MOODS[mood];
    const isAerial = cameraMode === "aerial";
    const isTribute = cameraMode === "tribute";
    const isInterior = cameraMode === "interior";
    const showLightningTree = enabledObjects?.clock_lightning_tree !== false;
    const useLiveHdriSky =
      !isAerial && Boolean(palette.hdriPreset && backgroundLayers.hdriSky);
    const useShaderCanvas = hazardIntensity > 0.02 || mistIntensity > 0.02;

    const selectLandmark = onSelectLandmark
      ? (id: CampLandmarkId) => onSelectLandmark(id)
      : undefined;

    const castProps = {
      cameraMode,
      castLayout,
      leftCharacter,
      rightCharacter,
      soloCharacter,
      variants,
      pose,
      animAction,
      heldProp,
      roomScramble,
      animate,
      silhouetteMode,
      idPrefix,
      onSelectLandmark,
    };

    return (
      <CompositeStage25D
        ref={ref}
        testId="clock-arena-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel="The Clock 75th Hunger Games Arena with 12-spoke saltwater lagoon, lush tropical jungle canopy, and brutalist Cornucopia"
        foregroundLabel="Volcanic Cornucopia island, interior survival chamber, props, and characters"
        skyLayer={
          useLiveHdriSky && palette.hdriPreset ? (
            <HdriSkyCanvas
              ref={skyCanvasRef}
              preset={palette.hdriPreset}
              showClouds={backgroundLayers.mist}
              animate={animate}
              silhouetteMode={silhouetteMode}
              className="absolute inset-0 z-0 h-full w-full"
            />
          ) : undefined
        }
        captureSkyCanvas={
          useLiveHdriSky ? () => skyCanvasRef.current?.captureCanvas() ?? null : undefined
        }
        captureShaderCanvas={() => shaderCanvasRef.current?.captureCanvas() ?? null}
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
              {isAerial ? (
                <ClockAerialView
                  idPrefix={`${idPrefix}-back`}
                  mood={palette}
                  clockHour={clockHour}
                  backgroundLayers={backgroundLayers}
                  enabledObjects={enabledObjects}
                  animate={animate}
                  onSelectLandmark={selectLandmark}
                />
              ) : isTribute ? (
                <ClockTributePovBackdrop
                  idPrefix={`${idPrefix}-back`}
                  mood={palette}
                  hazardMode={hazardMode}
                  clockHour={clockHour}
                  useLiveHdriSky={useLiveHdriSky}
                  backgroundLayers={backgroundLayers}
                  enabledObjects={enabledObjects}
                  animate={animate}
                  onSelectLandmark={selectLandmark}
                />
              ) : isInterior ? (
                <ClockInteriorBackdrop
                  idPrefix={`${idPrefix}-back`}
                  mood={palette}
                  hazardMode={hazardMode}
                  clockHour={clockHour}
                  useLiveHdriSky={useLiveHdriSky}
                  backgroundLayers={backgroundLayers}
                  enabledObjects={enabledObjects}
                  animate={animate}
                  onSelectLandmark={selectLandmark}
                />
              ) : (
                <ClockBackdrop
                  idPrefix={`${idPrefix}-back`}
                  mood={palette}
                  hazardMode={hazardMode}
                  clockHour={clockHour}
                  useLiveHdriSky={useLiveHdriSky}
                  backgroundLayers={backgroundLayers}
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
              clockHour={clockHour}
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

            {isTribute && (
              <>
                <ClockCastLayer {...castProps} />
                <g filter={silhouetteMode ? `url(#${idPrefix}-front-sil)` : undefined}>
                  <ClockTributePovForeground
                    idPrefix={`${idPrefix}-front`}
                    mood={palette}
                    hazardMode={hazardMode}
                    clockHour={clockHour}
                    backgroundLayers={backgroundLayers}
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
                <ClockCastLayer {...castProps} />
              </>
            )}

            {!isAerial && !isTribute && !isInterior && (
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

                <ClockCastLayer {...castProps} />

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
          </>
        }
      />
    );
  }
);

ClockStage.displayName = "ClockStage";
