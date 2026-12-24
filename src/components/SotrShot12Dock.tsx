import React from "react";
import {
  SHOT12_DURATION_SEC,
  SHOT12_START_SEC,
  SHOT12_TOTAL_TICKS,
  type Shot12PhaseId,
  type Shot12Settings,
} from "../logic/sotrShot12State";
import {
  ChoiceButton,
  ControlRow,
  SegmentedGroup,
  SliderControl,
  ToggleChip,
} from "./DockPrimitives";

const PHASE_OPTIONS: Array<{ id: Shot12PhaseId; label: string }> = [
  { id: "auto", label: "Auto 5s" },
  { id: "shaft", label: "Mine Shaft" },
  { id: "rescue", label: "Miner Rescue" },
  { id: "bell", label: "Warning Bell" },
];

export const SotrShot12Dock: React.FC<{
  tab: "shot" | "layers";
  settings: Shot12Settings;
  onUpdate: (patch: Partial<Shot12Settings>) => void;
}> = ({ tab, settings, onUpdate }) => {
  const sec = (
    SHOT12_START_SEC +
    (settings.playbackTick / (SHOT12_TOTAL_TICKS - 1)) * SHOT12_DURATION_SEC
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
                  testId={`shot12-phase-${p.id}`}
                />
              ))}
            </SegmentedGroup>
            <ToggleChip
              active={settings.showCaptions}
              onClick={() => onUpdate({ showCaptions: !settings.showCaptions })}
              label="Captions"
              testId="shot12-toggle-captions"
            />
          </div>
        </ControlRow>
        <ControlRow label="Mine Fire" bordered>
          <div className="flex flex-wrap items-center gap-4 min-w-0">
            <SliderControl
              id="shot12-scrub-slider"
              label="Time"
              value={settings.playbackTick}
              min={0}
              max={SHOT12_TOTAL_TICKS - 1}
              step={1}
              display={`${sec}s`}
              onChange={(v) =>
                onUpdate({ playbackTick: Math.round(v), phaseMode: "auto", playing: false })
              }
            />
            <SliderControl
              id="shot12-fire-slider"
              label="Flames"
              value={settings.fireIntensity}
              min={0.4}
              max={1.8}
              step={0.05}
              display={`${Math.round(settings.fireIntensity * 100)}%`}
              onChange={(v) => onUpdate({ fireIntensity: v })}
            />
            <SliderControl
              id="shot12-smoke-slider"
              label="Coal Smoke"
              value={settings.smokeDensity}
              min={0.3}
              max={1.8}
              step={0.05}
              display={`${Math.round(settings.smokeDensity * 100)}%`}
              onChange={(v) => onUpdate({ smokeDensity: v })}
            />
          </div>
        </ControlRow>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <ControlRow label="Shot 12 Layers">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <ToggleChip
            active={settings.showRescueMiners}
            onClick={() => onUpdate({ showRescueMiners: !settings.showRescueMiners })}
            label="Rescue Miners"
            testId="shot12-toggle-miners"
          />
          <ToggleChip
            active={settings.showWheelAndBell}
            onClick={() => onUpdate({ showWheelAndBell: !settings.showWheelAndBell })}
            label="Wheel & Bell"
            testId="shot12-toggle-wheel"
          />
          <ToggleChip
            active={settings.showSootSplinters}
            onClick={() => onUpdate({ showSootSplinters: !settings.showSootSplinters })}
            label="Soot & Splinters"
            testId="shot12-toggle-soot"
          />
          <ToggleChip
            active={settings.showUphillFamilies}
            onClick={() => onUpdate({ showUphillFamilies: !settings.showUphillFamilies })}
            label="Uphill Families"
            testId="shot12-toggle-families"
          />
          <ToggleChip
            active={settings.showMineFireFx}
            onClick={() => onUpdate({ showMineFireFx: !settings.showMineFireFx })}
            label="Mine Fire Shader FX"
            testId="shot12-toggle-fx"
          />
        </div>
      </ControlRow>
    </div>
  );
};
