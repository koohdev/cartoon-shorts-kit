import React from "react";
import { SilhouetteFilterDef } from "../../stage/stageDefs";
import { resolveCharacterConfig } from "./roster";
import { RigArms, RigBackCapeAndTail, RigLegsAndBoots, RigTorso } from "./RigBody";
import { RigHeadAndAccessories } from "./RigHead";
import { RigMountProp } from "./RigMountsAndAuras";
import { RigTextureDefs } from "./RigTextures";
import { type CharacterRigProps } from "./types";
import { useCutoutFrame } from "./useCutoutFrame";

/**
 * Universal 2.5D Paper-Cutout Character Rig reusable across all Doomstyle scenes:
 * - Directional cast shadows & ground bounce beneath boots (or hovering cosmic glow under mount props)
 * - Reusable SilhouetteFilterDef rim halo while keeping eyes & cosmic energy luminous
 * - Full South Park stepped cutout animation system (Hop-Waddle, Talk, Flap Head, Gesture, Flip Turn)
 * - Supports rideable 2.5D mount props (e.g., Silver Surfer's Cosmic Surfboard)
 */
export const CharacterRig: React.FC<CharacterRigProps> = ({
  characterId,
  variantId,
  pose,
  animAction = "idle",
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
}) => {
  const config = resolveCharacterConfig(characterId, variantId);
  const frame = useCutoutFrame(animAction, animate, phaseOffset);
  const { definition, palette, mountProp } = config;
  const fireOnRight = side === "left";
  const isWalking = animAction === "walk" && animate;
  const pid = `${idPrefix}-${characterId}`;
  const hoverOffsetY = surfing ? 0 : (definition.proportions?.hoverOffsetY ?? 0);

  const faceShapeD =
    "M0,-40 C13.5,-40 21.5,-32 21.5,-19.5 C21.5,-7 13.5,2 0,2 C-13.5,2 -21.5,-7 -21.5,-19.5 C-21.5,-32 -13.5,-40 0,-40 Z";
  const crackPts = "0,-41 -2,-34 1.8,-28 -2.2,-22 1.4,-16 -1.8,-10 1.6,-4 -1,1 0,3";

  const x1 = fireOnRight ? "1" : "0";
  const x2 = fireOnRight ? "0" : "1";
  const gatherLean = surfing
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
      transform={`translate(${x}, ${y}) scale(${scale})`}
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

        <radialGradient id={`${pid}-hearth-bounce`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={mountProp !== "none" ? palette.auraPrimary : "#FFB84D"} stopOpacity="0.46" />
          <stop offset="60%" stopColor={mountProp !== "none" ? palette.rimLight : "#E67A28"} stopOpacity="0.16" />
          <stop offset="100%" stopColor="#E67A28" stopOpacity="0" />
        </radialGradient>

        <filter id={`${pid}-shadow`} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="1.4" stdDeviation="1.3" floodColor="#0B0F1A" floodOpacity="0.34" />
        </filter>

        {/* Reusable Backlit 2.5D Silhouette Filter with Rim Halo */}
        <SilhouetteFilterDef
          id={`${pid}-silhouette`}
          preset="character"
          rimColor={palette.rimLight}
          rimOpacity={0.78}
        />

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

      {/* Directional Cast Shadow + Ground Bounce (suppressed when carving on bright sunlit ocean) */}
      {!surfing && (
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
          <ellipse
            cx={mountProp !== "none" ? 0 : fireOnRight ? 18 : -18}
            cy="1.5"
            rx={mountProp !== "none" ? 46 : 26}
            ry="7"
            fill={`url(#${pid}-hearth-bounce)`}
          />
        </>
      )}

      {/* Stepped Cutout Transform + natural gather/surf lean + hover offset */}
      <g
        transform={`translate(0, ${frame.bodyBounceY + hoverOffsetY}) rotate(${frame.bodyTiltDeg + gatherLean}) scale(${frame.facingFlip}, 1)`}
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
            <RigArms
              config={config}
              pid={pid}
              pose={pose}
              frame={frame}
              isWalking={isWalking}
              fireOnRight={fireOnRight}
              surfing={surfing}
            />
            <RigTorso
              config={config}
              pid={pid}
              pose={pose}
              frame={frame}
              isWalking={isWalking}
              fireOnRight={fireOnRight}
              surfing={surfing}
            />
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
      </g>
    </g>
  );
};
