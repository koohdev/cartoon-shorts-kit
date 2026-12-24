import React from "react";
import { type Shot16FrameState } from "../../logic/sotrShot16State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { DISTRICT_12_NPC_DEFS } from "./sotrDistrictNpcs";
import {
  COVEY_COUSIN_A_RIG_DEF,
  COVEY_COUSIN_B_RIG_DEF,
  LENORE_DOVE_RIG_DEF,
} from "./sotrShot16Cast";
import {
  AcousticGuitarProp,
  DandelionWildflowerCluster,
  HangingRibbonsProp,
  RedAccordionProp,
} from "./props/Shot16PorchProps";
import { DenseGrassBank } from "./props/SotrTextureDefs";
import { ForegroundPorchBalustrade } from "./props/Shot16FoliageAndCloth";

interface Shot16BandAndNeighborsProps {
  idPrefix: string;
  frame: Shot16FrameState;
  showBandAndLenore: boolean;
  showNeighbors: boolean;
  showRibbonsAndFg: boolean;
  silhouetteMode: boolean;
}

/**
 * Bright emerald-indigo patchwork Covey dress skirt overlay locked cleanly to Lenore Dove's waist
 * so she unmistakably wears her iconic flowing patchwork dress without altering RigOutfits.tsx.
 */
export const PatchworkSkirtOverlay: React.FC<{ swayDeg?: number; scale?: number }> = ({
  swayDeg = 0,
  scale = 1,
}) => (
  <g pointerEvents="none" transform={`scale(${scale}) rotate(${swayDeg.toFixed(2)}, 0, -24)`}>
    {/* Waistband ribbon tie */}
    <path d="M-15.5,-25 Q0,-23 15.5,-25 L16,-21.5 Q0,-19.5 -16,-21.5 Z" fill="#1C3D5E" stroke="#101D2E" strokeWidth="0.9" />
    <path
      d="M-16,-22 L16,-22 L25,0.5 Q0,5.5 -25,0.5 Z"
      fill="#184366"
      stroke="#0F1C2E"
      strokeWidth="1.2"
    />
    {/* Rich heirloom Covey patchwork fabric panels (emerald, deep ochre, rust crimson, indigo, plum) */}
    <polygon points="-15,-21 -3,-21 -6,-10.5 -20,-10.5" fill="#1D7A68" />
    <polygon points="-3,-21 8,-21 10,-10.5 -6,-10.5" fill="#C99432" />
    <polygon points="8,-21 15,-21 20,-10.5 10,-10.5" fill="#A83C36" />
    <polygon points="-20,-10.5 -8,-10.5 -11,1.5 -24,-0.5" fill="#8E3B63" />
    <polygon points="-8,-10.5 7,-10.5 6,2.5 -11,1.5" fill="#1D6478" />
    <polygon points="7,-10.5 20,-10.5 24,-0.5 6,2.5" fill="#2A7A4C" />
    {/* Soft draped pleat shadows */}
    <path d="M-6,-21 L-11,1.5 M6,-21 L6,2.5" stroke="#0E1824" strokeWidth="1.8" opacity="0.24" />
    <path d="M-14,-21 L-18,-1 M13,-21 L18,-1" stroke="#FFF2D6" strokeWidth="0.9" opacity="0.16" />
    {/* Hand-stitched seam lines & warm gold hem border */}
    <line x1="-20" y1="-10.5" x2="20" y2="-10.5" stroke="#18202B" strokeWidth="0.85" strokeDasharray="2 1.8" />
    <path d="M-24,-0.5 Q0,4.5 24,-0.5" fill="none" stroke="#E0B654" strokeWidth="1.35" opacity="0.9" />
  </g>
);

/**
 * White District 12 goose pecking clover playfully beside the wildflowers.
 */
const YardGooseProp: React.FC<{ x: number; y: number; bobY: number; flip?: boolean }> = ({
  x,
  y,
  bobY,
  flip = false,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${flip ? -1 : 1}, 1)`}>
    <ellipse cx="0" cy="4" rx="11" ry="2.6" fill="#1F2E1A" opacity="0.4" />
    <line x1="-3" y1="0" x2="-3" y2="4" stroke="#D97C2B" strokeWidth="1.8" />
    <line x1="3" y1="0" x2="3" y2="4" stroke="#D97C2B" strokeWidth="1.8" />
    <g transform={`translate(0, ${bobY.toFixed(1)})`}>
      <ellipse cx="0" cy="-5" rx="11" ry="7.2" fill="#F2EDE1" stroke="#7A7060" strokeWidth="1" />
      <path d="M7,-7 Q12,-14 10,-22" fill="none" stroke="#F2EDE1" strokeWidth="5.2" strokeLinecap="round" />
      <circle cx="11" cy="-22" r="4" fill="#F2EDE1" stroke="#7A7060" strokeWidth="0.8" />
      <polygon points="14,-23 20,-21 14,-19" fill="#E8842C" />
      <circle cx="12" cy="-23" r="0.8" fill="#1C1A18" />
    </g>
  </g>
);

/**
 * Layer 2 (Lenore Dove pumping her red accordion, two Covey cousins strumming acoustic guitars),
 * Layer 2.5 (smiling clapping/foot-tapping neighbors on dirt path + pecking goose),
 * and Layer 1 (foreground swaying porch railing, colorful Covey ribbons, dandelions & grass).
 */
export const Shot16BandAndNeighbors: React.FC<Shot16BandAndNeighborsProps> = ({
  idPrefix,
  frame,
  showBandAndLenore,
  showNeighbors,
  showRibbonsAndFg,
  silhouetteMode,
}) => {
  const clapOffset = frame.clapPhase * 12;
  const neighbors = [
    { x: 132, y: 314, defIdx: 0, scale: 0.76, facing: 1 as const, phase: 0.0, bouquet: false },
    { x: 204, y: 328, defIdx: 1, scale: 0.84, facing: 1 as const, phase: 0.35, bouquet: true },
    { x: 468, y: 330, defIdx: 3, scale: 0.84, facing: -1 as const, phase: 0.2, bouquet: false },
    { x: 528, y: 314, defIdx: 4, scale: 0.76, facing: -1 as const, phase: 0.5, bouquet: true },
    { x: 588, y: 324, defIdx: 2, scale: 0.79, facing: -1 as const, phase: 0.7, bouquet: false },
  ];

  return (
    <g>
      {/* ==================== LAYER 2: LENORE DOVE & COVEY GUITARISTS ==================== */}
      {showBandAndLenore && (
        <g>
          {/* Left Covey Cousin strumming sunburst acoustic guitar on porch */}
          <g transform={`translate(254, ${(246 + frame.cousinBobY).toFixed(1)})`}>
            <ellipse cx="0" cy={(-frame.cousinBobY + 3).toFixed(1)} rx="21" ry="4.4" fill="#1C120B" opacity="0.48" />
            <CharacterRig
              characterId="beetee"
              definitionOverride={COVEY_COUSIN_A_RIG_DEF}
              pose="center"
              side="right"
              facingOverride={1}
              x={0}
              y={0}
              scale={0.86}
              animate={false}
              hearthGlow={true}
              silhouetteMode={silhouetteMode}
              idPrefix={`${idPrefix}-cousin-a`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: Math.sin(frame.ribbonWavePhase * 1.1) * 2.5,
                headTiltDeg: frame.neighborNodDeg * 0.9,
                mouthShape: "closed",
                eyeState: "neutral",
                armPose: "down",
                handSwap: "mitten",
                leftArmAngleDelta: 30 + frame.strumLeftArmDeg * 0.7,
                rightArmAngleDelta: -26 - frame.strumLeftArmDeg * 0.65,
              }}
            />
            {!silhouetteMode && (
              <>
                {/* Soft smile arc */}
                <path d="M-2.5,-66.5 Q1,-63.2 4.5,-66.5" fill="none" stroke="#4D2618" strokeWidth="1.25" strokeLinecap="round" opacity="0.88" />
                <line x1="-11" y1="-44" x2="10" y2="-26" stroke="#3D2212" strokeWidth="2.8" strokeLinecap="round" opacity="0.9" />
                <g transform="translate(4, -29)">
                  <AcousticGuitarProp
                    idPrefix={`${idPrefix}-gt-a`}
                    variant="sunburst"
                    strumBlur={frame.strumBlurAlpha}
                    scale={0.86}
                    rotateDeg={-30}
                  />
                </g>
              </>
            )}
          </g>

          {/* Right Covey Cousin strumming cedar acoustic guitar & singing harmony */}
          <g transform={`translate(432, ${(246 + frame.cousinBobY * 0.85).toFixed(1)})`}>
            <ellipse cx="0" cy={(-frame.cousinBobY * 0.85 + 3).toFixed(1)} rx="21" ry="4.4" fill="#1C120B" opacity="0.48" />
            <CharacterRig
              characterId="beetee"
              definitionOverride={COVEY_COUSIN_B_RIG_DEF}
              pose="center"
              side="left"
              facingOverride={-1}
              x={0}
              y={0}
              scale={0.86}
              animate={false}
              hearthGlow={true}
              silhouetteMode={silhouetteMode}
              idPrefix={`${idPrefix}-cousin-b`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: -Math.sin(frame.ribbonWavePhase * 1.05) * 2.6,
                headTiltDeg: -frame.neighborNodDeg * 0.95,
                mouthShape: "open",
                eyeState: "neutral",
                armPose: "down",
                handSwap: "mitten",
                leftArmAngleDelta: 28 + frame.strumRightArmDeg * 0.7,
                rightArmAngleDelta: -28 - frame.strumRightArmDeg * 0.65,
              }}
            />
            {!silhouetteMode && (
              <>
                <line x1="11" y1="-44" x2="-10" y2="-26" stroke="#3D2212" strokeWidth="2.8" strokeLinecap="round" opacity="0.9" />
                <g transform="translate(-4, -29) scale(-1, 1)">
                  <AcousticGuitarProp
                    idPrefix={`${idPrefix}-gt-b`}
                    variant="cedar"
                    strumBlur={frame.strumBlurAlpha * 0.9}
                    scale={0.84}
                    rotateDeg={-28}
                  />
                </g>
              </>
            )}
          </g>

          {/* HERO: Lenore Dove centered on the porch steps pumping her worn red accordion */}
          <g transform={`translate(342, ${(260 + frame.lenoreBobY).toFixed(1)})`}>
            <ellipse cx="0" cy={(-frame.lenoreBobY + 4).toFixed(1)} rx="26" ry="5.5" fill="#1A110B" opacity="0.52" />
            <CharacterRig
              characterId="katniss"
              definitionOverride={LENORE_DOVE_RIG_DEF}
              pose="center"
              side="right"
              facingOverride={1}
              x={0}
              y={0}
              scale={1.04}
              animate={false}
              hearthGlow={true}
              silhouetteMode={silhouetteMode}
              idPrefix={`${idPrefix}-lenore`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: Math.sin(frame.ribbonWavePhase * 0.95) * 3.0,
                headTiltDeg: frame.lenoreHeadTiltDeg,
                mouthShape: frame.lenoreSinging,
                eyeState: frame.lenoreBlinkClosed ? "squint" : "neutral",
                armPose: "down",
                handSwap: "mitten",
                leftArmAngleDelta: 18 + frame.accordionBellows * 16,
                rightArmAngleDelta: -18 - frame.accordionBellows * 16,
              }}
            />
            {/* Iconic flowing emerald-indigo patchwork skirt overlay */}
            {!silhouetteMode && (
              <PatchworkSkirtOverlay swayDeg={Math.sin(frame.ribbonWavePhase) * 2.8} scale={1.04} />
            )}
            {/* Worn red accordion synced directly to her pumping bellows & hands */}
            <g transform="translate(0, -34)">
              <RedAccordionProp
                idPrefix={`${idPrefix}-acc`}
                bellows={frame.accordionBellows}
                scale={1.06}
                tiltDeg={frame.accordionTiltDeg}
              />
            </g>
            {/* Subtle golden music notes floating up as she sings fiercely */}
            {!silhouetteMode && (
              <g pointerEvents="none" fill="#FFE89C" stroke="#5C3D12" strokeWidth="0.6">
                {[0, 1, 2].map((ni) => {
                  const np = (frame.chimneySmokePhase * 1.6 + ni * 0.33) % 1;
                  const nx = -22 + ni * 22 + Math.sin(np * 6 + ni) * 7;
                  const ny = -96 - np * 36;
                  return (
                    <text
                      key={ni}
                      x={nx.toFixed(1)}
                      y={ny.toFixed(1)}
                      fontSize="13"
                      fontWeight="800"
                      opacity={(Math.sin(np * Math.PI) * 0.88).toFixed(2)}
                    >
                      {ni % 2 === 0 ? "♪" : "♫"}
                    </text>
                  );
                })}
              </g>
            )}
          </g>
        </g>
      )}

      {/* ==================== LAYER 2.5: SMILING CLAPPING NEIGHBORS ==================== */}
      {showNeighbors && (
        <g>
          {neighbors.map((n, idx) => {
            const tapDeg = idx % 2 === 0 ? frame.footTapDeg : frame.footTapDeg * 0.7;
            const clapMove = Math.round(clapOffset * (idx % 2 === 0 ? 1 : -0.85));
            return (
              <g
                key={idx}
                transform={`translate(${n.x}, ${(n.y - (frame.clapPhase * 1.8)).toFixed(1)})`}
              >
                <ellipse cx="0" cy="4" rx="20" ry="4.5" fill="#1C140D" opacity="0.45" />
                <CharacterRig
                  characterId="beetee"
                  definitionOverride={{
                    ...DISTRICT_12_NPC_DEFS[n.defIdx],
                    proportions: {
                      ...DISTRICT_12_NPC_DEFS[n.defIdx].proportions,
                      friendlySmile: true,
                    },
                  }}
                  pose="center"
                  side={n.facing === 1 ? "right" : "left"}
                  facingOverride={n.facing}
                  x={0}
                  y={0}
                  scale={n.scale}
                  animate={false}
                  hearthGlow={true}
                  silhouetteMode={silhouetteMode}
                  idPrefix={`${idPrefix}-nbr-${idx}`}
                  frameOverride={{
                    ...NEUTRAL_CUTOUT_FRAME,
                    bodyTiltDeg: Math.sin(frame.ribbonWavePhase + n.phase * 4) * 2.2,
                    headTiltDeg: frame.neighborNodDeg * (idx % 2 === 0 ? 1 : -1),
                    mouthShape: idx === 2 ? "open" : "closed",
                    eyeState: idx === 1 ? "squint" : "neutral",
                    armPose: "down",
                    handSwap: "open",
                    leftArmAngleDelta: 26 + clapMove,
                    rightArmAngleDelta: -26 - clapMove,
                    rightFootY: -tapDeg * 0.14,
                  }}
                />
                {!silhouetteMode && n.bouquet && (
                  <g transform={`translate(${n.facing * 12}, -26)`}>
                    <line x1="0" y1="6" x2="2" y2="-6" stroke="#2F6E38" strokeWidth="1.5" />
                    <line x1="0" y1="6" x2="-3" y2="-5" stroke="#3B8242" strokeWidth="1.4" />
                    <circle cx="2" cy="-7" r="2.8" fill="#F2C83B" />
                    <circle cx="-3" cy="-6" r="2.5" fill="#E64A3E" />
                    <circle cx="0" cy="-10" r="2.2" fill="#FFFDF2" />
                  </g>
                )}
              </g>
            );
          })}
          {/* Playful District 12 white goose bobbing by the wildflowers */}
          <YardGooseProp x={274} y={326} bobY={frame.gooseBobY} flip={false} />
        </g>
      )}

      {/* ==================== LAYER 1: SWAYING FOREGROUND RIBBONS & WILDFLOWERS ==================== */}
      {showRibbonsAndFg && (
        <g pointerEvents="none">
          {/* Upper foreground festoon ribbons swaying cleanly inside top camera corners */}
          <g transform="translate(-8, 18)">
            <HangingRibbonsProp width={196} wavePhase={frame.ribbonWavePhase + 0.6} density={8} />
          </g>
          <g transform="translate(498, 18)">
            <HangingRibbonsProp width={196} wavePhase={frame.ribbonWavePhase + 1.8} density={8} />
          </g>
          {/* Natural curved foreground porch balustrade & trailing ivy framing lower lens depth */}
          <ForegroundPorchBalustrade swayRad={frame.flowerSwayRad} />
          {/* Dense foreground swaying golden grass & dandelions */}
          <DenseGrassBank
            yBase={386}
            xStart={-12}
            xEnd={164}
            count={10}
            maxHeight={34}
            swayOffset={frame.flowerSwayRad * 16}
            palette={["#1C4020", "#2E6B32", "#689E44"]}
            includeWildflowers
            seed={41}
          />
          <DenseGrassBank
            yBase={386}
            xStart={526}
            xEnd={700}
            count={10}
            maxHeight={36}
            swayOffset={frame.flowerSwayRad * 16 + 0.9}
            palette={["#1C4020", "#2E6B32", "#689E44"]}
            includeWildflowers
            seed={53}
          />
          <DandelionWildflowerCluster x={66} y={382} swayRad={frame.flowerSwayRad} scale={1.25} seed={11} />
          <DandelionWildflowerCluster x={632} y={384} swayRad={frame.flowerSwayRad} scale={1.2} seed={19} />
        </g>
      )}
    </g>
  );
};
