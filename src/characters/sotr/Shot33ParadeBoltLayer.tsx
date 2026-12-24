import React from "react";
import { type Shot33FrameState } from "../../logic/sotrShot33State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { CAPITOL_ELITE_DEFS } from "./sotrCapitolCast";
import {
  HAYMITCH_MINER_SUIT_DEF,
  LOUELLA_MINER_SUIT_DEF,
  MAYSILEE_MINER_SUIT_DEF,
  WYATT_MINER_SUIT_DEF,
} from "./sotrShot27To32Cast";
import { AntiqueTimberCartProp, BlackParadeHorseProp, MinerHelmetOverlay } from "./props/Shot30To32TrainParadeProps";
import { CapitolAvenueBackdrop, CrimsonFlareBurstProp } from "./props/Shot33To36ParadeMansionProps";

interface Shot33ParadeBoltLayerProps {
  idPrefix: string;
  frame: Shot33FrameState;
  showCartAndHorses: boolean;
  showBalconyElites: boolean;
  showFlaresAndConfetti: boolean;
  showAvenueBackdrop: boolean;
}

export const Shot33ParadeBoltLayer: React.FC<Shot33ParadeBoltLayerProps> = ({
  idPrefix,
  frame,
  showCartAndHorses,
  showBalconyElites,
  showFlaresAndConfetti,
  showAvenueBackdrop,
}) => (
  <g>
    {showAvenueBackdrop && <CapitolAvenueBackdrop idPrefix={idPrefix} flareGlow={frame.flareGlow} />}

    {showBalconyElites && (
      <g>
        {[46, 98, 520, 574, 628].map((bx, i) => {
          const def = CAPITOL_ELITE_DEFS[i % CAPITOL_ELITE_DEFS.length];
          return (
            <g key={bx} transform={`translate(${bx}, 144)`}>
              <CharacterRig
                characterId={def.id}
                definitionOverride={def}
                pose="center"
                side={bx < 343 ? "right" : "left"}
                x={0}
                y={0}
                scale={0.50}
                animate={false}
                hearthGlow={false}
                hideShadow
                idPrefix={`${idPrefix}-elite-${i}`}
                frameOverride={{
                  ...NEUTRAL_CUTOUT_FRAME,
                  eyeState:
                    frame.activeFocus === "bolt"
                      ? (["terrified", "wide", "side-eye", "terrified", "wide"][i] as const)
                      : (["smirk-eye", "neutral", "smirk-eye", "side-eye", "neutral"][i] as const),
                  mouthShape:
                    frame.activeFocus === "bolt"
                      ? (["gasp", "scream", "wavy", "gasp", "ooh"][i] as const)
                      : (["smirk", "small", "smirk", "open", "closed"][i] as const),
                  rightArmAngleDelta: -38 + Math.sin(frame.localTimeSec * 7 + i) * 14,
                  leftArmAngleDelta: 24,
                }}
              />
              {/* Front balcony balustrade bar overlapping elites' boots for true 2.5D depth */}
              <rect x="-24" y="-8" width="48" height="4" rx="1" fill="#D9D0C5" stroke="#3D3632" strokeWidth="0.9" />
            </g>
          );
        })}
      </g>
    )}

    {showCartAndHorses && (
      <g transform={`translate(${frame.cartX.toFixed(1)}, 0)`}>
        <AntiqueTimberCartProp x={186} y={292} wheelRotDeg={frame.wheelRotDeg} scale={1.12} />
        {[
          { def: HAYMITCH_MINER_SUIT_DEF, x: 132, y: 274, s: 0.72, id: "hm", e: "glare" as const, m: "grit" as const },
          { def: LOUELLA_MINER_SUIT_DEF, x: 170, y: 278, s: 0.62, id: "lm", e: "terrified" as const, m: "scream" as const },
          { def: MAYSILEE_MINER_SUIT_DEF, x: 206, y: 274, s: 0.72, id: "mm", e: "terrified" as const, m: "gasp" as const },
          { def: WYATT_MINER_SUIT_DEF, x: 242, y: 274, s: 0.74, id: "wm", e: "squint" as const, m: "frown" as const },
        ].map((t) => (
          <g key={t.id} transform={`translate(${t.x}, ${t.y})`}>
            <CharacterRig
              characterId={t.def.id}
              definitionOverride={t.def}
              pose="center"
              side="right"
              x={0}
              y={0}
              scale={t.s}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-${t.id}`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                eyeState: t.e,
                mouthShape: t.m,
                rightArmAngleDelta: -24,
                leftArmAngleDelta: 18,
              }}
            />
            <g transform={`scale(${t.s})`}>
              <MinerHelmetOverlay y={-102} lampOn />
            </g>
          </g>
        ))}

        <BlackParadeHorseProp x={402} y={266} scale={0.96} stompPhase={frame.horseStompPhase + 0.7} headTossDeg={frame.horseHeadTossDeg - 12} snortOpacity={0.85} />
        <BlackParadeHorseProp x={510} y={268} scale={0.98} stompPhase={frame.horseStompPhase + 2.0} headTossDeg={-frame.horseHeadTossDeg - 14} snortOpacity={0.85} />
        <BlackParadeHorseProp x={388} y={292} scale={1.04} stompPhase={frame.horseStompPhase} headTossDeg={-frame.horseHeadTossDeg - 10} snortOpacity={0.9} />
        <BlackParadeHorseProp x={498} y={294} scale={1.06} stompPhase={frame.horseStompPhase + 1.4} headTossDeg={frame.horseHeadTossDeg - 12} snortOpacity={0.9} />
      </g>
    )}

    {showFlaresAndConfetti && (
      <g>
        <CrimsonFlareBurstProp x={164} y={96} scale={1.2} phase={frame.localTimeSec} />
        <CrimsonFlareBurstProp x={538} y={84} scale={1.35} phase={frame.localTimeSec + 1.2} />
        {frame.flareGlow > 0.35 && <CrimsonFlareBurstProp x={346} y={70} scale={1.0} phase={frame.localTimeSec + 2.4} />}
        {Array.from({ length: 14 }).map((_, i) => (
          <rect
            key={i}
            x={(48 + i * 48) % 660}
            y={(40 + i * 27 + frame.localTimeSec * 46) % 310}
            width="5"
            height="3"
            fill={["#FFE066", "#FF4D8D", "#4CE8FF", "#FFFFFF"][i % 4]}
            transform={`rotate(${(i * 45 + frame.localTimeSec * 80) % 180} ${(48 + i * 48) % 660} ${(40 + i * 27 + frame.localTimeSec * 46) % 310})`}
          />
        ))}
      </g>
    )}
  </g>
);
