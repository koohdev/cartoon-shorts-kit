import React from "react";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { MossyBoulder25D, SideArenaTree25D } from "./props/ArenaForest25DProps";
import { HedgeWallHorizon25D } from "./props/Shot67To70VolcanoProps";
import { ArenaWeaponProp } from "./props/Shot71To76MazeAndMuttProps";
import {
  CharredHedgeTunnel25D,
  LadybugMuttProp,
  LimestoneCliff25D,
  WaterbirdMuttProp,
} from "./props/Shot77To82CliffAndMuttsProps";
import {
  HAYMITCH_ASH_ARENA_DEF,
  MAYSILEE_ARENA_CLOAK_DEF,
  SILKA_SHARP_DEF,
  WELLIE_D6_DEF,
} from "./sotrShot67To82Cast";
import {
  type Shot79FrameState,
  type Shot80FrameState,
  type Shot81FrameState,
  type Shot82FrameState,
} from "../../logic/sotrShot75To82State";

interface CommonLayerProps {
  idPrefix: string;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
}

/* ── SHOT 79: Blowtorch Through Hedge Tunnel & Exploding Ladybug Mutts ───── */
export const Shot79HedgeTorchLayer: React.FC<CommonLayerProps & { frame: Shot79FrameState }> = ({
  idPrefix, frame: f, layerHero, layerSupport, layerFx, layerBackdrop,
}) => (
  <g>
    {layerBackdrop && <CharredHedgeTunnel25D />}
    {layerHero && (
      <g>
        {/* Haymitch sweeping blue-flame blowtorch forward */}
        <g transform="translate(278, 324)">
          <ellipse cx="0" cy="4" rx="34" ry="7" fill="#0B0907" opacity="0.58" />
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
            idPrefix={`${idPrefix}-hay79`}
            frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: 10, eyeState: "angry", mouthShape: "grit", armPose: "reach", rightArmAngleDelta: f.torchSweepDeg }}
          />
          <ArenaWeaponProp kind="blowtorch" x={28} y={-28} angleDeg={f.torchSweepDeg} scale={1.18} flameScale={f.flameScale} />
        </g>
        {/* Maysilee swatting exploding scarlet ladybug mutts with blazing stick */}
        <g transform="translate(418, 326)">
          <ellipse cx="0" cy="4" rx="32" ry="7" fill="#0B0907" opacity="0.56" />
          <CharacterRig
            characterId="katniss"
            definitionOverride={MAYSILEE_ARENA_CLOAK_DEF}
            pose="center"
            side="left"
            facingOverride={-1}
            x={0}
            y={0}
            scale={1.18}
            animate={false}
            idPrefix={`${idPrefix}-may79`}
            frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: -8, eyeState: "angry", mouthShape: "scream", armPose: "reach", leftArmAngleDelta: -24 + Math.sin(f.localTimeSec * 8) * 18 }}
          />
          <g transform="translate(-28, -32) rotate(-38)">
            <rect x="-2.4" y="-26" width="4.8" height="44" rx="1.6" fill="#4D3321" stroke="#1F120A" strokeWidth="1" />
            <ellipse cx="0" cy="-28" rx="9" ry="12" fill="#FF8C24" opacity="0.88" />
            <ellipse cx="0" cy="-27" rx="5" ry="7" fill="#FFF3A6" />
          </g>
        </g>
      </g>
    )}
    {layerSupport && (
      <g>
        {[
          [224, 212], [298, 256], [364, 208], [452, 232], [388, 272], [254, 278], [438, 194],
        ].map(([bx, by], i) => (
          <LadybugMuttProp
            key={i}
            x={bx + Math.sin(f.localTimeSec * 5 + i) * 6}
            y={by + Math.cos(f.localTimeSec * 4 + i) * 5}
            scale={0.9 + (i % 3) * 0.22}
            glowPulse={0.45 + f.popPulse * 0.55}
          />
        ))}
      </g>
    )}
    {layerFx && f.popPulse > 0.3 && (
      <g transform="translate(348, 232)" opacity={Math.min(1, f.popPulse).toFixed(2)}>
        <circle r="14" fill="#FF5A1F" opacity="0.48" />
        <circle r="6" fill="#FFF4C2" opacity="0.9" />
      </g>
    )}
  </g>
);

/* ── SHOT 80: Steep Limestone Cliff & Maysilee Walks Away ────────────────── */
export const Shot80CliffSplitLayer: React.FC<CommonLayerProps & { frame: Shot80FrameState }> = ({
  idPrefix, frame: f, layerHero, layerSupport, layerFx, layerBackdrop,
}) => {
  const s = Math.sin(f.stridePhase);
  return (
    <g>
      {layerBackdrop && (
        <g>
          <HedgeWallHorizon25D y={248} height={152} gapCenterX={92} gapWidth={74} />
          <LimestoneCliff25D />
        </g>
      )}
      {layerSupport && (
        <g>
          {/* Maysilee turning back & walking into shadowed hedge gap */}
          <g transform={`translate(${f.maysileeX.toFixed(1)}, 256)`}>
            <ellipse cx="0" cy="4" rx="28" ry="6" fill="#182B19" opacity="0.45" />
            <CharacterRig
              characterId="katniss"
              definitionOverride={MAYSILEE_ARENA_CLOAK_DEF}
              pose="center"
              side="left"
              facingOverride={-1}
              x={0}
              y={0}
              scale={1.06}
              animate={false}
              idPrefix={`${idPrefix}-may80`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: -4,
                leftFootX: -s * 6,
                rightFootX: s * 6,
                eyeState: "glare",
                mouthShape: "frown",
              }}
            />
            <ArenaWeaponProp kind="blade" x={-20} y={-20} angleDeg={-120} scale={0.96} />
          </g>
        </g>
      )}
      {layerHero && (
        <g transform="translate(364, 256)">
          <ellipse cx="0" cy="4" rx="30" ry="6.5" fill="#182B19" opacity="0.48" />
          <CharacterRig
            characterId="beetee"
            definitionOverride={HAYMITCH_ASH_ARENA_DEF}
            pose="center"
            side="right"
            facingOverride={1}
            x={0}
            y={0}
            scale={1.1}
            animate={false}
            idPrefix={`${idPrefix}-hay80`}
            frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: 6, eyeState: "wide", mouthShape: "open", armPose: "reach", rightArmAngleDelta: -18 }}
          />
        </g>
      )}
      {layerFx && (
        <g pointerEvents="none">
          {/* Tossed pebble bouncing visibly off the invisible air force field */}
          <circle cx={f.pebbleX.toFixed(1)} cy={f.pebbleY.toFixed(1)} r="3.8" fill="#5D6770" stroke="#1E242B" strokeWidth="1" />
          {f.ripplePulse > 0.08 && (
            <ellipse
              cx="526"
              cy="224"
              rx={(10 + (1 - f.ripplePulse) * 32).toFixed(1)}
              ry={(18 + (1 - f.ripplePulse) * 48).toFixed(1)}
              fill="none"
              stroke="#78E4FF"
              strokeWidth="2.4"
              opacity={Math.min(1, f.ripplePulse).toFixed(2)}
            />
          )}
        </g>
      )}
    </g>
  );
};

/* ── SHOT 81: Knife-Beaked Waterbirds & Maysilee Farewell ────────────────── */
export const Shot81WaterbirdsLayer: React.FC<CommonLayerProps & { frame: Shot81FrameState }> = ({
  idPrefix, frame: f, layerHero, layerSupport, layerFx, layerBackdrop,
}) => (
  <g>
    {layerBackdrop && (
      <g>
        <HedgeWallHorizon25D y={232} height={148} />
        <path d="M-20,232 L710,232 L710,386 L-20,386 Z" fill="#295929" />
        <SideArenaTree25D x={74} y={288} scale={1.08} variant="oak" />
        <SideArenaTree25D x={618} y={292} scale={1.04} variant="oak" flip />
      </g>
    )}
    {layerSupport && (
      <g>
        {/* Diving metallic-beaked waterbird mutts wheeling upward as Haymitch swings */}
        {[
          [194, 118, 28], [326, 94, 42], [468, 126, -34], [552, 86, -24], [254, 168, 18],
        ].map(([bx, by, ang], i) => (
          <WaterbirdMuttProp
            key={i}
            x={bx + (f.calmT > 0.2 ? (i % 2 === 0 ? -1 : 1) * f.calmT * 120 : Math.sin(f.localTimeSec * 4 + i) * 28)}
            y={by - f.calmT * 64 + Math.cos(f.localTimeSec * 3.5 + i) * 18}
            angleDeg={ang + (f.calmT > 0.2 ? -40 : 0)}
            scale={0.95 + (i % 2) * 0.22}
            flap={Math.sin(f.localTimeSec * 14 + i)}
          />
        ))}
      </g>
    )}
    {layerHero && (
      <g>
        {/* Fallen Maysilee peacefully resting in crushed holly berries & feathers */}
        <g transform="translate(396, 336) rotate(72)">
          <CharacterRig
            characterId="katniss"
            definitionOverride={MAYSILEE_ARENA_CLOAK_DEF}
            pose="center"
            side="left"
            facingOverride={-1}
            x={0}
            y={0}
            scale={1.12}
            animate={false}
            idPrefix={`${idPrefix}-may81`}
            frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "closed", mouthShape: "closed" }}
          />
        </g>
        {/* Haymitch slashing wildly -> kneeling bowing head holding her hand */}
        <g transform={`translate(292, ${(324 + f.calmT * 18).toFixed(1)})`}>
          <ellipse cx="0" cy="6" rx="34" ry="7" fill="#0B1A10" opacity="0.54" />
          <CharacterRig
            characterId="beetee"
            definitionOverride={HAYMITCH_ASH_ARENA_DEF}
            pose="center"
            side="right"
            facingOverride={1}
            x={0}
            y={0}
            scale={1.18}
            animate={false}
            idPrefix={`${idPrefix}-hay81`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              bodyTiltDeg: 8 + f.calmT * 14,
              headTiltDeg: f.calmT * 12,
              eyeState: f.calmT > 0.4 ? "closed" : "angry",
              mouthShape: f.calmT > 0.4 ? "frown" : "scream",
              armPose: "reach",
              rightArmAngleDelta: f.axeSlashDeg,
            }}
          />
          {f.calmT < 0.5 && (
            <ArenaWeaponProp kind="axe" x={28} y={-34} angleDeg={f.axeSlashDeg + 42} scale={1.1} />
          )}
        </g>
      </g>
    )}
    {layerFx && (
      <g pointerEvents="none">
        {/* Drifting dark/white waterbird feathers */}
        {Array.from({ length: 12 }).map((_, i) => {
          const fx = 110 + i * 44 + Math.sin(f.featherDrift + i) * 14;
          const fy = (i * 38 + f.featherDrift * 28) % 340 + 28;
          return <ellipse key={i} cx={fx} cy={fy} rx="6.5" ry="2.2" fill={i % 2 === 0 ? "#DCE6F0" : "#3E5469"} opacity="0.72" transform={`rotate(${i * 28} ${fx} ${fy})`} />;
        })}
      </g>
    )}
  </g>
);

/* ── SHOT 82: Frail Wellie (D6) -> Silka Sharp Confrontation ─────────────── */
export const Shot82WellieSilkaLayer: React.FC<CommonLayerProps & { frame: Shot82FrameState }> = ({
  idPrefix, frame: f, layerHero, layerSupport, layerFx, layerBackdrop,
}) => (
  <g>
    {layerBackdrop && (
      <g>
        <path d="M-20,230 Q240,206 710,230 L710,386 L-20,386 Z" fill="#183324" />
        <SideArenaTree25D x={88} y={288} scale={1.14} variant="deep" />
        <SideArenaTree25D x={342} y={272} scale={0.96} variant="pine" />
        <SideArenaTree25D x={604} y={292} scale={1.12} variant="deep" flip />
        <MossyBoulder25D x={172} y={326} scale={0.92} />
      </g>
    )}
    {/* Beat A: Haymitch offering rainwater to frail twelve-year-old Wellie */}
    {f.silkaCutT < 0.98 && (
      <g opacity={(1 - f.silkaCutT).toFixed(2)}>
        {layerHero && (
          <g>
            <g transform="translate(274, 330)">
              <ellipse cx="0" cy="4" rx="34" ry="7" fill="#09140E" opacity="0.56" />
              <CharacterRig
                characterId="beetee"
                definitionOverride={HAYMITCH_ASH_ARENA_DEF}
                pose="center"
                side="right"
                facingOverride={1}
                x={0}
                y={0}
                scale={1.2}
                animate={false}
                idPrefix={`${idPrefix}-hay82a`}
                frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: 8, eyeState: "neutral", mouthShape: "small", armPose: "reach" }}
              />
            </g>
            <g transform="translate(394, 336)">
              <ellipse cx="0" cy="4" rx="26" ry="6" fill="#09140E" opacity="0.54" />
              <CharacterRig
                characterId="peeta"
                definitionOverride={WELLIE_D6_DEF}
                pose="center"
                side="left"
                facingOverride={-1}
                x={0}
                y={0}
                scale={0.94}
                animate={false}
                idPrefix={`${idPrefix}-wel82`}
                frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: -6, eyeState: "downcast", mouthShape: "small", armPose: "reach" }}
              />
            </g>
            {/* Shared tin rainwater canteen glistening softly */}
            <rect x="330" y="286" width="14" height="18" rx="3" fill="#B8C7D4" stroke="#24303B" strokeWidth="1.2" />
          </g>
        )}
      </g>
    )}
    {/* Beat B: Fierce Silka Sharp emerges from mist — final two alive */}
    {f.silkaCutT > 0.02 && (
      <g opacity={f.silkaCutT.toFixed(2)}>
        {layerHero && (
          <g>
            <g transform="translate(216, 332)">
              <ellipse cx="0" cy="4" rx="36" ry="7.5" fill="#09140E" opacity="0.6" />
              <CharacterRig
                characterId="beetee"
                definitionOverride={HAYMITCH_ASH_ARENA_DEF}
                pose="center"
                side="right"
                facingOverride={1}
                x={0}
                y={0}
                scale={1.24}
                animate={false}
                idPrefix={`${idPrefix}-hay82b`}
                frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: 6, eyeState: "angry", mouthShape: "grit", armPose: "reach" }}
              />
              <ArenaWeaponProp kind="axe" x={28} y={-34} angleDeg={14} scale={1.12} />
            </g>
            <g transform={`translate(${f.silkaStepX.toFixed(1)}, 330)`}>
              <ellipse cx="0" cy="4" rx="36" ry="7.5" fill="#09140E" opacity="0.6" />
              <CharacterRig
                characterId="johanna"
                definitionOverride={SILKA_SHARP_DEF}
                pose="center"
                side="left"
                facingOverride={-1}
                x={0}
                y={0}
                scale={1.24}
                animate={false}
                idPrefix={`${idPrefix}-sil82`}
                frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: -8, eyeState: "glare", mouthShape: "smirk", armPose: "reach", leftArmAngleDelta: f.axeSpinDeg }}
              />
              <ArenaWeaponProp kind="axe" x={-30} y={-36} angleDeg={-22 + f.axeSpinDeg} scale={1.16} />
            </g>
          </g>
        )}
      </g>
    )}
    {layerFx && (
      <g pointerEvents="none" opacity={(0.24 * f.mistPulse).toFixed(2)}>
        <ellipse cx="343" cy="316" rx="360" ry="42" fill="#9BB4CC" />
      </g>
    )}
  </g>
);
