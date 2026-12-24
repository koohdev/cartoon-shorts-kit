import React from "react";
import { type Shot25FrameState } from "../../logic/sotrShot25State";
import { groundedWalkCycle } from "../../logic/sotrWalkCycle";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { CAPITOL_NPC_DEFS } from "../system/npcRoster";
import { DISTRICT_12_NPC_DEFS } from "./sotrDistrictNpcs";
import { YOUNG_HAYMITCH_HOME_RIG_DEF } from "./sotrShot10Cast";
import { LENORE_DOVE_RIG_DEF } from "./sotrShot16Cast";
import { WOODBINE_CHANCE_RIG_DEF } from "./sotrShot20Cast";
import { WOODBINE_MOTHER_RIG_DEF } from "./sotrShot23Cast";
import { PatchworkSkirtOverlay } from "./Shot16BandAndNeighbors";
import { PeacekeeperGuard, PeacekeeperRifleProp } from "./Shot8PeacekeepersStage";
import {
  MudPuddleRipplesProp,
  MudSplashBurstProp,
  PeacekeeperRiotShieldProp,
  SnappedHempRopeProp,
  WoodenBarricadeProp,
} from "./props/Shot21To26Props";

interface Shot25ShieldLayerProps {
  idPrefix: string;
  frame: Shot25FrameState;
  showHeroes: boolean;
  showCrowd: boolean;
  showPeacekeepers: boolean;
  showGritFx: boolean;
}

const ROARING_CROWD: readonly { x: number; y: number; scale: number; defIdx: number; side: "left" | "right" }[] = [
  { x: 48, y: 280, scale: 0.78, defIdx: 1, side: "right" },
  { x: 108, y: 278, scale: 0.76, defIdx: 3, side: "right" },
  { x: 168, y: 279, scale: 0.77, defIdx: 5, side: "right" },
  { x: 526, y: 278, scale: 0.75, defIdx: 0, side: "left" },
  { x: 586, y: 278, scale: 0.77, defIdx: 2, side: "left" },
  { x: 642, y: 280, scale: 0.79, defIdx: 4, side: "left" },
];

export const Shot25ShieldLayer: React.FC<Shot25ShieldLayerProps> = ({
  idPrefix,
  frame,
  showHeroes,
  showCrowd,
  showPeacekeepers,
  showGritFx,
}) => {
  const hayStride = groundedWalkCycle.sample(frame.haymitchStridePhase, frame.haymitchRunWeight, 12, 5, 32, 1.8);
  const crowdLean = Math.sin(frame.localTimeSec * 4.5);

  return (
    <g>
      {/* Roaring panicked District 12 crowd with planted feet behind barricades (no vertical jumping) */}
      {showCrowd && (
        <g data-testid="shot25-crowd">
          {ROARING_CROWD.map((c, idx) => (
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
                  leftArmAngleDelta: (c.side === "right" ? -18 : -30) + crowdLean * 3.5,
                  rightArmAngleDelta: (c.side === "right" ? 30 : 18) - crowdLean * 3.5,
                  bodyTiltDeg: (c.side === "right" ? 5 : -5) + crowdLean * 1.8,
                }}
              />
            </g>
          ))}
        </g>
      )}

      {/* Continuous wooden barricades & broken hemp rope matching Shots 23–24 */}
      <WoodenBarricadeProp x={110} y={248} width={156} tiltDeg={0.8} />
      <WoodenBarricadeProp x={582} y={248} width={156} tiltDeg={-0.8} />
      <SnappedHempRopeProp leftX={-20} rightX={436} y={248} swingDeg={5} gapWidth={84} />
      <MudPuddleRipplesProp x={348} y={314} rx={104} ry={20} ripplePhase={frame.localTimeSec * 0.9} />

      {/* EXACT SAME 4 Peacekeepers as Shots 23 & 24 (1 lead raising SINGLE rifle + 3 squadmates backing him) */}
      {showPeacekeepers && (
        <g data-testid="shot25-peacekeepers">
          {/* Two shield guards flanking at the right barricade */}
          {[564, 622].map((sx, idx) => (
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

          {/* Second guard stepping up tense right behind lead guard with clear separation */}
          <g transform={`translate(${(518 - frame.guardTenseT * 8).toFixed(1)}, 298)`}>
            <PeacekeeperGuard
              idPrefix={`${idPrefix}-pk-support`}
              x={0}
              y={0}
              scale={0.92}
              side="left"
              rifleShiftDeg={-22 - frame.guardTenseT * 8}
              frameOverride={{ bodyTiltDeg: -3 - frame.guardTenseT * 4 }}
            />
          </g>

          {/* Lead Peacekeeper recoiling slightly as his SINGLE service rifle is shoved skyward */}
          <g data-testid="shot25-peacekeeper" transform={`translate(${(432 + frame.pkRecoilX * 0.55).toFixed(1)}, 312)`}>
            <ellipse cx="0" cy="4" rx="26" ry="6.5" fill="#100D0B" opacity="0.52" />
            <CharacterRig
              characterId="katniss"
              definitionOverride={CAPITOL_NPC_DEFS.peacekeeper}
              pose="center"
              side="left"
              x={0}
              y={0}
              scale={1.12}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-pk-lead`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                eyeState: "angry",
                mouthShape: "closed",
                armPose: "down",
                bodyTiltDeg: frame.pkRecoilX > 6 ? 10 : -4,
                leftArmAngleDelta: -24,
                rightArmAngleDelta: 12,
              }}
            />
            <g transform="translate(-30, -50) scale(1.32)">
              <PeacekeeperRifleProp shiftDeg={frame.rifleTiltDeg} mirror={false} />
            </g>
          </g>
        </g>
      )}

      {/* Continuous heroes: Woodbine & mother still on ground beside gasping Lenore Dove, shielded by grounded running Haymitch */}
      {showHeroes && (
        <g data-testid="shot25-heroes">
          {/* Woodbine still resting on the puddle edge */}
          <g transform="translate(342, 316) rotate(82) scale(0.88)">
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

          {/* Woodbine's grieving mother crouched cleanly left of Lenore Dove (clear sightline!) */}
          <g transform="translate(172, 314)">
            <ellipse cx="0" cy="4" rx="22" ry="5.5" fill="#100C09" opacity="0.45" />
            <CharacterRig
              characterId="katniss"
              definitionOverride={WOODBINE_MOTHER_RIG_DEF}
              pose="center"
              side="right"
              x={0}
              y={0}
              scale={0.88}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-mother`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                eyeState: "wide",
                mouthShape: "ooh",
                handSwap: "open",
                bodyTiltDeg: 14,
                bodyBounceY: 12,
                leftArmAngleDelta: -30,
                rightArmAngleDelta: -22,
              }}
            />
          </g>

          {/* Lenore Dove gasping directly behind Haymitch */}
          <g transform="translate(238, 312)">
            <ellipse cx="0" cy="4" rx="24" ry="6" fill="#100C09" opacity="0.48" />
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
                eyeState: "wide",
                mouthShape: "ooh",
                armPose: "down",
                handSwap: "open",
                bodyTiltDeg: -6,
                leftArmAngleDelta: -18,
                rightArmAngleDelta: -28,
              }}
            />
            <g transform="translate(0, -18)">
              <PatchworkSkirtOverlay swayDeg={-3} scale={1.02} />
            </g>
          </g>

          {/* Ground mud splash behind Haymitch's boots */}
          {showGritFx && (
            <MudSplashBurstProp x={frame.haymitchX + 14} y={322} scale={0.96} intensity={0.75} />
          )}

          {/* Young Haymitch driving forward with grounded running strides (ZERO floating jump!), then bracing to shove barrel upward */}
          <g transform={`translate(${(frame.haymitchX + 26).toFixed(1)}, ${frame.haymitchY.toFixed(1)})`}>
            <ellipse cx="0" cy="4" rx="26" ry="7" fill="#100C09" opacity="0.54" />
            <CharacterRig
              characterId="beetee"
              definitionOverride={YOUNG_HAYMITCH_HOME_RIG_DEF}
              pose="center"
              side="right"
              x={0}
              y={0}
              scale={1.12}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-haymitch`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                eyeState: "angry",
                mouthShape: "open",
                armPose: "down",
                handSwap: "open",
                bodyTiltDeg: frame.haymitchRunWeight > 0.2 ? 16 : 12,
                headTiltDeg: -4,
                leftArmAngleDelta: Number((hayStride.leftArmAngleDelta * frame.haymitchRunWeight + (1 - frame.haymitchRunWeight) * -58).toFixed(1)),
                rightArmAngleDelta: Number((hayStride.rightArmAngleDelta * frame.haymitchRunWeight + (1 - frame.haymitchRunWeight) * -44).toFixed(1)),
                leftFootX: frame.haymitchRunWeight > 0.05 ? hayStride.leftFootX : -9,
                rightFootX: frame.haymitchRunWeight > 0.05 ? hayStride.rightFootX : 11,
                leftFootY: frame.haymitchRunWeight > 0.05 ? hayStride.leftFootY : 0,
                rightFootY: frame.haymitchRunWeight > 0.05 ? hayStride.rightFootY : 0,
                bodyBounceY: frame.haymitchRunWeight > 0.05 ? hayStride.bodyBounceY : 0,
              }}
            />
          </g>
        </g>
      )}

      {/* Rifle deflection impact burst */}
      {showGritFx && frame.impactBurst > 0.08 && (
        <g transform="translate(382, 224)" opacity={frame.impactBurst}>
          <polygon points="0,-24 5,-6 24,-10 9,2 18,20 0,9 -18,20 -9,2 -24,-10 -5,-6" fill="#FFEFC2" stroke="#F59E0B" strokeWidth="1.2" />
          <circle cx="0" cy="0" r="8" fill="#FFFFFF" opacity="0.9" />
        </g>
      )}
    </g>
  );
};
