import { useEffect, useRef, useState } from "react";
import { type HaymitchShot13StageHandle } from "../characters/sotr/HaymitchShot13Stage";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import {
  DEFAULT_SHOT13_SETTINGS,
  shot13Controller,
  type Shot13Settings,
} from "../logic/sotrShot13State";
import { loadShotSettings, saveShotSettings } from "./sotrStudioHelpers";

/**
 * Self-contained state, persistence, ref, reel, and export bundle for Shot 13
 * so `useSotrShotStates.ts` stays cleanly below the 24 KB modularity ceiling.
 */
export function useSotrShot13State() {
  const [shot13, setShot13] = useState<Shot13Settings>(() =>
    loadShotSettings("sotr_shot13_v1", (r) => shot13Controller.sanitizeSettings(r))
  );
  const shot13Ref = useRef<HaymitchShot13StageHandle | null>(null);

  useEffect(() => saveShotSettings("sotr_shot13_v1", shot13), [shot13]);

  const isPlayingShot = (shot: SotrShotTag): boolean | null =>
    shot === "shot13" ? shot13.playing : null;

  const activateForReel = (shot: SotrShotTag): boolean => {
    if (shot !== "shot13") return false;
    setShot13((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 }));
    return true;
  };

  const togglePlay = (shot: SotrShotTag): boolean => {
    if (shot !== "shot13") return false;
    setShot13((p) => ({ ...p, playing: !p.playing }));
    return true;
  };

  const resetShot = (shot: SotrShotTag): boolean => {
    if (shot !== "shot13") return false;
    setShot13({ ...DEFAULT_SHOT13_SETTINGS });
    return true;
  };

  const exportPng = async (shot: SotrShotTag): Promise<boolean> => {
    if (shot !== "shot13") return false;
    await shot13Ref.current?.exportPng(`shot13-still-${shot13.phaseMode}.png`);
    return true;
  };

  const exportSvg = (shot: SotrShotTag): boolean => {
    if (shot !== "shot13") return false;
    shot13Ref.current?.exportSvg(`shot13-still-${shot13.phaseMode}.svg`);
    return true;
  };

  const toggleCaptions = (next: boolean) => {
    setShot13((p) => ({ ...p, showCaptions: next }));
  };

  return {
    shot13,
    setShot13,
    shot13Ref,
    isPlayingShot,
    activateForReel,
    togglePlay,
    resetShot,
    exportPng,
    exportSvg,
    toggleCaptions,
  };
}

export type SotrShot13Bundle = ReturnType<typeof useSotrShot13State>;
