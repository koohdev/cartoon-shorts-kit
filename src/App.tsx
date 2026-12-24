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
import {
  ClockStage,
  type ClockStageHandle,
} from "./characters/clock/ClockStage";
import { DrDoomStage, type DrDoomStageHandle } from "./characters/doom/DrDoomStage";
import { type HaymitchShot1StageHandle } from "./characters/haymitch/HaymitchShot1Stage";
import {
  KatnissPovStage,
  type KatnissPovStageHandle,
} from "./characters/katniss/KatnissPovStage";
import { SeaStage, type SeaStageHandle } from "./characters/sea/SeaStage";
import { LandmarkCard } from "./components/LandmarkCard";
import { SotrStudioPage } from "./components/SotrStudioPage";
import { StudioDock } from "./components/StudioDock";
import { TopBar } from "./components/TopBar";
import {
  createDefaultCampObjects,
  createDefaultClockObjects,
  DEFAULT_CAMP_BACKGROUND_LAYERS,
  DEFAULT_CAMP_SETTINGS,
  DEFAULT_CHARACTER_VARIANTS,
  DEFAULT_CITADEL_SETTINGS,
  DEFAULT_CLOCK_BACKGROUND_LAYERS,
  DEFAULT_CLOCK_SETTINGS,
  DEFAULT_DOOM_SETTINGS,
  DEFAULT_HAYMITCH_SETTINGS,
  DEFAULT_KATNISS_SETTINGS,
  DEFAULT_SEA_BACKGROUND_LAYERS,
  DEFAULT_SEA_SETTINGS,
  DEFAULT_STUDIO_STATE,
  resolveInitialViewFromSearch,
  sanitizeStudioState,
  type CampLandmarkId,
  type CampSettings,
  type CitadelSettings,
  type ClockSettings,
  type DoomSettings,
  type HaymitchShot1Settings,
  type KatnissActId,
  type KatnissSettings,
  type SeaSettings,
  type StudioState,
  type StudioViewId,
} from "./logic/studioState";

const STORAGE_KEY = "doomstyle_studio_state_v10";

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
  const clockStageRef = useRef<ClockStageHandle | null>(null);
  const haymitchStageRef = useRef<HaymitchShot1StageHandle | null>(null);
  const katnissStageRef = useRef<KatnissPovStageHandle | null>(null);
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

  const handleUpdateClock = useCallback((patch: Partial<ClockSettings>) => {
    setState((prev) => ({
      ...prev,
      clock: { ...prev.clock, ...patch },
    }));
  }, []);

  const handleUpdateKatniss = useCallback((patch: Partial<KatnissSettings>) => {
    setState((prev) => ({
      ...prev,
      katniss: { ...prev.katniss, ...patch },
    }));
  }, []);

  const handleAdvanceKatnissAct = useCallback((nextAct: KatnissActId) => {
    setState((prev) => ({
      ...prev,
      katniss: { ...prev.katniss, act: nextAct },
    }));
  }, []);

  const handleUpdateHaymitch = useCallback((patch: Partial<HaymitchShot1Settings>) => {
    setState((prev) => ({
      ...prev,
      haymitch: { ...prev.haymitch, ...patch },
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
          sea: {
            ...DEFAULT_SEA_SETTINGS,
            backgroundLayers: { ...DEFAULT_SEA_BACKGROUND_LAYERS },
          },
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
            backgroundLayers: { ...DEFAULT_CAMP_BACKGROUND_LAYERS },
            variants: { ...DEFAULT_CHARACTER_VARIANTS },
            enabledObjects: createDefaultCampObjects(),
          },
        };
      }
      if (prev.activeView === "clock") {
        return {
          ...prev,
          clock: {
            ...DEFAULT_CLOCK_SETTINGS,
            backgroundLayers: { ...DEFAULT_CLOCK_BACKGROUND_LAYERS },
            variants: { ...DEFAULT_CHARACTER_VARIANTS },
            enabledObjects: createDefaultClockObjects(),
          },
        };
      }
      if (prev.activeView === "haymitch") {
        return { ...prev, haymitch: { ...DEFAULT_HAYMITCH_SETTINGS } };
      }
      if (prev.activeView === "katniss") {
        return { ...prev, katniss: { ...DEFAULT_KATNISS_SETTINGS } };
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
      } else if (state.activeView === "clock") {
        await clockStageRef.current?.exportPng(
          `the-clock-${state.clock.cameraMode}-${state.clock.mood}.png`
        );
      } else if (state.activeView === "haymitch") {
        await haymitchStageRef.current?.exportPng(`shot1-sub-a-tunnel.png`);
      } else if (state.activeView === "katniss") {
        await katnissStageRef.current?.exportPng(
          `katniss-pov-${state.katniss.act}-${state.katniss.mood}.png`
        );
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
    state.clock.cameraMode,
    state.clock.mood,
    state.katniss.act,
    state.katniss.mood,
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
    } else if (state.activeView === "clock") {
      clockStageRef.current?.exportSvg(
        `the-clock-${state.clock.cameraMode}-${state.clock.mood}.svg`
      );
    } else if (state.activeView === "haymitch") {
      haymitchStageRef.current?.exportSvg(`shot1-sub-a-tunnel.svg`);
    } else if (state.activeView === "katniss") {
      katnissStageRef.current?.exportSvg(
        `katniss-pov-${state.katniss.act}-${state.katniss.mood}.svg`
      );
    } else {
      doomStageRef.current?.exportSvg(`doomstadt-${state.doom.maskMode}.svg`);
    }
  }, [
    state.activeView,
    state.sea.hdriPreset,
    state.citadel.timelineMode,
    state.camp.mood,
    state.clock.cameraMode,
    state.clock.mood,
    state.katniss.act,
    state.katniss.mood,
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
        handleSelectView("clock");
      } else if (e.key === "5") {
        handleSelectView("katniss");
      } else if (e.key === "6") {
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
          if (prev.activeView === "clock") {
            return { ...prev, clock: { ...prev.clock, playing: !prev.clock.playing } };
          }
          if (prev.activeView === "haymitch") {
            return { ...prev, haymitch: { ...prev.haymitch, playing: !prev.haymitch.playing } };
          }
          if (prev.activeView === "katniss") {
            return { ...prev, katniss: { ...prev.katniss, playing: !prev.katniss.playing } };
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
    state.activeView === "clock" ||
    state.activeView === "katniss" ||
    state.activeView === "citadel";

  if (state.activeView === "haymitch") {
    return (
      <SotrStudioPage
        stageRef={haymitchStageRef}
        haymitch={state.haymitch}
        silhouetteMode={state.silhouetteMode}
        grainEnabled={state.grainEnabled}
        grainIntensity={state.grainIntensity}
        dockOpen={dockOpen}
        exporting={exporting}
        onBackToMainStudio={() => handleSelectView("sea")}
        onToggleDockOpen={() => setDockOpen((prev) => !prev)}
        onToggleSilhouette={handleToggleSilhouette}
        onToggleGrain={handleToggleGrain}
        onUpdateHaymitch={handleUpdateHaymitch}
        onExportPng={handleExportPng}
        onExportSvg={handleExportSvg}
        onReset={handleReset}
      />
    );
  }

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
      data-clock-mood={state.clock.mood}
      data-clock-cam={state.clock.cameraMode}
      data-clock-hazard={state.clock.hazardMode}
      data-katniss-act={state.katniss.act}
      data-doom-mask={state.doom.maskMode}
      data-doom-fire-mode={state.doom.fireMode}
    >
      <TopBar
        activeView={state.activeView}
        exporting={exporting}
        onSelectView={handleSelectView}
        onExportPng={handleExportPng}
      />

      {/* Centered Theatrical 16:9 Stage (strictly locked to 686x386 artwork ratio) */}
      <main className="relative flex flex-1 min-h-0 items-center justify-center overflow-hidden p-3 sm:p-4 md:p-5">
        <div className="stage-viewport-wrap relative flex h-full w-full items-center justify-center">
          <div className="stage-viewport-frame relative overflow-hidden rounded-2xl border border-white/[0.11] bg-[#0B0C18] shadow-[0_24px_80px_rgba(0,0,0,0.68)]">

          {state.activeView === "sea" && (
            <SeaStage
              ref={seaStageRef}
              hdriPreset={state.sea.hdriPreset}
              surferVariant={state.sea.surferVariant}
              pose={state.sea.pose}
              animAction={state.sea.animAction}
              heldProp={state.sea.heldProp}
              backgroundLayers={state.sea.backgroundLayers}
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
              heldProp={state.citadel.heldProp}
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
              heldProp={state.camp.heldProp}
              backgroundLayers={state.camp.backgroundLayers}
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

          {state.activeView === "clock" && (
            <ClockStage
              ref={clockStageRef}
              mood={state.clock.mood}
              cameraMode={state.clock.cameraMode}
              hazardMode={state.clock.hazardMode}
              clockHour={state.clock.clockHour}
              hazardIntensity={state.clock.hazardIntensity}
              mistIntensity={state.clock.mistIntensity}
              castLayout={state.clock.castLayout}
              leftCharacter={state.clock.leftCharacter}
              rightCharacter={state.clock.rightCharacter}
              soloCharacter={state.clock.soloCharacter}
              variants={state.clock.variants}
              pose={state.clock.pose}
              animAction={state.clock.animAction}
              heldProp={state.clock.heldProp}
              roomScramble={state.clock.roomScramble}
              backgroundLayers={state.clock.backgroundLayers}
              enabledObjects={state.clock.enabledObjects}
              animate={state.clock.playing}
              silhouetteMode={state.silhouetteMode}
              grainEnabled={state.grainEnabled}
              grainIntensity={state.grainIntensity}
              idPrefix="clock-arena"
              onSelectLandmark={setSelectedLandmark}
              className="h-full w-full"
            />
          )}

          {state.activeView === "katniss" && (
            <KatnissPovStage
              ref={katnissStageRef}
              act={state.katniss.act}
              autoPlay={state.katniss.autoPlay}
              showCaptions={state.katniss.showCaptions}
              showLightningTree={state.katniss.showLightningTree}
              mood={state.katniss.mood}
              katnissVariant={state.katniss.katnissVariant}
              animate={state.katniss.playing}
              silhouetteMode={state.silhouetteMode}
              grainEnabled={state.grainEnabled}
              grainIntensity={state.grainIntensity}
              idPrefix="katniss-pov"
              onAdvanceAct={handleAdvanceKatnissAct}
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
        </div>

        {showLandmarks && selectedLandmark && (
          <LandmarkCard
            landmarkId={selectedLandmark}
            onClose={() => setSelectedLandmark(null)}
          />
        )}
      </main>

      <StudioDock
        studioState={state}
        activeView={state.activeView}
        silhouetteMode={state.silhouetteMode}
        grainEnabled={state.grainEnabled}
        grainIntensity={state.grainIntensity}
        sea={state.sea}
        citadel={state.citadel}
        camp={state.camp}
        clock={state.clock}
        katniss={state.katniss}
        haymitch={state.haymitch}
        doom={state.doom}
        open={dockOpen}
        onToggleOpen={() => setDockOpen((prev) => !prev)}
        onToggleSilhouette={handleToggleSilhouette}
        onToggleGrain={handleToggleGrain}
        onUpdateGrainIntensity={handleUpdateGrainIntensity}
        onUpdateSea={handleUpdateSea}
        onUpdateCitadel={handleUpdateCitadel}
        onUpdateCamp={handleUpdateCamp}
        onUpdateClock={handleUpdateClock}
        onUpdateKatniss={handleUpdateKatniss}
        onUpdateHaymitch={handleUpdateHaymitch}
        onUpdateDoom={handleUpdateDoom}
        onApplyState={setState}
        onToggleAudio={handleToggleAudio}
        onExportSvg={handleExportSvg}
        onReset={handleReset}
      />
    </div>
  );
}

export default App;
