import React, { useCallback, useEffect, useRef, useState } from "react";
import { CampAudioSynth } from "./audio/campAudio";
import {
  WinterCampStage,
  type WinterCampStageHandle,
} from "./characters/camp/WinterCampStage";
import {
  CitadelStage,
  type CitadelStageHandle,
} from "./characters/citadel/CitadelStage";
import { DrDoomStage, type DrDoomStageHandle } from "./characters/doom/DrDoomStage";
import { SeaStage, type SeaStageHandle } from "./characters/sea/SeaStage";
import { LandmarkCard } from "./components/LandmarkCard";
import { StudioDock } from "./components/StudioDock";
import { TopBar } from "./components/TopBar";
import {
  createDefaultCampObjects,
  DEFAULT_CAMP_SETTINGS,
  DEFAULT_CHARACTER_VARIANTS,
  DEFAULT_CITADEL_SETTINGS,
  DEFAULT_DOOM_SETTINGS,
  DEFAULT_SEA_SETTINGS,
  DEFAULT_STUDIO_STATE,
  resolveInitialViewFromSearch,
  sanitizeStudioState,
  type CampLandmarkId,
  type CampSettings,
  type CitadelSettings,
  type DoomSettings,
  type SeaSettings,
  type StudioState,
  type StudioViewId,
} from "./logic/studioState";

const STORAGE_KEY = "doomstyle_studio_state_v9";

function loadInitialStudioState(): StudioState {
  let base: StudioState = DEFAULT_STUDIO_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      base = sanitizeStudioState(JSON.parse(raw) as Partial<StudioState>);
    }
  } catch {
    base = DEFAULT_STUDIO_STATE;
  }

  return {
    ...base,
    activeView: resolveInitialViewFromSearch(window.location.search, base.activeView),
  };
}

export function App() {
  const [state, setState] = useState<StudioState>(() => loadInitialStudioState());
  const [dockOpen, setDockOpen] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth >= 640 : true
  );
  const [selectedLandmark, setSelectedLandmark] = useState<CampLandmarkId | null>(null);
  const [exporting, setExporting] = useState<boolean>(false);

  const seaStageRef = useRef<SeaStageHandle | null>(null);
  const citadelStageRef = useRef<CitadelStageHandle | null>(null);
  const campStageRef = useRef<WinterCampStageHandle | null>(null);
  const doomStageRef = useRef<DrDoomStageHandle | null>(null);
  const audioRef = useRef<CampAudioSynth | null>(null);

  // Persist user preferences (never auto-start audio)
  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          ...state,
          camp: { ...state.camp, audioEnabled: false },
        })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  // Manage procedural winter camp audio
  useEffect(() => {
    const shouldPlayAudio = state.activeView === "camp" && state.camp.audioEnabled;
    if (shouldPlayAudio) {
      if (!audioRef.current) {
        audioRef.current = new CampAudioSynth();
      }
      audioRef.current.start();
    } else {
      audioRef.current?.stop();
    }
  }, [state.activeView, state.camp.audioEnabled]);

  useEffect(() => {
    return () => {
      audioRef.current?.dispose();
      audioRef.current = null;
    };
  }, []);

  const handleSelectView = useCallback((view: StudioViewId) => {
    setSelectedLandmark(null);
    setState((prev) => ({ ...prev, activeView: view }));
  }, []);

  const handleToggleSilhouette = useCallback(() => {
    setState((prev) => ({ ...prev, silhouetteMode: !prev.silhouetteMode }));
  }, []);

  const handleToggleGrain = useCallback(() => {
    setState((prev) => ({ ...prev, grainEnabled: !prev.grainEnabled }));
  }, []);

  const handleUpdateGrainIntensity = useCallback((intensity: number) => {
    setState((prev) => ({
      ...prev,
      grainEnabled: intensity > 0.005,
      grainIntensity: intensity > 0.005 ? intensity : prev.grainIntensity,
    }));
  }, []);

  const handleUpdateSea = useCallback((patch: Partial<SeaSettings>) => {
    setState((prev) => ({
      ...prev,
      sea: { ...prev.sea, ...patch },
    }));
  }, []);

  const handleUpdateCitadel = useCallback((patch: Partial<CitadelSettings>) => {
    setState((prev) => ({
      ...prev,
      citadel: { ...prev.citadel, ...patch },
    }));
  }, []);

  const handleUpdateCamp = useCallback((patch: Partial<CampSettings>) => {
    setState((prev) => ({
      ...prev,
      camp: { ...prev.camp, ...patch },
    }));
  }, []);

  const handleUpdateDoom = useCallback((patch: Partial<DoomSettings>) => {
    setState((prev) => ({
      ...prev,
      doom: { ...prev.doom, ...patch },
    }));
  }, []);

  const handleToggleAudio = useCallback(() => {
    setState((prev) => ({
      ...prev,
      camp: { ...prev.camp, audioEnabled: !prev.camp.audioEnabled },
    }));
  }, []);

  const handleReset = useCallback(() => {
    setSelectedLandmark(null);
    setState((prev) => {
      if (prev.activeView === "sea") {
        return {
          ...prev,
          grainEnabled: DEFAULT_STUDIO_STATE.grainEnabled,
          grainIntensity: DEFAULT_STUDIO_STATE.grainIntensity,
          sea: { ...DEFAULT_SEA_SETTINGS },
        };
      }
      if (prev.activeView === "citadel") {
        return { ...prev, citadel: { ...DEFAULT_CITADEL_SETTINGS } };
      }
      if (prev.activeView === "camp") {
        return {
          ...prev,
          camp: {
            ...DEFAULT_CAMP_SETTINGS,
            variants: { ...DEFAULT_CHARACTER_VARIANTS },
            enabledObjects: createDefaultCampObjects(),
          },
        };
      }
      return { ...prev, doom: { ...DEFAULT_DOOM_SETTINGS } };
    });
  }, []);

  const handleExportPng = useCallback(async () => {
    if (exporting) return;
    setExporting(true);
    try {
      if (state.activeView === "sea") {
        await seaStageRef.current?.exportPng(`cosmic-sea-${state.sea.hdriPreset}.png`);
      } else if (state.activeView === "citadel") {
        await citadelStageRef.current?.exportPng(
          `end-of-time-${state.citadel.timelineMode}.png`
        );
      } else if (state.activeView === "camp") {
        await campStageRef.current?.exportPng(`winter-camp-${state.camp.mood}.png`);
      } else {
        await doomStageRef.current?.exportPng(`doomstadt-${state.doom.maskMode}.png`);
      }
    } finally {
      setExporting(false);
    }
  }, [
    exporting,
    state.activeView,
    state.sea.hdriPreset,
    state.citadel.timelineMode,
    state.camp.mood,
    state.doom.maskMode,
  ]);

  const handleExportSvg = useCallback(() => {
    if (state.activeView === "sea") {
      seaStageRef.current?.exportSvg(`cosmic-sea-${state.sea.hdriPreset}.svg`);
    } else if (state.activeView === "citadel") {
      citadelStageRef.current?.exportSvg(
        `end-of-time-${state.citadel.timelineMode}.svg`
      );
    } else if (state.activeView === "camp") {
      campStageRef.current?.exportSvg(`winter-camp-${state.camp.mood}.svg`);
    } else {
      doomStageRef.current?.exportSvg(`doomstadt-${state.doom.maskMode}.svg`);
    }
  }, [
    state.activeView,
    state.sea.hdriPreset,
    state.citadel.timelineMode,
    state.camp.mood,
    state.doom.maskMode,
  ]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "1") {
        handleSelectView("sea");
      } else if (e.key === "2") {
        handleSelectView("citadel");
      } else if (e.key === "3") {
        handleSelectView("camp");
      } else if (e.key === "4") {
        handleSelectView("doomstadt");
      } else if (e.key === "s" || e.key === "S") {
        handleToggleSilhouette();
      } else if (e.key === "g" || e.key === "G") {
        handleToggleGrain();
      } else if (e.code === "Space") {
        e.preventDefault();
        setState((prev) => {
          if (prev.activeView === "sea") {
            return { ...prev, sea: { ...prev.sea, playing: !prev.sea.playing } };
          }
          if (prev.activeView === "citadel") {
            return { ...prev, citadel: { ...prev.citadel, playing: !prev.citadel.playing } };
          }
          if (prev.activeView === "camp") {
            return { ...prev, camp: { ...prev.camp, playing: !prev.camp.playing } };
          }
          return { ...prev, doom: { ...prev.doom, playing: !prev.doom.playing } };
        });
      } else if (e.key === "h" || e.key === "H") {
        setDockOpen((prev) => !prev);
      } else if (e.key === "r" || e.key === "R") {
        handleReset();
      } else if (e.key === "Escape") {
        setSelectedLandmark(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleReset, handleSelectView, handleToggleGrain, handleToggleSilhouette]);

  const showLandmarks =
    state.activeView === "sea" ||
    state.activeView === "camp" ||
    state.activeView === "citadel";

  return (
    <div
      className="flex h-screen w-screen flex-col overflow-hidden bg-[#0D101B] text-[#EEF1F8]"
      data-active-view={state.activeView}
      data-silhouette-mode={String(state.silhouetteMode)}
      data-grain-enabled={String(state.grainEnabled)}
      data-grain-intensity={state.grainIntensity.toFixed(2)}
      data-sea-hdri={state.sea.hdriPreset}
      data-sea-surfer={state.sea.surferVariant}
      data-sea-anim={state.sea.animAction}
      data-citadel-timeline={state.citadel.timelineMode}
      data-citadel-kang={state.citadel.kangVariant}
      data-citadel-surfer={state.citadel.surferVariant}
      data-citadel-show-surfer={String(state.citadel.showSurfer)}
      data-citadel-anim={state.citadel.animAction}
      data-camp-mood={state.camp.mood}
      data-camp-pose={state.camp.pose}
      data-camp-anim={state.camp.animAction}
      data-camp-layout={state.camp.castLayout}
      data-camp-beast-variant={state.camp.variants.beast}
      data-camp-nightcrawler-variant={state.camp.variants.nightcrawler}
      data-camp-magneto-variant={state.camp.variants.magneto}
      data-camp-doom-variant={state.camp.variants.doom}
      data-camp-fire-mode={state.camp.fireMode}
      data-doom-mask={state.doom.maskMode}
      data-doom-fire-mode={state.doom.fireMode}
    >
      <TopBar
        activeView={state.activeView}
        exporting={exporting}
        onSelectView={handleSelectView}
        onExportPng={handleExportPng}
      />

      {/* Centered Theatrical 16:9 Stage (matches 686x386 Doomstyle artwork ratio) */}
      <main className="relative flex flex-1 min-h-0 items-center justify-center overflow-hidden p-3 sm:p-5 md:p-6">
        <div
          className={`relative aspect-[686/386] max-h-full max-w-[1280px] overflow-hidden rounded-2xl border border-white/[0.11] bg-[#0B0C18] shadow-[0_24px_80px_rgba(0,0,0,0.68)] transition-[width] duration-200 ${
            dockOpen
              ? "w-[min(100%,calc((100vh-204px)*686/386))]"
              : "w-[min(100%,calc((100vh-142px)*686/386))]"
          }`}
        >
          {state.activeView === "sea" && (
            <SeaStage
              ref={seaStageRef}
              hdriPreset={state.sea.hdriPreset}
              surferVariant={state.sea.surferVariant}
              pose={state.sea.pose}
              animAction={state.sea.animAction}
              waveIntensity={state.sea.waveIntensity}
              animate={state.sea.playing}
              silhouetteMode={state.silhouetteMode}
              grainEnabled={state.grainEnabled}
              grainIntensity={state.grainIntensity}
              idPrefix="cosmic-sea"
              onSelectLandmark={setSelectedLandmark}
              className="h-full w-full"
            />
          )}

          {state.activeView === "citadel" && (
            <CitadelStage
              ref={citadelStageRef}
              timelineMode={state.citadel.timelineMode}
              kangVariant={state.citadel.kangVariant}
              showSurfer={state.citadel.showSurfer}
              surferVariant={state.citadel.surferVariant}
              pose={state.citadel.pose}
              animAction={state.citadel.animAction}
              glowIntensity={state.citadel.glowIntensity}
              animate={state.citadel.playing}
              silhouetteMode={state.silhouetteMode}
              grainEnabled={state.grainEnabled}
              grainIntensity={state.grainIntensity}
              idPrefix="citadel"
              onSelectLandmark={setSelectedLandmark}
              className="h-full w-full"
            />
          )}

          {state.activeView === "camp" && (
            <WinterCampStage
              ref={campStageRef}
              mood={state.camp.mood}
              pose={state.camp.pose}
              animAction={state.camp.animAction}
              castLayout={state.camp.castLayout}
              leftCharacter={state.camp.leftCharacter}
              rightCharacter={state.camp.rightCharacter}
              soloCharacter={state.camp.soloCharacter}
              variants={state.camp.variants}
              fireMode={state.camp.fireMode}
              fireIntensity={state.camp.fireIntensity}
              snowIntensity={state.camp.snowIntensity}
              enabledObjects={state.camp.enabledObjects}
              animate={state.camp.playing}
              silhouetteMode={state.silhouetteMode}
              grainEnabled={state.grainEnabled}
              grainIntensity={state.grainIntensity}
              idPrefix="winter-camp"
              onSelectLandmark={setSelectedLandmark}
              className="h-full w-full"
            />
          )}

          {state.activeView === "doomstadt" && (
            <DrDoomStage
              ref={doomStageRef}
              maskMode={state.doom.maskMode}
              showBrokenOverlay={state.doom.showBrokenOverlay}
              animate={state.doom.playing}
              glowIntensity={state.doom.glowIntensity}
              fireMode={state.doom.fireMode}
              fireIntensity={state.doom.fireIntensity}
              silhouetteMode={state.silhouetteMode}
              grainEnabled={state.grainEnabled}
              grainIntensity={state.grainIntensity}
              idPrefix="doomstadt"
              className="h-full w-full"
            />
          )}
        </div>

        {showLandmarks && selectedLandmark && (
          <LandmarkCard
            landmarkId={selectedLandmark}
            onClose={() => setSelectedLandmark(null)}
          />
        )}
      </main>

      <StudioDock
        activeView={state.activeView}
        silhouetteMode={state.silhouetteMode}
        grainEnabled={state.grainEnabled}
        grainIntensity={state.grainIntensity}
        sea={state.sea}
        citadel={state.citadel}
        camp={state.camp}
        doom={state.doom}
        open={dockOpen}
        onToggleOpen={() => setDockOpen((prev) => !prev)}
        onToggleSilhouette={handleToggleSilhouette}
        onToggleGrain={handleToggleGrain}
        onUpdateGrainIntensity={handleUpdateGrainIntensity}
        onUpdateSea={handleUpdateSea}
        onUpdateCitadel={handleUpdateCitadel}
        onUpdateCamp={handleUpdateCamp}
        onUpdateDoom={handleUpdateDoom}
        onToggleAudio={handleToggleAudio}
        onExportSvg={handleExportSvg}
        onReset={handleReset}
      />
    </div>
  );
}

export default App;
