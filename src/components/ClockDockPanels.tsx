import React, { useState } from "react";
import {
  CLOCK_HAZARD_LIST,
  CLOCK_MOOD_LIST,
  type ClockCastLayout,
  type ClockSettings,
} from "../logic/clockState";
import { type TravelerPoseId } from "../logic/studioState";
import {
  CHARACTER_ROSTER,
  CLOCK_CHARACTER_LIST,
  CROSSOVER_CHARACTER_LIST,
  type CharacterId,
} from "../characters/system";
import {
  BackgroundLayerStrip,
  CharacterActionStrip,
} from "./CharacterActionStrip";
import { ClockObjectsPanel } from "./ClockObjectsPanel";
import {
  ChoiceButton,
  ControlRow,
  SegmentedGroup,
  SliderControl,
  ToggleChip,
} from "./DockPrimitives";

const LAYOUT_OPTIONS: { id: ClockCastLayout; label: string }[] = [
  { id: "none", label: "None" },
  { id: "duo", label: "Duo" },
  { id: "squad", label: "All 4" },
  { id: "full", label: "All 11" },
  { id: "solo", label: "Solo" },
];

const POSE_OPTIONS: { id: TravelerPoseId; label: string }[] = [
  { id: "wave", label: "Classic" },
  { id: "warm", label: "Guard" },
  { id: "stargaze", label: "Look Up" },
];

const SQUAD_IDS: CharacterId[] = ["katniss", "peeta", "finnick", "johanna"];
const TRIBUTE_IDS = new Set<CharacterId>(CLOCK_CHARACTER_LIST.map((c) => c.id));

export const ClockDockPanels: React.FC<{
  tab: "arena" | "hazards" | "character" | "objects";
  clock: ClockSettings;
  selectedChar: CharacterId;
  onSelectChar: (id: CharacterId) => void;
  onUpdateClock: (patch: Partial<ClockSettings>) => void;
}> = ({ tab, clock, selectedChar, onSelectChar, onUpdateClock }) => {
  const [castGroup, setCastGroup] = useState<"tributes" | "crossover">("tributes");
  const showLightningTree = clock.enabledObjects.clock_lightning_tree !== false;
  const toggleLightningTree = () =>
    onUpdateClock({
      enabledObjects: {
        ...clock.enabledObjects,
        clock_lightning_tree: !showLightningTree,
      },
    });

  if (tab === "arena") {
    const layers = clock.backgroundLayers;
    const toggleLayer = (key: keyof typeof layers) =>
      onUpdateClock({
        backgroundLayers: { ...layers, [key]: !layers[key] },
      });

    return (
      <div className="flex flex-col gap-2">
        <ControlRow label="Lighting">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <SegmentedGroup>
              <ChoiceButton
                active={clock.cameraMode === "cornucopia"}
                onClick={() => onUpdateClock({ cameraMode: "cornucopia" })}
                label="Cornucopia"
                testId="clock-cam-cornucopia"
              />
              <ChoiceButton
                active={clock.cameraMode === "tribute"}
                onClick={() => onUpdateClock({ cameraMode: "tribute" })}
                label="Tribute POV"
                testId="clock-cam-tribute"
              />
              <ChoiceButton
                active={clock.cameraMode === "interior"}
                onClick={() => onUpdateClock({ cameraMode: "interior" })}
                label="Inside Room"
                testId="clock-cam-interior"
              />
              <ChoiceButton
                active={clock.cameraMode === "aerial"}
                onClick={() => onUpdateClock({ cameraMode: "aerial" })}
                label="Aerial Dial"
                testId="clock-cam-aerial"
              />
            </SegmentedGroup>

            <ToggleChip
              active={clock.castLayout !== "none"}
              onClick={() =>
                onUpdateClock({
                  castLayout: clock.castLayout === "none" ? "duo" : "none",
                })
              }
              label="Show Cast"
              testId="clock-toggle-cast"
            />

            <ToggleChip
              active={showLightningTree}
              onClick={toggleLightningTree}
              label="Lightning & Tree"
              testId="clock-toggle-lightning-tree"
            />

            <ToggleChip
              active={
                clock.cameraMode === "interior" &&
                clock.roomScramble &&
                clock.castLayout !== "none"
              }
              onClick={() => {
                if (clock.cameraMode === "interior" && clock.roomScramble && clock.castLayout !== "none") {
                  onUpdateClock({ roomScramble: false });
                } else {
                  onUpdateClock({
                    cameraMode: "interior",
                    roomScramble: true,
                    castLayout: clock.castLayout === "none" ? "full" : clock.castLayout,
                  });
                }
              }}
              label="Room Scramble"
              testId="clock-toggle-room-scramble"
            />

            <SegmentedGroup>
              {CLOCK_MOOD_LIST.map((m) => (
                <ChoiceButton
                  key={m.id}
                  active={clock.mood === m.id}
                  onClick={() => onUpdateClock({ mood: m.id })}
                  label={m.label}
                  testId={`clock-mood-${m.id}`}
                />
              ))}
            </SegmentedGroup>
          </div>

          <SliderControl
            id="clock-mist-intensity"
            label="Jungle Mist"
            value={clock.mistIntensity}
            min={0}
            max={1.5}
            step={0.05}
            display={`${Math.round((clock.mistIntensity / 1.5) * 100)}%`}
            onChange={(v) => onUpdateClock({ mistIntensity: v })}
          />
        </ControlRow>

        <BackgroundLayerStrip
          prefix="clock"
          items={[
            { id: "hdriSky", label: "HDRI Sky", active: layers.hdriSky, onToggle: () => toggleLayer("hdriSky") },
            { id: "jungle", label: "Jungle Canopy", active: layers.jungle, onToggle: () => toggleLayer("jungle") },
            { id: "spokes", label: "12 Spokes", active: layers.spokes, onToggle: () => toggleLayer("spokes") },
            { id: "mist", label: "Valley Mist", active: layers.mist, onToggle: () => toggleLayer("mist") },
          ]}
        />
      </div>
    );
  }

  if (tab === "hazards") {
    return (
      <ControlRow label="Hazard">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <SegmentedGroup>
            {CLOCK_HAZARD_LIST.map((h) => (
              <ChoiceButton
                key={h.id}
                active={clock.hazardMode === h.id}
                onClick={() => onUpdateClock({ hazardMode: h.id })}
                label={h.label}
                testId={`clock-hazard-${h.id}`}
              />
            ))}
          </SegmentedGroup>

          <ToggleChip
            active={showLightningTree}
            onClick={toggleLightningTree}
            label="Lightning & Tree"
            testId="clock-hazards-toggle-lightning-tree"
          />
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
          <SliderControl
            id="clock-hour"
            label="Clock Hour"
            value={clock.clockHour}
            min={1}
            max={12}
            step={1}
            display={`${clock.clockHour}:00`}
            onChange={(v) => onUpdateClock({ clockHour: Math.round(v) })}
          />
          <SliderControl
            id="clock-hazard-intensity"
            label="Intensity"
            value={clock.hazardIntensity}
            min={0}
            max={1.6}
            step={0.05}
            display={`${Math.round(clock.hazardIntensity * 100)}%`}
            onChange={(v) => onUpdateClock({ hazardIntensity: v })}
          />
        </div>
      </ControlRow>
    );
  }

  if (tab === "objects") {
    return <ClockObjectsPanel clock={clock} onUpdateClock={onUpdateClock} />;
  }

  const visibleRoster =
    castGroup === "tributes" ? CLOCK_CHARACTER_LIST : CROSSOVER_CHARACTER_LIST;
  const fallbackChar: CharacterId =
    castGroup === "tributes"
      ? TRIBUTE_IDS.has(clock.leftCharacter)
        ? clock.leftCharacter
        : "katniss"
      : !TRIBUTE_IDS.has(selectedChar)
      ? selectedChar
      : "doom";
  const resolvedSelected: CharacterId = visibleRoster.some((c) => c.id === selectedChar)
    ? selectedChar
    : fallbackChar;
  const activeCharId =
    clock.castLayout === "solo" ? clock.soloCharacter : resolvedSelected;
  const activeDef = CHARACTER_ROSTER[activeCharId];
  const activeVariantId = clock.variants[activeCharId] ?? activeDef.defaultVariant;
  const activeVariant = activeDef.variants.find((v) => v.id === activeVariantId);

  const handleSelectCharacter = (id: CharacterId) => {
    onSelectChar(id);
    if (clock.castLayout === "none") {
      onUpdateClock({ castLayout: "solo", soloCharacter: id });
    } else if (clock.castLayout === "solo") {
      onUpdateClock({ soloCharacter: id });
    } else if (clock.castLayout === "duo") {
      if (id !== clock.leftCharacter && id !== clock.rightCharacter) {
        onUpdateClock({ leftCharacter: clock.rightCharacter, rightCharacter: id });
      }
    } else if (clock.castLayout === "full") {
      if (!TRIBUTE_IDS.has(id)) {
        onUpdateClock({
          castLayout: "duo",
          leftCharacter: "katniss",
          rightCharacter: id,
        });
      }
    } else if (!SQUAD_IDS.includes(id)) {
      if (TRIBUTE_IDS.has(id)) {
        onUpdateClock({ castLayout: "full" });
      } else {
        onUpdateClock({
          castLayout: "duo",
          leftCharacter: "katniss",
          rightCharacter: id,
        });
      }
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <ControlRow label="Cast">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <SegmentedGroup>
            {LAYOUT_OPTIONS.map((opt) => (
              <ChoiceButton
                key={opt.id}
                active={clock.castLayout === opt.id}
                onClick={() => onUpdateClock({ castLayout: opt.id })}
                label={opt.label}
                testId={`clock-layout-${opt.id}`}
              />
            ))}
          </SegmentedGroup>

          <SegmentedGroup>
            <ChoiceButton
              active={castGroup === "tributes"}
              onClick={() => setCastGroup("tributes")}
              label="75th Cast (11)"
              testId="clock-roster-tributes"
            />
            <ChoiceButton
              active={castGroup === "crossover"}
              onClick={() => setCastGroup("crossover")}
              label="Crossover"
              testId="clock-roster-crossover"
            />
          </SegmentedGroup>
        </div>

        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <SegmentedGroup>
            {POSE_OPTIONS.map((p) => (
              <ChoiceButton
                key={p.id}
                active={clock.pose === p.id}
                onClick={() => onUpdateClock({ pose: p.id })}
                label={p.label}
                testId={`clock-pose-${p.id}`}
              />
            ))}
          </SegmentedGroup>

          {clock.cameraMode === "interior" && (
            <ToggleChip
              active={clock.roomScramble}
              onClick={() =>
                onUpdateClock({
                  roomScramble: !clock.roomScramble,
                  castLayout:
                    !clock.roomScramble && clock.castLayout === "none"
                      ? "full"
                      : clock.castLayout,
                })
              }
              label="Room Scramble"
              testId="clock-char-toggle-room-scramble"
            />
          )}
        </div>
      </ControlRow>

      <ControlRow label={castGroup === "tributes" ? "Tributes" : "Heroes"} bordered>
        <div className="flex flex-wrap items-center gap-1 min-w-0">
          <SegmentedGroup>
            {visibleRoster.map((ch) => (
              <ChoiceButton
                key={ch.id}
                active={activeCharId === ch.id}
                onClick={() => handleSelectCharacter(ch.id)}
                label={ch.shortLabel}
                testId={`clock-char-${ch.id}`}
              />
            ))}
          </SegmentedGroup>
        </div>
      </ControlRow>

      <ControlRow label="Variant" bordered>
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className="text-xs font-semibold text-[#F5EFE0] truncate">
            {activeDef.name}
          </span>
          {activeVariant?.actorHint && (
            <span className="text-[11px] text-[#9EB0C7] truncate">
              · {activeVariant.actorHint}
            </span>
          )}
        </div>
        <SegmentedGroup>
          {activeDef.variants.map((v) => (
            <ChoiceButton
              key={v.id}
              active={activeVariantId === v.id}
              onClick={() =>
                onUpdateClock({
                  variants: { ...clock.variants, [activeCharId]: v.id },
                })
              }
              label={v.label}
              testId={`clock-variant-${activeCharId}-${v.id}`}
            />
          ))}
        </SegmentedGroup>
      </ControlRow>

      <CharacterActionStrip
        prefix="clock"
        animAction={clock.animAction}
        heldProp={clock.heldProp}
        onChangeAnim={(animAction) =>
          onUpdateClock({
            animAction,
            ...(clock.cameraMode === "interior" ? { roomScramble: false } : {}),
          })
        }
        onChangeProp={(heldProp) =>
          onUpdateClock({
            heldProp,
            ...(clock.cameraMode === "interior" ? { roomScramble: false } : {}),
          })
        }
      />
    </div>
  );
};
