import React, { forwardRef, useRef } from "react";
import {
  type CampLandmarkId,
  type TravelerPoseId,
} from "../../logic/studioState";
import { CompositeStage25D, type Stage25DHandle } from "../../stage";
import { CharacterRig, type CharacterAnimAction } from "../system";
import {
  SeaCartoonBackdropWaves,
  SeaForegroundWavesAndWake,
} from "./SeaCartoonLayers";
import { SEA_HDRI_PRESETS, type SeaHdriPresetId } from "./seaHdri";
import { SeaShaderCanvas, type SeaShaderCanvasHandle } from "./SeaShaderCanvas";

export interface SeaStageProps {
  hdriPreset: SeaHdriPresetId;
  surferVariant: string;
  pose: TravelerPoseId;
  animAction: CharacterAnimAction;
  waveIntensity: number;
  animate: boolean;
  silhouetteMode: boolean;
  grainEnabled: boolean;
  grainIntensity: number;
  idPrefix: string;
  onSelectLandmark?: (id: CampLandmarkId) => void;
  className?: string;
}

export type SeaStageHandle = Stage25DHandle;

/**
 * Cosmic Sea 2.5D Composite Stage (686x386):
 * - Layer 0 (WebGL): Custom GLSL Sky + Procedural Equirectangular HDRI + Reflective Ocean + Spray Particles
 * - Layer 1 (SVG): Distant Coastal Silhouettes + Cartoon-Kit 2.5D Scalloped Ocean Swells
 * - Layer 2 (SVG): Silver Surfer Carving Dynamically ON TOP of the Wave Crest + Rooster-Tail Spray + Crash Wave Framing
 * - Layer 3 (Overlay): Analog Cinema Film Grain
 */
export const SeaStage = forwardRef<SeaStageHandle, SeaStageProps>(
  (
    {
      hdriPreset,
      surferVariant,
      pose,
      animAction,
      waveIntensity,
      animate,
      silhouetteMode,
      grainEnabled,
      grainIntensity,
      idPrefix,
      onSelectLandmark,
      className = "",
    },
    ref
  ) => {
    const shaderCanvasRef = useRef<SeaShaderCanvasHandle | null>(null);
    const palette = SEA_HDRI_PRESETS[hdriPreset];

    return (
      <CompositeStage25D
        ref={ref}
        testId="sea-stage"
        className={className}
        shaderBehindBackdrop
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel="Procedural HDRI sky and custom GLSL shimmering ocean with cartoon-kit 2.5D layered sea swells"
        foregroundLabel="Silver Surfer carving on top of the ocean wave with whitewater spray plume and 2.5D sea-stack silhouettes"
        captureShaderCanvas={() => shaderCanvasRef.current?.captureCanvas() ?? null}
        shaderLayer={
          <SeaShaderCanvas
            ref={shaderCanvasRef}
            hdriPreset={hdriPreset}
            waveIntensity={waveIntensity}
            animate={animate}
            silhouetteMode={silhouetteMode}
            className="absolute inset-0 z-0 h-full w-full"
          />
        }
        backdropContent={
          <SeaCartoonBackdropWaves
            idPrefix={`${idPrefix}-back`}
            palette={palette}
            waveIntensity={waveIntensity}
            animate={animate}
            silhouetteMode={silhouetteMode}
            onSelectLandmark={onSelectLandmark}
          />
        }
        foregroundContent={
          <>
            {/* Silver Surfer actively carving ON TOP of the curling turquoise Earth ocean wave! */}
            <g transform="translate(348, 286) rotate(-10.5)">
              <CharacterRig
                characterId="surfer"
                variantId={surferVariant}
                pose={pose}
                animAction={animAction}
                phaseOffset={0}
                side="left"
                x={0}
                y={0}
                scale={1.08}
                animate={animate}
                silhouetteMode={silhouetteMode}
                surfing={true}
                idPrefix={`${idPrefix}-surfer`}
                onSelectLandmark={onSelectLandmark}
              />
            </g>

            {/* Rooster-Tail Spray Plume, Foreground Crashing Cartoon Wave & Sea-Stack Silhouettes */}
            <SeaForegroundWavesAndWake
              idPrefix={`${idPrefix}-front`}
              palette={palette}
              waveIntensity={waveIntensity}
              animate={animate}
              silhouetteMode={silhouetteMode}
              onSelectLandmark={onSelectLandmark}
            />
          </>
        }
      />
    );
  }
);

SeaStage.displayName = "SeaStage";
