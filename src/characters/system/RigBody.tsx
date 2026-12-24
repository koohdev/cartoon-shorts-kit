import React from "react";
import { RigOneHandProp, isTwoHandProp } from "./RigHeldProps";
import { RigOutfitDetail } from "./RigOutfits";
import {
  type CharacterHeldPropId,
  type CutoutFrameState,
  type CutoutHandSwap,
  type ResolvedCharacterConfig,
} from "./types";
import { type TravelerPoseId } from "../../logic/studioState";

interface RigBodyProps {
  config: ResolvedCharacterConfig;
  pid: string;
  pose: TravelerPoseId;
  frame: CutoutFrameState;
  isWalking: boolean;
  fireOnRight: boolean;
  surfing?: boolean;
  heldProp?: CharacterHeldPropId;
  animate?: boolean;
}

export const RigBackCapeAndTail: React.FC<RigBodyProps> = ({
  config,
  pid,
  fireOnRight,
}) => {
  const { definition, palette, tailStyle } = config;
  const capeTex = `url(#${pid}-tex-${definition.textures.cape})`;

  return (
    <g>
      {/* Nightcrawler's Curling Tapered Prehensile Tail with Spade Tip & Firelight Rim */}
      {tailStyle !== "none" && (
        <g>
          <path
            d={
              fireOnRight
                ? "M-9,-16 C-28,-13 -40,-28 -34,-45 C-30,-56 -38,-64 -45,-57"
                : "M9,-16 C28,-13 40,-28 34,-45 C30,-56 38,-64 45,-57"
            }
            fill="none"
            stroke={palette.skinShadow}
            strokeWidth={tailStyle === "kurt-classic" ? "5.2" : "4.2"}
            strokeLinecap="round"
          />
          <path
            d={
              fireOnRight
                ? "M-9,-16 C-28,-13 -40,-28 -34,-45 C-30,-56 -38,-64 -45,-57"
                : "M9,-16 C28,-13 40,-28 34,-45 C30,-56 38,-64 45,-57"
            }
            fill="none"
            stroke={palette.skinLit}
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeDasharray="24 40"
            opacity="0.65"
          />
          <path
            d={
              fireOnRight
                ? "M-45,-57 L-52.5,-62 L-47.5,-50.5 L-41,-48 Z"
                : "M45,-57 L52.5,-62 L47.5,-50.5 L41,-48 Z"
            }
            fill={palette.skinMid}
          />
          <path
            d={
              fireOnRight
                ? "M-45,-57 L-52.5,-62 L-46,-54 Z"
                : "M45,-57 L52.5,-62 L46,-54 Z"
            }
            fill={palette.skinLit}
            opacity="0.5"
          />
        </g>
      )}

      {/* Layered Draped Back Cape with Deep Folds & Embroidered Edge */}
      {definition.anatomy.hasCape && (
        <g>
          <path
            d="M-24,-59 C-34,-40 -40,-22 -44,-3 L44,-3 C40,-22 34,-40 24,-59 Z"
            fill={`url(#${pid}-cape)`}
          />
          <path
            d="M-24,-59 C-34,-40 -40,-22 -44,-3 L44,-3 C40,-22 34,-40 24,-59 Z"
            fill={capeTex}
          />
          {/* Deep overlapping cloth fold planes */}
          <path d="M-20,-54 L-33,-4 L-23,-4 Z" fill="#0A0E17" opacity="0.28" />
          <path d="M20,-54 L33,-4 L23,-4 Z" fill="#0A0E17" opacity="0.22" />
          <path d="M-41,-6 Q0,-2 41,-6" fill="none" stroke={palette.accent} strokeWidth="1.2" opacity="0.4" />
          {/* Campfire golden bounce rim along hearth-facing edge */}
          <path
            d={
              fireOnRight
                ? "M24,-58 C33,-40 39,-22 42,-4"
                : "M-24,-58 C-33,-40 -39,-22 -42,-4"
            }
            fill="none"
            stroke={palette.rimLight}
            strokeWidth="2.3"
            strokeLinecap="round"
            opacity="0.65"
          />
        </g>
      )}
    </g>
  );
};

export const RigLegsAndBoots: React.FC<RigBodyProps> = ({
  config,
  pid,
  frame,
  isWalking,
  fireOnRight,
  surfing = false,
}) => {
  const { definition, palette } = config;
  const footStyle = definition.anatomy.footStyle;
  const legTex = `url(#${pid}-tex-${definition.textures.limbs})`;
  const bootTex = `url(#${pid}-tex-${definition.textures.boots})`;

  const isBareSkinFoot = footStyle === "agile-blue" || footStyle === "chrome-bare";
  const leftFootFill = isBareSkinFoot ? palette.skinMid : palette.boot;
  const rightFootFill = isBareSkinFoot ? palette.skinShadow : palette.bootDark;
  const rimSide = fireOnRight ? 1 : -1;

  // Dynamic crouched wide-stance surfing legs & feet planted along the surfboard deck
  if (surfing && !isWalking) {
    return (
      <g>
        {/* Back leg braced low toward surfboard tail (bent athletic surf knee) */}
        <path
          d="M-12,-20 L-23,-10 L-20,0 L-10,0 L-13,-9 L-3,-18 Z"
          fill={`url(#${pid}-suit)`}
        />
        <path
          d="M-12,-20 L-23,-10 L-20,0 L-10,0 L-13,-9 L-3,-18 Z"
          fill={legTex}
        />
        <line x1="-18" y1="-11" x2="-15" y2="-2" stroke="#FFFFFF" strokeWidth="1.3" opacity="0.55" />

        {/* Front leg lunged forward toward surfboard nose (carving drive knee) */}
        <path
          d="M3,-19 L17,-10 L14,0 L24,0 L26,-11 L12,-21 Z"
          fill={`url(#${pid}-suit)`}
        />
        <path
          d="M3,-19 L17,-10 L14,0 L24,0 L26,-11 L12,-21 Z"
          fill={legTex}
        />
        <line x1="19" y1="-11" x2="18" y2="-2" stroke="#FFFFFF" strokeWidth="1.4" opacity="0.62" />

        {/* Back surf foot planted flat on tail */}
        <path
          d="M-27,2.4 C-27,-3.6 -22,-6.5 -16,-6.5 C-11,-6.5 -9,-3.6 -9,2.4 Z"
          fill={leftFootFill}
        />
        <path
          d="M-27,2.4 C-27,-3.6 -22,-6.5 -16,-6.5 C-11,-6.5 -9,-3.6 -9,2.4 Z"
          fill={bootTex}
        />

        {/* Front surf foot planted flat toward nose */}
        <path
          d="M11,2.4 C11,-3.6 13,-6.5 18.5,-6.5 C24,-6.5 28,-3.6 28,2.4 Z"
          fill={rightFootFill}
        />
        <path
          d="M11,2.4 C11,-3.6 13,-6.5 18.5,-6.5 C24,-6.5 28,-3.6 28,2.4 Z"
          fill={bootTex}
        />
      </g>
    );
  }

  return (
    <g>
      {/* Hidden knees in Hop-Waddle mode so oval feet slide cleanly beneath torso/coat */}
      {!isWalking && (
        <>
          <rect
            x="-13.5"
            y="-22"
            width="10.2"
            height={isBareSkinFoot ? 16 : 18}
            fill={
              isBareSkinFoot ||
              config.torsoStyle.startsWith("tribute-") ||
              config.torsoStyle.startsWith("npc-") ||
              config.torsoStyle.startsWith("citizen-") ||
              config.torsoStyle.startsWith("capitol-")
                ? `url(#${pid}-suit)`
                : `url(#${pid}-suit-limb)`
            }
          />
          <rect x="-13.5" y="-22" width="10.2" height={isBareSkinFoot ? 16 : 18} fill={legTex} />
          <rect
            x="3.3"
            y="-22"
            width="10.2"
            height={isBareSkinFoot ? 16 : 18}
            fill={
              isBareSkinFoot ||
              config.torsoStyle.startsWith("tribute-") ||
              config.torsoStyle.startsWith("npc-") ||
              config.torsoStyle.startsWith("citizen-") ||
              config.torsoStyle.startsWith("capitol-")
                ? `url(#${pid}-suit)`
                : `url(#${pid}-suit-limb)`
            }
          />
          <rect x="3.3" y="-22" width="10.2" height={isBareSkinFoot ? 16 : 18} fill={legTex} />
          {footStyle === "cuffed-boot" && (
            <>
              <rect x="-14.5" y="-14" width="12.2" height="3.4" rx="1" fill={palette.accent} />
              <rect x="2.3" y="-14" width="12.2" height="3.4" rx="1" fill={palette.accent} />
            </>
          )}
          {definition.id === "doom" && (
            <>
              <line x1="-13.5" y1="-13" x2="-3.3" y2="-13" stroke="#6E7270" strokeWidth="1.2" />
              <line x1="3.3" y1="-13" x2="13.5" y2="-13" stroke="#6E7270" strokeWidth="1.2" />
            </>
          )}
          {footStyle === "chrome-bare" && (
            <>
              <line x1="-11" y1="-20" x2="-11" y2="-8" stroke="#FFFFFF" strokeWidth="1.3" opacity="0.58" />
              <line x1="11" y1="-20" x2="11" y2="-8" stroke="#FFFFFF" strokeWidth="1.1" opacity="0.45" />
            </>
          )}
        </>
      )}

      {/* Flat-Bottom Oval Feet with Sole Trim & Hearth/Cosmic Rim */}
      <g transform={`translate(${frame.leftFootX}, ${frame.leftFootY})`}>
        <path d="M-19,2 C-19,-5.2 -14.2,-8.4 -8.6,-8.4 C-3.6,-8.4 -1.8,-5.2 -1.8,2 Z" fill={leftFootFill} />
        <path d="M-19,2 C-19,-5.2 -14.2,-8.4 -8.6,-8.4 C-3.6,-8.4 -1.8,-5.2 -1.8,2 Z" fill={bootTex} />
        {footStyle !== "chrome-bare" && (
          <rect x="-18.8" y="0.2" width="16.8" height="1.8" rx="0.6" fill="#181A24" opacity="0.52" />
        )}
        {footStyle === "agile-blue" && (
          <line x1="-13.5" y1="1.6" x2="-13.5" y2="-2.2" stroke={palette.skinShadow} strokeWidth="1" />
        )}
        {rimSide === -1 && (
          <path d="M-18.2,-1.5 Q-17,-6.5 -10,-7.6" fill="none" stroke={palette.rimLight} strokeWidth="1.3" opacity="0.72" />
        )}
      </g>

      <g transform={`translate(${frame.rightFootX}, ${frame.rightFootY})`}>
        <path d="M1.8,2 C1.8,-5.2 3.6,-8.4 8.6,-8.4 C14.2,-8.4 19,-5.2 19,2 Z" fill={rightFootFill} />
        <path d="M1.8,2 C1.8,-5.2 3.6,-8.4 8.6,-8.4 C14.2,-8.4 19,-5.2 19,2 Z" fill={bootTex} />
        {footStyle !== "chrome-bare" && (
          <rect x="2" y="0.2" width="16.8" height="1.8" rx="0.6" fill="#181A24" opacity="0.52" />
        )}
        {footStyle === "agile-blue" && (
          <line x1="13.5" y1="1.6" x2="13.5" y2="-2.2" stroke={palette.skinLit} strokeWidth="0.9" opacity="0.55" />
        )}
        {rimSide === 1 && (
          <path d="M18.2,-1.5 Q17,-6.5 10,-7.6" fill="none" stroke={palette.rimLight} strokeWidth="1.3" opacity="0.72" />
        )}
      </g>
    </g>
  );
};

export const RigHand: React.FC<{
  swap: CutoutHandSwap;
  style: ResolvedCharacterConfig["definition"]["anatomy"]["handStyle"];
  fill: string;
  flip?: boolean;
}> = ({ swap, style, fill, flip = false }) => (
  <g transform={`translate(0, 21.5) scale(${flip ? -1 : 1}, 1)`}>
    {swap === "point" ? (
      <g fill={fill}>
        <ellipse cx="0" cy="4.2" rx="5.6" ry="5" />
        <rect x="0.8" y="3.5" width="4.4" height="12.5" rx="2.2" />
        <ellipse cx="-4.8" cy="4.6" rx="2.8" ry="2.2" />
      </g>
    ) : swap === "open" ? (
      style === "three-finger" ? (
        <path
          d="M-4.6,0 L4.6,0 L6.8,6.8 C7.6,9.2 5.2,10.2 3.8,8 L2.6,6.5 L2.4,11.6 C2.2,13.8 -0.4,13.8 -0.4,11.6 L-0.6,6.8 L-3.6,10.8 C-5,12.6 -7.2,11.2 -6,9 L-4.6,4.8 Z"
          fill={fill}
        />
      ) : (
        <path
          d="M-5.2,0 L5.2,0 L7.6,6.6 C8.6,9 6.2,10.6 4.6,8.4 L3.4,6.5 L3.6,11.6 C3.6,13.6 1.2,13.8 1,11.6 L0.5,7.4 L-0.4,12.2 C-0.8,14.2 -3.2,14 -2.8,11.6 L-2.2,7.2 L-4.2,10.8 C-5.4,12.8 -7.6,11.6 -6.6,9.4 L-5.2,5.6 L-7.4,7.4 C-9,8.6 -10.2,6.8 -8.6,5.2 Z"
          fill={fill}
        />
      )
    ) : (
      <g fill={fill}>
        <ellipse cx="0" cy="4.2" rx="5.1" ry="5.4" />
        <ellipse cx="-3.9" cy="2.1" rx="2.5" ry="2.0" transform="rotate(-18 -3.9 2.1)" />
      </g>
    )}
  </g>
);

export const RigArms: React.FC<RigBodyProps> = ({
  config,
  pid,
  pose,
  frame,
  fireOnRight,
  surfing = false,
  heldProp = "none",
  animate = true,
}) => {
  const { definition, palette, torsoStyle } = config;
  const isWarm = pose === "warm";
  const isStargaze = pose === "stargaze";
  const limbTex = `url(#${pid}-tex-${definition.textures.limbs})`;

  const isKurtJacket =
    torsoStyle === "kurt-classic-jacket" || torsoStyle === "kurt-young-jacket";
  const isSurfer = torsoStyle === "surfer-chrome";
  const isTribute = torsoStyle.startsWith("tribute-");
  const isNpc =
    torsoStyle.startsWith("npc-") ||
    torsoStyle.startsWith("citizen-") ||
    torsoStyle.startsWith("capitol-");
  const isPeacekeeper = torsoStyle === "npc-peacekeeper";
  const isBeast = definition.id === "beast";
  const armOffsetX =
    definition.proportions?.armOffsetX ?? (isBeast ? 21 : isKurtJacket ? 17 : 18.5);
  const armW =
    definition.proportions?.armWidth ?? (isBeast ? 12.2 : isKurtJacket ? 9.6 : 10.8);

  const sleeveFill = isKurtJacket
    ? "#9C2630"
    : isBeast || isSurfer || isTribute || isNpc
      ? `url(#${pid}-suit)`
      : `url(#${pid}-suit-limb)`;
  const handFill = isPeacekeeper
    ? palette.glove
    : isBeast || definition.id === "nightcrawler" || isSurfer || isTribute || isNpc
      ? palette.skinMid
      : palette.glove;

  const twoHandCarry = isTwoHandProp(heldProp) || frame.carryMode === "two-hand";
  const hasOneHandProp = heldProp !== "none" && !isTwoHandProp(heldProp);

  const gesturedRight = frame.armPose === "raised" && (!fireOnRight || frame.rightArmAngleDelta !== 0);
  const gesturedLeft = frame.armPose === "raised" && (fireOnRight || frame.leftArmAngleDelta !== 0);

  const baseRight = surfing
    ? -76
    : twoHandCarry
      ? 28
      : hasOneHandProp
        ? -42
        : isWarm && fireOnRight
          ? -58
          : isWarm
            ? 12
            : isSurfer
              ? fireOnRight
                ? -5
                : 2
              : 3;
  const baseLeft = surfing
    ? 58
    : twoHandCarry
      ? -28
      : isWarm && !fireOnRight
        ? 58
        : isWarm
          ? -12
          : isSurfer
            ? fireOnRight
              ? -2
              : 5
            : -3;

  const rightAngle =
    (gesturedRight && !twoHandCarry ? -104 : isStargaze && !surfing && !twoHandCarry ? -5 : baseRight) +
    (twoHandCarry ? 0 : frame.rightArmAngleDelta);
  const leftAngle =
    (gesturedLeft && !twoHandCarry ? 104 : isStargaze && !surfing && !twoHandCarry ? 5 : baseLeft) +
    (twoHandCarry ? 0 : frame.leftArmAngleDelta);
  const shoulderOffsetX = armOffsetX - 2.2;

  const renderArm = (dir: -1 | 1) => {
    const isRight = dir === 1;
    const angle = isRight ? rightAngle : leftAngle;
    const isRaised = isRight ? gesturedRight : gesturedLeft;
    const swap: CutoutHandSwap = twoHandCarry
      ? "mitten"
      : isRaised
        ? frame.handSwap
        : surfing
          ? "open"
          : "mitten";

    return (
      <g key={dir} transform={`translate(${dir * shoulderOffsetX}, -50) rotate(${angle})`}>
        <rect x={-armW / 2} y="-2" width={armW} height="26.5" rx={armW / 2} fill={sleeveFill} />
        <rect x={-armW / 2} y="-2" width={armW} height="26.5" rx={armW / 2} fill={limbTex} />
        {definition.id === "magneto" && (
          <>
            <rect x={-armW / 2 - 0.5} y="12.5" width={armW + 1} height="13" rx="3" fill={palette.glove} />
            <rect x={-armW / 2 - 0.8} y="11.5" width={armW + 1.6} height="3" rx="1" fill="#8C488C" />
          </>
        )}
        {definition.id === "doom" && (
          <>
            <line x1={-armW / 2} y1="14" x2={armW / 2} y2="14" stroke="#686C6A" strokeWidth="1.3" />
            <line x1={-armW / 2} y1="21" x2={armW / 2} y2="21" stroke="#686C6A" strokeWidth="1.1" />
          </>
        )}
        {isSurfer && (
          <line
            x1={isRight ? 1.8 : -1.8}
            y1="2"
            x2={isRight ? 1.8 : -1.8}
            y2="23"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.58"
          />
        )}
        {isBeast && (
          <path
            d={`M${-armW / 2 - 0.5},20 L${armW / 2 + 0.5},20 L${armW / 2 + 0.2},26.5 L${-armW / 2 - 0.2},26.5 Z`}
            fill={palette.skinMid}
          />
        )}
        {isKurtJacket && (
          <>
            <rect x={-armW / 2 - 0.4} y="14" width={armW + 0.8} height="11.5" rx="2.6" fill="#221D2C" />
            <line x1={-armW / 2} y1="14" x2={armW / 2} y2="14" stroke="#E0B046" strokeWidth="1.1" opacity="0.72" />
          </>
        )}
        {isTribute && (
          <line
            x1={-armW / 2 + 0.4}
            y1="21.5"
            x2={armW / 2 - 0.4}
            y2="21.5"
            stroke={palette.accent}
            strokeWidth="1.5"
            opacity="0.82"
          />
        )}
        {/* One-handed held prop / weapon locked right into the character's right hand */}
        {isRight && hasOneHandProp && (
          <RigOneHandProp
            prop={heldProp}
            armAngleDeg={angle}
            weaponAngleOffset={frame.weaponAngleOffset}
            firing={
              frame.combatVfx === "blast" ||
              frame.combatVfx === "arrow" ||
              frame.combatVfx === "knife"
            }
            animate={animate}
            pid={pid}
          />
        )}
        <RigHand
          swap={swap}
          style={definition.anatomy.handStyle}
          fill={handFill}
          flip={!isRight}
        />
      </g>
    );
  };

  return (
    <g>
      {renderArm(1)}
      {renderArm(-1)}
    </g>
  );
};

export const RigTorso: React.FC<RigBodyProps> = ({
  config,
  pid,
  isWalking,
  fireOnRight,
}) => {
  const { definition, palette } = config;
  const hemY = isWalking ? -11 : -20;
  const neckFill = definition.proportions?.neckUsesSkin
    ? palette.skinShadow
    : "#1E2028";

  return (
    <g filter={`url(#${pid}-shadow)`}>
      {/* Solid Neck / Collar Connector seated behind chin (zero head gap!) */}
      <rect x="-12" y="-66" width="24" height="13" rx="4" fill={neckFill} />
      <RigOutfitDetail config={config} pid={pid} hemY={hemY} fireOnRight={fireOnRight} />
    </g>
  );
};
