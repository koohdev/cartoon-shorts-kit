import { useEffect, useRef, useState } from "react";
import { type HaymitchShot14StageHandle } from "../characters/sotr/HaymitchShot14Stage";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import {
  DEFAULT_SHOT14_SETTINGS,
  shot14Controller,
  type Shot14Settings,
} from "../logic/sotrShot14State";
import { loadShotSettings, saveShotSettings } from "./sotrStudioHelpers";

/**
 * Compact state/ref bundle for Shot 14 matching `useSotrShot15State.ts` so
 * `useSotrShotStates.ts` remains strictly below the 24 KB file size cap.
 */
export function useSotrShot14State() {
  const [shot14, setShot14] = useState<Shot14Settings>(() =>
    loadShotSettings("sotr_shot14_v1", (r) => shot14Controller.sanitizeSettings(r))
  );
  const shot14Ref = useRef<HaymitchShot14StageHandle | null>(null);

  useEffect(() => saveShotSettings("sotr_shot14_v1", shot14), [shot14]);

  return {
    shot14,
    setShot14,
    shot14Ref,
    isPlayingShot: (shot: SotrShotTag) => (shot === "shot14" ? shot14.playing : null),
    activateForReel: (shot: SotrShotTag) => {
      if (shot !== "shot14") return false;
      setShot14((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 }));
      return true;
    },
    togglePlay: (shot: SotrShotTag) => {
      if (shot !== "shot14") return false;
      setShot14((p) => ({ ...p, playing: !p.playing }));
      return true;
    },
    resetShot: (shot: SotrShotTag) => {
      if (shot !== "shot14") return false;
      setShot14({ ...DEFAULT_SHOT14_SETTINGS });
      return true;
    },
    exportPng: async (shot: SotrShotTag) => {
      if (shot !== "shot14") return false;
      await shot14Ref.current?.exportPng(`shot14-alley-${shot14.phaseMode}.png`);
      return true;
    },
    exportSvg: (shot: SotrShotTag) => {
      if (shot !== "shot14") return false;
      shot14Ref.current?.exportSvg(`shot14-alley-${shot14.phaseMode}.svg`);
      return true;
    },
    toggleCaptions: (next: boolean) => setShot14((p) => ({ ...p, showCaptions: next })),
  };
}

export type SotrShot14Bundle = ReturnType<typeof useSotrShot14State>;
