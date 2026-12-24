import { useEffect, useRef, useState } from "react";
import { type HaymitchShot27StageHandle } from "../characters/sotr/HaymitchShot27Stage";
import { type HaymitchShot28StageHandle } from "../characters/sotr/HaymitchShot28Stage";
import { type HaymitchShot29StageHandle } from "../characters/sotr/HaymitchShot29Stage";
import { type HaymitchShot30StageHandle } from "../characters/sotr/HaymitchShot30Stage";
import { type HaymitchShot31StageHandle } from "../characters/sotr/HaymitchShot31Stage";
import { type HaymitchShot32StageHandle } from "../characters/sotr/HaymitchShot32Stage";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import { DEFAULT_SHOT27_SETTINGS, shot27Controller, type Shot27Settings } from "../logic/sotrShot27State";
import { DEFAULT_SHOT28_SETTINGS, shot28Controller, type Shot28Settings } from "../logic/sotrShot28State";
import { DEFAULT_SHOT29_SETTINGS, shot29Controller, type Shot29Settings } from "../logic/sotrShot29State";
import { DEFAULT_SHOT30_SETTINGS, shot30Controller, type Shot30Settings } from "../logic/sotrShot30State";
import { DEFAULT_SHOT31_SETTINGS, shot31Controller, type Shot31Settings } from "../logic/sotrShot31State";
import { DEFAULT_SHOT32_SETTINGS, shot32Controller, type Shot32Settings } from "../logic/sotrShot32State";
import { loadShotSettings, saveShotSettings } from "./sotrStudioHelpers";

export type SotrShot27To32Tag = "shot27" | "shot28" | "shot29" | "shot30" | "shot31" | "shot32";

export function isShot27To32(shot: string): shot is SotrShot27To32Tag {
  return (
    shot === "shot27" || shot === "shot28" || shot === "shot29" ||
    shot === "shot30" || shot === "shot31" || shot === "shot32"
  );
}

export function useSotrShot27To32States() {
  const [shot27, setShot27] = useState<Shot27Settings>(() => loadShotSettings("sotr_shot27_v1", (r) => shot27Controller.sanitizeSettings(r)));
  const [shot28, setShot28] = useState<Shot28Settings>(() => loadShotSettings("sotr_shot28_v1", (r) => shot28Controller.sanitizeSettings(r)));
  const [shot29, setShot29] = useState<Shot29Settings>(() => loadShotSettings("sotr_shot29_v1", (r) => shot29Controller.sanitizeSettings(r)));
  const [shot30, setShot30] = useState<Shot30Settings>(() => loadShotSettings("sotr_shot30_v1", (r) => shot30Controller.sanitizeSettings(r)));
  const [shot31, setShot31] = useState<Shot31Settings>(() => loadShotSettings("sotr_shot31_v1", (r) => shot31Controller.sanitizeSettings(r)));
  const [shot32, setShot32] = useState<Shot32Settings>(() => loadShotSettings("sotr_shot32_v1", (r) => shot32Controller.sanitizeSettings(r)));

  const shot27Ref = useRef<HaymitchShot27StageHandle | null>(null);
  const shot28Ref = useRef<HaymitchShot28StageHandle | null>(null);
  const shot29Ref = useRef<HaymitchShot29StageHandle | null>(null);
  const shot30Ref = useRef<HaymitchShot30StageHandle | null>(null);
  const shot31Ref = useRef<HaymitchShot31StageHandle | null>(null);
  const shot32Ref = useRef<HaymitchShot32StageHandle | null>(null);

  useEffect(() => saveShotSettings("sotr_shot27_v1", shot27), [shot27]);
  useEffect(() => saveShotSettings("sotr_shot28_v1", shot28), [shot28]);
  useEffect(() => saveShotSettings("sotr_shot29_v1", shot29), [shot29]);
  useEffect(() => saveShotSettings("sotr_shot30_v1", shot30), [shot30]);
  useEffect(() => saveShotSettings("sotr_shot31_v1", shot31), [shot31]);
  useEffect(() => saveShotSettings("sotr_shot32_v1", shot32), [shot32]);

  const isPlayingShot = (shot: SotrShotTag): boolean | null => {
    if (shot === "shot27") return shot27.playing;
    if (shot === "shot28") return shot28.playing;
    if (shot === "shot29") return shot29.playing;
    if (shot === "shot30") return shot30.playing;
    if (shot === "shot31") return shot31.playing;
    if (shot === "shot32") return shot32.playing;
    return null;
  };

  const activateForReel = (shot: SotrShotTag): boolean => {
    if (shot === "shot27") { setShot27((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 })); return true; }
    if (shot === "shot28") { setShot28((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 })); return true; }
    if (shot === "shot29") { setShot29((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 })); return true; }
    if (shot === "shot30") { setShot30((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 })); return true; }
    if (shot === "shot31") { setShot31((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 })); return true; }
    if (shot === "shot32") { setShot32((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 })); return true; }
    return false;
  };

  const togglePlay = (shot: SotrShotTag): boolean => {
    if (shot === "shot27") { setShot27((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot28") { setShot28((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot29") { setShot29((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot30") { setShot30((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot31") { setShot31((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot32") { setShot32((p) => ({ ...p, playing: !p.playing })); return true; }
    return false;
  };

  const resetShot = (shot: SotrShotTag): boolean => {
    if (shot === "shot27") { setShot27({ ...DEFAULT_SHOT27_SETTINGS }); return true; }
    if (shot === "shot28") { setShot28({ ...DEFAULT_SHOT28_SETTINGS }); return true; }
    if (shot === "shot29") { setShot29({ ...DEFAULT_SHOT29_SETTINGS }); return true; }
    if (shot === "shot30") { setShot30({ ...DEFAULT_SHOT30_SETTINGS }); return true; }
    if (shot === "shot31") { setShot31({ ...DEFAULT_SHOT31_SETTINGS }); return true; }
    if (shot === "shot32") { setShot32({ ...DEFAULT_SHOT32_SETTINGS }); return true; }
    return false;
  };

  const exportPng = async (shot: SotrShotTag): Promise<boolean> => {
    if (shot === "shot27") { await shot27Ref.current?.exportPng(`shot27-point-${shot27.phaseMode}.png`); return true; }
    if (shot === "shot28") { await shot28Ref.current?.exportPng(`shot28-stairs-${shot28.phaseMode}.png`); return true; }
    if (shot === "shot29") { await shot29Ref.current?.exportPng(`shot29-lineup-${shot29.phaseMode}.png`); return true; }
    if (shot === "shot30") { await shot30Ref.current?.exportPng(`shot30-sting-${shot30.phaseMode}.png`); return true; }
    if (shot === "shot31") { await shot31Ref.current?.exportPng(`shot31-train-${shot31.phaseMode}.png`); return true; }
    if (shot === "shot32") { await shot32Ref.current?.exportPng(`shot32-parade-${shot32.phaseMode}.png`); return true; }
    return false;
  };

  const exportSvg = (shot: SotrShotTag): boolean => {
    if (shot === "shot27") { shot27Ref.current?.exportSvg(`shot27-point-${shot27.phaseMode}.svg`); return true; }
    if (shot === "shot28") { shot28Ref.current?.exportSvg(`shot28-stairs-${shot28.phaseMode}.svg`); return true; }
    if (shot === "shot29") { shot29Ref.current?.exportSvg(`shot29-lineup-${shot29.phaseMode}.svg`); return true; }
    if (shot === "shot30") { shot30Ref.current?.exportSvg(`shot30-sting-${shot30.phaseMode}.svg`); return true; }
    if (shot === "shot31") { shot31Ref.current?.exportSvg(`shot31-train-${shot31.phaseMode}.svg`); return true; }
    if (shot === "shot32") { shot32Ref.current?.exportSvg(`shot32-parade-${shot32.phaseMode}.svg`); return true; }
    return false;
  };

  const toggleCaptions = (next: boolean) => {
    setShot27((p) => ({ ...p, showCaptions: next }));
    setShot28((p) => ({ ...p, showCaptions: next }));
    setShot29((p) => ({ ...p, showCaptions: next }));
    setShot30((p) => ({ ...p, showCaptions: next }));
    setShot31((p) => ({ ...p, showCaptions: next }));
    setShot32((p) => ({ ...p, showCaptions: next }));
  };

  return {
    shot27, setShot27, shot27Ref,
    shot28, setShot28, shot28Ref,
    shot29, setShot29, shot29Ref,
    shot30, setShot30, shot30Ref,
    shot31, setShot31, shot31Ref,
    shot32, setShot32, shot32Ref,
    isPlayingShot, activateForReel, togglePlay, resetShot, exportPng, exportSvg, toggleCaptions,
  };
}

export type SotrShot27To32Bundle = ReturnType<typeof useSotrShot27To32States>;
