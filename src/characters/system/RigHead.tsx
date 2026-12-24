import React from "react";
import { EyesCutout, MouthCutout } from "./RigFaceExpressions";
import { RigAuraOverlay } from "./RigMountsAndAuras";
import {
  RigCapitolCrownHair,
  RigCapitolFacialMarks,
  RigCapitolHeadgear,
} from "./RigCapitolNpc";
import {
  RigTributeBackHair,
  RigTributeCrownHair,
  RigTributeFacialMarks,
} from "./RigTributeHair";
import { type CutoutFrameState, type ResolvedCharacterConfig } from "./types";
import { type TravelerPoseId } from "../../logic/studioState";

interface RigHeadProps {
  config: ResolvedCharacterConfig;
  pid: string;
  pose: TravelerPoseId;
  frame: CutoutFrameState;
  animate: boolean;
  fireOnRight: boolean;
}

export const RigHeadAndAccessories: React.FC<RigHeadProps> = ({
  config,
  pid,
  pose,
  frame,
  animate,
  fireOnRight,
}) => {
  const {
    definition,
    variant,
    palette,
    hairStyle,
    headgear,
    facialMarks,
    accessories,
  } = config;

  const isIdle = pose === "wave";
  const isWarm = pose === "warm";
  const isStargaze = pose === "stargaze";
  const baseTilt = isStargaze ? -8 : isWarm ? (fireOnRight ? -4 : 4) : 0;
  const totalHeadTilt = baseTilt + frame.headTiltDeg;

  const isDoom = definition.id === "doom";
  const isFriendly = Boolean(definition.proportions?.friendlySmile);
  const showMaskLeft = isDoom && (variant.id === "masked" || variant.id === "split");
  const showMaskRight = isDoom && variant.id === "masked";
  const showHumanLeft = !isDoom || variant.id === "unmasked";
  const showHumanRight = !isDoom || variant.id === "unmasked" || variant.id === "split";
  const showCrack = isDoom && variant.id === "split";

  const headTex = `url(#${pid}-tex-${definition.textures.head})`;
  const capeTex = `url(#${pid}-tex-${definition.textures.cape})`;

  const faceShapeD =
    "M0,-40 C13.5,-40 21.5,-32 21.5,-19.5 C21.5,-7 13.5,2 0,2 C-13.5,2 -21.5,-7 -21.5,-19.5 C-21.5,-32 -13.5,-40 0,-40 Z";
  const hoodOuterD =
    "M-33,-4 C-32,-25 -29,-44 -20,-54 C-13,-61 -6,-64 0,-64 C6,-64 13,-61 20,-54 C29,-44 32,-25 33,-4 C24,4 12,6 0,6 C-12,6 -24,4 -33,-4 Z";
  const hoodCavityD =
    "M-23,-6 C-24,-23 -21,-39 -12,-45 C-6,-48 6,-48 12,-45 C21,-39 24,-23 23,-6 C17,3 9,5 0,5 C-9,5 -17,3 -23,-6 Z";
  const crackPts = "0,-41 -2,-34 1.8,-28 -2.2,-22 1.4,-16 -1.8,-10 1.6,-4 -1,1 0,3";

  const isFlapping = frame.headFlapDeg !== 0;
  const flapHingeX = fireOnRight ? -17 : 17;
  const rimX = fireOnRight ? 1 : -1;

  const renderFaceAndCrown = () => (
    <g>
      {/* Outer Doom Hood (layered folds, stitched seam, warm hearth edge!) */}
      {headgear === "doom-hood" && (
        <g>
          <path d={hoodOuterD} fill={`url(#${pid}-suit)`} />
          <path d={hoodOuterD} fill={capeTex} />
          <path d="M-26,-36 C-19,-53 -9,-58 0,-58 C9,-58 19,-53 26,-36" fill="none" stroke="#164A22" strokeWidth="1.9" opacity="0.6" />
          <path d="M-29,-22 C-27,-39 -21,-52 -11,-59" fill="none" stroke="#E0B240" strokeWidth="0.9" strokeDasharray="2 2" opacity="0.45" />
          <path
            d={
              fireOnRight
                ? "M31,-6 C30,-25 27,-42 18,-52 C12,-59 6,-62 1,-63"
                : "M-31,-6 C-30,-25 -27,-42 -18,-52 C-12,-59 -6,-62 -1,-63"
            }
            fill="none"
            stroke="#FFD684"
            strokeWidth="2.3"
            strokeLinecap="round"
            opacity="0.72"
          />
          <path d={hoodCavityD} fill="#0F1412" />
        </g>
      )}

      {/* Compact Upright Furry Ears (Beast) */}
      {headgear === "none" && definition.anatomy.ears === "beast-pointed" && (
        <g>
          <path d="M-15,-34 L-23.5,-45 L-21,-24 Z" fill={palette.skinMid} />
          <path d="M-17,-33 L-21.5,-40 L-20,-28 Z" fill="#102552" opacity="0.72" />
          <path d="M15,-34 L23.5,-45 L21,-24 Z" fill={palette.skinShadow} />
          <path d="M17,-33 L21.5,-40 L20,-28 Z" fill="#0B1B3E" opacity="0.72" />
        </g>
      )}

      {/* Crisp Pointed Elfin Ears (Nightcrawler) with warm hearth highlight */}
      {headgear === "none" && definition.anatomy.ears === "elfin-pointed" && (
        <g>
          <path d="M-19.5,-24 L-30,-30 L-20,-13 Z" fill={palette.skinLit} />
          <path d="M-21,-22 L-26.5,-26.5 L-21,-17 Z" fill="#1F2B54" opacity="0.45" />
          <path d="M19.5,-24 L30,-30 L20,-13 Z" fill={palette.skinShadow} />
          <path d="M21,-22 L26.5,-26.5 L21,-17 Z" fill="#FFCE80" opacity={fireOnRight ? 0.42 : 0.14} />
        </g>
      )}

      {/* Rounded Human Ears */}
      {definition.anatomy.ears === "round" && showHumanLeft && headgear !== "magneto-helmet" && headgear !== "peacekeeper-helmet" && (
        <ellipse cx="-20.5" cy="-19" rx="3.4" ry="5" fill={palette.skinMid} />
      )}
      {definition.anatomy.ears === "round" && showHumanRight && headgear !== "magneto-helmet" && headgear !== "peacekeeper-helmet" && (
        <ellipse cx="20.5" cy="-19" rx="3.4" ry="5" fill={palette.skinShadow} />
      )}

      {/* Back Hair Volume (Beast plush cobalt mane with gentle sculpted fur ridges) */}
      {hairStyle === "beast-classic-mane" && (
        <path
          d="M-24,-18 C-27,-34 -19,-45 0,-45 C19,-45 27,-34 24,-18 C25,-7 18,3 0,4 C-18,3 -25,-7 -24,-18 Z"
          fill={palette.hair}
        />
      )}
      {hairStyle === "beast-young-spiky" && (
        <path
          d="M-23,-20 C-24,-34 -16,-44 -6,-46 L0,-50 L7,-45 C17,-44 24,-34 23,-20 C22,-8 14,2 0,3 C-14,2 -22,-8 -23,-20 Z"
          fill={palette.hair}
        />
      )}
      <RigTributeBackHair hairStyle={hairStyle} palette={palette} />

      {/* ----- FACE CLIPPED TO SYMMETRICAL ROUNDED OVAL ----- */}
      <g clipPath={`url(#${pid}-head-clip)`}>
        {/* Doom Brushed Metal Mask with rivets & brow bevel */}
        {(showMaskLeft || showMaskRight) && (
          <g clipPath={variant.id === "split" ? `url(#${pid}-left-half)` : undefined}>
            <rect x="-24" y="-44" width="48" height="48" fill={`url(#${pid}-metal)`} />
            <rect x="-24" y="-44" width="48" height="48" fill={`url(#${pid}-tex-metal)`} />
            <path d="M-24,-44 L24,-44 L24,-33 Q0,-37 -24,-33 Z" fill="#929694" opacity="0.54" />
            <path d="M-16.5,-30.5 Q-9.5,-33.8 -2.8,-31.2" fill="none" stroke="#757876" strokeWidth="2.3" strokeLinecap="round" />
            {showMaskRight && (
              <path d="M2.8,-31.2 Q9.5,-33.8 16.5,-30.5" fill="none" stroke="#757876" strokeWidth="2.3" strokeLinecap="round" />
            )}
            <path d="M-2.2,-22 L2.2,-22 L3,-14.2 L-3,-14.2 Z" fill="#A6A9A6" opacity="0.65" />
            <rect x="-15" y="-27.2" width="11.8" height="6.2" rx="1.7" fill="#7D807E" />
            <rect x="-14.2" y="-26.5" width="10.2" height="4.8" rx="1.2" fill="#181A19" />
            <circle cx="-9" cy="-24.1" r="1.45" fill="#F8FAF8" />
            {showMaskRight && (
              <>
                <rect x="3.2" y="-27.2" width="11.8" height="6.2" rx="1.7" fill="#7D807E" />
                <rect x="4" y="-26.5" width="10.2" height="4.8" rx="1.2" fill="#181A19" />
                <circle cx="9" cy="-24.1" r="1.45" fill="#F8FAF8" />
              </>
            )}
            <rect x="-8.8" y="-11.5" width="17.6" height="6.6" rx="1.4" fill="#A6A9A6" />
            {[-7.4, -4.6, -1.8].map((vx) => (
              <rect key={vx} x={vx} y="-10.6" width="1.65" height="4.8" rx="0.45" fill="#1A1B1A" />
            ))}
            {showMaskRight &&
              [1, 3.8, 6.6].map((vx) => (
                <rect key={vx} x={vx} y="-10.6" width="1.65" height="4.8" rx="0.45" fill="#1A1B1A" />
              ))}
            <circle cx="-17" cy="-12" r="0.9" fill="#636668" />
            <circle cx="-15" cy="-4" r="0.9" fill="#636668" />
          </g>
        )}

        {/* Organic / Skin / Fur Face Base with Painterly Depth */}
        {(showHumanLeft || showHumanRight) && (
          <g clipPath={variant.id === "split" ? `url(#${pid}-right-half)` : undefined}>
            <rect x="-24" y="-44" width="48" height="48" fill={`url(#${pid}-skin)`} />
            <rect x="-24" y="-44" width="48" height="48" fill={headTex} />

            {/* Soft Directional Face Contour: cool away shadow + warm hearth cheek bounce */}
            <path
              d={`M${-rimX * 22},-42 L${-rimX * 10},-42 C${-rimX * 14},-25 ${-rimX * 14},-10 ${-rimX * 8},3 L${-rimX * 22},3 Z`}
              fill="#192042"
              opacity="0.22"
            />
            <ellipse
              cx={rimX * 13}
              cy="-14"
              rx="8"
              ry="9"
              fill="#FFBD63"
              opacity="0.2"
            />

            {/* Character Facial Marks & Sculpted Fur Tufts */}
            {facialMarks === "doom-scar" && (
              <g>
                <path d="M6,-15 C9,-18 14,-19 18,-15 C20,-10 18,-3 12,1 C8,2 5,1 4,-3 Z" fill={palette.scar} opacity="0.58" />
                <path d="M5,-16 L17,-5" stroke="#7A2D38" strokeWidth="1.05" strokeLinecap="round" opacity="0.65" />
                <path d="M7,-11 L9,-8 M11,-8 L13,-5" stroke="#5A1C26" strokeWidth="0.8" opacity="0.6" />
              </g>
            )}

            {facialMarks === "beast-sideburns" && (
              <g fill={palette.hair}>
                <path d="M-22,-22 C-17,-17 -16,-10 -12,-3 L-22,2 Z" />
                <path d="M22,-22 C17,-17 16,-10 12,-3 L22,2 Z" />
                <path d="M-13,-2 Q0,4 13,-2 L16,4 L-16,4 Z" opacity="0.94" />
                <path d="M-15,-14 L-13,-11 M15,-14 L13,-11" stroke={palette.hairHighlight} strokeWidth="0.9" opacity="0.45" />
              </g>
            )}

            {facialMarks === "kurt-classic-scars" && (
              <g fill="none" strokeLinecap="round">
                <path d="M0,-33 L0,-27 M-4,-31 L0,-28 L4,-31" stroke="#1E2B5C" strokeWidth="1.3" opacity="0.55" />
                <path d="M0.4,-33 L0.4,-27 M-3.6,-31 L0.4,-28 L4.4,-31" stroke={palette.scar} strokeWidth="0.8" opacity="0.8" />
                <path d="M-14,-14 Q-10,-11 -7,-13 M14,-14 Q10,-11 7,-13" stroke={palette.scar} strokeWidth="0.95" opacity="0.76" />
                <path d="M-11,-9 L-14,-5 M11,-9 L14,-5" stroke={palette.scar} strokeWidth="0.75" opacity="0.6" />
              </g>
            )}

            {facialMarks === "kurt-young-scars" && (
              <g fill="none" strokeLinecap="round">
                <path d="M0,-33 L-2.8,-29.5 L0,-26 L2.8,-29.5 Z" stroke={palette.scar} strokeWidth="0.9" opacity="0.75" />
                <path d="M-12,-13.5 Q-9,-10.8 -6,-12.8 M12,-13.5 Q9,-10.8 6,-12.8" stroke={palette.scar} strokeWidth="0.85" opacity="0.68" />
              </g>
            )}

            {facialMarks === "kang-scars" && (
              <g fill="none" stroke="#1E1014" strokeWidth="1.25" strokeLinecap="round" opacity="0.82">
                <path d="M-9.5,-35 L-9.5,-4 M-5.5,-35 L-5.5,-3" />
                <path d="M5.5,-35 L5.5,-3 M9.5,-35 L9.5,-4" />
              </g>
            )}

            {facialMarks === "surfer-chrome-sheen" && (
              <g>
                {/* Sleek sculpted chrome dome & cheek specular highlights */}
                <path
                  d="M-11,-36 Q0,-40 12,-35"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  opacity="0.82"
                />
                <path
                  d={`M${rimX * 14},-31 C${rimX * 17},-24 ${rimX * 17},-15 ${rimX * 13},-7`}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  opacity="0.62"
                />
                <path
                  d="M-14,-11 Q0,-15 14,-11"
                  fill="none"
                  stroke={palette.skinShadow}
                  strokeWidth="0.9"
                  opacity="0.32"
                />
              </g>
            )}

            {facialMarks === "surfer-black-cracks" && (
              <g fill="none" strokeLinecap="round">
                <path d="M-11,-36 Q0,-39 11,-35" stroke="#9AAEE8" strokeWidth="1.4" opacity="0.55" />
                <path d="M-14,-32 L-8,-26 L-12,-14 M13,-30 L7,-23 L11,-11" stroke={palette.auraPrimary} strokeWidth="1.15" opacity="0.86" />
              </g>
            )}
            <RigTributeFacialMarks facialMarks={facialMarks} palette={palette} />
            <RigCapitolFacialMarks facialMarks={facialMarks} palette={palette} />

            {/* Doom Swept Dark Hair */}
            {hairStyle === "doom-swept" && (
              <path
                d="M-22,-31 C-19,-39 -12,-43 0,-43 C12,-43 19,-39 22,-31 C16,-34 9,-36 2,-34 C-3,-36 -11,-34 -22,-31 Z"
                fill={palette.hair}
              />
            )}

            {/* Layered Eyes with Campfire Spark Glints */}
            <EyesCutout
              eyeState={frame.eyeState}
              eyeStyle={definition.anatomy.eyeStyle}
              palette={palette}
              showHumanLeft={showHumanLeft}
              fireOnRight={fireOnRight}
            />

            {/* Kelsey Grammer Beast Scholar Glasses with warm lens sheen */}
            {accessories.includes("glasses") && (
              <g>
                <rect x="-15.5" y="-25.5" width="13.2" height="8.6" rx="3" fill="#FFF2C2" opacity="0.09" />
                <rect x="2.3" y="-25.5" width="13.2" height="8.6" rx="3" fill="#FFF2C2" opacity="0.09" />
                <g fill="none" stroke="#E8C76A" strokeWidth="1.45">
                  <rect x="-15.5" y="-25.5" width="13.2" height="8.6" rx="3" />
                  <rect x="2.3" y="-25.5" width="13.2" height="8.6" rx="3" />
                  <line x1="-2.3" y1="-21.4" x2="2.3" y2="-21.4" />
                </g>
                <line x1="-13.5" y1="-24" x2="-10" y2="-18.5" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.38" />
                <line x1="4.3" y1="-24" x2="7.8" y2="-18.5" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.38" />
              </g>
            )}

            {/* Painterly Nose Bridge Shadow */}
            <path d="M-1.8,-15.5 Q0,-13.4 1.8,-15.5" fill="none" stroke={palette.skinShadow} strokeWidth="1.35" strokeLinecap="round" />

            {!isFlapping && (
              <MouthCutout
                shape={frame.mouthShape}
                isFriendly={isFriendly}
                isHalfRight={!showHumanLeft}
              />
            )}
          </g>
        )}

        {showCrack && (
          <polyline points={crackPts} fill="none" stroke="#3A3C42" strokeWidth="1.9" strokeLinejoin="round" />
        )}
      </g>

      {/* Tightly Fitted Crown Hair with crisp sheen highlights */}
      {hairStyle === "silver-swept" && (
        <g>
          <path
            d="M-21.5,-24 C-22.5,-39 -12.5,-44 0,-44 C12.5,-44 22.5,-39 21.5,-24 C18,-32 10,-36 0,-34 C-10,-36 -18,-32 -21.5,-24 Z"
            fill={palette.hair}
          />
          <path d="M-11,-39 Q0,-43 11,-39" fill="none" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.55" />
        </g>
      )}
      {hairStyle === "beast-classic-mane" && (
        <g>
          <path
            d="M-22,-22 C-23,-38 -13,-44 0,-44 C13,-44 23,-38 22,-22 C17,-31 10,-35 0,-33 C-10,-35 -17,-31 -22,-22 Z"
            fill={palette.hair}
          />
          <path d="M-12,-39 Q0,-43 12,-39" fill="none" stroke={palette.hairHighlight} strokeWidth="1.7" strokeLinecap="round" opacity="0.7" />
        </g>
      )}
      {hairStyle === "beast-young-spiky" && (
        <g>
          <path
            d="M-22,-22 C-23,-37 -13,-43 -4,-44 L1,-47 L8,-43 C16,-41 23,-35 22,-22 C17,-30 9,-34 0,-33 C-9,-34 -17,-30 -22,-22 Z"
            fill={palette.hair}
          />
          <path d="M-9,-39 Q1,-44 10,-38" fill="none" stroke={palette.hairHighlight} strokeWidth="1.8" strokeLinecap="round" opacity="0.78" />
        </g>
      )}
      {hairStyle === "kurt-classic-shag" && (
        <g>
          <path
            d="M-22,-21 C-23,-38 -14,-44 0,-44 C14,-44 23,-38 22,-21 C19,-30 13,-34 6,-32 L0,-35 L-6,-32 C-13,-34 -19,-30 -22,-21 Z"
            fill={palette.hair}
          />
          <path d="M-14,-37 Q0,-43 14,-37" fill="none" stroke={palette.hairHighlight} strokeWidth="2" strokeLinecap="round" opacity="0.82" />
        </g>
      )}
      {hairStyle === "kurt-young-wave" && (
        <g>
          <path
            d="M-22,-22 C-22.5,-38 -13,-46 0,-46 C13,-46 22.5,-38 22,-22 C18,-31 11,-35 0,-34 C-11,-35 -18,-31 -22,-22 Z"
            fill={palette.hair}
          />
          <path d="M-13,-39 Q0,-45 13,-38" fill="none" stroke={palette.hairHighlight} strokeWidth="2.1" strokeLinecap="round" opacity="0.86" />
        </g>
      )}
      {hairStyle === "kang-curly" && (
        <g>
          {/* Sculpted short dark curls with subtle gold temporal rim highlight */}
          <path
            d="M-21.5,-24 C-23,-36 -17,-44 -9,-45 C-5,-47 5,-47 9,-45 C17,-44 23,-36 21.5,-24 C18,-31 12,-35 0,-34.5 C-12,-35 -18,-31 -21.5,-24 Z"
            fill={palette.hair}
          />
          <circle cx="-13" cy="-38" r="3.6" fill={palette.hair} />
          <circle cx="-6" cy="-42" r="4" fill={palette.hair} />
          <circle cx="3" cy="-42.5" r="4.2" fill={palette.hair} />
          <circle cx="12" cy="-38.5" r="3.8" fill={palette.hair} />
          <path d="M-12,-41 Q0,-46 12,-41" fill="none" stroke={palette.rimLight} strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
        </g>
      )}
      <RigTributeCrownHair hairStyle={hairStyle} palette={palette} />
      <RigCapitolCrownHair hairStyle={hairStyle} palette={palette} />
      <RigCapitolHeadgear
        headgear={headgear}
        pid={pid}
        palette={palette}
        fireOnRight={fireOnRight}
      />

      {/* Kang Conqueror Translucent Glowing Blue Visor Helmet */}
      {headgear === "kang-visor" && (
        <g>
          <path
            d="M-23.5,-14 C-25,-30 -20,-47 0,-48 C20,-47 25,-30 23.5,-14 L21,-1 C16,4 8,6 0,6 C-8,6 -16,4 -21,-1 Z"
            fill="#1D5C99"
            opacity="0.72"
          />
          <path
            d="M-23.5,-14 C-25,-30 -20,-47 0,-48 C20,-47 25,-30 23.5,-14 L21,-1 C16,4 8,6 0,6 C-8,6 -16,4 -21,-1 Z"
            fill="none"
            stroke="#78ECFF"
            strokeWidth="1.8"
          />
          {/* Purple & metallic side temple cowls */}
          <path d="M-24,-10 C-26,-26 -22,-42 -13,-47 L-13,-35 C-17,-28 -18,-18 -16,-6 Z" fill={palette.accent} />
          <path d="M24,-10 C26,-26 22,-42 13,-47 L13,-35 C17,-28 18,-18 16,-6 Z" fill={palette.accentDark} />
          {/* Luminous white-cyan Conqueror eyes through visor */}
          <path d="M-13,-22 L-3,-20.5 L-4,-17.5 L-12,-18.5 Z" fill="#D4FCFF" />
          <path d="M13,-22 L3,-20.5 L4,-17.5 L12,-18.5 Z" fill="#D4FCFF" />
          <path d="M-8,-36 L-8,-5 M8,-36 L8,-5" stroke="#8CF0FF" strokeWidth="0.9" opacity="0.52" />
        </g>
      )}

      {/* Magneto Iconic Crimson & Plum Helmet with warm campfire specular reflection */}
      {headgear === "magneto-helmet" && (
        <g>
          <path
            d="M-24,-10 C-26,-26 -24,-43 -16,-51 C-10,-57 -4,-59 0,-59 C4,-59 10,-57 16,-51 C24,-43 26,-26 24,-10 L21,0 C19,-3 16,-8 14,-15 C16,-22 16,-31 13,-37 C9,-35 4,-33 0,-29 C-4,-33 -9,-35 -13,-37 C-16,-31 -16,-22 -14,-15 C-16,-8 -19,-3 -21,0 Z"
            fill={`url(#${pid}-suit)`}
          />
          <path
            d="M-24,-10 C-26,-26 -24,-43 -16,-51 C-10,-57 -4,-59 0,-59 C4,-59 10,-57 16,-51 C24,-43 26,-26 24,-10 L21,0 C19,-3 16,-8 14,-15 C16,-22 16,-31 13,-37 C9,-35 4,-33 0,-29 C-4,-33 -9,-35 -13,-37 C-16,-31 -16,-22 -14,-15 C-16,-8 -19,-3 -21,0 Z"
            fill={`url(#${pid}-tex-metal)`}
          />
          <path
            d="M-23,-14 C-22,-25 -20,-37 -14,-43 C-9,-40 -4,-37 0,-31 C4,-37 9,-40 14,-43 C20,-37 22,-25 23,-14 L20,-4 C18,-9 16,-16 15,-23 C14,-32 10,-37 0,-28 C-10,-37 -14,-32 -15,-23 C-16,-16 -18,-9 -20,-4 Z"
            fill={palette.accent}
          />
          <path d="M-9,-51 Q0,-56 10,-50" fill="none" stroke="#FFD6A0" strokeWidth="2.4" strokeLinecap="round" opacity="0.72" />
          <path
            d={fireOnRight ? "M16,-48 C22,-38 24,-24 22,-11" : "M-16,-48 C-22,-38 -24,-24 -22,-11"}
            fill="none"
            stroke="#FFBD63"
            strokeWidth="1.9"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>
      )}

      {/* Doom Hood Chin Wrap */}
      {headgear === "doom-hood" && (
        <path d="M-24,-2 C-17,4 -8,6 0,6 C8,6 17,4 24,-2 L20,5 L-20,5 Z" fill={`url(#${pid}-suit)`} opacity="0.96" />
      )}
    </g>
  );

  return (
    <g>
      <defs>
        <clipPath id={`${pid}-flap-top`}>
          <rect x="-42" y="-76" width="84" height="67" />
        </clipPath>
        <clipPath id={`${pid}-flap-bottom`}>
          <rect x="-42" y="-9" width="84" height="24" />
        </clipPath>
      </defs>

      {headgear === "doom-hood" && (
        <g filter={`url(#${pid}-shadow)`}>
          <path d="M-34,-48 C-29,-61 -23,-67 -15,-70 L15,-70 C23,-67 29,-61 34,-48 C22,-53 11,-55 0,-55 C-11,-55 -22,-53 -34,-48 Z" fill={`url(#${pid}-cape)`} />
          <path d="M-34,-48 C-29,-61 -23,-67 -15,-70 L15,-70 C23,-67 29,-61 34,-48 C22,-53 11,-55 0,-55 C-11,-55 -22,-53 -34,-48 Z" fill={capeTex} />
        </g>
      )}

      {accessories.includes("magneto-collar") && (
        <g filter={`url(#${pid}-shadow)`}>
          <path d="M-32,-48 C-30,-62 -26,-74 -19,-82 L-12,-66 L12,-66 L19,-82 C26,-74 30,-62 32,-48 C21,-53 10,-54 0,-54 C-10,-54 -21,-53 -32,-48 Z" fill={palette.accent} />
          <path d="M-32,-48 C-30,-62 -26,-74 -19,-82 L-12,-66 L12,-66 L19,-82 C26,-74 30,-62 32,-48 C21,-53 10,-54 0,-54 C-10,-54 -21,-53 -32,-48 Z" fill={capeTex} />
          <path d="M-19,-79 C-24,-70 -27,-60 -29,-50" fill="none" stroke="#C93844" strokeWidth="1.5" opacity="0.7" />
          <path d="M19,-79 C24,-70 27,-60 29,-50" fill="none" stroke="#F0A060" strokeWidth="1.6" opacity="0.7" />
        </g>
      )}

      <g transform={`translate(0, -59) rotate(${totalHeadTilt}) scale(1, ${frame.headSquashY})`}>
        {isFlapping ? (
          <g>
            <g clipPath={`url(#${pid}-flap-bottom)`}>{renderFaceAndCrown()}</g>
            <rect x="-17" y="-12" width="34" height="6" rx="2" fill="#1E0E14" />
            <g transform={`translate(${flapHingeX}, -9) rotate(${fireOnRight ? frame.headFlapDeg : -frame.headFlapDeg}) translate(${-flapHingeX}, 9)`}>
              <g clipPath={`url(#${pid}-flap-top)`}>{renderFaceAndCrown()}</g>
            </g>
          </g>
        ) : (
          renderFaceAndCrown()
        )}

        <RigAuraOverlay config={config} isIdle={isIdle} animate={animate} />
      </g>

      {accessories.includes("doom-clasps") && (
        <g>
          <path d="M-12.5,-55.5 Q0,-48.5 12.5,-55.5" fill="none" stroke="#D9A326" strokeWidth="2.9" strokeLinecap="round" />
          <circle cx="-13" cy="-56.2" r="5.3" fill="#E8B838" />
          <circle cx="-13" cy="-56.2" r="2.2" fill="#F4CF62" />
          <circle cx="13" cy="-56.2" r="5.3" fill="#DFAF32" />
          <circle cx="13" cy="-56.2" r="2.2" fill="#E8BF4A" />
        </g>
      )}
      {accessories.includes("magneto-clasps") && (
        <g>
          <path d="M-12.5,-55 Q0,-48.5 12.5,-55" fill="none" stroke="#8C488C" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="-13" cy="-55.6" r="5" fill="#C93844" />
          <circle cx="-13" cy="-55.6" r="2.6" fill="#E8B838" />
          <circle cx="13" cy="-55.6" r="5" fill="#C93844" />
          <circle cx="13" cy="-55.6" r="2.6" fill="#F0C44C" />
        </g>
      )}
    </g>
  );
};
