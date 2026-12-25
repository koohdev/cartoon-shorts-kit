import React from "react";
import {
  HaymitchShot61Stage,
  HaymitchShot62Stage,
  HaymitchShot63Stage,
  HaymitchShot64Stage,
  HaymitchShot65Stage,
  HaymitchShot66Stage,
} from "../characters/sotr/HaymitchShot61To66Stages";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import { type SotrShot61To66Bundle } from "./useSotrShot61To66States";

interface Props {
  activeShot: SotrShotTag;
  bundle: SotrShot61To66Bundle;
  silhouetteMode: boolean;
  grainEnabled: boolean;
  grainIntensity: number;
}

export const SotrShotViewport61To66: React.FC<Props> = ({
  activeShot,
  bundle: b,
  silhouetteMode,
  grainEnabled,
  grainIntensity,
}) => {
  const c = { silhouetteMode, grainEnabled, grainIntensity, className: "h-full w-full" };
  if (activeShot === "shot61") return <HaymitchShot61Stage ref={b.r61} settings={b.shot61} idPrefix="haymitch-shot61" {...c} />;
  if (activeShot === "shot62") return <HaymitchShot62Stage ref={b.r62} settings={b.shot62} idPrefix="haymitch-shot62" {...c} />;
  if (activeShot === "shot63") return <HaymitchShot63Stage ref={b.r63} settings={b.shot63} idPrefix="haymitch-shot63" {...c} />;
  if (activeShot === "shot64") return <HaymitchShot64Stage ref={b.r64} settings={b.shot64} idPrefix="haymitch-shot64" {...c} />;
  if (activeShot === "shot65") return <HaymitchShot65Stage ref={b.r65} settings={b.shot65} idPrefix="haymitch-shot65" {...c} />;
  if (activeShot === "shot66") return <HaymitchShot66Stage ref={b.r66} settings={b.shot66} idPrefix="haymitch-shot66" {...c} />;
  return null;
};
