import { useEffect, useRef, useState } from "react";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import { type Stage25DHandle } from "../stage";
import { loadShotSettings, saveShotSettings } from "./sotrStudioHelpers";
import {
  DEFAULT_SHOT67_SETTINGS, shot67Controller, type Shot67Settings,
  DEFAULT_SHOT68_SETTINGS, shot68Controller, type Shot68Settings,
  DEFAULT_SHOT69_SETTINGS, shot69Controller, type Shot69Settings,
  DEFAULT_SHOT70_SETTINGS, shot70Controller, type Shot70Settings,
  DEFAULT_SHOT71_SETTINGS, shot71Controller, type Shot71Settings,
  DEFAULT_SHOT72_SETTINGS, shot72Controller, type Shot72Settings,
  DEFAULT_SHOT73_SETTINGS, shot73Controller, type Shot73Settings,
  DEFAULT_SHOT74_SETTINGS, shot74Controller, type Shot74Settings,
} from "../logic/sotrShot67To74State";
import {
  DEFAULT_SHOT75_SETTINGS, shot75Controller, type Shot75Settings,
  DEFAULT_SHOT76_SETTINGS, shot76Controller, type Shot76Settings,
  DEFAULT_SHOT77_SETTINGS, shot77Controller, type Shot77Settings,
  DEFAULT_SHOT78_SETTINGS, shot78Controller, type Shot78Settings,
  DEFAULT_SHOT79_SETTINGS, shot79Controller, type Shot79Settings,
  DEFAULT_SHOT80_SETTINGS, shot80Controller, type Shot80Settings,
  DEFAULT_SHOT81_SETTINGS, shot81Controller, type Shot81Settings,
  DEFAULT_SHOT82_SETTINGS, shot82Controller, type Shot82Settings,
} from "../logic/sotrShot75To82State";

export type SotrShot67To82Tag =
  | "shot67" | "shot68" | "shot69" | "shot70" | "shot71" | "shot72" | "shot73" | "shot74"
  | "shot75" | "shot76" | "shot77" | "shot78" | "shot79" | "shot80" | "shot81" | "shot82";

export function isShot67To82(shot: string): shot is SotrShot67To82Tag {
  return (
    shot === "shot67" || shot === "shot68" || shot === "shot69" || shot === "shot70" ||
    shot === "shot71" || shot === "shot72" || shot === "shot73" || shot === "shot74" ||
    shot === "shot75" || shot === "shot76" || shot === "shot77" || shot === "shot78" ||
    shot === "shot79" || shot === "shot80" || shot === "shot81" || shot === "shot82"
  );
}

export function useSotrShot67To82States() {
  const [shot67, setShot67] = useState<Shot67Settings>(() => loadShotSettings("sotr_shot67_v1", (r) => shot67Controller.sanitizeSettings(r)));
  const [shot68, setShot68] = useState<Shot68Settings>(() => loadShotSettings("sotr_shot68_v1", (r) => shot68Controller.sanitizeSettings(r)));
  const [shot69, setShot69] = useState<Shot69Settings>(() => loadShotSettings("sotr_shot69_v1", (r) => shot69Controller.sanitizeSettings(r)));
  const [shot70, setShot70] = useState<Shot70Settings>(() => loadShotSettings("sotr_shot70_v1", (r) => shot70Controller.sanitizeSettings(r)));
  const [shot71, setShot71] = useState<Shot71Settings>(() => loadShotSettings("sotr_shot71_v1", (r) => shot71Controller.sanitizeSettings(r)));
  const [shot72, setShot72] = useState<Shot72Settings>(() => loadShotSettings("sotr_shot72_v1", (r) => shot72Controller.sanitizeSettings(r)));
  const [shot73, setShot73] = useState<Shot73Settings>(() => loadShotSettings("sotr_shot73_v1", (r) => shot73Controller.sanitizeSettings(r)));
  const [shot74, setShot74] = useState<Shot74Settings>(() => loadShotSettings("sotr_shot74_v1", (r) => shot74Controller.sanitizeSettings(r)));
  const [shot75, setShot75] = useState<Shot75Settings>(() => loadShotSettings("sotr_shot75_v1", (r) => shot75Controller.sanitizeSettings(r)));
  const [shot76, setShot76] = useState<Shot76Settings>(() => loadShotSettings("sotr_shot76_v1", (r) => shot76Controller.sanitizeSettings(r)));
  const [shot77, setShot77] = useState<Shot77Settings>(() => loadShotSettings("sotr_shot77_v1", (r) => shot77Controller.sanitizeSettings(r)));
  const [shot78, setShot78] = useState<Shot78Settings>(() => loadShotSettings("sotr_shot78_v1", (r) => shot78Controller.sanitizeSettings(r)));
  const [shot79, setShot79] = useState<Shot79Settings>(() => loadShotSettings("sotr_shot79_v1", (r) => shot79Controller.sanitizeSettings(r)));
  const [shot80, setShot80] = useState<Shot80Settings>(() => loadShotSettings("sotr_shot80_v1", (r) => shot80Controller.sanitizeSettings(r)));
  const [shot81, setShot81] = useState<Shot81Settings>(() => loadShotSettings("sotr_shot81_v1", (r) => shot81Controller.sanitizeSettings(r)));
  const [shot82, setShot82] = useState<Shot82Settings>(() => loadShotSettings("sotr_shot82_v1", (r) => shot82Controller.sanitizeSettings(r)));

  const r67 = useRef<Stage25DHandle | null>(null);
  const r68 = useRef<Stage25DHandle | null>(null);
  const r69 = useRef<Stage25DHandle | null>(null);
  const r70 = useRef<Stage25DHandle | null>(null);
  const r71 = useRef<Stage25DHandle | null>(null);
  const r72 = useRef<Stage25DHandle | null>(null);
  const r73 = useRef<Stage25DHandle | null>(null);
  const r74 = useRef<Stage25DHandle | null>(null);
  const r75 = useRef<Stage25DHandle | null>(null);
  const r76 = useRef<Stage25DHandle | null>(null);
  const r77 = useRef<Stage25DHandle | null>(null);
  const r78 = useRef<Stage25DHandle | null>(null);
  const r79 = useRef<Stage25DHandle | null>(null);
  const r80 = useRef<Stage25DHandle | null>(null);
  const r81 = useRef<Stage25DHandle | null>(null);
  const r82 = useRef<Stage25DHandle | null>(null);

  useEffect(() => saveShotSettings("sotr_shot67_v1", shot67), [shot67]);
  useEffect(() => saveShotSettings("sotr_shot68_v1", shot68), [shot68]);
  useEffect(() => saveShotSettings("sotr_shot69_v1", shot69), [shot69]);
  useEffect(() => saveShotSettings("sotr_shot70_v1", shot70), [shot70]);
  useEffect(() => saveShotSettings("sotr_shot71_v1", shot71), [shot71]);
  useEffect(() => saveShotSettings("sotr_shot72_v1", shot72), [shot72]);
  useEffect(() => saveShotSettings("sotr_shot73_v1", shot73), [shot73]);
  useEffect(() => saveShotSettings("sotr_shot74_v1", shot74), [shot74]);
  useEffect(() => saveShotSettings("sotr_shot75_v1", shot75), [shot75]);
  useEffect(() => saveShotSettings("sotr_shot76_v1", shot76), [shot76]);
  useEffect(() => saveShotSettings("sotr_shot77_v1", shot77), [shot77]);
  useEffect(() => saveShotSettings("sotr_shot78_v1", shot78), [shot78]);
  useEffect(() => saveShotSettings("sotr_shot79_v1", shot79), [shot79]);
  useEffect(() => saveShotSettings("sotr_shot80_v1", shot80), [shot80]);
  useEffect(() => saveShotSettings("sotr_shot81_v1", shot81), [shot81]);
  useEffect(() => saveShotSettings("sotr_shot82_v1", shot82), [shot82]);

  const mapRef = (shot: SotrShotTag) => {
    switch (shot) {
      case "shot67": return r67; case "shot68": return r68; case "shot69": return r69; case "shot70": return r70;
      case "shot71": return r71; case "shot72": return r72; case "shot73": return r73; case "shot74": return r74;
      case "shot75": return r75; case "shot76": return r76; case "shot77": return r77; case "shot78": return r78;
      case "shot79": return r79; case "shot80": return r80; case "shot81": return r81; case "shot82": return r82;
      default: return null;
    }
  };

  const isPlayingShot = (shot: SotrShotTag): boolean | null => {
    switch (shot) {
      case "shot67": return shot67.playing; case "shot68": return shot68.playing; case "shot69": return shot69.playing; case "shot70": return shot70.playing;
      case "shot71": return shot71.playing; case "shot72": return shot72.playing; case "shot73": return shot73.playing; case "shot74": return shot74.playing;
      case "shot75": return shot75.playing; case "shot76": return shot76.playing; case "shot77": return shot77.playing; case "shot78": return shot78.playing;
      case "shot79": return shot79.playing; case "shot80": return shot80.playing; case "shot81": return shot81.playing; case "shot82": return shot82.playing;
      default: return null;
    }
  };

  const activateForReel = (shot: SotrShotTag): boolean => {
    const patch = { phaseMode: "auto" as const, playing: true, playbackTick: 0 };
    if (shot === "shot67") { setShot67((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot68") { setShot68((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot69") { setShot69((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot70") { setShot70((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot71") { setShot71((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot72") { setShot72((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot73") { setShot73((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot74") { setShot74((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot75") { setShot75((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot76") { setShot76((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot77") { setShot77((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot78") { setShot78((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot79") { setShot79((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot80") { setShot80((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot81") { setShot81((p) => ({ ...p, ...patch })); return true; }
    if (shot === "shot82") { setShot82((p) => ({ ...p, ...patch })); return true; }
    return false;
  };

  const togglePlay = (shot: SotrShotTag): boolean => {
    if (shot === "shot67") { setShot67((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot68") { setShot68((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot69") { setShot69((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot70") { setShot70((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot71") { setShot71((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot72") { setShot72((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot73") { setShot73((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot74") { setShot74((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot75") { setShot75((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot76") { setShot76((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot77") { setShot77((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot78") { setShot78((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot79") { setShot79((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot80") { setShot80((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot81") { setShot81((p) => ({ ...p, playing: !p.playing })); return true; }
    if (shot === "shot82") { setShot82((p) => ({ ...p, playing: !p.playing })); return true; }
    return false;
  };

  const resetShot = (shot: SotrShotTag): boolean => {
    if (shot === "shot67") { setShot67({ ...DEFAULT_SHOT67_SETTINGS }); return true; }
    if (shot === "shot68") { setShot68({ ...DEFAULT_SHOT68_SETTINGS }); return true; }
    if (shot === "shot69") { setShot69({ ...DEFAULT_SHOT69_SETTINGS }); return true; }
    if (shot === "shot70") { setShot70({ ...DEFAULT_SHOT70_SETTINGS }); return true; }
    if (shot === "shot71") { setShot71({ ...DEFAULT_SHOT71_SETTINGS }); return true; }
    if (shot === "shot72") { setShot72({ ...DEFAULT_SHOT72_SETTINGS }); return true; }
    if (shot === "shot73") { setShot73({ ...DEFAULT_SHOT73_SETTINGS }); return true; }
    if (shot === "shot74") { setShot74({ ...DEFAULT_SHOT74_SETTINGS }); return true; }
    if (shot === "shot75") { setShot75({ ...DEFAULT_SHOT75_SETTINGS }); return true; }
    if (shot === "shot76") { setShot76({ ...DEFAULT_SHOT76_SETTINGS }); return true; }
    if (shot === "shot77") { setShot77({ ...DEFAULT_SHOT77_SETTINGS }); return true; }
    if (shot === "shot78") { setShot78({ ...DEFAULT_SHOT78_SETTINGS }); return true; }
    if (shot === "shot79") { setShot79({ ...DEFAULT_SHOT79_SETTINGS }); return true; }
    if (shot === "shot80") { setShot80({ ...DEFAULT_SHOT80_SETTINGS }); return true; }
    if (shot === "shot81") { setShot81({ ...DEFAULT_SHOT81_SETTINGS }); return true; }
    if (shot === "shot82") { setShot82({ ...DEFAULT_SHOT82_SETTINGS }); return true; }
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
    setShot67((p) => ({ ...p, showCaptions: next }));
    setShot68((p) => ({ ...p, showCaptions: next }));
    setShot69((p) => ({ ...p, showCaptions: next }));
    setShot70((p) => ({ ...p, showCaptions: next }));
    setShot71((p) => ({ ...p, showCaptions: next }));
    setShot72((p) => ({ ...p, showCaptions: next }));
    setShot73((p) => ({ ...p, showCaptions: next }));
    setShot74((p) => ({ ...p, showCaptions: next }));
    setShot75((p) => ({ ...p, showCaptions: next }));
    setShot76((p) => ({ ...p, showCaptions: next }));
    setShot77((p) => ({ ...p, showCaptions: next }));
    setShot78((p) => ({ ...p, showCaptions: next }));
    setShot79((p) => ({ ...p, showCaptions: next }));
    setShot80((p) => ({ ...p, showCaptions: next }));
    setShot81((p) => ({ ...p, showCaptions: next }));
    setShot82((p) => ({ ...p, showCaptions: next }));
  };

  return {
    shot67, setShot67, r67, shot68, setShot68, r68, shot69, setShot69, r69, shot70, setShot70, r70,
    shot71, setShot71, r71, shot72, setShot72, r72, shot73, setShot73, r73, shot74, setShot74, r74,
    shot75, setShot75, r75, shot76, setShot76, r76, shot77, setShot77, r77, shot78, setShot78, r78,
    shot79, setShot79, r79, shot80, setShot80, r80, shot81, setShot81, r81, shot82, setShot82, r82,
    isPlayingShot, activateForReel, togglePlay, resetShot, exportPng, exportSvg, toggleCaptions,
  };
}

export type SotrShot67To82Bundle = ReturnType<typeof useSotrShot67To82States>;
