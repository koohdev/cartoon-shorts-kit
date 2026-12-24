import React from "react";
import {
  SHOT17_DURATION_SEC,
  SHOT17_START_SEC,
  SHOT17_TOTAL_TICKS,
  type Shot17PhaseId,
  type Shot17Settings,
} from "../logic/sotrShot17State";
import {
  ChoiceButton,
  ControlRow,
  SegmentedGroup,
  SliderControl,
  ToggleChip,
} from "./DockPrimitives";

const PHASE_OPTIONS: Array<{ id: Shot17PhaseId; label: string }> = [
  { id: "auto", label: "Auto 5s" },
  { id: "street", label: "Street Wide" },
  { id: "gumdrops", label: "Gumdrops" },
  { id: "crowd", label: "Crowd" },
];

export const SotrShot17Dock: React.FC<{
  tab: "shot" | "layers";
  settings: Shot17Settings;
  onUpdate: (patch: Partial<Shot17Settings>) => void;
}> = ({ tab, settings, onUpdate }) => {
  const sec = (
    SHOT17_START_SEC +
    (settings.playbackTick / (SHOT17_TOTAL_TICKS - 1)) * SHOT17_DURATION_SEC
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
                  testId={`shot17-phase-${p.id}`}
                />
              ))}
            </SegmentedGroup>
            <ToggleChip
              active={settings.showCaptions}
              onClick={() => onUpdate({ showCaptions: !settings.showCaptions })}
              label="Captions"
              testId="shot17-toggle-captions"
            />
          </div>
        </ControlRow>
        <ControlRow label="Reaping Street" bordered>
          <div className="flex flex-wrap items-center gap-4 min-w-0">
            <SliderControl
              id="shot17-scrub-slider"
              label="Time"
              value={settings.playbackTick}
              min={0}
              max={SHOT17_TOTAL_TICKS - 1}
              step={1}
              display={`${sec}s`}
              onChange={(v) =>
                onUpdate({ playbackTick: Math.round(v), phaseMode: "auto", playing: false })
              }
            />
            <SliderControl
              id="shot17-dust-slider"
              label="Road Dust"
              value={settings.dustIntensity}
              min={0.2}
              max={1.8}
              step={0.05}
              display={`${Math.round(settings.dustIntensity * 100)}%`}
              onChange={(v) => onUpdate({ dustIntensity: v })}
            />
            <SliderControl
              id="shot17-overcast-slider"
              label="Overcast"
              value={settings.overcastDepth}
              min={0.3}
              max={1.8}
              step={0.05}
              display={`${Math.round(settings.overcastDepth * 100)}%`}
              onChange={(v) => onUpdate({ overcastDepth: v })}
            />
          </div>
        </ControlRow>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <ControlRow label="Shot 17 Layers">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <ToggleChip
            active={settings.showHeroes}
            onClick={() => onUpdate({ showHeroes: !settings.showHeroes })}
            label="Haymitch & Lenore"
            testId="shot17-toggle-heroes"
          />
          <ToggleChip
            active={settings.showCrowd}
            onClick={() => onUpdate({ showCrowd: !settings.showCrowd })}
            label="Crowd (56+)"
            testId="shot17-toggle-crowd"
          />
          <ToggleChip
            active={settings.showStreetClutter}
            onClick={() => onUpdate({ showStreetClutter: !settings.showStreetClutter })}
            label="Street Props"
            testId="shot17-toggle-clutter"
          />
          <ToggleChip
            active={settings.showForegroundPassers}
            onClick={() => onUpdate({ showForegroundPassers: !settings.showForegroundPassers })}
            label="FG Passers"
            testId="shot17-toggle-passers"
          />
          <ToggleChip
            active={settings.showDustFx}
            onClick={() => onUpdate({ showDustFx: !settings.showDustFx })}
            label="Dust Shader FX"
            testId="shot17-toggle-fx"
          />
        </div>
      </ControlRow>
    </div>
  );
};
