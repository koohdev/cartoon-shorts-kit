import React from "react";
import { Captions, CaptionsOff } from "lucide-react";
import {
  SHOT18_START_SEC,
  SHOT18_TOTAL_TICKS,
  type Shot18PhaseId,
  type Shot18Settings,
} from "../logic/sotrShot18State";

interface SotrShot18DockProps {
  settings: Shot18Settings;
  onUpdate: (patch: Partial<Shot18Settings>) => void;
}

const PHASE_OPTIONS: Array<{ id: Shot18PhaseId; label: string }> = [
  { id: "auto", label: "Auto 5s" },
  { id: "stage", label: "Stage Wide" },
  { id: "drusilla", label: "Drusilla" },
  { id: "bowls", label: "Crystal Bowls" },
];

export const SotrShot18Dock: React.FC<SotrShot18DockProps> = ({ settings, onUpdate }) => {
  const displaySec = SHOT18_START_SEC + (settings.playbackTick / (SHOT18_TOTAL_TICKS - 1)) * 5.0;

  return (
    <div className="flex flex-col gap-3.5 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 font-semibold uppercase tracking-wider text-[#8C98B2]">Camera</span>
          {PHASE_OPTIONS.map((opt) => {
            const active = settings.phaseMode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => onUpdate({ phaseMode: opt.id })}
                className={`min-h-[30px] rounded-md px-2.5 font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#F5B942]/20 text-[#FFE19A] ring-1 ring-[#F5B942]/60"
                    : "bg-white/[0.05] text-[#A8B4CE] hover:bg-white/[0.1] hover:text-white"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          aria-pressed={settings.showCaptions}
          onClick={() => onUpdate({ showCaptions: !settings.showCaptions })}
          className={`inline-flex min-h-[30px] items-center gap-1.5 rounded-md px-2.5 font-semibold cursor-pointer ${
            settings.showCaptions ? "bg-white/[0.12] text-[#FAF5E8]" : "bg-white/[0.04] text-[#8B97B4]"
          }`}
        >
          {settings.showCaptions ? <Captions className="h-3.5 w-3.5" /> : <CaptionsOff className="h-3.5 w-3.5" />}
          <span>Captions</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <label className="flex flex-col gap-1">
          <span className="flex justify-between text-[#9BA8C2]">
            <span>Time</span>
            <span className="font-mono text-[#E8DEC8]">{displaySec.toFixed(2)}s</span>
          </span>
          <input
            type="range"
            min={0}
            max={SHOT18_TOTAL_TICKS - 1}
            value={settings.playbackTick}
            onChange={(e) => onUpdate({ phaseMode: "auto", playbackTick: Number(e.target.value) })}
            className="accent-[#F5B942]"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="flex justify-between text-[#9BA8C2]">
            <span>Stage Wind</span>
            <span className="font-mono text-[#E8DEC8]">{Math.round(settings.windStrength * 100)}%</span>
          </span>
          <input
            type="range"
            min={0.3}
            max={1.8}
            step={0.05}
            value={settings.windStrength}
            onChange={(e) => onUpdate({ windStrength: Number(e.target.value) })}
            className="accent-[#F5B942]"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="flex justify-between text-[#9BA8C2]">
            <span>Flash Glint</span>
            <span className="font-mono text-[#E8DEC8]">{Math.round(settings.flashIntensity * 100)}%</span>
          </span>
          <input
            type="range"
            min={0.1}
            max={1.8}
            step={0.05}
            value={settings.flashIntensity}
            onChange={(e) => onUpdate({ flashIntensity: Number(e.target.value) })}
            className="accent-[#F5B942]"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ["showDrusilla", "Drusilla Sickle"],
            ["showPeacekeepers", "Peacekeepers"],
            ["showBowlsAndCameras", "Bowls & Cameras"],
            ["showForegroundMic", "Chrome Mic"],
            ["showStageFx", "Flash & Dust FX"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={settings[key]}
            onClick={() => onUpdate({ [key]: !settings[key] })}
            className={`min-h-[28px] rounded px-2.5 text-[11px] font-medium cursor-pointer ${
              settings[key]
                ? "bg-[#F5B942]/16 text-[#FFE29D] ring-1 ring-[#F5B942]/45"
                : "bg-white/[0.04] text-[#7D88A3] hover:text-[#CBD5E1]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};
