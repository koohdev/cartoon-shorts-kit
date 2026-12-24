import React from "react";
import {
  SHOT9_DURATION_SEC,
  SHOT9_START_SEC,
  SHOT9_TOTAL_TICKS,
  type Shot9PhaseId,
  type Shot9Settings,
} from "../logic/sotrShot9State";
import {
  ChoiceButton,
  ControlRow,
  SegmentedGroup,
  SliderControl,
  ToggleChip,
} from "./DockPrimitives";

const PHASE_OPTIONS: Array<{ id: Shot9PhaseId; label: string }> = [
  { id: "auto", label: "Auto 5s" },
  { id: "ring", label: "Arena Ring" },
  { id: "cornucopia", label: "Cornucopia" },
  { id: "tributes", label: "48 Tributes" },
];

export const SotrShot9Dock: React.FC<{
  tab: "shot" | "layers";
  settings: Shot9Settings;
  onUpdate: (patch: Partial<Shot9Settings>) => void;
}> = ({ tab, settings, onUpdate }) => {
  const sec = (
    SHOT9_START_SEC +
    (settings.playbackTick / (SHOT9_TOTAL_TICKS - 1)) * SHOT9_DURATION_SEC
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
                  testId={`shot9-phase-${p.id}`}
                />
              ))}
            </SegmentedGroup>
            <ToggleChip
              active={settings.showCaptions}
              onClick={() => onUpdate({ showCaptions: !settings.showCaptions })}
              label="Captions"
              testId="shot9-toggle-captions"
            />
          </div>
        </ControlRow>
        <ControlRow label="Meadow" bordered>
          <div className="flex flex-wrap items-center gap-4 min-w-0">
            <SliderControl
              id="shot9-scrub-slider"
              label="Time"
              value={settings.playbackTick}
              min={0}
              max={SHOT9_TOTAL_TICKS - 1}
              step={1}
              display={`${sec}s`}
              onChange={(v) =>
                onUpdate({ playbackTick: Math.round(v), phaseMode: "auto", playing: false })
              }
            />
            <SliderControl
              id="shot9-wind-slider"
              label="Wind"
              value={settings.windStrength}
              min={0.3}
              max={1.8}
              step={0.05}
              display={`${Math.round(settings.windStrength * 100)}%`}
              onChange={(v) => onUpdate({ windStrength: v })}
            />
            <SliderControl
              id="shot9-flowers-slider"
              label="Flowers"
              value={settings.flowerVibrance}
              min={0.4}
              max={1.6}
              step={0.05}
              display={`${Math.round(settings.flowerVibrance * 100)}%`}
              onChange={(v) => onUpdate({ flowerVibrance: v })}
            />
          </div>
        </ControlRow>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <ControlRow label="Shot 9 Layers">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <ToggleChip
            active={settings.showTributes}
            onClick={() => onUpdate({ showTributes: !settings.showTributes })}
            label="48 Tributes"
            testId="shot9-toggle-tributes"
          />
          <ToggleChip
            active={settings.showCornucopia}
            onClick={() => onUpdate({ showCornucopia: !settings.showCornucopia })}
            label="Cornucopia"
            testId="shot9-toggle-cornucopia"
          />
          <ToggleChip
            active={settings.showFlowers}
            onClick={() => onUpdate({ showFlowers: !settings.showFlowers })}
            label="Flower Stripes"
            testId="shot9-toggle-flowers"
          />
          <ToggleChip
            active={settings.showLandscape}
            onClick={() => onUpdate({ showLandscape: !settings.showLandscape })}
            label="Woods & Volcano"
            testId="shot9-toggle-landscape"
          />
          <ToggleChip
            active={settings.showCloudPollen}
            onClick={() => onUpdate({ showCloudPollen: !settings.showCloudPollen })}
            label="Clouds & Pollen"
            testId="shot9-toggle-pollen"
          />
        </div>
      </ControlRow>
    </div>
  );
};
