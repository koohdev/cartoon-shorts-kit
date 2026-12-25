import React from "react";
import { type HaymitchShot1Settings } from "../logic/haymitchShot1State";
import { type Shot2Settings } from "../logic/sotrShot2State";
import { type Shot3Settings } from "../logic/sotrShot3State";
import { type Shot4Settings } from "../logic/sotrShot4State";
import { type Shot5Settings } from "../logic/sotrShot5State";
import { type Shot6Settings } from "../logic/sotrShot6State";
import { type Shot7Settings } from "../logic/sotrShot7State";
import { type Shot8Settings } from "../logic/sotrShot8State";
import { type Shot9Settings } from "../logic/sotrShot9State";
import { type Shot10Settings } from "../logic/sotrShot10State";
import { type Shot11Settings } from "../logic/sotrShot11State";
import { type Shot12Settings } from "../logic/sotrShot12State";
import { type Shot16Settings } from "../logic/sotrShot16State";
import { type Shot17Settings } from "../logic/sotrShot17State";
import { type Shot18Settings } from "../logic/sotrShot18State";
import { type Shot19Settings } from "../logic/sotrShot19State";
import { type Shot20Settings } from "../logic/sotrShot20State";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import { HaymitchDockPanels } from "./HaymitchDockPanels";
import { SotrShot2Dock } from "./SotrShot2Dock";
import { SotrShot3Dock } from "./SotrShot3Dock";
import { SotrShot4Dock } from "./SotrShot4Dock";
import { SotrShot5Dock } from "./SotrShot5Dock";
import { SotrShot6Dock } from "./SotrShot6Dock";
import { SotrShot7Dock } from "./SotrShot7Dock";
import { SotrShot8Dock } from "./SotrShot8Dock";
import { SotrShot9Dock } from "./SotrShot9Dock";
import { SotrShot10Dock } from "./SotrShot10Dock";
import { SotrShot11Dock } from "./SotrShot11Dock";
import { SotrShot12Dock } from "./SotrShot12Dock";
import { SotrShot13Dock } from "./SotrShot13Dock";
import { SotrShot14Dock } from "./SotrShot14Dock";
import { SotrShot15Dock } from "./SotrShot15Dock";
import { SotrShot16Dock } from "./SotrShot16Dock";
import { SotrShot17Dock } from "./SotrShot17Dock";
import { SotrShot18Dock } from "./SotrShot18Dock";
import { SotrShot19Dock } from "./SotrShot19Dock";
import { SotrShot20Dock } from "./SotrShot20Dock";
import { SotrShotDockSwitch21To26 } from "./SotrShotDockSwitch21To26";
import { SotrShotDockSwitch27To32 } from "./SotrShotDockSwitch27To32";
import { SotrShotDockSwitch33To40 } from "./SotrShotDockSwitch33To40";
import { SotrShotDockSwitch41To50 } from "./SotrShotDockSwitch41To50";
import { SotrShotDockSwitch55To60 } from "./SotrShotDockSwitch55To60";
import { SotrShotDockSwitch61To66 } from "./SotrShotDockSwitch61To66";
import { SotrShotDockSwitch67To82 } from "./SotrShotDockSwitch67To82";
import { type SotrShot14Bundle } from "./useSotrShot14State";
import { type SotrShot13Bundle } from "./useSotrShot13State";
import { type SotrShot15Bundle } from "./useSotrShot15State";
import { type SotrShot21To26Bundle } from "./useSotrShot21To26States";
import { type SotrShot27To32Bundle } from "./useSotrShot27To32States";
import { type SotrShot33To40Bundle } from "./useSotrShot33To40States";
import { type SotrShot41To50Bundle } from "./useSotrShot41To50States";
import { type SotrShot55To60Bundle } from "./useSotrShot55To60States";
import { type SotrShot61To66Bundle } from "./useSotrShot61To66States";
import { type SotrShot67To82Bundle } from "./useSotrShot67To82States";

interface SotrShotDockSwitchProps {
  activeShot: SotrShotTag;
  activeTab: "shot" | "layers";
  haymitch: HaymitchShot1Settings;
  shot2: Shot2Settings;
  shot3: Shot3Settings;
  shot4: Shot4Settings;
  shot5: Shot5Settings;
  shot6: Shot6Settings;
  shot7: Shot7Settings;
  shot8: Shot8Settings;
  shot9: Shot9Settings;
  shot10: Shot10Settings;
  shot11: Shot11Settings;
  shot12: Shot12Settings;
  shot16: Shot16Settings;
  shot17: Shot17Settings;
  shot18: Shot18Settings;
  shot19: Shot19Settings;
  shot20: Shot20Settings;
  onUpdateHaymitch: (patch: Partial<HaymitchShot1Settings>) => void;
  setShot2: React.Dispatch<React.SetStateAction<Shot2Settings>>;
  setShot3: React.Dispatch<React.SetStateAction<Shot3Settings>>;
  setShot4: React.Dispatch<React.SetStateAction<Shot4Settings>>;
  setShot5: React.Dispatch<React.SetStateAction<Shot5Settings>>;
  setShot6: React.Dispatch<React.SetStateAction<Shot6Settings>>;
  setShot7: React.Dispatch<React.SetStateAction<Shot7Settings>>;
  setShot8: React.Dispatch<React.SetStateAction<Shot8Settings>>;
  setShot9: React.Dispatch<React.SetStateAction<Shot9Settings>>;
  setShot10: React.Dispatch<React.SetStateAction<Shot10Settings>>;
  setShot11: React.Dispatch<React.SetStateAction<Shot11Settings>>;
  setShot12: React.Dispatch<React.SetStateAction<Shot12Settings>>;
  setShot16: React.Dispatch<React.SetStateAction<Shot16Settings>>;
  setShot17: React.Dispatch<React.SetStateAction<Shot17Settings>>;
  setShot18: React.Dispatch<React.SetStateAction<Shot18Settings>>;
  setShot19: React.Dispatch<React.SetStateAction<Shot19Settings>>;
  setShot20: React.Dispatch<React.SetStateAction<Shot20Settings>>;
  s14: SotrShot14Bundle;
  s13: SotrShot13Bundle;
  s15: SotrShot15Bundle;
  s21To26: SotrShot21To26Bundle;
  s27To32: SotrShot27To32Bundle;
  s33To40: SotrShot33To40Bundle;
  s41To50: SotrShot41To50Bundle;
  s55To60: SotrShot55To60Bundle;
  s61To66: SotrShot61To66Bundle;
  s67To82: SotrShot67To82Bundle;
}

/**
 * Cleanly switches the bottom control dock panel for Shots 1–8.
 * Extracted to keep SotrStudioPage.tsx compact and strictly under 24 KB.
 */
export const SotrShotDockSwitch: React.FC<SotrShotDockSwitchProps> = ({
  activeShot,
  activeTab,
  haymitch,
  shot2,
  shot3,
  shot4,
  shot5,
  shot6,
  shot7,
  shot8,
  shot9,
  shot10,
  shot11,
  shot12,
  shot16,
  shot17,
  shot18,
  shot19,
  shot20,
  onUpdateHaymitch,
  setShot2,
  setShot3,
  setShot4,
  setShot5,
  setShot6,
  setShot7,
  setShot8,
  setShot9,
  setShot10,
  setShot11,
  setShot12,
  setShot16,
  setShot17,
  setShot18,
  setShot19,
  setShot20,
  s14,
  s13,
  s15,
  s21To26,
  s27To32,
  s33To40,
  s41To50,
  s55To60,
  s61To66,
  s67To82,
}) => {
  switch (activeShot) {
    case "shot1":
      return (
        <HaymitchDockPanels
          tab={activeTab}
          haymitch={haymitch}
          onUpdateHaymitch={onUpdateHaymitch}
        />
      );
    case "shot2":
      return <SotrShot2Dock tab={activeTab} settings={shot2} onUpdate={(p) => setShot2((prev) => ({ ...prev, ...p }))} />;
    case "shot3":
      return <SotrShot3Dock tab={activeTab} settings={shot3} onUpdate={(p) => setShot3((prev) => ({ ...prev, ...p }))} />;
    case "shot4":
      return <SotrShot4Dock tab={activeTab} settings={shot4} onUpdate={(p) => setShot4((prev) => ({ ...prev, ...p }))} />;
    case "shot5":
      return <SotrShot5Dock tab={activeTab} settings={shot5} onUpdate={(p) => setShot5((prev) => ({ ...prev, ...p }))} />;
    case "shot6":
      return <SotrShot6Dock tab={activeTab} settings={shot6} onUpdate={(p) => setShot6((prev) => ({ ...prev, ...p }))} />;
    case "shot7":
      return <SotrShot7Dock tab={activeTab} settings={shot7} onUpdate={(p) => setShot7((prev) => ({ ...prev, ...p }))} />;
    case "shot8":
      return <SotrShot8Dock tab={activeTab} settings={shot8} onUpdate={(p) => setShot8((prev) => ({ ...prev, ...p }))} />;
    case "shot9":
      return <SotrShot9Dock tab={activeTab} settings={shot9} onUpdate={(p) => setShot9((prev) => ({ ...prev, ...p }))} />;
    case "shot10":
      return <SotrShot10Dock tab={activeTab} settings={shot10} onUpdate={(p) => setShot10((prev) => ({ ...prev, ...p }))} />;
    case "shot11":
      return <SotrShot11Dock tab={activeTab} settings={shot11} onUpdate={(p) => setShot11((prev) => ({ ...prev, ...p }))} />;
    case "shot12":
      return <SotrShot12Dock tab={activeTab} settings={shot12} onUpdate={(p) => setShot12((prev) => ({ ...prev, ...p }))} />;
    case "shot13":
      return <SotrShot13Dock tab={activeTab} settings={s13.shot13} onUpdate={(p) => s13.setShot13((prev) => ({ ...prev, ...p }))} />;
    case "shot14":
      return <SotrShot14Dock tab={activeTab} settings={s14.shot14} onUpdate={(p) => s14.setShot14((prev) => ({ ...prev, ...p }))} />;
    case "shot15":
      return <SotrShot15Dock tab={activeTab} settings={s15.shot15} onUpdate={(p) => s15.setShot15((prev) => ({ ...prev, ...p }))} />;
    case "shot16":
      return <SotrShot16Dock tab={activeTab} settings={shot16} onUpdate={(p) => setShot16((prev) => ({ ...prev, ...p }))} />;
    case "shot17":
      return <SotrShot17Dock tab={activeTab} settings={shot17} onUpdate={(p) => setShot17((prev) => ({ ...prev, ...p }))} />;
    case "shot18":
      return <SotrShot18Dock settings={shot18} onUpdate={(p) => setShot18((prev) => ({ ...prev, ...p }))} />;
    case "shot19":
      return <SotrShot19Dock settings={shot19} onUpdate={(p) => setShot19((prev) => ({ ...prev, ...p }))} />;
    case "shot20":
      return <SotrShot20Dock settings={shot20} onUpdate={(p) => setShot20((prev) => ({ ...prev, ...p }))} />;
    default:
      return (
        <>
          <SotrShotDockSwitch21To26 activeShot={activeShot} bundle={s21To26} />
          <SotrShotDockSwitch27To32 activeShot={activeShot} bundle={s27To32} />
          <SotrShotDockSwitch33To40 activeShot={activeShot} bundle={s33To40} />
          <SotrShotDockSwitch41To50 activeShot={activeShot} bundle={s41To50} />
          <SotrShotDockSwitch55To60 activeShot={activeShot} bundle={s55To60} />
          <SotrShotDockSwitch61To66 activeShot={activeShot} bundle={s61To66} />
          <SotrShotDockSwitch67To82 activeShot={activeShot} bundle={s67To82} />
        </>
      );
  }
};
