import React from "react";
import { Captions, CaptionsOff } from "lucide-react";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import { type BaseShot41To50Settings } from "../logic/sotrShot41To50Base";
import {
  SHOT41_START_SEC, SHOT41_DURATION_SEC, SHOT41_TOTAL_TICKS,
  SHOT42_START_SEC, SHOT42_DURATION_SEC, SHOT42_TOTAL_TICKS,
  SHOT43_START_SEC, SHOT43_DURATION_SEC, SHOT43_TOTAL_TICKS,
  SHOT44_START_SEC, SHOT44_DURATION_SEC, SHOT44_TOTAL_TICKS,
  SHOT45_START_SEC, SHOT45_DURATION_SEC, SHOT45_TOTAL_TICKS,
} from "../logic/sotrShot41To45State";
import {
  SHOT46_START_SEC, SHOT46_DURATION_SEC, SHOT46_TOTAL_TICKS,
  SHOT47_START_SEC, SHOT47_DURATION_SEC, SHOT47_TOTAL_TICKS,
  SHOT48_START_SEC, SHOT48_DURATION_SEC, SHOT48_TOTAL_TICKS,
  SHOT49_START_SEC, SHOT49_DURATION_SEC, SHOT49_TOTAL_TICKS,
  SHOT50_START_SEC, SHOT50_DURATION_SEC, SHOT50_TOTAL_TICKS,
} from "../logic/sotrShot46To50State";
import { type SotrShot41To50Bundle } from "./useSotrShot41To50States";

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

function GenericDock41To50<TPhase extends string>(m: DockMeta<TPhase>) {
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

export const SotrShotDockSwitch41To50: React.FC<{ activeShot: SotrShotTag; bundle: SotrShot41To50Bundle }> = ({ activeShot, bundle: b }) => {
  switch (activeShot) {
    case "shot41":
      return <GenericDock41To50 startSec={SHOT41_START_SEC} durationSec={SHOT41_DURATION_SEC} totalTicks={SHOT41_TOTAL_TICKS} sliderLabel="Shock Energy" phaseOptions={[{ id: "auto", label: "Auto Brawl" }, { id: "lunge", label: "Lunge" }, { id: "stun", label: "Stun Batons" }]} layerLabels={["Fighters & Guards", "Scattering Tributes", "Arcs & Chalk FX", "Gym & Balcony"]} settings={b.shot41} onUpdate={(p) => b.setShot41((prev) => ({ ...prev, ...p }))} />;
    case "shot42":
      return <GenericDock41To50 startSec={SHOT42_START_SEC} durationSec={SHOT42_DURATION_SEC} totalTicks={SHOT42_TOTAL_TICKS} sliderLabel="Holo Glow" phaseOptions={[{ id: "auto", label: "Auto Pan" }, { id: "scoreboard", label: "Score 1" }, { id: "smirk", label: "Smirk" }]} layerLabels={["Haymitch", "Maysilee & Wyatt", "Scoreboard FX", "Lounge Skyline"]} settings={b.shot42} onUpdate={(p) => b.setShot42((prev) => ({ ...prev, ...p }))} />;
    case "shot43":
      return <GenericDock41To50 startSec={SHOT43_START_SEC} durationSec={SHOT43_DURATION_SEC} totalTicks={SHOT43_TOTAL_TICKS} sliderLabel="Daylight Bloom" phaseOptions={[{ id: "auto", label: "Auto Lift" }, { id: "tube", label: "Launch Tube" }, { id: "emerge", label: "Arena Rise" }]} layerLabels={["Haymitch", "Flanking Tributes", "Bloom & Pollen", "Meadow & Horn"]} settings={b.shot43} onUpdate={(p) => b.setShot43((prev) => ({ ...prev, ...p }))} />;
    case "shot44":
      return <GenericDock41To50 startSec={SHOT44_START_SEC} durationSec={SHOT44_DURATION_SEC} totalTicks={SHOT44_TOTAL_TICKS} sliderLabel="Flower Breeze" phaseOptions={[{ id: "auto", label: "Auto Glide" }, { id: "flowers", label: "Flower Rows" }, { id: "mountain", label: "Snow Peak" }]} layerLabels={["Haymitch", "Dazzled Tributes", "Butterflies & Rays", "Meadow Horizon"]} settings={b.shot44} onUpdate={(p) => b.setShot44((prev) => ({ ...prev, ...p }))} />;
    case "shot45":
      return <GenericDock41To50 startSec={SHOT45_START_SEC} durationSec={SHOT45_DURATION_SEC} totalTicks={SHOT45_TOTAL_TICKS} sliderLabel="Gong Energy" phaseOptions={[{ id: "auto", label: "Auto Start" }, { id: "crouch", label: "Crouch" }, { id: "launch", label: "Gong Launch" }]} layerLabels={["Haymitch", "Distracted Kids", "Timer & Dust FX", "Cornucopia"]} settings={b.shot45} onUpdate={(p) => b.setShot45((prev) => ({ ...prev, ...p }))} />;
    case "shot46":
      return <GenericDock41To50 startSec={SHOT46_START_SEC} durationSec={SHOT46_DURATION_SEC} totalTicks={SHOT46_TOTAL_TICKS} sliderLabel="Petal Burst" phaseOptions={[{ id: "auto", label: "Auto Run" }, { id: "slide", label: "Grab Gear" }, { id: "escape", label: "Sprint Away" }]} layerLabels={["Haymitch", "Crates & Rivals", "Spear & Petals", "Cornucopia"]} settings={b.shot46} onUpdate={(p) => b.setShot46((prev) => ({ ...prev, ...p }))} />;
    case "shot47":
      return <GenericDock41To50 startSec={SHOT47_START_SEC} durationSec={SHOT47_DURATION_SEC} totalTicks={SHOT47_TOTAL_TICKS} sliderLabel="Clash Sparks" phaseOptions={[{ id: "auto", label: "Auto Melee" }, { id: "clash", label: "Blade Clash" }, { id: "maysilee", label: "Maysilee" }]} layerLabels={["Panache & Maysilee", "Background Duels", "Sparks & Dust", "Cornucopia"]} settings={b.shot47} onUpdate={(p) => b.setShot47((prev) => ({ ...prev, ...p }))} />;
    case "shot48":
      return <GenericDock41To50 startSec={SHOT48_START_SEC} durationSec={SHOT48_DURATION_SEC} totalTicks={SHOT48_TOTAL_TICKS} sliderLabel="Smoke Pulse" phaseOptions={[{ id: "auto", label: "Auto Pull-Back" }, { id: "ring", label: "14 Careers" }, { id: "wide", label: "18 Fallen" }]} layerLabels={["14 Careers", "18 Fallen", "Cannon Smoke", "Arena Ring"]} settings={b.shot48} onUpdate={(p) => b.setShot48((prev) => ({ ...prev, ...p }))} />;
    case "shot49":
      return <GenericDock41To50 startSec={SHOT49_START_SEC} durationSec={SHOT49_DURATION_SEC} totalTicks={SHOT49_TOTAL_TICKS} sliderLabel="Fern Sway" phaseOptions={[{ id: "auto", label: "Auto Chase" }, { id: "sprint", label: "Sprint" }, { id: "shelter", label: "Look Back" }]} layerLabels={["Haymitch", "Foreground Ferns", "Canopy Dust", "Arena Woods"]} settings={b.shot49} onUpdate={(p) => b.setShot49((prev) => ({ ...prev, ...p }))} />;
    case "shot50":
      return <GenericDock41To50 startSec={SHOT50_START_SEC} durationSec={SHOT50_DURATION_SEC} totalTicks={SHOT50_TOTAL_TICKS} sliderLabel="Ripple Speed" phaseOptions={[{ id: "auto", label: "Auto Sting" }, { id: "canteen", label: "Canteen" }, { id: "rabbit", label: "White Rabbit" }]} layerLabels={["Haymitch", "White Rabbit", "Ripples & Pollen", "Crystal Creek"]} settings={b.shot50} onUpdate={(p) => b.setShot50((prev) => ({ ...prev, ...p }))} />;
    default:
      return null;
  }
};
