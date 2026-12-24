import React from "react";
import {
  CLOCK_EXTRA_OBJECT_IDS,
  CLOCK_EXTRA_OBJECT_LIST,
  type ClockExtraObjectId,
} from "../logic/clockLandmarks";
import { type ClockSettings } from "../logic/clockState";
import { ChoiceButton, ControlRow, SegmentedGroup, ToggleChip } from "./DockPrimitives";

interface ClockObjectsPanelProps {
  clock: ClockSettings;
  onUpdateClock: (patch: Partial<ClockSettings>) => void;
}

export const ClockObjectsPanel: React.FC<ClockObjectsPanelProps> = ({
  clock,
  onUpdateClock,
}) => {
  const activeCount = CLOCK_EXTRA_OBJECT_IDS.filter(
    (id) => clock.enabledObjects[id] !== false
  ).length;

  const setAll = (value: boolean) => {
    const next = { ...clock.enabledObjects };
    CLOCK_EXTRA_OBJECT_IDS.forEach((id) => {
      next[id] = value;
    });
    onUpdateClock({ enabledObjects: next });
  };

  const toggleOne = (id: ClockExtraObjectId) => {
    onUpdateClock({
      enabledObjects: {
        ...clock.enabledObjects,
        [id]: clock.enabledObjects[id] === false,
      },
    });
  };

  return (
    <div className="flex flex-col gap-2">
      <ControlRow label="Presets">
        <div className="flex flex-wrap items-center gap-3 min-w-0">
          <SegmentedGroup>
            <ChoiceButton
              active={activeCount === CLOCK_EXTRA_OBJECT_IDS.length}
              onClick={() => setAll(true)}
              label={`Show All (${CLOCK_EXTRA_OBJECT_IDS.length})`}
              testId="clock-objects-all"
            />
            <ChoiceButton
              active={activeCount === 0}
              onClick={() => setAll(false)}
              label="Hide Extra"
              testId="clock-objects-none"
            />
          </SegmentedGroup>
          <span className="text-xs text-[#8592AE] tabular-nums">
            {activeCount}/{CLOCK_EXTRA_OBJECT_IDS.length} visible · Click any prop on stage to inspect
          </span>
        </div>
      </ControlRow>

      <ControlRow label="Props" bordered>
        <div className="flex max-w-full items-center gap-1.5 overflow-x-auto no-scrollbar">
          {CLOCK_EXTRA_OBJECT_LIST.map((obj) => (
            <ToggleChip
              key={obj.id}
              active={clock.enabledObjects[obj.id] !== false}
              onClick={() => toggleOne(obj.id)}
              label={obj.shortLabel}
              testId={`clock-obj-${obj.id}`}
            />
          ))}
        </div>
      </ControlRow>
    </div>
  );
};
