import React from "react";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import { SotrShot21Dock } from "./SotrShot21Dock";
import { SotrShot22Dock } from "./SotrShot22Dock";
import { SotrShot23Dock } from "./SotrShot23Dock";
import { SotrShot24Dock } from "./SotrShot24Dock";
import { SotrShot25Dock } from "./SotrShot25Dock";
import { SotrShot26Dock } from "./SotrShot26Dock";
import { type SotrShot21To26Bundle } from "./useSotrShot21To26States";

interface SotrShotDockSwitch21To26Props {
  activeShot: SotrShotTag;
  bundle: SotrShot21To26Bundle;
}

export const SotrShotDockSwitch21To26: React.FC<SotrShotDockSwitch21To26Props> = ({
  activeShot,
  bundle: b,
}) => {
  switch (activeShot) {
    case "shot21":
      return <SotrShot21Dock settings={b.shot21} onUpdate={(p) => b.setShot21((prev) => ({ ...prev, ...p }))} />;
    case "shot22":
      return <SotrShot22Dock settings={b.shot22} onUpdate={(p) => b.setShot22((prev) => ({ ...prev, ...p }))} />;
    case "shot23":
      return <SotrShot23Dock settings={b.shot23} onUpdate={(p) => b.setShot23((prev) => ({ ...prev, ...p }))} />;
    case "shot24":
      return <SotrShot24Dock settings={b.shot24} onUpdate={(p) => b.setShot24((prev) => ({ ...prev, ...p }))} />;
    case "shot25":
      return <SotrShot25Dock settings={b.shot25} onUpdate={(p) => b.setShot25((prev) => ({ ...prev, ...p }))} />;
    case "shot26":
      return <SotrShot26Dock settings={b.shot26} onUpdate={(p) => b.setShot26((prev) => ({ ...prev, ...p }))} />;
    default:
      return null;
  }
};
