import React from "react";
import {
  type CampExtraObjectId,
  type CampLandmarkId,
} from "../../../logic/campLandmarks";
import { pivot } from "../../types";

export interface CampBackObjectsProps {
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
 * Midground left & center-back 2.5D Winter Camp objects (#1–#3):
 * 1. Weathered Alpine Trail Signpost (far-left snowdrift)
 * 2. Ashwood Snowshoes & Trekking Staff (leaning by Hero Left Tent & lantern)
 * 3. Timber Pelt & Cloak Drying Rack (back-center clearing between tents)
 */
export const CampBackObjectsLeft: React.FC<CampBackObjectsProps> = ({
  idPrefix,
  animate,
  enabledObjects,
  onSelectLandmark,
}) => {
  const interactive = Boolean(onSelectLandmark);

  return (
    <g>
      {/* ==================== #1. WEATHERED ALPINE TRAIL SIGNPOST ==================== */}
      {isOn(enabledObjects, "camp_signpost") && (
        <g
          transform="translate(26, 294)"
          onClick={() => onSelectLandmark?.("camp_signpost")}
          className={interactive ? "cursor-pointer" : undefined}
          role={interactive ? "button" : undefined}
          aria-label={interactive ? "Inspect Weathered Alpine Trail Signpost" : undefined}
        >
          {/* Perspective ground shadow & snow mound */}
          <ellipse cx="4" cy="4" rx="22" ry="5" fill="#12162A" opacity="0.5" />
          <path d="M-14,3 Q-2,-5 12,2 Q15,6 10,7 L-12,7 Z" fill="#B6C6E2" opacity="0.9" />

          {/* 2.5D Main Timber Post (cool shadow left, warm firelit right bevel) */}
          <g transform="rotate(-3)">
            <rect x="-4" y="-66" width="8.5" height="70" rx="1.2" fill={`url(#${idPrefix}-timber-r)`} />
            <rect x="-4" y="-66" width="8.5" height="70" fill={`url(#${idPrefix}-wood)`} opacity="0.5" />
            <polygon points="4.5,-66 8,-64 8,4 4.5,4" fill="#B56E3B" />
            <line x1="4.5" y1="-65" x2="4.5" y2="3" stroke="#FFCE73" strokeWidth="1.1" opacity="0.72" />
            {/* Post top snow cap */}
            <path d="M-6,-65 Q1,-72 9,-64 Q10,-60 6,-60 L-5,-61 Z" fill="#D5E1F5" />

            {/* Upper Arrow Board pointing right (toward Camp / Doomstadt) */}
            <g transform="translate(-8, -54) rotate(-5)">
              <polygon points="0,0 32,0 40,6 32,12 0,12" fill={`url(#${idPrefix}-timber-r)`} />
              <polygon points="0,0 32,0 40,6 32,12 0,12" fill={`url(#${idPrefix}-wood)`} opacity="0.52" />
              <polygon points="0,12 32,12 38,8 32,14.5 2,14.5" fill="#2A1C28" opacity="0.75" />
              {/* Painted trail bars & nail studs */}
              <line x1="7" y1="4.5" x2="26" y2="4.5" stroke="#2D1A18" strokeWidth="1.3" opacity="0.68" />
              <line x1="9" y1="8.2" x2="22" y2="8.2" stroke="#2D1A18" strokeWidth="1.1" opacity="0.58" />
              <circle cx="11" cy="6" r="1.1" fill="#F0B85A" />
              {/* Snow lip perched on upper board */}
              <path d="M-1,0.5 Q16,-4 33,-0.5 Q35,2 30,2.5 Q14,0.8 0,2.5 Z" fill="#D4E0F5" />
              <line x1="32" y1="0" x2="40" y2="6" stroke="#FFD07A" strokeWidth="1.2" opacity="0.76" />
            </g>

            {/* Lower Arrow Board pointing left (toward Alpine Pass) */}
            <g transform="translate(-26, -35) rotate(6)">
              <polygon points="8,0 36,0 36,11 8,11 0,5.5" fill={`url(#${idPrefix}-timber-r)`} />
              <polygon points="8,0 36,0 36,11 8,11 0,5.5" fill={`url(#${idPrefix}-wood)`} opacity="0.45" />
              <line x1="12" y1="4.5" x2="28" y2="4.5" stroke="#2A191C" strokeWidth="1.2" opacity="0.65" />
              <circle cx="29" cy="5.5" r="1.1" fill="#E8AE52" />
              <path d="M7,0.4 Q22,-3 36,-0.2 L35,2.2 Q21,0.8 7,2 Z" fill="#C4D3EC" />
              <line x1="36" y1="0" x2="36" y2="11" stroke="#FFCB70" strokeWidth="1.1" opacity="0.68" />
            </g>

            {/* Fluttering Crimson Expedition Marker Ribbon */}
            <g
              className={animate ? "anim-flag" : undefined}
              style={{ ...pivot(7, -38), animationDelay: "0.35s" }}
            >
              <path
                d="M5,-39 Q14,-37 21,-31 Q15,-29 10,-32 L17,-25 Q10,-25 5,-34 Z"
                fill="#C93B34"
              />
              <path d="M6,-38 Q13,-36 19,-32" fill="none" stroke="#FF9B5C" strokeWidth="0.9" opacity="0.7" />
            </g>
          </g>
        </g>
      )}

      {/* ==================== #2. ASHWOOD SNOWSHOES & TREKKING STAFF ==================== */}
      {isOn(enabledObjects, "camp_snowshoes") && (
        <g
          transform="translate(214, 286)"
          onClick={() => onSelectLandmark?.("camp_snowshoes")}
          className={interactive ? "cursor-pointer" : undefined}
          role={interactive ? "button" : undefined}
          aria-label={interactive ? "Inspect Ashwood Snowshoes and Trekking Staff" : undefined}
        >
          <ellipse cx="3" cy="6" rx="18" ry="4" fill="#12162A" opacity="0.48" />

          {/* Carved Pine Trekking Staff leaning beside lantern post */}
          <g transform="translate(13, 4) rotate(11)">
            <line x1="0" y1="-44" x2="0" y2="2" stroke="#5E3B2B" strokeWidth="3" strokeLinecap="round" />
            <line x1="1" y1="-43" x2="1" y2="1" stroke="#F0A85B" strokeWidth="0.9" opacity="0.7" />
            {/* Leather grip wrap */}
            <rect x="-2" y="-37" width="4" height="8" rx="1" fill="#8C342B" />
            {/* Snow basket near tip */}
            <ellipse cx="0" cy="-6" rx="5.5" ry="2.2" fill="none" stroke="#362226" strokeWidth="1.4" />
            <line x1="-5" y1="-6" x2="5" y2="-6" stroke="#C4884A" strokeWidth="0.8" />
          </g>

          {/* Rear Snowshoe (tilted back-left) */}
          <g transform="translate(-7, -14) rotate(-14)">
            <path
              d="M0,-18 C8,-18 10,-4 7,8 L0,20 L-7,8 C-10,-4 -8,-18 0,-18 Z"
              fill="#3F2B2E"
              fillOpacity="0.42"
              stroke="#6B4632"
              strokeWidth="2.4"
            />
            {/* Rawhide crisscross lacing */}
            <g stroke="#B89062" strokeWidth="0.75" opacity="0.72">
              <line x1="-6" y1="-10" x2="6" y2="4" />
              <line x1="6" y1="-10" x2="-6" y2="4" />
              <line x1="-7" y1="-3" x2="7" y2="-3" />
              <line x1="-5" y1="4" x2="5" y2="4" />
            </g>
            <rect x="-4" y="-5" width="8" height="4.5" rx="1" fill="#4D2620" />
          </g>

          {/* Front Snowshoe (catching golden lantern & campfire light!) */}
          <g transform="translate(2, -12) rotate(7)">
            <path
              d="M0,-19 C8.5,-19 10.5,-4 7.2,8 L0,21 L-7.2,8 C-10.5,-4 -8.5,-19 0,-19 Z"
              fill="#4A322C"
              fillOpacity="0.45"
              stroke={`url(#${idPrefix}-timber-r)`}
              strokeWidth="2.6"
            />
            {/* Rawhide lattice webbing */}
            <g stroke="#E3B97D" strokeWidth="0.8" opacity="0.82">
              <line x1="-6.5" y1="-12" x2="6.5" y2="2" />
              <line x1="6.5" y1="-12" x2="-6.5" y2="2" />
              <line x1="-7.5" y1="-5" x2="7.5" y2="-5" />
              <line x1="-6" y1="2" x2="6" y2="2" />
              <line x1="-3.5" y1="9" x2="3.5" y2="9" />
            </g>
            {/* Leather toe binding & brass buckle */}
            <rect x="-4.5" y="-6.5" width="9" height="5" rx="1.2" fill="#8C382B" stroke="#36181A" strokeWidth="0.7" />
            <rect x="-1.5" y="-5.2" width="3" height="2.4" fill="#F7C764" />
            {/* Firelit rim along right frame */}
            <path
              d="M2,-18.5 C8.5,-17 10,-4 7,8"
              fill="none"
              stroke="#FFD07A"
              strokeWidth="1"
              opacity="0.78"
            />
          </g>
        </g>
      )}

      {/* ==================== #3. TIMBER PELT & CLOAK DRYING RACK ==================== */}
      {isOn(enabledObjects, "camp_rack") && (
        <g
          transform="translate(304, 266)"
          onClick={() => onSelectLandmark?.("camp_rack")}
          className={interactive ? "cursor-pointer" : undefined}
          role={interactive ? "button" : undefined}
          aria-label={interactive ? "Inspect Timber Pelt and Cloak Drying Rack" : undefined}
        >
          {/* Ground shadow */}
          <ellipse cx="14" cy="4" rx="22" ry="4.5" fill="#131629" opacity="0.46" />

          {/* Left & Right Lashed Birch A-Frame Legs */}
          <g strokeLinecap="round">
            <line x1="-4" y1="3" x2="2" y2="-30" stroke="#3A2729" strokeWidth="2.8" />
            <line x1="6" y1="3" x2="0" y2="-30" stroke="#4D332D" strokeWidth="2.8" />
            <line x1="22" y1="3" x2="28" y2="-30" stroke="#3A2729" strokeWidth="2.8" />
            <line x1="32" y1="3" x2="26" y2="-30" stroke="#5A392E" strokeWidth="2.8" />
            {/* Horizontal Ridge Pole */}
            <line x1="-5" y1="-26" x2="34" y2="-26" stroke={`url(#${idPrefix}-timber-r)`} strokeWidth="3.4" />
            {/* Snow dusting along top bar */}
            <path d="M-4,-27.5 Q14,-30.5 32,-27.5 L31,-25.5 Q14,-27.2 -3,-25.5 Z" fill="#CBD8EE" opacity="0.9" />
          </g>

          {/* Draped Forest-Green Winter Cloak catching warm glow below */}
          <g
            className={animate ? "anim-flag" : undefined}
            style={{ ...pivot(9, -26), animationDelay: "0.7s" }}
          >
            <path
              d="M2,-26 L16,-26 L18,-5 Q10,-2 0,-6 Z"
              fill="#274F3E"
              stroke="#142926"
              strokeWidth="0.9"
            />
            <path d="M2,-26 L16,-26 L18,-5 Q10,-2 0,-6 Z" fill={`url(#${idPrefix}-canvas)`} />
            <path d="M1,-6 Q10,-3 18,-5" fill="none" stroke="#F0A352" strokeWidth="1.2" opacity="0.72" />
          </g>

          {/* Hanging Tannery Fur Pelt */}
          <path
            d="M17,-25 L26,-25 C28,-18 29,-11 26,-7 Q21.5,-4 17,-8 C15,-13 16,-19 17,-25 Z"
            fill={`url(#${idPrefix}-pelt)`}
            stroke="#362220"
            strokeWidth="0.8"
          />

          {/* Coiled Mountaineering Rope hanging from right horn */}
          <g transform="translate(31, -17)">
            <ellipse cx="0" cy="0" rx="4.2" ry="6.5" fill="none" stroke="#C9985A" strokeWidth="1.8" />
            <ellipse cx="0.6" cy="0.5" rx="2.6" ry="4.5" fill="none" stroke="#8C6038" strokeWidth="1.2" />
          </g>
        </g>
      )}
    </g>
  );
};
