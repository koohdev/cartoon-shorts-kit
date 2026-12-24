import React from "react";
import { HaymitchShot21Stage } from "../characters/sotr/HaymitchShot21Stage";
import { HaymitchShot22Stage } from "../characters/sotr/HaymitchShot22Stage";
import { HaymitchShot23Stage } from "../characters/sotr/HaymitchShot23Stage";
import { HaymitchShot24Stage } from "../characters/sotr/HaymitchShot24Stage";
import { HaymitchShot25Stage } from "../characters/sotr/HaymitchShot25Stage";
import { HaymitchShot26Stage } from "../characters/sotr/HaymitchShot26Stage";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import { type SotrShot21To26Bundle } from "./useSotrShot21To26States";

interface SotrShotViewport21To26Props {
  activeShot: SotrShotTag;
  bundle: SotrShot21To26Bundle;
  silhouetteMode: boolean;
  grainEnabled: boolean;
  grainIntensity: number;
}

/**
 * Renders active stage for Shots 21–26 so SotrShotViewport.tsx stays below 24 KB.
 */
export const SotrShotViewport21To26: React.FC<SotrShotViewport21To26Props> = ({
  activeShot,
  bundle: b,
  silhouetteMode,
  grainEnabled,
  grainIntensity,
}) => {
  const common = {
    silhouetteMode,
    grainEnabled,
    grainIntensity,
    className: "h-full w-full",
  };

  if (activeShot === "shot21") {
    return (
      <HaymitchShot21Stage
        ref={b.shot21Ref}
        {...b.shot21}
        animate={b.shot21.playing}
        idPrefix="haymitch-shot21"
        {...common}
      />
    );
  }
  if (activeShot === "shot22") {
    return (
      <HaymitchShot22Stage
        ref={b.shot22Ref}
        {...b.shot22}
        animate={b.shot22.playing}
        idPrefix="haymitch-shot22"
        {...common}
      />
    );
  }
  if (activeShot === "shot23") {
    return (
      <HaymitchShot23Stage
        ref={b.shot23Ref}
        {...b.shot23}
        animate={b.shot23.playing}
        idPrefix="haymitch-shot23"
        {...common}
      />
    );
  }
  if (activeShot === "shot24") {
    return (
      <HaymitchShot24Stage
        ref={b.shot24Ref}
        {...b.shot24}
        animate={b.shot24.playing}
        idPrefix="haymitch-shot24"
        {...common}
      />
    );
  }
  if (activeShot === "shot25") {
    return (
      <HaymitchShot25Stage
        ref={b.shot25Ref}
        {...b.shot25}
        animate={b.shot25.playing}
        idPrefix="haymitch-shot25"
        {...common}
      />
    );
  }
  if (activeShot === "shot26") {
    return (
      <HaymitchShot26Stage
        ref={b.shot26Ref}
        {...b.shot26}
        animate={b.shot26.playing}
        idPrefix="haymitch-shot26"
        {...common}
      />
    );
  }
  return null;
};
