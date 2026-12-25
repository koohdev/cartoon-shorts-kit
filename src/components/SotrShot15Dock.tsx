import React from "react";
import {
  SHOT15_DURATION_SEC,
  SHOT15_START_SEC,
  SHOT15_TOTAL_TICKS,
  type Shot15PhaseId,
  type Shot15Settings,
} from "../logic/sotrShot15State";
import {
  ChoiceButton,
  ControlRow,
  SegmentedGroup,
  SliderControl,
  ToggleChip,
} from "./DockPrimitives";

const PHASE_OPTIONS: Array<{ id: Shot15PhaseId; label: string }> = [
  { id: "auto", label: "Auto 5s" },
  { id: "sprint", label: "Grass Sprint" },
  { id: "spin", label: "Hand Spin" },
  { id: "geese", label: "Geese & Roots" },
];

export const SotrShot15Dock: React.FC<{
  tab: "shot" | "layers";
  settings: Shot15Settings;
  onUpdate: (patch: Partial<Shot15Settings>) => void;
}> = ({ tab, settings, onUpdate }) => {
  const sec = (
    SHOT15_START_SEC +
    (settings.playbackTick / (SHOT15_TOTAL_TICKS - 1)) * SHOT15_DURATION_SEC
  ).toFixed(2);

  if (tab === "shot") {
    return (
      <div className="flex flex-col gap-2">
        <ControlRow label="Camera">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <SegmentedGroup>
              {PHASE_OPTIONS.map((p) => (
                <ChoiceButton
                  key={p.id}
                  active={settings.phaseMode === p.id}
                  onClick={() => onUpdate({ phaseMode: p.id })}
                  label={p.label}
                  testId={`shot15-phase-${p.id}`}
                />
              ))}
            </SegmentedGroup>
            <ToggleChip
              active={settings.showCaptions}
              onClick={() => onUpdate({ showCaptions: !settings.showCaptions })}
              label="Captions"
              testId="shot15-toggle-captions"
            />
          </div>
        </ControlRow>
        <ControlRow label="Meadow" bordered>
          <div className="flex flex-wrap items-center gap-4 min-w-0">
            <SliderControl
              id="shot15-scrub-slider"
              label="Time"
              value={settings.playbackTick}
              min={0}
              max={SHOT15_TOTAL_TICKS - 1}
              step={1}
              display={`${sec}s`}
              onChange={(v) =>
                onUpdate({ playbackTick: Math.round(v), phaseMode: "auto", playing: false })
              }
            />
            <SliderControl
              id="shot15-sun-slider"
              label="Sunlight"
              value={settings.sunlightIntensity}
              min={0.35}
              max={1.65}
              step={0.05}
              display={`${Math.round(settings.sunlightIntensity * 100)}%`}
              onChange={(v) => onUpdate({ sunlightIntensity: v })}
            />
            <SliderControl
              id="shot15-breeze-slider"
              label="Breeze"
              value={settings.breezeStrength}
              min={0.35}
              max={1.75}
              step={0.05}
              display={`${Math.round(settings.breezeStrength * 100)}%`}
              onChange={(v) => onUpdate({ breezeStrength: v })}
            />
          </div>
        </ControlRow>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <ControlRow label="Shot 15 Layers">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <ToggleChip
            active={settings.showCouple}
            onClick={() => onUpdate({ showCouple: !settings.showCouple })}
            label="Haymitch & Lenore"
            testId="shot15-toggle-couple"
          />
          <ToggleChip
            active={settings.showWillowsAndHills}
            onClick={() => onUpdate({ showWillowsAndHills: !settings.showWillowsAndHills })}
            label="Willows & Hills"
            testId="shot15-toggle-willows"
          />
          <ToggleChip
            active={settings.showGeese}
            onClick={() => onUpdate({ showGeese: !settings.showGeese })}
            label="White Geese"
            testId="shot15-toggle-geese"
          />
          <ToggleChip
            active={settings.showWildflowers}
            onClick={() => onUpdate({ showWildflowers: !settings.showWildflowers })}
            label="Grass & Daisies"
            testId="shot15-toggle-wildflowers"
          />
          <ToggleChip
            active={settings.showSunbeamFx}
            onClick={() => onUpdate({ showSunbeamFx: !settings.showSunbeamFx })}
            label="Golden Rays"
            testId="shot15-toggle-fx"
          />
        </div>
      </ControlRow>
    </div>
  );
};
