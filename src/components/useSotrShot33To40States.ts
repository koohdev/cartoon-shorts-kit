import { useEffect, useRef, useState } from "react";
import { type HaymitchShot33StageHandle } from "../characters/sotr/HaymitchShot33Stage";
import { type HaymitchShot34StageHandle } from "../characters/sotr/HaymitchShot34Stage";
import { type HaymitchShot35StageHandle } from "../characters/sotr/HaymitchShot35Stage";
import { type HaymitchShot36StageHandle } from "../characters/sotr/HaymitchShot36Stage";
import { type HaymitchShot37StageHandle } from "../characters/sotr/HaymitchShot37Stage";
import { type HaymitchShot38StageHandle } from "../characters/sotr/HaymitchShot38Stage";
import { type HaymitchShot39StageHandle } from "../characters/sotr/HaymitchShot39Stage";
import { type HaymitchShot40StageHandle } from "../characters/sotr/HaymitchShot40Stage";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import { DEFAULT_SHOT33_SETTINGS, shot33Controller, type Shot33Settings } from "../logic/sotrShot33State";
import { DEFAULT_SHOT34_SETTINGS, shot34Controller, type Shot34Settings } from "../logic/sotrShot34State";
import { DEFAULT_SHOT35_SETTINGS, shot35Controller, type Shot35Settings } from "../logic/sotrShot35State";
import { DEFAULT_SHOT36_SETTINGS, shot36Controller, type Shot36Settings } from "../logic/sotrShot36State";
import { DEFAULT_SHOT37_SETTINGS, shot37Controller, type Shot37Settings } from "../logic/sotrShot37State";
import { DEFAULT_SHOT38_SETTINGS, shot38Controller, type Shot38Settings } from "../logic/sotrShot38State";
import { DEFAULT_SHOT39_SETTINGS, shot39Controller, type Shot39Settings } from "../logic/sotrShot39State";
import { DEFAULT_SHOT40_SETTINGS, shot40Controller, type Shot40Settings } from "../logic/sotrShot40State";
import { loadShotSettings, saveShotSettings } from "./sotrStudioHelpers";

export type SotrShot33To40Tag =
  | "shot33" | "shot34" | "shot35" | "shot36"
  | "shot37" | "shot38" | "shot39" | "shot40";

export function isShot33To40(shot: string): shot is SotrShot33To40Tag {
  return (
    shot === "shot33" || shot === "shot34" || shot === "shot35" || shot === "shot36" ||
    shot === "shot37" || shot === "shot38" || shot === "shot39" || shot === "shot40"
  );
}

export function useSotrShot33To40States() {
  const [shot33, setShot33] = useState<Shot33Settings>(() => loadShotSettings("sotr_shot33_v1", (r) => shot33Controller.sanitizeSettings(r)));
  const [shot34, setShot34] = useState<Shot34Settings>(() => loadShotSettings("sotr_shot34_v1", (r) => shot34Controller.sanitizeSettings(r)));
  const [shot35, setShot35] = useState<Shot35Settings>(() => loadShotSettings("sotr_shot35_v1", (r) => shot35Controller.sanitizeSettings(r)));
  const [shot36, setShot36] = useState<Shot36Settings>(() => loadShotSettings("sotr_shot36_v1", (r) => shot36Controller.sanitizeSettings(r)));
  const [shot37, setShot37] = useState<Shot37Settings>(() => loadShotSettings("sotr_shot37_v1", (r) => shot37Controller.sanitizeSettings(r)));
  const [shot38, setShot38] = useState<Shot38Settings>(() => loadShotSettings("sotr_shot38_v1", (r) => shot38Controller.sanitizeSettings(r)));
  const [shot39, setShot39] = useState<Shot39Settings>(() => loadShotSettings("sotr_shot39_v1", (r) => shot39Controller.sanitizeSettings(r)));
  const [shot40, setShot40] = useState<Shot40Settings>(() => loadShotSettings("sotr_shot40_v1", (r) => shot40Controller.sanitizeSettings(r)));

  const shot33Ref = useRef<HaymitchShot33StageHandle | null>(null);
  const shot34Ref = useRef<HaymitchShot34StageHandle | null>(null);
  const shot35Ref = useRef<HaymitchShot35StageHandle | null>(null);
  const shot36Ref = useRef<HaymitchShot36StageHandle | null>(null);
  const shot37Ref = useRef<HaymitchShot37StageHandle | null>(null);
  const shot38Ref = useRef<HaymitchShot38StageHandle | null>(null);
  const shot39Ref = useRef<HaymitchShot39StageHandle | null>(null);
  const shot40Ref = useRef<HaymitchShot40StageHandle | null>(null);

  useEffect(() => saveShotSettings("sotr_shot33_v1", shot33), [shot33]);
  useEffect(() => saveShotSettings("sotr_shot34_v1", shot34), [shot34]);
  useEffect(() => saveShotSettings("sotr_shot35_v1", shot35), [shot35]);
  useEffect(() => saveShotSettings("sotr_shot36_v1", shot36), [shot36]);
  useEffect(() => saveShotSettings("sotr_shot37_v1", shot37), [shot37]);
  useEffect(() => saveShotSettings("sotr_shot38_v1", shot38), [shot38]);
  useEffect(() => saveShotSettings("sotr_shot39_v1", shot39), [shot39]);
  useEffect(() => saveShotSettings("sotr_shot40_v1", shot40), [shot40]);

  const isPlayingShot = (shot: SotrShotTag): boolean | null => {
    if (shot === "shot33") return shot33.playing;
    if (shot === "shot34") return shot34.playing;
    if (shot === "shot35") return shot35.playing;
    if (shot === "shot36") return shot36.playing;
    if (shot === "shot37") return shot37.playing;
    if (shot === "shot38") return shot38.playing;
    if (shot === "shot39") return shot39.playing;
    if (shot === "shot40") return shot40.playing;
    return null;
  };

  const activateForReel = (shot: SotrShotTag): boolean => {
    if (shot === "shot33") { setShot33((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 })); return true; }
    if (shot === "shot34") { setShot34((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 })); return true; }
    if (shot === "shot35") { setShot35((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 })); return true; }
    if (shot === "shot36") { setShot36((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 })); return true; }
    if (shot === "shot37") { setShot37((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 })); return true; }
    if (shot === "shot38") { setShot38((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 })); return true; }
    if (shot === "shot39") { setShot39((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 })); return true; }
    if (shot === "shot40") { setShot40((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 })); return true; }
    return false;
  };

  const togglePlay = (shot: SotrShotTag): boolean => {
    if (shot === "shot33") { setShot33((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot34") { setShot34((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot35") { setShot35((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot36") { setShot36((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot37") { setShot37((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot38") { setShot38((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot39") { setShot39((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot40") { setShot40((p) => ({ ...p, playing: !p.playing })); return true; }
    return false;
  };

  const resetShot = (shot: SotrShotTag): boolean => {
    if (shot === "shot33") { setShot33({ ...DEFAULT_SHOT33_SETTINGS }); return true; }
    if (shot === "shot34") { setShot34({ ...DEFAULT_SHOT34_SETTINGS }); return true; }
    if (shot === "shot35") { setShot35({ ...DEFAULT_SHOT35_SETTINGS }); return true; }
    if (shot === "shot36") { setShot36({ ...DEFAULT_SHOT36_SETTINGS }); return true; }
    if (shot === "shot37") { setShot37({ ...DEFAULT_SHOT37_SETTINGS }); return true; }
    if (shot === "shot38") { setShot38({ ...DEFAULT_SHOT38_SETTINGS }); return true; }
    if (shot === "shot39") { setShot39({ ...DEFAULT_SHOT39_SETTINGS }); return true; }
    if (shot === "shot40") { setShot40({ ...DEFAULT_SHOT40_SETTINGS }); return true; }
    return false;
  };

  const exportPng = async (shot: SotrShotTag): Promise<boolean> => {
    if (shot === "shot33") { await shot33Ref.current?.exportPng(`shot33-parade-bolt-${shot33.phaseMode}.png`); return true; }
    if (shot === "shot34") { await shot34Ref.current?.exportPng(`shot34-crash-${shot34.phaseMode}.png`); return true; }
    if (shot === "shot35") { await shot35Ref.current?.exportPng(`shot35-carry-${shot35.phaseMode}.png`); return true; }
    if (shot === "shot36") { await shot36Ref.current?.exportPng(`shot36-mansion-${shot36.phaseMode}.png`); return true; }
    if (shot === "shot37") { await shot37Ref.current?.exportPng(`shot37-lou-lou-${shot37.phaseMode}.png`); return true; }
    if (shot === "shot38") { await shot38Ref.current?.exportPng(`shot38-gym-${shot38.phaseMode}.png`); return true; }
    if (shot === "shot39") { await shot39Ref.current?.exportPng(`shot39-plan-${shot39.phaseMode}.png`); return true; }
    if (shot === "shot40") { await shot40Ref.current?.exportPng(`shot40-pact-${shot40.phaseMode}.png`); return true; }
    return false;
  };

  const exportSvg = (shot: SotrShotTag): boolean => {
    if (shot === "shot33") { shot33Ref.current?.exportSvg(`shot33-parade-bolt-${shot33.phaseMode}.svg`); return true; }
    if (shot === "shot34") { shot34Ref.current?.exportSvg(`shot34-crash-${shot34.phaseMode}.svg`); return true; }
    if (shot === "shot35") { shot35Ref.current?.exportSvg(`shot35-carry-${shot35.phaseMode}.svg`); return true; }
    if (shot === "shot36") { shot36Ref.current?.exportSvg(`shot36-mansion-${shot36.phaseMode}.svg`); return true; }
    if (shot === "shot37") { shot37Ref.current?.exportSvg(`shot37-lou-lou-${shot37.phaseMode}.svg`); return true; }
    if (shot === "shot38") { shot38Ref.current?.exportSvg(`shot38-gym-${shot38.phaseMode}.svg`); return true; }
    if (shot === "shot39") { shot39Ref.current?.exportSvg(`shot39-plan-${shot39.phaseMode}.svg`); return true; }
    if (shot === "shot40") { shot40Ref.current?.exportSvg(`shot40-pact-${shot40.phaseMode}.svg`); return true; }
    return false;
  };

  const toggleCaptions = (next: boolean) => {
    setShot33((p) => ({ ...p, showCaptions: next }));
    setShot34((p) => ({ ...p, showCaptions: next }));
    setShot35((p) => ({ ...p, showCaptions: next }));
    setShot36((p) => ({ ...p, showCaptions: next }));
    setShot37((p) => ({ ...p, showCaptions: next }));
    setShot38((p) => ({ ...p, showCaptions: next }));
    setShot39((p) => ({ ...p, showCaptions: next }));
    setShot40((p) => ({ ...p, showCaptions: next }));
  };

  return {
    shot33, setShot33, shot33Ref,
    shot34, setShot34, shot34Ref,
    shot35, setShot35, shot35Ref,
    shot36, setShot36, shot36Ref,
    shot37, setShot37, shot37Ref,
    shot38, setShot38, shot38Ref,
    shot39, setShot39, shot39Ref,
    shot40, setShot40, shot40Ref,
    isPlayingShot, activateForReel, togglePlay, resetShot, exportPng, exportSvg, toggleCaptions,
  };
}

export type SotrShot33To40Bundle = ReturnType<typeof useSotrShot33To40States>;
