import React from "react";
import {
  SHOT7_DURATION_SEC,
  SHOT7_START_SEC,
  SHOT7_TOTAL_TICKS,
  type Shot7PhaseId,
  type Shot7Settings,
} from "../logic/sotrShot7State";
import {
  ChoiceButton,
  ControlRow,
  SegmentedGroup,
  SliderControl,
  ToggleChip,
} from "./DockPrimitives";

const PHASE_OPTIONS: Array<{ id: Shot7PhaseId; label: string }> = [
  { id: "auto", label: "Auto 5s" },
  { id: "wide", label: "Wide Square" },
  { id: "screen", label: "Wall Screen" },
  { id: "crowd", label: "Seam Crowd" },
];

export const SotrShot7Dock: React.FC<{
  tab: "shot" | "layers";
  settings: Shot7Settings;
  onUpdate: (patch: Partial<Shot7Settings>) => void;
}> = ({ tab, settings, onUpdate }) => {
  const sec = (
    SHOT7_START_SEC +
    (settings.playbackTick / (SHOT7_TOTAL_TICKS - 1)) * SHOT7_DURATION_SEC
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
                  testId={`shot7-phase-${p.id}`}
                />
              ))}
            </SegmentedGroup>
            <ToggleChip
              active={settings.showCaptions}
              onClick={() => onUpdate({ showCaptions: !settings.showCaptions })}
              label="Captions"
              testId="shot7-toggle-captions"
            />
          </div>
        </ControlRow>
        <ControlRow label="Broadcast" bordered>
          <div className="flex flex-wrap items-center gap-4 min-w-0">
            <SliderControl
              id="shot7-scrub-slider"
              label="Time"
              value={settings.playbackTick}
              min={0}
              max={SHOT7_TOTAL_TICKS - 1}
              step={1}
              display={`${sec}s`}
              onChange={(v) =>
                onUpdate({ playbackTick: Math.round(v), phaseMode: "auto", playing: false })
              }
            />
            <SliderControl
              id="shot7-static-slider"
              label="Static"
              value={settings.staticIntensity}
              min={0.2}
              max={1.6}
              step={0.05}
              display={`${Math.round(settings.staticIntensity * 100)}%`}
              onChange={(v) => onUpdate({ staticIntensity: v })}
            />
            <SliderControl
              id="shot7-glow-slider"
              label="Screen Glow"
              value={settings.screenGlow}
              min={0.4}
              max={1.6}
              step={0.05}
              display={`${Math.round(settings.screenGlow * 100)}%`}
              onChange={(v) => onUpdate({ screenGlow: v })}
            />
          </div>
        </ControlRow>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <ControlRow label="Shot 7 Layers">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <ToggleChip
            active={settings.showScreen}
            onClick={() => onUpdate({ showScreen: !settings.showScreen })}
            label="Wall Screen"
            testId="shot7-toggle-screen"
          />
          <ToggleChip
            active={settings.showCrowd}
            onClick={() => onUpdate({ showCrowd: !settings.showCrowd })}
            label="42 Citizens"
            testId="shot7-toggle-crowd"
          />
          <ToggleChip
            active={settings.showRail}
            onClick={() => onUpdate({ showRail: !settings.showRail })}
            label="Fence Rail"
            testId="shot7-toggle-rail"
          />
          <ToggleChip
            active={settings.showShacks}
            onClick={() => onUpdate({ showShacks: !settings.showShacks })}
            label="Seam Shacks"
            testId="shot7-toggle-shacks"
          />
          <ToggleChip
            active={settings.showSmoke}
            onClick={() => onUpdate({ showSmoke: !settings.showSmoke })}
            label="Chimney Smoke"
            testId="shot7-toggle-smoke"
          />
        </div>
      </ControlRow>
    </div>
  );
};
