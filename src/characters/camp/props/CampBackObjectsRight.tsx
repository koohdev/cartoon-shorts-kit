import React from "react";
import {
  type CampExtraObjectId,
  type CampLandmarkId,
} from "../../../logic/campLandmarks";
import { pivot } from "../../types";

export interface CampBackObjectsRightProps {
  idPrefix: string;
  animate: boolean;
  enabledObjects?: Partial<Record<CampExtraObjectId, boolean>>;
  onSelectLandmark?: (id: CampLandmarkId) => void;
}

const isOn = (
  map: Partial<Record<CampExtraObjectId, boolean>> | undefined,
  id: CampExtraObjectId
) => (map ? map[id] !== false : true);

/**
 * Midground right & caravan-flank 2.5D Winter Camp objects (#4–#6):
 * 4. Sentry Snowman with striped scarf & twig arms (beside Right-Back Tent)
 * 5. Expedition Cargo Toboggan Sled with lashed pack (snowbank below Caravan)
 * 6. Iron-Bound Travel Chest & Glowing Brass Storm Lantern (by Caravan shafts)
 */
export const CampBackObjectsRight: React.FC<CampBackObjectsRightProps> = ({
  idPrefix,
  animate,
  enabledObjects,
  onSelectLandmark,
}) => {
  const interactive = Boolean(onSelectLandmark);

  return (
    <g>
      {/* ==================== #4. SENTRY SNOWMAN ==================== */}
      {isOn(enabledObjects, "camp_snowman") && (
        <g
          transform="translate(392, 276)"
          onClick={() => onSelectLandmark?.("camp_snowman")}
          className={interactive ? "cursor-pointer" : undefined}
          role={interactive ? "button" : undefined}
          aria-label={interactive ? "Inspect Sentry Snowman" : undefined}
        >
          {/* Snow base contact shadow */}
          <ellipse cx="2" cy="4" rx="15" ry="4.2" fill="#14182C" opacity="0.48" />

          {/* Branched Twig Arms */}
          <g stroke="#422924" strokeWidth="1.5" strokeLinecap="round">
            <line x1="-8" y1="-15" x2="-19" y2="-22" />
            <line x1="-15" y1="-19" x2="-18" y2="-25" />
            <line x1="8" y1="-15" x2="18" y2="-21" />
            <line x1="14" y1="-19" x2="17" y2="-24" />
          </g>

          {/* 3-Tier Directional Firelit-Left -> Moonlit-Right Snow Spheres */}
          <ellipse cx="0" cy="-4" rx="11.5" ry="9.5" fill={`url(#${idPrefix}-snow-ball)`} />
          <ellipse cx="0" cy="-16" rx="8.5" ry="7.4" fill={`url(#${idPrefix}-snow-ball)`} />
          <circle cx="0" cy="-26" r="6" fill={`url(#${idPrefix}-snow-ball)`} />

          {/* Warm Campfire Rim along left snow curves */}
          <path
            d="M-10.5,-5 A10.5,9 0 0,1 -5,-12 M-7.5,-16 A8,7 0 0,1 -3,-22"
            fill="none"
            stroke="#FFD68A"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.72"
          />

          {/* Coal Buttons & Eyes + Carrot Nose */}
          <circle cx="-1" cy="-18" r="1.15" fill="#1B1A2A" />
          <circle cx="-0.5" cy="-13" r="1.2" fill="#1B1A2A" />
          <circle cx="-2.4" cy="-27.2" r="1" fill="#1B1A2A" />
          <circle cx="1.8" cy="-27.2" r="1" fill="#1B1A2A" />
          <polygon points="-0.6,-25.8 -6.5,-24.6 -0.6,-23.8" fill="#E86E28" />

          {/* Knitted Crimson-and-Gold Striped Scarf with Fluttering Tail */}
          <path
            d="M-6,-21 Q0,-19 6,-21 L6,-18.5 Q0,-16.5 -6,-18.5 Z"
            fill="#C93B34"
          />
          <line x1="-3" y1="-20" x2="-3" y2="-17.8" stroke="#F5C451" strokeWidth="1.4" />
          <line x1="2" y1="-20" x2="2" y2="-17.8" stroke="#F5C451" strokeWidth="1.4" />
          <g
            className={animate ? "anim-flag" : undefined}
            style={{ ...pivot(4, -19.5), animationDelay: "0.5s" }}
          >
            <path d="M3,-19.5 L10,-15 L8,-11.5 L2,-16.5 Z" fill="#C93B34" />
            <line x1="5" y1="-16.5" x2="8.5" y2="-13.5" stroke="#F5C451" strokeWidth="1.2" />
          </g>

          {/* Cozy Knit Beanie with Snow Pom-Pom */}
          <path d="M-6,-29 C-5,-36 5,-36 6,-29 Z" fill="#2A5E47" />
          <rect x="-6.6" y="-30.5" width="13.2" height="2.6" rx="1.2" fill="#E0A548" />
          <circle cx="0" cy="-35.5" r="2.2" fill="#DCE6F7" />
        </g>
      )}

      {/* ==================== #5. EXPEDITION CARGO TOBOGGAN SLED ==================== */}
      {isOn(enabledObjects, "camp_sled") && (
        <g
          transform="translate(574, 330)"
          onClick={() => onSelectLandmark?.("camp_sled")}
          className={interactive ? "cursor-pointer" : undefined}
          role={interactive ? "button" : undefined}
          aria-label={interactive ? "Inspect Expedition Cargo Toboggan Sled" : undefined}
        >
          {/* Grounded snow trough shadow */}
          <ellipse cx="6" cy="8" rx="44" ry="7.5" fill="#13172B" opacity="0.52" />

          {/* Back Wooden Runner Rail (depth plane) */}
          <path
            d="M-32,-2 Q-38,-2 -38,-9 C-38,-14 -33,-16 -29,-13 L-32,-2 L36,-2 L42,-5"
            fill="none"
            stroke="#2B1D26"
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Slatted Curved Toboggan Deck */}
          <path
            d="M-26,-11 C-35,-11 -37,2 -24,3 L38,3 L44,-3 L-20,-3 Z"
            fill={`url(#${idPrefix}-timber-l)`}
            stroke="#2D1C22"
            strokeWidth="1.1"
          />
          <path
            d="M-26,-11 C-35,-11 -37,2 -24,3 L38,3 L44,-3 L-20,-3 Z"
            fill={`url(#${idPrefix}-wood)`}
            opacity="0.48"
          />
          {/* Front Iron-Shod Runner */}
          <path
            d="M-26,-11 C-37,-11 -39,5 -24,6 L40,6"
            fill="none"
            stroke="#1E1B2B"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Warm Firelight Glint hugging curled prow on left */}
          <path
            d="M-26,-11 C-35,-11 -37,2 -26,5"
            fill="none"
            stroke="#FFCB70"
            strokeWidth="1.35"
            strokeLinecap="round"
            opacity="0.82"
          />

          {/* Lashed Expedition Cargo: Canvas Bedroll + Leather Pack */}
          <g transform="translate(-8, -11)">
            {/* Rolled Green Canvas Bedroll */}
            <rect x="0" y="0" width="24" height="10" rx="4.5" fill="#2A5C46" stroke="#162E29" strokeWidth="0.9" />
            <ellipse cx="2" cy="5" rx="2.5" ry="4.6" fill="#4E8A6A" />
            <ellipse cx="2" cy="5" rx="1.2" ry="2.4" fill="#1F4236" />
            {/* Stacked Saddle-Leather Pack */}
            <rect x="18" y="-5" width="20" height="15" rx="2.5" fill={`url(#${idPrefix}-timber-l)`} stroke="#2B1920" strokeWidth="1" />
            <path d="M18,-2 L38,-2 L36,4 L20,4 Z" fill="#7D412C" />
            <rect x="26" y="2" width="3.5" height="3" rx="0.6" fill="#F2C05C" />
            {/* Snow dusting on pack */}
            <path d="M18,-5 Q28,-8.5 38,-5 Q37,-2.5 34,-2.5 Q26,-4 19,-2.5 Z" fill="#CFDDF2" opacity="0.92" />
            {/* Criss-cross Hemp Lashing Ropes */}
            <path d="M6,-1 L9,12 M16,-1 L19,12 M24,-5 L27,12 M34,-5 L36,12" stroke="#D9A86A" strokeWidth="1.15" />
          </g>

          {/* Coiled Tow Rope in foreground snow */}
          <path
            d="M-33,-6 C-42,-4 -45,6 -36,9 C-29,11 -26,7 -31,5"
            fill="none"
            stroke="#C9945A"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* ==================== #6. IRON-BOUND TRAVEL CHEST & STORM LANTERN ==================== */}
      {isOn(enabledObjects, "camp_ice_chest") && (
        <g
          transform="translate(646, 326)"
          onClick={() => onSelectLandmark?.("camp_ice_chest")}
          className={interactive ? "cursor-pointer" : undefined}
          role={interactive ? "button" : undefined}
          aria-label={interactive ? "Inspect Iron-Bound Travel Chest and Storm Lantern" : undefined}
        >
          {/* Contact shadow */}
          <ellipse cx="2" cy="10" rx="26" ry="5.5" fill="#12162A" opacity="0.54" />

          {/* 2.5D Domed Oak & Iron Trunk (front face + receding right side) */}
          <g transform="translate(-20, -14)">
            {/* Receding Right Depth Plane */}
            <polygon points="32,4 42,-1 42,20 32,24" fill="#32212E" />
            <path d="M32,4 Q37,-4 42,-1 L42,4 L32,8 Z" fill="#281C2B" />

            {/* Main Front Chest Body */}
            <rect x="0" y="6" width="32" height="18" rx="1.2" fill={`url(#${idPrefix}-timber-l)`} />
            <rect x="0" y="6" width="32" height="18" fill={`url(#${idPrefix}-wood)`} opacity="0.55" />
            {/* Arched Lid Front */}
            <path d="M0,6 Q16,-2 32,6 Z" fill={`url(#${idPrefix}-timber-l)`} stroke="#231926" strokeWidth="1" />
            {/* Hammered Iron Straps */}
            <rect x="4" y="3" width="3.2" height="21" fill="#232030" />
            <rect x="24.5" y="3" width="3.2" height="21" fill="#232030" />
            <line x1="0" y1="6.5" x2="32" y2="6.5" stroke="#1E1A2A" strokeWidth="2.2" />
            {/* Brass Lockplate & Keyhole */}
            <rect x="13" y="4.5" width="6" height="6.5" rx="1" fill={`url(#${idPrefix}-brass)`} stroke="#3B2118" strokeWidth="0.7" />
            <circle cx="16" cy="8" r="1" fill="#24151B" />
            {/* Warm campfire rim along left chest corner */}
            <line x1="0.8" y1="5" x2="0.8" y2="23.5" stroke="#FFCE73" strokeWidth="1.35" opacity="0.82" />
            {/* Snow bank tucked on rear edge of lid */}
            <path d="M18,2 Q29,-3 41,-1 Q40,3 35,3 Q26,2 19,4 Z" fill="#C4D3EC" opacity="0.92" />
          </g>

          {/* Small Glowing Brass Storm Lantern resting on left lid */}
          <g transform="translate(-10, -20)">
            <circle
              cx="0"
              cy="1"
              r="22"
              fill={`url(#${idPrefix}-lantern-glow)`}
              opacity="0.75"
              className={animate ? "anim-glow" : undefined}
            />
            <path d="M-4,-5 C-4,-10 4,-10 4,-5" fill="none" stroke="#282030" strokeWidth="1.1" />
            <polygon points="-5,-4 5,-4 0,-8" fill="#262030" />
            <rect x="-3.6" y="-4" width="7.2" height="9" rx="1.2" fill="#FFE680" stroke="#4F2F1C" strokeWidth="0.9" />
            <rect x="-1.8" y="-2.2" width="3.6" height="5.2" rx="0.8" fill="#FFFBE0" />
            <rect x="-4.8" y="5" width="9.6" height="2.6" rx="0.8" fill={`url(#${idPrefix}-brass)`} />
          </g>
        </g>
      )}
    </g>
  );
};
