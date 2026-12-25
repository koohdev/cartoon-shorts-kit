import React from "react";
import { type Shot41FrameState } from "../../logic/sotrShot41To45State";
import { groundedWalkCycle } from "../../logic/sotrWalkCycle";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { TrainingGymBackdrop } from "./props/Shot37To40QuartersGymProps";
import { ElectricStunArcProp, GamemakerBalconyOverlay, GamemakerGlassFrontOverlay } from "./props/Shot41To42GymLoungeProps";
import { PeacekeeperGuard } from "./Shot8PeacekeepersStage";
import { YOUNG_HAYMITCH_HOME_RIG_DEF } from "./sotrShot10Cast";
import { CAREER_GYM_DEFS } from "./sotrShot33To40Cast";
import { GAMEMAKER_OFFICIAL_DEF, PANACHE_BARKER_GYM_DEF } from "./sotrShot41To50Cast";

interface Shot41LayerProps {
  idPrefix: string;
  frame: Shot41FrameState;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
}

export const Shot41BrawlLayer: React.FC<Shot41LayerProps> = ({
  idPrefix, frame, layerHero, layerSupport, layerFx, layerBackdrop,
}) => {
  const dragWalk = groundedWalkCycle.sample(frame.stridePhase, frame.dragT > 0.05 ? 0.85 : 0.4, 6, 3.2, 12, 1.0);
  return (
    <g>
      {layerBackdrop && (
        <g>
          <TrainingGymBackdrop idPrefix={idPrefix} />
          <GamemakerBalconyOverlay idPrefix={idPrefix} />
          {/* 3 watching Capitol Gamemakers genuinely standing inside behind balcony glass */}
          {[246, 342, 434].map((gx, i) => (
            <g key={gx} transform={`translate(${gx}, 92)`} opacity="0.88">
              <CharacterRig
                characterId="beetee"
                definitionOverride={GAMEMAKER_OFFICIAL_DEF}
                pose="center"
                side={i === 2 ? "left" : "right"}
                x={0}
                y={0}
                scale={0.44}
                animate={false}
                hearthGlow={false}
                hideShadow
                idPrefix={`${idPrefix}-gm-${i}`}
                frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "squint", mouthShape: "flat" }}
              />
            </g>
          ))}
          <GamemakerGlassFrontOverlay idPrefix={idPrefix} />
        </g>
      )}

      {layerSupport && (
        <g>
          {/* Scattering shocked tributes kept clear of the weapon rack */}
          {CAREER_GYM_DEFS.slice(0, 2).map((def, i) => (
            <g key={def.landmarkId} transform={`translate(${(i === 0 ? 108 - frame.lungeT * 18 : 498 + frame.lungeT * 12).toFixed(1)}, 296)`}>
              <ellipse cx="0" cy="2" rx="14" ry="3.5" fill="#181615" opacity="0.44" />
              <CharacterRig
                characterId={def.id}
                definitionOverride={def}
                pose="center"
                side={i === 0 ? "right" : "left"}
                x={0}
                y={0}
                scale={0.68}
                animate={false}
                hearthGlow={false}
                idPrefix={`${idPrefix}-scat-${i}`}
                frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "wide", mouthShape: "gasp", leftArmAngleDelta: -22, rightArmAngleDelta: 22 }}
              />
            </g>
          ))}
          {/* Rattling weapon rack accent */}
          <g transform={`translate(592, 232) rotate(${frame.rackShakeDeg.toFixed(1)})`} opacity="0.9">
            <line x1="-22" y1="-58" x2="-18" y2="20" stroke="#CFD9E6" strokeWidth="2.4" />
            <line x1="12" y1="-58" x2="18" y2="20" stroke="#CFD9E6" strokeWidth="2.4" />
          </g>
        </g>
      )}

      {layerHero && (
        <g>
          {/* Ducking / counter-striking Haymitch */}
          <g transform={`translate(${frame.haymitchX.toFixed(1)}, ${(336 + frame.lungeT * 8).toFixed(1)})`}>
            <ellipse cx="0" cy="2" rx="22" ry="5" fill="#181615" opacity="0.52" />
            <CharacterRig
              characterId="peeta"
              definitionOverride={YOUNG_HAYMITCH_HOME_RIG_DEF}
              pose="center"
              side="right"
              x={0}
              y={0}
              scale={0.96}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-haymitch`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: frame.lungeT * 10 - frame.stunT * 6,
                eyeState: "angry",
                mouthShape: "grit",
                leftArmAngleDelta: -28 - frame.lungeT * 20,
                rightArmAngleDelta: 22 - frame.lungeT * 52,
              }}
            />
          </g>

          {/* Towering lunging / convulsing Panache Barker */}
          <g transform={`translate(${frame.panacheX.toFixed(1)}, ${(336 + frame.stunT * 12).toFixed(1)}) rotate(${frame.panacheTiltDeg.toFixed(1)})`}>
            <ellipse cx="0" cy="3" rx="28" ry="6.2" fill="#181615" opacity="0.56" />
            <CharacterRig
              characterId="brutus"
              definitionOverride={PANACHE_BARKER_GYM_DEF}
              pose="center"
              side="left"
              x={0}
              y={0}
              scale={1.08}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-panache`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                eyeState: frame.stunT > 0.25 ? "terrified" : "angry",
                mouthShape: frame.stunT > 0.25 ? "scream" : "wide",
                leftArmAngleDelta: frame.stunT > 0.25 ? -36 : 48,
                rightArmAngleDelta: frame.stunT > 0.25 ? 36 : -44,
              }}
            />
          </g>

          {/* 2 white Peacekeepers jamming crackling stun batons into Panache */}
          {frame.guardAdvanceT > 0.05 && (
            <g>
              <g transform={`translate(${(frame.panacheX + 68 - frame.guardAdvanceT * 10).toFixed(1)}, ${(336 + dragWalk.bodyBounceY).toFixed(1)})`}>
                <PeacekeeperGuard x={0} y={0} scale={0.86} side="left" rifleShiftDeg={-18} idPrefix={`${idPrefix}-pk1`} />
              </g>
              <g transform={`translate(${(frame.panacheX - 78 + (1 - frame.guardAdvanceT) * 28).toFixed(1)}, ${(336 + dragWalk.bodyBounceY).toFixed(1)})`}>
                <PeacekeeperGuard x={0} y={0} scale={0.84} side="right" rifleShiftDeg={22} idPrefix={`${idPrefix}-pk2`} />
              </g>
            </g>
          )}
        </g>
      )}

      {layerFx && (
        <g pointerEvents="none">
          {/* Chalk dust explosion clouds */}
          <ellipse cx={frame.panacheX - 24} cy="336" rx={38 * frame.chalkPuff} ry={14 * frame.chalkPuff} fill="#F2EDE2" opacity={0.28 * Math.min(1, frame.chalkPuff)} />
          <ellipse cx={frame.haymitchX + 18} cy="338" rx={32 * frame.chalkPuff} ry={11 * frame.chalkPuff} fill="#F2EDE2" opacity={0.24 * Math.min(1, frame.chalkPuff)} />
          {/* Crackling bright blue stun baton voltage arcs */}
          {frame.arcFlicker > 0.05 && (
            <>
              <ElectricStunArcProp x={frame.panacheX - 24} y={292} scale={1.15} intensity={frame.arcFlicker} />
              <ElectricStunArcProp x={frame.panacheX + 26} y={288} scale={1.0} intensity={frame.arcFlicker * 0.9} />
            </>
          )}
        </g>
      )}
    </g>
  );
};
