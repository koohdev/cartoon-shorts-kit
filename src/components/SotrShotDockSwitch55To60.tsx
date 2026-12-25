import React from "react";
import { Captions, CaptionsOff } from "lucide-react";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import { type BaseShot41To50Settings } from "../logic/sotrShot41To50Base";
import {
  SHOT55_START_SEC, SHOT55_DURATION_SEC, SHOT55_TOTAL_TICKS,
  SHOT56_START_SEC, SHOT56_DURATION_SEC, SHOT56_TOTAL_TICKS,
  SHOT57_START_SEC, SHOT57_DURATION_SEC, SHOT57_TOTAL_TICKS,
  SHOT58_START_SEC, SHOT58_DURATION_SEC, SHOT58_TOTAL_TICKS,
  SHOT59_START_SEC, SHOT59_DURATION_SEC, SHOT59_TOTAL_TICKS,
  SHOT60_START_SEC, SHOT60_DURATION_SEC, SHOT60_TOTAL_TICKS,
} from "../logic/sotrShot55To60State";
import {
  SHOT90_START_SEC, SHOT90_DURATION_SEC, SHOT90_TOTAL_TICKS,
} from "../logic/sotrShot90State";
import { type SotrShot55To60Bundle } from "./useSotrShot55To60States";

interface DockMeta<TPhase extends string> {
  startSec: number;
  durationSec: number;
  totalTicks: number;
  sliderLabel: string;
  phaseOptions: ReadonlyArray<{ id: TPhase; label: string }>;
  layerLabels: readonly [string, string, string, string];
  settings: BaseShot41To50Settings<TPhase>;
  onUpdate: (p: Partial<BaseShot41To50Settings<TPhase>>) => void;
}

function GenericDock55To60<TPhase extends string>(m: DockMeta<TPhase>) {
  const s = m.settings;
  const displaySec = m.startSec + (s.playbackTick / (m.totalTicks - 1)) * m.durationSec;
  const toggles = [
    { label: m.layerLabels[0], active: s.layerHero, key: "layerHero" as const },
    { label: m.layerLabels[1], active: s.layerSupport, key: "layerSupport" as const },
    { label: m.layerLabels[2], active: s.layerFx, key: "layerFx" as const },
    { label: m.layerLabels[3], active: s.layerBackdrop, key: "layerBackdrop" as const },
  ];
  return (
    <div className="flex flex-col gap-3 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 font-semibold uppercase tracking-wider text-[#8C98B2]">Beat</span>
          {m.phaseOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              aria-pressed={s.phaseMode === opt.id}
              onClick={() => m.onUpdate({ phaseMode: opt.id })}
              className={`min-h-[30px] rounded-md px-2.5 font-semibold cursor-pointer ${
                s.phaseMode === opt.id
                  ? "bg-[#F5B942]/20 text-[#FFE19A] ring-1 ring-[#F5B942]/60"
                  : "bg-white/[0.05] text-[#A8B4CE] hover:bg-white/[0.1] hover:text-white"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-pressed={s.showCaptions}
          onClick={() => m.onUpdate({ showCaptions: !s.showCaptions })}
          className={`inline-flex min-h-[30px] items-center gap-1.5 rounded-md px-2.5 font-semibold cursor-pointer ${
            s.showCaptions ? "bg-white/[0.12] text-[#FAF5E8]" : "bg-white/[0.04] text-[#8B97B4]"
          }`}
        >
          {s.showCaptions ? <Captions className="h-3.5 w-3.5" /> : <CaptionsOff className="h-3.5 w-3.5" />}
          <span>Captions</span>
        </button>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1">
          <span className="flex justify-between text-[#9BA8C2]"><span>Time</span><span className="font-mono text-[#E8DEC8]">{displaySec.toFixed(2)}s</span></span>
          <input type="range" min={0} max={m.totalTicks - 1} value={s.playbackTick} onChange={(e) => m.onUpdate({ phaseMode: "auto" as TPhase, playbackTick: Number(e.target.value) })} className="accent-[#F5B942]" />
        </label>
        <label className="flex flex-col gap-1">
          <span className="flex justify-between text-[#9BA8C2]"><span>{m.sliderLabel}</span><span className="font-mono text-[#E8DEC8]">{Math.round(s.intensity * 100)}%</span></span>
          <input type="range" min={0.3} max={1.6} step={0.05} value={s.intensity} onChange={(e) => m.onUpdate({ intensity: Number(e.target.value) })} className="accent-[#F5B942]" />
        </label>
      </div>
      <div className="flex flex-wrap gap-2">
        {toggles.map((t) => (
          <button
            key={t.key}
            type="button"
            aria-pressed={t.active}
            onClick={() => m.onUpdate({ [t.key]: !t.active })}
            className={`min-h-[28px] rounded px-2.5 text-[11px] font-medium cursor-pointer ${
              t.active ? "bg-[#F5B942]/16 text-[#FFE29D] ring-1 ring-[#F5B942]/45" : "bg-white/[0.04] text-[#7D88A3]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export const SotrShotDockSwitch55To60: React.FC<{ activeShot: SotrShotTag; bundle: SotrShot55To60Bundle }> = ({ activeShot, bundle: b }) => {
  switch (activeShot) {
    case "shot55":
      return <GenericDock55To60 startSec={SHOT55_START_SEC} durationSec={SHOT55_DURATION_SEC} totalTicks={SHOT55_TOTAL_TICKS} sliderLabel="Toxic Pollen" phaseOptions={[{ id: "auto", label: "Auto" }, { id: "inhale", label: "Inhale" }, { id: "collapse", label: "Collapse" }, { id: "cradle", label: "Cradle" }]} layerLabels={["Lou Lou & Haymitch", "Bee-Balm Blooms", "Pollen Haze", "Meadow & Berm"]} settings={b.shot55} onUpdate={(p) => b.setShot55((prev) => ({ ...prev, ...p }))} />;
    case "shot56":
      return <GenericDock55To60 startSec={SHOT56_START_SEC} durationSec={SHOT56_DURATION_SEC} totalTicks={SHOT56_TOTAL_TICKS} sliderLabel="Thruster Wind" phaseOptions={[{ id: "auto", label: "Auto" }, { id: "hovercraft", label: "Hovercraft" }, { id: "swarm", label: "Swarm" }, { id: "sprint", label: "Sprint" }]} layerLabels={["Haymitch & Lou Lou", "Craft & Swarm", "Foreground FX", "Hillside & Hatch"]} settings={b.shot56} onUpdate={(p) => b.setShot56((prev) => ({ ...prev, ...p }))} />;
    case "shot57":
      return <GenericDock55To60 startSec={SHOT57_START_SEC} durationSec={SHOT57_DURATION_SEC} totalTicks={SHOT57_TOTAL_TICKS} sliderLabel="Shock Power" phaseOptions={[{ id: "auto", label: "Auto" }, { id: "shock", label: "Shocks" }, { id: "tumble", label: "Tumble" }, { id: "gas_pit", label: "Gas Pit" }]} layerLabels={["Haymitch", "Swarm & Pods", "Fumes & FX", "Pit Walls"]} settings={b.shot57} onUpdate={(p) => b.setShot57((prev) => ({ ...prev, ...p }))} />;
    case "shot58":
      return <GenericDock55To60 startSec={SHOT58_START_SEC} durationSec={SHOT58_DURATION_SEC} totalTicks={SHOT58_TOTAL_TICKS} sliderLabel="Fire Intensity" phaseOptions={[{ id: "auto", label: "Auto" }, { id: "strike", label: "Flint Strike" }, { id: "inferno", label: "Inferno" }, { id: "aftermath", label: "Shield" }]} layerLabels={["Haymitch & Cloak", "Fire Column", "Corner Flames", "Scorched Pit"]} settings={b.shot58} onUpdate={(p) => b.setShot58((prev) => ({ ...prev, ...p }))} />;
    case "shot59":
      return <GenericDock55To60 startSec={SHOT59_START_SEC} durationSec={SHOT59_DURATION_SEC} totalTicks={SHOT59_TOTAL_TICKS} sliderLabel="Grind Sparks" phaseOptions={[{ id: "auto", label: "Auto" }, { id: "zip", label: "Last Bugs" }, { id: "jam", label: "Jam Branch" }, { id: "locked", label: "Locked" }]} layerLabels={["Haymitch & Torch", "2.5D Hatch & Branch", "Moss & FX", "Hillside"]} settings={b.shot59} onUpdate={(p) => b.setShot59((prev) => ({ ...prev, ...p }))} />;
    case "shot60":
      return <GenericDock55To60 startSec={SHOT60_START_SEC} durationSec={SHOT60_DURATION_SEC} totalTicks={SHOT60_TOTAL_TICKS} sliderLabel="Golden Glow" phaseOptions={[{ id: "auto", label: "Auto" }, { id: "show", label: "Charges" }, { id: "click", label: "Cap Click" }, { id: "nod", label: "Fuse Nod" }]} layerLabels={["Ampert & Haymitch", "Log & Charges", "Ferns & Clover", "Sunlit Woods"]} settings={b.shot60} onUpdate={(p) => b.setShot60((prev) => ({ ...prev, ...p }))} />;
    case "shot90":
      return <GenericDock55To60 startSec={SHOT90_START_SEC} durationSec={SHOT90_DURATION_SEC} totalTicks={SHOT90_TOTAL_TICKS} sliderLabel="Sunrise & CRT" phaseOptions={[{ id: "auto", label: "Auto" }, { id: "match_cut", label: "Match Cut" }, { id: "pour", label: "Pour Liquor" }, { id: "look_up", label: "Katniss TV" }, { id: "sunrise_fade", label: "Sunrise" }]} layerLabels={["Haymitch", "TV & Crowd", "Rain & Glow", "2.5D Kitchen"]} settings={b.shot90} onUpdate={(p) => b.setShot90((prev) => ({ ...prev, ...p }))} />;
    default:
      return null;
  }
};
