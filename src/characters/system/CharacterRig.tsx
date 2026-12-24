import React from "react";
import { SilhouetteFilterDef } from "../../stage/stageDefs";
import { resolveCharacterConfig } from "./roster";
import { RigArms, RigBackCapeAndTail, RigLegsAndBoots, RigTorso } from "./RigBody";
import { RigHeadAndAccessories } from "./RigHead";
import {
  RigCarriedProp,
  isTwoHandProp,
  resolveEffectiveHeldProp,
} from "./RigHeldProps";
import { RigCombatVfx, resolveWeaponCombatVfx } from "./RigCombatVfx";
import { isCombatAction } from "./combatFrames";
import { RigMountProp } from "./RigMountsAndAuras";
import { RigTextureDefs } from "./RigTextures";
import { type CharacterRigProps } from "./types";
import { useCutoutFrame } from "./useCutoutFrame";

/**
 * Universal 2.5D Paper-Cutout Character Rig reusable across all Doomstyle scenes:
 * - Directional cast shadows & ground bounce beneath boots (traveling smoothly with horizontal walk!)
 * - Reusable SilhouetteFilterDef rim halo while keeping eyes & cosmic energy luminous
 * - Extended stepped cutout animation system (Walk L->R, March, Carry Walk, Hold Prop, Cheer, Hop-Waddle, Talk, Flap, Gesture, Flip Turn)
 * - Supports rideable 2.5D mount props and one-hand / two-hand held & carried props
 */
export const CharacterRig: React.FC<CharacterRigProps> = ({
  characterId,
  variantId,
  pose,
  animAction = "idle",
  heldProp = "none",
  walkRange = 76,
  phaseOffset = 0,
  side = "left",
  x,
  y,
  scale = 1,
  animate,
  silhouetteMode = false,
  surfing = false,
  idPrefix,
  onSelectLandmark,
  frameOverride,
  propOverride,
  facingOverride,
  definitionOverride,
  hearthGlow = true,
  hideShadow = false,
}) => {
  const config = definitionOverride
    ? {
        definition: definitionOverride,
        variant: definitionOverride.variants[0],
        palette: definitionOverride.palette,
        hairStyle: definitionOverride.anatomy.hairStyle,
        headgear: definitionOverride.anatomy.headgear,
        facialMarks: definitionOverride.anatomy.facialMarks,
        torsoStyle: definitionOverride.anatomy.torsoStyle,
        tailStyle: definitionOverride.anatomy.tailStyle,
        accessories: definitionOverride.anatomy.accessories,
        aura: definitionOverride.anatomy.aura,
        mountProp: definitionOverride.anatomy.mountProp ?? ("none" as const),
      }
    : resolveCharacterConfig(characterId, variantId);
  const internalFrame = useCutoutFrame(animAction, animate && !frameOverride, phaseOffset, walkRange);
  const frame = frameOverride ?? internalFrame;
  const { definition, palette, mountProp } = config;
  const fireOnRight = side === "left";
  const isWalking =
    (animAction === "walk" ||
      animAction === "stroll" ||
      animAction === "march" ||
      animAction === "carry") &&
    animate;
  const isExternal = Boolean(frameOverride);
  const isCombat = isExternal
    ? frame.combatVfx !== "none"
    : isCombatAction(animAction) && animate;
  // Fighters on the left face right (+1); fighters on the right face left (-1) so they actually fight each other!
  const combatDir: 1 | -1 = fireOnRight ? 1 : -1;
  const worldOffsetX = isExternal
    ? frame.offsetX
    : isCombat
      ? frame.offsetX * combatDir
      : frame.offsetX;
  const worldFacingFlip: 1 | -1 =
    facingOverride ?? (isExternal ? frame.facingFlip : isCombat ? combatDir : frame.facingFlip);
  const effectiveProp =
    propOverride !== undefined
      ? propOverride
      : resolveEffectiveHeldProp(heldProp, animAction, characterId);
  const carryingTwoHanded = isTwoHandProp(effectiveProp);

  const pid = `${idPrefix}-${characterId}`;
  const hoverOffsetY = surfing ? 0 : (definition.proportions?.hoverOffsetY ?? 0);

  const faceShapeD =
    "M0,-40 C13.5,-40 21.5,-32 21.5,-19.5 C21.5,-7 13.5,2 0,2 C-13.5,2 -21.5,-7 -21.5,-19.5 C-21.5,-32 -13.5,-40 0,-40 Z";
  const crackPts = "0,-41 -2,-34 1.8,-28 -2.2,-22 1.4,-16 -1.8,-10 1.6,-4 -1,1 0,3";

  const x1 = fireOnRight ? "1" : "0";
  const x2 = fireOnRight ? "0" : "1";
  const gatherLean = surfing || isExternal
    ? 0
    : isWalking
      ? 0
      : mountProp !== "none"
        ? fireOnRight
          ? 3.5
          : -3.5
        : fireOnRight
          ? 1.8
          : -1.8;
  const upperBodyTransform = surfing ? "translate(3, 5) rotate(13)" : undefined;

  return (
    <g
      transform={`translate(${x + worldOffsetX}, ${y}) scale(${scale})`}
      onClick={() => onSelectLandmark?.(definition.landmarkId)}
      className={onSelectLandmark ? "cursor-pointer pointer-events-auto" : undefined}
      role={onSelectLandmark ? "button" : undefined}
      aria-label={onSelectLandmark ? `Inspect ${definition.name}` : undefined}
    >
      <RigTextureDefs idPrefix={pid} />
      <defs>
        <linearGradient id={`${pid}-skin`} x1={x1} y1="0.2" x2={x2} y2="0.35">
          <stop offset="0%" stopColor={palette.skinLit} />
          <stop offset="46%" stopColor={palette.skinMid} />
          <stop offset="100%" stopColor={palette.skinShadow} />
        </linearGradient>

        <linearGradient id={`${pid}-suit`} x1={x1} y1="0.18" x2={x2} y2="0.34">
          <stop offset="0%" stopColor={palette.suitLit} />
          <stop offset="34%" stopColor={palette.suitMid} />
          <stop offset="100%" stopColor={palette.suitShadow} />
        </linearGradient>

        <linearGradient id={`${pid}-suit-limb`} x1={x1} y1="0.2" x2={x2} y2="0.3">
          <stop offset="0%" stopColor={palette.glove} />
          <stop offset="60%" stopColor={palette.glove} />
          <stop offset="100%" stopColor={palette.gloveDark} />
        </linearGradient>

        <linearGradient id={`${pid}-cape`} x1={x1} y1="0.08" x2={x2} y2="0.72">
          <stop offset="0%" stopColor={palette.capeLit} />
          <stop offset="50%" stopColor={palette.capeMid} />
          <stop offset="100%" stopColor={palette.capeShadow} />
        </linearGradient>

        <linearGradient id={`${pid}-metal`} x1={x1} y1="0.15" x2={x2} y2="0.35">
          <stop offset="0%" stopColor="#F0D8B4" />
          <stop offset="22%" stopColor="#CECCC4" />
          <stop offset="76%" stopColor="#AEAFAA" />
          <stop offset="100%" stopColor="#84878C" />
        </linearGradient>

        {hearthGlow && (
          <radialGradient id={`${pid}-hearth-bounce`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={mountProp !== "none" ? palette.auraPrimary : "#FFB84D"} stopOpacity="0.46" />
            <stop offset="60%" stopColor={mountProp !== "none" ? palette.rimLight : "#E67A28"} stopOpacity="0.16" />
            <stop offset="100%" stopColor="#E67A28" stopOpacity="0" />
          </radialGradient>
        )}

        <filter id={`${pid}-shadow`} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="1.4" stdDeviation="1.3" floodColor="#0B0F1A" floodOpacity="0.34" />
        </filter>

        {/* Reusable Backlit 2.5D Silhouette Filter with Rim Halo */}
        {silhouetteMode && (
          <SilhouetteFilterDef
            id={`${pid}-silhouette`}
            preset="character"
            rimColor={palette.rimLight}
            rimOpacity={0.78}
          />
        )}

        <clipPath id={`${pid}-head-clip`}>
          <path d={faceShapeD} />
        </clipPath>
        <clipPath id={`${pid}-left-half`}>
          <path d={`M-26,-46 L${crackPts.replace(/ /g, " L")} L-26,6 Z`} />
        </clipPath>
        <clipPath id={`${pid}-right-half`}>
          <path d={`M26,-46 L${crackPts.replace(/ /g, " L")} L26,6 Z`} />
        </clipPath>
      </defs>

      {/* Directional Cast Shadow + Ground Bounce (suppressed when surfing or explicitly hidden on lying/carried bodies) */}
      {!surfing && !hideShadow && (
        <>
          <ellipse
            cx={fireOnRight ? -15 : 15}
            cy="3.5"
            rx={mountProp !== "none" ? 46 : frame.bodyBounceY < -2 ? 32 : 40}
            ry={mountProp !== "none" ? 6.5 : frame.bodyBounceY < -2 ? 5.6 : 7.8}
            fill="#0F1428"
            opacity={mountProp !== "none" ? 0.34 : frame.bodyBounceY < -2 ? 0.34 : 0.48}
          />
          <ellipse cx="0" cy="2" rx={mountProp !== "none" ? 36 : 24} ry="5.2" fill="#0B0E1E" opacity="0.46" />
          {hearthGlow && (
            <ellipse
              cx={mountProp !== "none" ? 0 : fireOnRight ? 18 : -18}
              cy="1.5"
              rx={mountProp !== "none" ? 46 : 26}
              ry="7"
              fill={`url(#${pid}-hearth-bounce)`}
            />
          )}
        </>
      )}

      {/* Stepped Cutout Transform + natural gather/surf lean + squash/stretch + combat orientation */}
      <g
        transform={`translate(0, ${frame.bodyBounceY + hoverOffsetY}) rotate(${frame.bodyTiltDeg * (isExternal ? worldFacingFlip : isCombat ? combatDir : 1) + gatherLean}) scale(${worldFacingFlip * frame.bodySquashX}, ${frame.bodySquashY})`}
      >
        <g filter={silhouetteMode ? `url(#${pid}-silhouette)` : undefined}>
          <RigMountProp
            config={config}
            pid={pid}
            animate={animate}
            fireOnRight={fireOnRight}
            surfing={surfing}
          />
          <RigBackCapeAndTail
            config={config}
            pid={pid}
            pose={pose}
            frame={frame}
            isWalking={isWalking}
            fireOnRight={fireOnRight}
            surfing={surfing}
          />
          <RigLegsAndBoots
            config={config}
            pid={pid}
            pose={pose}
            frame={frame}
            isWalking={isWalking}
            fireOnRight={fireOnRight}
            surfing={surfing}
          />
          <g transform={upperBodyTransform}>
            {!carryingTwoHanded && (
              <RigArms
                config={config}
                pid={pid}
                pose={pose}
                frame={frame}
                isWalking={isWalking}
                fireOnRight={fireOnRight}
                surfing={surfing}
                heldProp={effectiveProp}
                animate={animate}
              />
            )}
            <RigTorso
              config={config}
              pid={pid}
              pose={pose}
              frame={frame}
              isWalking={isWalking}
              fireOnRight={fireOnRight}
              surfing={surfing}
            />
            {carryingTwoHanded && (
              <>
                <RigCarriedProp prop={effectiveProp} propBobY={frame.propBobY} />
                <RigArms
                  config={config}
                  pid={pid}
                  pose={pose}
                  frame={frame}
                  isWalking={isWalking}
                  fireOnRight={fireOnRight}
                  surfing={surfing}
                  heldProp={effectiveProp}
                  animate={animate}
                />
              </>
            )}
            <RigHeadAndAccessories
              config={config}
              pid={pid}
              pose={pose}
              frame={frame}
              animate={animate}
              fireOnRight={fireOnRight}
            />
          </g>
        </g>

        {/* Luminous Eyes (and Power Cosmic board wake!) glowing crisply through Silhouette Mode */}
        {silhouetteMode && (
          <g>
            {mountProp === "cosmic-surfboard" && (
              <path
                d={
                  fireOnRight
                    ? "M-58,5 C-22,10 22,9 58,2"
                    : "M58,5 C22,10 -22,9 -58,2"
                }
                fill="none"
                stroke={palette.auraPrimary}
                strokeWidth="2.1"
                strokeLinecap="round"
                opacity="0.88"
              />
            )}
            <g transform={upperBodyTransform}>
              <g transform={`translate(0, -59) rotate(${frame.headTiltDeg})`}>
                <ellipse
                  cx="-7.2"
                  cy="-21.2"
                  rx="4.2"
                  ry="2.2"
                  fill={definition.anatomy.eyeStyle === "cosmic-white" ? "#FFFFFF" : palette.rimLight}
                  opacity="0.96"
                />
                <ellipse
                  cx="7.2"
                  cy="-21.2"
                  rx="4.2"
                  ry="2.2"
                  fill={definition.anatomy.eyeStyle === "cosmic-white" ? "#FFFFFF" : palette.rimLight}
                  opacity="0.96"
                />
              </g>
            </g>
          </g>
        )}

        {/* Dynamic weapon slash trails, slam shockwaves, arrows, blades, energy blasts, parry ripples & hit sparks */}
        {isCombat && (
          <RigCombatVfx
            vfx={resolveWeaponCombatVfx(frame.combatVfx, effectiveProp)}
            intensity={frame.vfxIntensity}
            facingFlip={worldFacingFlip}
            accentColor={palette.auraPrimary}
          />
        )}
      </g>
    </g>
  );
};
