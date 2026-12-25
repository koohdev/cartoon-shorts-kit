import React from "react";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { SideArenaTree25D, MossyBoulder25D } from "./props/ArenaForest25DProps";
import { HedgeWallHorizon25D } from "./props/Shot67To70VolcanoProps";
import {
  ArenaWeaponProp,
  HedgeMazeCorridor25D,
  WhiteRabbitArenaProp,
} from "./props/Shot71To76MazeAndMuttProps";
import {
  ANGLER_ARENA_DEF,
  BARBA_ARENA_DEF,
  HAYMITCH_ASH_ARENA_DEF,
  PANACHE_ARENA_DEF,
} from "./sotrShot67To82Cast";
import {
  type Shot71FrameState,
  type Shot72FrameState,
  type Shot73FrameState,
  type Shot74FrameState,
} from "../../logic/sotrShot67To74State";

interface CommonLayerProps {
  idPrefix: string;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
}

/* ── SHOT 71: Slick Black Lava Crust Toward Northern Hedge Wall ──────────── */
export const Shot71LavaRunLayer: React.FC<CommonLayerProps & { frame: Shot71FrameState }> = ({
  idPrefix, frame: f, layerHero, layerSupport, layerFx, layerBackdrop,
}) => {
  const s = Math.sin(f.stridePhase);
  return (
    <g>
      {layerBackdrop && (
        <g>
          <HedgeWallHorizon25D y={248} height={122} gapCenterX={524} gapWidth={82} />
          {/* Half obsidian cooled lava / half rain-washed emerald woods */}
          <polygon points="-20,248 418,248 340,386 -20,386" fill="#181C24" />
          <polygon points="418,248 710,248 710,386 340,386" fill="#2A5E29" />
          {/* Glowing orange fissure cracks beneath slick black crust */}
          <path d="M24,296 L168,284 L268,318 L340,308 M112,354 L238,342 L318,368" fill="none" stroke="#FF6B24" strokeWidth="2.6" opacity="0.68" />
        </g>
      )}
      {layerSupport && (
        <g>
          <SideArenaTree25D x={622} y={292} scale={0.94} variant="pine" />
          <MossyBoulder25D x={122} y={328} scale={0.8} />
        </g>
      )}
      {layerHero && (
        <g transform={`translate(${f.haymitchX.toFixed(1)}, ${(326 + f.leapArcY).toFixed(1)})`}>
          <ellipse cx="0" cy={(4 - f.leapArcY).toFixed(1)} rx="28" ry="6" fill="#0B0E12" opacity="0.5" />
          <CharacterRig
            characterId="beetee"
            definitionOverride={HAYMITCH_ASH_ARENA_DEF}
            pose="center"
            side="right"
            facingOverride={1}
            x={0}
            y={0}
            scale={1.06}
            animate={false}
            idPrefix={`${idPrefix}-hay71`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              bodyTiltDeg: 14,
              leftFootX: s * 9,
              rightFootX: -s * 9,
              leftFootY: Math.min(0, -s * 5),
              rightFootY: Math.min(0, s * 5),
              armPose: "reach",
              leftArmAngleDelta: -s * 22,
              rightArmAngleDelta: s * 22,
              eyeState: "glare",
            }}
          />
          <ArenaWeaponProp kind="axe" x={22} y={-34} angleDeg={32 + s * 10} scale={0.96} />
        </g>
      )}
      {layerFx && (
        <g pointerEvents="none" opacity={(0.28 * f.steamAmt).toFixed(2)}>
          {[112, 224, 308].map((sx, i) => (
            <ellipse key={i} cx={sx} cy={292 - ((f.localTimeSec * 22 + i * 16) % 34)} rx="24" ry="8" fill="#D5DEE8" />
          ))}
        </g>
      )}
    </g>
  );
};

/* ── SHOT 72: Hedge Maze Exit & Three-Career Ambush ──────────────────────── */
export const Shot72MazeAmbushLayer: React.FC<CommonLayerProps & { frame: Shot72FrameState }> = ({
  idPrefix, frame: f, layerHero, layerSupport, layerFx, layerBackdrop,
}) => {
  const s = Math.sin(f.stridePhase);
  return (
    <g>
      {layerBackdrop && <HedgeMazeCorridor25D horizonY={232} />}
      {layerSupport && (
        <g>
          <WhiteRabbitArenaProp x={f.rabbitX} y={322 + f.rabbitHopY} scale={0.95} />
          {/* Barba (left-mid ambush) */}
          <g transform={`translate(${(152 - (1 - f.ambushT) * 72).toFixed(1)}, 322)`}>
            <ellipse cx="0" cy="4" rx="28" ry="6" fill="#0B1F11" opacity="0.54" />
            <CharacterRig
              characterId="enobaria"
              definitionOverride={BARBA_ARENA_DEF}
              pose="center"
              side="right"
              facingOverride={1}
              x={0}
              y={0}
              scale={1.06}
              animate={false}
              idPrefix={`${idPrefix}-barba`}
              frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: 10, leftFootX: s * 6, rightFootX: -s * 6, eyeState: "angry", mouthShape: "scream", armPose: "reach" }}
            />
            <ArenaWeaponProp kind="trident" x={28} y={-32} angleDeg={64} scale={0.9} />
          </g>
          {/* Angler (right-mid ambush) */}
          <g transform={`translate(${(548 + (1 - f.ambushT) * 68).toFixed(1)}, 324)`}>
            <ellipse cx="0" cy="4" rx="28" ry="6" fill="#0B1F11" opacity="0.54" />
            <CharacterRig
              characterId="finnick"
              definitionOverride={ANGLER_ARENA_DEF}
              pose="center"
              side="left"
              facingOverride={-1}
              x={0}
              y={0}
              scale={1.04}
              animate={false}
              idPrefix={`${idPrefix}-angler`}
              frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: -10, leftFootX: -s * 6, rightFootX: s * 6, eyeState: "angry", mouthShape: "grit", armPose: "reach" }}
            />
            <ArenaWeaponProp kind="blade" x={-24} y={-30} angleDeg={-52} scale={1.12} />
          </g>
          {/* Towering Panache bursting center-right */}
          <g transform={`translate(${(464 + (1 - f.ambushT) * 56).toFixed(1)}, 306)`} opacity={Math.min(1, 0.2 + f.ambushT * 0.9).toFixed(2)}>
            <ellipse cx="0" cy="4" rx="34" ry="7" fill="#0B1F11" opacity="0.55" />
            <CharacterRig
              characterId="brutus"
              definitionOverride={PANACHE_ARENA_DEF}
              pose="center"
              side="left"
              facingOverride={-1}
              x={0}
              y={0}
              scale={1.18}
              animate={false}
              idPrefix={`${idPrefix}-pan`}
              frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: -8, eyeState: "angry", mouthShape: "scream", armPose: "reach", leftArmAngleDelta: 24 }}
            />
            <ArenaWeaponProp kind="broadsword" x={-30} y={-40} angleDeg={-38} scale={0.96} />
          </g>
        </g>
      )}
      {layerHero && (
        <g transform="translate(324, 326)">
          <ellipse cx="0" cy="4" rx="30" ry="6.5" fill="#0B1F11" opacity="0.56" />
          <CharacterRig
            characterId="beetee"
            definitionOverride={HAYMITCH_ASH_ARENA_DEF}
            pose="center"
            side="right"
            facingOverride={1}
            x={0}
            y={0}
            scale={1.12}
            animate={false}
            idPrefix={`${idPrefix}-hay72`}
            frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: -4, eyeState: "wide", mouthShape: "gasp", armPose: "reach", rightArmAngleDelta: -26 }}
          />
          <ArenaWeaponProp kind="axe" x={26} y={-42} angleDeg={14} scale={1.06} />
        </g>
      )}
      {layerFx && (
        <g pointerEvents="none">
          <MossyBoulder25D x={54} y={356} scale={0.9} />
        </g>
      )}
    </g>
  );
};

/* ── SHOT 73: Close-Quarters Duel — Blocks Barba & Stops Angler ──────────── */
export const Shot73DuelLayer: React.FC<CommonLayerProps & { frame: Shot73FrameState }> = ({
  idPrefix, frame: f, layerHero, layerSupport, layerFx, layerBackdrop,
}) => (
  <g>
    {layerBackdrop && (
      <g>
        <HedgeWallHorizon25D y={232} height={154} />
        <path d="M-20,232 L710,232 L710,386 L-20,386 Z" fill="#3C8736" />
        <path d="M-20,282 Q240,264 710,282 L710,386 L-20,386 Z" fill="#2E6B29" />
      </g>
    )}
    {layerSupport && (
      <g>
        {/* Panache advancing behind duel */}
        <g transform={`translate(${(586 - f.panacheAdvanceT * 84).toFixed(1)}, 304)`}>
          <CharacterRig
            characterId="brutus"
            definitionOverride={PANACHE_ARENA_DEF}
            pose="center"
            side="left"
            facingOverride={-1}
            x={0}
            y={0}
            scale={1.06}
            animate={false}
            idPrefix={`${idPrefix}-pan73`}
            frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: -10, eyeState: "angry", mouthShape: "scream", armPose: "reach" }}
          />
          <ArenaWeaponProp kind="broadsword" x={-26} y={-40} angleDeg={-24} scale={0.95} />
        </g>
        {/* Barba falling left after trident block */}
        <g transform={`translate(${(178 - f.barbaFallT * 24).toFixed(1)}, ${(326 + f.barbaFallT * 18).toFixed(1)}) rotate(${(-f.barbaFallT * 52).toFixed(1)})`}>
          <CharacterRig
            characterId="enobaria"
            definitionOverride={BARBA_ARENA_DEF}
            pose="center"
            side="right"
            facingOverride={1}
            x={0}
            y={0}
            scale={1.12}
            animate={false}
            idPrefix={`${idPrefix}-barba73`}
            frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "wide", mouthShape: "gasp", armPose: "reach" }}
          />
          <ArenaWeaponProp kind="trident" x={30} y={-28} angleDeg={42 + f.barbaFallT * 40} scale={0.96} />
        </g>
        {/* Angler dropping right */}
        <g transform={`translate(${(452 + f.anglerFallT * 28).toFixed(1)}, ${(328 + f.anglerFallT * 16).toFixed(1)}) rotate(${(f.anglerFallT * 48).toFixed(1)})`}>
          <CharacterRig
            characterId="finnick"
            definitionOverride={ANGLER_ARENA_DEF}
            pose="center"
            side="left"
            facingOverride={-1}
            x={0}
            y={0}
            scale={1.1}
            animate={false}
            idPrefix={`${idPrefix}-ang73`}
            frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "closed", mouthShape: "scream" }}
          />
        </g>
      </g>
    )}
    {layerHero && (
      <g transform="translate(316, 328)">
        <ellipse cx="0" cy="4" rx="34" ry="7" fill="#0B1F11" opacity="0.56" />
        <CharacterRig
          characterId="beetee"
          definitionOverride={HAYMITCH_ASH_ARENA_DEF}
          pose="center"
          side="right"
          facingOverride={1}
          x={0}
          y={0}
          scale={1.22}
          animate={false}
          idPrefix={`${idPrefix}-hay73`}
          frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: 8, eyeState: "angry", mouthShape: "grit", armPose: "reach", rightArmAngleDelta: f.axeAngleDeg }}
        />
        <ArenaWeaponProp kind="axe" x={28} y={-38} angleDeg={f.axeAngleDeg + 46} scale={1.14} />
      </g>
    )}
    {layerFx && f.clashSpark > 0.15 && (
      <g transform="translate(274, 276)" stroke="#FFE88C" strokeWidth="2.4" strokeLinecap="round" opacity={Math.min(1, f.clashSpark).toFixed(2)}>
        <line x1="-18" y1="-12" x2="18" y2="12" />
        <line x1="14" y1="-18" x2="-14" y2="16" />
        <circle r="7" fill="#FFFFFF" stroke="none" opacity="0.72" />
      </g>
    )}
  </g>
);

/* ── SHOT 74: Panache Overpowers Haymitch — Poison Dart Strikes! ─────────── */
export const Shot74DartSaveLayer: React.FC<CommonLayerProps & { frame: Shot74FrameState }> = ({
  idPrefix, frame: f, layerHero, layerSupport, layerFx, layerBackdrop,
}) => {
  const dartX = 92 + f.dartFlightT * 276;
  return (
    <g>
      {layerBackdrop && (
        <g>
          <HedgeWallHorizon25D y={236} height={158} />
          <path d="M-20,236 L710,236 L710,386 L-20,386 Z" fill="#3B8235" />
          <SideArenaTree25D x={88} y={290} scale={1.0} variant="oak" />
        </g>
      )}
      {layerSupport && (
        <g>
          {/* Dropped spinning axe landing in buttercups */}
          <ArenaWeaponProp
            kind="axe"
            x={198 - f.axeSpinT * 64}
            y={284 + f.axeSpinT * 62}
            angleDeg={f.axeSpinT * 420}
            scale={1.0}
          />
          {/* Cornered Haymitch flat on wet grass */}
          <g transform="translate(254, 342) rotate(-14)">
            <ellipse cx="0" cy="4" rx="34" ry="7" fill="#0B1F11" opacity="0.52" />
            <CharacterRig
              characterId="beetee"
              definitionOverride={HAYMITCH_ASH_ARENA_DEF}
              pose="center"
              side="right"
              facingOverride={1}
              x={0}
              y={0}
              scale={1.16}
              animate={false}
              idPrefix={`${idPrefix}-hay74`}
              frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: -16, eyeState: "wide", mouthShape: "gasp", armPose: "reach" }}
            />
          </g>
        </g>
      )}
      {layerHero && (
        <g transform={`translate(${(392 + f.panacheFallT * 22).toFixed(1)}, ${(330 + f.panacheFallT * 18).toFixed(1)}) rotate(${(f.panacheFallT * 26).toFixed(1)})`}>
          <ellipse cx="0" cy="4" rx="40" ry="8.5" fill="#0B1F11" opacity="0.58" />
          <CharacterRig
            characterId="brutus"
            definitionOverride={PANACHE_ARENA_DEF}
            pose="center"
            side="left"
            facingOverride={-1}
            x={0}
            y={0}
            scale={1.38}
            animate={false}
            idPrefix={`${idPrefix}-pan74`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              bodyTiltDeg: f.dartHitT > 0.2 ? 8 : -8,
              eyeState: f.dartHitT > 0.2 ? "wide" : "angry",
              mouthShape: f.dartHitT > 0.2 ? "gasp" : "scream",
              armPose: "reach",
              leftArmAngleDelta: f.dartHitT > 0.2 ? -30 : 28,
            }}
          />
          <ArenaWeaponProp kind="broadsword" x={-44} y={-52} angleDeg={f.swordRaiseDeg} scale={1.12} />
          {/* Embedded green poison dart after impact */}
          {f.dartHitT > 0.2 && (
            <line x1="-28" y1="-56" x2="-10" y2="-52" stroke="#42F575" strokeWidth="2.4" strokeLinecap="round" />
          )}
        </g>
      )}
      {layerFx && f.dartFlightT > 0.02 && f.dartHitT < 0.2 && (
        <g pointerEvents="none">
          <line x1={dartX - 28} y1="252" x2={dartX + 8} y2="252" stroke="#7BFF9E" strokeWidth="3.0" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};
