import React, { forwardRef, useRef } from "react";
import {
  type CampLandmarkId,
  type CitadelTimelineMode,
  type TravelerPoseId,
} from "../../logic/studioState";
import { CompositeStage25D, type Stage25DHandle } from "../../stage";
import {
  CharacterRig,
  CombatClashOverlay,
  type CharacterAnimAction,
  type CharacterHeldPropId,
} from "../system";
import { CitadelArchitecture } from "./CitadelArchitecture";
import { CitadelBackdrop } from "./CitadelBackdrop";
import { CitadelDefs } from "./CitadelDefs";
import { CitadelForegroundProps } from "./CitadelForegroundProps";
import {
  CitadelShaderCanvas,
  type CitadelShaderCanvasHandle,
} from "./CitadelShaderCanvas";

export interface CitadelStageProps {
  timelineMode: CitadelTimelineMode;
  kangVariant: string;
  showSurfer: boolean;
  surferVariant: string;
  pose: TravelerPoseId;
  animAction: CharacterAnimAction;
  heldProp?: CharacterHeldPropId;
  glowIntensity: number;
  animate: boolean;
  silhouetteMode: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  onSelectLandmark?: (id: CampLandmarkId) => void;
  className?: string;
}

export type CitadelStageHandle = Stage25DHandle;

/**
 * 3-Layer 2.5D Silhouette Composite Stage for the Citadel at the End of Time (686x386),
 * built on the reusable CompositeStage25D + CharacterRig kit:
 * 1. Void, Glowing Sacred Timeline Ring, Gothic Cathedral Windows & Obsidian Room Architecture
 * 2. Live Three.js GLSL Temporal Dust Motes, Timeline Sparks & Hearth Embers
 * 3. He Who Remains behind the Desk + Silver Surfer hovering on his Cosmic Surfboard + Foreground Silhouettes
 */
export const CitadelStage = forwardRef<CitadelStageHandle, CitadelStageProps>(
  (
    {
      timelineMode,
      kangVariant,
      showSurfer,
      surferVariant,
      pose,
      animAction,
      heldProp = "none",
      glowIntensity,
      animate,
      silhouetteMode,
      grainEnabled = true,
      grainIntensity = 0.42,
      idPrefix,
      onSelectLandmark,
      className = "",
    },
    ref
  ) => {
    const shaderCanvasRef = useRef<CitadelShaderCanvasHandle | null>(null);
    const isDuel = animAction === "duel";

    return (
      <CompositeStage25D
        ref={ref}
        testId="citadel-stage"
        className={className}
        grainEnabled={grainEnabled}
        grainIntensity={grainIntensity}
        animateGrain={animate}
        grainIdPrefix={`${idPrefix}-grain`}
        backdropLabel="Citadel at the End of Time 2.5D silhouette chamber with Sacred Timeline, gothic cathedral windows, Time-Keepers statue, orrery, hearth, and bookshelves"
        foregroundLabel="He Who Remains behind the antique Citadel desk and Silver Surfer hovering on his cosmic surfboard framed by obsidian silhouettes"
        captureShaderCanvas={() => shaderCanvasRef.current?.captureCanvas() ?? null}
        backdropContent={
          <>
            <CitadelDefs
              idPrefix={`${idPrefix}-back`}
              timelineMode={timelineMode}
              glowIntensity={glowIntensity}
            />
            <CitadelBackdrop
              idPrefix={`${idPrefix}-back`}
              timelineMode={timelineMode}
              glowIntensity={glowIntensity}
              animate={animate}
              onSelectLandmark={onSelectLandmark}
            />
            <CitadelArchitecture
              idPrefix={`${idPrefix}-back`}
              timelineMode={timelineMode}
              animate={animate}
              onSelectLandmark={onSelectLandmark}
            />
          </>
        }
        shaderLayer={
          <CitadelShaderCanvas
            ref={shaderCanvasRef}
            animate={animate}
            timelineMode={timelineMode}
            glowIntensity={glowIntensity}
            className="absolute inset-0 z-10 h-full w-full"
          />
        }
        foregroundContent={
          <>
            <CitadelDefs
              idPrefix={`${idPrefix}-front`}
              timelineMode={timelineMode}
              glowIntensity={glowIntensity}
            />
            {/* He Who Remains / Kang framed heroically behind the antique desk */}
            <CharacterRig
              characterId="kang"
              variantId={kangVariant}
              pose={pose}
              animAction={animAction}
              heldProp={heldProp}
              walkRange={74}
              phaseOffset={0}
              side="left"
              x={343}
              y={316}
              scale={1.06}
              animate={animate}
              silhouetteMode={silhouetteMode}
              idPrefix={`${idPrefix}-kang`}
              onSelectLandmark={onSelectLandmark}
            />
            {/* Silver Surfer hovering on his Cosmic Surfboard framed cleanly in the right Citadel arch */}
            {showSurfer && (
              <CharacterRig
                characterId="surfer"
                variantId={surferVariant}
                pose={pose}
                animAction={animAction}
                heldProp={heldProp}
                walkRange={68}
                phaseOffset={isDuel ? 0 : 8}
                side="right"
                x={518}
                y={274}
                scale={0.86}
                animate={animate}
                silhouetteMode={silhouetteMode}
                idPrefix={`${idPrefix}-surfer`}
                onSelectLandmark={onSelectLandmark}
              />
            )}
            {isDuel && showSurfer && animate && (
              <CombatClashOverlay x={432} y={258} animate={animate} scale={1.1} color="#7CEBFF" />
            )}
            {/* Desk, TemPad, Bitten Green Apple & Foreground 2.5D Silhouette Framing */}
            <CitadelForegroundProps
              idPrefix={`${idPrefix}-front`}
              timelineMode={timelineMode}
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

CitadelStage.displayName = "CitadelStage";
