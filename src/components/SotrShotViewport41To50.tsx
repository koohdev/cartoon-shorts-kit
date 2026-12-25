import React from "react";
import {
  HaymitchShot41Stage, HaymitchShot42Stage, HaymitchShot43Stage, HaymitchShot44Stage, HaymitchShot45Stage,
} from "../characters/sotr/HaymitchShot41To45Stages";
import {
  HaymitchShot46Stage, HaymitchShot47Stage, HaymitchShot48Stage, HaymitchShot49Stage, HaymitchShot50Stage,
} from "../characters/sotr/HaymitchShot46To50Stages";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import { type SotrShot41To50Bundle } from "./useSotrShot41To50States";

interface Props {
  activeShot: SotrShotTag;
  bundle: SotrShot41To50Bundle;
  silhouetteMode: boolean;
  grainEnabled: boolean;
  grainIntensity: number;
}

export const SotrShotViewport41To50: React.FC<Props> = ({ activeShot, bundle: b, silhouetteMode, grainEnabled, grainIntensity }) => {
  const c = { silhouetteMode, grainEnabled, grainIntensity, className: "h-full w-full" };
  if (activeShot === "shot41") return <HaymitchShot41Stage ref={b.r41} settings={b.shot41} idPrefix="haymitch-shot41" {...c} />;
  if (activeShot === "shot42") return <HaymitchShot42Stage ref={b.r42} settings={b.shot42} idPrefix="haymitch-shot42" {...c} />;
  if (activeShot === "shot43") return <HaymitchShot43Stage ref={b.r43} settings={b.shot43} idPrefix="haymitch-shot43" {...c} />;
  if (activeShot === "shot44") return <HaymitchShot44Stage ref={b.r44} settings={b.shot44} idPrefix="haymitch-shot44" {...c} />;
  if (activeShot === "shot45") return <HaymitchShot45Stage ref={b.r45} settings={b.shot45} idPrefix="haymitch-shot45" {...c} />;
  if (activeShot === "shot46") return <HaymitchShot46Stage ref={b.r46} settings={b.shot46} idPrefix="haymitch-shot46" {...c} />;
  if (activeShot === "shot47") return <HaymitchShot47Stage ref={b.r47} settings={b.shot47} idPrefix="haymitch-shot47" {...c} />;
  if (activeShot === "shot48") return <HaymitchShot48Stage ref={b.r48} settings={b.shot48} idPrefix="haymitch-shot48" {...c} />;
  if (activeShot === "shot49") return <HaymitchShot49Stage ref={b.r49} settings={b.shot49} idPrefix="haymitch-shot49" {...c} />;
  if (activeShot === "shot50") return <HaymitchShot50Stage ref={b.r50} settings={b.shot50} idPrefix="haymitch-shot50" {...c} />;
  return null;
};
