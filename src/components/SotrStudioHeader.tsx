import React from "react";
import { ArrowLeft, Captions, CaptionsOff, Download, Library, Pause, Play } from "lucide-react";
import { sotrPropRegistry } from "../library/sotrPropRegistry";
import { type ReelStatus } from "../logic/sotrReelController";
import { type SotrViewId } from "./sotrStudioHelpers";

interface SotrStudioHeaderProps {
  activeShot: SotrViewId;
  isBusy: boolean;
  reelPlaying: boolean;
  reelStatus: ReelStatus;
  allCaptionsVisible: boolean;
  onToggleAllCaptions: () => void;
  onToggleReel: () => void;
  onSelectShot: (shot: SotrViewId) => void;
  onBackToMainStudio: () => void;
  onExportPng: () => void;
}

/**
 * Extracted compact studio navigation header so SotrStudioPage.tsx remains well below 24 KB.
 */
export const SotrStudioHeader: React.FC<SotrStudioHeaderProps> = ({
  activeShot,
  isBusy,
  reelPlaying,
  reelStatus,
  allCaptionsVisible,
  onToggleAllCaptions,
  onToggleReel,
  onSelectShot,
  onBackToMainStudio,
  onExportPng,
}) => {
  const navItems: Array<{ id: SotrViewId; label: string; shortLabel: string; testId: string }> = [
    { id: "shot0", label: "S0 · Intro", shortLabel: "S0", testId: "sotr-nav-shot0" },
    { id: "shot1", label: "S1 · Sub-A", shortLabel: "S1", testId: "sotr-nav-shot1" },
    { id: "shot2", label: "S2 · Montage", shortLabel: "S2", testId: "sotr-nav-shot2" },
    { id: "shot3", label: "S3 · Kitchen", shortLabel: "S3", testId: "sotr-nav-shot3" },
    { id: "shot4", label: "S4 · Square", shortLabel: "S4", testId: "sotr-nav-shot4" },
    { id: "shot5", label: "S5 · Archive", shortLabel: "S5", testId: "sotr-nav-shot5" },
    { id: "shot6", label: "S6 · Snow TV", shortLabel: "S6", testId: "sotr-nav-shot6" },
    { id: "shot7", label: "S7 · Seam Wall", shortLabel: "S7", testId: "sotr-nav-shot7" },
    { id: "shot8", label: "S8 · Bowls", shortLabel: "S8", testId: "sotr-nav-shot8" },
    { id: "shot9", label: "S9 · Arena", shortLabel: "S9", testId: "sotr-nav-shot9" },
    { id: "shot10", label: "S10 · Wake", shortLabel: "S10", testId: "sotr-nav-shot10" },
    { id: "shot11", label: "S11 · Hearth", shortLabel: "S11", testId: "sotr-nav-shot11" },
    { id: "shot12", label: "S12 · Mine", shortLabel: "S12", testId: "sotr-nav-shot12" },
    { id: "shot13", label: "S13 · Still", shortLabel: "S13", testId: "sotr-nav-shot13" },
    { id: "shot14", label: "S14 · Alley", shortLabel: "S14", testId: "sotr-nav-shot14" },
    { id: "shot15", label: "S15 · Meadow", shortLabel: "S15", testId: "sotr-nav-shot15" },
    { id: "shot16", label: "S16 · Covey", shortLabel: "S16", testId: "sotr-nav-shot16" },
    { id: "shot17", label: "S17 · Street", shortLabel: "S17", testId: "sotr-nav-shot17" },
    { id: "shot18", label: "S18 · Drusilla", shortLabel: "S18", testId: "sotr-nav-shot18" },
    { id: "shot19", label: "S19 · Louella & Maysilee", shortLabel: "S19", testId: "sotr-nav-shot19" },
    { id: "shot20", label: "S20 · Wyatt & Woodbine", shortLabel: "S20", testId: "sotr-nav-shot20" },
    { id: "shot21", label: "S21 · Alley Chase", shortLabel: "S21", testId: "sotr-nav-shot21" },
    { id: "shot22", label: "S22 · Rooftop Sniper", shortLabel: "S22", testId: "sotr-nav-shot22" },
    { id: "shot23", label: "S23 · Mud Impact", shortLabel: "S23", testId: "sotr-nav-shot23" },
    { id: "shot24", label: "S24 · Lenore Scramble", shortLabel: "S24", testId: "sotr-nav-shot24" },
    { id: "shot25", label: "S25 · Haymitch Shields", shortLabel: "S25", testId: "sotr-nav-shot25" },
    { id: "shot26", label: "S26 · Guards Pin Down", shortLabel: "S26", testId: "sotr-nav-shot26" },
    { id: "shot27", label: "S27 · Drusilla Points", shortLabel: "S27", testId: "sotr-nav-shot27" },
    { id: "shot28", label: "S28 · Dragged Up Steps", shortLabel: "S28", testId: "sotr-nav-shot28" },
    { id: "shot29", label: "S29 · Stage Lineup", shortLabel: "S29", testId: "sotr-nav-shot29" },
    { id: "shot30", label: "S30 · Train Sting", shortLabel: "S30", testId: "sotr-nav-shot30" },
    { id: "shot31", label: "S31 · Capitol Train", shortLabel: "S31", testId: "sotr-nav-shot31" },
    { id: "shot32", label: "S32 · Prep Tunnel", shortLabel: "S32", testId: "sotr-nav-shot32" },
    { id: "shot33", label: "S33 · Parade Bolt", shortLabel: "S33", testId: "sotr-nav-shot33" },
    { id: "shot34", label: "S34 · Wreck Crash", shortLabel: "S34", testId: "sotr-nav-shot34" },
    { id: "shot35", label: "S35 · Carry Louella", shortLabel: "S35", testId: "sotr-nav-shot35" },
    { id: "shot36", label: "S36 · Snow Mansion", shortLabel: "S36", testId: "sotr-nav-shot36" },
    { id: "shot37", label: "S37 · Lou Lou", shortLabel: "S37", testId: "sotr-nav-shot37" },
    { id: "shot38", label: "S38 · Academy Gym", shortLabel: "S38", testId: "sotr-nav-shot38" },
    { id: "shot39", label: "S39 · Sub-A Plan", shortLabel: "S39", testId: "sotr-nav-shot39" },
    { id: "shot40", label: "S40 · Secret Pact", shortLabel: "S40", testId: "sotr-nav-shot40" },
    { id: "shot41", label: "S41 · Training Brawl", shortLabel: "S41", testId: "sotr-nav-shot41" },
    { id: "shot42", label: "S42 · Score of 1", shortLabel: "S42", testId: "sotr-nav-shot42" },
    { id: "shot43", label: "S43 · Arena Lift", shortLabel: "S43", testId: "sotr-nav-shot43" },
    { id: "shot44", label: "S44 · Poison Meadow", shortLabel: "S44", testId: "sotr-nav-shot44" },
    { id: "shot45", label: "S45 · Countdown", shortLabel: "S45", testId: "sotr-nav-shot45" },
    { id: "shot46", label: "S46 · Cornucopia Grab", shortLabel: "S46", testId: "sotr-nav-shot46" },
    { id: "shot47", label: "S47 · Bloodbath", shortLabel: "S47", testId: "sotr-nav-shot47" },
    { id: "shot48", label: "S48 · 18 Fallen", shortLabel: "S48", testId: "sotr-nav-shot48" },
    { id: "shot49", label: "S49 · Woods Escape", shortLabel: "S49", testId: "sotr-nav-shot49" },
    { id: "shot50", label: "S50 · Clear Creek", shortLabel: "S50", testId: "sotr-nav-shot50" },
    { id: "shot67", label: "S67 · Malfunction", shortLabel: "S67", testId: "sotr-nav-shot67" },
    { id: "shot68", label: "S68 · Volcano", shortLabel: "S68", testId: "sotr-nav-shot68" },
    { id: "shot69", label: "S69 · Lava Surge", shortLabel: "S69", testId: "sotr-nav-shot69" },
    { id: "shot70", label: "S70 · Rain Resolve", shortLabel: "S70", testId: "sotr-nav-shot70" },
    { id: "shot71", label: "S71 · Lava Crust", shortLabel: "S71", testId: "sotr-nav-shot71" },
    { id: "shot72", label: "S72 · Hedge Maze", shortLabel: "S72", testId: "sotr-nav-shot72" },
    { id: "shot73", label: "S73 · Barba & Angler", shortLabel: "S73", testId: "sotr-nav-shot73" },
    { id: "shot74", label: "S74 · Poison Dart", shortLabel: "S74", testId: "sotr-nav-shot74" },
    { id: "shot75", label: "S75 · Blowgun Ally", shortLabel: "S75", testId: "sotr-nav-shot75" },
    { id: "shot76", label: "S76 · Porcupine Mutt", shortLabel: "S76", testId: "sotr-nav-shot76" },
    { id: "shot77", label: "S77 · 3 Gamemakers", shortLabel: "S77", testId: "sotr-nav-shot77" },
    { id: "shot78", label: "S78 · Tear Gas", shortLabel: "S78", testId: "sotr-nav-shot78" },
    { id: "shot79", label: "S79 · Blowtorch", shortLabel: "S79", testId: "sotr-nav-shot79" },
    { id: "shot80", label: "S80 · Cliff Split", shortLabel: "S80", testId: "sotr-nav-shot80" },
    { id: "shot81", label: "S81 · Waterbirds", shortLabel: "S81", testId: "sotr-nav-shot81" },
    { id: "shot82", label: "S82 · Wellie & Silka", shortLabel: "S82", testId: "sotr-nav-shot82" },
    { id: "shot55", label: "S55 · Bee-Balm", shortLabel: "S55", testId: "sotr-nav-shot55" },
    { id: "shot56", label: "S56 · Hovercraft", shortLabel: "S56", testId: "sotr-nav-shot56" },
    { id: "shot57", label: "S57 · Gas Pit", shortLabel: "S57", testId: "sotr-nav-shot57" },
    { id: "shot58", label: "S58 · Inferno", shortLabel: "S58", testId: "sotr-nav-shot58" },
    { id: "shot59", label: "S59 · Hatch Jam", shortLabel: "S59", testId: "sotr-nav-shot59" },
    { id: "shot60", label: "S60 · Sunflowers", shortLabel: "S60", testId: "sotr-nav-shot60" },
    { id: "shot61", label: "S61 · Hatch", shortLabel: "S61", testId: "sotr-nav-shot61" },
    { id: "shot62", label: "S62 · Tank", shortLabel: "S62", testId: "sotr-nav-shot62" },
    { id: "shot63", label: "S63 · Bats", shortLabel: "S63", testId: "sotr-nav-shot63" },
    { id: "shot64", label: "S64 · Flood", shortLabel: "S64", testId: "sotr-nav-shot64" },
    { id: "shot65", label: "S65 · Mutts", shortLabel: "S65", testId: "sotr-nav-shot65" },
    { id: "shot66", label: "S66 · Swarm", shortLabel: "S66", testId: "sotr-nav-shot66" },
    { id: "shot90", label: "S90 · Finale", shortLabel: "S90", testId: "sotr-nav-shot90" },
    {
      id: "library",
      label: `Library (${sotrPropRegistry.getAll().length})`,
      shortLabel: `Lib (${sotrPropRegistry.getAll().length})`,
      testId: "sotr-nav-library",
    },
  ];

  return (
    <header className="relative z-30 w-full shrink-0 border-b border-white/[0.08] bg-[#101421]">
      <div className="mx-auto flex h-13 max-w-[1440px] items-center justify-between gap-2 px-3 sm:px-5">
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onBackToMainStudio}
            data-testid="btn-back-studio"
            aria-label="Back to Doomstyle Studio"
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.04] px-2.5 text-xs font-medium text-[#B8C4DC] transition-colors hover:bg-white/[0.1] hover:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Studio</span>
          </button>
          <span className="font-display text-sm font-bold tracking-tight text-[#F6F2E9] whitespace-nowrap">
            50th Studio
          </span>
        </div>

        <nav
          aria-label="Shots and prop library"
          className="flex min-w-0 items-center gap-0.5 sm:gap-1 overflow-x-auto no-scrollbar"
        >
          {navItems.map((item) => {
            const active = activeShot === item.id;
            const isHeroShot =
              item.id === "shot27" ||
              item.id === "shot28" ||
              item.id === "shot29" ||
              item.id === "shot30" ||
              item.id === "shot31" ||
              item.id === "shot32" ||
              item.id === "shot33" ||
              item.id === "shot34" ||
              item.id === "shot35" ||
              item.id === "shot36" ||
              item.id === "shot37" ||
              item.id === "shot38" ||
              item.id === "shot39" ||
              item.id === "shot40" ||
              item.id === "shot41" ||
              item.id === "shot42" ||
              item.id === "shot43" ||
              item.id === "shot44" ||
              item.id === "shot45" ||
              item.id === "shot46" ||
              item.id === "shot47" ||
              item.id === "shot48" ||
              item.id === "shot49" ||
              item.id === "shot50" ||
              item.id === "shot55" ||
              item.id === "shot56" ||
              item.id === "shot57" ||
              item.id === "shot58" ||
              item.id === "shot59" ||
              item.id === "shot60" ||
              item.id.startsWith("shot6") ||
              item.id.startsWith("shot7") ||
              item.id.startsWith("shot8") ||
              item.id === "shot90" ||
              item.id === "library";
            return (
              <button
                key={item.id}
                type="button"
                title={item.label}
                aria-label={item.label}
                onClick={() => onSelectShot(item.id)}
                aria-current={active ? "page" : undefined}
                data-testid={item.testId}
                className={`relative inline-flex h-13 items-center gap-0.5 px-1 text-[9.5px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active ? "text-[#FAF5E8]" : isHeroShot ? "text-[#C5CFDF] hover:text-white" : "text-[#8B97B4] hover:text-[#E2E8F5]"
                }`}
              >
                {item.id === "library" && <Library className="h-3.5 w-3.5" aria-hidden="true" />}
                <span>{item.shortLabel}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#F5B942]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleAllCaptions}
            aria-pressed={allCaptionsVisible}
            aria-label={allCaptionsVisible ? "Hide all captions" : "Show all captions"}
            data-testid="btn-toggle-all-captions"
            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              allCaptionsVisible
                ? "bg-white/[0.12] text-[#FAF5E8] hover:bg-white/[0.18]"
                : "bg-white/[0.04] text-[#8B97B4] hover:bg-white/[0.1] hover:text-white"
            }`}
          >
            {allCaptionsVisible ? (
              <Captions className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <CaptionsOff className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span className="hidden md:inline">{allCaptionsVisible ? "CC On" : "CC Off"}</span>
          </button>

          <button
            type="button"
            onClick={onToggleReel}
            aria-pressed={reelPlaying}
            aria-label={reelPlaying ? "Stop continuous shot playback" : "Play all shots continuously"}
            data-testid="btn-play-all"
            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-2.5 sm:px-3.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942] ${
              reelPlaying
                ? "border-[#F5B942] bg-[#F5B942]/20 text-[#FFE19A] hover:bg-[#F5B942]/30"
                : "border-white/[0.14] bg-white/[0.06] text-[#EEF1F8] hover:bg-white/[0.12] hover:text-white"
            }`}
          >
            {reelPlaying ? (
              <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {reelPlaying
                ? `Stop · ${reelStatus.index + 1}/${reelStatus.totalShots}`
                : "Play All"}
            </span>
            <span className="sm:hidden">{reelPlaying ? `${reelStatus.index + 1}/${reelStatus.totalShots}` : "All"}</span>
          </button>

          <button
            type="button"
            onClick={onExportPng}
            disabled={isBusy || activeShot === "library"}
            data-testid="btn-export-png"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#F5B942] px-3 sm:px-4 text-xs font-bold text-[#141724] transition-colors hover:bg-[#FFC95E] disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{isBusy ? "Exporting..." : "Export PNG"}</span>
            <span className="sm:hidden">{isBusy ? "..." : "PNG"}</span>
          </button>
        </div>
      </div>

      {reelPlaying && (
        <div
          aria-hidden="true"
          data-testid="reel-progress-bar"
          className="h-[2px] w-full bg-white/[0.08]"
        >
          <div
            className="h-full bg-[#F5B942] transition-none"
            style={{ width: `${Math.round(reelStatus.totalProgress * 1000) / 10}%` }}
          />
        </div>
      )}
    </header>
  );
};
