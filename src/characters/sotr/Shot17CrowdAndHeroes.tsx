import React from "react";
import { type Shot17FrameState } from "../../logic/sotrShot17State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { DISTRICT_12_NPC_DEFS } from "./sotrDistrictNpcs";
import { YOUNG_HAYMITCH_HOME_RIG_DEF } from "./sotrShot10Cast";
import { LENORE_DOVE_RIG_DEF } from "./sotrShot16Cast";
import { PatchworkSkirtOverlay } from "./Shot16BandAndNeighbors";
import { SHOT17_CROWD_SPECS, type StreetCitizenSpec } from "./sotrShot17Cast";
import { GumdropBagProp, WickerBasketProp, WovenClothSatchelProp } from "./props/Shot17StreetProps";

interface Shot17CrowdAndHeroesProps {
  idPrefix: string;
  frame: Shot17FrameState;
  showHeroes: boolean;
  showCrowd: boolean;
  showForegroundPassers: boolean;
  silhouetteMode: boolean;
}

/**
 * Memoized studio-native `CharacterRig` walker — EVERY single District 12 crowd member
 * uses our real `CharacterRig` with capsule arms, attached hands, boots, coats, and hair
 * (ZERO boxy trapezoids, ZERO shadow blobs!).
 */
const RigCitizenWalker: React.FC<{
  c: StreetCitizenSpec;
  idPrefix: string;
  silhouetteMode: boolean;
  bobY: number;
}> = React.memo(({ c, idPrefix, silhouetteMode, bobY }) => {
  const def = DISTRICT_12_NPC_DEFS[c.id % DISTRICT_12_NPC_DEFS.length];
  const hScale = c.isChild ? 0.78 : 1.0;
  const s = c.scale * hScale;

  return (
    <g transform={`translate(${c.x.toFixed(1)}, ${(c.y + bobY).toFixed(1)})`}>
      <ellipse cx="0" cy={(-bobY + 2).toFixed(1)} rx={16 * s} ry={3.8 * s} fill="#121114" opacity="0.46" />
      <CharacterRig
        characterId="beetee"
        definitionOverride={def}
        pose="center"
        side={c.facing === 1 ? "right" : "left"}
        facingOverride={c.facing}
        x={0}
        y={0}
        scale={s}
        animate={false}
        hearthGlow={false}
        silhouetteMode={silhouetteMode}
        idPrefix={`${idPrefix}-cit-${c.id}`}
        frameOverride={{
          ...NEUTRAL_CUTOUT_FRAME,
          mouthShape: "closed",
          eyeState: "neutral",
          armPose: "down",
          handSwap: "mitten",
          leftArmAngleDelta: 8,
          rightArmAngleDelta: -8,
        }}
      />
      {c.hasBag && !silhouetteMode && c.depthBand !== "far" && (
        <g transform={`translate(${(c.facing * 12 * s).toFixed(1)}, ${(-22 * s).toFixed(1)}) scale(${(s * 0.72).toFixed(2)})`}>
          <rect x="-4" y="0" width="9" height="10" rx="1.8" fill="#5C4836" stroke="#1E1610" strokeWidth="1" />
        </g>
      )}
    </g>
  );
});

RigCitizenWalker.displayName = "RigCitizenWalker";

/**
 * Layer 3 (50+ real `CharacterRig` District 12 families streaming toward Scene 4's Justice Building),
 * Layer 2 (Haymitch & Lenore Dove softly smiling, hands meeting cleanly around colorful gumdrop bag),
 * Layer 1 (2 real `CharacterRig` foreground passersby carrying woven cloth satchel & wicker basket).
 */
export const Shot17CrowdAndHeroes: React.FC<Shot17CrowdAndHeroesProps> = ({
  idPrefix,
  frame,
  showHeroes,
  showCrowd,
  showForegroundPassers,
  silhouetteMode,
}) => {
  // Select crisp well-spaced subsets for optimal 60fps SVG performance while keeping rich density
  const farCrowd = SHOT17_CROWD_SPECS.filter((c) => c.depthBand === "far").filter((_, i) => i % 2 === 0);
  const midCrowd = SHOT17_CROWD_SPECS.filter((c) => c.depthBand === "mid");
  const nearCrowd = SHOT17_CROWD_SPECS.filter((c) => c.depthBand === "near");

  // Intimate close spacing so Haymitch's right hand & Lenore Dove's left hand clearly cradle the gumdrop bag
  const haymitchX = 313;
  const lenoreX = 373;
  const heroY = 316 + frame.heroesWalkBobY;
  const midX = (haymitchX + lenoreX) * 0.5;

  return (
    <g>
      {showCrowd && (
        <g>
          {farCrowd.map((c) => (
            <RigCitizenWalker
              key={c.id}
              c={c}
              idPrefix={idPrefix}
              silhouetteMode={silhouetteMode}
              bobY={-Math.abs(Math.sin(frame.crowdMarchPhase + c.phaseOffset)) * c.walkAmp * 0.8}
            />
          ))}
          {midCrowd.map((c) => (
            <RigCitizenWalker
              key={c.id}
              c={c}
              idPrefix={idPrefix}
              silhouetteMode={silhouetteMode}
              bobY={-Math.abs(Math.sin(frame.crowdMarchPhase + c.phaseOffset)) * c.walkAmp}
            />
          ))}
        </g>
      )}

      {/* ==================== LAYER 2: HAYMITCH & LENORE DOVE (GUMDROP HANDOFF) ==================== */}
      {showHeroes && (
        <g>
          <ellipse cx={haymitchX} cy={320} rx="25" ry="5.5" fill="#121012" opacity="0.54" />
          <ellipse cx={lenoreX} cy={320} rx="26" ry="5.5" fill="#121012" opacity="0.54" />

          {/* Young Haymitch smiling tenderly, reaching across with gumdrops */}
          <g transform={`translate(${haymitchX}, ${heroY.toFixed(1)})`}>
            <CharacterRig
              characterId="beetee"
              definitionOverride={YOUNG_HAYMITCH_HOME_RIG_DEF}
              pose="center"
              side="right"
              facingOverride={1}
              x={0}
              y={0}
              scale={1.04}
              animate={false}
              hearthGlow={false}
              silhouetteMode={silhouetteMode}
              idPrefix={`${idPrefix}-haymitch`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: 3.0,
                headTiltDeg: 5.5,
                mouthShape: "closed",
                eyeState: frame.heroesBlinkClosed ? "squint" : "neutral",
                armPose: "down",
                handSwap: "open",
                leftArmAngleDelta: 10,
                rightArmAngleDelta: frame.haymitchArmReach - 8,
              }}
            />
            {!silhouetteMode && (
              <path
                d="M-3.5,-78.5 Q1,-75 5.5,-78.5"
                fill="none"
                stroke="#4D2A1C"
                strokeWidth="1.25"
                strokeLinecap="round"
                transform="rotate(5.5 0 -78)"
                opacity="0.86"
              />
            )}
          </g>

          {/* Lenore Dove in heirloom patchwork dress smiling softly, hands cradling bag */}
          <g transform={`translate(${lenoreX}, ${heroY.toFixed(1)})`}>
            <CharacterRig
              characterId="katniss"
              definitionOverride={LENORE_DOVE_RIG_DEF}
              pose="center"
              side="left"
              facingOverride={-1}
              x={0}
              y={0}
              scale={1.02}
              animate={false}
              hearthGlow={false}
              silhouetteMode={silhouetteMode}
              idPrefix={`${idPrefix}-lenore`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: -3.0,
                headTiltDeg: -5.0,
                mouthShape: "closed",
                eyeState: frame.heroesBlinkClosed ? "squint" : "neutral",
                armPose: "down",
                handSwap: "open",
                leftArmAngleDelta: frame.lenoreArmReach + 8,
                rightArmAngleDelta: -10,
              }}
            />
            {!silhouetteMode && (
              <>
                <PatchworkSkirtOverlay swayDeg={Math.sin(frame.crowdMarchPhase) * 2.0} scale={1.02} />
                <path
                  d="M-5.5,-77 Q-1,-73.6 3.5,-77"
                  fill="none"
                  stroke="#4D2A1C"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  transform="rotate(-5 0 -77)"
                  opacity="0.86"
                />
              </>
            )}
          </g>

          {/* Animated kraft paper bag of colorful gumdrops locked directly at meeting palms */}
          <g
            transform={`translate(${(midX + frame.bagOffsetX * 0.72).toFixed(1)}, ${(heroY + frame.bagOffsetY - 4).toFixed(1)})`}
          >
            <GumdropBagProp
              idPrefix={`${idPrefix}-gd`}
              scale={frame.bagScale * 1.15}
              tiltDeg={-6 + frame.handoffProgress * 12}
            />
          </g>
        </g>
      )}

      {/* Near Crowd band: real CharacterRig families flanking left & right street curbs */}
      {showCrowd && (
        <g>
          {nearCrowd.map((c) => (
            <RigCitizenWalker
              key={c.id}
              c={c}
              idPrefix={idPrefix}
              silhouetteMode={silhouetteMode}
              bobY={-Math.abs(Math.sin(frame.crowdMarchPhase + c.phaseOffset)) * c.walkAmp}
            />
          ))}
        </g>
      )}

      {/* ==================== LAYER 1: REAL `CharacterRig` FOREGROUND PASSERSBY (NO SHADOW BLOBS!) ==================== */}
      {showForegroundPassers && (
        <g pointerEvents="none">
          {/* Left close passing Seam miner using full CharacterRig + woven cloth satchel */}
          <g transform={`translate(${frame.passerLeftX.toFixed(1)}, ${(396 + frame.heroesWalkBobY * 0.8).toFixed(1)})`}>
            <CharacterRig
              characterId="beetee"
              definitionOverride={DISTRICT_12_NPC_DEFS[0]}
              pose="center"
              side="right"
              facingOverride={1}
              x={0}
              y={0}
              scale={1.48}
              animate={false}
              hearthGlow={false}
              silhouetteMode={silhouetteMode}
              idPrefix={`${idPrefix}-fg-l`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                mouthShape: "closed",
                eyeState: "neutral",
                armPose: "down",
                handSwap: "mitten",
                leftArmAngleDelta: 12,
                rightArmAngleDelta: -14,
              }}
            />
            {!silhouetteMode && (
              <g transform="translate(14, -56)">
                <WovenClothSatchelProp scale={1.32} />
              </g>
            )}
          </g>

          {/* Right close passing Seam woman using full CharacterRig + wicker market basket */}
          <g transform={`translate(${frame.passerRightX.toFixed(1)}, ${(402 - frame.heroesWalkBobY * 0.65).toFixed(1)})`}>
            <CharacterRig
              characterId="beetee"
              definitionOverride={DISTRICT_12_NPC_DEFS[1]}
              pose="center"
              side="left"
              facingOverride={-1}
              x={0}
              y={0}
              scale={1.46}
              animate={false}
              hearthGlow={false}
              silhouetteMode={silhouetteMode}
              idPrefix={`${idPrefix}-fg-r`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                mouthShape: "closed",
                eyeState: "neutral",
                armPose: "down",
                handSwap: "open",
                leftArmAngleDelta: 14,
                rightArmAngleDelta: -12,
              }}
            />
            {!silhouetteMode && (
              <g transform="translate(-32, -46)">
                <WickerBasketProp scale={1.26} />
              </g>
            )}
          </g>
        </g>
      )}
    </g>
  );
};
