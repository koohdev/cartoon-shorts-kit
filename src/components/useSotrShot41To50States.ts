import { useEffect, useRef, useState } from "react";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import {
  DEFAULT_SHOT41_SETTINGS, shot41Controller, type Shot41Settings,
  DEFAULT_SHOT42_SETTINGS, shot42Controller, type Shot42Settings,
  DEFAULT_SHOT43_SETTINGS, shot43Controller, type Shot43Settings,
  DEFAULT_SHOT44_SETTINGS, shot44Controller, type Shot44Settings,
  DEFAULT_SHOT45_SETTINGS, shot45Controller, type Shot45Settings,
} from "../logic/sotrShot41To45State";
import {
  DEFAULT_SHOT46_SETTINGS, shot46Controller, type Shot46Settings,
  DEFAULT_SHOT47_SETTINGS, shot47Controller, type Shot47Settings,
  DEFAULT_SHOT48_SETTINGS, shot48Controller, type Shot48Settings,
  DEFAULT_SHOT49_SETTINGS, shot49Controller, type Shot49Settings,
  DEFAULT_SHOT50_SETTINGS, shot50Controller, type Shot50Settings,
} from "../logic/sotrShot46To50State";
import { type Stage25DHandle } from "../stage";
import { loadShotSettings, saveShotSettings } from "./sotrStudioHelpers";

export type SotrShot41To50Tag =
  | "shot41" | "shot42" | "shot43" | "shot44" | "shot45"
  | "shot46" | "shot47" | "shot48" | "shot49" | "shot50";

export function isShot41To50(shot: string): shot is SotrShot41To50Tag {
  return (
    shot === "shot41" || shot === "shot42" || shot === "shot43" || shot === "shot44" || shot === "shot45" ||
    shot === "shot46" || shot === "shot47" || shot === "shot48" || shot === "shot49" || shot === "shot50"
  );
}

export function useSotrShot41To50States() {
  const [shot41, setShot41] = useState<Shot41Settings>(() => loadShotSettings("sotr_shot41_v1", (r) => shot41Controller.sanitizeSettings(r)));
  const [shot42, setShot42] = useState<Shot42Settings>(() => loadShotSettings("sotr_shot42_v1", (r) => shot42Controller.sanitizeSettings(r)));
  const [shot43, setShot43] = useState<Shot43Settings>(() => loadShotSettings("sotr_shot43_v1", (r) => shot43Controller.sanitizeSettings(r)));
  const [shot44, setShot44] = useState<Shot44Settings>(() => loadShotSettings("sotr_shot44_v1", (r) => shot44Controller.sanitizeSettings(r)));
  const [shot45, setShot45] = useState<Shot45Settings>(() => loadShotSettings("sotr_shot45_v1", (r) => shot45Controller.sanitizeSettings(r)));
  const [shot46, setShot46] = useState<Shot46Settings>(() => loadShotSettings("sotr_shot46_v1", (r) => shot46Controller.sanitizeSettings(r)));
  const [shot47, setShot47] = useState<Shot47Settings>(() => loadShotSettings("sotr_shot47_v1", (r) => shot47Controller.sanitizeSettings(r)));
  const [shot48, setShot48] = useState<Shot48Settings>(() => loadShotSettings("sotr_shot48_v1", (r) => shot48Controller.sanitizeSettings(r)));
  const [shot49, setShot49] = useState<Shot49Settings>(() => loadShotSettings("sotr_shot49_v1", (r) => shot49Controller.sanitizeSettings(r)));
  const [shot50, setShot50] = useState<Shot50Settings>(() => loadShotSettings("sotr_shot50_v1", (r) => shot50Controller.sanitizeSettings(r)));

  const r41 = useRef<Stage25DHandle | null>(null);
  const r42 = useRef<Stage25DHandle | null>(null);
  const r43 = useRef<Stage25DHandle | null>(null);
  const r44 = useRef<Stage25DHandle | null>(null);
  const r45 = useRef<Stage25DHandle | null>(null);
  const r46 = useRef<Stage25DHandle | null>(null);
  const r47 = useRef<Stage25DHandle | null>(null);
  const r48 = useRef<Stage25DHandle | null>(null);
  const r49 = useRef<Stage25DHandle | null>(null);
  const r50 = useRef<Stage25DHandle | null>(null);

  useEffect(() => saveShotSettings("sotr_shot41_v1", shot41), [shot41]);
  useEffect(() => saveShotSettings("sotr_shot42_v1", shot42), [shot42]);
  useEffect(() => saveShotSettings("sotr_shot43_v1", shot43), [shot43]);
  useEffect(() => saveShotSettings("sotr_shot44_v1", shot44), [shot44]);
  useEffect(() => saveShotSettings("sotr_shot45_v1", shot45), [shot45]);
  useEffect(() => saveShotSettings("sotr_shot46_v1", shot46), [shot46]);
  useEffect(() => saveShotSettings("sotr_shot47_v1", shot47), [shot47]);
  useEffect(() => saveShotSettings("sotr_shot48_v1", shot48), [shot48]);
  useEffect(() => saveShotSettings("sotr_shot49_v1", shot49), [shot49]);
  useEffect(() => saveShotSettings("sotr_shot50_v1", shot50), [shot50]);

  const mapRef = (shot: SotrShotTag) => {
    switch (shot) {
      case "shot41": return r41; case "shot42": return r42; case "shot43": return r43; case "shot44": return r44; case "shot45": return r45;
      case "shot46": return r46; case "shot47": return r47; case "shot48": return r48; case "shot49": return r49; case "shot50": return r50;
      default: return null;
    }
  };

  const isPlayingShot = (shot: SotrShotTag): boolean | null => {
    switch (shot) {
      case "shot41": return shot41.playing; case "shot42": return shot42.playing; case "shot43": return shot43.playing; case "shot44": return shot44.playing; case "shot45": return shot45.playing;
      case "shot46": return shot46.playing; case "shot47": return shot47.playing; case "shot48": return shot48.playing; case "shot49": return shot49.playing; case "shot50": return shot50.playing;
      default: return null;
    }
  };

  const activateForReel = (shot: SotrShotTag): boolean => {
    const patch = { phaseMode: "auto" as const, playing: true, playbackTick: 0 };
    if (shot === "shot41") { setShot41((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot42") { setShot42((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot43") { setShot43((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot44") { setShot44((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot45") { setShot45((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot46") { setShot46((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot47") { setShot47((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot48") { setShot48((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot49") { setShot49((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot50") { setShot50((p) => ({ ...p, ...patch })); return true; }
    return false;
  };

  const togglePlay = (shot: SotrShotTag): boolean => {
    if (shot === "shot41") { setShot41((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot42") { setShot42((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot43") { setShot43((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot44") { setShot44((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot45") { setShot45((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot46") { setShot46((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot47") { setShot47((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot48") { setShot48((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot49") { setShot49((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot50") { setShot50((p) => ({ ...p, playing: !p.playing })); return true; }
    return false;
  };

  const resetShot = (shot: SotrShotTag): boolean => {
    if (shot === "shot41") { setShot41({ ...DEFAULT_SHOT41_SETTINGS }); return true; }
    if (shot === "shot42") { setShot42({ ...DEFAULT_SHOT42_SETTINGS }); return true; }
    if (shot === "shot43") { setShot43({ ...DEFAULT_SHOT43_SETTINGS }); return true; }
    if (shot === "shot44") { setShot44({ ...DEFAULT_SHOT44_SETTINGS }); return true; }
    if (shot === "shot45") { setShot45({ ...DEFAULT_SHOT45_SETTINGS }); return true; }
    if (shot === "shot46") { setShot46({ ...DEFAULT_SHOT46_SETTINGS }); return true; }
    if (shot === "shot47") { setShot47({ ...DEFAULT_SHOT47_SETTINGS }); return true; }
    if (shot === "shot48") { setShot48({ ...DEFAULT_SHOT48_SETTINGS }); return true; }
    if (shot === "shot49") { setShot49({ ...DEFAULT_SHOT49_SETTINGS }); return true; }
    if (shot === "shot50") { setShot50({ ...DEFAULT_SHOT50_SETTINGS }); return true; }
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
    setShot41((p) => ({ ...p, showCaptions: next }));
    setShot42((p) => ({ ...p, showCaptions: next }));
    setShot43((p) => ({ ...p, showCaptions: next }));
    setShot44((p) => ({ ...p, showCaptions: next }));
    setShot45((p) => ({ ...p, showCaptions: next }));
    setShot46((p) => ({ ...p, showCaptions: next }));
    setShot47((p) => ({ ...p, showCaptions: next }));
    setShot48((p) => ({ ...p, showCaptions: next }));
    setShot49((p) => ({ ...p, showCaptions: next }));
    setShot50((p) => ({ ...p, showCaptions: next }));
  };

  return {
    shot41, setShot41, r41, shot42, setShot42, r42, shot43, setShot43, r43, shot44, setShot44, r44, shot45, setShot45, r45,
    shot46, setShot46, r46, shot47, setShot47, r47, shot48, setShot48, r48, shot49, setShot49, r49, shot50, setShot50, r50,
    isPlayingShot, activateForReel, togglePlay, resetShot, exportPng, exportSvg, toggleCaptions,
  };
}

export type SotrShot41To50Bundle = ReturnType<typeof useSotrShot41To50States>;
