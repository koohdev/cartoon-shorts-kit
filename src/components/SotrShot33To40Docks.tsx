import React from "react";
import { Captions, CaptionsOff } from "lucide-react";
import { SHOT33_START_SEC, SHOT33_TOTAL_TICKS, type Shot33PhaseId, type Shot33Settings } from "../logic/sotrShot33State";
import { SHOT34_START_SEC, SHOT34_TOTAL_TICKS, type Shot34PhaseId, type Shot34Settings } from "../logic/sotrShot34State";
import { SHOT35_START_SEC, SHOT35_TOTAL_TICKS, type Shot35PhaseId, type Shot35Settings } from "../logic/sotrShot35State";
import { SHOT36_START_SEC, SHOT36_TOTAL_TICKS, type Shot36PhaseId, type Shot36Settings } from "../logic/sotrShot36State";
import { SHOT37_START_SEC, SHOT37_TOTAL_TICKS, type Shot37PhaseId, type Shot37Settings } from "../logic/sotrShot37State";
import { SHOT38_START_SEC, SHOT38_TOTAL_TICKS, type Shot38PhaseId, type Shot38Settings } from "../logic/sotrShot38State";
import { SHOT39_START_SEC, SHOT39_TOTAL_TICKS, type Shot39PhaseId, type Shot39Settings } from "../logic/sotrShot39State";
import { SHOT40_START_SEC, SHOT40_TOTAL_TICKS, type Shot40PhaseId, type Shot40Settings } from "../logic/sotrShot40State";

interface BaseDockProps<TPhase extends string> {
  startSec: number;
  durationSec: number;
  totalTicks: number;
  playbackTick: number;
  phaseMode: TPhase;
  phaseOptions: ReadonlyArray<{ id: TPhase; label: string }>;
  sliderLabel: string;
  sliderValue: number;
  sliderMin?: number;
  sliderMax?: number;
  showCaptions: boolean;
  toggles: ReadonlyArray<{ label: string; active: boolean; onToggle: () => void }>;
  onPhase: (phase: TPhase) => void;
  onTick: (tick: number) => void;
  onSlider: (value: number) => void;
  onToggleCaptions: () => void;
}

function SotrReusableShotDock<TPhase extends string>(p: BaseDockProps<TPhase>) {
  const displaySec = p.startSec + (p.playbackTick / (p.totalTicks - 1)) * p.durationSec;
  return (
    <div className="flex flex-col gap-3 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 font-semibold uppercase tracking-wider text-[#8C98B2]">Camera</span>
          {p.phaseOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              aria-pressed={p.phaseMode === opt.id}
              onClick={() => p.onPhase(opt.id)}
              className={`min-h-[30px] rounded-md px-2.5 font-semibold cursor-pointer ${
                p.phaseMode === opt.id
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
          aria-pressed={p.showCaptions}
          onClick={p.onToggleCaptions}
          className={`inline-flex min-h-[30px] items-center gap-1.5 rounded-md px-2.5 font-semibold cursor-pointer ${
            p.showCaptions ? "bg-white/[0.12] text-[#FAF5E8]" : "bg-white/[0.04] text-[#8B97B4]"
          }`}
        >
          {p.showCaptions ? <Captions className="h-3.5 w-3.5" /> : <CaptionsOff className="h-3.5 w-3.5" />}
          <span>Captions</span>
        </button>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1">
          <span className="flex justify-between text-[#9BA8C2]"><span>Time</span><span className="font-mono text-[#E8DEC8]">{displaySec.toFixed(2)}s</span></span>
          <input type="range" min={0} max={p.totalTicks - 1} value={p.playbackTick} onChange={(e) => p.onTick(Number(e.target.value))} className="accent-[#F5B942]" />
        </label>
        <label className="flex flex-col gap-1">
          <span className="flex justify-between text-[#9BA8C2]"><span>{p.sliderLabel}</span><span className="font-mono text-[#E8DEC8]">{Math.round(p.sliderValue * 100)}%</span></span>
          <input type="range" min={p.sliderMin ?? 0.3} max={p.sliderMax ?? 1.6} step={0.05} value={p.sliderValue} onChange={(e) => p.onSlider(Number(e.target.value))} className="accent-[#F5B942]" />
        </label>
      </div>
      <div className="flex flex-wrap gap-2">
        {p.toggles.map((t) => (
          <button key={t.label} type="button" aria-pressed={t.active} onClick={t.onToggle} className={`min-h-[28px] rounded px-2.5 text-[11px] font-medium cursor-pointer ${t.active ? "bg-[#F5B942]/16 text-[#FFE29D] ring-1 ring-[#F5B942]/45" : "bg-white/[0.04] text-[#7D88A3]"}`}>
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export const SotrShot33Dock: React.FC<{ settings: Shot33Settings; onUpdate: (p: Partial<Shot33Settings>) => void }> = ({ settings: s, onUpdate }) => (
  <SotrReusableShotDock<Shot33PhaseId>
    startSec={SHOT33_START_SEC} durationSec={8} totalTicks={SHOT33_TOTAL_TICKS} playbackTick={s.playbackTick} phaseMode={s.phaseMode}
    phaseOptions={[{ id: "auto", label: "Auto Bolt" }, { id: "parade", label: "Parade" }, { id: "bolt", label: "Flares & Bolt" }]}
    sliderLabel="Chaos Energy" sliderValue={s.chaosLevel} sliderMin={0.4} showCaptions={s.showCaptions}
    onPhase={(phaseMode) => onUpdate({ phaseMode })} onTick={(playbackTick) => onUpdate({ phaseMode: "auto", playbackTick })}
    onSlider={(chaosLevel) => onUpdate({ chaosLevel })} onToggleCaptions={() => onUpdate({ showCaptions: !s.showCaptions })}
    toggles={[
      { label: "Cart & 4 Horses", active: s.showCartAndHorses, onToggle: () => onUpdate({ showCartAndHorses: !s.showCartAndHorses }) },
      { label: "Balcony Elites", active: s.showBalconyElites, onToggle: () => onUpdate({ showBalconyElites: !s.showBalconyElites }) },
      { label: "Flares & Confetti", active: s.showFlaresAndConfetti, onToggle: () => onUpdate({ showFlaresAndConfetti: !s.showFlaresAndConfetti }) },
      { label: "Avenue", active: s.showAvenueBackdrop, onToggle: () => onUpdate({ showAvenueBackdrop: !s.showAvenueBackdrop }) },
    ]}
  />
);

export const SotrShot34Dock: React.FC<{ settings: Shot34Settings; onUpdate: (p: Partial<Shot34Settings>) => void }> = ({ settings: s, onUpdate }) => (
  <SotrReusableShotDock<Shot34PhaseId>
    startSec={SHOT34_START_SEC} durationSec={8} totalTicks={SHOT34_TOTAL_TICKS} playbackTick={s.playbackTick} phaseMode={s.phaseMode}
    phaseOptions={[{ id: "auto", label: "Auto Crash" }, { id: "crash", label: "Impact" }, { id: "reach", label: "Reach Louella" }]}
    sliderLabel="Dust" sliderValue={s.dustLevel} showCaptions={s.showCaptions}
    onPhase={(phaseMode) => onUpdate({ phaseMode })} onTick={(playbackTick) => onUpdate({ phaseMode: "auto", playbackTick })}
    onSlider={(dustLevel) => onUpdate({ dustLevel })} onToggleCaptions={() => onUpdate({ showCaptions: !s.showCaptions })}
    toggles={[
      { label: "Wreck & Tributes", active: s.showWreckAndTributes, onToggle: () => onUpdate({ showWreckAndTributes: !s.showWreckAndTributes }) },
      { label: "Elites & 2 Guards", active: s.showElitesAndGuards, onToggle: () => onUpdate({ showElitesAndGuards: !s.showElitesAndGuards }) },
      { label: "Confetti FX", active: s.showConfettiFx, onToggle: () => onUpdate({ showConfettiFx: !s.showConfettiFx }) },
      { label: "Avenue", active: s.showAvenueBackdrop, onToggle: () => onUpdate({ showAvenueBackdrop: !s.showAvenueBackdrop }) },
    ]}
  />
);

export const SotrShot35Dock: React.FC<{ settings: Shot35Settings; onUpdate: (p: Partial<Shot35Settings>) => void }> = ({ settings: s, onUpdate }) => (
  <SotrReusableShotDock<Shot35PhaseId>
    startSec={SHOT35_START_SEC} durationSec={8} totalTicks={SHOT35_TOTAL_TICKS} playbackTick={s.playbackTick} phaseMode={s.phaseMode}
    phaseOptions={[{ id: "auto", label: "Auto March" }, { id: "lift", label: "Lift" }, { id: "march", label: "Past 4 Guards" }]}
    sliderLabel="Smoke" sliderValue={s.smokeLevel} showCaptions={s.showCaptions}
    onPhase={(phaseMode) => onUpdate({ phaseMode })} onTick={(playbackTick) => onUpdate({ phaseMode: "auto", playbackTick })}
    onSlider={(smokeLevel) => onUpdate({ smokeLevel })} onToggleCaptions={() => onUpdate({ showCaptions: !s.showCaptions })}
    toggles={[
      { label: "Haymitch & Louella", active: s.showHaymitchAndLouella, onToggle: () => onUpdate({ showHaymitchAndLouella: !s.showHaymitchAndLouella }) },
      { label: "4 Peacekeepers", active: s.showPeacekeepers, onToggle: () => onUpdate({ showPeacekeepers: !s.showPeacekeepers }) },
      { label: "Crowd", active: s.showCrowdBackdrop, onToggle: () => onUpdate({ showCrowdBackdrop: !s.showCrowdBackdrop }) },
      { label: "Smoke FX", active: s.showSmokeFx, onToggle: () => onUpdate({ showSmokeFx: !s.showSmokeFx }) },
    ]}
  />
);

export const SotrShot36Dock: React.FC<{ settings: Shot36Settings; onUpdate: (p: Partial<Shot36Settings>) => void }> = ({ settings: s, onUpdate }) => (
  <SotrReusableShotDock<Shot36PhaseId>
    startSec={SHOT36_START_SEC} durationSec={8} totalTicks={SHOT36_TOTAL_TICKS} playbackTick={s.playbackTick} phaseMode={s.phaseMode}
    phaseOptions={[{ id: "auto", label: "Auto Stare" }, { id: "laydown", label: "Lay Down" }, { id: "stare", label: "Face Snow" }]}
    sliderLabel="Rose Petals" sliderValue={s.petalDensity} showCaptions={s.showCaptions}
    onPhase={(phaseMode) => onUpdate({ phaseMode })} onTick={(playbackTick) => onUpdate({ phaseMode: "auto", playbackTick })}
    onSlider={(petalDensity) => onUpdate({ petalDensity })} onToggleCaptions={() => onUpdate({ showCaptions: !s.showCaptions })}
    toggles={[
      { label: "Haymitch & Louella", active: s.showHaymitchAndLouella, onToggle: () => onUpdate({ showHaymitchAndLouella: !s.showHaymitchAndLouella }) },
      { label: "Snow & 4 Guards", active: s.showSnowAndGuards, onToggle: () => onUpdate({ showSnowAndGuards: !s.showSnowAndGuards }) },
      { label: "Gates & Petals", active: s.showGateAndPetals, onToggle: () => onUpdate({ showGateAndPetals: !s.showGateAndPetals }) },
      { label: "Mansion", active: s.showMansionBackdrop, onToggle: () => onUpdate({ showMansionBackdrop: !s.showMansionBackdrop }) },
    ]}
  />
);

export const SotrShot37Dock: React.FC<{ settings: Shot37Settings; onUpdate: (p: Partial<Shot37Settings>) => void }> = ({ settings: s, onUpdate }) => (
  <SotrReusableShotDock<Shot37PhaseId>
    startSec={SHOT37_START_SEC} durationSec={8} totalTicks={SHOT37_TOTAL_TICKS} playbackTick={s.playbackTick} phaseMode={s.phaseMode}
    phaseOptions={[{ id: "auto", label: "Auto Reveal" }, { id: "door", label: "Door Opens" }, { id: "reveal", label: "Lou Lou" }]}
    sliderLabel="Tension" sliderValue={s.tensionLevel} sliderMin={0.4} showCaptions={s.showCaptions}
    onPhase={(phaseMode) => onUpdate({ phaseMode })} onTick={(playbackTick) => onUpdate({ phaseMode: "auto", playbackTick })}
    onSlider={(tensionLevel) => onUpdate({ tensionLevel })} onToggleCaptions={() => onUpdate({ showCaptions: !s.showCaptions })}
    toggles={[
      { label: "Lou Lou & Drusilla", active: s.showLouLouAndDrusilla, onToggle: () => onUpdate({ showLouLouAndDrusilla: !s.showLouLouAndDrusilla }) },
      { label: "D12 Tributes", active: s.showD12Tributes, onToggle: () => onUpdate({ showD12Tributes: !s.showD12Tributes }) },
      { label: "2 Guards", active: s.showHallwayGuards, onToggle: () => onUpdate({ showHallwayGuards: !s.showHallwayGuards }) },
      { label: "Quarters", active: s.showQuartersBackdrop, onToggle: () => onUpdate({ showQuartersBackdrop: !s.showQuartersBackdrop }) },
    ]}
  />
);

export const SotrShot38Dock: React.FC<{ settings: Shot38Settings; onUpdate: (p: Partial<Shot38Settings>) => void }> = ({ settings: s, onUpdate }) => (
  <SotrReusableShotDock<Shot38PhaseId>
    startSec={SHOT38_START_SEC} durationSec={8} totalTicks={SHOT38_TOTAL_TICKS} playbackTick={s.playbackTick} phaseMode={s.phaseMode}
    phaseOptions={[{ id: "auto", label: "Auto Pan" }, { id: "gym", label: "Gym" }, { id: "ampert", label: "Ampert & Beetee" }]}
    sliderLabel="Sparks" sliderValue={s.sparkLevel} showCaptions={s.showCaptions}
    onPhase={(phaseMode) => onUpdate({ phaseMode })} onTick={(playbackTick) => onUpdate({ phaseMode: "auto", playbackTick })}
    onSlider={(sparkLevel) => onUpdate({ sparkLevel })} onToggleCaptions={() => onUpdate({ showCaptions: !s.showCaptions })}
    toggles={[
      { label: "Haymitch, Ampert & Beetee", active: s.showMainTrio, onToggle: () => onUpdate({ showMainTrio: !s.showMainTrio }) },
      { label: "Sparring Tributes", active: s.showSparringTributes, onToggle: () => onUpdate({ showSparringTributes: !s.showSparringTributes }) },
      { label: "Wire Bench", active: s.showWireBench, onToggle: () => onUpdate({ showWireBench: !s.showWireBench }) },
      { label: "Gym", active: s.showGymBackdrop, onToggle: () => onUpdate({ showGymBackdrop: !s.showGymBackdrop }) },
    ]}
  />
);

export const SotrShot39Dock: React.FC<{ settings: Shot39Settings; onUpdate: (p: Partial<Shot39Settings>) => void }> = ({ settings: s, onUpdate }) => (
  <SotrReusableShotDock<Shot39PhaseId>
    startSec={SHOT39_START_SEC} durationSec={8} totalTicks={SHOT39_TOTAL_TICKS} playbackTick={s.playbackTick} phaseMode={s.phaseMode}
    phaseOptions={[{ id: "auto", label: "Auto Plan" }, { id: "diagram", label: "Pipe Map" }, { id: "camera", label: "Block Camera" }]}
    sliderLabel="Tension" sliderValue={s.tensionLevel} sliderMin={0.4} showCaptions={s.showCaptions}
    onPhase={(phaseMode) => onUpdate({ phaseMode })} onTick={(playbackTick) => onUpdate({ phaseMode: "auto", playbackTick })}
    onSlider={(tensionLevel) => onUpdate({ tensionLevel })} onToggleCaptions={() => onUpdate({ showCaptions: !s.showCaptions })}
    toggles={[
      { label: "Ampert & Beetee", active: s.showAmpertAndBeetee, onToggle: () => onUpdate({ showAmpertAndBeetee: !s.showAmpertAndBeetee }) },
      { label: "Pipe Diagram", active: s.showDiagramProp, onToggle: () => onUpdate({ showDiagramProp: !s.showDiagramProp }) },
      { label: "Wall Camera", active: s.showSecurityCam, onToggle: () => onUpdate({ showSecurityCam: !s.showSecurityCam }) },
      { label: "Gym", active: s.showGymBackdrop, onToggle: () => onUpdate({ showGymBackdrop: !s.showGymBackdrop }) },
    ]}
  />
);

export const SotrShot40Dock: React.FC<{ settings: Shot40Settings; onUpdate: (p: Partial<Shot40Settings>) => void }> = ({ settings: s, onUpdate }) => (
  <SotrReusableShotDock<Shot40PhaseId>
    startSec={SHOT40_START_SEC} durationSec={7} totalTicks={SHOT40_TOTAL_TICKS} playbackTick={s.playbackTick} phaseMode={s.phaseMode}
    phaseOptions={[{ id: "auto", label: "Auto Pact" }, { id: "ask", label: "Extend Hand" }, { id: "pact", label: "Wrist Clasp" }]}
    sliderLabel="Chalk Dust" sliderValue={s.chalkLevel} showCaptions={s.showCaptions}
    onPhase={(phaseMode) => onUpdate({ phaseMode })} onTick={(playbackTick) => onUpdate({ phaseMode: "auto", playbackTick })}
    onSlider={(chalkLevel) => onUpdate({ chalkLevel })} onToggleCaptions={() => onUpdate({ showCaptions: !s.showCaptions })}
    toggles={[
      { label: "Haymitch & Ampert", active: s.showHaymitchAndAmpert, onToggle: () => onUpdate({ showHaymitchAndAmpert: !s.showHaymitchAndAmpert }) },
      { label: "Careers", active: s.showCareersBackdrop, onToggle: () => onUpdate({ showCareersBackdrop: !s.showCareersBackdrop }) },
      { label: "Chalk FX", active: s.showChalkFx, onToggle: () => onUpdate({ showChalkFx: !s.showChalkFx }) },
      { label: "Gym", active: s.showGymBackdrop, onToggle: () => onUpdate({ showGymBackdrop: !s.showGymBackdrop }) },
    ]}
  />
);
