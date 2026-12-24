import React from "react";
import { type Shot12FrameState } from "../../logic/sotrShot12State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import {
  INJURED_MINER_DEF,
  SOOT_MINER_RESCUER_A_DEF,
  SOOT_MINER_RESCUER_B_DEF,
} from "./sotrShot12Cast";
import {
  BurningSplintersOverlay,
  MinerHelmetProp,
  MudPuddleSplashProp,
} from "./props/Shot12MineProps";

interface Shot12MinersAndFgProps {
  idPrefix: string;
  frame: Shot12FrameState;
  showRescueMiners: boolean;
  showSootSplinters: boolean;
  silhouetteMode: boolean;
}

/**
 * Helper matching CharacterRig.tsx's exact transform hierarchy so miner helmets
 * stay welded firmly to each character's forehead through every lean & cough.
 */
const RigAttachedHelmet: React.FC<{
  idPrefix: string;
  scale: number;
  facing: 1 | -1;
  bodyTiltDeg: number;
  headTiltDeg: number;
  helmetScale?: number;
  lampOn?: boolean;
}> = ({
  idPrefix,
  scale,
  facing,
  bodyTiltDeg,
  headTiltDeg,
  helmetScale = 1.0,
  lampOn = true,
}) => (
  <g
    pointerEvents="none"
    transform={`scale(${scale}) rotate(${(bodyTiltDeg * facing).toFixed(2)}) scale(${facing}, 1) translate(0, -59) rotate(${headTiltDeg.toFixed(2)}) translate(0, -22)`}
  >
    <MinerHelmetProp
      idPrefix={idPrefix}
      scale={helmetScale}
      tiltDeg={0}
      lampOn={lampOn}
    />
  </g>
);

/**
 * Layer 2 (coughing soot-covered miners hauling an injured teammate across mud puddles
 * wearing welded glowing carbide coal helmets) & Layer 1 (foreground charred debris,
 * swirling black soot, and flying burning wood splinters).
 */
export const Shot12MinersAndFg: React.FC<Shot12MinersAndFgProps> = ({
  idPrefix,
  frame,
  showRescueMiners,
  showSootSplinters,
  silhouetteMode,
}) => {
  const crewX = 330 + frame.rescueOffsetX;
  const rescuerY = 318 + frame.rescuerBobY;
  const injuredY = 324 + frame.rescuerBobY * 0.5;
  const leadX = 486 + frame.rescueOffsetX * 0.65;
  const leadY = 316 + frame.rescuerBobY * 0.7;

  // Pose tilts shared between CharacterRig and welded MinerHelmetProp
  const injBodyTilt = -12 + frame.rescuerCough * 4;
  const injHeadTilt = 14 + frame.rescuerCough * 6;
  const resABodyTilt = 9 + frame.rescuerCough * 5;
  const resAHeadTilt = -4 + frame.rescuerCough * 9;
  const resBBodyTilt = -7 - frame.rescuerCough * 6;
  const resBHeadTilt = -5 + frame.rescuerCough * 8;

  return (
    <g>
      {/* Glossy mud puddles reflecting orange fire directly beneath the fleeing boots */}
      <g>
        <g transform={`translate(${(crewX - 6).toFixed(1)}, 324)`}>
          <MudPuddleSplashProp width={92} splash={frame.mudSplash} />
        </g>
        <g transform={`translate(${(crewX + 60).toFixed(1)}, 330)`}>
          <MudPuddleSplashProp width={116} splash={frame.mudSplash * 0.85} />
        </g>
        <g transform={`translate(${leadX.toFixed(1)}, 322)`}>
          <MudPuddleSplashProp width={84} splash={frame.mudSplash * 0.65} />
        </g>
      </g>

      {/* ==================== LAYER 2: SOOT-COVERED RESCUE MINERS ==================== */}
      {showRescueMiners && (
        <g>
          {/* 1. Injured slumped coal miner being supported and hauled away from flames */}
          <g transform={`translate(${(crewX + 58).toFixed(1)}, ${injuredY.toFixed(1)})`}>
            <ellipse
              cx="0"
              cy={(-frame.rescuerBobY * 0.5 + 3).toFixed(1)}
              rx="25"
              ry="5"
              fill="#0D0807"
              opacity="0.56"
            />
            <CharacterRig
              characterId="beetee"
              definitionOverride={INJURED_MINER_DEF}
              pose="center"
              side="right"
              facingOverride={1}
              x={0}
              y={0}
              scale={0.94}
              animate={false}
              hearthGlow={true}
              silhouetteMode={silhouetteMode}
              idPrefix={`${idPrefix}-injured`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: injBodyTilt,
                headTiltDeg: injHeadTilt,
                mouthShape: "ooh",
                eyeState: "squint",
                armPose: "down",
                handSwap: "mitten",
                leftArmAngleDelta: 68,
                rightArmAngleDelta: 24,
              }}
            />
            <RigAttachedHelmet
              idPrefix={`${idPrefix}-hel-inj`}
              scale={0.94}
              facing={1}
              bodyTiltDeg={injBodyTilt}
              headTiltDeg={injHeadTilt}
              helmetScale={1.06}
              lampOn={false}
            />
          </g>

          {/* 2. Primary rescuer miner leaning back hauling injured teammate by the arm */}
          <g transform={`translate(${crewX.toFixed(1)}, ${rescuerY.toFixed(1)})`}>
            <ellipse
              cx="0"
              cy={(-frame.rescuerBobY + 3).toFixed(1)}
              rx="24"
              ry="5.2"
              fill="#0D0807"
              opacity="0.58"
            />
            <CharacterRig
              characterId="beetee"
              definitionOverride={SOOT_MINER_RESCUER_A_DEF}
              pose="center"
              side="right"
              facingOverride={1}
              x={0}
              y={0}
              scale={1.04}
              animate={false}
              hearthGlow={true}
              silhouetteMode={silhouetteMode}
              idPrefix={`${idPrefix}-rescuer-a`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: resABodyTilt,
                headTiltDeg: resAHeadTilt,
                mouthShape: frame.rescuerCough > 0.25 ? "ooh" : "closed",
                eyeState: frame.rescuerBlinkClosed ? "squint" : "angry",
                armPose: "down",
                handSwap: "open",
                leftArmAngleDelta: 22,
                rightArmAngleDelta: -58,
              }}
            />
            <RigAttachedHelmet
              idPrefix={`${idPrefix}-hel-a`}
              scale={1.04}
              facing={1}
              bodyTiltDeg={resABodyTilt}
              headTiltDeg={resAHeadTilt}
              helmetScale={1.08}
              lampOn={!silhouetteMode}
            />
          </g>

          {/* 3. Lead coughing miner stumbling forward waving uphill families back */}
          <g transform={`translate(${leadX.toFixed(1)}, ${leadY.toFixed(1)})`}>
            <ellipse
              cx="0"
              cy={(-frame.rescuerBobY * 0.7 + 3).toFixed(1)}
              rx="22"
              ry="4.8"
              fill="#0D0807"
              opacity="0.52"
            />
            <CharacterRig
              characterId="beetee"
              definitionOverride={SOOT_MINER_RESCUER_B_DEF}
              pose="center"
              side="left"
              facingOverride={-1}
              x={0}
              y={0}
              scale={0.96}
              animate={false}
              hearthGlow={true}
              silhouetteMode={silhouetteMode}
              idPrefix={`${idPrefix}-rescuer-b`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: resBBodyTilt,
                headTiltDeg: resBHeadTilt,
                mouthShape: frame.rescuerCough > 0.2 ? "closed" : "ooh",
                eyeState: frame.rescuerBlinkClosed ? "squint" : "wide",
                armPose: "raised",
                handSwap: "open",
                leftArmAngleDelta: frame.waverArmDeg * 0.28,
                rightArmAngleDelta: -22,
              }}
            />
            <RigAttachedHelmet
              idPrefix={`${idPrefix}-hel-b`}
              scale={0.96}
              facing={-1}
              bodyTiltDeg={resBBodyTilt}
              headTiltDeg={resBHeadTilt}
              helmetScale={1.06}
              lampOn={!silhouetteMode}
            />
          </g>
        </g>
      )}

      {/* ==================== LAYER 1: SWIRLING SOOT & FLYING BURNING SPLINTERS ==================== */}
      {showSootSplinters && (
        <g>
          <BurningSplintersOverlay phase={frame.splinterPhase} />
          {/* Foreground charred fallen timber plank edge */}
          <g transform="translate(-14, 366) rotate(-6)">
            <rect x="0" y="0" width="144" height="22" rx="2" fill="#170E0A" stroke="#080504" strokeWidth="1.4" />
            <line x1="8" y1="3" x2="122" y2="3" stroke="#FF7824" strokeWidth="1.4" opacity="0.45" />
          </g>
          <g transform="translate(596, 356) rotate(8)">
            <rect x="0" y="0" width="118" height="20" rx="2" fill="#160E0B" stroke="#080504" strokeWidth="1.4" />
          </g>
        </g>
      )}
    </g>
  );
};
