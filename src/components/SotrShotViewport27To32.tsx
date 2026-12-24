import React from "react";
import { HaymitchShot27Stage } from "../characters/sotr/HaymitchShot27Stage";
import { HaymitchShot28Stage } from "../characters/sotr/HaymitchShot28Stage";
import { HaymitchShot29Stage } from "../characters/sotr/HaymitchShot29Stage";
import { HaymitchShot30Stage } from "../characters/sotr/HaymitchShot30Stage";
import { HaymitchShot31Stage } from "../characters/sotr/HaymitchShot31Stage";
import { HaymitchShot32Stage } from "../characters/sotr/HaymitchShot32Stage";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import { type SotrShot27To32Bundle } from "./useSotrShot27To32States";

interface SotrShotViewport27To32Props {
  activeShot: SotrShotTag;
  bundle: SotrShot27To32Bundle;
  silhouetteMode: boolean;
  grainEnabled: boolean;
  grainIntensity: number;
}

export const SotrShotViewport27To32: React.FC<SotrShotViewport27To32Props> = ({
  activeShot, bundle: b, silhouetteMode, grainEnabled, grainIntensity,
}) => {
  const common = { silhouetteMode, grainEnabled, grainIntensity, className: "h-full w-full" };
  if (activeShot === "shot27") return <HaymitchShot27Stage ref={b.shot27Ref} {...b.shot27} animate={b.shot27.playing} idPrefix="haymitch-shot27" {...common} />;
  if (activeShot === "shot28") return <HaymitchShot28Stage ref={b.shot28Ref} {...b.shot28} animate={b.shot28.playing} idPrefix="haymitch-shot28" {...common} />;
  if (activeShot === "shot29") return <HaymitchShot29Stage ref={b.shot29Ref} {...b.shot29} animate={b.shot29.playing} idPrefix="haymitch-shot29" {...common} />;
  if (activeShot === "shot30") return <HaymitchShot30Stage ref={b.shot30Ref} {...b.shot30} animate={b.shot30.playing} idPrefix="haymitch-shot30" {...common} />;
  if (activeShot === "shot31") return <HaymitchShot31Stage ref={b.shot31Ref} {...b.shot31} animate={b.shot31.playing} idPrefix="haymitch-shot31" {...common} />;
  if (activeShot === "shot32") return <HaymitchShot32Stage ref={b.shot32Ref} {...b.shot32} animate={b.shot32.playing} idPrefix="haymitch-shot32" {...common} />;
  return null;
};
