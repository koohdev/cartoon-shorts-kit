import { useEffect, useRef, useState } from "react";
import { type HaymitchShot1StageHandle } from "../characters/haymitch/HaymitchShot1Stage";
import { type HaymitchShot0StageHandle } from "../characters/sotr/HaymitchShot0Stage";
import { type HaymitchShot2StageHandle } from "../characters/sotr/HaymitchShot2Stage";
import { type HaymitchShot3StageHandle } from "../characters/sotr/HaymitchShot3Stage";
import { type HaymitchShot4StageHandle } from "../characters/sotr/HaymitchShot4Stage";
import { type HaymitchShot5StageHandle } from "../characters/sotr/HaymitchShot5Stage";
import { type HaymitchShot6StageHandle } from "../characters/sotr/HaymitchShot6Stage";
import { type HaymitchShot7StageHandle } from "../characters/sotr/HaymitchShot7Stage";
import { type HaymitchShot8StageHandle } from "../characters/sotr/HaymitchShot8Stage";
import { type HaymitchShot9StageHandle } from "../characters/sotr/HaymitchShot9Stage";
import { type HaymitchShot10StageHandle } from "../characters/sotr/HaymitchShot10Stage";
import { type HaymitchShot11StageHandle } from "../characters/sotr/HaymitchShot11Stage";
import { type HaymitchShot12StageHandle } from "../characters/sotr/HaymitchShot12Stage";
import { type HaymitchShot16StageHandle } from "../characters/sotr/HaymitchShot16Stage";
import { type HaymitchShot17StageHandle } from "../characters/sotr/HaymitchShot17Stage";
import { type HaymitchShot18StageHandle } from "../characters/sotr/HaymitchShot18Stage";
import { type HaymitchShot19StageHandle } from "../characters/sotr/HaymitchShot19Stage";
import { type HaymitchShot20StageHandle } from "../characters/sotr/HaymitchShot20Stage";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import { type HaymitchShot1Settings } from "../logic/haymitchShot1State";
import { DEFAULT_SHOT2_SETTINGS, shot2Controller, type Shot2Settings } from "../logic/sotrShot2State";
import { DEFAULT_SHOT3_SETTINGS, shot3Controller, type Shot3Settings } from "../logic/sotrShot3State";
import { DEFAULT_SHOT4_SETTINGS, shot4Controller, type Shot4Settings } from "../logic/sotrShot4State";
import { DEFAULT_SHOT5_SETTINGS, shot5Controller, type Shot5Settings } from "../logic/sotrShot5State";
import { DEFAULT_SHOT6_SETTINGS, shot6Controller, type Shot6Settings } from "../logic/sotrShot6State";
import { DEFAULT_SHOT7_SETTINGS, shot7Controller, type Shot7Settings } from "../logic/sotrShot7State";
import { DEFAULT_SHOT8_SETTINGS, shot8Controller, type Shot8Settings } from "../logic/sotrShot8State";
import { DEFAULT_SHOT9_SETTINGS, shot9Controller, type Shot9Settings } from "../logic/sotrShot9State";
import { DEFAULT_SHOT10_SETTINGS, shot10Controller, type Shot10Settings } from "../logic/sotrShot10State";
import { DEFAULT_SHOT11_SETTINGS, shot11Controller, type Shot11Settings } from "../logic/sotrShot11State";
import { DEFAULT_SHOT12_SETTINGS, shot12Controller, type Shot12Settings } from "../logic/sotrShot12State";
import { DEFAULT_SHOT16_SETTINGS, shot16Controller, type Shot16Settings } from "../logic/sotrShot16State";
import { DEFAULT_SHOT17_SETTINGS, shot17Controller, type Shot17Settings } from "../logic/sotrShot17State";
import { DEFAULT_SHOT18_SETTINGS, shot18Controller, type Shot18Settings } from "../logic/sotrShot18State";
import { DEFAULT_SHOT19_SETTINGS, shot19Controller, type Shot19Settings } from "../logic/sotrShot19State";
import { DEFAULT_SHOT20_SETTINGS, shot20Controller, type Shot20Settings } from "../logic/sotrShot20State";
import { loadShotSettings, saveShotSettings, type SotrViewId } from "./sotrStudioHelpers";
import { isShot21To26, useSotrShot21To26States } from "./useSotrShot21To26States";
import { isShot27To32, useSotrShot27To32States } from "./useSotrShot27To32States";
import { isShot33To40, useSotrShot33To40States } from "./useSotrShot33To40States";
import { isShot41To50, useSotrShot41To50States } from "./useSotrShot41To50States";

interface UseSotrShotStatesOptions {
  activeShot: SotrViewId;
  haymitch: HaymitchShot1Settings;
  onUpdateHaymitch: (patch: Partial<HaymitchShot1Settings>) => void;
  onResetShot1: () => void;
  onExportShot1Png: () => void;
  onExportShot1Svg: () => void;
  setActiveShot: (shot: SotrViewId) => void;
  stageRef: React.MutableRefObject<HaymitchShot1StageHandle | null>;
}

/**
 * Owns state, persistence, refs, reel activation, playback, reset, caption toggle,
 * and PNG/SVG export handlers for Shots 0–10 so SotrStudioPage stays well below 24 KB.
 */
export function useSotrShotStates({
  activeShot,
  haymitch,
  onUpdateHaymitch,
  onResetShot1,
  onExportShot1Png,
  onExportShot1Svg,
  setActiveShot,
}: UseSotrShotStatesOptions) {
  const s21To26 = useSotrShot21To26States();
  const s27To32 = useSotrShot27To32States();
  const s33To40 = useSotrShot33To40States();
  const s41To50 = useSotrShot41To50States();
  const [shot2, setShot2] = useState<Shot2Settings>(() =>
    loadShotSettings("sotr_shot2_v1", (r) => shot2Controller.sanitizeSettings(r))
  );
  const [shot3, setShot3] = useState<Shot3Settings>(() =>
    loadShotSettings("sotr_shot3_v1", (r) => shot3Controller.sanitizeSettings(r))
  );
  const [shot4, setShot4] = useState<Shot4Settings>(() =>
    loadShotSettings("sotr_shot4_v1", (r) => shot4Controller.sanitizeSettings(r))
  );
  const [shot5, setShot5] = useState<Shot5Settings>(() =>
    loadShotSettings("sotr_shot5_v1", (r) => shot5Controller.sanitizeSettings(r))
  );
  const [shot6, setShot6] = useState<Shot6Settings>(() =>
    loadShotSettings("sotr_shot6_v1", (r) => shot6Controller.sanitizeSettings(r))
  );
  const [shot7, setShot7] = useState<Shot7Settings>(() =>
    loadShotSettings("sotr_shot7_v1", (r) => shot7Controller.sanitizeSettings(r))
  );
  const [shot8, setShot8] = useState<Shot8Settings>(() =>
    loadShotSettings("sotr_shot8_v1", (r) => shot8Controller.sanitizeSettings(r))
  );
  const [shot9, setShot9] = useState<Shot9Settings>(() =>
    loadShotSettings("sotr_shot9_v1", (r) => shot9Controller.sanitizeSettings(r))
  );
  const [shot10, setShot10] = useState<Shot10Settings>(() =>
    loadShotSettings("sotr_shot10_v1", (r) => shot10Controller.sanitizeSettings(r))
  );
  const [shot11, setShot11] = useState<Shot11Settings>(() =>
    loadShotSettings("sotr_shot11_v1", (r) => shot11Controller.sanitizeSettings(r))
  );
  const [shot12, setShot12] = useState<Shot12Settings>(() =>
    loadShotSettings("sotr_shot12_v1", (r) => shot12Controller.sanitizeSettings(r))
  );
  const [shot16, setShot16] = useState<Shot16Settings>(() =>
    loadShotSettings("sotr_shot16_v1", (r) => shot16Controller.sanitizeSettings(r))
  );
  const [shot17, setShot17] = useState<Shot17Settings>(() =>
    loadShotSettings("sotr_shot17_v1", (r) => shot17Controller.sanitizeSettings(r))
  );
  const [shot18, setShot18] = useState<Shot18Settings>(() =>
    loadShotSettings("sotr_shot18_v1", (r) => shot18Controller.sanitizeSettings(r))
  );
  const [shot19, setShot19] = useState<Shot19Settings>(() =>
    loadShotSettings("sotr_shot19_v1", (r) => shot19Controller.sanitizeSettings(r))
  );
  const [shot20, setShot20] = useState<Shot20Settings>(() =>
    loadShotSettings("sotr_shot20_v1", (r) => shot20Controller.sanitizeSettings(r))
  );

  const [shot0Playing, setShot0Playing] = useState(true);
  const [shot0Tick, setShot0Tick] = useState(0);
  const [shot0ResetKey, setShot0ResetKey] = useState(0);
  const [localExporting, setLocalExporting] = useState(false);

  const shot0Ref = useRef<HaymitchShot0StageHandle | null>(null);
  const shot2Ref = useRef<HaymitchShot2StageHandle | null>(null);
  const shot3Ref = useRef<HaymitchShot3StageHandle | null>(null);
  const shot4Ref = useRef<HaymitchShot4StageHandle | null>(null);
  const shot5Ref = useRef<HaymitchShot5StageHandle | null>(null);
  const shot6Ref = useRef<HaymitchShot6StageHandle | null>(null);
  const shot7Ref = useRef<HaymitchShot7StageHandle | null>(null);
  const shot8Ref = useRef<HaymitchShot8StageHandle | null>(null);
  const shot9Ref = useRef<HaymitchShot9StageHandle | null>(null);
  const shot10Ref = useRef<HaymitchShot10StageHandle | null>(null);
  const shot11Ref = useRef<HaymitchShot11StageHandle | null>(null);
  const shot12Ref = useRef<HaymitchShot12StageHandle | null>(null);
  const shot16Ref = useRef<HaymitchShot16StageHandle | null>(null);
  const shot17Ref = useRef<HaymitchShot17StageHandle | null>(null);
  const shot18Ref = useRef<HaymitchShot18StageHandle | null>(null);
  const shot19Ref = useRef<HaymitchShot19StageHandle | null>(null);
  const shot20Ref = useRef<HaymitchShot20StageHandle | null>(null);

  useEffect(() => saveShotSettings("sotr_shot2_v1", shot2), [shot2]);
  useEffect(() => saveShotSettings("sotr_shot3_v1", shot3), [shot3]);
  useEffect(() => saveShotSettings("sotr_shot4_v1", shot4), [shot4]);
  useEffect(() => saveShotSettings("sotr_shot5_v1", shot5), [shot5]);
  useEffect(() => saveShotSettings("sotr_shot6_v1", shot6), [shot6]);
  useEffect(() => saveShotSettings("sotr_shot7_v1", shot7), [shot7]);
  useEffect(() => saveShotSettings("sotr_shot8_v1", shot8), [shot8]);
  useEffect(() => saveShotSettings("sotr_shot9_v1", shot9), [shot9]);
  useEffect(() => saveShotSettings("sotr_shot10_v1", shot10), [shot10]);
  useEffect(() => saveShotSettings("sotr_shot11_v1", shot11), [shot11]);
  useEffect(() => saveShotSettings("sotr_shot12_v1", shot12), [shot12]);
  useEffect(() => saveShotSettings("sotr_shot16_v1", shot16), [shot16]);
  useEffect(() => saveShotSettings("sotr_shot17_v1", shot17), [shot17]);
  useEffect(() => saveShotSettings("sotr_shot18_v1", shot18), [shot18]);
  useEffect(() => saveShotSettings("sotr_shot19_v1", shot19), [shot19]);
  useEffect(() => saveShotSettings("sotr_shot20_v1", shot20), [shot20]);

  const isPlaying =
    s21To26.isPlayingShot(activeShot as SotrShotTag) ??
    s27To32.isPlayingShot(activeShot as SotrShotTag) ??
    s33To40.isPlayingShot(activeShot as SotrShotTag) ??
    s41To50.isPlayingShot(activeShot as SotrShotTag) ?? (
      activeShot === "shot0" ? shot0Playing
      : activeShot === "shot1" ? haymitch.playing
      : activeShot === "shot2" ? shot2.playing
      : activeShot === "shot3" ? shot3.playing
      : activeShot === "shot4" ? shot4.playing
      : activeShot === "shot5" ? shot5.playing
      : activeShot === "shot6" ? shot6.playing
      : activeShot === "shot7" ? shot7.playing
      : activeShot === "shot8" ? shot8.playing
      : activeShot === "shot9" ? shot9.playing
      : activeShot === "shot10" ? shot10.playing
      : activeShot === "shot11" ? shot11.playing
      : activeShot === "shot12" ? shot12.playing
      : activeShot === "shot16" ? shot16.playing
      : activeShot === "shot17" ? shot17.playing
      : activeShot === "shot18" ? shot18.playing
      : activeShot === "shot19" ? shot19.playing
      : shot20.playing
    );

  const activateShotForReel = (shot: SotrShotTag) => {
    setActiveShot(shot);
    if (s21To26.activateForReel(shot)) return;
    if (s27To32.activateForReel(shot)) return;
    if (s33To40.activateForReel(shot)) return;
    if (s41To50.activateForReel(shot)) return;
    if (shot === "shot0") {
      setShot0Tick(0);
      setShot0ResetKey((k) => k + 1);
      setShot0Playing(true);
    } else if (shot === "shot1") onUpdateHaymitch({ cameraPhase: "auto", playing: true, playbackTick: 0 });
    else if (shot === "shot2") setShot2((p) => ({ ...p, cutMode: "auto", playing: true, playbackTick: 0 }));
    else if (shot === "shot3") setShot3((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 }));
    else if (shot === "shot4") setShot4((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 }));
    else if (shot === "shot5") setShot5((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 }));
    else if (shot === "shot6") setShot6((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 }));
    else if (shot === "shot7") setShot7((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 }));
    else if (shot === "shot8") setShot8((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 }));
    else if (shot === "shot9") setShot9((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 }));
    else if (shot === "shot10") setShot10((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 }));
    else if (shot === "shot11") setShot11((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 }));
    else if (shot === "shot12") setShot12((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 }));
    else if (shot === "shot16") setShot16((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 }));
    else if (shot === "shot17") setShot17((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 }));
    else if (shot === "shot18") setShot18((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 }));
    else if (shot === "shot19") setShot19((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 }));
    else if (shot === "shot20") setShot20((p) => ({ ...p, phaseMode: "auto", playing: true, playbackTick: 0 }));
  };

  const toggleActivePlay = () => {
    if (isShot21To26(activeShot) && s21To26.togglePlay(activeShot)) return;
    if (isShot27To32(activeShot) && s27To32.togglePlay(activeShot)) return;
    if (isShot33To40(activeShot) && s33To40.togglePlay(activeShot)) return;
    if (isShot41To50(activeShot) && s41To50.togglePlay(activeShot)) return;
    if (activeShot === "shot0") setShot0Playing((p) => !p);
    else if (activeShot === "shot1") onUpdateHaymitch({ playing: !haymitch.playing });
    else if (activeShot === "shot2") setShot2((p) => ({ ...p, playing: !p.playing }));
    else if (activeShot === "shot3") setShot3((p) => ({ ...p, playing: !p.playing }));
    else if (activeShot === "shot4") setShot4((p) => ({ ...p, playing: !p.playing }));
    else if (activeShot === "shot5") setShot5((p) => ({ ...p, playing: !p.playing }));
    else if (activeShot === "shot6") setShot6((p) => ({ ...p, playing: !p.playing }));
    else if (activeShot === "shot7") setShot7((p) => ({ ...p, playing: !p.playing }));
    else if (activeShot === "shot8") setShot8((p) => ({ ...p, playing: !p.playing }));
    else if (activeShot === "shot9") setShot9((p) => ({ ...p, playing: !p.playing }));
    else if (activeShot === "shot10") setShot10((p) => ({ ...p, playing: !p.playing }));
    else if (activeShot === "shot11") setShot11((p) => ({ ...p, playing: !p.playing }));
    else if (activeShot === "shot12") setShot12((p) => ({ ...p, playing: !p.playing }));
    else if (activeShot === "shot16") setShot16((p) => ({ ...p, playing: !p.playing }));
    else if (activeShot === "shot17") setShot17((p) => ({ ...p, playing: !p.playing }));
    else if (activeShot === "shot18") setShot18((p) => ({ ...p, playing: !p.playing }));
    else if (activeShot === "shot19") setShot19((p) => ({ ...p, playing: !p.playing }));
    else if (activeShot === "shot20") setShot20((p) => ({ ...p, playing: !p.playing }));
  };

  const resetActiveShot = () => {
    if (isShot21To26(activeShot) && s21To26.resetShot(activeShot)) return;
    if (isShot27To32(activeShot) && s27To32.resetShot(activeShot)) return;
    if (isShot33To40(activeShot) && s33To40.resetShot(activeShot)) return;
    if (isShot41To50(activeShot) && s41To50.resetShot(activeShot)) return;
    if (activeShot === "shot0") {
      setShot0Tick(0);
      setShot0ResetKey((k) => k + 1);
      setShot0Playing(true);
    } else if (activeShot === "shot1") onResetShot1();
    else if (activeShot === "shot2") setShot2({ ...DEFAULT_SHOT2_SETTINGS });
    else if (activeShot === "shot3") setShot3({ ...DEFAULT_SHOT3_SETTINGS });
    else if (activeShot === "shot4") setShot4({ ...DEFAULT_SHOT4_SETTINGS });
    else if (activeShot === "shot5") setShot5({ ...DEFAULT_SHOT5_SETTINGS });
    else if (activeShot === "shot6") setShot6({ ...DEFAULT_SHOT6_SETTINGS });
    else if (activeShot === "shot7") setShot7({ ...DEFAULT_SHOT7_SETTINGS });
    else if (activeShot === "shot8") setShot8({ ...DEFAULT_SHOT8_SETTINGS });
    else if (activeShot === "shot9") setShot9({ ...DEFAULT_SHOT9_SETTINGS });
    else if (activeShot === "shot10") setShot10({ ...DEFAULT_SHOT10_SETTINGS });
    else if (activeShot === "shot11") setShot11({ ...DEFAULT_SHOT11_SETTINGS });
    else if (activeShot === "shot12") setShot12({ ...DEFAULT_SHOT12_SETTINGS });
    else if (activeShot === "shot16") setShot16({ ...DEFAULT_SHOT16_SETTINGS });
    else if (activeShot === "shot17") setShot17({ ...DEFAULT_SHOT17_SETTINGS });
    else if (activeShot === "shot18") setShot18({ ...DEFAULT_SHOT18_SETTINGS });
    else if (activeShot === "shot19") setShot19({ ...DEFAULT_SHOT19_SETTINGS });
    else if (activeShot === "shot20") setShot20({ ...DEFAULT_SHOT20_SETTINGS });
  };

  const exportActivePng = async (externalExporting: boolean) => {
    if (externalExporting || localExporting || activeShot === "library") return;
    if (activeShot === "shot1") return onExportShot1Png();
    setLocalExporting(true);
    try {
      if (isShot21To26(activeShot) && (await s21To26.exportPng(activeShot))) return;
      if (isShot27To32(activeShot) && (await s27To32.exportPng(activeShot))) return;
      if (isShot33To40(activeShot) && (await s33To40.exportPng(activeShot))) return;
      if (isShot41To50(activeShot) && (await s41To50.exportPng(activeShot))) return;
      if (activeShot === "shot0") await shot0Ref.current?.exportPng("shot0-intro-broll.png");
      else if (activeShot === "shot2") await shot2Ref.current?.exportPng(`shot2-${shot2.cutMode}.png`);
      else if (activeShot === "shot3") await shot3Ref.current?.exportPng(`shot3-kitchen-${shot3.phaseMode}.png`);
      else if (activeShot === "shot4") await shot4Ref.current?.exportPng(`shot4-square-${shot4.phaseMode}.png`);
      else if (activeShot === "shot5") await shot5Ref.current?.exportPng(`shot5-archive-${shot5.phaseMode}.png`);
      else if (activeShot === "shot6") await shot6Ref.current?.exportPng(`shot6-snow-${shot6.phaseMode}.png`);
      else if (activeShot === "shot7") await shot7Ref.current?.exportPng(`shot7-wall-${shot7.phaseMode}.png`);
      else if (activeShot === "shot8") await shot8Ref.current?.exportPng(`shot8-bowls-${shot8.phaseMode}.png`);
      else if (activeShot === "shot9") await shot9Ref.current?.exportPng(`shot9-arena-${shot9.phaseMode}.png`);
      else if (activeShot === "shot10") await shot10Ref.current?.exportPng(`shot10-wake-${shot10.phaseMode}.png`);
      else if (activeShot === "shot11") await shot11Ref.current?.exportPng(`shot11-hearth-${shot11.phaseMode}.png`);
      else if (activeShot === "shot12") await shot12Ref.current?.exportPng(`shot12-mine-${shot12.phaseMode}.png`);
      else if (activeShot === "shot16") await shot16Ref.current?.exportPng(`shot16-covey-${shot16.phaseMode}.png`);
      else if (activeShot === "shot17") await shot17Ref.current?.exportPng(`shot17-street-${shot17.phaseMode}.png`);
      else if (activeShot === "shot18") await shot18Ref.current?.exportPng(`shot18-drusilla-${shot18.phaseMode}.png`);
      else if (activeShot === "shot19") await shot19Ref.current?.exportPng(`shot19-reaping-${shot19.phaseMode}.png`);
      else if (activeShot === "shot20") await shot20Ref.current?.exportPng(`shot20-boys-${shot20.phaseMode}.png`);
    } finally {
      setLocalExporting(false);
    }
  };

  const exportActiveSvg = () => {
    if (isShot21To26(activeShot) && s21To26.exportSvg(activeShot)) return;
    if (isShot27To32(activeShot) && s27To32.exportSvg(activeShot)) return;
    if (isShot33To40(activeShot) && s33To40.exportSvg(activeShot)) return;
    if (isShot41To50(activeShot) && s41To50.exportSvg(activeShot)) return;
    if (activeShot === "shot0") shot0Ref.current?.exportSvg("shot0-intro-broll.svg");
    else if (activeShot === "shot1") onExportShot1Svg();
    else if (activeShot === "shot2") shot2Ref.current?.exportSvg(`shot2-${shot2.cutMode}.svg`);
    else if (activeShot === "shot3") shot3Ref.current?.exportSvg(`shot3-kitchen-${shot3.phaseMode}.svg`);
    else if (activeShot === "shot4") shot4Ref.current?.exportSvg(`shot4-square-${shot4.phaseMode}.svg`);
    else if (activeShot === "shot5") shot5Ref.current?.exportSvg(`shot5-archive-${shot5.phaseMode}.svg`);
    else if (activeShot === "shot6") shot6Ref.current?.exportSvg(`shot6-snow-${shot6.phaseMode}.svg`);
    else if (activeShot === "shot7") shot7Ref.current?.exportSvg(`shot7-wall-${shot7.phaseMode}.svg`);
    else if (activeShot === "shot8") shot8Ref.current?.exportSvg(`shot8-bowls-${shot8.phaseMode}.svg`);
    else if (activeShot === "shot9") shot9Ref.current?.exportSvg(`shot9-arena-${shot9.phaseMode}.svg`);
    else if (activeShot === "shot10") shot10Ref.current?.exportSvg(`shot10-wake-${shot10.phaseMode}.svg`);
    else if (activeShot === "shot11") shot11Ref.current?.exportSvg(`shot11-hearth-${shot11.phaseMode}.svg`);
    else if (activeShot === "shot12") shot12Ref.current?.exportSvg(`shot12-mine-${shot12.phaseMode}.svg`);
    else if (activeShot === "shot16") shot16Ref.current?.exportSvg(`shot16-covey-${shot16.phaseMode}.svg`);
    else if (activeShot === "shot17") shot17Ref.current?.exportSvg(`shot17-street-${shot17.phaseMode}.svg`);
    else if (activeShot === "shot18") shot18Ref.current?.exportSvg(`shot18-drusilla-${shot18.phaseMode}.svg`);
    else if (activeShot === "shot19") shot19Ref.current?.exportSvg(`shot19-reaping-${shot19.phaseMode}.svg`);
    else if (activeShot === "shot20") shot20Ref.current?.exportSvg(`shot20-boys-${shot20.phaseMode}.svg`);
  };

  const toggleAllCaptions = (next: boolean) => {
    onUpdateHaymitch({ showCaptions: next });
    setShot2((p) => ({ ...p, showCaptions: next }));
    setShot3((p) => ({ ...p, showCaptions: next }));
    setShot4((p) => ({ ...p, showCaptions: next }));
    setShot5((p) => ({ ...p, showCaptions: next }));
    setShot6((p) => ({ ...p, showCaptions: next }));
    setShot7((p) => ({ ...p, showCaptions: next }));
    setShot8((p) => ({ ...p, showCaptions: next }));
    setShot9((p) => ({ ...p, showCaptions: next }));
    setShot10((p) => ({ ...p, showCaptions: next }));
    setShot11((p) => ({ ...p, showCaptions: next }));
    setShot12((p) => ({ ...p, showCaptions: next }));
    setShot16((p) => ({ ...p, showCaptions: next }));
    setShot17((p) => ({ ...p, showCaptions: next }));
    setShot18((p) => ({ ...p, showCaptions: next }));
    setShot19((p) => ({ ...p, showCaptions: next }));
    setShot20((p) => ({ ...p, showCaptions: next }));
    s21To26.toggleCaptions(next);
    s27To32.toggleCaptions(next);
    s33To40.toggleCaptions(next);
    s41To50.toggleCaptions(next);
  };

  return {
    shot2, setShot2,
    shot3, setShot3,
    shot4, setShot4,
    shot5, setShot5,
    shot6, setShot6,
    shot7, setShot7,
    shot8, setShot8,
    shot9, setShot9,
    shot10, setShot10,
    shot11, setShot11,
    shot12, setShot12,
    shot16, setShot16,
    shot17, setShot17,
    shot18, setShot18,
    shot19, setShot19,
    shot20, setShot20,
    shot0Playing, shot0Tick, shot0ResetKey,
    shot0Ref, shot2Ref, shot3Ref, shot4Ref, shot5Ref, shot6Ref, shot7Ref, shot8Ref, shot9Ref, shot10Ref, shot11Ref, shot12Ref, shot16Ref, shot17Ref, shot18Ref, shot19Ref, shot20Ref,
    localExporting,
    isPlaying,
    activateShotForReel,
    toggleActivePlay,
    resetActiveShot,
    exportActivePng,
    exportActiveSvg,
    toggleAllCaptions,
    s21To26,
    s27To32,
    s33To40,
    s41To50,
  };
}
