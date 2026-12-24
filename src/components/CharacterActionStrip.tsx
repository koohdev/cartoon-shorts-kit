import React from "react";
import {
  CAMP_PROP_OPTIONS,
  COMBAT_ANIMATION_OPTIONS,
  CUTOUT_ANIMATION_OPTIONS,
  WEAPON_PROP_OPTIONS,
  type CharacterAnimAction,
  type CharacterHeldPropId,
} from "../characters/system";
import { ChoiceButton, ControlRow, SegmentedGroup, ToggleChip } from "./DockPrimitives";

interface CharacterActionStripProps {
  prefix: "sea" | "citadel" | "camp";
  animAction: CharacterAnimAction;
  heldProp: CharacterHeldPropId;
  onChangeAnim: (action: CharacterAnimAction) => void;
  onChangeProp: (prop: CharacterHeldPropId) => void;
}

/**
 * Shared modular Motion, Combat, Weapons & Held Props rows aligned with the studio dock axis.
 */
export const CharacterActionStrip: React.FC<CharacterActionStripProps> = ({
  prefix,
  animAction,
  heldProp,
  onChangeAnim,
  onChangeProp,
}) => (
  <>
    <ControlRow label="Combat" bordered>
      <SegmentedGroup>
        {COMBAT_ANIMATION_OPTIONS.map((a) => (
          <ChoiceButton
            key={a.id}
            active={animAction === a.id}
            onClick={() => onChangeAnim(a.id)}
            label={a.label}
            testId={`${prefix}-anim-${a.id}`}
          />
        ))}
      </SegmentedGroup>

      <SegmentedGroup>
        {WEAPON_PROP_OPTIONS.map((item) => (
          <ChoiceButton
            key={item.id}
            active={heldProp === item.id}
            onClick={() => onChangeProp(item.id)}
            label={item.label}
            testId={`${prefix}-prop-${item.id}`}
          />
        ))}
      </SegmentedGroup>
    </ControlRow>

    <ControlRow label="Motion" bordered>
      <SegmentedGroup>
        {CUTOUT_ANIMATION_OPTIONS.map((a) => (
          <ChoiceButton
            key={a.id}
            active={animAction === a.id}
            onClick={() => onChangeAnim(a.id)}
            label={a.label}
            testId={`${prefix}-anim-${a.id}`}
          />
        ))}
      </SegmentedGroup>

      <SegmentedGroup>
        {CAMP_PROP_OPTIONS.map((item) => (
          <ChoiceButton
            key={item.id}
            active={heldProp === item.id}
            onClick={() => onChangeProp(item.id)}
            label={item.label}
            testId={`${prefix}-prop-${item.id}`}
          />
        ))}
      </SegmentedGroup>
    </ControlRow>
  </>
);

export interface LayerToggleItem {
  id: string;
  label: string;
  active: boolean;
  onToggle: () => void;
}

export const BackgroundLayerStrip: React.FC<{
  label?: string;
  items: LayerToggleItem[];
  prefix: string;
}> = ({ label = "Layers", items, prefix }) => (
  <ControlRow label={label} bordered>
    <div className="flex max-w-full items-center gap-1.5 overflow-x-auto no-scrollbar">
      {items.map((item) => (
        <ToggleChip
          key={item.id}
          active={item.active}
          onClick={item.onToggle}
          label={item.label}
          testId={`${prefix}-layer-${item.id}`}
        />
      ))}
    </div>
  </ControlRow>
);
