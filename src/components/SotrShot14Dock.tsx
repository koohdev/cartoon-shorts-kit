import React from "react";
import {
  SHOT14_DURATION_SEC,
  SHOT14_START_SEC,
  SHOT14_TOTAL_TICKS,
  type Shot14PhaseId,
  type Shot14Settings,
} from "../logic/sotrShot14State";
import {
  ChoiceButton,
  ControlRow,
  SegmentedGroup,
  SliderControl,
  ToggleChip,
} from "./DockPrimitives";

const PHASE_OPTIONS: Array<{ id: Shot14PhaseId; label: string }> = [
  { id: "auto", label: "Auto 5s" },
  { id: "trade", label: "Alley Trade" },
  { id: "grimace", label: "Grimace Close" },
  { id: "alley", label: "Wide Alley" },
];

export const SotrShot14Dock: React.FC<{
  tab: "shot" | "layers";
  settings: Shot14Settings;
  onUpdate: (patch: Partial<Shot14Settings>) => void;
}> = ({ tab, settings, onUpdate }) => {
  const sec = (
    SHOT14_START_SEC +
    (settings.playbackTick / (SHOT14_TOTAL_TICKS - 1)) * SHOT14_DURATION_SEC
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
                  testId={`shot14-phase-${p.id}`}
                />
              ))}
            </SegmentedGroup>
            <ToggleChip
              active={settings.showCaptions}
              onClick={() => onUpdate({ showCaptions: !settings.showCaptions })}
              label="Captions"
              testId="shot14-toggle-captions"
            />
          </div>
        </ControlRow>
        <ControlRow label="Alley Mood" bordered>
          <div className="flex flex-wrap items-center gap-4 min-w-0">
            <SliderControl
              id="shot14-scrub-slider"
              label="Time"
              value={settings.playbackTick}
              min={0}
              max={SHOT14_TOTAL_TICKS - 1}
              step={1}
              display={`${sec}s`}
              onChange={(v) =>
                onUpdate({ playbackTick: Math.round(v), phaseMode: "auto", playing: false })
              }
            />
            <SliderControl
              id="shot14-smoke-slider"
              label="Smoke"
              value={settings.smokeDensity}
              min={0.3}
              max={1.8}
              step={0.05}
              display={`${Math.round(settings.smokeDensity * 100)}%`}
              onChange={(v) => onUpdate({ smokeDensity: v })}
            />
            <SliderControl
              id="shot14-warmth-slider"
              label="Lanterns"
              value={settings.lanternWarmth}
              min={0.4}
              max={1.8}
              step={0.05}
              display={`${Math.round(settings.lanternWarmth * 100)}%`}
              onChange={(v) => onUpdate({ lanternWarmth: v })}
            />
          </div>
        </ControlRow>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <ControlRow label="Shot 14 Layers">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <ToggleChip
            active={settings.showHeroes}
            onClick={() => onUpdate({ showHeroes: !settings.showHeroes })}
            label="Haymitch & Miner"
            testId="shot14-toggle-heroes"
          />
          <ToggleChip
            active={settings.showPassersby}
            onClick={() => onUpdate({ showPassersby: !settings.showPassersby })}
            label="Passersby"
            testId="shot14-toggle-passersby"
          />
          <ToggleChip
            active={settings.showStalls}
            onClick={() => onUpdate({ showStalls: !settings.showStalls })}
            label="Market Stalls"
            testId="shot14-toggle-stalls"
          />
          <ToggleChip
            active={settings.showClotheslines}
            onClick={() => onUpdate({ showClotheslines: !settings.showClotheslines })}
            label="Clotheslines"
            testId="shot14-toggle-clotheslines"
          />
          <ToggleChip
            active={settings.showAlleyFx}
            onClick={() => onUpdate({ showAlleyFx: !settings.showAlleyFx })}
            label="Smoke Shader FX"
            testId="shot14-toggle-fx"
          />
        </div>
      </ControlRow>
    </div>
  );
};
