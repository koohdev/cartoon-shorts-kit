import React from "react";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { type Shot61FrameState } from "../../logic/sotrShot61To66State";
import { AMPERT_ARENA_CLOAK_DEF, HAYMITCH_ARENA_CLOAK_DEF } from "./sotrShot41To50Cast";
import { MoonlitForestBackdrop25D } from "./props/Shot61To66ForestEnv";
import { WoodlandFernCluster25D } from "./props/ArenaForest25DProps";
import { BurningTorchProp, SteelPrySpearProp, SubABunkerHatch25D } from "./props/Shot61To66Props";
import { SunflowerBombProp } from "./props/SotrSharedProps";

interface Props {
  idPrefix: string;
  frame: Shot61FrameState;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
}

/**
 * Shot 61 (06:19 - 06:27): Midnight at the mossy grassy berm.
 * Haymitch & 12-year-old Ampert lever the jammed steel hatch open with a spear,
 * then Haymitch descends the rusted iron rungs with a burning torch into Sub-A.
 */
export const Shot61HatchLayer: React.FC<Props> = ({
  idPrefix,
  frame,
  layerHero,
  layerSupport,
  layerFx,
  layerBackdrop,
}) => {
  const climbL = Math.sin(frame.climbPhase) * 6.5;
  const climbR = -climbL;
  const torchY = frame.haymitchY - 46;
  const hatchClipId = `${idPrefix}-hatch-well`;

  return (
    <g>
      <defs>
        <clipPath id={hatchClipId}>
          <rect x="262" y="120" width="164" height="190" />
        </clipPath>
        <radialGradient id={`${idPrefix}-shaft-glow`} cx="50%" cy="48%" r="54%">
          <stop offset="0%" stopColor="#FF9638" stopOpacity={0.55 * frame.torchFlicker} />
          <stop offset="55%" stopColor="#7A3614" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#090D14" stopOpacity="0" />
        </radialGradient>
      </defs>

      {layerBackdrop && (
        <MoonlitForestBackdrop25D
          idPrefix={idPrefix}
          moonX={540}
          moonY={62}
          fernSwayDeg={Math.sin(frame.localTimeSec * 1.8) * 3.5}
          showBerm
        />
      )}

      {/* Subtle warm firelight halo rising out of Sub-A hatch opening */}
      {layerFx && (
        <ellipse cx="344" cy="274" rx="132" ry="62" fill={`url(#${idPrefix}-shaft-glow)`} pointerEvents="none" />
      )}

      {/* Recessed 2.5D steel bunker hatch housing & iron ladder shaft */}
      {layerBackdrop && (
        <g transform="translate(344, 286)">
          <SubABunkerHatch25D
            idPrefix={`${idPrefix}-hatch`}
            openAmt={frame.hatchOpen}
            torchGlow={frame.torchFlicker}
            scale={1.18}
          />
          {/* Steel spear braced cleanly as a pry lever into the right jaw */}
          {!frame.isClimbing && (
            <g transform={`translate(-34, -18) rotate(${frame.pryAngleDeg})`}>
              <SteelPrySpearProp scale={0.78} />
            </g>
          )}
        </g>
      )}

      {/* Subtle dripping pipes & humming conduit cable entering left concrete collar */}
      {layerBackdrop && (
        <g stroke="#2B3746" strokeWidth="4.5" fill="none" opacity="0.88">
          <path d="M188,284 Q226,276 266,288" />
          <path d="M180,294 Q220,288 262,296" stroke="#1B2430" strokeWidth="3.2" />
          <circle cx="242" cy={292 + ((frame.localTimeSec * 28) % 24)} r="1.8" fill="#8CD6F2" opacity="0.72" />
        </g>
      )}

      {/* Ampert (12, District 3 trim — distinct face/hair/scale from Haymitch!) on moonlit lookout */}
      {layerSupport && (
        <g>
          {/* Packed coil of copper fuse & golden sunflower charge resting by Ampert's knees */}
          <g transform="translate(466, 294) scale(0.42)">
            <SunflowerBombProp idPrefix={`${idPrefix}-sb`} fuseBurn={0.08} sparkBurst={0.05} />
          </g>
          <ellipse cx="436" cy="296" rx="18" ry="4.5" fill="#06090D" opacity="0.58" />
          <CharacterRig
            characterId="beetee"
            definitionOverride={AMPERT_ARENA_CLOAK_DEF}
            pose="center"
            side="left"
            facingOverride={-1}
            x={436}
            y={294}
            scale={0.76}
            animate={false}
            idPrefix={`${idPrefix}-ampert`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              bodyTiltDeg: frame.isClimbing ? -4 + frame.ampertLookDeg * 0.25 : -10,
              rightArmAngleDelta: frame.isClimbing ? -22 : -44 + frame.pryEffort * 8,
              leftArmAngleDelta: frame.isClimbing ? 18 : 28,
              eyeState: "calm",
              mouthShape: frame.isClimbing ? "small" : "grit",
            }}
          />
          {/* Small copper fuse spool glowing faintly under moon */}
          <circle cx="468" cy="298" r="6" fill="none" stroke="#C9733C" strokeWidth="2.4" />
          <circle cx="468" cy="298" r="2.2" fill="#4A2A14" />
        </g>
      )}

      {/* Young Haymitch (dark curly hair, D12 white cloak) prying then climbing smoothly down */}
      {layerHero && (
        <g clipPath={frame.isClimbing ? `url(#${hatchClipId})` : undefined}>
          {!frame.isClimbing && (
            <ellipse cx={frame.haymitchX} cy={frame.haymitchY + 3} rx="22" ry="5" fill="#06090D" opacity="0.56" />
          )}
          <CharacterRig
            characterId="beetee"
            definitionOverride={HAYMITCH_ARENA_CLOAK_DEF}
            pose="center"
            side="right"
            facingOverride={1}
            x={frame.haymitchX}
            y={frame.haymitchY}
            scale={frame.haymitchScale}
            animate={false}
            idPrefix={`${idPrefix}-hay`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              bodyTiltDeg: frame.isClimbing ? Math.sin(frame.climbPhase) * 2.5 : 11 + frame.pryEffort * 4,
              rightArmAngleDelta: frame.isClimbing ? -112 + climbL * 4 : -68 + frame.pryEffort * 10,
              leftArmAngleDelta: frame.isClimbing ? 104 + climbR * 4 : 42 - frame.pryEffort * 8,
              leftFootX: frame.isClimbing ? 0 : -4,
              rightFootX: frame.isClimbing ? 0 : 8,
              leftFootY: frame.isClimbing ? climbL : 0,
              rightFootY: frame.isClimbing ? climbR : 0,
              eyeState: "glare",
              mouthShape: frame.isClimbing ? "closed" : "grit",
            }}
          />
          {/* Handheld blazing torch lighting the damp iron ladder walls */}
          <g transform={`translate(${frame.haymitchX + 26 * frame.haymitchScale}, ${torchY})`}>
            <BurningTorchProp
              idPrefix={`${idPrefix}-torch`}
              flicker={frame.torchFlicker}
              scale={0.78}
              rotateDeg={frame.isClimbing ? 12 : 24}
            />
          </g>
        </g>
      )}

      {/* Dense foreground moonlit ferns framing bottom corners */}
      {layerBackdrop && (
        <g pointerEvents="none">
          <WoodlandFernCluster25D x={48} y={388} scale={1.18} swayDeg={Math.sin(frame.localTimeSec * 1.9) * 4} />
          <WoodlandFernCluster25D x={642} y={392} scale={1.12} swayDeg={-Math.sin(frame.localTimeSec * 2.1) * 4} />
          <path d="M-10,368 Q120,340 240,368 Q430,344 580,364 L700,378 L700,400 L-10,400 Z" fill="#0A1210" opacity="0.65" />
        </g>
      )}
    </g>
  );
};
