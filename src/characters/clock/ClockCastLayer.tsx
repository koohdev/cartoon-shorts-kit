import React from "react";
import { type ClockCameraMode, type ClockCastLayout } from "../../logic/clockState";
import { type CampLandmarkId, type TravelerPoseId } from "../../logic/studioState";
import {
  CharacterRig,
  CombatClashOverlay,
  type CharacterAnimAction,
  type CharacterHeldPropId,
  type CharacterId,
} from "../system";
import { ClockRoomCastLayer } from "./ClockRoomCastLayer";

export interface ClockCastLayerProps {
  cameraMode: ClockCameraMode;
  castLayout: ClockCastLayout;
  leftCharacter: CharacterId;
  rightCharacter: CharacterId;
  soloCharacter: CharacterId;
  variants: Record<CharacterId, string>;
  pose: TravelerPoseId;
  animAction: CharacterAnimAction;
  heldProp: CharacterHeldPropId;
  roomScramble?: boolean;
  animate: boolean;
  silhouetteMode: boolean;
  idPrefix: string;
  onSelectLandmark?: (id: CampLandmarkId) => void;
}

interface CastSlot {
  id: CharacterId;
  x: number;
  y: number;
  scale: number;
  side: "left" | "right";
  walkRange: number;
  phaseOffset: number;
}

const CORNUCOPIA_FULL_SLOTS: CastSlot[] = [
  // Back tier along upper volcanic basalt terrace
  { id: "mags", x: 196, y: 318, scale: 0.56, side: "left", walkRange: 26, phaseOffset: 2 },
  { id: "beetee", x: 264, y: 316, scale: 0.58, side: "left", walkRange: 28, phaseOffset: 6 },
  { id: "wiress", x: 343, y: 314, scale: 0.56, side: "left", walkRange: 26, phaseOffset: 10 },
  { id: "gloss", x: 422, y: 316, scale: 0.58, side: "right", walkRange: 28, phaseOffset: 14 },
  { id: "cashmere", x: 490, y: 318, scale: 0.56, side: "right", walkRange: 26, phaseOffset: 18 },
  // Front hero tier across volcanic plaza
  { id: "brutus", x: 146, y: 360, scale: 0.72, side: "left", walkRange: 34, phaseOffset: 0 },
  { id: "enobaria", x: 222, y: 360, scale: 0.7, side: "left", walkRange: 34, phaseOffset: 4 },
  { id: "peeta", x: 298, y: 360, scale: 0.72, side: "left", walkRange: 38, phaseOffset: 8 },
  { id: "katniss", x: 386, y: 360, scale: 0.74, side: "right", walkRange: 38, phaseOffset: 12 },
  { id: "finnick", x: 462, y: 360, scale: 0.72, side: "right", walkRange: 34, phaseOffset: 16 },
  { id: "johanna", x: 538, y: 360, scale: 0.7, side: "right", walkRange: 34, phaseOffset: 20 },
];

const TRIBUTE_FULL_SLOTS: CastSlot[] = [
  // Far Cornucopia island lineup across the lagoon
  { id: "mags", x: 234, y: 264, scale: 0.4, side: "left", walkRange: 14, phaseOffset: 2 },
  { id: "beetee", x: 276, y: 266, scale: 0.42, side: "left", walkRange: 14, phaseOffset: 6 },
  { id: "wiress", x: 318, y: 268, scale: 0.42, side: "left", walkRange: 14, phaseOffset: 10 },
  { id: "gloss", x: 368, y: 268, scale: 0.42, side: "right", walkRange: 14, phaseOffset: 14 },
  { id: "cashmere", x: 410, y: 266, scale: 0.42, side: "right", walkRange: 14, phaseOffset: 18 },
  { id: "brutus", x: 452, y: 264, scale: 0.42, side: "right", walkRange: 14, phaseOffset: 4 },
  // Mid-ring flanking pedestals around the circle
  { id: "enobaria", x: 96, y: 286, scale: 0.48, side: "left", walkRange: 10, phaseOffset: 8 },
  { id: "johanna", x: 590, y: 286, scale: 0.48, side: "right", walkRange: 10, phaseOffset: 12 },
  // Center spoke & near-neighbor launch pedestals
  { id: "katniss", x: 343, y: 274, scale: 0.5, side: "right", walkRange: 22, phaseOffset: 0 },
  { id: "peeta", x: 122, y: 334, scale: 0.66, side: "left", walkRange: 16, phaseOffset: 6 },
  { id: "finnick", x: 564, y: 334, scale: 0.66, side: "right", walkRange: 16, phaseOffset: 14 },
];

const INTERIOR_FULL_SLOTS: CastSlot[] = [
  // Back tier near doorway light
  { id: "mags", x: 212, y: 316, scale: 0.5, side: "left", walkRange: 20, phaseOffset: 2 },
  { id: "beetee", x: 274, y: 314, scale: 0.52, side: "left", walkRange: 20, phaseOffset: 6 },
  { id: "wiress", x: 343, y: 312, scale: 0.5, side: "left", walkRange: 20, phaseOffset: 10 },
  { id: "gloss", x: 412, y: 314, scale: 0.52, side: "right", walkRange: 20, phaseOffset: 14 },
  { id: "cashmere", x: 474, y: 316, scale: 0.5, side: "right", walkRange: 20, phaseOffset: 18 },
  // Front tier on chamber basalt floor
  { id: "brutus", x: 176, y: 358, scale: 0.64, side: "left", walkRange: 24, phaseOffset: 0 },
  { id: "enobaria", x: 242, y: 358, scale: 0.64, side: "left", walkRange: 24, phaseOffset: 4 },
  { id: "peeta", x: 308, y: 358, scale: 0.66, side: "left", walkRange: 28, phaseOffset: 8 },
  { id: "katniss", x: 378, y: 358, scale: 0.66, side: "right", walkRange: 28, phaseOffset: 12 },
  { id: "finnick", x: 444, y: 358, scale: 0.66, side: "right", walkRange: 24, phaseOffset: 16 },
  { id: "johanna", x: 510, y: 358, scale: 0.64, side: "right", walkRange: 24, phaseOffset: 20 },
];

/**
 * Modular character staging for The Clock across all three ground-level POVs:
 * - "cornucopia": volcanic basalt island plaza in front of the Cornucopia
 * - "tribute": flanking launch pedestals & central spoke clash
 * - "interior": sunlit basalt floor inside the brutalist Cornucopia chamber
 * Supports None (hidden), Duo, All 4 (Katniss/Peeta/Finnick/Johanna), All 11 (full 75th cast), and Solo.
 */
export const ClockCastLayer: React.FC<ClockCastLayerProps> = ({
  cameraMode,
  castLayout,
  leftCharacter,
  rightCharacter,
  soloCharacter,
  variants,
  pose,
  animAction,
  heldProp,
  roomScramble = true,
  animate,
  silhouetteMode,
  idPrefix,
  onSelectLandmark,
}) => {
  if (castLayout === "none" || cameraMode === "aerial") {
    return null;
  }

  if (cameraMode === "interior" && roomScramble) {
    return (
      <ClockRoomCastLayer
        castLayout={castLayout}
        leftCharacter={leftCharacter}
        rightCharacter={rightCharacter}
        soloCharacter={soloCharacter}
        variants={variants}
        pose={pose}
        animate={animate}
        silhouetteMode={silhouetteMode}
        idPrefix={idPrefix}
        onSelectLandmark={onSelectLandmark}
      />
    );
  }

  const isDuel = animAction === "duel";

  const renderSlots = (slots: CastSlot[], keyPrefix: string, clash?: { x: number; y: number; scale: number }) => (
    <>
      {slots.map((slot, idx) => (
        <CharacterRig
          key={`${keyPrefix}-${slot.id}-${idx}`}
          characterId={slot.id}
          variantId={variants[slot.id]}
          pose={pose}
          animAction={animAction}
          heldProp={heldProp}
          walkRange={slot.walkRange}
          phaseOffset={isDuel ? 0 : slot.phaseOffset}
          side={slot.side}
          x={slot.x}
          y={slot.y}
          scale={slot.scale}
          animate={animate}
          silhouetteMode={silhouetteMode}
          idPrefix={`${idPrefix}-${keyPrefix}-${idx}`}
          onSelectLandmark={onSelectLandmark}
        />
      ))}
      {clash && isDuel && animate && (
        <CombatClashOverlay x={clash.x} y={clash.y} animate={animate} scale={clash.scale} />
      )}
    </>
  );

  if (castLayout === "full") {
    if (cameraMode === "tribute") {
      return renderSlots(TRIBUTE_FULL_SLOTS, "tp-full", { x: 343, y: 248, scale: 0.76 });
    }
    if (cameraMode === "interior") {
      return renderSlots(INTERIOR_FULL_SLOTS, "in-full", { x: 343, y: 320, scale: 0.92 });
    }
    return renderSlots(CORNUCOPIA_FULL_SLOTS, "full", { x: 343, y: 320, scale: 1.0 });
  }

  if (cameraMode === "tribute") {
    if (castLayout === "squad") {
      return renderSlots(
        [
          { id: "katniss", x: isDuel ? 302 : 284, y: 266, scale: 0.5, side: "left", walkRange: 24, phaseOffset: 4 },
          { id: "finnick", x: isDuel ? 384 : 402, y: 266, scale: 0.5, side: "right", walkRange: 24, phaseOffset: 10 },
          { id: "peeta", x: 122, y: 334, scale: 0.68, side: "left", walkRange: 18, phaseOffset: 0 },
          { id: "johanna", x: 564, y: 334, scale: 0.68, side: "right", walkRange: 18, phaseOffset: 14 },
        ],
        "tp-sq",
        { x: 343, y: 242, scale: 0.78 }
      );
    }

    if (castLayout === "duo") {
      return renderSlots(
        [
          {
            id: leftCharacter,
            x: isDuel ? 296 : 122,
            y: isDuel ? 268 : 334,
            scale: isDuel ? 0.56 : 0.72,
            side: "left",
            walkRange: isDuel ? 34 : 18,
            phaseOffset: 0,
          },
          {
            id: rightCharacter,
            x: isDuel ? 390 : 564,
            y: isDuel ? 268 : 334,
            scale: isDuel ? 0.56 : 0.72,
            side: "right",
            walkRange: isDuel ? 34 : 18,
            phaseOffset: 10,
          },
        ],
        "tp-duo",
        { x: 343, y: 242, scale: 0.85 }
      );
    }

    return renderSlots(
      [{ id: soloCharacter, x: 343, y: 268, scale: 0.58, side: "right", walkRange: 58, phaseOffset: 0 }],
      "tp-solo"
    );
  }

  if (cameraMode === "interior") {
    if (castLayout === "squad") {
      return renderSlots(
        [
          { id: "peeta", x: 216, y: 354, scale: 0.74, side: "left", walkRange: 38, phaseOffset: 0 },
          { id: "katniss", x: 284, y: 354, scale: 0.76, side: "left", walkRange: 44, phaseOffset: 6 },
          { id: "finnick", x: 402, y: 354, scale: 0.76, side: "right", walkRange: 44, phaseOffset: 12 },
          { id: "johanna", x: 470, y: 354, scale: 0.76, side: "right", walkRange: 38, phaseOffset: 18 },
        ],
        "in-sq",
        { x: 343, y: 316, scale: 0.96 }
      );
    }

    if (castLayout === "duo") {
      return renderSlots(
        [
          { id: leftCharacter, x: 264, y: 354, scale: 0.84, side: "left", walkRange: 58, phaseOffset: 0 },
          { id: rightCharacter, x: 422, y: 354, scale: 0.84, side: "right", walkRange: 58, phaseOffset: 10 },
        ],
        "in-duo",
        { x: 343, y: 314, scale: 1.08 }
      );
    }

    return renderSlots(
      [{ id: soloCharacter, x: 343, y: 354, scale: 0.88, side: "right", walkRange: 88, phaseOffset: 0 }],
      "in-solo"
    );
  }

  // Default: "cornucopia" exterior volcanic plaza
  if (castLayout === "squad") {
    return renderSlots(
      [
        { id: "peeta", x: 208, y: 356, scale: 0.78, side: "left", walkRange: 58, phaseOffset: 0 },
        { id: "katniss", x: 278, y: 358, scale: 0.8, side: "left", walkRange: 64, phaseOffset: 6 },
        { id: "finnick", x: 412, y: 356, scale: 0.8, side: "right", walkRange: 64, phaseOffset: 12 },
        { id: "johanna", x: 482, y: 358, scale: 0.8, side: "right", walkRange: 58, phaseOffset: 18 },
      ],
      "sq",
      { x: 345, y: 316, scale: 1.1 }
    );
  }

  if (castLayout === "duo") {
    return renderSlots(
      [
        { id: leftCharacter, x: 252, y: 356, scale: 0.9, side: "left", walkRange: 86, phaseOffset: 0 },
        { id: rightCharacter, x: 436, y: 356, scale: 0.9, side: "right", walkRange: 86, phaseOffset: 10 },
      ],
      "duo",
      { x: 344, y: 314, scale: 1.2 }
    );
  }

  return renderSlots(
    [{ id: soloCharacter, x: 343, y: 356, scale: 0.94, side: "right", walkRange: 136, phaseOffset: 0 }],
    "solo"
  );
};
