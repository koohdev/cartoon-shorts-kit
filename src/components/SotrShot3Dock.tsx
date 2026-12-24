import React from "react";
import {
  SHOT3_DURATION_SEC,
  SHOT3_START_SEC,
  SHOT3_TOTAL_TICKS,
  type Shot3PhaseId,
  type Shot3Settings,
} from "../logic/sotrShot3State";
import {
  ChoiceButton,
  ControlRow,
  SegmentedGroup,
  SliderControl,
  ToggleChip,
} from "./DockPrimitives";

const PHASE_OPTIONS: Array<{ id: Shot3PhaseId; label: string }> = [
  { id: "auto", label: "Auto 5s" },
  { id: "pour", label: "Pouring" },
  { id: "tap", label: "Flint Tap" },
  { id: "window", label: "Rain Window" },
];

export const SotrShot3Dock: React.FC<{
  tab: "shot" | "layers";
  settings: Shot3Settings;
  onUpdate: (patch: Partial<Shot3Settings>) => void;
}> = ({ tab, settings, onUpdate }) => {
  const sec = (
    SHOT3_START_SEC +
    (settings.playbackTick / (SHOT3_TOTAL_TICKS - 1)) * SHOT3_DURATION_SEC
  ).toFixed(2);

  if (tab === "shot") {
    return (
      <div className="flex flex-col gap-2">
        <ControlRow label="Phase">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <SegmentedGroup>
              {PHASE_OPTIONS.map((p) => (
                <ChoiceButton
                  key={p.id}
                  active={settings.phaseMode === p.id}
                  onClick={() => onUpdate({ phaseMode: p.id })}
                  label={p.label}
                  testId={`shot3-phase-${p.id}`}
                />
              ))}
            </SegmentedGroup>
            <ToggleChip
              active={settings.showCaptions}
              onClick={() => onUpdate({ showCaptions: !settings.showCaptions })}
              label="Captions"
              testId="shot3-toggle-captions"
            />
          </div>
        </ControlRow>
        <ControlRow label="Mood" bordered>
          <div className="flex flex-wrap items-center gap-4 min-w-0">
            <SliderControl
              id="shot3-scrub-slider"
              label="Time"
              value={settings.playbackTick}
              min={0}
              max={SHOT3_TOTAL_TICKS - 1}
              step={1}
              display={`${sec}s`}
              onChange={(v) =>
                onUpdate({ playbackTick: Math.round(v), phaseMode: "auto", playing: false })
              }
            />
            <SliderControl
              id="shot3-rain-slider"
              label="Rain"
              value={settings.rainIntensity}
              min={0.2}
              max={1.6}
              step={0.05}
              display={`${Math.round(settings.rainIntensity * 100)}%`}
              onChange={(v) => onUpdate({ rainIntensity: v })}
            />
            <SliderControl
              id="shot3-lamp-slider"
              label="Lamp Warmth"
              value={settings.lampWarmth}
              min={0.4}
              max={1.6}
              step={0.05}
              display={`${Math.round(settings.lampWarmth * 100)}%`}
              onChange={(v) => onUpdate({ lampWarmth: v })}
            />
          </div>
        </ControlRow>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <ControlRow label="Shot 3 Props">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <ToggleChip
            active={settings.showBottles}
            onClick={() => onUpdate({ showBottles: !settings.showBottles })}
            label="Liquor Bottles"
            testId="shot3-toggle-bottles"
          />
          <ToggleChip
            active={settings.showFlint}
            onClick={() => onUpdate({ showFlint: !settings.showFlint })}
            label="Brass Flint"
            testId="shot3-toggle-flint"
          />
          <ToggleChip
            active={settings.showWindowRain}
            onClick={() => onUpdate({ showWindowRain: !settings.showWindowRain })}
            label="Window Rain"
            testId="shot3-toggle-rain"
          />
          <ToggleChip
            active={settings.showShelves}
            onClick={() => onUpdate({ showShelves: !settings.showShelves })}
            label="Kitchen Shelves"
            testId="shot3-toggle-shelves"
          />
        </div>
      </ControlRow>
    </div>
  );
};
