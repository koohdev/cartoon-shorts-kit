import React from "react";
import {
  SHOT6_DURATION_SEC,
  SHOT6_START_SEC,
  SHOT6_TOTAL_TICKS,
  type Shot6PhaseId,
  type Shot6Settings,
} from "../logic/sotrShot6State";
import {
  ChoiceButton,
  ControlRow,
  SegmentedGroup,
  SliderControl,
  ToggleChip,
} from "./DockPrimitives";

const PHASE_OPTIONS: Array<{ id: Shot6PhaseId; label: string }> = [
  { id: "auto", label: "Auto 5s" },
  { id: "establish", label: "Broadcast Wide" },
  { id: "card", label: "Card Turn" },
  { id: "flash", label: "Flash Bulbs" },
];

export const SotrShot6Dock: React.FC<{
  tab: "shot" | "layers";
  settings: Shot6Settings;
  onUpdate: (patch: Partial<Shot6Settings>) => void;
}> = ({ tab, settings, onUpdate }) => {
  const sec = (
    SHOT6_START_SEC +
    (settings.playbackTick / (SHOT6_TOTAL_TICKS - 1)) * SHOT6_DURATION_SEC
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
                  testId={`shot6-phase-${p.id}`}
                />
              ))}
            </SegmentedGroup>
            <ToggleChip
              active={settings.showCaptions}
              onClick={() => onUpdate({ showCaptions: !settings.showCaptions })}
              label="Captions"
              testId="shot6-toggle-captions"
            />
          </div>
        </ControlRow>
        <ControlRow label="Lighting" bordered>
          <div className="flex flex-wrap items-center gap-4 min-w-0">
            <SliderControl
              id="shot6-scrub-slider"
              label="Time"
              value={settings.playbackTick}
              min={0}
              max={SHOT6_TOTAL_TICKS - 1}
              step={1}
              display={`${sec}s`}
              onChange={(v) =>
                onUpdate({ playbackTick: Math.round(v), phaseMode: "auto", playing: false })
              }
            />
            <SliderControl
              id="shot6-flash-slider"
              label="Flashes"
              value={settings.flashIntensity}
              min={0.3}
              max={1.6}
              step={0.05}
              display={`${Math.round(settings.flashIntensity * 100)}%`}
              onChange={(v) => onUpdate({ flashIntensity: v })}
            />
            <SliderControl
              id="shot6-spot-slider"
              label="Spots"
              value={settings.spotlightIntensity}
              min={0.4}
              max={1.5}
              step={0.05}
              display={`${Math.round(settings.spotlightIntensity * 100)}%`}
              onChange={(v) => onUpdate({ spotlightIntensity: v })}
            />
          </div>
        </ControlRow>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <ControlRow label="Broadcast Layers">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <ToggleChip
            active={settings.showMics}
            onClick={() => onUpdate({ showMics: !settings.showMics })}
            label="Brass Microphones"
            testId="shot6-toggle-mics"
          />
          <ToggleChip
            active={settings.showCrew}
            onClick={() => onUpdate({ showCrew: !settings.showCrew })}
            label="Camera Crew"
            testId="shot6-toggle-crew"
          />
          <ToggleChip
            active={settings.showElites}
            onClick={() => onUpdate({ showElites: !settings.showElites })}
            label="Elites & Fans"
            testId="shot6-toggle-elites"
          />
          <ToggleChip
            active={settings.showFlares}
            onClick={() => onUpdate({ showFlares: !settings.showFlares })}
            label="Lens Flares"
            testId="shot6-toggle-flares"
          />
        </div>
      </ControlRow>
    </div>
  );
};
