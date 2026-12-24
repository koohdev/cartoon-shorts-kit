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
  onUpdateHaymitch: (patch: Partial<HaymitchShot1Settings>) => void;
  setShot2: React.Dispatch<React.SetStateAction<Shot2Settings>>;
  setShot3: React.Dispatch<React.SetStateAction<Shot3Settings>>;
  setShot4: React.Dispatch<React.SetStateAction<Shot4Settings>>;
  setShot5: React.Dispatch<React.SetStateAction<Shot5Settings>>;
  setShot6: React.Dispatch<React.SetStateAction<Shot6Settings>>;
  setShot7: React.Dispatch<React.SetStateAction<Shot7Settings>>;
  setShot8: React.Dispatch<React.SetStateAction<Shot8Settings>>;
  setShot9: React.Dispatch<React.SetStateAction<Shot9Settings>>;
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
  onUpdateHaymitch,
  setShot2,
  setShot3,
  setShot4,
  setShot5,
  setShot6,
  setShot7,
  setShot8,
  setShot9,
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
  }
};
