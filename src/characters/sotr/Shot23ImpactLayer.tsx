import React from "react";
import { type Shot23FrameState } from "../../logic/sotrShot23State";
import { groundedWalkCycle } from "../../logic/sotrWalkCycle";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { DISTRICT_12_NPC_DEFS } from "./sotrDistrictNpcs";
import { WOODBINE_CHANCE_RIG_DEF } from "./sotrShot20Cast";
import { WOODBINE_MOTHER_RIG_DEF } from "./sotrShot23Cast";
import { PeacekeeperGuard } from "./Shot8PeacekeepersStage";
import { MudPuddleRipplesProp, MudSplashBurstProp, SnappedHempRopeProp } from "./props/Shot21To26Props";

interface Shot23ImpactLayerProps {
  idPrefix: string;
  frame: Shot23FrameState;
  showHeroes: boolean;
  showCrowd: boolean;
  showPeacekeepers: boolean;
  showMudAndRope: boolean;
}

const HORRIFIED_CROWD: readonly { x: number; y: number; scale: number; side: "left" | "right"; defIdx: number }[] = [
  { x: 56, y: 280, scale: 0.78, side: "right", defIdx: 1 },
  { x: 114, y: 276, scale: 0.76, side: "right", defIdx: 3 },
  { x: 174, y: 274, scale: 0.75, side: "right", defIdx: 5 },
  { x: 232, y: 272, scale: 0.73, side: "right", defIdx: 0 },
  { x: 556, y: 274, scale: 0.74, side: "left", defIdx: 2 },
  { x: 624, y: 278, scale: 0.76, side: "left", defIdx: 4 },
];

export const Shot23ImpactLayer: React.FC<Shot23ImpactLayerProps> = ({
  idPrefix,
  frame,
  showHeroes,
  showCrowd,
  showPeacekeepers,
  showMudAndRope,
}) => {
  const motherStride = groundedWalkCycle.sample(frame.motherStridePhase, frame.motherRunWeight, 11, 5, 28, 1.8);
  const crowdSway = Math.sin(frame.localTimeSec * 2.6);

  return (
    <g>
      {/* Horrified District 12 crowd with planted feet (no vertical jumping/bouncing) */}
      {showCrowd && (
        <g data-testid="shot23-crowd">
          {HORRIFIED_CROWD.map((c, i) => (
            <g key={i} transform={`translate(${c.x}, ${c.y})`}>
              <ellipse cx="0" cy="2" rx={17 * c.scale} ry={4.5 * c.scale} fill="#100C09" opacity="0.45" />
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
                idPrefix={`${idPrefix}-c-${i}`}
                frameOverride={{
                  ...NEUTRAL_CUTOUT_FRAME,
                  eyeState: "wide",
                  mouthShape: "ooh",
                  armPose: "down",
                  leftArmAngleDelta: -20 + crowdSway * (i % 2 === 0 ? 3 : -2),
                  rightArmAngleDelta: 20 - crowdSway * (i % 2 === 0 ? 2 : -3),
                  bodyTiltDeg: (i < 4 ? -3 : 3) + crowdSway * 1.4,
                }}
              />
            </g>
          ))}
        </g>
      )}

      {/* Broken rope barrier behind the street impact */}
      {showMudAndRope && (
        <SnappedHempRopeProp leftX={-20} rightX={436} y={248} swingDeg={9} gapWidth={84} />
      )}

      {/* Squad of EXACTLY 4 white-armored Peacekeepers marching forward with grounded steps */}
      {showPeacekeepers && (
        <g data-testid="shot23-peacekeepers">
          {[478, 534, 590, 644].map((px, idx) => {
            const pkStride = groundedWalkCycle.sample(
              frame.pkStridePhase + idx * Math.PI * 0.5,
              frame.pkWalkWeight,
              7.5,
              3.5,
              14,
              1.0
            );
            return (
              <g key={px} transform={`translate(${(px - frame.pkAdvanceX).toFixed(1)}, ${290 + (idx % 2) * 8})`}>
                <PeacekeeperGuard
                  idPrefix={`${idPrefix}-pk-${idx}`}
                  x={0}
                  y={0}
                  scale={0.86 + (idx % 2) * 0.04}
                  side="left"
                  rifleShiftDeg={-16}
                  frameOverride={{
                    leftFootX: pkStride.leftFootX,
                    rightFootX: pkStride.rightFootX,
                    leftFootY: pkStride.leftFootY,
                    rightFootY: pkStride.rightFootY,
                    bodyBounceY: pkStride.bodyBounceY,
                  }}
                />
              </g>
            );
          })}
        </g>
      )}

      {/* Mud puddle & expanding ripples beneath fallen Woodbine */}
      {showMudAndRope && (
        <g>
          <MudPuddleRipplesProp x={348} y={316} rx={96} ry={19} ripplePhase={frame.ripplePhase} />
          <MudSplashBurstProp x={378} y={322} scale={0.92} intensity={frame.splashIntensity * 0.8} />
        </g>
      )}

      {/* Fallen Woodbine Chance (tasteful, non-graphic) & mother running then kneeling beside him */}
      {showHeroes && (
        <g data-testid="shot23-heroes">
          <g transform="translate(356, 316) rotate(82) scale(0.90)">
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
              idPrefix={`${idPrefix}-woodbine-down`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                eyeState: "squint",
                mouthShape: "closed",
                armPose: "down",
                leftArmAngleDelta: -18,
                rightArmAngleDelta: 24,
              }}
            />
          </g>

          <g transform={`translate(${frame.motherX.toFixed(1)}, ${(frame.motherY + frame.sobbingShakeY).toFixed(1)})`}>
            <ellipse cx="0" cy="4" rx="25" ry="6.5" fill="#100C09" opacity="0.52" />
            <CharacterRig
              characterId="katniss"
              definitionOverride={WOODBINE_MOTHER_RIG_DEF}
              pose="center"
              side="right"
              x={0}
              y={0}
              scale={1.0}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-mother`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                eyeState: "wide",
                mouthShape: "open",
                armPose: "down",
                handSwap: "open",
                bodyTiltDeg: 10 + frame.motherKneelT * 10,
                headTiltDeg: 6 + frame.motherKneelT * 6,
                leftArmAngleDelta: motherStride.leftArmAngleDelta * frame.motherRunWeight - frame.motherKneelT * 38,
                rightArmAngleDelta: motherStride.rightArmAngleDelta * frame.motherRunWeight - frame.motherKneelT * 46,
                leftFootX: motherStride.leftFootX,
                rightFootX: motherStride.rightFootX,
                leftFootY: motherStride.leftFootY,
                rightFootY: motherStride.rightFootY,
                bodyBounceY: motherStride.bodyBounceY + frame.motherKneelT * 10,
              }}
            />
            {frame.motherKneelT > 0.25 && (
              <circle cx="8" cy={-54 + frame.motherKneelT * 10} r="1.5" fill="#C9E6FF" opacity="0.85" />
            )}
          </g>
        </g>
      )}
    </g>
  );
};
