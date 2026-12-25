import React from "react";
import {
  HaymitchShot67Stage, HaymitchShot68Stage, HaymitchShot69Stage, HaymitchShot70Stage,
  HaymitchShot71Stage, HaymitchShot72Stage, HaymitchShot73Stage, HaymitchShot74Stage,
} from "../characters/sotr/HaymitchShot67To74Stages";
import {
  HaymitchShot75Stage, HaymitchShot76Stage, HaymitchShot77Stage, HaymitchShot78Stage,
  HaymitchShot79Stage, HaymitchShot80Stage, HaymitchShot81Stage, HaymitchShot82Stage,
} from "../characters/sotr/HaymitchShot75To82Stages";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import { type SotrShot67To82Bundle } from "./useSotrShot67To82States";

interface Props {
  activeShot: SotrShotTag;
  bundle: SotrShot67To82Bundle;
  silhouetteMode: boolean;
  grainEnabled: boolean;
  grainIntensity: number;
}

export const SotrShotViewport67To82: React.FC<Props> = ({ activeShot, bundle: b, silhouetteMode, grainEnabled, grainIntensity }) => {
  const c = { silhouetteMode, grainEnabled, grainIntensity, className: "h-full w-full" };
  if (activeShot === "shot67") return <HaymitchShot67Stage ref={b.r67} settings={b.shot67} idPrefix="haymitch-shot67" {...c} />;
  if (activeShot === "shot68") return <HaymitchShot68Stage ref={b.r68} settings={b.shot68} idPrefix="haymitch-shot68" {...c} />;
  if (activeShot === "shot69") return <HaymitchShot69Stage ref={b.r69} settings={b.shot69} idPrefix="haymitch-shot69" {...c} />;
  if (activeShot === "shot70") return <HaymitchShot70Stage ref={b.r70} settings={b.shot70} idPrefix="haymitch-shot70" {...c} />;
  if (activeShot === "shot71") return <HaymitchShot71Stage ref={b.r71} settings={b.shot71} idPrefix="haymitch-shot71" {...c} />;
  if (activeShot === "shot72") return <HaymitchShot72Stage ref={b.r72} settings={b.shot72} idPrefix="haymitch-shot72" {...c} />;
  if (activeShot === "shot73") return <HaymitchShot73Stage ref={b.r73} settings={b.shot73} idPrefix="haymitch-shot73" {...c} />;
  if (activeShot === "shot74") return <HaymitchShot74Stage ref={b.r74} settings={b.shot74} idPrefix="haymitch-shot74" {...c} />;
  if (activeShot === "shot75") return <HaymitchShot75Stage ref={b.r75} settings={b.shot75} idPrefix="haymitch-shot75" {...c} />;
  if (activeShot === "shot76") return <HaymitchShot76Stage ref={b.r76} settings={b.shot76} idPrefix="haymitch-shot76" {...c} />;
  if (activeShot === "shot77") return <HaymitchShot77Stage ref={b.r77} settings={b.shot77} idPrefix="haymitch-shot77" {...c} />;
  if (activeShot === "shot78") return <HaymitchShot78Stage ref={b.r78} settings={b.shot78} idPrefix="haymitch-shot78" {...c} />;
  if (activeShot === "shot79") return <HaymitchShot79Stage ref={b.r79} settings={b.shot79} idPrefix="haymitch-shot79" {...c} />;
  if (activeShot === "shot80") return <HaymitchShot80Stage ref={b.r80} settings={b.shot80} idPrefix="haymitch-shot80" {...c} />;
  if (activeShot === "shot81") return <HaymitchShot81Stage ref={b.r81} settings={b.shot81} idPrefix="haymitch-shot81" {...c} />;
  if (activeShot === "shot82") return <HaymitchShot82Stage ref={b.r82} settings={b.shot82} idPrefix="haymitch-shot82" {...c} />;
  return null;
};
