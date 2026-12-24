import React from "react";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import {
  SotrShot33Dock, SotrShot34Dock, SotrShot35Dock, SotrShot36Dock,
  SotrShot37Dock, SotrShot38Dock, SotrShot39Dock, SotrShot40Dock,
} from "./SotrShot33To40Docks";
import { type SotrShot33To40Bundle } from "./useSotrShot33To40States";

interface SotrShotDockSwitch33To40Props {
  activeShot: SotrShotTag;
  bundle: SotrShot33To40Bundle;
}

export const SotrShotDockSwitch33To40: React.FC<SotrShotDockSwitch33To40Props> = ({ activeShot, bundle: b }) => {
  switch (activeShot) {
    case "shot33": return <SotrShot33Dock settings={b.shot33} onUpdate={(p) => b.setShot33((prev) => ({ ...prev, ...p }))} />;
    case "shot34": return <SotrShot34Dock settings={b.shot34} onUpdate={(p) => b.setShot34((prev) => ({ ...prev, ...p }))} />;
    case "shot35": return <SotrShot35Dock settings={b.shot35} onUpdate={(p) => b.setShot35((prev) => ({ ...prev, ...p }))} />;
    case "shot36": return <SotrShot36Dock settings={b.shot36} onUpdate={(p) => b.setShot36((prev) => ({ ...prev, ...p }))} />;
    case "shot37": return <SotrShot37Dock settings={b.shot37} onUpdate={(p) => b.setShot37((prev) => ({ ...prev, ...p }))} />;
    case "shot38": return <SotrShot38Dock settings={b.shot38} onUpdate={(p) => b.setShot38((prev) => ({ ...prev, ...p }))} />;
    case "shot39": return <SotrShot39Dock settings={b.shot39} onUpdate={(p) => b.setShot39((prev) => ({ ...prev, ...p }))} />;
    case "shot40": return <SotrShot40Dock settings={b.shot40} onUpdate={(p) => b.setShot40((prev) => ({ ...prev, ...p }))} />;
    default: return null;
  }
};
