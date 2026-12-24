import React from "react";
import { type Shot21FrameState } from "../../logic/sotrShot21State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { DISTRICT_12_NPC_DEFS } from "./sotrDistrictNpcs";
import { WOODBINE_CHANCE_RIG_DEF } from "./sotrShot20Cast";
import { PeacekeeperGuard } from "./Shot8PeacekeepersStage";
import { MudSplashBurstProp, SteelBatonProp } from "./props/Shot21To26Props";

interface Shot21ChaseLayerProps {
  idPrefix: string;
  frame: Shot21FrameState;
  showWoodbine: boolean;
  showCrowd: boolean;
  showPeacekeepers: boolean;
  showRopeAndMud: boolean;
}

const STARTLED_CROWD: readonly { x: number; y: number; scale: number; side: "left" | "right"; defIdx: number; shift: number }[] = [
  { x: 96, y: 292, scale: 0.9, side: "right", defIdx: 0, shift: -18 },
  { x: 152, y: 288, scale: 0.86, side: "right", defIdx: 2, shift: -12 },
  { x: 356, y: 286, scale: 0.84, side: "left", defIdx: 1, shift: 16 },
  { x: 468, y: 290, scale: 0.88, side: "left", defIdx: 3, shift: 18 },
  { x: 548, y: 296, scale: 0.92, side: "left", defIdx: 5, shift: 12 },
  { x: 616, y: 298, scale: 0.94, side: "left", defIdx: 4, shift: 10 },
];

export const Shot21ChaseLayer: React.FC<Shot21ChaseLayerProps> = ({
  idPrefix,
  frame,
  showWoodbine,
  showCrowd,
  showPeacekeepers,
  showRopeAndMud,
}) => {
  const swing = Math.sin(frame.stridePhase);
  const footL = swing * 12;
  const footR = -swing * 12;
  const liftL = Math.max(0, swing) * -9;
  const liftR = Math.max(0, -swing) * -9;
  const partT = Math.min(1, frame.progress * 1.4);

  return (
    <g>
      {/* Startled District 12 miners & residents parting sideways (100% CharacterRig) */}
      {showCrowd && (
        <g data-testid="shot21-crowd">
          {STARTLED_CROWD.map((c, idx) => (
            <g key={idx} transform={`translate(${(c.x + c.shift * partT).toFixed(1)}, ${c.y})`}>
              <ellipse cx="0" cy="2" rx={19 * c.scale} ry={5 * c.scale} fill="#120E0B" opacity="0.46" />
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
                  eyeState: "wide",
                  mouthShape: idx % 2 === 0 ? "ooh" : "open",
                  armPose: "down",
                  bodyTiltDeg: c.shift < 0 ? -9 * partT : 9 * partT,
                  leftArmAngleDelta: c.shift < 0 ? -36 : 16,
                  rightArmAngleDelta: c.shift < 0 ? -16 : 36,
                }}
              />
            </g>
          ))}
        </g>
      )}

      {/* Two Peacekeepers blowing whistles lunging through the panicked crowd */}
      {showPeacekeepers && (
        <g data-testid="shot21-peacekeepers">
          <g transform={`translate(${(526 - frame.pkAdvanceX * 0.85).toFixed(1)}, 296)`}>
            <PeacekeeperGuard idPrefix={`${idPrefix}-pk-a`} x={0} y={0} scale={0.96} side="left" rifleShiftDeg={-26} />
            <SteelBatonProp x={-38} y={-40} rotDeg={-62} scale={0.86} />
            {/* Small whistle glint */}
            <circle cx="-11" cy="-64" r="2.2" fill="#E6EEF8" opacity="0.88" />
          </g>
          <g transform={`translate(${(606 - frame.pkAdvanceX * 0.65).toFixed(1)}, 304)`}>
            <PeacekeeperGuard idPrefix={`${idPrefix}-pk-b`} x={0} y={0} scale={1.0} side="left" rifleShiftDeg={-20} />
            <SteelBatonProp x={-40} y={-38} rotDeg={-50} scale={0.88} />
          </g>
        </g>
      )}

      {/* Woodbine Chance vaulting & sprinting desperately toward the narrow brick alley */}
      {showWoodbine && (
        <g
          data-testid="shot21-woodbine"
          transform={`translate(${frame.woodbineX.toFixed(1)}, ${frame.woodbineY.toFixed(1)})`}
        >
          <ellipse cx="0" cy={Math.max(2, 294 - frame.woodbineY + 4)} rx="24" ry="6" fill="#100C09" opacity="0.48" />
          <CharacterRig
            characterId="beetee"
            definitionOverride={WOODBINE_CHANCE_RIG_DEF}
            pose="center"
            side="left"
            x={0}
            y={0}
            scale={1.08}
            animate={false}
            hearthGlow={false}
            idPrefix={`${idPrefix}-woodbine`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              eyeState: "wide",
              mouthShape: "open",
              armPose: "down",
              handSwap: "open",
              bodyTiltDeg: frame.woodbineTiltDeg,
              headTiltDeg: -8,
              leftArmAngleDelta: Number((swing * 38).toFixed(1)),
              rightArmAngleDelta: Number((-swing * 38).toFixed(1)),
              leftFootX: Number(footL.toFixed(1)),
              rightFootX: Number(footR.toFixed(1)),
              leftFootY: Number(liftL.toFixed(1)),
              rightFootY: Number(liftR.toFixed(1)),
              bodyBounceY: Number((-Math.abs(swing) * 3.5).toFixed(1)),
            }}
          />
          {showRopeAndMud && (
            <MudSplashBurstProp
              x={22}
              y={4}
              scale={0.95}
              intensity={frame.mudIntensity}
            />
          )}
        </g>
      )}
    </g>
  );
};
