import React from "react";
import { Captions, CaptionsOff } from "lucide-react";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import { type BaseShot41To50Settings } from "../logic/sotrShot41To50Base";
import {
  SHOT67_START_SEC, SHOT67_DURATION_SEC, SHOT67_TOTAL_TICKS,
  SHOT68_START_SEC, SHOT68_DURATION_SEC, SHOT68_TOTAL_TICKS,
  SHOT69_START_SEC, SHOT69_DURATION_SEC, SHOT69_TOTAL_TICKS,
  SHOT70_START_SEC, SHOT70_DURATION_SEC, SHOT70_TOTAL_TICKS,
  SHOT71_START_SEC, SHOT71_DURATION_SEC, SHOT71_TOTAL_TICKS,
  SHOT72_START_SEC, SHOT72_DURATION_SEC, SHOT72_TOTAL_TICKS,
  SHOT73_START_SEC, SHOT73_DURATION_SEC, SHOT73_TOTAL_TICKS,
  SHOT74_START_SEC, SHOT74_DURATION_SEC, SHOT74_TOTAL_TICKS,
} from "../logic/sotrShot67To74State";
import {
  SHOT75_START_SEC, SHOT75_DURATION_SEC, SHOT75_TOTAL_TICKS,
  SHOT76_START_SEC, SHOT76_DURATION_SEC, SHOT76_TOTAL_TICKS,
  SHOT77_START_SEC, SHOT77_DURATION_SEC, SHOT77_TOTAL_TICKS,
  SHOT78_START_SEC, SHOT78_DURATION_SEC, SHOT78_TOTAL_TICKS,
  SHOT79_START_SEC, SHOT79_DURATION_SEC, SHOT79_TOTAL_TICKS,
  SHOT80_START_SEC, SHOT80_DURATION_SEC, SHOT80_TOTAL_TICKS,
  SHOT81_START_SEC, SHOT81_DURATION_SEC, SHOT81_TOTAL_TICKS,
  SHOT82_START_SEC, SHOT82_DURATION_SEC, SHOT82_TOTAL_TICKS,
} from "../logic/sotrShot75To82State";
import { type SotrShot67To82Bundle } from "./useSotrShot67To82States";

function Dock67To82<P extends string>(m: {
  startSec: number; durationSec: number; totalTicks: number; sliderLabel: string;
  phaseOptions: ReadonlyArray<{ id: P; label: string }>;
  layerLabels: readonly [string, string, string, string];
  settings: BaseShot41To50Settings<P>;
  onUpdate: (p: Partial<BaseShot41To50Settings<P>>) => void;
}) {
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
          <span className="mr-1 font-semibold uppercase tracking-wider text-[#8C98B2]">Camera</span>
          {m.phaseOptions.map((opt) => (
            <button key={opt.id} type="button" aria-pressed={s.phaseMode === opt.id} onClick={() => m.onUpdate({ phaseMode: opt.id })} className={`min-h-[30px] rounded-md px-2.5 font-semibold cursor-pointer ${s.phaseMode === opt.id ? "bg-[#F5B942]/20 text-[#FFE19A] ring-1 ring-[#F5B942]/60" : "bg-white/[0.05] text-[#A8B4CE] hover:bg-white/[0.1] hover:text-white"}`}>{opt.label}</button>
          ))}
        </div>
        <button type="button" aria-pressed={s.showCaptions} onClick={() => m.onUpdate({ showCaptions: !s.showCaptions })} className={`inline-flex min-h-[30px] items-center gap-1.5 rounded-md px-2.5 font-semibold cursor-pointer ${s.showCaptions ? "bg-white/[0.12] text-[#FAF5E8]" : "bg-white/[0.04] text-[#8B97B4]"}`}>
          {s.showCaptions ? <Captions className="h-3.5 w-3.5" /> : <CaptionsOff className="h-3.5 w-3.5" />}<span>Captions</span>
        </button>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1"><span className="flex justify-between text-[#9BA8C2]"><span>Time</span><span className="font-mono text-[#E8DEC8]">{displaySec.toFixed(2)}s</span></span><input type="range" min={0} max={m.totalTicks - 1} value={s.playbackTick} onChange={(e) => m.onUpdate({ phaseMode: "auto" as P, playbackTick: Number(e.target.value) })} className="accent-[#F5B942]" /></label>
        <label className="flex flex-col gap-1"><span className="flex justify-between text-[#9BA8C2]"><span>{m.sliderLabel}</span><span className="font-mono text-[#E8DEC8]">{Math.round(s.intensity * 100)}%</span></span><input type="range" min={0.3} max={1.6} step={0.05} value={s.intensity} onChange={(e) => m.onUpdate({ intensity: Number(e.target.value) })} className="accent-[#F5B942]" /></label>
      </div>
      <div className="flex flex-wrap gap-2">
        {toggles.map((t) => (
          <button key={t.key} type="button" aria-pressed={t.active} onClick={() => m.onUpdate({ [t.key]: !t.active })} className={`min-h-[28px] rounded px-2.5 text-[11px] font-medium cursor-pointer ${t.active ? "bg-[#F5B942]/16 text-[#FFE29D] ring-1 ring-[#F5B942]/45" : "bg-white/[0.04] text-[#7D88A3]"}`}>{t.label}</button>
        ))}
      </div>
    </div>
  );
}

export const SotrShotDockSwitch67To82: React.FC<{ activeShot: SotrShotTag; bundle: SotrShot67To82Bundle }> = ({ activeShot, bundle: b }) => {
  switch (activeShot) {
    case "shot67": return <Dock67To82 startSec={SHOT67_START_SEC} durationSec={SHOT67_DURATION_SEC} totalTicks={SHOT67_TOTAL_TICKS} sliderLabel="Spark Arcs" phaseOptions={[{ id: "auto", label: "Auto" }, { id: "hack", label: "Hack Roots" }, { id: "blackout", label: "Star Blackout" }]} layerLabels={["Haymitch", "Tree & Hatch", "Glitch FX", "Sky & Woods"]} settings={b.shot67} onUpdate={(p) => b.setShot67((v) => ({ ...v, ...p }))} />;
    case "shot68": return <Dock67To82 startSec={SHOT68_START_SEC} durationSec={SHOT68_DURATION_SEC} totalTicks={SHOT68_TOTAL_TICKS} sliderLabel="Magma Power" phaseOptions={[{ id: "auto", label: "Auto" }, { id: "switches", label: "Control Bay" }, { id: "eruption", label: "Volcano" }]} layerLabels={["Gamemakers", "Trees", "Magma FX", "Peak / Bay"]} settings={b.shot68} onUpdate={(p) => b.setShot68((v) => ({ ...v, ...p }))} />;
    case "shot69": return <Dock67To82 startSec={SHOT69_START_SEC} durationSec={SHOT69_DURATION_SEC} totalTicks={SHOT69_TOTAL_TICKS} sliderLabel="Ash Glow" phaseOptions={[{ id: "auto", label: "Auto" }, { id: "surge", label: "Lava Surge" }, { id: "ash", label: "Crystal Ash" }]} layerLabels={["4 Tributes", "Trees & Rocks", "Ash Shader", "Volcano"]} settings={b.shot69} onUpdate={(p) => b.setShot69((v) => ({ ...v, ...p }))} />;
    case "shot70": return <Dock67To82 startSec={SHOT70_START_SEC} durationSec={SHOT70_DURATION_SEC} totalTicks={SHOT70_TOTAL_TICKS} sliderLabel="Rain & Steam" phaseOptions={[{ id: "auto", label: "Auto" }, { id: "shelter", label: "Oak Roots" }, { id: "north", label: "Look North" }]} layerLabels={["Haymitch", "Roots & Rock", "Rain FX", "Hedge Horizon"]} settings={b.shot70} onUpdate={(p) => b.setShot70((v) => ({ ...v, ...p }))} />;
    case "shot71": return <Dock67To82 startSec={SHOT71_START_SEC} durationSec={SHOT71_DURATION_SEC} totalTicks={SHOT71_TOTAL_TICKS} sliderLabel="Lava Steam" phaseOptions={[{ id: "auto", label: "Auto" }, { id: "crust", label: "Lava Crust" }, { id: "gap", label: "Hedge Gap" }]} layerLabels={["Haymitch", "Trees & Rocks", "Steam FX", "Lava & Hedge"]} settings={b.shot71} onUpdate={(p) => b.setShot71((v) => ({ ...v, ...p }))} />;
    case "shot72": return <Dock67To82 startSec={SHOT72_START_SEC} durationSec={SHOT72_DURATION_SEC} totalTicks={SHOT72_TOTAL_TICKS} sliderLabel="Rabbit Pace" phaseOptions={[{ id: "auto", label: "Auto" }, { id: "maze", label: "Maze Exit" }, { id: "ambush", label: "3 Careers" }]} layerLabels={["Haymitch", "Careers & Rabbit", "FG Boulder", "Hedge Maze"]} settings={b.shot72} onUpdate={(p) => b.setShot72((v) => ({ ...v, ...p }))} />;
    case "shot73": return <Dock67To82 startSec={SHOT73_START_SEC} durationSec={SHOT73_DURATION_SEC} totalTicks={SHOT73_TOTAL_TICKS} sliderLabel="Clash Sparks" phaseOptions={[{ id: "auto", label: "Auto" }, { id: "barba", label: "Barba" }, { id: "angler", label: "Angler" }]} layerLabels={["Haymitch", "Careers", "Sparks FX", "Hedge Wall"]} settings={b.shot73} onUpdate={(p) => b.setShot73((v) => ({ ...v, ...p }))} />;
    case "shot74": return <Dock67To82 startSec={SHOT74_START_SEC} durationSec={SHOT74_DURATION_SEC} totalTicks={SHOT74_TOTAL_TICKS} sliderLabel="Hedge Rustle" phaseOptions={[{ id: "auto", label: "Auto" }, { id: "sword", label: "Broadsword" }, { id: "dart", label: "Poison Dart" }]} layerLabels={["Panache", "Haymitch & Axe", "Dart FX", "Clearing"]} settings={b.shot74} onUpdate={(p) => b.setShot74((v) => ({ ...v, ...p }))} />;
    case "shot75": return <Dock67To82 startSec={SHOT75_START_SEC} durationSec={SHOT75_DURATION_SEC} totalTicks={SHOT75_TOTAL_TICKS} sliderLabel="Leaf Part" phaseOptions={[{ id: "auto", label: "Auto" }, { id: "emerge", label: "Blowgun" }, { id: "alliance", label: "Alliance" }]} layerLabels={["Maysilee & Haymitch", "Gear", "Leaves FX", "Clearing"]} settings={b.shot75} onUpdate={(p) => b.setShot75((v) => ({ ...v, ...p }))} />;
    case "shot76": return <Dock67To82 startSec={SHOT76_START_SEC} durationSec={SHOT76_DURATION_SEC} totalTicks={SHOT76_TOTAL_TICKS} sliderLabel="Quill Volley" phaseOptions={[{ id: "auto", label: "Auto" }, { id: "volley", label: "Tarp Shield" }, { id: "counter", label: "Axe Throw" }]} layerLabels={["Allies & Axe", "Porcupine Mutt", "Quills FX", "Forest Hollow"]} settings={b.shot76} onUpdate={(p) => b.setShot76((v) => ({ ...v, ...p }))} />;
    case "shot77": return <Dock67To82 startSec={SHOT77_START_SEC} durationSec={SHOT77_DURATION_SEC} totalTicks={SHOT77_TOTAL_TICKS} sliderLabel="Poppy Scatter" phaseOptions={[{ id: "auto", label: "Auto" }, { id: "crash", label: "Burst In" }, { id: "standoff", label: "3 Gamemakers" }]} layerLabels={["4 Tributes", "3 Gamemakers", "Poppies FX", "Berm Hatch"]} settings={b.shot77} onUpdate={(p) => b.setShot77((v) => ({ ...v, ...p }))} />;
    case "shot78": return <Dock67To82 startSec={SHOT78_START_SEC} durationSec={SHOT78_DURATION_SEC} totalTicks={SHOT78_TOTAL_TICKS} sliderLabel="Tear Gas" phaseOptions={[{ id: "auto", label: "Auto" }, { id: "strike", label: "Pit Clash" }, { id: "teargas", label: "Hovercraft Gas" }]} layerLabels={["Haymitch & Maysilee", "Hovercraft", "Gas Shader", "Berm & Pines"]} settings={b.shot78} onUpdate={(p) => b.setShot78((v) => ({ ...v, ...p }))} />;
    case "shot79": return <Dock67To82 startSec={SHOT79_START_SEC} durationSec={SHOT79_DURATION_SEC} totalTicks={SHOT79_TOTAL_TICKS} sliderLabel="Flame Surge" phaseOptions={[{ id: "auto", label: "Auto" }, { id: "torch", label: "Blowtorch" }, { id: "bugs", label: "Ladybugs" }]} layerLabels={["Allies", "Ladybug Mutts", "Pop FX", "Charred Tunnel"]} settings={b.shot79} onUpdate={(p) => b.setShot79((v) => ({ ...v, ...p }))} />;
    case "shot80": return <Dock67To82 startSec={SHOT80_START_SEC} durationSec={SHOT80_DURATION_SEC} totalTicks={SHOT80_TOTAL_TICKS} sliderLabel="Air Ripple" phaseOptions={[{ id: "auto", label: "Auto" }, { id: "pebble", label: "Force Field" }, { id: "split", label: "Split Off" }]} layerLabels={["Haymitch", "Maysilee", "Field Shader", "Cliff & Abyss"]} settings={b.shot80} onUpdate={(p) => b.setShot80((v) => ({ ...v, ...p }))} />;
    case "shot81": return <Dock67To82 startSec={SHOT81_START_SEC} durationSec={SHOT81_DURATION_SEC} totalTicks={SHOT81_TOTAL_TICKS} sliderLabel="Feathers" phaseOptions={[{ id: "auto", label: "Auto" }, { id: "dive", label: "Birds Dive" }, { id: "farewell", label: "Farewell" }]} layerLabels={["Allies", "Waterbird Mutts", "Feathers FX", "Hedge Clearing"]} settings={b.shot81} onUpdate={(p) => b.setShot81((v) => ({ ...v, ...p }))} />;
    case "shot82": return <Dock67To82 startSec={SHOT82_START_SEC} durationSec={SHOT82_DURATION_SEC} totalTicks={SHOT82_TOTAL_TICKS} sliderLabel="Forest Mist" phaseOptions={[{ id: "auto", label: "Auto" }, { id: "wellie", label: "Wellie (D6)" }, { id: "silka", label: "Silka Sharp" }]} layerLabels={["Characters", "Supports", "Mist FX", "Twilight Woods"]} settings={b.shot82} onUpdate={(p) => b.setShot82((v) => ({ ...v, ...p }))} />;
    default: return null;
  }
};
