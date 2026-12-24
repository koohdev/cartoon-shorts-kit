import React from "react";
import {
  SHOT1_DURATION_SEC,
  SHOT1_TOTAL_TICKS,
  type HaymitchCameraPhase,
  type HaymitchShot1Settings,
} from "../logic/haymitchShot1State";
import {
  ChoiceButton,
  ControlRow,
  SegmentedGroup,
  SliderControl,
  ToggleChip,
} from "./DockPrimitives";

const PHASE_OPTIONS: Array<{ id: HaymitchCameraPhase; label: string }> = [
  { id: "auto", label: "Auto 5s" },
  { id: "impact", label: "Impact" },
  { id: "dolly", label: "Dolly Back" },
  { id: "wide", label: "Wide" },
];

export const HaymitchDockPanels: React.FC<{
  tab: "shot" | "layers";
  haymitch: HaymitchShot1Settings;
  onUpdateHaymitch: (patch: Partial<HaymitchShot1Settings>) => void;
}> = ({ tab, haymitch, onUpdateHaymitch }) => {
  const scrubSeconds = (
    (haymitch.playbackTick / (SHOT1_TOTAL_TICKS - 1)) *
    SHOT1_DURATION_SEC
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
                  active={haymitch.cameraPhase === p.id}
                  onClick={() => onUpdateHaymitch({ cameraPhase: p.id })}
                  label={p.label}
                  testId={`shot1-phase-${p.id}`}
                />
              ))}
            </SegmentedGroup>

            <ToggleChip
              active={haymitch.showCaptions}
              onClick={() => onUpdateHaymitch({ showCaptions: !haymitch.showCaptions })}
              label="Captions"
              testId="shot1-toggle-captions"
            />
          </div>
        </ControlRow>

        <ControlRow label="Dynamics" bordered>
          <div className="flex flex-wrap items-center gap-4 min-w-0">
            <SliderControl
              id="shot1-scrub-slider"
              label="Time"
              value={haymitch.playbackTick}
              min={0}
              max={SHOT1_TOTAL_TICKS - 1}
              step={1}
              display={`${scrubSeconds}s`}
              onChange={(v) =>
                onUpdateHaymitch({
                  playbackTick: Math.round(v),
                  cameraPhase: "auto",
                  playing: false,
                })
              }
            />
            <SliderControl
              id="shot1-blast-slider"
              label="Blast"
              value={haymitch.blastIntensity}
              min={0.4}
              max={1.6}
              step={0.05}
              display={`${Math.round(haymitch.blastIntensity * 100)}%`}
              onChange={(v) => onUpdateHaymitch({ blastIntensity: v })}
            />
            <SliderControl
              id="shot1-water-slider"
              label="Water Jet"
              value={haymitch.waterIntensity}
              min={0.3}
              max={1.6}
              step={0.05}
              display={`${Math.round(haymitch.waterIntensity * 100)}%`}
              onChange={(v) => onUpdateHaymitch({ waterIntensity: v })}
            />
          </div>
        </ControlRow>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <ControlRow label="Scene Props">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <ToggleChip
            active={haymitch.showDebris}
            onClick={() => onUpdateHaymitch({ showDebris: !haymitch.showDebris })}
            label="Bolts & Sparks"
            testId="shot1-toggle-debris"
          />
          <ToggleChip
            active={haymitch.showCables}
            onClick={() => onUpdateHaymitch({ showCables: !haymitch.showCables })}
            label="Swinging Cables"
            testId="shot1-toggle-cables"
          />
          <ToggleChip
            active={haymitch.showBatMutts}
            onClick={() => onUpdateHaymitch({ showBatMutts: !haymitch.showBatMutts })}
            label="Bat Mutts"
            testId="shot1-toggle-bats"
          />
        </div>
      </ControlRow>
    </div>
  );
};
