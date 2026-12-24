import React from "react";
import {
  CAMP_EXTRA_OBJECT_IDS,
  CAMP_EXTRA_OBJECT_LIST,
  type CampExtraObjectId,
  type CampSettings,
} from "../logic/studioState";
import { ChoiceButton, ControlRow, SegmentedGroup, ToggleChip } from "./DockPrimitives";

interface CampObjectsPanelProps {
  camp: CampSettings;
  onUpdateCamp: (patch: Partial<CampSettings>) => void;
}

export const CampObjectsPanel: React.FC<CampObjectsPanelProps> = ({
  camp,
  onUpdateCamp,
}) => {
  const activeCount = CAMP_EXTRA_OBJECT_IDS.filter(
    (id) => camp.enabledObjects[id] !== false
  ).length;

  const setAll = (value: boolean) => {
    const next = { ...camp.enabledObjects };
    CAMP_EXTRA_OBJECT_IDS.forEach((id) => {
      next[id] = value;
    });
    onUpdateCamp({ enabledObjects: next });
  };

  const toggleOne = (id: CampExtraObjectId) => {
    onUpdateCamp({
      enabledObjects: {
        ...camp.enabledObjects,
        [id]: camp.enabledObjects[id] === false,
      },
    });
  };

  return (
    <div className="flex flex-col gap-2">
      <ControlRow label="Presets">
        <div className="flex flex-wrap items-center gap-3 min-w-0">
          <SegmentedGroup>
            <ChoiceButton
              active={activeCount === CAMP_EXTRA_OBJECT_IDS.length}
              onClick={() => setAll(true)}
              label={`Show All (${CAMP_EXTRA_OBJECT_IDS.length})`}
              testId="camp-objects-all"
            />
            <ChoiceButton
              active={activeCount === 0}
              onClick={() => setAll(false)}
              label="Hide Extra"
              testId="camp-objects-none"
            />
          </SegmentedGroup>
          <span className="text-xs text-[#8592AE] tabular-nums">
            {activeCount}/{CAMP_EXTRA_OBJECT_IDS.length} visible · Click any prop on stage to inspect
          </span>
        </div>
      </ControlRow>

      <ControlRow label="Props" bordered>
        <div className="flex max-w-full items-center gap-1.5 overflow-x-auto no-scrollbar">
          {CAMP_EXTRA_OBJECT_LIST.map((obj) => (
            <ToggleChip
              key={obj.id}
              active={camp.enabledObjects[obj.id] !== false}
              onClick={() => toggleOne(obj.id)}
              label={obj.shortLabel}
              testId={`camp-obj-${obj.id}`}
            />
          ))}
        </div>
      </ControlRow>
    </div>
  );
};
