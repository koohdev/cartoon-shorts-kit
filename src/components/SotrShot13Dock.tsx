import React from "react";
import {
  SHOT13_DURATION_SEC,
  SHOT13_START_SEC,
  SHOT13_TOTAL_TICKS,
  type Shot13PhaseId,
  type Shot13Settings,
} from "../logic/sotrShot13State";
import {
  ChoiceButton,
  ControlRow,
  SegmentedGroup,
  SliderControl,
  ToggleChip,
} from "./DockPrimitives";

const PHASE_OPTIONS: Array<{ id: Shot13PhaseId; label: string }> = [
  { id: "auto", label: "Auto 5s" },
  { id: "still", label: "Copper Still" },
  { id: "bench", label: "Cork Bench" },
  { id: "door", label: "Side Door" },
];

export const SotrShot13Dock: React.FC<{
  tab: "shot" | "layers";
  settings: Shot13Settings;
  onUpdate: (patch: Partial<Shot13Settings>) => void;
}> = ({ tab, settings, onUpdate }) => {
  const sec = (
    SHOT13_START_SEC +
    (settings.playbackTick / (SHOT13_TOTAL_TICKS - 1)) * SHOT13_DURATION_SEC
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
                  testId={`shot13-phase-${p.id}`}
                />
              ))}
            </SegmentedGroup>
            <ToggleChip
              active={settings.showCaptions}
              onClick={() => onUpdate({ showCaptions: !settings.showCaptions })}
              label="Captions"
              testId="shot13-toggle-captions"
            />
          </div>
        </ControlRow>
        <ControlRow label="Back-Shed" bordered>
          <div className="flex flex-wrap items-center gap-4 min-w-0">
            <SliderControl
              id="shot13-scrub-slider"
              label="Time"
              value={settings.playbackTick}
              min={0}
              max={SHOT13_TOTAL_TICKS - 1}
              step={1}
              display={`${sec}s`}
              onChange={(v) =>
                onUpdate({ playbackTick: Math.round(v), phaseMode: "auto", playing: false })
              }
            />
            <SliderControl
              id="shot13-steam-slider"
              label="Steam"
              value={settings.steamDensity}
              min={0.3}
              max={1.8}
              step={0.05}
              display={`${Math.round(settings.steamDensity * 100)}%`}
              onChange={(v) => onUpdate({ steamDensity: v })}
            />
            <SliderControl
              id="shot13-lantern-slider"
              label="Lantern Warmth"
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
      <ControlRow label="Shot 13 Layers">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <ToggleChip
            active={settings.showCastAndSatchel}
            onClick={() => onUpdate({ showCastAndSatchel: !settings.showCastAndSatchel })}
            label="Hattie & Haymitch"
            testId="shot13-toggle-cast"
          />
          <ToggleChip
            active={settings.showStillAndBarrels}
            onClick={() => onUpdate({ showStillAndBarrels: !settings.showStillAndBarrels })}
            label="Copper Still & Barrels"
            testId="shot13-toggle-still"
          />
          <ToggleChip
            active={settings.showAlleyAndMiners}
            onClick={() => onUpdate({ showAlleyAndMiners: !settings.showAlleyAndMiners })}
            label="Alley & Miners"
            testId="shot13-toggle-alley"
          />
          <ToggleChip
            active={settings.showForegroundWeeds}
            onClick={() => onUpdate({ showForegroundWeeds: !settings.showForegroundWeeds })}
            label="Mossy Steps & Weeds"
            testId="shot13-toggle-weeds"
          />
          <ToggleChip
            active={settings.showStillShaderFx}
            onClick={() => onUpdate({ showStillShaderFx: !settings.showStillShaderFx })}
            label="Steam & Fire FX"
            testId="shot13-toggle-fx"
          />
        </div>
      </ControlRow>
    </div>
  );
};
