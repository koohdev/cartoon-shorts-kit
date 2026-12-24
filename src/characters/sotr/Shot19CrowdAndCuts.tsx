import React from "react";
import { type Shot19FrameState } from "../../logic/sotrShot19State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { DISTRICT_12_NPC_DEFS } from "./sotrDistrictNpcs";
import { PeacekeeperGuard } from "./Shot8PeacekeepersStage";
import {
  LOUELLA_MCCOY_RIG_DEF,
  MAYSILEE_DONNER_RIG_DEF,
  MERRILEE_DONNER_RIG_DEF,
} from "./sotrShot19Cast";

interface Shot19CrowdAndCutsProps {
  idPrefix: string;
  frame: Shot19FrameState;
  showHeroes: boolean;
  showCrowd: boolean;
  showPeacekeepers: boolean;
  silhouetteMode: boolean;
}

/**
 * Memoized parting District 12 crowd member — EVERY single citizen uses real `CharacterRig`!
 */
const PartingRigCitizen: React.FC<{
  idPrefix: string;
  x: number;
  y: number;
  s: number;
  defIdx: number;
  facing: 1 | -1;
  handToMouth?: boolean;
  silhouetteMode: boolean;
}> = React.memo(({ idPrefix, x, y, s, defIdx, facing, handToMouth = false, silhouetteMode }) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)})`}>
    <ellipse cx="0" cy="2" rx={17 * s} ry={3.8 * s} fill="#100E10" opacity="0.46" />
    <CharacterRig
      characterId="beetee"
      definitionOverride={DISTRICT_12_NPC_DEFS[defIdx % DISTRICT_12_NPC_DEFS.length]}
      pose="center"
      side={facing === 1 ? "right" : "left"}
      facingOverride={facing}
      x={0}
      y={0}
      scale={s}
      animate={false}
      hearthGlow={false}
      silhouetteMode={silhouetteMode}
      idPrefix={idPrefix}
      frameOverride={{
        ...NEUTRAL_CUTOUT_FRAME,
        mouthShape: handToMouth ? "ooh" : "closed",
        eyeState: handToMouth ? "wide" : "neutral",
        armPose: handToMouth ? "raised" : "down",
        handSwap: "open",
        leftArmAngleDelta: handToMouth ? 24 : 8,
        rightArmAngleDelta: handToMouth ? -24 : -8,
      }}
    />
  </g>
));

PartingRigCitizen.displayName = "PartingRigCitizen";

export const Shot19CrowdAndCuts: React.FC<Shot19CrowdAndCutsProps> = ({
  idPrefix,
  frame,
  showHeroes,
  showCrowd,
  showPeacekeepers,
  silhouetteMode,
}) => {
  const part = frame.crowdPartOffset;

  // Two dense parting aisles of real CharacterRig Seam miners & mothers flanking the dirt lane
  const backRow = [
    { x: 112 - part * 0.5, y: 248, s: 0.56, d: 0, f: 1 as const },
    { x: 172 - part * 0.7, y: 252, s: 0.58, d: 2, f: 1 as const },
    { x: 232 - part, y: 246, s: 0.58, d: 4, f: 1 as const },
    { x: 454 + part, y: 246, s: 0.58, d: 5, f: -1 as const },
    { x: 514 + part * 0.7, y: 252, s: 0.58, d: 1, f: -1 as const },
    { x: 574 + part * 0.5, y: 248, s: 0.56, d: 3, f: -1 as const },
  ];
  const midRow = [
    { x: 84 - part * 0.6, y: 288, s: 0.74, d: 3, f: 1 as const, shock: false },
    { x: 150 - part * 0.8, y: 294, s: 0.76, d: 1, f: 1 as const, shock: true },
    { x: 220 - part, y: 296, s: 0.78, d: 0, f: 1 as const, shock: false },
    { x: 466 + part, y: 296, s: 0.78, d: 1, f: -1 as const, shock: true },
    { x: 536 + part * 0.8, y: 292, s: 0.76, d: 2, f: -1 as const, shock: false },
    { x: 602 + part * 0.6, y: 288, s: 0.74, d: 4, f: -1 as const, shock: false },
  ];

  return (
    <g>
      {/* Distant parting Seam crowd & mothers covering mouths */}
      {showCrowd && (
        <g>
          {backRow.map((r, i) => (
            <PartingRigCitizen
              key={`b-${i}`}
              idPrefix={`${idPrefix}-b-${i}`}
              x={r.x}
              y={r.y}
              s={r.s}
              defIdx={r.d}
              facing={r.f}
              silhouetteMode={silhouetteMode}
            />
          ))}
          {midRow.map((r, i) => (
            <PartingRigCitizen
              key={`m-${i}`}
              idPrefix={`${idPrefix}-m-${i}`}
              x={r.x}
              y={r.y}
              s={r.s}
              defIdx={r.d}
              facing={r.f}
              handToMouth={r.shock}
              silhouetteMode={silhouetteMode}
            />
          ))}
        </g>
      )}

      {/* Flanking stern white-armored Peacekeeper escorts */}
      {showPeacekeepers && (
        <g>
          <PeacekeeperGuard x={256 - part * 0.35} y={272} scale={0.76} side="right" idPrefix={`${idPrefix}-pk-l`} />
          <PeacekeeperGuard x={430 + part * 0.35} y={272} scale={0.76} side="left" idPrefix={`${idPrefix}-pk-r`} />
        </g>
      )}

      {/* ==================== CUT 1: LOUELLA McCOY (13) ==================== */}
      {showHeroes && frame.activeCut === "louella" && (
        <g transform={`translate(343, ${(322 + frame.louellaStepY).toFixed(1)})`}>
          <ellipse cx="0" cy={(-frame.louellaStepY + 4).toFixed(1)} rx="22" ry="5" fill="#100D0B" opacity="0.52" />
          <CharacterRig
            characterId="katniss"
            definitionOverride={LOUELLA_MCCOY_RIG_DEF}
            pose="center"
            side="right"
            facingOverride={1}
            x={0}
            y={0}
            scale={0.86}
            animate={false}
            hearthGlow={false}
            silhouetteMode={silhouetteMode}
            idPrefix={`${idPrefix}-louella`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              bodyTiltDeg: 2.5,
              headTiltDeg: 8.0,
              mouthShape: "ooh",
              eyeState: frame.blinkClosed ? "squint" : "wide",
              armPose: "down",
              handSwap: "open",
              leftArmAngleDelta: 34,
              rightArmAngleDelta: -18,
            }}
          />
          {/* Glinting teardrops rolling silently down cheek */}
          {!silhouetteMode && (
            <g fill="#B8DCFA" opacity="0.88">
              <circle cx="-6" cy={(-64 + frame.louellaTearDrop * 0.45).toFixed(1)} r="1.9" />
              <circle cx="5" cy={(-62 + ((frame.louellaTearDrop + 6) % 14) * 0.45).toFixed(1)} r="1.7" />
            </g>
          )}
        </g>
      )}

      {/* ==================== CUT 2: MAYSILEE & TWIN MERRILEE ==================== */}
      {showHeroes && frame.activeCut === "maysilee" && (
        <g>
          {/* Town friend comforting weeping twin Merrilee */}
          <PartingRigCitizen
            idPrefix={`${idPrefix}-friend`}
            x={264}
            y={308}
            s={0.92}
            defIdx={3}
            facing={1}
            silhouetteMode={silhouetteMode}
          />
          {/* Weeping identical twin sister Merrilee reaching out desperately */}
          <g transform="translate(302, 314)">
            <ellipse cx="0" cy="4" rx="22" ry="5" fill="#100D0B" opacity="0.50" />
            <CharacterRig
              characterId="katniss"
              definitionOverride={MERRILEE_DONNER_RIG_DEF}
              pose="center"
              side="right"
              facingOverride={1}
              x={0}
              y={0}
              scale={0.98}
              animate={false}
              hearthGlow={false}
              silhouetteMode={silhouetteMode}
              idPrefix={`${idPrefix}-merrilee`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: 6.5,
                headTiltDeg: 5.0,
                mouthShape: "open",
                eyeState: "wide",
                armPose: "down",
                handSwap: "open",
                leftArmAngleDelta: 16,
                rightArmAngleDelta: -frame.merrileeReachDeg - 16,
              }}
            />
          </g>
          {/* Resolute blonde Maysilee Donner striding forward chin held high */}
          <g transform={`translate(${(356 + frame.maysileeStrideX).toFixed(1)}, 318)`}>
            <ellipse cx="0" cy="4" rx="24" ry="5.5" fill="#100D0B" opacity="0.54" />
            <CharacterRig
              characterId="katniss"
              definitionOverride={MAYSILEE_DONNER_RIG_DEF}
              pose="center"
              side="right"
              facingOverride={1}
              x={0}
              y={0}
              scale={1.04}
              animate={false}
              hearthGlow={false}
              silhouetteMode={silhouetteMode}
              idPrefix={`${idPrefix}-maysilee`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: -1.5,
                headTiltDeg: -4.0,
                mouthShape: "closed",
                eyeState: frame.blinkClosed ? "squint" : "angry",
                armPose: "down",
                handSwap: "mitten",
                leftArmAngleDelta: 14,
                rightArmAngleDelta: -10,
              }}
            />
            {/* Tiny golden mockingjay-era token pin on lapel */}
            {!silhouetteMode && <circle cx="-6" cy="-42" r="2.8" fill="#F2C84B" stroke="#593F0A" strokeWidth="0.7" />}
          </g>
        </g>
      )}

      {/* Layer 1: Foreground parting real `CharacterRig` citizens flanking camera edges */}
      {showCrowd && (
        <g pointerEvents="none">
          <PartingRigCitizen
            idPrefix={`${idPrefix}-fg-l`}
            x={36 - part * 0.45}
            y={394}
            s={1.42}
            defIdx={0}
            facing={1}
            silhouetteMode={silhouetteMode}
          />
          <PartingRigCitizen
            idPrefix={`${idPrefix}-fg-r`}
            x={650 + part * 0.45}
            y={394}
            s={1.42}
            defIdx={1}
            facing={-1}
            silhouetteMode={silhouetteMode}
          />
        </g>
      )}
    </g>
  );
};
