import React, { useEffect, useState } from "react";
import { type ClockCastLayout } from "../../logic/clockState";
import { type CampLandmarkId, type TravelerPoseId } from "../../logic/studioState";
import {
  CharacterRig,
  CombatClashOverlay,
  type CharacterId,
} from "../system";
import { ClockRoomPickups } from "./ClockRoomPickups";
import {
  ROOM_TRIBUTE_ORDER,
  computeRoomChoreoStep,
  type RoomChoreoSnapshot,
} from "./roomChoreography";

interface ClockRoomCastLayerProps {
  castLayout: ClockCastLayout;
  leftCharacter: CharacterId;
  rightCharacter: CharacterId;
  soloCharacter: CharacterId;
  variants: Record<CharacterId, string>;
  pose: TravelerPoseId;
  animate: boolean;
  silhouetteMode: boolean;
  idPrefix: string;
  onSelectLandmark?: (id: CampLandmarkId) => void;
}

const SQUAD_IDS: CharacterId[] = ["katniss", "peeta", "finnick", "johanna"];

/**
 * Inside-the-Cornucopia autonomous Room Scramble cast layer:
 * - Drives a synchronized stepped stop-motion clock across all active tributes inside the room.
 * - Renders each tribute's resting signature weapon on the basalt floor until the exact tick
 *   they sprint over and grab it (with a bright pickup glint).
 * - After grabbing their weapon, each tribute performs their own unique behavior:
 *   8 distinct fighting styles OR non-combat evasion/warning/sheltering (Beetee, Wiress, Mags).
 */
export const ClockRoomCastLayer: React.FC<ClockRoomCastLayerProps> = ({
  castLayout,
  leftCharacter,
  rightCharacter,
  soloCharacter,
  variants,
  pose,
  animate,
  silhouetteMode,
  idPrefix,
  onSelectLandmark,
}) => {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!animate) return;
    const id = window.setInterval(() => {
      setTick((prev) => prev + 1);
    }, 165);
    return () => window.clearInterval(id);
  }, [animate]);

  const activeIds: CharacterId[] =
    castLayout === "full"
      ? ROOM_TRIBUTE_ORDER
      : castLayout === "squad"
        ? SQUAD_IDS
        : castLayout === "duo"
          ? [leftCharacter, rightCharacter]
          : castLayout === "solo"
            ? [soloCharacter]
            : [];

  if (activeIds.length === 0) return null;

  const snapshots: RoomChoreoSnapshot[] = activeIds.map((id, idx) =>
    computeRoomChoreoStep(id, tick, idx, idx % 2 === 0 ? "left" : "right")
  );

  // Painter's depth order: higher y renders closer to camera in front of rear tributes
  const sorted = [...snapshots].sort((a, b) => a.y - b.y);

  // Trigger central weapon clash spark only when Brutus & Finnick are both actively clashing
  const finnickSnap = snapshots.find((s) => s.spec.id === "finnick");
  const brutusSnap = snapshots.find((s) => s.spec.id === "brutus");
  const showCenterClash =
    animate &&
    Boolean(
      finnickSnap?.isFightingNow &&
        brutusSnap?.isFightingNow &&
        finnickSnap.frame.combatVfx === "impact"
    );

  return (
    <g>
      <ClockRoomPickups snapshots={snapshots} animate={animate} />

      {sorted.map((snap, idx) => (
        <CharacterRig
          key={`room-${snap.spec.id}-${idx}`}
          characterId={snap.spec.id}
          variantId={variants[snap.spec.id]}
          pose={pose}
          animAction={snap.spec.postAction}
          heldProp={snap.effectiveProp}
          side={snap.spec.facingSide}
          x={snap.x}
          y={snap.y}
          scale={
            castLayout === "duo"
              ? Math.min(0.84, snap.spec.scale * 1.18)
              : castLayout === "solo"
                ? Math.min(0.88, snap.spec.scale * 1.24)
                : snap.spec.scale
          }
          animate={animate}
          silhouetteMode={silhouetteMode}
          idPrefix={`${idPrefix}-room-${idx}`}
          onSelectLandmark={onSelectLandmark}
          frameOverride={snap.frame}
          propOverride={snap.effectiveProp}
          facingOverride={snap.facingFlip}
        />
      ))}

      {showCenterClash && (
        <CombatClashOverlay x={346} y={322} animate={animate} scale={0.94} />
      )}
    </g>
  );
};
