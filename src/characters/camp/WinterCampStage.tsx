import React, { forwardRef, useRef } from "react";
import {
  CAMP_MOODS,
  DEFAULT_CAMP_BACKGROUND_LAYERS,
  type CampBackgroundLayers,
  type CampCastLayout,
  type CampExtraObjectId,
  type CampLandmarkId,
  type CampMoodId,
  type FireStyleMode,
  type TravelerPoseId,
} from "../../logic/studioState";
import {
  CompositeStage25D,
  HdriSkyCanvas,
  SilhouetteFilterDef,
  type HdriSkyCanvasHandle,
  type Stage25DHandle,
} from "../../stage";
import {
  CharacterRig,
  CombatClashOverlay,
  type CharacterAnimAction,
  type CharacterHeldPropId,
  type CharacterId,
} from "../system";
import { CampShaderCanvas, type CampShaderCanvasHandle } from "./CampShaderCanvas";
import { WinterCampBackdrop } from "./WinterCampBackdrop";
import { WinterCampDefs } from "./WinterCampDefs";
import { WinterCampPropsBack, WinterCampPropsFront } from "./WinterCampProps";

export interface WinterCampStageProps {
  mood: CampMoodId;
  pose: TravelerPoseId;
  animAction: CharacterAnimAction;
  heldProp?: CharacterHeldPropId;
  backgroundLayers?: CampBackgroundLayers;
  castLayout: CampCastLayout;
  leftCharacter: CharacterId;
  rightCharacter: CharacterId;
  soloCharacter: CharacterId;
  variants: Record<CharacterId, string>;
  fireMode: FireStyleMode;
  fireIntensity: number;
  snowIntensity: number;
  enabledObjects?: Partial<Record<CampExtraObjectId, boolean>>;
  animate: boolean;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  onSelectLandmark?: (id: CampLandmarkId) => void;
  className?: string;
}

export type WinterCampStageHandle = Stage25DHandle;

/**
 * Multi-Layer 2.5D Doomstyle Composite Stage for Winter Camp (viewBox="0 0 686 386"):
 * - Layer 0: Live Three.js WebGL Equirectangular HDRI Afternoon / Golden Sky Dome
 * - Layer 1: Multi-Plane Alpine Backdrop SVG (Far Peaks, Clouds, Chevron Peaks, Two-Tier Forest, Tents, Caravan)
 * - Layer 2: Live Three.js GLSL Campfire, Embers & Drifting Snow Shader Canvas
 * - Layer 3: Foreground Props & Animated Characters (Walk L->R, Carry Walk, Held Props)
 * - Layer 4: Analog Film Grain Overlay
 */
export const WinterCampStage = forwardRef<WinterCampStageHandle, WinterCampStageProps>(
  (
    {
      mood,
      pose,
      animAction,
      heldProp = "none",
      backgroundLayers = DEFAULT_CAMP_BACKGROUND_LAYERS,
      castLayout,
      leftCharacter,
      rightCharacter,
      soloCharacter,
      variants,
      fireMode,
      fireIntensity,
      snowIntensity,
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
    const shaderCanvasRef = useRef<CampShaderCanvasHandle | null>(null);
    const palette = CAMP_MOODS[mood];
    const useLiveHdriSky = Boolean(palette.hdriPreset && backgroundLayers.hdriSky);
    const useShaderCanvas = fireMode !== "vector" || snowIntensity > 0.02;
    const isDuel = animAction === "duel";

    return (
      <CompositeStage25D
        ref={ref}
        testId="winter-camp-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel="Doomstyle illustrated alpine campsite with HDRI afternoon sky, layered mountains, pine forest, patched tents, crimson caravan, and tripod campfire"
        foregroundLabel="Campfire cauldron and animated characters foreground"
        skyLayer={
          useLiveHdriSky && palette.hdriPreset ? (
            <HdriSkyCanvas
              ref={skyCanvasRef}
              preset={palette.hdriPreset}
              showClouds={backgroundLayers.clouds}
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
            <WinterCampDefs
              idPrefix={`${idPrefix}-back`}
              mood={palette}
              fireIntensity={fireIntensity}
            />
            {silhouetteMode && (
              <defs>
                <SilhouetteFilterDef id={`${idPrefix}-back-sil`} preset="architecture" />
              </defs>
            )}
            <WinterCampBackdrop
              idPrefix={`${idPrefix}-back`}
              mood={palette}
              useLiveHdriSky={useLiveHdriSky}
              backgroundLayers={backgroundLayers}
              animate={animate}
              silhouetteMode={silhouetteMode}
              onSelectLandmark={onSelectLandmark}
            />
            <g filter={silhouetteMode ? `url(#${idPrefix}-back-sil)` : undefined}>
              <WinterCampPropsBack
                idPrefix={`${idPrefix}-back`}
                animate={animate}
                hideVectorFire={fireMode !== "vector"}
                fireIntensity={fireIntensity}
                enabledObjects={enabledObjects}
                onSelectLandmark={onSelectLandmark}
              />
            </g>
          </>
        }
        shaderLayer={
          useShaderCanvas ? (
            <CampShaderCanvas
              ref={shaderCanvasRef}
              animate={animate}
              fireIntensity={fireIntensity}
              snowIntensity={snowIntensity}
              fireMode={fireMode}
              className="absolute inset-0 z-10 h-full w-full"
            />
          ) : undefined
        }
        foregroundContent={
          <>
            <WinterCampDefs
              idPrefix={`${idPrefix}-front`}
              mood={palette}
              fireIntensity={fireIntensity}
            />
            {silhouetteMode && (
              <defs>
                <SilhouetteFilterDef id={`${idPrefix}-front-sil`} preset="props" />
              </defs>
            )}
            <g filter={silhouetteMode ? `url(#${idPrefix}-front-sil)` : undefined}>
              <WinterCampPropsFront
                idPrefix={`${idPrefix}-front`}
                animate={animate}
                enabledObjects={enabledObjects}
                onSelectLandmark={onSelectLandmark}
              />
            </g>
            {castLayout === "squad" && (
              <>
                <CharacterRig
                  characterId="beast"
                  variantId={variants.beast}
                  pose={pose}
                  animAction={animAction}
                  heldProp={heldProp}
                  walkRange={64}
                  phaseOffset={0}
                  side="left"
                  x={190}
                  y={347}
                  scale={0.8}
                  animate={animate}
                  silhouetteMode={silhouetteMode}
                  idPrefix={`${idPrefix}-front-s0`}
                  onSelectLandmark={onSelectLandmark}
                />
                <CharacterRig
                  characterId="nightcrawler"
                  variantId={variants.nightcrawler}
                  pose={pose}
                  animAction={animAction}
                  heldProp={heldProp}
                  walkRange={72}
                  phaseOffset={isDuel ? 0 : 6}
                  side="left"
                  x={262}
                  y={352}
                  scale={0.82}
                  animate={animate}
                  silhouetteMode={silhouetteMode}
                  idPrefix={`${idPrefix}-front-s1`}
                  onSelectLandmark={onSelectLandmark}
                />
                <CharacterRig
                  characterId="magneto"
                  variantId={variants.magneto}
                  pose={pose}
                  animAction={animAction}
                  heldProp={heldProp}
                  walkRange={72}
                  phaseOffset={isDuel ? 0 : 12}
                  side="right"
                  x={426}
                  y={345}
                  scale={0.84}
                  animate={animate}
                  silhouetteMode={silhouetteMode}
                  idPrefix={`${idPrefix}-front-s2`}
                  onSelectLandmark={onSelectLandmark}
                />
                <CharacterRig
                  characterId="doom"
                  variantId={variants.doom}
                  pose={pose}
                  animAction={animAction}
                  heldProp={heldProp}
                  walkRange={64}
                  phaseOffset={isDuel ? 0 : 18}
                  side="right"
                  x={504}
                  y={355}
                  scale={0.84}
                  animate={animate}
                  silhouetteMode={silhouetteMode}
                  idPrefix={`${idPrefix}-front-s3`}
                  onSelectLandmark={onSelectLandmark}
                />
                {isDuel && animate && (
                  <CombatClashOverlay x={344} y={310} animate={animate} scale={1.1} />
                )}
              </>
            )}
            {castLayout === "duo" && (
              <>
                <CharacterRig
                  characterId={leftCharacter}
                  variantId={variants[leftCharacter]}
                  pose={pose}
                  animAction={animAction}
                  heldProp={heldProp}
                  walkRange={96}
                  phaseOffset={0}
                  side="left"
                  x={236}
                  y={348}
                  scale={0.96}
                  animate={animate}
                  silhouetteMode={silhouetteMode}
                  idPrefix={`${idPrefix}-front-left`}
                  onSelectLandmark={onSelectLandmark}
                />
                <CharacterRig
                  characterId={rightCharacter}
                  variantId={variants[rightCharacter]}
                  pose={pose}
                  animAction={animAction}
                  heldProp={heldProp}
                  walkRange={96}
                  phaseOffset={isDuel ? 0 : 10}
                  side="right"
                  x={454}
                  y={344}
                  scale={0.96}
                  animate={animate}
                  silhouetteMode={silhouetteMode}
                  idPrefix={`${idPrefix}-front-right`}
                  onSelectLandmark={onSelectLandmark}
                />
                {isDuel && animate && (
                  <CombatClashOverlay x={345} y={306} animate={animate} scale={1.25} />
                )}
              </>
            )}
            {castLayout === "solo" && (
              <CharacterRig
                characterId={soloCharacter}
                variantId={variants[soloCharacter]}
                pose={pose}
                animAction={animAction}
                heldProp={heldProp}
                walkRange={156}
                phaseOffset={0}
                side="right"
                x={343}
                y={348}
                scale={1}
                animate={animate}
                silhouetteMode={silhouetteMode}
                idPrefix={`${idPrefix}-front-solo`}
                onSelectLandmark={onSelectLandmark}
              />
            )}
          </>
        }
      />
    );
  }
);

WinterCampStage.displayName = "WinterCampStage";
