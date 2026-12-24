import React from "react";
import {
  SHOT16_DURATION_SEC,
  SHOT16_START_SEC,
  SHOT16_TOTAL_TICKS,
  type Shot16PhaseId,
  type Shot16Settings,
} from "../logic/sotrShot16State";
import {
  ChoiceButton,
  ControlRow,
  SegmentedGroup,
  SliderControl,
  ToggleChip,
} from "./DockPrimitives";

const PHASE_OPTIONS: Array<{ id: Shot16PhaseId; label: string }> = [
  { id: "auto", label: "Auto 5s" },
  { id: "porch", label: "Porch Wide" },
  { id: "lenore", label: "Lenore Dove" },
  { id: "covey", label: "Covey Band" },
];

export const SotrShot16Dock: React.FC<{
  tab: "shot" | "layers";
  settings: Shot16Settings;
  onUpdate: (patch: Partial<Shot16Settings>) => void;
}> = ({ tab, settings, onUpdate }) => {
  const sec = (
    SHOT16_START_SEC +
    (settings.playbackTick / (SHOT16_TOTAL_TICKS - 1)) * SHOT16_DURATION_SEC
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
                  testId={`shot16-phase-${p.id}`}
                />
              ))}
            </SegmentedGroup>
            <ToggleChip
              active={settings.showCaptions}
              onClick={() => onUpdate({ showCaptions: !settings.showCaptions })}
              label="Captions"
              testId="shot16-toggle-captions"
            />
          </div>
        </ControlRow>
        <ControlRow label="Covey Porch" bordered>
          <div className="flex flex-wrap items-center gap-4 min-w-0">
            <SliderControl
              id="shot16-scrub-slider"
              label="Time"
              value={settings.playbackTick}
              min={0}
              max={SHOT16_TOTAL_TICKS - 1}
              step={1}
              display={`${sec}s`}
              onChange={(v) =>
                onUpdate({ playbackTick: Math.round(v), phaseMode: "auto", playing: false })
              }
            />
            <SliderControl
              id="shot16-sun-slider"
              label="Sunbeams"
              value={settings.sunbeamIntensity}
              min={0.3}
              max={1.8}
              step={0.05}
              display={`${Math.round(settings.sunbeamIntensity * 100)}%`}
              onChange={(v) => onUpdate({ sunbeamIntensity: v })}
            />
            <SliderControl
              id="shot16-rhythm-slider"
              label="Tempo"
              value={settings.rhythmSpeed}
              min={0.5}
              max={1.6}
              step={0.05}
              display={`${Math.round(settings.rhythmSpeed * 100)}%`}
              onChange={(v) => onUpdate({ rhythmSpeed: v })}
            />
          </div>
        </ControlRow>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <ControlRow label="Shot 16 Layers">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <ToggleChip
            active={settings.showBandAndLenore}
            onClick={() => onUpdate({ showBandAndLenore: !settings.showBandAndLenore })}
            label="Lenore & Band"
            testId="shot16-toggle-band"
          />
          <ToggleChip
            active={settings.showNeighbors}
            onClick={() => onUpdate({ showNeighbors: !settings.showNeighbors })}
            label="Neighbors"
            testId="shot16-toggle-neighbors"
          />
          <ToggleChip
            active={settings.showPorchClutter}
            onClick={() => onUpdate({ showPorchClutter: !settings.showPorchClutter })}
            label="Porch Props"
            testId="shot16-toggle-clutter"
          />
          <ToggleChip
            active={settings.showRibbonsAndFg}
            onClick={() => onUpdate({ showRibbonsAndFg: !settings.showRibbonsAndFg })}
            label="Ribbons & Grass"
            testId="shot16-toggle-ribbons"
          />
          <ToggleChip
            active={settings.showGoldenFx}
            onClick={() => onUpdate({ showGoldenFx: !settings.showGoldenFx })}
            label="Golden Shader FX"
            testId="shot16-toggle-fx"
          />
        </div>
      </ControlRow>
    </div>
  );
};
