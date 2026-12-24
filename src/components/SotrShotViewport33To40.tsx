import React from "react";
import { HaymitchShot33Stage } from "../characters/sotr/HaymitchShot33Stage";
import { HaymitchShot34Stage } from "../characters/sotr/HaymitchShot34Stage";
import { HaymitchShot35Stage } from "../characters/sotr/HaymitchShot35Stage";
import { HaymitchShot36Stage } from "../characters/sotr/HaymitchShot36Stage";
import { HaymitchShot37Stage } from "../characters/sotr/HaymitchShot37Stage";
import { HaymitchShot38Stage } from "../characters/sotr/HaymitchShot38Stage";
import { HaymitchShot39Stage } from "../characters/sotr/HaymitchShot39Stage";
import { HaymitchShot40Stage } from "../characters/sotr/HaymitchShot40Stage";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import { type SotrShot33To40Bundle } from "./useSotrShot33To40States";

interface SotrShotViewport33To40Props {
  activeShot: SotrShotTag;
  bundle: SotrShot33To40Bundle;
  silhouetteMode: boolean;
  grainEnabled: boolean;
  grainIntensity: number;
}

export const SotrShotViewport33To40: React.FC<SotrShotViewport33To40Props> = ({
  activeShot, bundle: b, silhouetteMode, grainEnabled, grainIntensity,
}) => {
  const common = { silhouetteMode, grainEnabled, grainIntensity, className: "h-full w-full" };
  if (activeShot === "shot33") return <HaymitchShot33Stage ref={b.shot33Ref} {...b.shot33} animate={b.shot33.playing} idPrefix="haymitch-shot33" {...common} />;
  if (activeShot === "shot34") return <HaymitchShot34Stage ref={b.shot34Ref} {...b.shot34} animate={b.shot34.playing} idPrefix="haymitch-shot34" {...common} />;
  if (activeShot === "shot35") return <HaymitchShot35Stage ref={b.shot35Ref} {...b.shot35} animate={b.shot35.playing} idPrefix="haymitch-shot35" {...common} />;
  if (activeShot === "shot36") return <HaymitchShot36Stage ref={b.shot36Ref} {...b.shot36} animate={b.shot36.playing} idPrefix="haymitch-shot36" {...common} />;
  if (activeShot === "shot37") return <HaymitchShot37Stage ref={b.shot37Ref} {...b.shot37} animate={b.shot37.playing} idPrefix="haymitch-shot37" {...common} />;
  if (activeShot === "shot38") return <HaymitchShot38Stage ref={b.shot38Ref} {...b.shot38} animate={b.shot38.playing} idPrefix="haymitch-shot38" {...common} />;
  if (activeShot === "shot39") return <HaymitchShot39Stage ref={b.shot39Ref} {...b.shot39} animate={b.shot39.playing} idPrefix="haymitch-shot39" {...common} />;
  if (activeShot === "shot40") return <HaymitchShot40Stage ref={b.shot40Ref} {...b.shot40} animate={b.shot40.playing} idPrefix="haymitch-shot40" {...common} />;
  return null;
};
