import React from "react";
import {
  SHOT5_DURATION_SEC,
  SHOT5_START_SEC,
  SHOT5_TOTAL_TICKS,
  type Shot5PhaseId,
  type Shot5Settings,
} from "../logic/sotrShot5State";
import {
  ChoiceButton,
  ControlRow,
  SegmentedGroup,
  SliderControl,
  ToggleChip,
} from "./DockPrimitives";

const PHASE_OPTIONS: Array<{ id: Shot5PhaseId; label: string }> = [
  { id: "auto", label: "Auto 5s" },
  { id: "drawer", label: "Slide Drawer" },
  { id: "seal", label: "Break Seal" },
  { id: "reveal", label: "Open Card" },
];

export const SotrShot5Dock: React.FC<{
  tab: "shot" | "layers";
  settings: Shot5Settings;
  onUpdate: (patch: Partial<Shot5Settings>) => void;
}> = ({ tab, settings, onUpdate }) => {
  const sec = (
    SHOT5_START_SEC +
    (settings.playbackTick / (SHOT5_TOTAL_TICKS - 1)) * SHOT5_DURATION_SEC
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
                  testId={`shot5-phase-${p.id}`}
                />
              ))}
            </SegmentedGroup>
            <ToggleChip
              active={settings.showCaptions}
              onClick={() => onUpdate({ showCaptions: !settings.showCaptions })}
              label="Captions"
              testId="shot5-toggle-captions"
            />
          </div>
        </ControlRow>
        <ControlRow label="Lighting" bordered>
          <div className="flex flex-wrap items-center gap-4 min-w-0">
            <SliderControl
              id="shot5-scrub-slider"
              label="Time"
              value={settings.playbackTick}
              min={0}
              max={SHOT5_TOTAL_TICKS - 1}
              step={1}
              display={`${sec}s`}
              onChange={(v) =>
                onUpdate({ playbackTick: Math.round(v), phaseMode: "auto", playing: false })
              }
            />
            <SliderControl
              id="shot5-sunbeam-slider"
              label="Sunbeam"
              value={settings.sunbeamIntensity}
              min={0.3}
              max={1.6}
              step={0.05}
              display={`${Math.round(settings.sunbeamIntensity * 100)}%`}
              onChange={(v) => onUpdate({ sunbeamIntensity: v })}
            />
            <SliderControl
              id="shot5-depth-slider"
              label="Drawer"
              value={settings.drawerDepth}
              min={0.5}
              max={1.4}
              step={0.05}
              display={`${Math.round(settings.drawerDepth * 100)}%`}
              onChange={(v) => onUpdate({ drawerDepth: v })}
            />
          </div>
        </ControlRow>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <ControlRow label="Shot 5 Layers">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <ToggleChip
            active={settings.showHands}
            onClick={() => onUpdate({ showHands: !settings.showHands })}
            label="Gloved Hands"
            testId="shot5-toggle-hands"
          />
          <ToggleChip
            active={settings.showWaxFlakes}
            onClick={() => onUpdate({ showWaxFlakes: !settings.showWaxFlakes })}
            label="Wax Flakes"
            testId="shot5-toggle-flakes"
          />
          <ToggleChip
            active={settings.showAirships}
            onClick={() => onUpdate({ showAirships: !settings.showAirships })}
            label="Airships"
            testId="shot5-toggle-airships"
          />
          <ToggleChip
            active={settings.showDustMotes}
            onClick={() => onUpdate({ showDustMotes: !settings.showDustMotes })}
            label="Dust Motes"
            testId="shot5-toggle-dust"
          />
        </div>
      </ControlRow>
    </div>
  );
};
