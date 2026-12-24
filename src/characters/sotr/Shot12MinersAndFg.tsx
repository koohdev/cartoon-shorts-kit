import React from "react";
import { type Shot12FrameState } from "../../logic/sotrShot12State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import {
  INJURED_MINER_DEF,
  SOOT_MINER_RESCUER_A_DEF,
  SOOT_MINER_RESCUER_B_DEF,
} from "./sotrShot12Cast";
import {
  RunningMudSplash,
  Shot12AtmosphereDust,
} from "./props/Shot12MineMudProps";
import {
  BurningSplintersOverlay,
  MinerHelmetProp,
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
 * stay welded cleanly ABOVE each character's eyebrows (y = -37) revealing 100% of
 * their eyes, brows, soot-smudged faces, and urgent expressions.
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
  helmetScale = 0.96,
  lampOn = true,
}) => (
  <g
    pointerEvents="none"
    transform={`scale(${scale}) rotate(${(bodyTiltDeg * facing).toFixed(2)}) scale(${facing}, 1) translate(0, -59) rotate(${headTiltDeg.toFixed(2)}) translate(0, -37)`}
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
 * Layer 2 (3 fleeing soot-covered miners with visible faces, energetic running strides,
 * pumping arms, directional mud splashes behind boots, and welded high-clearance helmets)
 * & Layer 1 (atmospheric Shot-10-style dust motes, subtle charred ash flakes & timber edge).
 */
export const Shot12MinersAndFg: React.FC<Shot12MinersAndFgProps> = ({
  idPrefix,
  frame,
  showRescueMiners,
  showSootSplinters,
  silhouetteMode,
}) => {
  // Staggered positions so all 3 faces & running strides read cleanly with zero overlap
  const rescuerAX = 312 + frame.rescueOffsetX;
  const injuredX = 398 + frame.rescueOffsetX;
  const leadX = 508 + frame.rescueOffsetX * 0.72;

  // Smooth sinusoidal running cycles for each miner (offset so they never look robotic)
  const sA = Math.sin(frame.runPhaseA * Math.PI * 2);
  const cA = Math.cos(frame.runPhaseA * Math.PI * 2);
  const sInj = Math.sin(frame.runPhaseInj * Math.PI * 2);
  const cInj = Math.cos(frame.runPhaseInj * Math.PI * 2);
  const sB = Math.sin(frame.runPhaseB * Math.PI * 2);
  const cB = Math.cos(frame.runPhaseB * Math.PI * 2);

  const rescuerAY = 324 - Math.abs(sA) * 5.8;
  const injuredY = 329 - Math.abs(sInj) * 3.8;
  const leadY = 321 - Math.abs(sB) * 6.5;

  // Energetic forward fleeing leans shared accurately with helmets
  const resABodyTilt = 11 + sA * 2.5 + frame.rescuerCough * 3;
  const resAHeadTilt = -6 + frame.rescuerCough * 6;
  const injBodyTilt = 8 + sInj * 3 + frame.rescuerCough * 2;
  const injHeadTilt = 7 + frame.rescuerCough * 4;
  const resBBodyTilt = 13 + sB * 3;
  const resBHeadTilt = -7 + frame.rescuerCough * 5;

  const splashA = Math.pow(Math.max(0, Math.abs(cA)), 2.2);
  const splashInj = Math.pow(Math.max(0, Math.abs(cInj)), 2.4);
  const splashB = Math.pow(Math.max(0, Math.abs(cB)), 2.0);

  return (
    <g>
      {/* Dynamic directional mud splashes kicking backward behind all 3 running miners */}
      {showRescueMiners && (
        <g pointerEvents="none">
          <g transform={`translate(${(rescuerAX - 16).toFixed(1)}, 329)`}>
            <RunningMudSplash splash={splashA} width={58} dir={1} />
          </g>
          <g transform={`translate(${(injuredX - 14).toFixed(1)}, 334)`}>
            <RunningMudSplash splash={splashInj} width={52} dir={1} />
          </g>
          <g transform={`translate(${(leadX - 18).toFixed(1)}, 326)`}>
            <RunningMudSplash splash={splashB} width={60} dir={1} />
          </g>
        </g>
      )}

      {/* ==================== LAYER 2: 3 RUNNING SOOT-COVERED MINERS ==================== */}
      {showRescueMiners && (
        <g>
          {/* 1. Injured stumbling miner hurrying forward, glancing strained away from fire */}
          <g transform={`translate(${injuredX.toFixed(1)}, ${injuredY.toFixed(1)})`}>
            <ellipse
              cx="0"
              cy={(332 - injuredY).toFixed(1)}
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
              scale={0.95}
              animate={false}
              hearthGlow={true}
              silhouetteMode={silhouetteMode}
              idPrefix={`${idPrefix}-injured`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: injBodyTilt,
                headTiltDeg: injHeadTilt,
                leftFootX: sInj * 5.2,
                leftFootY: Math.min(0, -cInj * 3.8),
                rightFootX: -sInj * 5.2,
                rightFootY: Math.min(0, cInj * 3.8),
                mouthShape: "ooh",
                eyeState: frame.localTimeSec > 1.4 && frame.localTimeSec < 1.56 ? "squint" : "wide",
                armPose: "down",
                handSwap: "open",
                leftArmAngleDelta: 34 + sInj * 18,
                rightArmAngleDelta: -22 - sInj * 20,
              }}
            />
            <RigAttachedHelmet
              idPrefix={`${idPrefix}-hel-inj`}
              scale={0.95}
              facing={1}
              bodyTiltDeg={injBodyTilt}
              headTiltDeg={injHeadTilt}
              helmetScale={0.95}
              lampOn={false}
            />
          </g>

          {/* 2. Primary rescuer miner sprinting hard & reaching out to pull injured teammate */}
          <g transform={`translate(${rescuerAX.toFixed(1)}, ${rescuerAY.toFixed(1)})`}>
            <ellipse
              cx="0"
              cy={(327 - rescuerAY).toFixed(1)}
              rx="26"
              ry="5.2"
              fill="#0D0807"
              opacity="0.60"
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
                leftFootX: sA * 6.0,
                leftFootY: Math.min(0, -cA * 4.4),
                rightFootX: -sA * 6.0,
                rightFootY: Math.min(0, cA * 4.4),
                mouthShape: frame.rescuerCough > 0.25 ? "ooh" : "open",
                eyeState: frame.rescuerBlinkClosed ? "squint" : "angry",
                armPose: "down",
                handSwap: "open",
                leftArmAngleDelta: 32 + sA * 24,
                rightArmAngleDelta: -58 - sA * 18,
              }}
            />
            <RigAttachedHelmet
              idPrefix={`${idPrefix}-hel-a`}
              scale={1.04}
              facing={1}
              bodyTiltDeg={resABodyTilt}
              headTiltDeg={resAHeadTilt}
              helmetScale={0.96}
              lampOn={!silhouetteMode}
            />
          </g>

          {/* 3. Lead miner sprinting right ahead while beckoning uphill families back */}
          <g transform={`translate(${leadX.toFixed(1)}, ${leadY.toFixed(1)})`}>
            <ellipse
              cx="0"
              cy={(325 - leadY).toFixed(1)}
              rx="24"
              ry="4.8"
              fill="#0D0807"
              opacity="0.54"
            />
            <CharacterRig
              characterId="beetee"
              definitionOverride={SOOT_MINER_RESCUER_B_DEF}
              pose="center"
              side="left"
              facingOverride={1}
              x={0}
              y={0}
              scale={0.97}
              animate={false}
              hearthGlow={true}
              silhouetteMode={silhouetteMode}
              idPrefix={`${idPrefix}-rescuer-b`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: resBBodyTilt,
                headTiltDeg: resBHeadTilt,
                leftFootX: sB * 6.0,
                leftFootY: Math.min(0, -cB * 4.6),
                rightFootX: -sB * 6.0,
                rightFootY: Math.min(0, cB * 4.6),
                mouthShape: frame.rescuerCough > 0.2 ? "closed" : "ooh",
                eyeState: frame.localTimeSec > 3.5 && frame.localTimeSec < 3.66 ? "squint" : "wide",
                armPose: "down",
                handSwap: "open",
                leftArmAngleDelta: 34 + sB * 22,
                rightArmAngleDelta: -72 - sB * 14,
              }}
            />
            <RigAttachedHelmet
              idPrefix={`${idPrefix}-hel-b`}
              scale={0.97}
              facing={1}
              bodyTiltDeg={resBBodyTilt}
              headTiltDeg={resBHeadTilt}
              helmetScale={0.95}
              lampOn={!silhouetteMode}
            />
          </g>
        </g>
      )}

      {/* ==================== LAYER 1: ATMOSPHERIC DUST MOTES & CHARRED ASH ==================== */}
      {showSootSplinters && (
        <g>
          <Shot12AtmosphereDust dustPhase={frame.dustPhase} fireSurge={frame.fireSurge} />
          <BurningSplintersOverlay phase={frame.splinterPhase} />
          {/* Foreground charred fallen timber plank edge framing bottom corners */}
          <g transform="translate(-14, 366) rotate(-6)">
            <rect x="0" y="0" width="144" height="22" rx="2" fill="#170E0A" stroke="#080504" strokeWidth="1.4" />
            <line x1="8" y1="3" x2="122" y2="3" stroke="#FF7824" strokeWidth="1.2" opacity="0.38" />
          </g>
          <g transform="translate(596, 356) rotate(8)">
            <rect x="0" y="0" width="118" height="20" rx="2" fill="#160E0B" stroke="#080504" strokeWidth="1.4" />
          </g>
        </g>
      )}
    </g>
  );
};
