import React, { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Contrast,
  FileCode2,
  Film,
  Library,
  Package,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { type HaymitchShot1StageHandle } from "../characters/haymitch/HaymitchShot1Stage";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import { type HaymitchShot1Settings } from "../logic/haymitchShot1State";
import { useSotrContinuousReel } from "../logic/useSotrContinuousReel";
import { TabButton } from "./DockPrimitives";
import { SotrPropLibraryView } from "./SotrPropLibraryView";
import { SotrShotDockSwitch } from "./SotrShotDockSwitch";
import { SotrShotViewport } from "./SotrShotViewport";
import { SotrStudioHeader } from "./SotrStudioHeader";
import { resolveInitialSotrShot, type SotrViewId } from "./sotrStudioHelpers";
import { useSotrShotStates } from "./useSotrShotStates";

interface SotrStudioPageProps {
  stageRef: React.MutableRefObject<HaymitchShot1StageHandle | null>;
  haymitch: HaymitchShot1Settings;
  silhouetteMode: boolean;
  grainEnabled: boolean;
  grainIntensity: number;
  dockOpen: boolean;
  exporting: boolean;
  onBackToMainStudio: () => void;
  onToggleDockOpen: () => void;
  onToggleSilhouette: () => void;
  onToggleGrain: () => void;
  onUpdateHaymitch: (patch: Partial<HaymitchShot1Settings>) => void;
  onExportPng: () => void;
  onExportSvg: () => void;
  onReset: () => void;
}

type SotrTabId = "shot" | "layers";

/**
 * Dedicated 50th Hunger Games Studio page featuring Shots 0–10
 * plus the searchable Prop Library & standalone preview inspector.
 */
export const SotrStudioPage: React.FC<SotrStudioPageProps> = ({
  stageRef,
  haymitch,
  silhouetteMode,
  grainEnabled,
  grainIntensity,
  dockOpen,
  exporting,
  onBackToMainStudio,
  onToggleDockOpen,
  onToggleSilhouette,
  onToggleGrain,
  onUpdateHaymitch,
  onExportPng,
  onExportSvg,
  onReset,
}) => {
  const [activeShot, setActiveShot] = useState<SotrViewId>(() => resolveInitialSotrShot());
  const [activeTab, setActiveTab] = useState<SotrTabId>("shot");

  const s = useSotrShotStates({
    activeShot,
    haymitch,
    onUpdateHaymitch,
    onResetShot1: onReset,
    onExportShot1Png: onExportPng,
    onExportShot1Svg: onExportSvg,
    setActiveShot,
    stageRef,
  });

  const { reelPlaying, reelStatus, stopReel, toggleReel } = useSotrContinuousReel({
    activeShot,
    onActivateShot: s.activateShotForReel,
  });

  const handleManualSelectShot = (shot: SotrViewId) => {
    if (reelPlaying) stopReel();
    setActiveShot(shot);
  };

  const handleTogglePlay = () => {
    if (reelPlaying && s.isPlaying) stopReel();
    s.toggleActivePlay();
  };

  const allCaptionsVisible = haymitch.showCaptions;
  const isBusy = exporting || s.localExporting;

  return (
    <div
      className="flex h-screen w-screen flex-col overflow-hidden bg-[#0D101B] text-[#EEF1F8]"
      data-active-view="haymitch"
      data-sotr-studio="true"
      data-sotr-shot={activeShot}
      data-silhouette-mode={String(silhouetteMode)}
      data-grain-enabled={String(grainEnabled)}
      data-grain-intensity={grainIntensity.toFixed(2)}
    >
      <SotrStudioHeader
        activeShot={activeShot}
        isBusy={isBusy}
        reelPlaying={reelPlaying}
        reelStatus={reelStatus}
        allCaptionsVisible={allCaptionsVisible}
        onToggleAllCaptions={() => s.toggleAllCaptions(!allCaptionsVisible)}
        onToggleReel={toggleReel}
        onSelectShot={handleManualSelectShot}
        onBackToMainStudio={onBackToMainStudio}
        onExportPng={() => s.exportActivePng(exporting)}
      />

      <main className="relative flex flex-1 min-h-0 items-center justify-center overflow-hidden p-3 sm:p-4 md:p-5">
        {activeShot === "library" ? (
          <div className="h-full w-full max-w-[1380px] overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0D101B] shadow-[0_24px_80px_rgba(0,0,0,0.68)]">
            <SotrPropLibraryView
              silhouetteMode={silhouetteMode}
              onJumpToShot={(shot: SotrShotTag) => handleManualSelectShot(shot)}
            />
          </div>
        ) : (
          <SotrShotViewport
            activeShot={activeShot}
            shot0Ref={s.shot0Ref}
            shot1Ref={stageRef}
            shot2Ref={s.shot2Ref}
            shot3Ref={s.shot3Ref}
            shot4Ref={s.shot4Ref}
            shot5Ref={s.shot5Ref}
            shot6Ref={s.shot6Ref}
            shot7Ref={s.shot7Ref}
            shot8Ref={s.shot8Ref}
            shot9Ref={s.shot9Ref}
            shot10Ref={s.shot10Ref}
            shot11Ref={s.shot11Ref}
            shot12Ref={s.shot12Ref}
            shot16Ref={s.shot16Ref}
            shot17Ref={s.shot17Ref}
            shot18Ref={s.shot18Ref}
            shot19Ref={s.shot19Ref}
            shot20Ref={s.shot20Ref}
            haymitch={haymitch}
            shot2={s.shot2}
            shot3={s.shot3}
            shot4={s.shot4}
            shot5={s.shot5}
            shot6={s.shot6}
            shot7={s.shot7}
            shot8={s.shot8}
            shot9={s.shot9}
            shot10={s.shot10}
            shot11={s.shot11}
            shot12={s.shot12}
            shot16={s.shot16}
            shot17={s.shot17}
            shot18={s.shot18}
            shot19={s.shot19}
            shot20={s.shot20}
            silhouetteMode={silhouetteMode}
            grainEnabled={grainEnabled}
            grainIntensity={grainIntensity}
            shot0Playing={s.shot0Playing}
            shot0Tick={s.shot0Tick}
            shot0ResetKey={s.shot0ResetKey}
            s13={s.s13}
            s14={s.s14}
            s15={s.s15}
            s21To26={s.s21To26}
            s27To32={s.s27To32}
            s33To40={s.s33To40}
            s41To50={s.s41To50}
            s55To60={s.s55To60}
            s61To66={s.s61To66}
            s67To82={s.s67To82}
          />
        )}
      </main>

      {activeShot !== "library" && (
        <section
          aria-label={`${activeShot} controls`}
          data-testid={`sotr-${activeShot}-dock`}
          className="relative z-30 w-full shrink-0 border-t border-white/[0.08] bg-[#101421]"
        >
          <div className="mx-auto max-w-[1440px] px-3 sm:px-6">
            <div className="flex h-12 items-center justify-between gap-2">
              <div
                role="tablist"
                aria-label="Shot inspector sections"
                className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar min-w-0"
              >
                <TabButton
                  active={activeTab === "shot"}
                  onClick={() => {
                    setActiveTab("shot");
                    if (!dockOpen) onToggleDockOpen();
                  }}
                  icon={<Film className="h-3.5 w-3.5" aria-hidden="true" />}
                  label={`Shot ${activeShot.replace("shot", "")}`}
                  testId="tab-haymitch-shot"
                />
                <TabButton
                  active={activeTab === "layers"}
                  onClick={() => {
                    setActiveTab("layers");
                    if (!dockOpen) onToggleDockOpen();
                  }}
                  icon={<Package className="h-3.5 w-3.5" aria-hidden="true" />}
                  label="Props"
                  testId="tab-haymitch-layers"
                />
                <button
                  type="button"
                  onClick={() => handleManualSelectShot("library")}
                  data-testid="btn-open-prop-preview"
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.04] px-2.5 text-xs font-medium text-[#D2DCF0] hover:bg-white/[0.09] hover:text-white cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Library className="h-3.5 w-3.5 text-[#F5B942]" aria-hidden="true" />
                  <span className="hidden sm:inline">Preview Props</span>
                </button>
              </div>

              <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={onToggleGrain}
                  aria-pressed={grainEnabled}
                  aria-label="Toggle film grain"
                  data-testid="toggle-grain"
                  className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border px-2 sm:px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    grainEnabled
                      ? "border-[#F5B942]/55 bg-[#F5B942]/15 text-[#FAF3E0]"
                      : "border-white/[0.1] bg-white/[0.04] text-[#9BA7C0] hover:bg-white/[0.08] hover:text-white"
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden md:inline">Grain</span>
                </button>

                <button
                  type="button"
                  onClick={onToggleSilhouette}
                  aria-pressed={silhouetteMode}
                  aria-label="Toggle backlit silhouettes"
                  data-testid="toggle-silhouettes"
                  className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border px-2 sm:px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    silhouetteMode
                      ? "border-[#F5B942]/55 bg-[#F5B942]/15 text-[#FAF3E0]"
                      : "border-white/[0.1] bg-white/[0.04] text-[#9BA7C0] hover:bg-white/[0.08] hover:text-white"
                  }`}
                >
                  <Contrast className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden md:inline">Silhouettes</span>
                </button>

                <div className="mx-0.5 hidden h-5 w-px bg-white/[0.1] sm:block" />

                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label={s.isPlaying ? "Pause animation" : "Play animation"}
                  data-testid="toggle-play"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#B8C4DC] hover:bg-white/[0.08] hover:text-white cursor-pointer"
                >
                  {s.isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                </button>

                <button
                  type="button"
                  onClick={s.exportActiveSvg}
                  aria-label="Download vector SVG"
                  data-testid="btn-export-svg"
                  className="inline-flex h-8 items-center gap-1 rounded-lg px-2 text-xs font-medium text-[#B8C4DC] hover:bg-white/[0.08] hover:text-white cursor-pointer"
                >
                  <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden lg:inline">SVG</span>
                </button>

                <button
                  type="button"
                  onClick={s.resetActiveShot}
                  aria-label="Reset shot settings"
                  data-testid="btn-reset"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#B8C4DC] hover:bg-white/[0.08] hover:text-white cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onToggleDockOpen}
                  aria-expanded={dockOpen}
                  aria-label={dockOpen ? "Hide controls" : "Show controls"}
                  data-testid="toggle-dock"
                  className="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-white/[0.1] bg-white/[0.04] px-2 text-xs font-medium text-[#C8D1E6] hover:bg-white/[0.1] hover:text-white cursor-pointer"
                >
                  {dockOpen ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
                  <span className="hidden sm:inline">{dockOpen ? "Hide" : "Controls"}</span>
                </button>
              </div>
            </div>

            {dockOpen && (
              <div className="border-t border-white/[0.06] py-2.5 max-h-[26vh] overflow-y-auto">
                <SotrShotDockSwitch
                  activeShot={activeShot}
                  activeTab={activeTab}
                  haymitch={haymitch}
                  shot2={s.shot2}
                  shot3={s.shot3}
                  shot4={s.shot4}
                  shot5={s.shot5}
                  shot6={s.shot6}
                  shot7={s.shot7}
                  shot8={s.shot8}
                  shot9={s.shot9}
                  shot10={s.shot10}
                  shot11={s.shot11}
                  shot12={s.shot12}
                  shot16={s.shot16}
                  shot17={s.shot17}
                  shot18={s.shot18}
                  shot19={s.shot19}
                  shot20={s.shot20}
                  onUpdateHaymitch={onUpdateHaymitch}
                  setShot2={s.setShot2}
                  setShot3={s.setShot3}
                  setShot4={s.setShot4}
                  setShot5={s.setShot5}
                  setShot6={s.setShot6}
                  setShot7={s.setShot7}
                  setShot8={s.setShot8}
                  setShot9={s.setShot9}
                  setShot10={s.setShot10}
                  setShot11={s.setShot11}
                  setShot12={s.setShot12}
                  setShot16={s.setShot16}
                  setShot17={s.setShot17}
                  setShot18={s.setShot18}
                  setShot19={s.setShot19}
                  setShot20={s.setShot20}
                  s13={s.s13}
                  s14={s.s14}
                  s15={s.s15}
                  s21To26={s.s21To26}
                  s27To32={s.s27To32}
                  s33To40={s.s33To40}
                  s41To50={s.s41To50}
                  s55To60={s.s55To60}
                  s61To66={s.s61To66}
                  s67To82={s.s67To82}
                />
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
};
