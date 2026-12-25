import { useEffect, useRef, useState } from "react";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import {
  DEFAULT_SHOT55_SETTINGS, shot55Controller, type Shot55Settings,
  DEFAULT_SHOT56_SETTINGS, shot56Controller, type Shot56Settings,
  DEFAULT_SHOT57_SETTINGS, shot57Controller, type Shot57Settings,
  DEFAULT_SHOT58_SETTINGS, shot58Controller, type Shot58Settings,
  DEFAULT_SHOT59_SETTINGS, shot59Controller, type Shot59Settings,
  DEFAULT_SHOT60_SETTINGS, shot60Controller, type Shot60Settings,
} from "../logic/sotrShot55To60State";
import {
  DEFAULT_SHOT90_SETTINGS, shot90Controller, type Shot90Settings,
} from "../logic/sotrShot90State";
import { type Stage25DHandle } from "../stage";
import { loadShotSettings, saveShotSettings } from "./sotrStudioHelpers";

export type SotrShot55To60Tag =
  | "shot55" | "shot56" | "shot57" | "shot58" | "shot59" | "shot60" | "shot90";

export function isShot55To60(shot: string): shot is SotrShot55To60Tag {
  return (
    shot === "shot55" || shot === "shot56" || shot === "shot57" ||
    shot === "shot58" || shot === "shot59" || shot === "shot60" || shot === "shot90"
  );
}

export function useSotrShot55To60States() {
  const [shot55, setShot55] = useState<Shot55Settings>(() => loadShotSettings("sotr_shot55_v1", (r) => shot55Controller.sanitizeSettings(r)));
  const [shot56, setShot56] = useState<Shot56Settings>(() => loadShotSettings("sotr_shot56_v1", (r) => shot56Controller.sanitizeSettings(r)));
  const [shot57, setShot57] = useState<Shot57Settings>(() => loadShotSettings("sotr_shot57_v1", (r) => shot57Controller.sanitizeSettings(r)));
  const [shot58, setShot58] = useState<Shot58Settings>(() => loadShotSettings("sotr_shot58_v1", (r) => shot58Controller.sanitizeSettings(r)));
  const [shot59, setShot59] = useState<Shot59Settings>(() => loadShotSettings("sotr_shot59_v1", (r) => shot59Controller.sanitizeSettings(r)));
  const [shot60, setShot60] = useState<Shot60Settings>(() => loadShotSettings("sotr_shot60_v1", (r) => shot60Controller.sanitizeSettings(r)));
  const [shot90, setShot90] = useState<Shot90Settings>(() => loadShotSettings("sotr_shot90_v1", (r) => shot90Controller.sanitizeSettings(r)));

  const r55 = useRef<Stage25DHandle | null>(null);
  const r56 = useRef<Stage25DHandle | null>(null);
  const r57 = useRef<Stage25DHandle | null>(null);
  const r58 = useRef<Stage25DHandle | null>(null);
  const r59 = useRef<Stage25DHandle | null>(null);
  const r60 = useRef<Stage25DHandle | null>(null);
  const r90 = useRef<Stage25DHandle | null>(null);

  useEffect(() => saveShotSettings("sotr_shot55_v1", shot55), [shot55]);
  useEffect(() => saveShotSettings("sotr_shot56_v1", shot56), [shot56]);
  useEffect(() => saveShotSettings("sotr_shot57_v1", shot57), [shot57]);
  useEffect(() => saveShotSettings("sotr_shot58_v1", shot58), [shot58]);
  useEffect(() => saveShotSettings("sotr_shot59_v1", shot59), [shot59]);
  useEffect(() => saveShotSettings("sotr_shot60_v1", shot60), [shot60]);
  useEffect(() => saveShotSettings("sotr_shot90_v1", shot90), [shot90]);

  const mapRef = (shot: SotrShotTag) => {
    switch (shot) {
      case "shot55": return r55; case "shot56": return r56; case "shot57": return r57;
      case "shot58": return r58; case "shot59": return r59; case "shot60": return r60; case "shot90": return r90;
      default: return null;
    }
  };

  const isPlayingShot = (shot: SotrShotTag): boolean | null => {
    switch (shot) {
      case "shot55": return shot55.playing; case "shot56": return shot56.playing; case "shot57": return shot57.playing;
      case "shot58": return shot58.playing; case "shot59": return shot59.playing; case "shot60": return shot60.playing;
      case "shot90": return shot90.playing;
      default: return null;
    }
  };

  const activateForReel = (shot: SotrShotTag): boolean => {
    const patch = { phaseMode: "auto" as const, playing: true, playbackTick: 0 };
    if (shot === "shot55") { setShot55((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot56") { setShot56((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot57") { setShot57((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot58") { setShot58((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot59") { setShot59((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot60") { setShot60((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot90") { setShot90((p) => ({ ...p, ...patch })); return true; }
    return false;
  };

  const togglePlay = (shot: SotrShotTag): boolean => {
    if (shot === "shot55") { setShot55((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot56") { setShot56((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot57") { setShot57((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot58") { setShot58((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot59") { setShot59((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot60") { setShot60((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot90") { setShot90((p) => ({ ...p, playing: !p.playing })); return true; }
    return false;
  };

  const resetShot = (shot: SotrShotTag): boolean => {
    if (shot === "shot55") { setShot55({ ...DEFAULT_SHOT55_SETTINGS }); return true; }
    if (shot === "shot56") { setShot56({ ...DEFAULT_SHOT56_SETTINGS }); return true; }
    if (shot === "shot57") { setShot57({ ...DEFAULT_SHOT57_SETTINGS }); return true; }
    if (shot === "shot58") { setShot58({ ...DEFAULT_SHOT58_SETTINGS }); return true; }
    if (shot === "shot59") { setShot59({ ...DEFAULT_SHOT59_SETTINGS }); return true; }
    if (shot === "shot60") { setShot60({ ...DEFAULT_SHOT60_SETTINGS }); return true; }
    if (shot === "shot90") { setShot90({ ...DEFAULT_SHOT90_SETTINGS }); return true; }
    return false;
  };

  const exportPng = async (shot: SotrShotTag): Promise<boolean> => {
    const r = mapRef(shot);
    if (!r) return false;
    await r.current?.exportPng(`${shot}-50th-studio.png`);
    return true;
  };

  const exportSvg = (shot: SotrShotTag): boolean => {
    const r = mapRef(shot);
    if (!r) return false;
    r.current?.exportSvg(`${shot}-50th-studio.svg`);
    return true;
  };

  const toggleCaptions = (next: boolean) => {
    setShot55((p) => ({ ...p, showCaptions: next }));
    setShot56((p) => ({ ...p, showCaptions: next }));
    setShot57((p) => ({ ...p, showCaptions: next }));
    setShot58((p) => ({ ...p, showCaptions: next }));
    setShot59((p) => ({ ...p, showCaptions: next }));
    setShot60((p) => ({ ...p, showCaptions: next }));
    setShot90((p) => ({ ...p, showCaptions: next }));
  };

  return {
    shot55, setShot55, r55, shot56, setShot56, r56, shot57, setShot57, r57,
    shot58, setShot58, r58, shot59, setShot59, r59, shot60, setShot60, r60,
    shot90, setShot90, r90,
    isPlayingShot, activateForReel, togglePlay, resetShot, exportPng, exportSvg, toggleCaptions,
  };
}

export type SotrShot55To60Bundle = ReturnType<typeof useSotrShot55To60States>;
