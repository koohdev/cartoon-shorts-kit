import React from "react";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { SideArenaTree25D, MossyBoulder25D } from "./props/ArenaForest25DProps";
import {
  ChemicalLavaRiver25D,
  EruptingVolcanoPeak25D,
  FlappingBermHatch25D,
  GamemakerSwitchBay25D,
  HedgeWallHorizon25D,
  SparkingAppleTree25D,
} from "./props/Shot67To70VolcanoProps";
import { ArenaWeaponProp } from "./props/Shot71To76MazeAndMuttProps";
import {
  GAMEMAKER_TECH_A_DEF,
  GAMEMAKER_TECH_B_DEF,
  HAYMITCH_ARENA_CLOAK_DEF,
  HAYMITCH_ASH_ARENA_DEF,
  VOLCANO_FLEE_DEFS,
} from "./sotrShot67To82Cast";
import {
  type Shot67FrameState,
  type Shot68FrameState,
  type Shot69FrameState,
  type Shot70FrameState,
} from "../../logic/sotrShot67To74State";

interface CommonLayerProps {
  idPrefix: string;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
}

const SwayingGrassRow: React.FC<{ y: number; color: string; sway?: number; count?: number }> = ({
  y,
  color,
  sway = 0,
  count = 26,
}) => (
  <g pointerEvents="none">
    {Array.from({ length: count }).map((_, i) => {
      const gx = i * (706 / count);
      const h = 16 + (i % 4) * 7;
      const lean = Math.sin(sway + i * 0.6) * 4;
      return (
        <path
          key={i}
          d={`M${gx.toFixed(1)},${y} Q${(gx + lean).toFixed(1)},${y - h * 0.6} ${(gx + lean * 1.4).toFixed(1)},${y - h}`}
          fill="none"
          stroke={color}
          strokeWidth={2.2 + (i % 2) * 0.8}
          strokeLinecap="round"
        />
      );
    })}
  </g>
);

/* ── SHOT 67: Arena Breaks — Sparking Apple Tree & Real Stars ────────────── */
export const Shot67MalfunctionLayer: React.FC<CommonLayerProps & { frame: Shot67FrameState }> = ({
  idPrefix, frame: f, layerHero, layerSupport, layerFx, layerBackdrop,
}) => (
  <g transform={`translate(0, ${f.shakeY.toFixed(1)})`}>
    {layerBackdrop && (
      <g>
        {/* Broken artificial sky panels revealing deep black real starfield */}
        <g opacity={Math.min(1, f.skyGlitch * 1.15).toFixed(2)}>
          <polygon points="0,0 240,0 218,86 0,94" fill="#050812" stroke="#2D7AB8" strokeWidth="1.2" opacity="0.88" />
          <polygon points="274,0 518,0 492,102 252,78" fill="#040710" stroke="#2D7AB8" strokeWidth="1.2" opacity="0.82" />
          <polygon points="546,0 686,0 686,118 524,88" fill="#060914" stroke="#2D7AB8" strokeWidth="1.2" opacity="0.90" />
          {[[42, 22], [116, 48], [184, 18], [312, 34], [386, 16], [442, 54], [588, 28], [642, 62], [612, 14]].map(([sx, sy], i) => (
            <circle key={i} cx={sx} cy={sy} r={i % 3 === 0 ? 1.8 : 1.1} fill="#FFFFFF" opacity={(0.65 + 0.35 * Math.sin(f.localTimeSec * 4 + i)).toFixed(2)} />
          ))}
        </g>
        <SideArenaTree25D x={74} y={272} scale={1.1} variant="deep" />
        <SideArenaTree25D x={198} y={266} scale={0.85} variant="pine" />
        <path d="M-20,256 Q180,236 340,252 T710,248 L710,386 L-20,386 Z" fill="#183823" />
        <path d="M-20,282 Q240,264 710,288 L710,386 L-20,386 Z" fill="#112A1B" />
        {/* Steaming cracked brook */}
        <path d="M-20,326 Q180,312 310,324 T710,318 L710,342 Q400,336 220,348 T-20,342 Z" fill="#2A5E7A" opacity="0.72" />
      </g>
    )}
    {layerSupport && (
      <g>
        <SparkingAppleTree25D x={510} y={288} scale={1.12} sparkIntensity={f.sparkIntensity} pulseTime={f.localTimeSec} />
        <FlappingBermHatch25D x={378} y={292} scale={0.92} flapDeg={f.hatchFlapDeg} />
        <MossyBoulder25D x={118} y={322} scale={0.9} />
      </g>
    )}
    {layerHero && (
      <g transform="translate(232, 324)">
        <ellipse cx="0" cy="4" rx="34" ry="7" fill="#08120B" opacity="0.6" />
        <CharacterRig
          characterId="beetee"
          definitionOverride={HAYMITCH_ARENA_CLOAK_DEF}
          pose="center"
          side="right"
          facingOverride={1}
          x={0}
          y={0}
          scale={1.18}
          animate={false}
          silhouetteMode={false}
          idPrefix={`${idPrefix}-hay`}
          frameOverride={{
            ...NEUTRAL_CUTOUT_FRAME,
            bodyTiltDeg: 8 + f.strikeImpact * 10,
            headTiltDeg: -6 + f.strikeImpact * 12,
            mouthShape: "scream",
            eyeState: "angry",
            armPose: "reach",
            rightArmAngleDelta: f.axeSwingDeg,
            leftFootX: -4,
            rightFootX: 5,
          }}
        />
        <g transform={`translate(28, -32) rotate(${(f.axeSwingDeg + 64).toFixed(1)})`}>
          <ArenaWeaponProp kind="axe" x={0} y={0} scale={1.12} />
        </g>
      </g>
    )}
    {layerFx && (
      <g pointerEvents="none">
        {/* Focused electric sparks erupting right where Haymitch's axe strikes the roots */}
        <g transform="translate(292, 316)" stroke="#72D9FF" strokeWidth="2.2" strokeLinecap="round" opacity={Math.min(1, 0.35 + f.strikeImpact * 0.65).toFixed(2)}>
          <line x1="0" y1="0" x2="-18" y2="-22" />
          <line x1="0" y1="0" x2="10" y2="-28" />
          <line x1="0" y1="0" x2="26" y2="-16" />
          <circle cx="0" cy="0" r={4 + f.strikeImpact * 8} fill="#D9F6FF" stroke="none" opacity="0.7" />
        </g>
        <SwayingGrassRow y={386} color="#123020" sway={f.localTimeSec * 2.5} count={22} />
      </g>
    )}
  </g>
);

/* ── SHOT 68: Gamemaker Power Switches -> Fake Volcano Erupts ─────────────── */
export const Shot68VolcanoLayer: React.FC<CommonLayerProps & { frame: Shot68FrameState }> = ({
  idPrefix, frame: f, layerHero, layerSupport, layerFx, layerBackdrop,
}) => (
  <g transform={`translate(${f.quakeX.toFixed(1)}, ${f.quakeY.toFixed(1)})`}>
    {/* Phase A: Dark Capitol control room flash */}
    {f.controlMix > 0.05 && (
      <g opacity={f.controlMix.toFixed(2)}>
        {layerBackdrop && <GamemakerSwitchBay25D x={0} y={0} switchAngleDeg={f.switchAngleDeg} />}
        {layerHero && (
          <g>
            <CharacterRig
              characterId="beetee"
              definitionOverride={GAMEMAKER_TECH_A_DEF}
              pose="center"
              side="right"
              facingOverride={1}
              x={276}
              y={292}
              scale={1.06}
              animate={false}
              idPrefix={`${idPrefix}-gma`}
              frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: 8, mouthShape: "grit", eyeState: "angry", armPose: "reach", rightArmAngleDelta: -22 }}
            />
            <CharacterRig
              characterId="wiress"
              definitionOverride={GAMEMAKER_TECH_B_DEF}
              pose="center"
              side="left"
              facingOverride={-1}
              x={424}
              y={294}
              scale={1.02}
              animate={false}
              idPrefix={`${idPrefix}-gmb`}
              frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: -6, mouthShape: "open", eyeState: "wide", armPose: "reach", leftArmAngleDelta: 18 }}
            />
          </g>
        )}
      </g>
    )}
    {/* Phase B: Snowcapped peak splits into roaring volcano */}
    {f.controlMix < 0.96 && (
      <g opacity={(1 - f.controlMix).toFixed(2)}>
        {layerBackdrop && (
          <g>
            <EruptingVolcanoPeak25D idPrefix={idPrefix} x={343} y={196} scale={1.08} eruptionT={f.eruptionT} />
            <path d="M-20,276 Q190,252 343,268 T710,258 L710,386 L-20,386 Z" fill="#2A5E29" />
            <path d="M-20,304 Q240,286 710,308 L710,386 L-20,386 Z" fill="#1F471F" />
          </g>
        )}
        {layerSupport && (
          <g>
            <SideArenaTree25D x={64} y={316} scale={0.95} variant="pine" />
            <SideArenaTree25D x={622} y={314} scale={0.92} variant="pine" flip />
            <MossyBoulder25D x={156} y={338} scale={0.78} />
          </g>
        )}
        {layerFx && (
          <g pointerEvents="none">
            <ellipse
              cx="343"
              cy="196"
              rx={f.shockwaveRadius}
              ry={f.shockwaveRadius * 0.24}
              fill="none"
              stroke="#FFE3A3"
              strokeWidth="3.5"
              opacity={Math.max(0, 0.72 - f.eruptionT * 0.68).toFixed(2)}
            />
            <SwayingGrassRow y={386} color="#173818" sway={f.localTimeSec * 9} count={28} />
          </g>
        )}
      </g>
    )}
  </g>
);

/* ── SHOT 69: Chemical Gel-Lava & Crystal Ash Chase ──────────────────────── */
export const Shot69LavaChaseLayer: React.FC<CommonLayerProps & { frame: Shot69FrameState }> = ({
  idPrefix, frame: f, layerHero, layerSupport, layerFx, layerBackdrop,
}) => (
  <g>
    {layerBackdrop && (
      <g>
        <EruptingVolcanoPeak25D idPrefix={idPrefix} x={138} y={182} scale={0.92} eruptionT={1} />
        <polygon points="-20,214 710,276 710,386 -20,386" fill="#2A1F21" />
        <ChemicalLavaRiver25D y={258} flowT={f.lavaFlowT} />
      </g>
    )}
    {layerSupport && (
      <g>
        <SideArenaTree25D x={592} y={288} scale={0.85} variant="deep" />
        <MossyBoulder25D x={476} y={316} scale={0.72} />
      </g>
    )}
    {layerHero && (
      <g>
        {VOLCANO_FLEE_DEFS.map((def, i) => {
          const sx = Math.sin(f.stridePhase + i * 1.4);
          const cx = 216 + i * 94 + f.fleeOffsetX;
          const cy = 294 + (i % 2) * 26;
          return (
            <g key={def.landmarkId} transform={`translate(${cx.toFixed(1)}, ${cy})`}>
              <ellipse cx="0" cy="4" rx="22" ry="5" fill="#0B0708" opacity="0.55" />
              <CharacterRig
                characterId={def.id}
                definitionOverride={def}
                pose="center"
                side="right"
                facingOverride={1}
                x={0}
                y={0}
                scale={0.76 + (i % 2) * 0.14}
                animate={false}
                idPrefix={`${idPrefix}-flee-${i}`}
                frameOverride={{
                  ...NEUTRAL_CUTOUT_FRAME,
                  bodyTiltDeg: 14,
                  headTiltDeg: -6,
                  leftFootX: sx * 8,
                  rightFootX: -sx * 8,
                  leftFootY: Math.min(0, -sx * 5),
                  rightFootY: Math.min(0, sx * 5),
                  mouthShape: "gasp",
                  eyeState: "wide",
                  armPose: "reach",
                  leftArmAngleDelta: -sx * 24,
                  rightArmAngleDelta: sx * 24,
                }}
              />
            </g>
          );
        })}
      </g>
    )}
    {layerFx && (
      <g pointerEvents="none">
        {/* Diagonal sparkling crystal ash streaks */}
        {Array.from({ length: 18 }).map((_, i) => {
          const ax = (i * 44 + f.localTimeSec * 42) % 720 - 16;
          const ay = (i * 37 + f.localTimeSec * 96) % 386;
          return (
            <line key={i} x1={ax} y1={ay} x2={ax - 7} y2={ay + 12} stroke="#FFE9D4" strokeWidth="1.2" opacity={(0.42 * f.ashIntensity).toFixed(2)} />
          );
        })}
      </g>
    )}
  </g>
);

/* ── SHOT 70: Act 3 Sting — Rain Beneath Oak Roots Facing North ──────────── */
export const Shot70RainResolveLayer: React.FC<CommonLayerProps & { frame: Shot70FrameState }> = ({
  idPrefix, frame: f, layerHero, layerSupport, layerFx, layerBackdrop,
}) => (
  <g>
    {layerBackdrop && (
      <g>
        <HedgeWallHorizon25D y={252} height={110} gapCenterX={343} gapWidth={86} />
        <path d="M-20,252 L710,252 L710,386 L-20,386 Z" fill="#1F2429" />
        {/* Steaming cooled black lava plain */}
        <path d="M120,280 L580,276 L620,322 L90,328 Z" fill="#14181F" stroke="#364252" strokeWidth="1.2" />
      </g>
    )}
    {layerSupport && (
      <g>
        {/* Knotted overhanging oak roots framing Haymitch */}
        <path d="M-20,0 L164,0 Q138,76 112,138 Q86,216 98,386 L-20,386 Z" fill="#2E2016" stroke="#120C08" strokeWidth="2.0" />
        <path d="M98,86 Q152,118 228,74 M90,148 Q166,184 210,162" fill="none" stroke="#3D2B1E" strokeWidth="14" strokeLinecap="round" />
        <MossyBoulder25D x={554} y={326} scale={1.15} flip />
      </g>
    )}
    {layerHero && (
      <g transform="translate(316, 338)">
        <ellipse cx="0" cy="4" rx="38" ry="8" fill="#0B0E12" opacity="0.62" />
        <CharacterRig
          characterId="beetee"
          definitionOverride={HAYMITCH_ASH_ARENA_DEF}
          pose="center"
          side="right"
          facingOverride={1}
          x={0}
          y={0}
          scale={1.34}
          animate={false}
          idPrefix={`${idPrefix}-hay70`}
          frameOverride={{
            ...NEUTRAL_CUTOUT_FRAME,
            bodyTiltDeg: 3 - f.axeLiftT * 3,
            headTiltDeg: -4 * f.axeLiftT,
            mouthShape: "closed",
            eyeState: "glare",
            armPose: "reach",
            rightArmAngleDelta: -14 - f.axeLiftT * 28,
          }}
        />
        <g transform={`translate(28, ${(-42 - f.axeLiftT * 10).toFixed(1)}) rotate(${(-16 + f.axeLiftT * 14).toFixed(1)})`}>
          <ArenaWeaponProp kind="axe" x={0} y={0} scale={1.18} />
        </g>
      </g>
    )}
    {layerFx && (
      <g pointerEvents="none">
        {Array.from({ length: 28 }).map((_, i) => {
          const rx = (i * 29 + f.rainPhase * 18) % 720 - 10;
          const ry = (i * 53 + f.rainPhase * 220) % 410 - 16;
          return <line key={i} x1={rx} y1={ry} x2={rx - 6} y2={ry + 24} stroke="#CBE3FA" strokeWidth="1.0" opacity="0.38" />;
        })}
        <SwayingGrassRow y={386} color="#182C1E" sway={f.localTimeSec * 2.1} count={20} />
      </g>
    )}
  </g>
);
