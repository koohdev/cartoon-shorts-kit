import { useEffect, useRef, useState } from "react";
import { type HaymitchShot21StageHandle } from "../characters/sotr/HaymitchShot21Stage";
import { type HaymitchShot22StageHandle } from "../characters/sotr/HaymitchShot22Stage";
import { type HaymitchShot23StageHandle } from "../characters/sotr/HaymitchShot23Stage";
import { type HaymitchShot24StageHandle } from "../characters/sotr/HaymitchShot24Stage";
import { type HaymitchShot25StageHandle } from "../characters/sotr/HaymitchShot25Stage";
import { type HaymitchShot26StageHandle } from "../characters/sotr/HaymitchShot26Stage";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import { DEFAULT_SHOT21_SETTINGS, shot21Controller, type Shot21Settings } from "../logic/sotrShot21State";
import { DEFAULT_SHOT22_SETTINGS, shot22Controller, type Shot22Settings } from "../logic/sotrShot22State";
import { DEFAULT_SHOT23_SETTINGS, shot23Controller, type Shot23Settings } from "../logic/sotrShot23State";
import { DEFAULT_SHOT24_SETTINGS, shot24Controller, type Shot24Settings } from "../logic/sotrShot24State";
import { DEFAULT_SHOT25_SETTINGS, shot25Controller, type Shot25Settings } from "../logic/sotrShot25State";
import { DEFAULT_SHOT26_SETTINGS, shot26Controller, type Shot26Settings } from "../logic/sotrShot26State";
import { loadShotSettings, saveShotSettings } from "./sotrStudioHelpers";

export type SotrShot21To26Tag = "shot21" | "shot22" | "shot23" | "shot24" | "shot25" | "shot26";

export function isShot21To26(shot: string): shot is SotrShot21To26Tag {
  return (
    shot === "shot21" ||
    shot === "shot22" ||
    shot === "shot23" ||
    shot === "shot24" ||
    shot === "shot25" ||
    shot === "shot26"
  );
}

/**
 * Modularized state, persistence, refs, and handlers for Shots 21–26
 * so useSotrShotStates.ts stays compact and strictly below 24 KB.
 */
export function useSotrShot21To26States() {
  const [shot21, setShot21] = useState<Shot21Settings>(() =>
    loadShotSettings("sotr_shot21_v1", (r) => shot21Controller.sanitizeSettings(r))
  );
  const [shot22, setShot22] = useState<Shot22Settings>(() =>
    loadShotSettings("sotr_shot22_v1", (r) => shot22Controller.sanitizeSettings(r))
  );
  const [shot23, setShot23] = useState<Shot23Settings>(() =>
    loadShotSettings("sotr_shot23_v1", (r) => shot23Controller.sanitizeSettings(r))
  );
  const [shot24, setShot24] = useState<Shot24Settings>(() =>
    loadShotSettings("sotr_shot24_v1", (r) => shot24Controller.sanitizeSettings(r))
  );
  const [shot25, setShot25] = useState<Shot25Settings>(() =>
    loadShotSettings("sotr_shot25_v1", (r) => shot25Controller.sanitizeSettings(r))
  );
  const [shot26, setShot26] = useState<Shot26Settings>(() =>
    loadShotSettings("sotr_shot26_v1", (r) => shot26Controller.sanitizeSettings(r))
  );

  const shot21Ref = useRef<HaymitchShot21StageHandle | null>(null);
  const shot22Ref = useRef<HaymitchShot22StageHandle | null>(null);
  const shot23Ref = useRef<HaymitchShot23StageHandle | null>(null);
  const shot24Ref = useRef<HaymitchShot24StageHandle | null>(null);
  const shot25Ref = useRef<HaymitchShot25StageHandle | null>(null);
  const shot26Ref = useRef<HaymitchShot26StageHandle | null>(null);

  useEffect(() => saveShotSettings("sotr_shot21_v1", shot21), [shot21]);
  useEffect(() => saveShotSettings("sotr_shot22_v1", shot22), [shot22]);
  useEffect(() => saveShotSettings("sotr_shot23_v1", shot23), [shot23]);
  useEffect(() => saveShotSettings("sotr_shot24_v1", shot24), [shot24]);
  useEffect(() => saveShotSettings("sotr_shot25_v1", shot25), [shot25]);
  useEffect(() => saveShotSettings("sotr_shot26_v1", shot26), [shot26]);

  const isPlayingShot = (shot: SotrShotTag): boolean | null => {
    if (shot === "shot21") return shot21.playing;
    if (shot === "shot22") return shot22.playing;
    if (shot === "shot23") return shot23.playing;
    if (shot === "shot24") return shot24.playing;
    if (shot === "shot25") return shot25.playing;
    if (shot === "shot26") return shot26.playing;
    return null;
  };

  const activateForReel = (shot: SotrShotTag): boolean => {
    if (shot === "shot21") { setShot21((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 })); return true; }
    if (shot === "shot22") { setShot22((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 })); return true; }
    if (shot === "shot23") { setShot23((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 })); return true; }
    if (shot === "shot24") { setShot24((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 })); return true; }
    if (shot === "shot25") { setShot25((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 })); return true; }
    if (shot === "shot26") { setShot26((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 })); return true; }
    return false;
  };

  const togglePlay = (shot: SotrShotTag): boolean => {
    if (shot === "shot21") { setShot21((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot22") { setShot22((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot23") { setShot23((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot24") { setShot24((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot25") { setShot25((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot26") { setShot26((p) => ({ ...p, playing: !p.playing })); return true; }
    return false;
  };

  const resetShot = (shot: SotrShotTag): boolean => {
    if (shot === "shot21") { setShot21({ ...DEFAULT_SHOT21_SETTINGS }); return true; }
    if (shot === "shot22") { setShot22({ ...DEFAULT_SHOT22_SETTINGS }); return true; }
    if (shot === "shot23") { setShot23({ ...DEFAULT_SHOT23_SETTINGS }); return true; }
    if (shot === "shot24") { setShot24({ ...DEFAULT_SHOT24_SETTINGS }); return true; }
    if (shot === "shot25") { setShot25({ ...DEFAULT_SHOT25_SETTINGS }); return true; }
    if (shot === "shot26") { setShot26({ ...DEFAULT_SHOT26_SETTINGS }); return true; }
    return false;
  };

  const exportPng = async (shot: SotrShotTag): Promise<boolean> => {
    if (shot === "shot21") { await shot21Ref.current?.exportPng(`shot21-chase-${shot21.phaseMode}.png`); return true; }
    if (shot === "shot22") { await shot22Ref.current?.exportPng(`shot22-sniper-${shot22.phaseMode}.png`); return true; }
    if (shot === "shot23") { await shot23Ref.current?.exportPng(`shot23-impact-${shot23.phaseMode}.png`); return true; }
    if (shot === "shot24") { await shot24Ref.current?.exportPng(`shot24-scramble-${shot24.phaseMode}.png`); return true; }
    if (shot === "shot25") { await shot25Ref.current?.exportPng(`shot25-shield-${shot25.phaseMode}.png`); return true; }
    if (shot === "shot26") { await shot26Ref.current?.exportPng(`shot26-pin-${shot26.phaseMode}.png`); return true; }
    return false;
  };

  const exportSvg = (shot: SotrShotTag): boolean => {
    if (shot === "shot21") { shot21Ref.current?.exportSvg(`shot21-chase-${shot21.phaseMode}.svg`); return true; }
    if (shot === "shot22") { shot22Ref.current?.exportSvg(`shot22-sniper-${shot22.phaseMode}.svg`); return true; }
    if (shot === "shot23") { shot23Ref.current?.exportSvg(`shot23-impact-${shot23.phaseMode}.svg`); return true; }
    if (shot === "shot24") { shot24Ref.current?.exportSvg(`shot24-scramble-${shot24.phaseMode}.svg`); return true; }
    if (shot === "shot25") { shot25Ref.current?.exportSvg(`shot25-shield-${shot25.phaseMode}.svg`); return true; }
    if (shot === "shot26") { shot26Ref.current?.exportSvg(`shot26-pin-${shot26.phaseMode}.svg`); return true; }
    return false;
  };

  const toggleCaptions = (next: boolean) => {
    setShot21((p) => ({ ...p, showCaptions: next }));
    setShot22((p) => ({ ...p, showCaptions: next }));
    setShot23((p) => ({ ...p, showCaptions: next }));
    setShot24((p) => ({ ...p, showCaptions: next }));
    setShot25((p) => ({ ...p, showCaptions: next }));
    setShot26((p) => ({ ...p, showCaptions: next }));
  };

  return {
    shot21, setShot21, shot21Ref,
    shot22, setShot22, shot22Ref,
    shot23, setShot23, shot23Ref,
    shot24, setShot24, shot24Ref,
    shot25, setShot25, shot25Ref,
    shot26, setShot26, shot26Ref,
    isPlayingShot,
    activateForReel,
    togglePlay,
    resetShot,
    exportPng,
    exportSvg,
    toggleCaptions,
  };
}

export type SotrShot21To26Bundle = ReturnType<typeof useSotrShot21To26States>;
