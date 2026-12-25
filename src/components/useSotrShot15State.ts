import { useEffect, useRef, useState } from "react";
import { type HaymitchShot15StageHandle } from "../characters/sotr/HaymitchShot15Stage";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import {
  DEFAULT_SHOT15_SETTINGS,
  shot15Controller,
  type Shot15Settings,
} from "../logic/sotrShot15State";
import { loadShotSettings, saveShotSettings } from "./sotrStudioHelpers";

/**
 * Modularized state, persistence, stage ref, and handlers for Shot 15
 * so useSotrShotStates.ts stays strictly under 24 KB.
 */
export function useSotrShot15State() {
  const [shot15, setShot15] = useState<Shot15Settings>(() =>
    loadShotSettings("sotr_shot15_v1", (r) => shot15Controller.sanitizeSettings(r))
  );
  const shot15Ref = useRef<HaymitchShot15StageHandle | null>(null);

  useEffect(() => saveShotSettings("sotr_shot15_v1", shot15), [shot15]);

  const isPlayingShot = (shot: SotrShotTag): boolean | null =>
    shot === "shot15" ? shot15.playing : null;

  const activateForReel = (shot: SotrShotTag): boolean => {
    if (shot !== "shot15") return false;
    setShot15((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 }));
    return true;
  };

  const togglePlay = (shot: SotrShotTag): boolean => {
    if (shot !== "shot15") return false;
    setShot15((p) => ({ ...p, playing: !p.playing }));
    return true;
  };

  const resetShot = (shot: SotrShotTag): boolean => {
    if (shot !== "shot15") return false;
    setShot15({ ...DEFAULT_SHOT15_SETTINGS });
    return true;
  };

  const exportPng = async (shot: SotrShotTag): Promise<boolean> => {
    if (shot !== "shot15") return false;
    await shot15Ref.current?.exportPng(`shot15-meadow-${shot15.phaseMode}.png`);
    return true;
  };

  const exportSvg = (shot: SotrShotTag): boolean => {
    if (shot !== "shot15") return false;
    shot15Ref.current?.exportSvg(`shot15-meadow-${shot15.phaseMode}.svg`);
    return true;
  };

  const toggleCaptions = (next: boolean) => {
    setShot15((p) => ({ ...p, showCaptions: next }));
  };

  return {
    shot15,
    setShot15,
    shot15Ref,
    isPlayingShot,
    activateForReel,
    togglePlay,
    resetShot,
    exportPng,
    exportSvg,
    toggleCaptions,
  };
}

export type SotrShot15Bundle = ReturnType<typeof useSotrShot15State>;
