import React from "react";
import {
  SHOT8_DURATION_SEC,
  SHOT8_START_SEC,
  SHOT8_TOTAL_TICKS,
  type Shot8PhaseId,
  type Shot8Settings,
} from "../logic/sotrShot8State";
import {
  ChoiceButton,
  ControlRow,
  SegmentedGroup,
  SliderControl,
  ToggleChip,
} from "./DockPrimitives";

const PHASE_OPTIONS: Array<{ id: Shot8PhaseId; label: string }> = [
  { id: "auto", label: "Auto 5s" },
  { id: "wide", label: "All 4 Bowls" },
  { id: "boys", label: "Boys I–II" },
  { id: "girls", label: "Girls I–II" },
];

export const SotrShot8Dock: React.FC<{
  tab: "shot" | "layers";
  settings: Shot8Settings;
  onUpdate: (patch: Partial<Shot8Settings>) => void;
}> = ({ tab, settings, onUpdate }) => {
  const sec = (
    SHOT8_START_SEC +
    (settings.playbackTick / (SHOT8_TOTAL_TICKS - 1)) * SHOT8_DURATION_SEC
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
                  testId={`shot8-phase-${p.id}`}
                />
              ))}
            </SegmentedGroup>
            <ToggleChip
              active={settings.showCaptions}
              onClick={() => onUpdate({ showCaptions: !settings.showCaptions })}
              label="Captions"
              testId="shot8-toggle-captions"
            />
          </div>
        </ControlRow>
        <ControlRow label="Whip-Pan" bordered>
          <div className="flex flex-wrap items-center gap-4 min-w-0">
            <SliderControl
              id="shot8-scrub-slider"
              label="Time"
              value={settings.playbackTick}
              min={0}
              max={SHOT8_TOTAL_TICKS - 1}
              step={1}
              display={`${sec}s`}
              onChange={(v) =>
                onUpdate({ playbackTick: Math.round(v), phaseMode: "auto", playing: false })
              }
            />
            <SliderControl
              id="shot8-wind-slider"
              label="Wind"
              value={settings.windStrength}
              min={0.3}
              max={1.8}
              step={0.05}
              display={`${Math.round(settings.windStrength * 100)}%`}
              onChange={(v) => onUpdate({ windStrength: v })}
            />
            <SliderControl
              id="shot8-slips-slider"
              label="Slips"
              value={settings.slipDensity}
              min={0.4}
              max={1.6}
              step={0.05}
              display={`${Math.round(settings.slipDensity * 100)}%`}
              onChange={(v) => onUpdate({ slipDensity: v })}
            />
          </div>
        </ControlRow>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <ControlRow label="Shot 8 Layers">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <ToggleChip
            active={settings.showBowls}
            onClick={() => onUpdate({ showBowls: !settings.showBowls })}
            label="4 Crystal Bowls"
            testId="shot8-toggle-bowls"
          />
          <ToggleChip
            active={settings.showPeacekeepers}
            onClick={() => onUpdate({ showPeacekeepers: !settings.showPeacekeepers })}
            label="Peacekeepers"
            testId="shot8-toggle-peacekeepers"
          />
          <ToggleChip
            active={settings.showStage}
            onClick={() => onUpdate({ showStage: !settings.showStage })}
            label="Timber Stage"
            testId="shot8-toggle-stage"
          />
          <ToggleChip
            active={settings.showWarmWindows}
            onClick={() => onUpdate({ showWarmWindows: !settings.showWarmWindows })}
            label="Warm Windows"
            testId="shot8-toggle-windows"
          />
          <ToggleChip
            active={settings.showWhipFx}
            onClick={() => onUpdate({ showWhipFx: !settings.showWhipFx })}
            label="Whip Streaks"
            testId="shot8-toggle-whipfx"
          />
        </div>
      </ControlRow>
    </div>
  );
};
