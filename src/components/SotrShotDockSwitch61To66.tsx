import React from "react";
import { Captions, CaptionsOff } from "lucide-react";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import { type BaseShot41To50Settings } from "../logic/sotrShot41To50Base";
import {
  SHOT61_START_SEC, SHOT61_DURATION_SEC, SHOT61_TOTAL_TICKS,
  SHOT62_START_SEC, SHOT62_DURATION_SEC, SHOT62_TOTAL_TICKS,
  SHOT63_START_SEC, SHOT63_DURATION_SEC, SHOT63_TOTAL_TICKS,
  SHOT64_START_SEC, SHOT64_DURATION_SEC, SHOT64_TOTAL_TICKS,
  SHOT65_START_SEC, SHOT65_DURATION_SEC, SHOT65_TOTAL_TICKS,
  SHOT66_START_SEC, SHOT66_DURATION_SEC, SHOT66_TOTAL_TICKS,
} from "../logic/sotrShot61To66State";
import { type SotrShot61To66Bundle } from "./useSotrShot61To66States";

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

function GenericDock61To66<TPhase extends string>(m: DockMeta<TPhase>) {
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

export const SotrShotDockSwitch61To66: React.FC<{ activeShot: SotrShotTag; bundle: SotrShot61To66Bundle }> = ({ activeShot, bundle: b }) => {
  switch (activeShot) {
    case "shot61":
      return <GenericDock61To66 startSec={SHOT61_START_SEC} durationSec={SHOT61_DURATION_SEC} totalTicks={SHOT61_TOTAL_TICKS} sliderLabel="Torch Glow" phaseOptions={[{ id: "auto", label: "Auto Hatch" }, { id: "pry", label: "Pry Open" }, { id: "descend", label: "Descend" }]} layerLabels={["Haymitch", "Ampert & Hatch", "Mist & GLSL FX", "Moonlit Berm"]} settings={b.shot61} onUpdate={(p) => b.setShot61((prev) => ({ ...prev, ...p }))} />;
    case "shot62":
      return <GenericDock61To66 startSec={SHOT62_START_SEC} durationSec={SHOT62_DURATION_SEC} totalTicks={SHOT62_TOTAL_TICKS} sliderLabel="Pressure Vibe" phaseOptions={[{ id: "auto", label: "Auto Vault" }, { id: "strap", label: "Strap Charge" }, { id: "fuse", label: "Light Fuse" }]} layerLabels={["Haymitch", "HYDRO-04 Tank", "Steam & Fuse FX", "Sub-A Vault"]} settings={b.shot62} onUpdate={(p) => b.setShot62((prev) => ({ ...prev, ...p }))} />;
    case "shot63":
      return <GenericDock61To66 startSec={SHOT63_START_SEC} durationSec={SHOT63_DURATION_SEC} totalTicks={SHOT63_TOTAL_TICKS} sliderLabel="Torch Flare" phaseOptions={[{ id: "auto", label: "Auto Shaft" }, { id: "bats", label: "Swing Torch" }, { id: "belt", label: "Cinch Belt" }]} layerLabels={["Haymitch", "Bat Mutts", "Embers & GLSL", "Vertical Shaft"]} settings={b.shot63} onUpdate={(p) => b.setShot63((prev) => ({ ...prev, ...p }))} />;
    case "shot64":
      return <GenericDock61To66 startSec={SHOT64_START_SEC} durationSec={SHOT64_DURATION_SEC} totalTicks={SHOT64_TOTAL_TICKS} sliderLabel="Blast Force" phaseOptions={[{ id: "auto", label: "Auto Flood" }, { id: "blast", label: "Tank Blast" }, { id: "flood", label: "Tidal Wave" }]} layerLabels={["Haymitch", "Swept Bats", "Flood & Arcs", "Cracked Shaft"]} settings={b.shot64} onUpdate={(p) => b.setShot64((prev) => ({ ...prev, ...p }))} />;
    case "shot65":
      return <GenericDock61To66 startSec={SHOT65_START_SEC} durationSec={SHOT65_DURATION_SEC} totalTicks={SHOT65_TOTAL_TICKS} sliderLabel="Foam Surge" phaseOptions={[{ id: "auto", label: "Auto Outbreak" }, { id: "emerge", label: "Hatch Exit" }, { id: "swarm", label: "Gold Wave" }]} layerLabels={["Haymitch", "Ampert & Pack", "Spray & GLSL", "Moonlit Hatch"]} settings={b.shot65} onUpdate={(p) => b.setShot65((prev) => ({ ...prev, ...p }))} />;
    case "shot66":
      return <GenericDock61To66 startSec={SHOT66_START_SEC} durationSec={SHOT66_DURATION_SEC} totalTicks={SHOT66_TOTAL_TICKS} sliderLabel="Vortex Power" phaseOptions={[{ id: "auto", label: "Auto Swarm" }, { id: "slash", label: "Axe Slash" }, { id: "engulf", label: "Gold Vortex" }]} layerLabels={["Haymitch", "Ampert & Burrow", "Storm & Dirt FX", "Oak Clearing"]} settings={b.shot66} onUpdate={(p) => b.setShot66((prev) => ({ ...prev, ...p }))} />;
    default:
      return null;
  }
};
