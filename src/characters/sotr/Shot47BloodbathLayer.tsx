import React from "react";
import { type Shot47FrameState } from "../../logic/sotrShot46To50State";
import { groundedWalkCycle } from "../../logic/sotrWalkCycle";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import {
  ArenaMeadowHorizonBackdrop,
  SideSpikedCornucopia50,
  ToxicFlowerRows25D,
} from "./props/Shot43To50ArenaProps";
import {
  ARENA_TRIBUTE_DEFS,
  MAYSILEE_ARENA_CLOAK_DEF,
  PANACHE_ARENA_DEF,
} from "./sotrShot41To50Cast";

interface Shot47LayerProps {
  idPrefix: string;
  frame: Shot47FrameState;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
}

export const Shot47BloodbathLayer: React.FC<Shot47LayerProps> = ({
  idPrefix, frame, layerHero, layerSupport, layerFx, layerBackdrop,
}) => {
  const runWalk = groundedWalkCycle.sample(frame.stridePhase, 0.9, 10, 4.5, 22, 1.4);
  return (
    <g>
      {layerBackdrop && (
        <g>
          <ArenaMeadowHorizonBackdrop idPrefix={idPrefix} cloudDrift={frame.localTimeSec * 2.5} wavePhase={frame.localTimeSec * 1.6} />
          <SideSpikedCornucopia50 idPrefix={idPrefix} x={343} y={240} scale={0.96} />
        </g>
      )}

      {layerSupport && (
        <g>
          {/* Clashing background Career & rival pairs set deeper in midground */}
          {[
            { x: 108, def: ARENA_TRIBUTE_DEFS[0], side: "right" as const, prop: "sword" as const },
            { x: 164, def: ARENA_TRIBUTE_DEFS[3], side: "left" as const, prop: "axe" as const },
            { x: 464, def: ARENA_TRIBUTE_DEFS[1], side: "right" as const, prop: "spear" as const },
            { x: 516, def: ARENA_TRIBUTE_DEFS[4], side: "left" as const, prop: "dagger" as const },
          ].map((f, i) => (
            <g key={i} transform={`translate(${f.x}, 306)`}>
              <ellipse cx="0" cy="2" rx="15" ry="3.6" fill="#0B1E12" opacity="0.46" />
              <CharacterRig
                characterId={f.def.id}
                definitionOverride={f.def}
                pose="center"
                side={f.side}
                x={0}
                y={0}
                scale={0.72}
                animate={false}
                hearthGlow={false}
                heldProp={f.prop}
                idPrefix={`${idPrefix}-cl-${i}`}
                frameOverride={{
                  ...NEUTRAL_CUTOUT_FRAME,
                  eyeState: "angry",
                  mouthShape: i % 2 === 0 ? "scream" : "grit",
                  weaponAngleOffset: (i % 2 === 0 ? 1 : -1) * frame.swordAngleDeg * 0.65,
                }}
              />
            </g>
          ))}
        </g>
      )}

      {layerHero && (
        <g>
          {/* Roaring Panache driving forward swinging broadsword */}
          <g transform="translate(274, 336)">
            <ellipse cx="0" cy="3" rx="28" ry="6" fill="#0B1E12" opacity="0.56" />
            <CharacterRig
              characterId="brutus"
              definitionOverride={PANACHE_ARENA_DEF}
              pose="center"
              side="right"
              x={0}
              y={0}
              scale={1.08}
              animate={false}
              hearthGlow={false}
              heldProp="sword"
              idPrefix={`${idPrefix}-panache`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: 10,
                eyeState: "angry",
                mouthShape: "scream",
                weaponAngleOffset: frame.swordAngleDeg,
                combatVfx: "slash",
                vfxIntensity: frame.clashPulse,
              }}
            />
          </g>
          {/* Rival blocking desperately */}
          <g transform="translate(366, 334)">
            <ellipse cx="0" cy="3" rx="22" ry="5" fill="#0B1E12" opacity="0.52" />
            <CharacterRig
              characterId="peeta"
              definitionOverride={ARENA_TRIBUTE_DEFS[2]}
              pose="center"
              side="left"
              x={0}
              y={0}
              scale={0.94}
              animate={false}
              hearthGlow={false}
              heldProp="axe"
              idPrefix={`${idPrefix}-defender`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: -8,
                eyeState: "terrified",
                mouthShape: "gasp",
                weaponAngleOffset: -frame.swordAngleDeg * 0.7,
              }}
            />
          </g>
          {/* Maysilee darting right escaping with wooden blowgun & pack */}
          <g transform={`translate(${frame.maysileeX.toFixed(1)}, ${(332 + runWalk.bodyBounceY).toFixed(1)})`}>
            <ellipse cx="0" cy="2" rx="18" ry="4.4" fill="#0B1E12" opacity="0.5" />
            <rect x="-20" y="-56" width="14" height="22" rx="3" fill="#5C4D3E" stroke="#211A14" strokeWidth="1.2" />
            <CharacterRig
              characterId="katniss"
              definitionOverride={MAYSILEE_ARENA_CLOAK_DEF}
              pose="center"
              side="right"
              x={0}
              y={0}
              scale={0.88}
              animate={false}
              hearthGlow={false}
              heldProp="staff"
              idPrefix={`${idPrefix}-maysilee`}
              frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, ...runWalk, bodyTiltDeg: 10, eyeState: "glare", mouthShape: "grit" }}
            />
          </g>
        </g>
      )}

      <ToxicFlowerRows25D yBase={368} wavePhase={frame.localTimeSec * 2.1} count={18} heightScale={0.95} />

      {layerFx && (
        <g pointerEvents="none">
          {/* Sharp incandescent steel clash sparks between Panache and defender */}
          <g transform="translate(324, 274)" opacity={Math.min(1, 0.36 + frame.clashPulse * 0.64)}>
            <circle cx="0" cy="0" r={10 + frame.clashPulse * 8} fill="#FF9E2C" opacity="0.45" />
            <circle cx="0" cy="0" r="5" fill="#FFFFFF" opacity="0.95" />
            {[
              [-28, -18], [-16, 22], [24, -24], [32, 12], [-2, -34], [10, 26],
            ].map(([sx, sy], i) => (
              <g key={i}>
                <line x1="0" y1="0" x2={sx} y2={sy} stroke="#FF8C24" strokeWidth="3.4" strokeLinecap="round" opacity="0.65" />
                <line x1="0" y1="0" x2={sx * 0.85} y2={sy * 0.85} stroke="#FFFCE0" strokeWidth="1.6" strokeLinecap="round" />
              </g>
            ))}
          </g>
          {/* Meadow dust clouds */}
          <ellipse cx={210 + frame.dustDriftX} cy="340" rx="68" ry="16" fill="#C9B79B" opacity="0.28" />
          <ellipse cx={470 - frame.dustDriftX * 0.6} cy="342" rx="74" ry="18" fill="#C9B79B" opacity="0.24" />
        </g>
      )}
    </g>
  );
};
