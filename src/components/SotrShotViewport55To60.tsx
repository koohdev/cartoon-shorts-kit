import React from "react";
import {
  HaymitchShot55Stage,
  HaymitchShot56Stage,
  HaymitchShot57Stage,
  HaymitchShot58Stage,
  HaymitchShot59Stage,
  HaymitchShot60Stage,
} from "../characters/sotr/HaymitchShot55To60Stages";
import { HaymitchShot90Stage } from "../characters/sotr/HaymitchShot90Stage";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import { type SotrShot55To60Bundle } from "./useSotrShot55To60States";

interface Props {
  activeShot: SotrShotTag;
  bundle: SotrShot55To60Bundle;
  silhouetteMode: boolean;
  grainEnabled: boolean;
  grainIntensity: number;
}

export const SotrShotViewport55To60: React.FC<Props> = ({
  activeShot, bundle: b, silhouetteMode, grainEnabled, grainIntensity,
}) => {
  const c = { silhouetteMode, grainEnabled, grainIntensity, className: "h-full w-full" };
  if (activeShot === "shot55") return <HaymitchShot55Stage ref={b.r55} settings={b.shot55} idPrefix="haymitch-shot55" {...c} />;
  if (activeShot === "shot56") return <HaymitchShot56Stage ref={b.r56} settings={b.shot56} idPrefix="haymitch-shot56" {...c} />;
  if (activeShot === "shot57") return <HaymitchShot57Stage ref={b.r57} settings={b.shot57} idPrefix="haymitch-shot57" {...c} />;
  if (activeShot === "shot58") return <HaymitchShot58Stage ref={b.r58} settings={b.shot58} idPrefix="haymitch-shot58" {...c} />;
  if (activeShot === "shot59") return <HaymitchShot59Stage ref={b.r59} settings={b.shot59} idPrefix="haymitch-shot59" {...c} />;
  if (activeShot === "shot60") return <HaymitchShot60Stage ref={b.r60} settings={b.shot60} idPrefix="haymitch-shot60" {...c} />;
  if (activeShot === "shot90") return <HaymitchShot90Stage ref={b.r90} settings={b.shot90} idPrefix="haymitch-shot90" {...c} />;
  return null;
};
