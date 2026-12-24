import React from "react";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import { SotrShot27Dock } from "./SotrShot27Dock";
import { SotrShot28Dock } from "./SotrShot28Dock";
import { SotrShot29Dock } from "./SotrShot29Dock";
import { SotrShot30Dock } from "./SotrShot30Dock";
import { SotrShot31Dock } from "./SotrShot31Dock";
import { SotrShot32Dock } from "./SotrShot32Dock";
import { type SotrShot27To32Bundle } from "./useSotrShot27To32States";

interface SotrShotDockSwitch27To32Props {
  activeShot: SotrShotTag;
  bundle: SotrShot27To32Bundle;
}

export const SotrShotDockSwitch27To32: React.FC<SotrShotDockSwitch27To32Props> = ({ activeShot, bundle: b }) => {
  switch (activeShot) {
    case "shot27": return <SotrShot27Dock settings={b.shot27} onUpdate={(p) => b.setShot27((prev) => ({ ...prev, ...p }))} />;
    case "shot28": return <SotrShot28Dock settings={b.shot28} onUpdate={(p) => b.setShot28((prev) => ({ ...prev, ...p }))} />;
    case "shot29": return <SotrShot29Dock settings={b.shot29} onUpdate={(p) => b.setShot29((prev) => ({ ...prev, ...p }))} />;
    case "shot30": return <SotrShot30Dock settings={b.shot30} onUpdate={(p) => b.setShot30((prev) => ({ ...prev, ...p }))} />;
    case "shot31": return <SotrShot31Dock settings={b.shot31} onUpdate={(p) => b.setShot31((prev) => ({ ...prev, ...p }))} />;
    case "shot32": return <SotrShot32Dock settings={b.shot32} onUpdate={(p) => b.setShot32((prev) => ({ ...prev, ...p }))} />;
    default: return null;
  }
};
