import React, { useState } from "react";
import {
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
} from "lucide-react";
import {
  type CampSettings,
  type CitadelSettings,
  type DoomSettings,
  type SeaSettings,
  type StudioViewId,
} from "../logic/studioState";
import { type CharacterId } from "../characters/system/types";
import { TabButton } from "./DockPrimitives";
import {
  CampDockPanels,
  CitadelDockPanels,
  DoomDockPanels,
  SeaDockPanels,
} from "./DockScenePanels";

type SeaTabId = "ocean" | "surfer";
type CitadelTabId = "timeline" | "kang";
type CampTabId = "atmosphere" | "fire" | "character" | "objects";
type DoomTabId = "doom" | "fire";

interface StudioDockProps {
  activeView: StudioViewId;
  silhouetteMode: boolean;
  grainEnabled: boolean;
  grainIntensity: number;
  sea: SeaSettings;
  citadel: CitadelSettings;
  camp: CampSettings;
  doom: DoomSettings;
  open: boolean;
  onToggleOpen: () => void;
  onToggleSilhouette: () => void;
  onToggleGrain: () => void;
  onUpdateGrainIntensity: (intensity: number) => void;
  onUpdateSea: (patch: Partial<SeaSettings>) => void;
  onUpdateCitadel: (patch: Partial<CitadelSettings>) => void;
  onUpdateCamp: (patch: Partial<CampSettings>) => void;
  onUpdateDoom: (patch: Partial<DoomSettings>) => void;
  onToggleAudio: () => void;
  onExportSvg: () => void;
  onReset: () => void;
}

export const StudioDock: React.FC<StudioDockProps> = ({
  activeView,
  silhouetteMode,
  grainEnabled,
  grainIntensity,
  sea,
  citadel,
  camp,
  doom,
  open,
  onToggleOpen,
  onToggleSilhouette,
  onToggleGrain,
  onUpdateGrainIntensity,
  onUpdateSea,
  onUpdateCitadel,
  onUpdateCamp,
  onUpdateDoom,
  onToggleAudio,
  onExportSvg,
  onReset,
}) => {
  const [seaTab, setSeaTab] = useState<SeaTabId>("ocean");
  const [citadelTab, setCitadelTab] = useState<CitadelTabId>("timeline");
  const [campTab, setCampTab] = useState<CampTabId>("atmosphere");
  const [doomTab, setDoomTab] = useState<DoomTabId>("doom");
  const [selectedChar, setSelectedChar] = useState<CharacterId>("beast");

  const isSea = activeView === "sea";
  const isCitadel = activeView === "citadel";
  const isCamp = activeView === "camp";
  const isDoom = activeView === "doomstadt";
  const isPlaying = isSea
    ? sea.playing
    : isCitadel
      ? citadel.playing
      : isCamp
        ? camp.playing
        : doom.playing;

  const togglePlay = () => {
    if (isSea) onUpdateSea({ playing: !sea.playing });
    else if (isCitadel) onUpdateCitadel({ playing: !citadel.playing });
    else if (isCamp) onUpdateCamp({ playing: !camp.playing });
    else onUpdateDoom({ playing: !doom.playing });
  };

  return (
    <section
      aria-label="Scene controls"
      data-testid="studio-dock"
      className="relative z-30 shrink-0 border-t border-white/[0.08] bg-[#111524]/95 backdrop-blur-md"
    >
      <div className="mx-auto max-w-[1280px] px-3 sm:px-5">
        {/* Compact Header / Utility Strip */}
        <div className="flex h-12 items-center justify-between gap-2">
          {/* Left: Context Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {isSea && (
              <>
                <TabButton
                  active={seaTab === "ocean"}
                  onClick={() => {
                    setSeaTab("ocean");
                    if (!open) onToggleOpen();
                  }}
                  icon={<Waves className="h-3.5 w-3.5" aria-hidden="true" />}
                  label="Ocean & HDRI"
                  testId="tab-sea-ocean"
                />
                <TabButton
                  active={seaTab === "surfer"}
                  onClick={() => {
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
                  active={citadelTab === "timeline"}
                  onClick={() => {
                    setCitadelTab("timeline");
                    if (!open) onToggleOpen();
                  }}
                  icon={<Clock className="h-3.5 w-3.5" aria-hidden="true" />}
                  label="Citadel"
                  testId="tab-citadel-room"
                />
                <TabButton
                  active={citadelTab === "kang"}
                  onClick={() => {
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
                  active={campTab === "atmosphere"}
                  onClick={() => {
                    setCampTab("atmosphere");
                    if (!open) onToggleOpen();
                  }}
                  icon={<Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
                  label="Atmosphere"
                />
                <TabButton
                  active={campTab === "fire"}
                  onClick={() => {
                    setCampTab("fire");
                    if (!open) onToggleOpen();
                  }}
                  icon={<Flame className="h-3.5 w-3.5" aria-hidden="true" />}
                  label="Fire Style"
                />
                <TabButton
                  active={campTab === "character"}
                  onClick={() => {
                    setCampTab("character");
                    if (!open) onToggleOpen();
                  }}
                  icon={<Shield className="h-3.5 w-3.5" aria-hidden="true" />}
                  label="Characters"
                />
                <TabButton
                  active={campTab === "objects"}
                  onClick={() => {
                    setCampTab("objects");
                    if (!open) onToggleOpen();
                  }}
                  icon={<Package className="h-3.5 w-3.5" aria-hidden="true" />}
                  label="Objects"
                  testId="tab-camp-objects"
                />
              </>
            )}

            {isDoom && (
              <>
                <TabButton
                  active={doomTab === "doom"}
                  onClick={() => {
                    setDoomTab("doom");
                    if (!open) onToggleOpen();
                  }}
                  icon={<Shield className="h-3.5 w-3.5" aria-hidden="true" />}
                  label="Dr. Doom"
                />
                <TabButton
                  active={doomTab === "fire"}
                  onClick={() => {
                    setDoomTab("fire");
                    if (!open) onToggleOpen();
                  }}
                  icon={<Flame className="h-3.5 w-3.5" aria-hidden="true" />}
                  label="Fire Style"
                />
              </>
            )}
          </div>

          {/* Right: Film Grain, Silhouettes, Playback, Audio, SVG Export, Reset, Collapse */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onToggleGrain}
              aria-pressed={grainEnabled}
              data-testid="toggle-grain"
              title="Toggle analog cinema film grain across all scenes (G)"
              className={`min-h-[38px] inline-flex items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942] ${
                grainEnabled
                  ? "bg-[#70E4FF]/16 text-[#D8F8FF] border border-[#70E4FF]/40"
                  : "text-[#C7D0E4] hover:bg-white/[0.08] hover:text-white border border-transparent"
              }`}
            >
              <Film className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Grain</span>
            </button>

            <button
              type="button"
              onClick={onToggleSilhouette}
              aria-pressed={silhouetteMode}
              data-testid="toggle-silhouettes"
              title="Toggle 2.5D backlit silhouette mode across all scenes (S)"
              className={`min-h-[38px] inline-flex items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942] ${
                silhouetteMode
                  ? "bg-[#F5B942]/18 text-[#FFE49A] border border-[#F5B942]/45"
                  : "text-[#C7D0E4] hover:bg-white/[0.08] hover:text-white border border-transparent"
              }`}
            >
              <Contrast className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Silhouettes</span>
            </button>

            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause animation" : "Play animation"}
              title={isPlaying ? "Pause (Space)" : "Play (Space)"}
              className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg text-[#C7D0E4] transition-colors hover:bg-white/[0.08] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942]"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Play className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            {isCamp && (
              <button
                type="button"
                onClick={onToggleAudio}
                aria-label={camp.audioEnabled ? "Mute campfire audio" : "Enable campfire audio"}
                aria-pressed={camp.audioEnabled}
                title="Campfire & wind ambience"
                className={`min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942] ${
                  camp.audioEnabled
                    ? "bg-[#F5B942]/18 text-[#F5B942]"
                    : "text-[#C7D0E4] hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                {camp.audioEnabled ? (
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={onExportSvg}
              title="Download vector SVG"
              className="hidden sm:inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-[#C7D0E4] transition-colors hover:bg-white/[0.08] hover:text-white whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942]"
            >
              <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>SVG</span>
            </button>

            <button
              type="button"
              onClick={onReset}
              aria-label="Reset current view settings"
              title="Reset settings (R)"
              className="hidden sm:inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg text-[#C7D0E4] transition-colors hover:bg-white/[0.08] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onToggleOpen}
              aria-expanded={open}
              aria-label={open ? "Hide controls" : "Show controls"}
              className="min-h-[38px] inline-flex items-center gap-1 rounded-lg px-2.5 text-xs font-medium text-[#C7D0E4] transition-colors hover:bg-white/[0.08] hover:text-white whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942]"
            >
              {open ? (
                <>
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Hide</span>
                </>
              ) : (
                <>
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Controls</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Expanded Control Panel */}
        {open && (
          <div className="border-t border-white/[0.07] py-3">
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
            {isDoom && (
              <DoomDockPanels
                tab={doomTab}
                doom={doom}
                onUpdateDoom={onUpdateDoom}
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
};
