import React from "react";
import {
  SHOT10_DURATION_SEC,
  SHOT10_START_SEC,
  SHOT10_TOTAL_TICKS,
  type Shot10PhaseId,
  type Shot10Settings,
} from "../logic/sotrShot10State";
import {
  ChoiceButton,
  ControlRow,
  SegmentedGroup,
  SliderControl,
  ToggleChip,
} from "./DockPrimitives";

const PHASE_OPTIONS: Array<{ id: Shot10PhaseId; label: string }> = [
  { id: "auto", label: "Auto 5s" },
  { id: "wake", label: "Wake & Quilt" },
  { id: "boots", label: "Lace Boots" },
  { id: "window", label: "Dawn Window" },
];

export const SotrShot10Dock: React.FC<{
  tab: "shot" | "layers";
  settings: Shot10Settings;
  onUpdate: (patch: Partial<Shot10Settings>) => void;
}> = ({ tab, settings, onUpdate }) => {
  const sec = (
    SHOT10_START_SEC +
    (settings.playbackTick / (SHOT10_TOTAL_TICKS - 1)) * SHOT10_DURATION_SEC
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
                  testId={`shot10-phase-${p.id}`}
                />
              ))}
            </SegmentedGroup>
            <ToggleChip
              active={settings.showCaptions}
              onClick={() => onUpdate({ showCaptions: !settings.showCaptions })}
              label="Captions"
              testId="shot10-toggle-captions"
            />
          </div>
        </ControlRow>
        <ControlRow label="Morning" bordered>
          <div className="flex flex-wrap items-center gap-4 min-w-0">
            <SliderControl
              id="shot10-scrub-slider"
              label="Time"
              value={settings.playbackTick}
              min={0}
              max={SHOT10_TOTAL_TICKS - 1}
              step={1}
              display={`${sec}s`}
              onChange={(v) =>
                onUpdate({ playbackTick: Math.round(v), phaseMode: "auto", playing: false })
              }
            />
            <SliderControl
              id="shot10-dawn-slider"
              label="Dawn"
              value={settings.dawnStrength}
              min={0.3}
              max={1.7}
              step={0.05}
              display={`${Math.round(settings.dawnStrength * 100)}%`}
              onChange={(v) => onUpdate({ dawnStrength: v })}
            />
            <SliderControl
              id="shot10-draft-slider"
              label="Draft"
              value={settings.draftStrength}
              min={0.2}
              max={1.8}
              step={0.05}
              display={`${Math.round(settings.draftStrength * 100)}%`}
              onChange={(v) => onUpdate({ draftStrength: v })}
            />
          </div>
        </ControlRow>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <ControlRow label="Shot 10 Layers">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <ToggleChip
            active={settings.showHerbs}
            onClick={() => onUpdate({ showHerbs: !settings.showHerbs })}
            label="Herbs & Motes"
            testId="shot10-toggle-herbs"
          />
          <ToggleChip
            active={settings.showHaymitchAndBed}
            onClick={() => onUpdate({ showHaymitchAndBed: !settings.showHaymitchAndBed })}
            label="Haymitch & Bed"
            testId="shot10-toggle-haymitch"
          />
          <ToggleChip
            active={settings.showRoom}
            onClick={() => onUpdate({ showRoom: !settings.showRoom })}
            label="Room & Shelf"
            testId="shot10-toggle-room"
          />
          <ToggleChip
            active={settings.showWindow}
            onClick={() => onUpdate({ showWindow: !settings.showWindow })}
            label="Seam Window"
            testId="shot10-toggle-window"
          />
          <ToggleChip
            active={settings.showSunbeamFx}
            onClick={() => onUpdate({ showSunbeamFx: !settings.showSunbeamFx })}
            label="Dawn Sunbeam"
            testId="shot10-toggle-sunbeam"
          />
        </div>
      </ControlRow>
    </div>
  );
};
