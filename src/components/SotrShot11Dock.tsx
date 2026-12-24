import React from "react";
import {
  SHOT11_DURATION_SEC,
  SHOT11_START_SEC,
  SHOT11_TOTAL_TICKS,
  type Shot11PhaseId,
  type Shot11Settings,
} from "../logic/sotrShot11State";
import {
  ChoiceButton,
  ControlRow,
  SegmentedGroup,
  SliderControl,
  ToggleChip,
} from "./DockPrimitives";

const PHASE_OPTIONS: Array<{ id: Shot11PhaseId; label: string }> = [
  { id: "auto", label: "Auto 5s" },
  { id: "hearth", label: "Hearth & Ma" },
  { id: "table", label: "Table & Sid" },
  { id: "window", label: "Seam Window" },
];

export const SotrShot11Dock: React.FC<{
  tab: "shot" | "layers";
  settings: Shot11Settings;
  onUpdate: (patch: Partial<Shot11Settings>) => void;
}> = ({ tab, settings, onUpdate }) => {
  const sec = (
    SHOT11_START_SEC +
    (settings.playbackTick / (SHOT11_TOTAL_TICKS - 1)) * SHOT11_DURATION_SEC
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
                  testId={`shot11-phase-${p.id}`}
                />
              ))}
            </SegmentedGroup>
            <ToggleChip
              active={settings.showCaptions}
              onClick={() => onUpdate({ showCaptions: !settings.showCaptions })}
              label="Captions"
              testId="shot11-toggle-captions"
            />
          </div>
        </ControlRow>
        <ControlRow label="Kitchen" bordered>
          <div className="flex flex-wrap items-center gap-4 min-w-0">
            <SliderControl
              id="shot11-scrub-slider"
              label="Time"
              value={settings.playbackTick}
              min={0}
              max={SHOT11_TOTAL_TICKS - 1}
              step={1}
              display={`${sec}s`}
              onChange={(v) =>
                onUpdate({ playbackTick: Math.round(v), phaseMode: "auto", playing: false })
              }
            />
            <SliderControl
              id="shot11-fire-slider"
              label="Hearth Fire"
              value={settings.fireIntensity}
              min={0.3}
              max={1.7}
              step={0.05}
              display={`${Math.round(settings.fireIntensity * 100)}%`}
              onChange={(v) => onUpdate({ fireIntensity: v })}
            />
            <SliderControl
              id="shot11-steam-slider"
              label="Steam"
              value={settings.steamIntensity}
              min={0.2}
              max={1.8}
              step={0.05}
              display={`${Math.round(settings.steamIntensity * 100)}%`}
              onChange={(v) => onUpdate({ steamIntensity: v })}
            />
          </div>
        </ControlRow>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <ControlRow label="Shot 11 Layers">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <ToggleChip
            active={settings.showFamilyCast}
            onClick={() => onUpdate({ showFamilyCast: !settings.showFamilyCast })}
            label="Family Cast"
            testId="shot11-toggle-family"
          />
          <ToggleChip
            active={settings.showHearthAndPot}
            onClick={() => onUpdate({ showHearthAndPot: !settings.showHearthAndPot })}
            label="Brick Hearth & Pot"
            testId="shot11-toggle-hearth"
          />
          <ToggleChip
            active={settings.showMugsCutlery}
            onClick={() => onUpdate({ showMugsCutlery: !settings.showMugsCutlery })}
            label="Mugs & Cutlery"
            testId="shot11-toggle-mugs"
          />
          <ToggleChip
            active={settings.showWindowAndLaundry}
            onClick={() => onUpdate({ showWindowAndLaundry: !settings.showWindowAndLaundry })}
            label="Window & Laundry"
            testId="shot11-toggle-window"
          />
          <ToggleChip
            active={settings.showHearthFx}
            onClick={() => onUpdate({ showHearthFx: !settings.showHearthFx })}
            label="Hearth Shader FX"
            testId="shot11-toggle-fx"
          />
        </div>
      </ControlRow>
    </div>
  );
};
