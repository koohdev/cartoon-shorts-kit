import React from "react";
import { type Shot43FrameState } from "../../logic/sotrShot41To45State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import {
  ArenaMeadowHorizonBackdrop,
  LaunchPedestalPadProp,
  SideSpikedCornucopia50,
} from "./props/Shot43To50ArenaProps";
import { ARENA_TRIBUTE_DEFS, HAYMITCH_ARENA_CLOAK_DEF } from "./sotrShot41To50Cast";

interface Shot43LayerProps {
  idPrefix: string;
  frame: Shot43FrameState;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
}

export const Shot43LiftLayer: React.FC<Shot43LayerProps> = ({
  idPrefix, frame, layerHero, layerSupport, layerFx, layerBackdrop,
}) => (
  <g>
    {layerBackdrop && (
      <g transform={`translate(0, ${frame.worldOffsetY.toFixed(1)})`}>
        <ArenaMeadowHorizonBackdrop idPrefix={idPrefix} cloudDrift={frame.localTimeSec * 4} wavePhase={frame.localTimeSec * 1.8} />
        <SideSpikedCornucopia50 idPrefix={idPrefix} x={343} y={248} scale={0.72} />
      </g>
    )}

    {layerSupport && (
      <g transform={`translate(0, ${frame.worldOffsetY.toFixed(1)})`}>
        {/* Flanking white-cloaked tributes blinking in the blinding daylight */}
        {[96, 178, 508, 590].map((tx, i) => {
          const def = ARENA_TRIBUTE_DEFS[i % ARENA_TRIBUTE_DEFS.length];
          return (
            <g key={tx} transform={`translate(${tx}, ${296 + (i === 0 || i === 3 ? 6 : 0)})`}>
              <LaunchPedestalPadProp x={0} y={2} scale={0.58} />
              <CharacterRig
                characterId={def.id}
                definitionOverride={def}
                pose="center"
                side={tx < 343 ? "right" : "left"}
                x={0}
                y={0}
                scale={0.62}
                animate={false}
                hearthGlow={false}
                idPrefix={`${idPrefix}-tr-${i}`}
                frameOverride={{
                  ...NEUTRAL_CUTOUT_FRAME,
                  eyeState: "wide",
                  mouthShape: "ooh",
                  leftArmAngleDelta: frame.windSway * 5,
                }}
              />
            </g>
          );
        })}
      </g>
    )}

    {/* Dark riveted subterranean launch tube framing opening */}
    {frame.liftT < 0.92 && (
      <g opacity={(1 - frame.liftT * 0.96).toFixed(2)} pointerEvents="none">
        <rect x="-120" y="-40" width="248" height="440" fill="#13161E" stroke="#2D3542" strokeWidth="4" />
        <rect x="558" y="-40" width="248" height="440" fill="#13161E" stroke="#2D3542" strokeWidth="4" />
        {[40, 120, 200, 280, 360].map((ry) => (
          <g key={ry}>
            <line x1="0" y1={ry} x2="128" y2={ry} stroke="#363E4D" strokeWidth="3" />
            <line x1="558" y1={ry} x2="686" y2={ry} stroke="#363E4D" strokeWidth="3" />
          </g>
        ))}
      </g>
    )}

    {layerHero && (
      <g transform={`translate(343, ${(338 + frame.pedestalOffsetY).toFixed(1)})`}>
        <LaunchPedestalPadProp x={0} y={2} scale={1.18} />
        <CharacterRig
          characterId="peeta"
          definitionOverride={HAYMITCH_ARENA_CLOAK_DEF}
          pose="center"
          side="right"
          x={0}
          y={0}
          scale={1.06}
          animate={false}
          hearthGlow={false}
          idPrefix={`${idPrefix}-haymitch`}
          frameOverride={{
            ...NEUTRAL_CUTOUT_FRAME,
            eyeState: frame.liftT > 0.55 ? "squint" : "wide",
            mouthShape: "closed",
            headTiltDeg: -4 + frame.windSway * 2,
            leftArmAngleDelta: -18 - frame.windSway * 6,
            rightArmAngleDelta: 14,
          }}
        />
      </g>
    )}

    {layerFx && (
      <g pointerEvents="none">
        {/* Daylight bloom pouring down as hatch opens */}
        <polygon
          points="128,0 558,0 640,386 46,386"
          fill="#FFF8DC"
          opacity={(0.22 * frame.daylightBloom * (1 - frame.liftT * 0.65)).toFixed(2)}
        />
        {/* Floating sunlit yellow meadow pollen */}
        {[
          [184, 146], [268, 210], [422, 168], [512, 232], [312, 114], [462, 128],
        ].map(([px, py], i) => (
          <circle
            key={i}
            cx={px + Math.sin(frame.localTimeSec + i * 2) * 14}
            cy={py + Math.cos(frame.localTimeSec * 0.8 + i) * 8}
            r="2.2"
            fill="#FFF2A6"
            opacity={(0.55 * frame.daylightBloom).toFixed(2)}
          />
        ))}
      </g>
    )}
  </g>
);
