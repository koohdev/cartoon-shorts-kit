import React from "react";
import { type Shot26FrameState } from "../../logic/sotrShot26State";
import { groundedWalkCycle } from "../../logic/sotrWalkCycle";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { DISTRICT_12_NPC_DEFS } from "./sotrDistrictNpcs";
import { YOUNG_HAYMITCH_HOME_RIG_DEF } from "./sotrShot10Cast";
import {
  COVEY_COUSIN_A_RIG_DEF,
  COVEY_COUSIN_B_RIG_DEF,
  LENORE_DOVE_RIG_DEF,
} from "./sotrShot16Cast";
import { WOODBINE_CHANCE_RIG_DEF } from "./sotrShot20Cast";
import { WOODBINE_MOTHER_RIG_DEF } from "./sotrShot23Cast";
import { PatchworkSkirtOverlay } from "./Shot16BandAndNeighbors";
import { PeacekeeperGuard } from "./Shot8PeacekeepersStage";
import {
  MudPuddleRipplesProp,
  MudSplashBurstProp,
  PeacekeeperRiotShieldProp,
  SnappedHempRopeProp,
  SteelBatonProp,
  WoodenBarricadeProp,
} from "./props/Shot21To26Props";

interface Shot26PinLayerProps {
  idPrefix: string;
  frame: Shot26FrameState;
  showHaymitchAndGuards: boolean;
  showLenoreAndCousins: boolean;
  showCrowdAndShields: boolean;
  showMudFx: boolean;
}

const ANGRY_CROWD: readonly { x: number; y: number; scale: number; defIdx: number; side: "left" | "right" }[] = [
  { x: 48, y: 280, scale: 0.78, defIdx: 0, side: "right" },
  { x: 108, y: 278, scale: 0.76, defIdx: 2, side: "right" },
  { x: 544, y: 278, scale: 0.75, defIdx: 3, side: "left" },
  { x: 604, y: 278, scale: 0.77, defIdx: 5, side: "left" },
  { x: 652, y: 280, scale: 0.78, defIdx: 1, side: "left" },
];

export const Shot26PinLayer: React.FC<Shot26PinLayerProps> = ({
  idPrefix,
  frame,
  showHaymitchAndGuards,
  showLenoreAndCousins,
  showCrowdAndShields,
  showMudFx,
}) => {
  const crowdLean = Math.sin(frame.localTimeSec * 4.4);
  const leftPkStride = groundedWalkCycle.sample(frame.guardStridePhase, frame.guardWalkWeight, 7.5, 3.2, 12, 0.9);
  const rightPkStride = groundedWalkCycle.sample(frame.guardStridePhase + Math.PI, frame.guardWalkWeight, 7.5, 3.2, 12, 0.9);

  return (
    <g>
      {/* Chaotic shouting District 12 crowd planted firmly behind wooden barricades */}
      {showCrowdAndShields && (
        <g data-testid="shot26-crowd-shields">
          {ANGRY_CROWD.map((c, idx) => (
            <g key={idx} transform={`translate(${c.x}, ${c.y})`}>
              <ellipse cx="0" cy="2" rx={17 * c.scale} ry={4.5 * c.scale} fill="#100C09" opacity="0.44" />
              <CharacterRig
                characterId="beetee"
                definitionOverride={DISTRICT_12_NPC_DEFS[c.defIdx % DISTRICT_12_NPC_DEFS.length]}
                pose="center"
                side={c.side}
                x={0}
                y={0}
                scale={c.scale}
                animate={false}
                hearthGlow={false}
                idPrefix={`${idPrefix}-c-${idx}`}
                frameOverride={{
                  ...NEUTRAL_CUTOUT_FRAME,
                  eyeState: "angry",
                  mouthShape: idx % 2 === 0 ? "open" : "ooh",
                  armPose: "down",
                  leftArmAngleDelta: (c.side === "right" ? -16 : -26) + crowdLean * 3,
                  rightArmAngleDelta: (c.side === "right" ? 26 : 16) - crowdLean * 3,
                  bodyTiltDeg: (c.side === "right" ? 4 : -4) + crowdLean * 1.6,
                }}
              />
            </g>
          ))}
        </g>
      )}

      {/* Continuous wooden barricades & snapped rope posts from Shots 23–25 */}
      <WoodenBarricadeProp x={110} y={248} width={156} tiltDeg={0.8} />
      <WoodenBarricadeProp x={582} y={248} width={156} tiltDeg={-0.8} />
      <SnappedHempRopeProp leftX={-20} rightX={436} y={248} swingDeg={4} gapWidth={84} />

      {/* 4th Peacekeeper of the SAME 4-guard squad holding the riot shield against the right crowd */}
      {showCrowdAndShields && (
        <g data-testid="shot26-shield-guard" transform="translate(580, 294)">
          <PeacekeeperGuard
            idPrefix={`${idPrefix}-pk-shield`}
            x={0}
            y={0}
            scale={0.88}
            side="left"
            hideRifle
          />
          <PeacekeeperRiotShieldProp x={-12} y={-24} scale={0.78} tiltDeg={-2} />
        </g>
      )}

      {/* Woodbine & weeping mother kept softly continuous on the far left mud edge */}
      {showLenoreAndCousins && (
        <g opacity="0.94">
          <g transform="translate(96, 322) rotate(82) scale(0.72)">
            <CharacterRig
              characterId="beetee"
              definitionOverride={WOODBINE_CHANCE_RIG_DEF}
              pose="center"
              side="left"
              x={0}
              y={0}
              scale={1.0}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-wb`}
              frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "squint", mouthShape: "closed" }}
            />
          </g>
          <g transform="translate(56, 312)">
            <CharacterRig
              characterId="katniss"
              definitionOverride={WOODBINE_MOTHER_RIG_DEF}
              pose="center"
              side="right"
              x={0}
              y={0}
              scale={0.82}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-mother`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                eyeState: "wide",
                mouthShape: "ooh",
                bodyTiltDeg: 14,
                bodyBounceY: 12,
              }}
            />
          </g>
        </g>
      )}

      {/* Lenore Dove thrashing wildly held back by two Covey cousins */}
      {showLenoreAndCousins && (
        <g data-testid="shot26-lenore-cousins" transform="translate(216, 306)">
          <g transform="translate(-38, 0)">
            <CharacterRig
              characterId="beetee"
              definitionOverride={COVEY_COUSIN_A_RIG_DEF}
              pose="center"
              side="right"
              x={0}
              y={0}
              scale={0.84}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-cousin-a`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                eyeState: "wide",
                mouthShape: "open",
                bodyTiltDeg: -8,
                rightArmAngleDelta: -40,
              }}
            />
          </g>
          <g transform="translate(36, 2)">
            <CharacterRig
              characterId="beetee"
              definitionOverride={COVEY_COUSIN_B_RIG_DEF}
              pose="center"
              side="left"
              x={0}
              y={0}
              scale={0.84}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-cousin-b`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                eyeState: "wide",
                mouthShape: "open",
                bodyTiltDeg: 8,
                leftArmAngleDelta: 40,
              }}
            />
          </g>
          <g transform="translate(0, 2)">
            <CharacterRig
              characterId="katniss"
              definitionOverride={LENORE_DOVE_RIG_DEF}
              pose="center"
              side="right"
              x={0}
              y={0}
              scale={0.92}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-lenore`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                eyeState: "angry",
                mouthShape: "wide",
                armPose: "down",
                handSwap: "open",
                bodyTiltDeg: Number((4 + frame.lenoreThrashDeg * 0.35).toFixed(1)),
                leftArmAngleDelta: -36,
                rightArmAngleDelta: -46,
              }}
            />
            <g transform="translate(0, -18)">
              <PatchworkSkirtOverlay swayDeg={frame.lenoreThrashDeg * 0.55} scale={0.92} />
            </g>
          </g>
        </g>
      )}

      {/* Mud puddle under melee */}
      {showMudFx && (
        <MudPuddleRipplesProp x={428} y={316} rx={120} ry={20} ripplePhase={frame.localTimeSec * 1.1} />
      )}

      {/* Guards 1–3 of the EXACT SAME 4-guard squad flanking & pinning clearly visible Haymitch in the mud */}
      {showHaymitchAndGuards && (
        <g data-testid="shot26-melee">
          {/* Guard 2 behind Haymitch swinging steel baton cleanly overhead */}
          <g transform="translate(428, 286)">
            <PeacekeeperGuard
              idPrefix={`${idPrefix}-pk-mid`}
              x={0}
              y={0}
              scale={0.96}
              side="left"
              hideRifle
            />
            <SteelBatonProp x={-30} y={-58} rotDeg={frame.batonSwingDeg - 18} scale={1.1} />
          </g>

          {/* Guards 1 & 3 stepping inward cleanly flanking Haymitch without burying him */}
          <g transform={`translate(${(342 + frame.guardCloseT * 14).toFixed(1)}, 304)`}>
            <PeacekeeperGuard
              idPrefix={`${idPrefix}-pk-left`}
              x={0}
              y={0}
              scale={0.98}
              side="right"
              rifleShiftDeg={18}
              frameOverride={{
                leftFootX: leftPkStride.leftFootX,
                rightFootX: leftPkStride.rightFootX,
                leftFootY: leftPkStride.leftFootY,
                rightFootY: leftPkStride.rightFootY,
                bodyBounceY: leftPkStride.bodyBounceY,
              }}
            />
          </g>
          <g transform={`translate(${(512 - frame.guardCloseT * 14).toFixed(1)}, 306)`}>
            <PeacekeeperGuard
              idPrefix={`${idPrefix}-pk-right`}
              x={0}
              y={0}
              scale={0.98}
              side="left"
              rifleShiftDeg={-20}
              frameOverride={{
                leftFootX: rightPkStride.leftFootX,
                rightFootX: rightPkStride.rightFootX,
                leftFootY: rightPkStride.leftFootY,
                rightFootY: rightPkStride.rightFootY,
                bodyBounceY: rightPkStride.bodyBounceY,
              }}
            />
          </g>

          {/* Mud splash directly beneath Haymitch before him in draw order */}
          {showMudFx && (
            <g>
              <MudSplashBurstProp x={402} y={320} scale={0.96} intensity={frame.mudSplashIntensity * 0.78} />
              <MudSplashBurstProp x={464} y={318} scale={0.84} intensity={frame.mudSplashIntensity * 0.68} />
            </g>
          )}

          {/* Haymitch clearly readable in foreground forced down onto his knees in the puddle */}
          <g transform={`translate(428, ${(302 + frame.haymitchDropT * 8).toFixed(1)}) rotate(${(frame.haymitchDropT * 18).toFixed(1)})`}>
            <ellipse cx="0" cy="4" rx="28" ry="7" fill="#100C09" opacity="0.54" />
            <CharacterRig
              characterId="beetee"
              definitionOverride={YOUNG_HAYMITCH_HOME_RIG_DEF}
              pose="center"
              side="left"
              x={0}
              y={0}
              scale={1.06}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-haymitch`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                eyeState: "squint",
                mouthShape: "open",
                bodyTiltDeg: 10 + frame.haymitchDropT * 14,
                leftArmAngleDelta: -42,
                rightArmAngleDelta: 38,
                leftFootX: -10,
                rightFootX: 8,
                bodyBounceY: 4 + frame.haymitchDropT * 10,
              }}
            />
          </g>
        </g>
      )}
    </g>
  );
};
