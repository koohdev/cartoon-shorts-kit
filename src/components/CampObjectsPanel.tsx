import React from "react";
import {
  CAMP_EXTRA_OBJECT_IDS,
  CAMP_EXTRA_OBJECT_LIST,
  type CampExtraObjectId,
  type CampSettings,
} from "../logic/studioState";
import { ChoiceButton } from "./DockPrimitives";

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
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <ChoiceButton
            active={activeCount === CAMP_EXTRA_OBJECT_IDS.length}
            onClick={() => setAll(true)}
            label={`All ${CAMP_EXTRA_OBJECT_IDS.length}`}
            testId="camp-objects-all"
          />
          <ChoiceButton
            active={activeCount === 0}
            onClick={() => setAll(false)}
            label="Hide Extra"
            testId="camp-objects-none"
          />
          <span className="ml-1 text-[11px] font-medium text-[#8D9AB5] whitespace-nowrap">
            {activeCount}/{CAMP_EXTRA_OBJECT_IDS.length} placed — click any object in camp to inspect
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar border-t border-white/[0.06] pt-2">
        {CAMP_EXTRA_OBJECT_LIST.map((obj) => (
          <ChoiceButton
            key={obj.id}
            active={camp.enabledObjects[obj.id] !== false}
            onClick={() => toggleOne(obj.id)}
            label={obj.shortLabel}
            testId={`camp-obj-${obj.id}`}
          />
        ))}
      </div>
    </div>
  );
};
