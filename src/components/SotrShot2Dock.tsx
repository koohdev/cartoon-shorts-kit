import React from "react";
import {
  SHOT2_DURATION_SEC,
  SHOT2_START_SEC,
  SHOT2_TOTAL_TICKS,
  type Shot2CutId,
  type Shot2Settings,
} from "../logic/sotrShot2State";
import {
  ChoiceButton,
  ControlRow,
  SegmentedGroup,
  SliderControl,
  ToggleChip,
} from "./DockPrimitives";

const CUT_OPTIONS: Array<{ id: Shot2CutId; label: string }> = [
  { id: "auto", label: "Auto 3-Cut" },
  { id: "fuse", label: "1 · Flint & Fuse" },
  { id: "squirrels", label: "2 · Squirrels" },
  { id: "forcefield", label: "3 · Force Field" },
];

export const SotrShot2Dock: React.FC<{
  tab: "shot" | "layers";
  settings: Shot2Settings;
  onUpdate: (patch: Partial<Shot2Settings>) => void;
}> = ({ tab, settings, onUpdate }) => {
  const sec = (
    SHOT2_START_SEC +
    (settings.playbackTick / (SHOT2_TOTAL_TICKS - 1)) * SHOT2_DURATION_SEC
  ).toFixed(2);

  if (tab === "shot") {
    return (
      <div className="flex flex-col gap-2">
        <ControlRow label="Cut">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <SegmentedGroup>
              {CUT_OPTIONS.map((c) => (
                <ChoiceButton
                  key={c.id}
                  active={settings.cutMode === c.id}
                  onClick={() => onUpdate({ cutMode: c.id })}
                  label={c.label}
                  testId={`shot2-cut-${c.id}`}
                />
              ))}
            </SegmentedGroup>
            <ToggleChip
              active={settings.showCaptions}
              onClick={() => onUpdate({ showCaptions: !settings.showCaptions })}
              label="Captions"
              testId="shot2-toggle-captions"
            />
          </div>
        </ControlRow>
        <ControlRow label="Dynamics" bordered>
          <div className="flex flex-wrap items-center gap-4 min-w-0">
            <SliderControl
              id="shot2-scrub-slider"
              label="Time"
              value={settings.playbackTick}
              min={0}
              max={SHOT2_TOTAL_TICKS - 1}
              step={1}
              display={`${sec}s`}
              onChange={(v) =>
                onUpdate({ playbackTick: Math.round(v), playing: false })
              }
            />
            <SliderControl
              id="shot2-fx-slider"
              label="GLSL FX"
              value={settings.fxIntensity}
              min={0.4}
              max={1.6}
              step={0.05}
              display={`${Math.round(settings.fxIntensity * 100)}%`}
              onChange={(v) => onUpdate({ fxIntensity: v })}
            />
          </div>
        </ControlRow>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <ControlRow label="Shot 2 Props">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <ToggleChip
            active={settings.showSparks}
            onClick={() => onUpdate({ showSparks: !settings.showSparks })}
            label="Flint Sparks"
            testId="shot2-toggle-sparks"
          />
          <ToggleChip
            active={settings.showSquirrels}
            onClick={() => onUpdate({ showSquirrels: !settings.showSquirrels })}
            label="Golden Squirrels"
            testId="shot2-toggle-squirrels"
          />
          <ToggleChip
            active={settings.showPetals}
            onClick={() => onUpdate({ showPetals: !settings.showPetals })}
            label="Toxic Petals"
            testId="shot2-toggle-petals"
          />
          <ToggleChip
            active={settings.showForceField}
            onClick={() => onUpdate({ showForceField: !settings.showForceField })}
            label="Force Field"
            testId="shot2-toggle-field"
          />
        </div>
      </ControlRow>
    </div>
  );
};
