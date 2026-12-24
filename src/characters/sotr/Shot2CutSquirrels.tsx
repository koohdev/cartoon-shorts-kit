import React from "react";
import { type Shot2FrameState } from "../../logic/sotrShot2State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { GoldenSquirrelMutt } from "./props/SotrSharedProps";
import { DenseGrassBank, SotrTextureDefs } from "./props/SotrTextureDefs";
import { YOUNG_HAYMITCH_RIG_DEF } from "./sotrCharacterDefs";

interface Shot2CutSquirrelsProps {
  idPrefix: string;
  frame: Shot2FrameState;
  showSquirrels: boolean;
  showPetals: boolean;
  silhouetteMode: boolean;
}

const PETALS = [
  { x: 310, y: 120, dx: 180, dy: 96, c: "#E8384F", r: 42, ph: 0 },
  { x: 344, y: 180, dx: 210, dy: -46, c: "#F5C438", r: -28, ph: 1 },
  { x: 290, y: 210, dx: 165, dy: 112, c: "#9D4EDD", r: 64, ph: 2 },
  { x: 400, y: 150, dx: 195, dy: 72, c: "#7A5B32", r: 18, ph: 3 },
  { x: 360, y: 240, dx: 140, dy: -68, c: "#E8384F", r: -52, ph: 4 },
  { x: 452, y: 192, dx: 130, dy: 98, c: "#F5C438", r: 85, ph: 5 },
  { x: 422, y: 108, dx: 155, dy: 124, c: "#547A36", r: -16, ph: 6 },
  { x: 268, y: 154, dx: 230, dy: 44, c: "#9D4EDD", r: 30, ph: 7 },
  { x: 332, y: 92, dx: 160, dy: 144, c: "#E8384F", r: -44, ph: 8 },
  { x: 386, y: 268, dx: 150, dy: -52, c: "#9D4EDD", r: 22, ph: 9 },
];

/**
 * Shot 2 · Cut 2 (00:06.7 - 00:08.3):
 * Textured mossy forest clearing framed against sunlit golden HDRI sky, lush layered grasses,
 * hanging vines, toxic arena wildflowers, and our real studio 2.5D `CharacterRig` for
 * dark-curly-haired Haymitch slashing his forged steel arena axe through diving golden squirrel mutts!
 */
export const Shot2CutSquirrelsBack: React.FC<{ idPrefix: string; frame: Shot2FrameState }> = ({
  idPrefix,
  frame,
}) => (
  <g>
    <SotrTextureDefs idPrefix={idPrefix} />
    <defs>
      <linearGradient id={`${idPrefix}-forest-mist`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1B3D38" stopOpacity="0" />
        <stop offset="32%" stopColor="#204538" stopOpacity="0.34" />
        <stop offset="68%" stopColor="#244A34" stopOpacity="0.72" />
        <stop offset="100%" stopColor="#0E1B16" stopOpacity="0.96" />
      </linearGradient>
    </defs>

    {/* Seamless emerald forest haze letting golden HDRI sky peek cleanly through upper canopy */}
    <rect y="0" width="686" height="386" fill={`url(#${idPrefix}-forest-mist)`} />
    <rect y="0" width="686" height="386" fill={`url(#${idPrefix}-tex-canopy)`} opacity="0.55" />

    {/* Distant misty pine/oak trunks with bark grain */}
    {[48, 128, 224, 342, 466, 568, 636].map((tx, idx) => (
      <g key={tx} opacity={idx % 2 === 0 ? "0.78" : "0.56"}>
        <path
          d={`M${tx - 16},0 L${tx + 18},0 L${tx + 24 + (idx % 3) * 4},386 L${tx - 22},386 Z`}
          fill={idx % 2 === 0 ? "#182921" : "#22382B"}
        />
        <path
          d={`M${tx - 16},0 L${tx + 18},0 L${tx + 24 + (idx % 3) * 4},386 L${tx - 22},386 Z`}
          fill={`url(#${idPrefix}-tex-bark)`}
          opacity="0.5"
        />
        <path d={`M${tx - 6},40 Q${tx + 2},160 ${tx - 4},290`} stroke="#58914E" strokeWidth="3.2" fill="none" opacity="0.42" />
      </g>
    ))}

    {/* Heavy mossy foreground-midground oak trunks with bark fibers & overhanging gnarled limb */}
    <g fill="#121D17" stroke="#080D0A" strokeWidth="1.5">
      <path d="M-12,0 L76,0 L94,386 L-12,386 Z" />
      <path d="M614,0 L700,0 L700,386 L588,386 Z" />
      <path d="M58,34 C128,68 194,28 286,38 C326,42 358,32 378,24 C344,50 296,58 242,54 C180,50 124,96 64,74 Z" />
      <path d="M186,44 C208,68 232,76 266,76 C238,84 206,82 178,56 Z" fill="#18261E" />
    </g>
    <g fill={`url(#${idPrefix}-tex-bark)`} opacity="0.72" pointerEvents="none">
      <path d="M-12,0 L76,0 L94,386 L-12,386 Z" />
      <path d="M614,0 L700,0 L700,386 L588,386 Z" />
    </g>
    {/* Hanging forest vines & leaf sprigs along upper limb */}
    <g fill="none" stroke="#2D5734" strokeWidth="2.2" opacity="0.78">
      <path d="M148,58 Q142,92 150,124" />
      <path d="M236,54 Q244,86 238,112" />
      <path d="M598,28 Q584,78 594,132" />
    </g>
    {/* Lush moss pads along trunks */}
    <path d="M72,180 C84,186 86,238 78,266" stroke="#538A42" strokeWidth="7" fill="none" strokeLinecap="round" opacity="0.68" />
    <path d="M598,144 C586,158 588,220 594,252" stroke="#4D803E" strokeWidth="7" fill="none" strokeLinecap="round" opacity="0.66" />

    {/* Textured forest floor soil bank + velvety moss patches */}
    <path d="M0,308 Q186,288 372,304 T686,294 L686,386 L0,386 Z" fill="#182419" />
    <path d="M0,308 Q186,288 372,304 T686,294 L686,386 L0,386 Z" fill={`url(#${idPrefix}-tex-soil)`} opacity="0.85" />
    <ellipse cx="268" cy="322" rx="164" ry="18" fill={`url(#${idPrefix}-tex-moss)`} />
    <ellipse cx="478" cy="316" rx="134" ry="16" fill="#2A4F2B" opacity="0.45" />

    {/* Midground dense layered grass bank & vivid toxic arena wildflowers behind Haymitch */}
    <DenseGrassBank
      yBase={312}
      xStart={20}
      xEnd={670}
      count={54}
      maxHeight={34}
      swayOffset={frame.tick * 0.4}
      palette={["#183620", "#2E5E30", "#5C994C"]}
      includeWildflowers
      seed={37}
    />
    {/* Soft drifting canopy pollen glow */}
    <g transform={`translate(0, ${(frame.tick % 2) * 0.5})`} opacity="0.28">
      <ellipse cx="448" cy="288" rx="92" ry="14" fill="#6BB574" />
    </g>
  </g>
);

export const Shot2CutSquirrelsFront: React.FC<Shot2CutSquirrelsProps> = ({
  idPrefix,
  frame,
  showSquirrels,
  showPetals,
  silhouetteMode,
}) => {
  const leap = frame.squirrelLeapT;
  const haymitchCombatFrame = {
    ...NEUTRAL_CUTOUT_FRAME,
    tick: frame.tick,
    bodyTiltDeg: frame.haymitchLeanDeg,
    bodyBounceY: frame.tick % 2 === 0 ? -4 : 0,
    facingFlip: 1 as const,
    leftFootX: -5,
    rightFootX: 6,
    rightFootY: -2,
    headTiltDeg: 4,
    eyeState: "angry" as const,
    mouthShape: frame.slashTrailOpacity > 0.35 ? ("wide" as const) : ("open" as const),
    armPose: "down" as const,
    handSwap: "mitten" as const,
    rightArmAngleDelta: frame.axeSwingDeg * 0.25 - 28,
    leftArmAngleDelta: 24,
    weaponAngleOffset: frame.axeSwingDeg * 0.18 + 24,
    combatVfx: "none" as const,
    vfxIntensity: 0,
  };

  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-slash-arc`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="45%" stopColor="#FFE89E" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#FF9E3B" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      {/* ==================== STUDIO 2.5D CHARACTER RIG: DARK-CURLY YOUNG HAYMITCH ==================== */}
      <CharacterRig
        characterId="beetee"
        definitionOverride={YOUNG_HAYMITCH_RIG_DEF}
        pose="center"
        heldProp="axe"
        side="left"
        x={236}
        y={316}
        scale={1.34}
        animate={false}
        silhouetteMode={silhouetteMode}
        idPrefix={`${idPrefix}-hay2-rig`}
        frameOverride={haymitchCombatFrame}
      />

      {/* Extra crisp sweeping golden blade trail arcing straight into lead squirrel mutt */}
      {frame.slashTrailOpacity > 0.05 && (
        <path
          d="M276,122 C398,136 434,228 344,306 C410,248 386,162 268,138 Z"
          fill={`url(#${idPrefix}-slash-arc)`}
          opacity={frame.slashTrailOpacity.toFixed(2)}
          pointerEvents="none"
        />
      )}

      {/* ==================== DIVING GOLDEN SQUIRREL MUTTS (ARTICULATED CREATURES!) ==================== */}
      {showSquirrels && (
        <g>
          <g
            transform={`translate(${(516 - leap * 116).toFixed(1)}, ${(108 + Math.sin(leap * Math.PI) * 20).toFixed(1)}) rotate(${-18 + leap * 18})`}
          >
            <GoldenSquirrelMutt
              idPrefix={`${idPrefix}-sq-1`}
              scale={1.34}
              flipX
              pose="dive"
              tick={frame.tick}
            />
          </g>
          <g
            transform={`translate(${(536 + leap * 52).toFixed(1)}, ${(204 - Math.sin(leap * Math.PI) * 32).toFixed(1)}) rotate(${-22 + frame.tick * 5})`}
          >
            <GoldenSquirrelMutt
              idPrefix={`${idPrefix}-sq-2`}
              scale={1.16}
              flipX
              pose="snarl"
              tick={frame.tick + 2}
            />
          </g>
          <g
            transform={`translate(${(588 - leap * 112).toFixed(1)}, ${(292 - Math.sin(leap * Math.PI * 0.9) * 24).toFixed(1)}) rotate(-12)`}
          >
            <GoldenSquirrelMutt
              idPrefix={`${idPrefix}-sq-3`}
              scale={1.06}
              flipX
              pose="pounce"
              tick={frame.tick + 1}
            />
          </g>
        </g>
      )}

      {/* Scattering dry leaves & vivid toxic red/yellow/purple flower petals */}
      {showPetals && (
        <g pointerEvents="none">
          {PETALS.map((p, idx) => {
            const t = (frame.petalScatterT + p.ph * 0.14) % 1;
            const px = p.x + p.dx * t;
            const py = p.y + p.dy * t + t * t * 28;
            return (
              <ellipse
                key={idx}
                cx={px.toFixed(1)}
                cy={py.toFixed(1)}
                rx="7.5"
                ry="3.6"
                fill={p.c}
                stroke="#1F120E"
                strokeWidth="0.7"
                transform={`rotate(${p.r + frame.tick * 18} ${px.toFixed(1)} ${py.toFixed(1)})`}
                opacity={(0.92 - t * 0.35).toFixed(2)}
              />
            );
          })}
        </g>
      )}

      {/* Dense foreground grasses & serrated fern fronds framing bottom corners */}
      <DenseGrassBank
        yBase={388}
        xStart={-8}
        xEnd={694}
        count={42}
        maxHeight={46}
        swayOffset={frame.tick * 0.52}
        palette={["#0D2116", "#183B24", "#2B5E34"]}
        seed={71}
      />
      <g fill="#122B1E" stroke="#08140E" strokeWidth="1" strokeLinejoin="round" pointerEvents="none">
        <path d="M-12,386 L12,356 L4,344 L36,334 L26,320 L62,316 L54,302 L92,304 L88,292 L134,296 L108,314 L120,322 L84,332 L92,344 L56,356 L62,368 L30,386 Z" />
        <path d="M54,386 L82,358 L78,346 L112,338 L108,326 L144,328 L178,324 L148,342 L156,352 L120,358 L124,370 L88,386 Z" fill="#1F452E" />
        <path d="M698,386 L666,352 L674,340 L634,330 L642,316 L598,310 L604,296 L556,294 L560,282 L506,288 L544,308 L534,318 L576,328 L570,340 L612,352 L606,366 L646,386 Z" />
        <path d="M622,386 L594,358 L598,346 L560,340 L562,328 L522,330 L488,328 L524,346 L516,356 L554,362 L552,374 L586,386 Z" fill="#234F34" />
      </g>
    </g>
  );
};
