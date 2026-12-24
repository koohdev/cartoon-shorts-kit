import React, { useState } from "react";
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  Clock,
  Contrast,
  FileCode2,
  Film,
  Flame,
  Package,
  Pause,
  Play,
  RotateCcw,
  Shield,
  Sparkles,
  Volume2,
  VolumeX,
  Waves,
  Zap,
} from "lucide-react";
import {
  type CampSettings,
  type CitadelSettings,
  type ClockSettings,
  type DoomSettings,
  type HaymitchShot1Settings,
  type KatnissSettings,
  type SeaSettings,
  type StudioState,
  type StudioViewId,
} from "../logic/studioState";
import { type CharacterId } from "../characters/system/types";
import { ClockDockPanels } from "./ClockDockPanels";
import { TabButton } from "./DockPrimitives";
import { HaymitchDockPanels } from "./HaymitchDockPanels";
import { KatnissDockPanels } from "./KatnissDockPanels";
import { RemixLibraryPanel } from "./RemixLibraryPanel";
import {
  CampDockPanels,
  CitadelDockPanels,
  DoomDockPanels,
  SeaDockPanels,
} from "./DockScenePanels";

type SeaTabId = "ocean" | "surfer";
type CitadelTabId = "timeline" | "kang";
type CampTabId = "atmosphere" | "fire" | "character" | "objects";
type ClockTabId = "arena" | "hazards" | "character" | "objects";
type HaymitchTabId = "shot" | "layers";
type KatnissTabId = "story" | "katniss";
type DoomTabId = "doom" | "fire";

interface StudioDockProps {
  studioState: StudioState;
  activeView: StudioViewId;
  silhouetteMode: boolean;
  grainEnabled: boolean;
  grainIntensity: number;
  sea: SeaSettings;
  citadel: CitadelSettings;
  camp: CampSettings;
  clock: ClockSettings;
  katniss: KatnissSettings;
  haymitch: HaymitchShot1Settings;
  doom: DoomSettings;
  open: boolean;
  onToggleOpen: () => void;
  onToggleSilhouette: () => void;
  onToggleGrain: () => void;
  onUpdateGrainIntensity: (intensity: number) => void;
  onUpdateSea: (patch: Partial<SeaSettings>) => void;
  onUpdateCitadel: (patch: Partial<CitadelSettings>) => void;
  onUpdateCamp: (patch: Partial<CampSettings>) => void;
  onUpdateClock: (patch: Partial<ClockSettings>) => void;
  onUpdateKatniss: (patch: Partial<KatnissSettings>) => void;
  onUpdateHaymitch: (patch: Partial<HaymitchShot1Settings>) => void;
  onUpdateDoom: (patch: Partial<DoomSettings>) => void;
  onApplyState: (next: StudioState) => void;
  onToggleAudio: () => void;
  onExportSvg: () => void;
  onReset: () => void;
}

export const StudioDock: React.FC<StudioDockProps> = ({
  studioState,
  activeView,
  silhouetteMode,
  grainEnabled,
  grainIntensity,
  sea,
  citadel,
  camp,
  clock,
  katniss,
  haymitch,
  doom,
  open,
  onToggleOpen,
  onToggleSilhouette,
  onToggleGrain,
  onUpdateGrainIntensity,
  onUpdateSea,
  onUpdateCitadel,
  onUpdateCamp,
  onUpdateClock,
  onUpdateKatniss,
  onUpdateHaymitch,
  onUpdateDoom,
  onApplyState,
  onToggleAudio,
  onExportSvg,
  onReset,
}) => {
  const [seaTab, setSeaTab] = useState<SeaTabId>("ocean");
  const [citadelTab, setCitadelTab] = useState<CitadelTabId>("timeline");
  const [campTab, setCampTab] = useState<CampTabId>("atmosphere");
  const [clockTab, setClockTab] = useState<ClockTabId>("arena");
  const [haymitchTab, setHaymitchTab] = useState<HaymitchTabId>("shot");
  const [katnissTab, setKatnissTab] = useState<KatnissTabId>("story");
  const [doomTab, setDoomTab] = useState<DoomTabId>("doom");
  const [libraryOpen, setLibraryOpen] = useState<boolean>(false);
  const [selectedChar, setSelectedChar] = useState<CharacterId>("beast");

  const isHaymitch = activeView === "haymitch";
  const isSea = activeView === "sea";
  const isCitadel = activeView === "citadel";
  const isCamp = activeView === "camp";
  const isClock = activeView === "clock";
  const isKatniss = activeView === "katniss";
  const isDoom = activeView === "doomstadt";
  const isPlaying = isHaymitch
    ? haymitch.playing
    : isSea
      ? sea.playing
      : isCitadel
        ? citadel.playing
        : isCamp
          ? camp.playing
          : isClock
            ? clock.playing
            : isKatniss
              ? katniss.playing
              : doom.playing;

  const togglePlay = () => {
    if (isHaymitch) onUpdateHaymitch({ playing: !haymitch.playing });
    else if (isSea) onUpdateSea({ playing: !sea.playing });
    else if (isCitadel) onUpdateCitadel({ playing: !citadel.playing });
    else if (isCamp) onUpdateCamp({ playing: !camp.playing });
    else if (isClock) onUpdateClock({ playing: !clock.playing });
    else if (isKatniss) onUpdateKatniss({ playing: !katniss.playing });
    else onUpdateDoom({ playing: !doom.playing });
  };

  return (
    <section
      aria-label="Scene controls"
      data-testid="studio-dock"
      className="relative z-30 w-full shrink-0 border-t border-white/[0.08] bg-[#101421]/96 backdrop-blur-md"
    >
      <div className="mx-auto w-full max-w-[1280px] px-3 sm:px-5">
        {/* Compact Zero-Overflow Header Strip */}
        <div className="flex h-11 min-w-0 items-center justify-between gap-2">
          {/* Left: Context Tabs */}
          <div
            role="tablist"
            aria-label="Inspector sections"
            className="flex min-w-0 flex-1 items-center gap-0.5 overflow-x-auto no-scrollbar"
          >
            {isHaymitch && (
              <>
                <TabButton
                  active={!libraryOpen && haymitchTab === "shot"}
                  onClick={() => {
                    setLibraryOpen(false);
                    setHaymitchTab("shot");
                    if (!open) onToggleOpen();
                  }}
                  icon={<Film className="h-3.5 w-3.5" aria-hidden="true" />}
                  label="Shot 1"
                  testId="tab-haymitch-shot"
                />
                <TabButton
                  active={!libraryOpen && haymitchTab === "layers"}
                  onClick={() => {
                    setLibraryOpen(false);
                    setHaymitchTab("layers");
                    if (!open) onToggleOpen();
                  }}
                  icon={<Package className="h-3.5 w-3.5" aria-hidden="true" />}
                  label="Props"
                  testId="tab-haymitch-layers"
                />
              </>
            )}

            {isSea && (
              <>
                <TabButton
                  active={!libraryOpen && seaTab === "ocean"}
                  onClick={() => {
                    setLibraryOpen(false);
                    setSeaTab("ocean");
                    if (!open) onToggleOpen();
                  }}
                  icon={<Waves className="h-3.5 w-3.5" aria-hidden="true" />}
                  label="Ocean & HDRI"
                  testId="tab-sea-ocean"
                />
                <TabButton
                  active={!libraryOpen && seaTab === "surfer"}
                  onClick={() => {
                    setLibraryOpen(false);
                    setSeaTab("surfer");
                    if (!open) onToggleOpen();
                  }}
                  icon={<Shield className="h-3.5 w-3.5" aria-hidden="true" />}
                  label="Silver Surfer"
                  testId="tab-sea-surfer"
                />
              </>
            )}

            {isCitadel && (
              <>
                <TabButton
                  active={!libraryOpen && citadelTab === "timeline"}
                  onClick={() => {
                    setLibraryOpen(false);
                    setCitadelTab("timeline");
                    if (!open) onToggleOpen();
                  }}
                  icon={<Clock className="h-3.5 w-3.5" aria-hidden="true" />}
                  label="Citadel"
                  testId="tab-citadel-room"
                />
                <TabButton
                  active={!libraryOpen && citadelTab === "kang"}
                  onClick={() => {
                    setLibraryOpen(false);
                    setCitadelTab("kang");
                    if (!open) onToggleOpen();
                  }}
                  icon={<Shield className="h-3.5 w-3.5" aria-hidden="true" />}
                  label="Characters"
                  testId="tab-citadel-kang"
                />
              </>
            )}

            {isCamp && (
              <>
                <TabButton
                  active={!libraryOpen && campTab === "atmosphere"}
                  onClick={() => {
                    setLibraryOpen(false);
                    setCampTab("atmosphere");
                    if (!open) onToggleOpen();
                  }}
                  icon={<Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
                  label="Atmosphere"
                />
                <TabButton
                  active={!libraryOpen && campTab === "fire"}
                  onClick={() => {
                    setLibraryOpen(false);
                    setCampTab("fire");
                    if (!open) onToggleOpen();
                  }}
                  icon={<Flame className="h-3.5 w-3.5" aria-hidden="true" />}
                  label="Fire Style"
                />
                <TabButton
                  active={!libraryOpen && campTab === "character"}
                  onClick={() => {
                    setLibraryOpen(false);
                    setCampTab("character");
                    if (!open) onToggleOpen();
                  }}
                  icon={<Shield className="h-3.5 w-3.5" aria-hidden="true" />}
                  label="Characters"
                />
                <TabButton
                  active={!libraryOpen && campTab === "objects"}
                  onClick={() => {
                    setLibraryOpen(false);
                    setCampTab("objects");
                    if (!open) onToggleOpen();
                  }}
                  icon={<Package className="h-3.5 w-3.5" aria-hidden="true" />}
                  label="Objects"
                  testId="tab-camp-objects"
                />
              </>
            )}

            {isClock && (
              <>
                <TabButton
                  active={!libraryOpen && clockTab === "arena"}
                  onClick={() => {
                    setLibraryOpen(false);
                    setClockTab("arena");
                    if (!open) onToggleOpen();
                  }}
                  icon={<Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
                  label="Arena"
                  testId="tab-clock-arena"
                />
                <TabButton
                  active={!libraryOpen && clockTab === "hazards"}
                  onClick={() => {
                    setLibraryOpen(false);
                    setClockTab("hazards");
                    if (!open) onToggleOpen();
                  }}
                  icon={<Zap className="h-3.5 w-3.5" aria-hidden="true" />}
                  label="Hazards"
                  testId="tab-clock-hazards"
                />
                <TabButton
                  active={!libraryOpen && clockTab === "character"}
                  onClick={() => {
                    setLibraryOpen(false);
                    setClockTab("character");
                    if (!open) onToggleOpen();
                  }}
                  icon={<Shield className="h-3.5 w-3.5" aria-hidden="true" />}
                  label="Characters"
                  testId="tab-clock-characters"
                />
                <TabButton
                  active={!libraryOpen && clockTab === "objects"}
                  onClick={() => {
                    setLibraryOpen(false);
                    setClockTab("objects");
                    if (!open) onToggleOpen();
                  }}
                  icon={<Package className="h-3.5 w-3.5" aria-hidden="true" />}
                  label="Objects"
                  testId="tab-clock-objects"
                />
              </>
            )}

            {isKatniss && (
              <>
                <TabButton
                  active={!libraryOpen && katnissTab === "story"}
                  onClick={() => {
                    setLibraryOpen(false);
                    setKatnissTab("story");
                    if (!open) onToggleOpen();
                  }}
                  icon={<Film className="h-3.5 w-3.5" aria-hidden="true" />}
                  label="Story Acts"
                  testId="tab-katniss-story"
                />
                <TabButton
                  active={!libraryOpen && katnissTab === "katniss"}
                  onClick={() => {
                    setLibraryOpen(false);
                    setKatnissTab("katniss");
                    if (!open) onToggleOpen();
                  }}
                  icon={<Shield className="h-3.5 w-3.5" aria-hidden="true" />}
                  label="Katniss"
                  testId="tab-katniss-hero"
                />
              </>
            )}

            {isDoom && (
              <>
                <TabButton
                  active={!libraryOpen && doomTab === "doom"}
                  onClick={() => {
                    setLibraryOpen(false);
                    setDoomTab("doom");
                    if (!open) onToggleOpen();
                  }}
                  icon={<Shield className="h-3.5 w-3.5" aria-hidden="true" />}
                  label="Dr. Doom"
                />
                <TabButton
                  active={!libraryOpen && doomTab === "fire"}
                  onClick={() => {
                    setLibraryOpen(false);
                    setDoomTab("fire");
                    if (!open) onToggleOpen();
                  }}
                  icon={<Flame className="h-3.5 w-3.5" aria-hidden="true" />}
                  label="Fire Style"
                />
              </>
            )}

            <span className="mx-1 h-4 w-px bg-white/[0.1] shrink-0" aria-hidden="true" />
            <TabButton
              active={libraryOpen}
              onClick={() => {
                setLibraryOpen(true);
                if (!open) onToggleOpen();
              }}
              icon={<BookOpen className="h-3.5 w-3.5" aria-hidden="true" />}
              label="Library"
              testId="tab-remix-library"
            />
          </div>

          {/* Right: Grouped Compact Utility Toolbar (never overflows viewport) */}
          <div className="flex shrink-0 items-center gap-1">
            {/* Visual Look Toggles */}
            <button
              type="button"
              onClick={onToggleGrain}
              aria-pressed={grainEnabled}
              aria-label="Toggle film grain"
              data-testid="toggle-grain"
              title="Analog film grain (G)"
              className={`h-8 inline-flex items-center gap-1.5 rounded-md border px-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942] ${
                grainEnabled
                  ? "border-[#F5B942]/35 bg-white/[0.09] text-[#FAF5E8]"
                  : "border-transparent text-[#94A1BE] hover:bg-white/[0.06] hover:text-white"
              }`}
            >
              <Film
                className={`h-3.5 w-3.5 shrink-0 ${grainEnabled ? "text-[#F5B942]" : ""}`}
                aria-hidden="true"
              />
              <span className="hidden lg:inline">Grain</span>
            </button>

            <button
              type="button"
              onClick={onToggleSilhouette}
              aria-pressed={silhouetteMode}
              aria-label="Toggle backlit silhouettes"
              data-testid="toggle-silhouettes"
              title="Backlit silhouette mode (S)"
              className={`h-8 inline-flex items-center gap-1.5 rounded-md border px-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942] ${
                silhouetteMode
                  ? "border-[#F5B942]/35 bg-white/[0.09] text-[#FAF5E8]"
                  : "border-transparent text-[#94A1BE] hover:bg-white/[0.06] hover:text-white"
              }`}
            >
              <Contrast
                className={`h-3.5 w-3.5 shrink-0 ${silhouetteMode ? "text-[#F5B942]" : ""}`}
                aria-hidden="true"
              />
              <span className="hidden lg:inline">Silhouettes</span>
            </button>

            <span className="mx-0.5 h-4 w-px bg-white/[0.1]" aria-hidden="true" />

            {/* Transport Controls */}
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause animation" : "Play animation"}
              title={isPlaying ? "Pause (Space)" : "Play (Space)"}
              className="h-8 w-8 inline-flex items-center justify-center rounded-md text-[#C7D0E4] transition-colors hover:bg-white/[0.08] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942]"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>

            {isCamp && (
              <button
                type="button"
                onClick={onToggleAudio}
                aria-label={camp.audioEnabled ? "Mute campfire audio" : "Enable campfire audio"}
                aria-pressed={camp.audioEnabled}
                title="Campfire & wind ambience"
                className={`h-8 w-8 inline-flex items-center justify-center rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942] ${
                  camp.audioEnabled
                    ? "bg-[#F5B942]/16 text-[#F5B942]"
                    : "text-[#C7D0E4] hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                {camp.audioEnabled ? (
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            )}

            <span className="hidden sm:block mx-0.5 h-4 w-px bg-white/[0.1]" aria-hidden="true" />

            {/* Export, Reset & Collapse */}
            <button
              type="button"
              onClick={onExportSvg}
              aria-label="Download vector SVG"
              title="Download vector SVG"
              className="hidden sm:inline-flex h-8 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-[#AEB9D1] transition-colors hover:bg-white/[0.08] hover:text-white whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942]"
            >
              <FileCode2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden xl:inline">SVG</span>
            </button>

            <button
              type="button"
              onClick={onReset}
              aria-label="Reset current view settings"
              title="Reset settings (R)"
              className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-md text-[#AEB9D1] transition-colors hover:bg-white/[0.08] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onToggleOpen}
              aria-expanded={open}
              aria-label={open ? "Hide controls" : "Show controls"}
              title={open ? "Collapse dock (H)" : "Expand dock (H)"}
              className="h-8 inline-flex items-center gap-1 rounded-md border border-white/[0.08] bg-white/[0.04] px-2 text-xs font-medium text-[#D5DDF0] transition-colors hover:bg-white/[0.09] hover:text-white whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942]"
            >
              {open ? (
                <>
                  <ChevronDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="hidden md:inline">Hide</span>
                </>
              ) : (
                <>
                  <ChevronUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="hidden md:inline">Controls</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Expanded Inspector Panel */}
        {open && (
          <div className="border-t border-white/[0.07] py-2.5">
            {libraryOpen ? (
              <RemixLibraryPanel
                studioState={studioState}
                onApplyState={onApplyState}
              />
            ) : (
              <>
                {isSea && (
                  <SeaDockPanels
                    tab={seaTab}
                    sea={sea}
                    grainEnabled={grainEnabled}
                    grainIntensity={grainIntensity}
                    onUpdateSea={onUpdateSea}
                    onUpdateGrainIntensity={onUpdateGrainIntensity}
                  />
                )}
                {isCitadel && (
                  <CitadelDockPanels
                    tab={citadelTab}
                    citadel={citadel}
                    onUpdateCitadel={onUpdateCitadel}
                  />
                )}
                {isCamp && (
                  <CampDockPanels
                    tab={campTab}
                    camp={camp}
                    selectedChar={selectedChar}
                    onSelectChar={setSelectedChar}
                    onUpdateCamp={onUpdateCamp}
                  />
                )}
                {isClock && (
                  <ClockDockPanels
                    tab={clockTab}
                    clock={clock}
                    selectedChar={selectedChar}
                    onSelectChar={setSelectedChar}
                    onUpdateClock={onUpdateClock}
                  />
                )}
                {isHaymitch && (
                  <HaymitchDockPanels
                    tab={haymitchTab}
                    haymitch={haymitch}
                    onUpdateHaymitch={onUpdateHaymitch}
                  />
                )}
                {isKatniss && (
                  <KatnissDockPanels
                    tab={katnissTab}
                    katniss={katniss}
                    onUpdateKatniss={onUpdateKatniss}
                  />
                )}
                {isDoom && (
                  <DoomDockPanels
                    tab={doomTab}
                    doom={doom}
                    onUpdateDoom={onUpdateDoom}
                  />
                )}
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
