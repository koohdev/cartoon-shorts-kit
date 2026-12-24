import React from "react";
import {
  SHOT4_DURATION_SEC,
  SHOT4_START_SEC,
  SHOT4_TOTAL_TICKS,
  type Shot4PhaseId,
  type Shot4Settings,
} from "../logic/sotrShot4State";
import {
  ChoiceButton,
  ControlRow,
  SegmentedGroup,
  SliderControl,
  ToggleChip,
} from "./DockPrimitives";

const PHASE_OPTIONS: Array<{ id: Shot4PhaseId; label: string }> = [
  { id: "auto", label: "Auto 5s" },
  { id: "glide", label: "Rooftop Glide" },
  { id: "unfurl", label: "Banner Unfurl" },
  { id: "square", label: "Wide Square" },
];

export const SotrShot4Dock: React.FC<{
  tab: "shot" | "layers";
  settings: Shot4Settings;
  onUpdate: (patch: Partial<Shot4Settings>) => void;
}> = ({ tab, settings, onUpdate }) => {
  const sec = (
    SHOT4_START_SEC +
    (settings.playbackTick / (SHOT4_TOTAL_TICKS - 1)) * SHOT4_DURATION_SEC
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
                  testId={`shot4-phase-${p.id}`}
                />
              ))}
            </SegmentedGroup>
            <ToggleChip
              active={settings.showCaptions}
              onClick={() => onUpdate({ showCaptions: !settings.showCaptions })}
              label="Captions"
              testId="shot4-toggle-captions"
            />
          </div>
        </ControlRow>
        <ControlRow label="Atmosphere" bordered>
          <div className="flex flex-wrap items-center gap-4 min-w-0">
            <SliderControl
              id="shot4-scrub-slider"
              label="Time"
              value={settings.playbackTick}
              min={0}
              max={SHOT4_TOTAL_TICKS - 1}
              step={1}
              display={`${sec}s`}
              onChange={(v) =>
                onUpdate({ playbackTick: Math.round(v), phaseMode: "auto", playing: false })
              }
            />
            <SliderControl
              id="shot4-wind-slider"
              label="Wind"
              value={settings.windStrength}
              min={0.3}
              max={1.6}
              step={0.05}
              display={`${Math.round(settings.windStrength * 100)}%`}
              onChange={(v) => onUpdate({ windStrength: v })}
            />
            <SliderControl
              id="shot4-smoke-slider"
              label="Smoke"
              value={settings.smokeDensity}
              min={0.2}
              max={1.6}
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
      <ControlRow label="Shot 4 Layers">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <ToggleChip
            active={settings.showBanners}
            onClick={() => onUpdate({ showBanners: !settings.showBanners })}
            label="50th Banners"
            testId="shot4-toggle-banners"
          />
          <ToggleChip
            active={settings.showCrowd}
            onClick={() => onUpdate({ showCrowd: !settings.showCrowd })}
            label="Reaping Crowd"
            testId="shot4-toggle-crowd"
          />
          <ToggleChip
            active={settings.showRoofs}
            onClick={() => onUpdate({ showRoofs: !settings.showRoofs })}
            label="Slate Roofs"
            testId="shot4-toggle-roofs"
          />
          <ToggleChip
            active={settings.showSmoke}
            onClick={() => onUpdate({ showSmoke: !settings.showSmoke })}
            label="Coal Smoke"
            testId="shot4-toggle-smoke"
          />
          <ToggleChip
            active={settings.showLeaves}
            onClick={() => onUpdate({ showLeaves: !settings.showLeaves })}
            label="Autumn Leaves"
            testId="shot4-toggle-leaves"
          />
        </div>
      </ControlRow>
    </div>
  );
};
