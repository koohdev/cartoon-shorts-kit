import React from "react";
import { type Shot32FrameState } from "../../logic/sotrShot32State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import {
  CAPITOL_STYLIST_DEFS,
  HAYMITCH_MINER_SUIT_DEF,
  LOUELLA_MINER_SUIT_DEF,
  MAYSILEE_MINER_SUIT_DEF,
  WYATT_MINER_SUIT_DEF,
} from "./sotrShot27To32Cast";
import {
  AntiqueTimberCartProp,
  BlackParadeHorseProp,
  CapitolPrepTunnelBackdrop,
  MinerHelmetOverlay,
} from "./props/Shot30To32TrainParadeProps";

interface Shot32PrepTunnelLayerProps {
  idPrefix: string;
  frame: Shot32FrameState;
  showTributesAndStylists: boolean;
  showCartAndHorses: boolean;
  showTunnelAndSkyline: boolean;
  showDustAndSnortFx: boolean;
}

export const Shot32PrepTunnelLayer: React.FC<Shot32PrepTunnelLayerProps> = ({
  idPrefix,
  frame,
  showTributesAndStylists,
  showCartAndHorses,
  showTunnelAndSkyline,
  showDustAndSnortFx,
}) => (
  <g transform={`translate(${frame.dollyX.toFixed(1)}, 0)`}>
    {showTunnelAndSkyline && (
      <CapitolPrepTunnelBackdrop idPrefix={idPrefix} neonPulse={frame.neonPulse} />
    )}

    {showCartAndHorses && (
      <g>
        {/* Antique wooden District 12 cart */}
        <AntiqueTimberCartProp x={238} y={292} wheelRotDeg={frame.wheelRotDeg} scale={1.12} />

        {/* Back row of the 2x2 team of 4 wild black parade horses */}
        <BlackParadeHorseProp
          x={448}
          y={270}
          scale={0.96}
          stompPhase={frame.horseStompPhase + 0.8}
          headTossDeg={frame.horseHeadTossDeg * 0.9}
          snortOpacity={showDustAndSnortFx ? frame.snortOpacity * 0.72 : 0}
        />
        <BlackParadeHorseProp
          x={556}
          y={272}
          scale={0.98}
          stompPhase={frame.horseStompPhase + 2.1}
          headTossDeg={-frame.horseHeadTossDeg * 0.85}
          snortOpacity={showDustAndSnortFx ? frame.snortOpacity * 0.8 : 0}
        />
        {/* Front row of the 2x2 team of 4 wild black parade horses */}
        <BlackParadeHorseProp
          x={434}
          y={292}
          scale={1.04}
          stompPhase={frame.horseStompPhase}
          headTossDeg={-frame.horseHeadTossDeg}
          snortOpacity={showDustAndSnortFx ? frame.snortOpacity : 0}
        />
        <BlackParadeHorseProp
          x={546}
          y={294}
          scale={1.06}
          stompPhase={frame.horseStompPhase + 1.5}
          headTossDeg={frame.horseHeadTossDeg}
          snortOpacity={showDustAndSnortFx ? frame.snortOpacity : 0}
        />
      </g>
    )}

    {showTributesAndStylists && (
      <g>
        {/* Four District 12 tributes dressed in black coal miner parade suits & glowing miner helmets */}
        {[
          { def: HAYMITCH_MINER_SUIT_DEF, x: 184, y: 274, s: 0.72, id: "hm", side: "right" as const, hY: -102 },
          { def: LOUELLA_MINER_SUIT_DEF, x: 222, y: 278, s: 0.62, id: "lm", side: "right" as const, hY: -100 },
          { def: MAYSILEE_MINER_SUIT_DEF, x: 258, y: 274, s: 0.72, id: "mm", side: "right" as const, hY: -102 },
          { def: WYATT_MINER_SUIT_DEF, x: 294, y: 274, s: 0.74, id: "wm", side: "right" as const, hY: -104 },
        ].map((t) => (
          <g key={t.id} transform={`translate(${t.x}, ${t.y})`}>
            <CharacterRig
              characterId={t.def.id}
              definitionOverride={t.def}
              pose="center"
              side={t.side}
              x={0}
              y={0}
              scale={t.s}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-${t.id}`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                eyeState:
                  t.id === "hm"
                    ? "glare"
                    : t.id === "lm"
                      ? "terrified"
                      : t.id === "mm"
                        ? "side-eye"
                        : "downcast",
                mouthShape:
                  t.id === "hm"
                    ? "grit"
                    : t.id === "lm"
                      ? "wavy"
                      : t.id === "mm"
                        ? "frown"
                        : "flat",
                leftArmAngleDelta: 8,
                rightArmAngleDelta: -10,
              }}
            />
            <g transform={`scale(${t.s})`}>
              <MinerHelmetOverlay y={t.hY} lampOn />
            </g>
          </g>
        ))}

        {/* Exactly 3 flamboyant neon-haired Capitol stylists strapping suits & helmets */}
        {CAPITOL_STYLIST_DEFS.map((def, i) => {
          const sx = [126, 238, 344][i];
          const armWave = Math.sin(frame.stylistPhase + i * 1.9) * 14;
          return (
            <g key={def.landmarkId} transform={`translate(${sx}, 340)`}>
              <ellipse cx="0" cy="2" rx="16" ry="4" fill="#0B090C" opacity="0.52" />
              <CharacterRig
                characterId={def.id}
                definitionOverride={def}
                pose="center"
                side={i === 2 ? "left" : "right"}
                x={0}
                y={0}
                scale={0.82}
                animate={false}
                hearthGlow={false}
                idPrefix={`${idPrefix}-stylist-${i}`}
                frameOverride={{
                  ...NEUTRAL_CUTOUT_FRAME,
                  eyeState: (["smirk-eye", "squint", "wide"][i] as const),
                  mouthShape: (["smirk", "small", "open"][i] as const),
                  rightArmAngleDelta: -26 + armWave,
                  leftArmAngleDelta: 18 - armWave * 0.6,
                }}
              />
            </g>
          );
        })}
      </g>
    )}

    {showDustAndSnortFx && (
      <g opacity="0.22" pointerEvents="none">
        <ellipse cx="468" cy="340" rx="22" ry="6" fill="#C9BEB0" />
        <ellipse cx="586" cy="342" rx="26" ry="7" fill="#B8AC9C" />
        <ellipse cx="318" cy="344" rx="14" ry="4" fill="#FFE082" opacity="0.45" />
      </g>
    )}
  </g>
);
