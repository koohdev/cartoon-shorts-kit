import React from "react";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { MossyBoulder25D, SideArenaTree25D } from "./props/ArenaForest25DProps";
import { HedgeWallHorizon25D } from "./props/Shot67To70VolcanoProps";
import {
  ArenaWeaponProp,
  BlowgunAndDartProp,
  CanvasTarpShieldProp,
  PorcupineMutt25D,
} from "./props/Shot71To76MazeAndMuttProps";
import {
  CapitolHovercraft25D,
  OpenBermTrapHatch25D,
} from "./props/Shot77To82CliffAndMuttsProps";
import {
  GAMEMAKER_TECH_A_DEF,
  GAMEMAKER_TECH_B_DEF,
  GAMEMAKER_TECH_C_DEF,
  HAYMITCH_ASH_ARENA_DEF,
  MARITTE_ARENA_DEF,
  MAYSILEE_ARENA_CLOAK_DEF,
  SILKA_SHARP_DEF,
} from "./sotrShot67To82Cast";
import {
  type Shot75FrameState,
  type Shot76FrameState,
  type Shot77FrameState,
  type Shot78FrameState,
} from "../../logic/sotrShot75To82State";

interface CommonLayerProps {
  idPrefix: string;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
}

/* ── SHOT 75: Maysilee Steps Out With Blowgun & Alliance ─────────────────── */
export const Shot75MaysileeLayer: React.FC<CommonLayerProps & { frame: Shot75FrameState }> = ({
  idPrefix, frame: f, layerHero, layerSupport, layerFx, layerBackdrop,
}) => (
  <g>
    {layerBackdrop && (
      <g>
        <HedgeWallHorizon25D y={232} height={158} />
        <path d="M-20,232 L710,232 L710,386 L-20,386 Z" fill="#3B8A35" />
        <SideArenaTree25D x={82} y={292} scale={1.12} variant="oak" />
        <SideArenaTree25D x={614} y={296} scale={1.08} variant="oak" flip />
      </g>
    )}
    {layerSupport && (
      <g>
        {/* Fallen Career gear & blowtorch waiting to be salvaged */}
        <ArenaWeaponProp kind="broadsword" x={516} y={338} angleDeg={78} scale={0.9} />
        <ArenaWeaponProp kind="blowtorch" x={452} y={346} angleDeg={-12} scale={0.85} flameScale={0} />
      </g>
    )}
    {layerHero && (
      <g>
        {/* Maysilee stepping smoothly out of parted sunlit leaves */}
        <g transform={`translate(${(210 + f.emergeT * 62).toFixed(1)}, 330)`}>
          <ellipse cx="0" cy="4" rx="34" ry="7" fill="#0B1F11" opacity="0.54" />
          <CharacterRig
            characterId="katniss"
            definitionOverride={MAYSILEE_ARENA_CLOAK_DEF}
            pose="center"
            side="right"
            facingOverride={1}
            x={0}
            y={0}
            scale={1.24}
            animate={false}
            idPrefix={`${idPrefix}-may75`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              bodyTiltDeg: 4 * f.handReachT,
              eyeState: "neutral",
              mouthShape: "smirk",
              armPose: "reach",
              rightArmAngleDelta: -14 + f.handReachT * 24,
            }}
          />
          <BlowgunAndDartProp x={26} y={-28 + f.handReachT * 12} angleDeg={24 + f.handReachT * 32} scale={0.95} />
        </g>
        {/* Haymitch rising upright gripping her extended forearm */}
        <g transform={`translate(362, ${(344 - f.hayRiseT * 18).toFixed(1)})`}>
          <ellipse cx="0" cy={(4 + f.hayRiseT * 18).toFixed(1)} rx="34" ry="7" fill="#0B1F11" opacity="0.52" />
          <CharacterRig
            characterId="beetee"
            definitionOverride={HAYMITCH_ASH_ARENA_DEF}
            pose="center"
            side="left"
            facingOverride={-1}
            x={0}
            y={0}
            scale={1.24}
            animate={false}
            idPrefix={`${idPrefix}-hay75`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              bodyTiltDeg: -10 * (1 - f.hayRiseT),
              eyeState: "neutral",
              mouthShape: f.hayRiseT > 0.5 ? "closed" : "small",
              armPose: "reach",
            }}
          />
        </g>
      </g>
    )}
    {layerFx && (
      <g pointerEvents="none" opacity={(0.85 - f.fernPart * 0.45).toFixed(2)}>
        <path d={`M${-20 - f.fernPart * 44},386 Q60,260 128,176`} fill="none" stroke="#1B5C26" strokeWidth="18" strokeLinecap="round" />
        <path d={`M${706 + f.fernPart * 44},386 Q628,256 560,174`} fill="none" stroke="#1B5C26" strokeWidth="18" strokeLinecap="round" />
      </g>
    )}
  </g>
);

/* ── SHOT 76: Bear-Sized Porcupine Mutt Shooting Metal Quills ────────────── */
export const Shot76PorcupineLayer: React.FC<CommonLayerProps & { frame: Shot76FrameState }> = ({
  idPrefix, frame: f, layerHero, layerSupport, layerFx, layerBackdrop,
}) => (
  <g>
    {layerBackdrop && (
      <g>
        <path d="M-20,236 Q240,210 710,236 L710,386 L-20,386 Z" fill="#28592B" />
        <SideArenaTree25D x={76} y={288} scale={1.1} variant="pine" />
        <SideArenaTree25D x={626} y={292} scale={1.08} variant="pine" flip />
        <MossyBoulder25D x={596} y={338} scale={1.05} />
      </g>
    )}
    {layerSupport && (
      <g>
        <PorcupineMutt25D x={486 + f.beastRecoilT * 52} y={284} scale={1.32} bristleT={1 - f.beastRecoilT * 0.4} />
        {/* Spilled green olives rolling near boulders */}
        {[[340, 344], [358, 352], [378, 346], [402, 354]].map(([ox, oy], i) => (
          <ellipse key={i} cx={ox} cy={oy} rx="4.6" ry="3.2" fill="#5D8028" stroke="#22300E" strokeWidth="0.9" />
        ))}
      </g>
    )}
    {layerHero && (
      <g>
        {/* Maysilee bracing taut canvas tarp shield */}
        <g transform="translate(216, 326)">
          <ellipse cx="0" cy="4" rx="32" ry="7" fill="#0B1F11" opacity="0.54" />
          <CharacterRig
            characterId="katniss"
            definitionOverride={MAYSILEE_ARENA_CLOAK_DEF}
            pose="center"
            side="right"
            facingOverride={1}
            x={0}
            y={0}
            scale={1.16}
            animate={false}
            idPrefix={`${idPrefix}-may76`}
            frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: -8, eyeState: "angry", mouthShape: "grit", armPose: "reach" }}
          />
          <CanvasTarpShieldProp x={38} y={-28} scale={0.96} flex={f.tarpFlex} />
        </g>
        {/* Haymitch hurling axe past tarp edge */}
        <g transform="translate(132, 330)">
          <ellipse cx="0" cy="4" rx="32" ry="7" fill="#0B1F11" opacity="0.52" />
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
            idPrefix={`${idPrefix}-hay76`}
            frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: 14, eyeState: "angry", mouthShape: "scream", armPose: "reach", rightArmAngleDelta: -36 + f.axeThrowT * 68 }}
          />
        </g>
        {/* Flying hurled steel axe */}
        {f.axeThrowT > 0.04 && (
          <ArenaWeaponProp
            kind="axe"
            x={168 + f.axeThrowT * 276}
            y={254 - Math.sin(f.axeThrowT * Math.PI) * 32}
            angleDeg={f.axeThrowT * 540}
            scale={1.06}
          />
        )}
      </g>
    )}
    {layerFx && (
      <g pointerEvents="none">
        {[0, 0.32, 0.64].map((off, i) => {
          const qt = (f.quillPhase + off) % 1;
          const qx = 428 - qt * 176;
          const qy = 266 + i * 18 - Math.sin(qt * Math.PI) * 14;
          return <line key={i} x1={qx} y1={qy} x2={qx + 30} y2={qy - 3} stroke="#EBF5FF" strokeWidth="2.4" strokeLinecap="round" />;
        })}
      </g>
    )}
  </g>
);

/* ── SHOT 77: Four Tributes Crash Three Unique Gamemakers at Berm ────────── */
export const Shot77GamemakersCrashLayer: React.FC<CommonLayerProps & { frame: Shot77FrameState }> = ({
  idPrefix, frame: f, layerHero, layerSupport, layerFx, layerBackdrop,
}) => {
  const s = Math.sin(f.stridePhase);
  return (
    <g>
      {layerBackdrop && (
        <g>
          <path d="M-20,224 Q240,196 710,224 L710,386 L-20,386 Z" fill="#2F7030" />
          <SideArenaTree25D x={54} y={266} scale={0.96} variant="oak" />
          <SideArenaTree25D x={636} y={272} scale={1.0} variant="oak" flip />
          <OpenBermTrapHatch25D x={478} y={276} scale={1.1} />
        </g>
      )}
      {layerSupport && (
        <g>
          {/* THREE COMPLETELY DIFFERENT-FACED GAMEMAKERS */}
          <CharacterRig characterId="beetee" definitionOverride={GAMEMAKER_TECH_A_DEF} pose="center" side="left" facingOverride={-1} x={412} y={294} scale={0.96} animate={false} idPrefix={`${idPrefix}-gma77`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: -10 * f.panicJolt, eyeState: "wide", mouthShape: "scream" }} />
          <CharacterRig characterId="wiress" definitionOverride={GAMEMAKER_TECH_B_DEF} pose="center" side="left" facingOverride={-1} x={492} y={292} scale={0.94} animate={false} idPrefix={`${idPrefix}-gmb77`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: 8 * f.panicJolt, eyeState: "wide", mouthShape: "gasp" }} />
          <CharacterRig characterId="beetee" definitionOverride={GAMEMAKER_TECH_C_DEF} pose="center" side="left" facingOverride={-1} x={566} y={296} scale={0.98} animate={false} idPrefix={`${idPrefix}-gmc77`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: -6, eyeState: "wide", mouthShape: "ooh" }} />
        </g>
      )}
      {layerHero && (
        <g>
          {/* Silka & Maritte chasing right behind Haymitch & Maysilee */}
          <g transform={`translate(${(72 + f.rushT * 52).toFixed(1)}, 312)`}>
            <CharacterRig characterId="johanna" definitionOverride={SILKA_SHARP_DEF} pose="center" side="right" facingOverride={1} x={0} y={0} scale={0.94} animate={false} idPrefix={`${idPrefix}-sil77`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: 10, leftFootX: s * 7, rightFootX: -s * 7, eyeState: "angry", mouthShape: "grit" }} />
            <ArenaWeaponProp kind="axe" x={22} y={-28} angleDeg={24} scale={0.88} />
          </g>
          <g transform={`translate(${(132 + f.rushT * 54).toFixed(1)}, 318)`}>
            <CharacterRig characterId="katniss" definitionOverride={MARITTE_ARENA_DEF} pose="center" side="right" facingOverride={1} x={0} y={0} scale={0.96} animate={false} idPrefix={`${idPrefix}-mar77`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: 10, leftFootX: -s * 7, rightFootX: s * 7, eyeState: "angry" }} />
            <ArenaWeaponProp kind="trident" x={26} y={-24} angleDeg={58} scale={0.86} />
          </g>
          <g transform={`translate(${(198 + f.rushT * 62).toFixed(1)}, 330)`}>
            <CharacterRig characterId="katniss" definitionOverride={MAYSILEE_ARENA_CLOAK_DEF} pose="center" side="right" facingOverride={1} x={0} y={0} scale={1.08} animate={false} idPrefix={`${idPrefix}-may77`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: 8, leftFootX: s * 7, rightFootX: -s * 7, eyeState: "wide" }} />
            <BlowgunAndDartProp x={26} y={-28} angleDeg={-6} scale={0.86} />
          </g>
          <g transform={`translate(${(264 + f.rushT * 64).toFixed(1)}, 334)`}>
            <CharacterRig characterId="beetee" definitionOverride={HAYMITCH_ASH_ARENA_DEF} pose="center" side="right" facingOverride={1} x={0} y={0} scale={1.12} animate={false} idPrefix={`${idPrefix}-hay77`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: 10, leftFootX: -s * 8, rightFootX: s * 8, eyeState: "wide", mouthShape: "gasp" }} />
            <ArenaWeaponProp kind="axe" x={26} y={-32} angleDeg={18} scale={0.96} />
          </g>
        </g>
      )}
      {layerFx && (
        <g pointerEvents="none">
          {/* Dropped chrome wrench & flying poppy petals */}
          <rect x="448" y="324" width="22" height="5" rx="2" fill="#DCE6F2" stroke="#1E2833" strokeWidth="0.9" transform="rotate(-24 459 326)" />
          {[[268, 286], [312, 266], [356, 294], [388, 272], [434, 298]].map(([px, py], i) => (
            <circle key={i} cx={px + f.rushT * 26} cy={py - Math.sin(f.rushT * Math.PI) * 14} r="4.2" fill="#E32636" opacity={(0.85 * f.petalScatter).toFixed(2)} />
          ))}
        </g>
      )}
    </g>
  );
};

/* ── SHOT 78: Clash With Gamemakers & Hovercraft Tear Gas ────────────────── */
export const Shot78TearGasLayer: React.FC<CommonLayerProps & { frame: Shot78FrameState }> = ({
  idPrefix, frame: f, layerHero, layerSupport, layerFx, layerBackdrop,
}) => (
  <g>
    {layerBackdrop && (
      <g>
        <path d="M-20,226 Q240,198 710,226 L710,386 L-20,386 Z" fill="#2A632A" />
        <g transform={`rotate(${(-f.treeBendDeg).toFixed(1)} 64 282)`}><SideArenaTree25D x={64} y={282} scale={1.06} variant="pine" /></g>
        <g transform={`rotate(${f.treeBendDeg.toFixed(1)} 622 282)`}><SideArenaTree25D x={622} y={282} scale={1.06} variant="pine" flip /></g>
        <OpenBermTrapHatch25D x={478} y={284} scale={1.08} />
      </g>
    )}
    {layerSupport && (
      <g>
        <CapitolHovercraft25D x={343} y={f.hovercraftY} scale={1.12} thrustPulse={1} />
        {/* 3rd Gamemaker tumbling into berm pit */}
        <g transform={`translate(${(526 - f.pitFallT * 36).toFixed(1)}, ${(282 + f.pitFallT * 18).toFixed(1)}) rotate(${(-f.pitFallT * 124).toFixed(1)})`}>
          <CharacterRig characterId="beetee" definitionOverride={GAMEMAKER_TECH_C_DEF} pose="center" side="left" facingOverride={-1} x={0} y={0} scale={0.86} animate={false} idPrefix={`${idPrefix}-gmc78`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "wide", mouthShape: "scream" }} />
        </g>
        {/* Maritte lunging with trident at GM A */}
        <g transform={`translate(${(342 - f.fleeX * 0.6).toFixed(1)}, 318)`}>
          <CharacterRig characterId="katniss" definitionOverride={MARITTE_ARENA_DEF} pose="center" side="right" facingOverride={1} x={0} y={0} scale={0.98} animate={false} idPrefix={`${idPrefix}-mar78`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: 14, eyeState: "angry" }} />
          <ArenaWeaponProp kind="trident" x={28} y={-28} angleDeg={72} scale={0.9} />
        </g>
      </g>
    )}
    {layerHero && (
      <g>
        <g transform={`translate(${(218 - f.fleeX).toFixed(1)}, 328)`}>
          <CharacterRig characterId="katniss" definitionOverride={MAYSILEE_ARENA_CLOAK_DEF} pose="center" side="left" facingOverride={-1} x={0} y={0} scale={1.08} animate={false} idPrefix={`${idPrefix}-may78`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: -10, eyeState: "closed", mouthShape: "gasp" }} />
          <BlowgunAndDartProp x={-22} y={-26} angleDeg={162} scale={0.88} />
        </g>
        <g transform={`translate(${(152 - f.fleeX).toFixed(1)}, 332)`}>
          <CharacterRig characterId="beetee" definitionOverride={HAYMITCH_ASH_ARENA_DEF} pose="center" side="left" facingOverride={-1} x={0} y={0} scale={1.12} animate={false} idPrefix={`${idPrefix}-hay78`} frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, bodyTiltDeg: -12, eyeState: "closed", mouthShape: "gasp" }} />
        </g>
      </g>
    )}
    {layerFx && (
      <g pointerEvents="none" opacity={Math.min(1, f.gasDensity * 1.1).toFixed(2)}>
        {/* Spinning tear-gas canisters */}
        {[[268, 326], [398, 334], [526, 322]].map(([cx, cy], i) => (
          <g key={i} transform={`translate(${cx}, ${cy}) rotate(${(i * 42 + f.localTimeSec * 90).toFixed(1)})`}>
            <rect x="-7" y="-3.5" width="14" height="7" rx="2" fill="#46524A" stroke="#181F1B" strokeWidth="1" />
            <circle cx="7" cy="0" r="5" fill="#9CFF5C" opacity="0.65" />
          </g>
        ))}
      </g>
    )}
  </g>
);
