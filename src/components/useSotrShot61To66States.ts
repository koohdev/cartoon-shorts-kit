import { useEffect, useRef, useState } from "react";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import {
  DEFAULT_SHOT61_SETTINGS, shot61Controller, type Shot61Settings,
  DEFAULT_SHOT62_SETTINGS, shot62Controller, type Shot62Settings,
  DEFAULT_SHOT63_SETTINGS, shot63Controller, type Shot63Settings,
  DEFAULT_SHOT64_SETTINGS, shot64Controller, type Shot64Settings,
  DEFAULT_SHOT65_SETTINGS, shot65Controller, type Shot65Settings,
  DEFAULT_SHOT66_SETTINGS, shot66Controller, type Shot66Settings,
} from "../logic/sotrShot61To66State";
import { type Stage25DHandle } from "../stage";
import { loadShotSettings, saveShotSettings } from "./sotrStudioHelpers";

export function useSotrShot61To66States() {
  const [shot61, setShot61] = useState<Shot61Settings>(() => loadShotSettings("sotr_shot61_v1", (r) => shot61Controller.sanitizeSettings(r)));
  const [shot62, setShot62] = useState<Shot62Settings>(() => loadShotSettings("sotr_shot62_v1", (r) => shot62Controller.sanitizeSettings(r)));
  const [shot63, setShot63] = useState<Shot63Settings>(() => loadShotSettings("sotr_shot63_v1", (r) => shot63Controller.sanitizeSettings(r)));
  const [shot64, setShot64] = useState<Shot64Settings>(() => loadShotSettings("sotr_shot64_v1", (r) => shot64Controller.sanitizeSettings(r)));
  const [shot65, setShot65] = useState<Shot65Settings>(() => loadShotSettings("sotr_shot65_v1", (r) => shot65Controller.sanitizeSettings(r)));
  const [shot66, setShot66] = useState<Shot66Settings>(() => loadShotSettings("sotr_shot66_v1", (r) => shot66Controller.sanitizeSettings(r)));

  const r61 = useRef<Stage25DHandle | null>(null);
  const r62 = useRef<Stage25DHandle | null>(null);
  const r63 = useRef<Stage25DHandle | null>(null);
  const r64 = useRef<Stage25DHandle | null>(null);
  const r65 = useRef<Stage25DHandle | null>(null);
  const r66 = useRef<Stage25DHandle | null>(null);

  useEffect(() => saveShotSettings("sotr_shot61_v1", shot61), [shot61]);
  useEffect(() => saveShotSettings("sotr_shot62_v1", shot62), [shot62]);
  useEffect(() => saveShotSettings("sotr_shot63_v1", shot63), [shot63]);
  useEffect(() => saveShotSettings("sotr_shot64_v1", shot64), [shot64]);
  useEffect(() => saveShotSettings("sotr_shot65_v1", shot65), [shot65]);
  useEffect(() => saveShotSettings("sotr_shot66_v1", shot66), [shot66]);

  const mapRef = (shot: SotrShotTag) => {
    switch (shot) {
      case "shot61": return r61; case "shot62": return r62; case "shot63": return r63;
      case "shot64": return r64; case "shot65": return r65; case "shot66": return r66;
      default: return null;
    }
  };

  const isPlayingShot = (shot: SotrShotTag): boolean | null => {
    switch (shot) {
      case "shot61": return shot61.playing; case "shot62": return shot62.playing; case "shot63": return shot63.playing;
      case "shot64": return shot64.playing; case "shot65": return shot65.playing; case "shot66": return shot66.playing;
      default: return null;
    }
  };

  const activateForReel = (shot: SotrShotTag): boolean => {
    const patch = { phaseMode: "auto" as const, playing: true, playbackTick: 0 };
    if (shot === "shot61") { setShot61((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot62") { setShot62((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot63") { setShot63((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot64") { setShot64((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot65") { setShot65((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot66") { setShot66((p) => ({ ...p, ...patch })); return true; }
    return false;
  };

  const togglePlay = (shot: SotrShotTag): boolean => {
    if (shot === "shot61") { setShot61((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot62") { setShot62((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot63") { setShot63((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot64") { setShot64((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot65") { setShot65((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot66") { setShot66((p) => ({ ...p, playing: !p.playing })); return true; }
    return false;
  };

  const resetShot = (shot: SotrShotTag): boolean => {
    if (shot === "shot61") { setShot61({ ...DEFAULT_SHOT61_SETTINGS }); return true; }
    if (shot === "shot62") { setShot62({ ...DEFAULT_SHOT62_SETTINGS }); return true; }
    if (shot === "shot63") { setShot63({ ...DEFAULT_SHOT63_SETTINGS }); return true; }
    if (shot === "shot64") { setShot64({ ...DEFAULT_SHOT64_SETTINGS }); return true; }
    if (shot === "shot65") { setShot65({ ...DEFAULT_SHOT65_SETTINGS }); return true; }
    if (shot === "shot66") { setShot66({ ...DEFAULT_SHOT66_SETTINGS }); return true; }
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
    setShot61((p) => ({ ...p, showCaptions: next }));
    setShot62((p) => ({ ...p, showCaptions: next }));
    setShot63((p) => ({ ...p, showCaptions: next }));
    setShot64((p) => ({ ...p, showCaptions: next }));
    setShot65((p) => ({ ...p, showCaptions: next }));
    setShot66((p) => ({ ...p, showCaptions: next }));
  };

  return {
    shot61, setShot61, r61, shot62, setShot62, r62, shot63, setShot63, r63,
    shot64, setShot64, r64, shot65, setShot65, r65, shot66, setShot66, r66,
    isPlayingShot, activateForReel, togglePlay, resetShot, exportPng, exportSvg, toggleCaptions,
  };
}

export type SotrShot61To66Bundle = ReturnType<typeof useSotrShot61To66States>;
