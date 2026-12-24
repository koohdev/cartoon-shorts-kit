import React from "react";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { PeacekeeperGuard } from "./Shot8PeacekeepersStage";
import {
  SHOT20_TEEN_BOYS_DEFS,
  WYATT_CALLOW_RIG_DEF,
  WOODBINE_CHANCE_RIG_DEF,
} from "./sotrShot20Cast";
import { type Shot20FrameState } from "../../logic/sotrShot20State";

interface Shot20BoysCrowdProps {
  idPrefix: string;
  frame: Shot20FrameState;
  showHeroes: boolean;
  showBoysCrowd: boolean;
  showPeacekeepers: boolean;
}

interface TeenBoySpec {
  id: string;
  npcIndex: number;
  baseX: number;
  y: number;
  scale: number;
  facing: 1 | -1;
  /** Direction to step away from Woodbine (+1 right, -1 left) */
  stepDir: -1 | 0 | 1;
  isRightGroup?: boolean;
}

const TEEN_BOYS_ROSTER: readonly TeenBoySpec[] = [
  // Left cluster beside Woodbine — steps LEFT away from him
  { id: "bl0", npcIndex: 0, baseX: 46, y: 298, scale: 0.72, facing: 1, stepDir: -1 },
  { id: "bl1", npcIndex: 3, baseX: 84, y: 312, scale: 0.78, facing: 1, stepDir: -1 },
  { id: "bl2", npcIndex: 4, baseX: 118, y: 294, scale: 0.69, facing: 1, stepDir: -1 },
  // Center-right of Woodbine — steps RIGHT two paces away leaving him isolated before alley
  { id: "bm0", npcIndex: 1, baseX: 266, y: 296, scale: 0.71, facing: -1, stepDir: 1 },
  { id: "bm1", npcIndex: 5, baseX: 300, y: 314, scale: 0.79, facing: -1, stepDir: 1 },
  { id: "bm2", npcIndex: 2, baseX: 336, y: 299, scale: 0.72, facing: -1, stepDir: 1 },
  { id: "bm3", npcIndex: 4, baseX: 374, y: 315, scale: 0.78, facing: -1, stepDir: 1 },
  // Right boys section near Wyatt Callow watching him march toward stage steps
  { id: "br0", npcIndex: 3, baseX: 424, y: 300, scale: 0.72, facing: 1, stepDir: 0, isRightGroup: true },
  { id: "br1", npcIndex: 0, baseX: 472, y: 314, scale: 0.76, facing: 1, stepDir: 0, isRightGroup: true },
  { id: "br2", npcIndex: 5, baseX: 522, y: 297, scale: 0.70, facing: 1, stepDir: 0, isRightGroup: true },
  { id: "br3", npcIndex: 1, baseX: 572, y: 312, scale: 0.74, facing: -1, stepDir: 0, isRightGroup: true },
];

const TeenBoyRigWalker: React.FC<{
  idPrefix: string;
  spec: TeenBoySpec;
  shiftX: number;
  eyeState: "neutral" | "wide";
}> = React.memo(({ idPrefix, spec, shiftX, eyeState }) => {
  const def = SHOT20_TEEN_BOYS_DEFS[spec.npcIndex % SHOT20_TEEN_BOYS_DEFS.length];
  return (
    <g transform={`translate(${(spec.baseX + shiftX).toFixed(1)}, ${spec.y})`}>
      <ellipse cx="0" cy="0" rx={18 * spec.scale} ry={4.6 * spec.scale} fill="#14100D" opacity="0.34" />
      <CharacterRig
        characterId={def.id}
        definitionOverride={def}
        pose="center"
        side={spec.facing === 1 ? "left" : "right"}
        facingOverride={spec.facing}
        x={0}
        y={0}
        scale={spec.scale}
        animate={false}
        hearthGlow={false}
        idPrefix={`${idPrefix}-${spec.id}`}
        frameOverride={{
          ...NEUTRAL_CUTOUT_FRAME,
          eyeState,
          mouthShape: "closed",
          leftFootX: shiftX !== 0 ? spec.stepDir * 4 : 0,
          rightFootX: shiftX !== 0 ? -spec.stepDir * 4 : 0,
          leftArmAngleDelta: 4,
          rightArmAngleDelta: -4,
        }}
      />
    </g>
  );
});

TeenBoyRigWalker.displayName = "TeenBoyRigWalker";

/** Timber stage stairs leading up right side toward Justice Building stage. */
export const StageStepsEdge: React.FC = React.memo(() => (
  <g data-testid="shot20-stage-steps">
    <rect x="650" y="218" width="190" height="128" fill="#3B2B1F" stroke="#1A120C" strokeWidth="1.8" />
    {[0, 1, 2, 3, 4].map((step) => {
      const sx = 594 + step * 14;
      const sy = 286 - step * 14;
      return (
        <g key={step}>
          <rect x={sx} y={sy} width={58} height="15" fill={step % 2 === 0 ? "#5C432F" : "#4E3827"} stroke="#1C130C" strokeWidth="1.3" />
          <rect x={sx} y={sy} width={58} height="3.2" fill="#7D5E44" opacity="0.65" />
        </g>
      );
    })}
    {/* Diagonal wooden handrail */}
    <path d="M590 250 L658 190 L664 196 L596 256 Z" fill="#4A3626" stroke="#1B120C" strokeWidth="1.2" />
    <line x1="600" y1="252" x2="600" y2="288" stroke="#362619" strokeWidth="5" />
    <line x1="646" y1="208" x2="646" y2="246" stroke="#362619" strokeWidth="5" />
  </g>
));

StageStepsEdge.displayName = "StageStepsEdge";

export const Shot20WhipPanBoys: React.FC<Shot20BoysCrowdProps> = ({
  idPrefix,
  frame,
  showHeroes,
  showBoysCrowd,
  showPeacekeepers,
}) => {
  const wyattX = 486 + frame.wyattWalkProgress * 102;
  const wyattY = 304 + frame.wyattStepY;
  const woodbineX = 200;
  const woodbineY = 306 + frame.woodbineBreathY;
  const woodbineFacing: 1 | -1 = frame.woodbineGlanceProgress > 0.35 ? -1 : 1;

  return (
    <g data-testid="shot20-boys-layer">
      {/* Timber stage stairs right edge */}
      <StageStepsEdge />

      {/* Peacekeeper guards stationed beside stage steps and behind boys rope line */}
      {showPeacekeepers && (
        <>
          <PeacekeeperGuard idPrefix={`${idPrefix}-pk0`} x={718} y={222} scale={0.68} side="left" />
          <PeacekeeperGuard idPrefix={`${idPrefix}-pk1`} x={24} y={272} scale={0.60} side="right" />
          <PeacekeeperGuard idPrefix={`${idPrefix}-pk2`} x={392} y={272} scale={0.60} side="left" />
        </>
      )}

      {/* 100% studio-native CharacterRig teenage boys crowd */}
      {showBoysCrowd &&
        TEEN_BOYS_ROSTER.map((spec) => (
          <TeenBoyRigWalker
            key={spec.id}
            idPrefix={idPrefix}
            spec={spec}
            shiftX={spec.stepDir * frame.crowdStepBackPx}
            eyeState={spec.isRightGroup ? "neutral" : frame.crowdStepBackPx > 8 ? "wide" : "neutral"}
          />
        ))}

      {/* Hero tributes */}
      {showHeroes && (
        <>
          {/* Wyatt Callow (18) marching grimly toward timber stage steps */}
          <g transform={`translate(${wyattX.toFixed(1)}, ${wyattY.toFixed(1)})`} data-testid="shot20-wyatt">
            <ellipse cx="0" cy="0" rx="22" ry="5.5" fill="#120E0B" opacity="0.4" />
            <CharacterRig
              characterId="peeta"
              definitionOverride={WYATT_CALLOW_RIG_DEF}
              pose="center"
              side="left"
              facingOverride={1}
              x={0}
              y={0}
              scale={0.86}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-wyatt`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                eyeState: frame.blinkClosed ? "squint" : "neutral",
                mouthShape: "closed",
                leftFootX: Math.sin(frame.localTimeSec * 4.4) * 5,
                rightFootX: -Math.sin(frame.localTimeSec * 4.4) * 5,
                leftArmAngleDelta: -Math.sin(frame.localTimeSec * 4.4) * 8,
                rightArmAngleDelta: Math.sin(frame.localTimeSec * 4.4) * 8,
              }}
            />
          </g>

          {/* Woodbine Chance frozen wide-eyed before shadowed side alley */}
          <g transform={`translate(${woodbineX}, ${woodbineY.toFixed(1)})`} data-testid="shot20-woodbine">
            {/* Subtle isolation dust pool spotlight behind him */}
            <ellipse cx="0" cy="2" rx="34" ry="8" fill="#100C09" opacity="0.42" />
            <CharacterRig
              characterId="beetee"
              definitionOverride={WOODBINE_CHANCE_RIG_DEF}
              pose="center"
              side={woodbineFacing === 1 ? "left" : "right"}
              facingOverride={woodbineFacing}
              x={0}
              y={0}
              scale={0.84}
              animate={false}
              hearthGlow={false}
              idPrefix={`${idPrefix}-woodbine`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                eyeState: frame.blinkClosed ? "squint" : "wide",
                mouthShape: "small",
                leftArmAngleDelta: -14,
                rightArmAngleDelta: 12,
              }}
            />
          </g>
        </>
      )}
    </g>
  );
};
