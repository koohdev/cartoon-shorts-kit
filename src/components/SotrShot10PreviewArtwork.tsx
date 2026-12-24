import React from "react";
import { ChippedWashbasinProp } from "../characters/sotr/Shot10BedroomBackdrop";
import { DriedHerbBundleProp } from "../characters/sotr/Shot10ForegroundHerbs";
import {
  LacedLeatherBootsProp,
  PatchedQuiltBedProp,
} from "../characters/sotr/Shot10HaymitchAndBed";
import { DawnMinerActor, MetalLunchboxProp } from "../characters/sotr/Shot10SeamWindow";
import {
  SHOT10_DAWN_MINERS,
  YOUNG_HAYMITCH_HOME_RIG_DEF,
} from "../characters/sotr/sotrShot10Cast";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../characters/system";

/**
 * Isolated 240x180 Library preview artwork for all 6 registered Shot 10 assets.
 */
export function renderShot10PreviewArtwork(
  itemId: string,
  idPrefix: string
): React.ReactElement | null {
  switch (itemId) {
    case "sotr_haymitch_d12_home":
      return (
        <CharacterRig
          characterId="beetee"
          definitionOverride={YOUNG_HAYMITCH_HOME_RIG_DEF}
          pose="center"
          side="right"
          x={120}
          y={162}
          scale={1.2}
          animate={false}
          idPrefix={`${idPrefix}-hay10`}
          frameOverride={{
            ...NEUTRAL_CUTOUT_FRAME,
            armPose: "down",
            handSwap: "mitten",
            leftArmAngleDelta: -18,
            rightArmAngleDelta: 14,
            headTiltDeg: -3,
            eyeState: "open",
            mouthShape: "neutral",
          }}
        />
      );
    case "sotr_patched_quilt_bed":
      return (
        <g transform="translate(122, 108)">
          <PatchedQuiltBedProp idPrefix={`${idPrefix}-bed10`} quiltToss={0.55} scale={0.68} />
        </g>
      );
    case "sotr_laced_leather_boots":
      return (
        <g transform="translate(120, 108)">
          <LacedLeatherBootsProp
            idPrefix={`${idPrefix}-boots10`}
            laceTightness={0.72}
            yankPulse={0.25}
            scale={2.45}
          />
        </g>
      );
    case "sotr_chipped_washbasin":
      return (
        <g transform="translate(122, 104)">
          <ChippedWashbasinProp idPrefix={`${idPrefix}-basin10`} scale={2.15} />
        </g>
      );
    case "sotr_miner_lunchbox_npc":
      return (
        <g>
          <DawnMinerActor
            spec={{ ...SHOT10_DAWN_MINERS[0], scale: 1.05 }}
            idPrefix={`${idPrefix}-miner10`}
            x={94}
            y={158}
            walkPhase={0.18}
            facing={1}
            silhouetteMode={false}
          />
          <g transform="translate(178, 104)">
            <MetalLunchboxProp scale={2.25} tiltDeg={-5} />
          </g>
        </g>
      );
    case "sotr_dried_herbs_sunbeam":
      return (
        <g transform="translate(120, 90)">
          <polygon points="-120,-90 -24,-90 120,60 120,90 42,90 -120,-34" fill="#FFD98A" opacity="0.22" />
          <line x1="-112" y1="-58" x2="112" y2="-48" stroke="#8C6D46" strokeWidth="2.4" />
          <g transform="translate(-58, -56)">
            <DriedHerbBundleProp color="#586B44" accent="#9F7894" scale={1.35} swayDeg={-3} />
          </g>
          <g transform="translate(0, -53)">
            <DriedHerbBundleProp color="#6A7245" accent="#C79F56" scale={1.55} swayDeg={2} />
          </g>
          <g transform="translate(56, -50)">
            <DriedHerbBundleProp color="#4F6148" accent="#8F6A88" scale={1.28} swayDeg={-2} />
          </g>
          {[[-78, 28], [-22, 46], [28, 36], [72, 16], [-44, 14], [48, 54]].map(([mx, my], i) => (
            <circle key={i} cx={mx} cy={my} r={i % 2 === 0 ? 3.2 : 2.1} fill="#FFE9A8" opacity="0.85" />
          ))}
        </g>
      );
    default:
      return null;
  }
}
