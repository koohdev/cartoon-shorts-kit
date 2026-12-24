import React, { useEffect, useRef, useState } from "react";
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
import { type HaymitchShot0StageHandle } from "../characters/sotr/HaymitchShot0Stage";
import { type HaymitchShot2StageHandle } from "../characters/sotr/HaymitchShot2Stage";
import { type HaymitchShot3StageHandle } from "../characters/sotr/HaymitchShot3Stage";
import { type HaymitchShot4StageHandle } from "../characters/sotr/HaymitchShot4Stage";
import { type HaymitchShot5StageHandle } from "../characters/sotr/HaymitchShot5Stage";
import { type HaymitchShot6StageHandle } from "../characters/sotr/HaymitchShot6Stage";
import { type HaymitchShot7StageHandle } from "../characters/sotr/HaymitchShot7Stage";
import { type HaymitchShot8StageHandle } from "../characters/sotr/HaymitchShot8Stage";
import { type HaymitchShot9StageHandle } from "../characters/sotr/HaymitchShot9Stage";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import { type HaymitchShot1Settings } from "../logic/haymitchShot1State";
import { DEFAULT_SHOT2_SETTINGS, shot2Controller, type Shot2Settings } from "../logic/sotrShot2State";
import { DEFAULT_SHOT3_SETTINGS, shot3Controller, type Shot3Settings } from "../logic/sotrShot3State";
import { DEFAULT_SHOT4_SETTINGS, shot4Controller, type Shot4Settings } from "../logic/sotrShot4State";
import { DEFAULT_SHOT5_SETTINGS, shot5Controller, type Shot5Settings } from "../logic/sotrShot5State";
import { DEFAULT_SHOT6_SETTINGS, shot6Controller, type Shot6Settings } from "../logic/sotrShot6State";
import { DEFAULT_SHOT7_SETTINGS, shot7Controller, type Shot7Settings } from "../logic/sotrShot7State";
import { DEFAULT_SHOT8_SETTINGS, shot8Controller, type Shot8Settings } from "../logic/sotrShot8State";
import { DEFAULT_SHOT9_SETTINGS, shot9Controller, type Shot9Settings } from "../logic/sotrShot9State";
import { useSotrContinuousReel } from "../logic/useSotrContinuousReel";
import { TabButton } from "./DockPrimitives";
import { SotrPropLibraryView } from "./SotrPropLibraryView";
import { SotrShotDockSwitch } from "./SotrShotDockSwitch";
import { SotrShotViewport } from "./SotrShotViewport";
import { SotrStudioHeader } from "./SotrStudioHeader";
import {
  loadShotSettings,
  resolveInitialSotrShot,
  saveShotSettings,
  type SotrViewId,
} from "./sotrStudioHelpers";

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
 * Dedicated 50th Hunger Games Studio page featuring:
 *   - Shot 1 · Sub-A Tunnel Detonation (00:00–00:05)
 *   - Shot 2 · 3-Cut Kinetic Flash Montage (00:05–00:10)
 *   - Shot 3 · Victors' Village Rain Kitchen (00:10–00:15)
 *   - Shot 4 · District 12 Square & 50th Banners (00:15–00:20)
 *   - Prop Library & Individual Asset Preview Inspector (sotrLibrary.json)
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
  const [shot2, setShot2] = useState<Shot2Settings>(() =>
    loadShotSettings("sotr_shot2_v1", (r) => shot2Controller.sanitizeSettings(r))
  );
  const [shot3, setShot3] = useState<Shot3Settings>(() =>
    loadShotSettings("sotr_shot3_v1", (r) => shot3Controller.sanitizeSettings(r))
  );
  const [shot4, setShot4] = useState<Shot4Settings>(() =>
    loadShotSettings("sotr_shot4_v1", (r) => shot4Controller.sanitizeSettings(r))
  );
  const [shot5, setShot5] = useState<Shot5Settings>(() =>
    loadShotSettings("sotr_shot5_v1", (r) => shot5Controller.sanitizeSettings(r))
  );
  const [shot6, setShot6] = useState<Shot6Settings>(() =>
    loadShotSettings("sotr_shot6_v1", (r) => shot6Controller.sanitizeSettings(r))
  );
  const [shot7, setShot7] = useState<Shot7Settings>(() =>
    loadShotSettings("sotr_shot7_v1", (r) => shot7Controller.sanitizeSettings(r))
  );
  const [shot8, setShot8] = useState<Shot8Settings>(() =>
    loadShotSettings("sotr_shot8_v1", (r) => shot8Controller.sanitizeSettings(r))
  );
  const [shot9, setShot9] = useState<Shot9Settings>(() =>
    loadShotSettings("sotr_shot9_v1", (r) => shot9Controller.sanitizeSettings(r))
  );
  const [localExporting, setLocalExporting] = useState(false);
  const [shot0Playing, setShot0Playing] = useState(true);
  const [shot0Tick, setShot0Tick] = useState(0);
  const [shot0ResetKey, setShot0ResetKey] = useState(0);

  const shot0Ref = useRef<HaymitchShot0StageHandle | null>(null);
  const shot2Ref = useRef<HaymitchShot2StageHandle | null>(null);
  const shot3Ref = useRef<HaymitchShot3StageHandle | null>(null);
  const shot4Ref = useRef<HaymitchShot4StageHandle | null>(null);
  const shot5Ref = useRef<HaymitchShot5StageHandle | null>(null);
  const shot6Ref = useRef<HaymitchShot6StageHandle | null>(null);
  const shot7Ref = useRef<HaymitchShot7StageHandle | null>(null);
  const shot8Ref = useRef<HaymitchShot8StageHandle | null>(null);
  const shot9Ref = useRef<HaymitchShot9StageHandle | null>(null);

  useEffect(() => saveShotSettings("sotr_shot2_v1", shot2), [shot2]);
  useEffect(() => saveShotSettings("sotr_shot3_v1", shot3), [shot3]);
  useEffect(() => saveShotSettings("sotr_shot4_v1", shot4), [shot4]);
  useEffect(() => saveShotSettings("sotr_shot5_v1", shot5), [shot5]);
  useEffect(() => saveShotSettings("sotr_shot6_v1", shot6), [shot6]);
  useEffect(() => saveShotSettings("sotr_shot7_v1", shot7), [shot7]);
  useEffect(() => saveShotSettings("sotr_shot8_v1", shot8), [shot8]);
  useEffect(() => saveShotSettings("sotr_shot9_v1", shot9), [shot9]);

  const isPlaying =
    activeShot === "shot0" ? shot0Playing
    : activeShot === "shot1" ? haymitch.playing
    : activeShot === "shot2" ? shot2.playing
    : activeShot === "shot3" ? shot3.playing
    : activeShot === "shot4" ? shot4.playing
    : activeShot === "shot5" ? shot5.playing
    : activeShot === "shot6" ? shot6.playing
    : activeShot === "shot7" ? shot7.playing
    : activeShot === "shot8" ? shot8.playing
    : shot9.playing;

  const activateShotForReel = (shot: SotrShotTag) => {
    setActiveShot(shot);
    if (shot === "shot0") {
      setShot0Tick(0);
      setShot0ResetKey((k) => k + 1);
      setShot0Playing(true);
    } else if (shot === "shot1") onUpdateHaymitch({ cameraPhase: "auto", playing: true, playbackTick: 0 });
    else if (shot === "shot2") setShot2((p) => ({ ...p, cutMode: "auto", playing: true, playbackTick: 0 }));
    else if (shot === "shot3") setShot3((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 }));
    else if (shot === "shot4") setShot4((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 }));
    else if (shot === "shot5") setShot5((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 }));
    else if (shot === "shot6") setShot6((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 }));
    else if (shot === "shot7") setShot7((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 }));
    else if (shot === "shot8") setShot8((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 }));
    else if (shot === "shot9") setShot9((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 }));
  };

  const { reelPlaying, reelStatus, stopReel, toggleReel } = useSotrContinuousReel({
    activeShot,
    onActivateShot: activateShotForReel,
  });

  const handleManualSelectShot = (shot: SotrViewId) => {
    if (reelPlaying) stopReel();
    setActiveShot(shot);
  };

  const handleTogglePlay = () => {
    if (reelPlaying && isPlaying) stopReel();
    if (activeShot === "shot0") setShot0Playing((p) => !p);
    else if (activeShot === "shot1") onUpdateHaymitch({ playing: !haymitch.playing });
    else if (activeShot === "shot2") setShot2((p) => ({ ...p, playing: !p.playing }));
    else if (activeShot === "shot3") setShot3((p) => ({ ...p, playing: !p.playing }));
    else if (activeShot === "shot4") setShot4((p) => ({ ...p, playing: !p.playing }));
    else if (activeShot === "shot5") setShot5((p) => ({ ...p, playing: !p.playing }));
    else if (activeShot === "shot6") setShot6((p) => ({ ...p, playing: !p.playing }));
    else if (activeShot === "shot7") setShot7((p) => ({ ...p, playing: !p.playing }));
    else if (activeShot === "shot8") setShot8((p) => ({ ...p, playing: !p.playing }));
    else if (activeShot === "shot9") setShot9((p) => ({ ...p, playing: !p.playing }));
  };

  const handleResetActive = () => {
    if (activeShot === "shot0") {
      setShot0Tick(0);
      setShot0ResetKey((k) => k + 1);
      setShot0Playing(true);
    } else if (activeShot === "shot1") onReset();
    else if (activeShot === "shot2") setShot2({ ...DEFAULT_SHOT2_SETTINGS });
    else if (activeShot === "shot3") setShot3({ ...DEFAULT_SHOT3_SETTINGS });
    else if (activeShot === "shot4") setShot4({ ...DEFAULT_SHOT4_SETTINGS });
    else if (activeShot === "shot5") setShot5({ ...DEFAULT_SHOT5_SETTINGS });
    else if (activeShot === "shot6") setShot6({ ...DEFAULT_SHOT6_SETTINGS });
    else if (activeShot === "shot7") setShot7({ ...DEFAULT_SHOT7_SETTINGS });
    else if (activeShot === "shot8") setShot8({ ...DEFAULT_SHOT8_SETTINGS });
    else if (activeShot === "shot9") setShot9({ ...DEFAULT_SHOT9_SETTINGS });
  };

  const handleExportActivePng = async () => {
    if (exporting || localExporting || activeShot === "library") return;
    if (activeShot === "shot1") return onExportPng();
    setLocalExporting(true);
    try {
      if (activeShot === "shot0") await shot0Ref.current?.exportPng("shot0-intro-broll.png");
      else if (activeShot === "shot2") await shot2Ref.current?.exportPng(`shot2-${shot2.cutMode}.png`);
      else if (activeShot === "shot3") await shot3Ref.current?.exportPng(`shot3-kitchen-${shot3.phaseMode}.png`);
      else if (activeShot === "shot4") await shot4Ref.current?.exportPng(`shot4-square-${shot4.phaseMode}.png`);
      else if (activeShot === "shot5") await shot5Ref.current?.exportPng(`shot5-archive-${shot5.phaseMode}.png`);
      else if (activeShot === "shot6") await shot6Ref.current?.exportPng(`shot6-snow-${shot6.phaseMode}.png`);
      else if (activeShot === "shot7") await shot7Ref.current?.exportPng(`shot7-wall-${shot7.phaseMode}.png`);
      else if (activeShot === "shot8") await shot8Ref.current?.exportPng(`shot8-bowls-${shot8.phaseMode}.png`);
      else if (activeShot === "shot9") await shot9Ref.current?.exportPng(`shot9-arena-${shot9.phaseMode}.png`);
    } finally {
      setLocalExporting(false);
    }
  };

  const handleExportActiveSvg = () => {
    if (activeShot === "shot0") shot0Ref.current?.exportSvg("shot0-intro-broll.svg");
    else if (activeShot === "shot1") onExportSvg();
    else if (activeShot === "shot2") shot2Ref.current?.exportSvg(`shot2-${shot2.cutMode}.svg`);
    else if (activeShot === "shot3") shot3Ref.current?.exportSvg(`shot3-kitchen-${shot3.phaseMode}.svg`);
    else if (activeShot === "shot4") shot4Ref.current?.exportSvg(`shot4-square-${shot4.phaseMode}.svg`);
    else if (activeShot === "shot5") shot5Ref.current?.exportSvg(`shot5-archive-${shot5.phaseMode}.svg`);
    else if (activeShot === "shot6") shot6Ref.current?.exportSvg(`shot6-snow-${shot6.phaseMode}.svg`);
    else if (activeShot === "shot7") shot7Ref.current?.exportSvg(`shot7-wall-${shot7.phaseMode}.svg`);
    else if (activeShot === "shot8") shot8Ref.current?.exportSvg(`shot8-bowls-${shot8.phaseMode}.svg`);
    else if (activeShot === "shot9") shot9Ref.current?.exportSvg(`shot9-arena-${shot9.phaseMode}.svg`);
  };

  const allCaptionsVisible = haymitch.showCaptions;

  const handleToggleAllCaptions = () => {
    const next = !allCaptionsVisible;
    onUpdateHaymitch({ showCaptions: next });
    setShot2((p) => ({ ...p, showCaptions: next }));
    setShot3((p) => ({ ...p, showCaptions: next }));
    setShot4((p) => ({ ...p, showCaptions: next }));
    setShot5((p) => ({ ...p, showCaptions: next }));
    setShot6((p) => ({ ...p, showCaptions: next }));
    setShot7((p) => ({ ...p, showCaptions: next }));
    setShot8((p) => ({ ...p, showCaptions: next }));
    setShot9((p) => ({ ...p, showCaptions: next }));
  };

  const isBusy = exporting || localExporting;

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
        onToggleAllCaptions={handleToggleAllCaptions}
        onToggleReel={toggleReel}
        onSelectShot={handleManualSelectShot}
        onBackToMainStudio={onBackToMainStudio}
        onExportPng={handleExportActivePng}
      />

      {/* Main Content: 16:9 Theatrical Stage OR Full Prop Library & Preview Inspector */}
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
            shot0Ref={shot0Ref}
            shot1Ref={stageRef}
            shot2Ref={shot2Ref}
            shot3Ref={shot3Ref}
            shot4Ref={shot4Ref}
            shot5Ref={shot5Ref}
            shot6Ref={shot6Ref}
            shot7Ref={shot7Ref}
            shot8Ref={shot8Ref}
            shot9Ref={shot9Ref}
            haymitch={haymitch}
            shot2={shot2}
            shot3={shot3}
            shot4={shot4}
            shot5={shot5}
            shot6={shot6}
            shot7={shot7}
            shot8={shot8}
            shot9={shot9}
            silhouetteMode={silhouetteMode}
            grainEnabled={grainEnabled}
            grainIntensity={grainIntensity}
            shot0Playing={shot0Playing}
            shot0Tick={shot0Tick}
            shot0ResetKey={shot0ResetKey}
          />
        )}
      </main>

      {/* Bottom Controls Dock (hidden cleanly on Prop Library view) */}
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
                  aria-label={isPlaying ? "Pause animation" : "Play animation"}
                  data-testid="toggle-play"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#B8C4DC] hover:bg-white/[0.08] hover:text-white cursor-pointer"
                >
                  {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                </button>

                <button
                  type="button"
                  onClick={handleExportActiveSvg}
                  aria-label="Download vector SVG"
                  data-testid="btn-export-svg"
                  className="inline-flex h-8 items-center gap-1 rounded-lg px-2 text-xs font-medium text-[#B8C4DC] hover:bg-white/[0.08] hover:text-white cursor-pointer"
                >
                  <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden lg:inline">SVG</span>
                </button>

                <button
                  type="button"
                  onClick={handleResetActive}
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
                  shot2={shot2}
                  shot3={shot3}
                  shot4={shot4}
                  shot5={shot5}
                  shot6={shot6}
                  shot7={shot7}
                  shot8={shot8}
                  shot9={shot9}
                  onUpdateHaymitch={onUpdateHaymitch}
                  setShot2={setShot2}
                  setShot3={setShot3}
                  setShot4={setShot4}
                  setShot5={setShot5}
                  setShot6={setShot6}
                  setShot7={setShot7}
                  setShot8={setShot8}
                  setShot9={setShot9}
                />
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
};
