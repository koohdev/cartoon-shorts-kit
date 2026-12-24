import React from "react";
import { type Shot2FrameState } from "../../logic/sotrShot2State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { ArenaAxeProp } from "./props/SotrSharedProps";
import { DenseGrassBank, SotrTextureDefs } from "./props/SotrTextureDefs";
import { SILKA_SHARP_RIG_DEF, YOUNG_HAYMITCH_RIG_DEF } from "./sotrCharacterDefs";

interface Shot2CutForceFieldProps {
  idPrefix: string;
  frame: Shot2FrameState;
  showForceField: boolean;
  silhouetteMode: boolean;
}

const HEX_NODES = [
  [544, 62], [584, 86], [544, 110], [584, 134],
  [544, 158], [584, 182], [544, 206], [584, 230],
  [544, 254], [584, 278], [624, 110], [624, 158], [624, 206], [624, 254],
];

/**
 * Shot 2 · Cut 3 (00:08.3 - 00:10.0):
 * Textured slate stone cliff overlooking wide azure HDRI sky & cloud chasm,
 * packed with stratified rock fractures, velvety moss, lush wind-swept cliff grasses,
 * flying stone debris, AND our real studio 2.5D `CharacterRig`s for BOTH
 * Silka Sharp (District 1 Career) and dark-curly-haired Haymitch ducking flat!
 */
export const Shot2CutForceFieldBack: React.FC<{ idPrefix: string; frame: Shot2FrameState }> = ({
  idPrefix,
  frame,
}) => {
  const silkaRecoiling = frame.axeRebounded && frame.fieldImpactT > 0.35;
  const silkaFrame = {
    ...NEUTRAL_CUTOUT_FRAME,
    tick: frame.tick,
    bodyTiltDeg: silkaRecoiling ? -14 : 10,
    bodyBounceY: silkaRecoiling ? -3 : 0,
    facingFlip: 1 as const,
    leftFootX: -5,
    rightFootX: 6,
    headTiltDeg: silkaRecoiling ? -6 : 4,
    eyeState: silkaRecoiling ? ("wide" as const) : ("angry" as const),
    mouthShape: silkaRecoiling ? ("ooh" as const) : ("open" as const),
    armPose: "down" as const,
    handSwap: "mitten" as const,
    rightArmAngleDelta: silkaRecoiling ? -115 : -68,
    leftArmAngleDelta: silkaRecoiling ? 46 : 34,
  };

  return (
    <g>
      <SotrTextureDefs idPrefix={idPrefix} />
      <defs>
        <linearGradient id={`${idPrefix}-cliff-rock`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#525E69" />
          <stop offset="42%" stopColor="#2A323D" />
          <stop offset="100%" stopColor="#121821" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-cliff-grass`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#65A656" />
          <stop offset="55%" stopColor="#3D733B" />
          <stop offset="100%" stopColor="#1C3B22" />
        </linearGradient>
      </defs>

      {/* Distant rolling arena mountain ridges below cliff horizon */}
      <path d="M0,256 Q160,214 320,248 T686,238 L686,386 L0,386 Z" fill="#5D8EB3" opacity="0.34" />
      <path d="M0,276 Q142,244 294,272 T686,268 L686,386 L0,386 Z" fill="#2A4C63" opacity="0.48" />

      {/* Steep jagged stone cliff precipice terminating sharply at x=518 with stratified slate texture */}
      <path
        d="M-10,278 L112,268 L294,276 L432,266 L516,282 L502,318 L482,356 L466,386 L-10,386 Z"
        fill={`url(#${idPrefix}-cliff-rock)`}
        stroke="#0C1118"
        strokeWidth="2"
      />
      <path
        d="M-10,278 L112,268 L294,276 L432,266 L516,282 L502,318 L482,356 L466,386 L-10,386 Z"
        fill={`url(#${idPrefix}-tex-cliff)`}
        opacity="0.78"
      />
      <path d="M432,266 L418,320 L446,386 M368,274 L352,334 L366,386 M484,296 L448,342 M214,278 L194,344 L216,386" stroke="#18202B" strokeWidth="2.4" fill="none" />
      <path d="M498,284 L516,282 L494,328" stroke="#8CEBFF" strokeWidth="2.4" fill="none" opacity={(0.36 + frame.fieldGlow * 0.5).toFixed(2)} />

      {/* Lush emerald cliff-edge grass shelf + moss grain overlay */}
      <path
        d="M-10,264 Q142,250 288,262 T514,272 L516,288 L-10,288 Z"
        fill={`url(#${idPrefix}-cliff-grass)`}
      />
      <path
        d="M-10,264 Q142,250 288,262 T514,272 L516,288 L-10,288 Z"
        fill={`url(#${idPrefix}-tex-moss)`}
        opacity="0.75"
      />

      {/* Scattered granite boulders & cliff edge stones */}
      {[
        [38, 272, 16, 8], [164, 270, 12, 6], [428, 272, 14, 7], [472, 276, 10, 5],
      ].map(([rx, ry, rw, rh], i) => (
        <ellipse key={i} cx={rx} cy={ry} rx={rw} ry={rh} fill="#46525E" stroke="#141C26" strokeWidth="1" />
      ))}

      {/* Back layer wind-swept curved grass tufts behind characters */}
      <DenseGrassBank
        yBase={268}
        xStart={0}
        xEnd={508}
        count={28}
        maxHeight={20}
        swayOffset={frame.tick * 0.45}
        palette={["#1D4525", "#356B38", "#5E9E52"]}
        includeWildflowers
        seed={53}
      />

      {/* Studio 2.5D CharacterRig: Silka Sharp (District 1 Career) on left cliff ridge */}
      <CharacterRig
        characterId="katniss"
        definitionOverride={SILKA_SHARP_RIG_DEF}
        pose="center"
        heldProp="none"
        side="left"
        x={96}
        y={258}
        scale={0.86}
        animate={false}
        silhouetteMode
        idPrefix={`${idPrefix}-silka-rig`}
        frameOverride={silkaFrame}
      />
    </g>
  );
};

export const Shot2CutForceFieldFront: React.FC<Shot2CutForceFieldProps> = ({
  idPrefix,
  frame,
  showForceField,
  silhouetteMode,
}) => {
  // Haymitch drops & rolls flat to dodge the rebounding axe right on our studio CharacterRig!
  const haymitchDuckFrame = {
    ...NEUTRAL_CUTOUT_FRAME,
    tick: frame.tick,
    bodyTiltDeg: 66,
    bodyBounceY: frame.haymitchDuckY - 2,
    bodySquashX: 1.04,
    bodySquashY: 0.92,
    facingFlip: 1 as const,
    leftFootX: -8,
    leftFootY: 2,
    rightFootX: -2,
    rightFootY: 4,
    headTiltDeg: -16,
    eyeState: "squint" as const,
    mouthShape: frame.axeRebounded ? ("ooh" as const) : ("closed" as const),
    armPose: "down" as const,
    handSwap: "mitten" as const,
    leftArmAngleDelta: 38,
    rightArmAngleDelta: -124,
  };

  return (
    <g>
      {/* ==================== STUDIO 2.5D CHARACTER RIG: HAYMITCH DUCKING FLAT ==================== */}
      <g transform="translate(316, 240)">
        <ellipse cx="-16" cy="28" rx="64" ry="8.5" fill="#102116" opacity="0.58" />
        <CharacterRig
          characterId="beetee"
          definitionOverride={YOUNG_HAYMITCH_RIG_DEF}
          pose="center"
          heldProp="none"
          side="left"
          x={0}
          y={10}
          scale={0.98}
          animate={false}
          silhouetteMode={silhouetteMode}
          idPrefix={`${idPrefix}-hay3-rig`}
          frameOverride={haymitchDuckFrame}
        />
      </g>

      {/* Low foreground wind-swept cliff grass tufts flanking Haymitch (never obstructing his face!) */}
      <DenseGrassBank
        yBase={282}
        xStart={-4}
        xEnd={258}
        count={24}
        maxHeight={22}
        swayOffset={frame.tick * 0.6 + 1.2}
        palette={["#183B22", "#2C5E31", "#528F48"]}
        seed={61}
      />
      <DenseGrassBank
        yBase={280}
        xStart={396}
        xEnd={508}
        count={14}
        maxHeight={22}
        swayOffset={frame.tick * 0.6 + 2.4}
        palette={["#1B3E24", "#326636", "#64A858"]}
        seed={67}
      />

      {/* Flying pebbles & dust sparks kicked up by forcefield shockwave */}
      {frame.axeRebounded && (
        <g pointerEvents="none">
          {[
            [478, 248], [462, 224], [434, 242], [492, 212], [412, 258],
          ].map(([dx, dy], i) => (
            <circle
              key={i}
              cx={dx - frame.fieldImpactT * (28 + i * 12)}
              cy={dy - frame.fieldImpactT * (18 + (i % 3) * 8)}
              r={1.8 + (i % 2)}
              fill={i % 2 === 0 ? "#B8F2FF" : "#8FA0B0"}
              opacity={(0.85 - frame.fieldImpactT * 0.6).toFixed(2)}
            />
          ))}
        </g>
      )}

      {/* ==================== SHIMMERING BLUE HEXAGONAL FORCE FIELD ==================== */}
      {showForceField && (
        <g pointerEvents="none">
          <path
            d="M522,0 Q554,193 516,386 L686,386 L686,0 Z"
            fill="#28B5FF"
            opacity={(0.08 + frame.fieldGlow * 0.14).toFixed(2)}
          />
          {HEX_NODES.map(([hx, hy], idx) => {
            const dist = Math.hypot(hx - 544, hy - 176);
            const lit = Math.max(0.18, 1 - dist / 210) * frame.fieldGlow;
            return (
              <polygon
                key={idx}
                points={`${hx - 14},${hy - 8} ${hx},${hy - 16} ${hx + 14},${hy - 8} ${hx + 14},${hy + 8} ${hx},${hy + 16} ${hx - 14},${hy + 8}`}
                fill="#5CD4FF"
                fillOpacity={(lit * 0.16).toFixed(2)}
                stroke="#B5F2FF"
                strokeWidth={lit > 0.55 ? "1.9" : "1.1"}
                strokeOpacity={(0.22 + lit * 0.72).toFixed(2)}
              />
            );
          })}
          {frame.axeRebounded && (
            <g transform="translate(544, 176)">
              <circle
                r={16 + frame.fieldImpactT * 88}
                fill="none"
                stroke="#9EEEFF"
                strokeWidth="3.2"
                opacity={(1 - frame.fieldImpactT * 0.75).toFixed(2)}
              />
              <circle
                r={8 + frame.fieldImpactT * 52}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
                opacity={(1 - frame.fieldImpactT * 0.65).toFixed(2)}
              />
              <path
                d="M0,0 L-32,-24 L-18,-44 M0,0 L-28,28 L-52,22 M0,0 L24,-34"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.2"
                strokeLinecap="round"
                opacity={(1 - frame.fieldImpactT * 0.72).toFixed(2)}
              />
            </g>
          )}
        </g>
      )}

      {/* ==================== SPINNING STEEL AXE REBOUNDING VIOLENTLY ==================== */}
      <g pointerEvents="none">
        <path
          d={
            frame.axeRebounded
              ? `M${frame.axeX + 128},${frame.axeY + 12} Q${frame.axeX + 64},${frame.axeY - 18} ${frame.axeX},${frame.axeY}`
              : `M${frame.axeX - 118},${frame.axeY + 16} Q${frame.axeX - 58},${frame.axeY - 10} ${frame.axeX},${frame.axeY}`
          }
          fill="none"
          stroke={frame.axeRebounded ? "#7BE8FF" : "#FFE099"}
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.52"
        />
        <g transform={`translate(${frame.axeX}, ${frame.axeY})`}>
          <ArenaAxeProp
            idPrefix={`${idPrefix}-cliff-axe`}
            scale={1.08}
            rotateDeg={frame.axeSpinDeg}
            rimColor={frame.axeRebounded ? "#B5F5FF" : "#FFE89E"}
          />
        </g>
      </g>
    </g>
  );
};
