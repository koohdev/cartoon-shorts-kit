import React from "react";
import { type Shot24FrameState } from "../../logic/sotrShot24State";
import { groundedWalkCycle } from "../../logic/sotrWalkCycle";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { DISTRICT_12_NPC_DEFS } from "./sotrDistrictNpcs";
import { LENORE_DOVE_RIG_DEF } from "./sotrShot16Cast";
import { PatchworkSkirtOverlay } from "./Shot16BandAndNeighbors";
import { WOODBINE_CHANCE_RIG_DEF } from "./sotrShot20Cast";
import { WOODBINE_MOTHER_RIG_DEF } from "./sotrShot23Cast";
import { PeacekeeperGuard } from "./Shot8PeacekeepersStage";
import {
  MudPuddleRipplesProp,
  PeacekeeperRiotShieldProp,
  SnappedHempRopeProp,
  WoodenBarricadeProp,
} from "./props/Shot21To26Props";

interface Shot24ScrambleLayerProps {
  idPrefix: string;
  frame: Shot24FrameState;
  showHeroes: boolean;
  showCrowd: boolean;
  showPeacekeepers: boolean;
  showBarricades: boolean;
}

const SURGING_CROWD: readonly { x: number; y: number; scale: number; defIdx: number; side: "left" | "right" }[] = [
  { x: 48, y: 280, scale: 0.78, defIdx: 0, side: "right" },
  { x: 108, y: 278, scale: 0.76, defIdx: 2, side: "right" },
  { x: 168, y: 279, scale: 0.77, defIdx: 4, side: "right" },
  { x: 526, y: 278, scale: 0.75, defIdx: 1, side: "left" },
  { x: 586, y: 278, scale: 0.77, defIdx: 3, side: "left" },
  { x: 642, y: 280, scale: 0.79, defIdx: 5, side: "left" },
];

export const Shot24ScrambleLayer: React.FC<Shot24ScrambleLayerProps> = ({
  idPrefix,
  frame,
  showHeroes,
  showCrowd,
  showPeacekeepers,
  showBarricades,
}) => {
  const lenoreStride = groundedWalkCycle.sample(frame.lenoreStridePhase, frame.lenoreRunWeight, 11, 4.8, 28, 1.8);
  const crowdLean = Math.sin(frame.localTimeSec * 4.2);

  return (
    <g>
      {/* Surging shouting District 12 crowd with planted feet (no vertical jumping) */}
      {showCrowd && (
        <g data-testid="shot24-crowd">
          {SURGING_CROWD.map((c, idx) => (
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
                  leftArmAngleDelta: (c.side === "right" ? -18 : -28) + crowdLean * 3.5,
                  rightArmAngleDelta: (c.side === "right" ? 28 : 18) - crowdLean * 3.5,
                  bodyTiltDeg: (c.side === "right" ? 5 : -5) + crowdLean * 1.8,
                }}
              />
            </g>
          ))}
        </g>
      )}

      {/* Grounded wooden barricades standing firmly in front of the crowd's legs */}
      {showBarricades && (
        <g>
          <WoodenBarricadeProp x={110} y={248} width={156} tiltDeg={0.8} />
          <WoodenBarricadeProp x={582} y={248} width={156} tiltDeg={-0.8} />
        </g>
      )}

      {/* Persistent broken hemp rope posts matching Shot 23 */}
      <SnappedHempRopeProp leftX={-20} rightX={436} y={248} swingDeg={6} gapWidth={84} />

      {/* Exact same mud puddle matching Shot 23 */}
      <MudPuddleRipplesProp x={348} y={314} rx={104} ry={20} ripplePhase={frame.localTimeSec * 0.85} />

      {/* EXACT SAME 4 Peacekeepers as Shot 23 (2 foreground pushing/grabbing + 2 flanking with shields) */}
      {showPeacekeepers && (
        <g data-testid="shot24-peacekeepers">
          {/* Shield guards flanking behind holding the crowd back */}
          {[562, 620].map((sx, idx) => (
            <g key={sx} transform={`translate(${sx}, 292)`}>
              <PeacekeeperGuard
                idPrefix={`${idPrefix}-pk-sh-${idx}`}
                x={0}
                y={0}
                scale={0.84}
                side="left"
                hideRifle
              />
              <PeacekeeperRiotShieldProp x={-10} y={-24} scale={0.74} tiltDeg={idx === 0 ? 2 : -2} />
            </g>
          ))}
          {/* Foreground lead pair marching in with grounded steps */}
          {[448, 512].map((px, idx) => {
            const pkStride = groundedWalkCycle.sample(
              frame.guardStridePhase + idx * Math.PI * 0.6,
              frame.guardWalkWeight,
              7,
              3.2,
              14,
              1.0
            );
            return (
              <g key={px} transform={`translate(${(px - frame.guardPushX * (idx === 0 ? 0.65 : 0.45)).toFixed(1)}, ${306 + idx * 6})`}>
                <PeacekeeperGuard
                  idPrefix={`${idPrefix}-pk-${idx}`}
                  x={0}
                  y={0}
                  scale={1.0 + idx * 0.04}
                  side="left"
                  rifleShiftDeg={idx === 0 ? -24 : -16}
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

      {/* Continuous heroes: Woodbine collapsed, mother kneeling right beside him, Lenore running in cleanly beside mother */}
      {showHeroes && (
        <g data-testid="shot24-heroes">
          {/* Fallen Woodbine in exact same puddle position as Shot 23 */}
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
              idPrefix={`${idPrefix}-wb`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                eyeState: "squint",
                mouthShape: "closed",
                leftArmAngleDelta: -22,
                rightArmAngleDelta: 20,
              }}
            />
          </g>

          {/* Woodbine's mother staying right beside his shoulders (clean gap from Lenore) */}
          <g transform={`translate(${(312 + frame.motherShiftX * 0.5).toFixed(1)}, 312)`}>
            <ellipse cx="0" cy="4" rx="24" ry="6" fill="#100C09" opacity="0.48" />
            <CharacterRig
              characterId="katniss"
              definitionOverride={WOODBINE_MOTHER_RIG_DEF}
              pose="center"
              side="right"
              x={0}
              y={0}
              scale={0.96}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-mother`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                eyeState: "wide",
                mouthShape: "ooh",
                handSwap: "open",
                bodyTiltDeg: 14,
                leftArmAngleDelta: -36,
                rightArmAngleDelta: -24,
                bodyBounceY: 10,
              }}
            />
          </g>

          {/* Lenore Dove running in with grounded stride, then planting feet cleanly beside mother */}
          <g transform={`translate(${(frame.lenoreX - 18).toFixed(1)}, ${(frame.lenoreY - 2).toFixed(1)})`}>
            <ellipse cx="0" cy="4" rx="26" ry="6.5" fill="#100C09" opacity="0.52" />
            <g transform={`rotate(${(frame.lenoreRunWeight > 0.2 ? 8 : -7 - frame.pullPhase * 2.2).toFixed(1)})`}>
              <CharacterRig
                characterId="katniss"
                definitionOverride={LENORE_DOVE_RIG_DEF}
                pose="center"
                side="right"
                x={0}
                y={0}
                scale={1.04}
                animate={false}
                hearthGlow={false}
                idPrefix={`${idPrefix}-lenore`}
                frameOverride={{
                  ...NEUTRAL_CUTOUT_FRAME,
                  eyeState: "angry",
                  mouthShape: "open",
                  armPose: "down",
                  handSwap: "open",
                  bodyTiltDeg: 0,
                  headTiltDeg: 4,
                  leftArmAngleDelta: Number((lenoreStride.leftArmAngleDelta * frame.lenoreRunWeight + (1 - frame.lenoreRunWeight) * (-40 - frame.pullPhase * 5)).toFixed(1)),
                  rightArmAngleDelta: Number((lenoreStride.rightArmAngleDelta * frame.lenoreRunWeight + (1 - frame.lenoreRunWeight) * (-32 - frame.pullPhase * 5)).toFixed(1)),
                  leftFootX: frame.lenoreRunWeight > 0.05 ? lenoreStride.leftFootX : -8,
                  rightFootX: frame.lenoreRunWeight > 0.05 ? lenoreStride.rightFootX : 10,
                  leftFootY: frame.lenoreRunWeight > 0.05 ? lenoreStride.leftFootY : 0,
                  rightFootY: frame.lenoreRunWeight > 0.05 ? lenoreStride.rightFootY : 0,
                  bodyBounceY: frame.lenoreRunWeight > 0.05 ? lenoreStride.bodyBounceY : 2,
                }}
              />
              {/* Heirloom colorful Covey patchwork skirt anchored flush on Lenore's hips */}
              <g transform="translate(0, -20)">
                <PatchworkSkirtOverlay swayDeg={frame.skirtSwayDeg * 0.6} scale={1.02} />
              </g>
            </g>
          </g>
        </g>
      )}
    </g>
  );
};
