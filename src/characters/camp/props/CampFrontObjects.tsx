import React from "react";
import {
  type CampExtraObjectId,
  type CampLandmarkId,
} from "../../../logic/campLandmarks";

export interface CampFrontObjectsProps {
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
 * Foreground 2.5D Winter Camp objects (#7–#10), rendered in the front layer
 * above the GLSL fire/snow canvas with pointer-events-auto for direct inspection:
 * 7. Forged Camp Axe & Split Birch Block (far-left foreground snowbank)
 * 8. Hewn Log Bench, Folded Plaid Blanket & Steaming Mug (left foreground)
 * 9. Hearthside Cast-Iron Skillet, Ladle, Wicker Basket & Tin Mugs (front of fire)
 * 10. Antique Brass Stargazing Telescope & Star Chart (right foreground snowbank)
 */
export const CampFrontObjects: React.FC<CampFrontObjectsProps> = ({
  idPrefix,
  animate,
  enabledObjects,
  onSelectLandmark,
}) => {
  const interactive = Boolean(onSelectLandmark);
  const hitClass = interactive ? "cursor-pointer pointer-events-auto" : undefined;

  return (
    <g>
      {/* ==================== #7. FORGED CAMP AXE & BIRCH BLOCK ==================== */}
      {isOn(enabledObjects, "camp_chopping_axe") && (
        <g
          transform="translate(32, 366)"
          onClick={() => onSelectLandmark?.("camp_chopping_axe")}
          className={hitClass}
          role={interactive ? "button" : undefined}
          aria-label={interactive ? "Inspect Forged Camp Axe and Birch Block" : undefined}
        >
          {/* Ground shadow */}
          <ellipse cx="4" cy="12" rx="28" ry="6.5" fill="#111528" opacity="0.54" />

          {/* Split Birch Kindling Half resting on snow to the right */}
          <g transform="translate(16, 4) rotate(14)">
            <path d="M-8,2 L12,2 L14,8 L-6,8 Z" fill={`url(#${idPrefix}-birch)`} stroke="#362A36" strokeWidth="0.8" />
            <path d="M-8,2 L12,2 L10,-1 L-6,-1 Z" fill="#D99B5E" />
            <line x1="-2" y1="5" x2="6" y2="5" stroke="#473A4A" strokeWidth="0.9" opacity="0.55" />
          </g>

          {/* Sturdy Birch Chopping Block */}
          <g transform="translate(-8, -10)">
            <path
              d="M-11,4 C-13,12 -13,18 -14,22 L14,22 C13,18 13,12 11,4 Z"
              fill={`url(#${idPrefix}-birch)`}
            />
            {/* Characteristic dark birch bark striations */}
            <g stroke="#322B3D" strokeWidth="1" strokeLinecap="round" opacity="0.62">
              <line x1="-9" y1="9" x2="-3" y2="9" />
              <line x1="-10" y1="15" x2="-5" y2="15" />
              <line x1="2" y1="12" x2="9" y2="12" />
              <line x1="-2" y1="19" x2="5" y2="19" />
            </g>
            {/* Cut Timber Top Grain */}
            <ellipse cx="0" cy="4" rx="11.5" ry="3.8" fill="#CCA068" stroke="#472E24" strokeWidth="0.9" />
            <ellipse cx="0" cy="4" rx="7.2" ry="2.2" fill="none" stroke="#8C5934" strokeWidth="0.7" opacity="0.72" />
            {/* Firelit rim along right side of birch stump */}
            <path d="M10.5,5 L13,21" fill="none" stroke="#FFCE73" strokeWidth="1.2" opacity="0.74" />
            {/* Fresh snow collar around left base */}
            <path d="M-17,20 Q-9,15 -2,21 L-15,23 Z" fill="#B6C6E2" opacity="0.9" />
          </g>

          {/* Forged Steel Camp Axe wedged cleanly into the grain */}
          <g transform="translate(-6, -12) rotate(-26)">
            {/* Curved Hickory Haft */}
            <path
              d="M0,-2 C2,-12 4,-22 1,-30 L-3,-29 C-1,-21 -2,-11 -4,-2 Z"
              fill={`url(#${idPrefix}-timber-r)`}
              stroke="#2C1B1E"
              strokeWidth="0.8"
            />
            <line x1="1.8" y1="-29" x2="0.6" y2="-3" stroke="#FFD07A" strokeWidth="0.9" opacity="0.7" />
            {/* Forged Steel Axe Head & Honed Edge */}
            <path
              d="M-6,-5 L4,-6 C7,-1 7,4 4,8 L-3,6 C-2,2 -3,-1 -6,-5 Z"
              fill={`url(#${idPrefix}-steel)`}
              stroke="#1B1F30"
              strokeWidth="0.95"
            />
            <path d="M4,-6 C6.5,-1 6.5,4 4,8" fill="none" stroke="#FFF2C6" strokeWidth="1.2" opacity="0.85" />
          </g>

          {/* Scattered bright wood chips on snow */}
          <polygon points="-22,12 -17,10 -15,13 -20,14" fill="#D49A5E" />
          <polygon points="8,14 14,12 15,15 10,16" fill="#E3AA68" />
        </g>
      )}

      {/* ==================== #8. HEWN LOG BENCH & WOOL BLANKET ==================== */}
      {isOn(enabledObjects, "camp_log_bench") && (
        <g
          transform="translate(116, 362)"
          onClick={() => onSelectLandmark?.("camp_log_bench")}
          className={hitClass}
          role={interactive ? "button" : undefined}
          aria-label={interactive ? "Inspect Hewn Log Bench and Wool Blanket" : undefined}
        >
          {/* Ground contact shadow */}
          <ellipse cx="0" cy="11" rx="44" ry="7" fill="#111528" opacity="0.54" />

          {/* Notched Timber Support Chocks */}
          <g fill="#3A252A" stroke="#1E141E" strokeWidth="0.9">
            <rect x="-32" y="-1" width="11" height="12" rx="1.5" />
            <rect x="21" y="-1" width="11" height="12" rx="1.5" />
          </g>
          <line x1="-21.5" y1="0" x2="-21.5" y2="10" stroke="#E09448" strokeWidth="1.1" opacity="0.65" />
          <line x1="31.5" y1="0" x2="31.5" y2="10" stroke="#F5AD56" strokeWidth="1.2" opacity="0.72" />

          {/* 2.5D Split-Timber Bench Plank (top hewn seat + rounded bark belly) */}
          <path
            d="M-39,-6 L39,-6 C41,2 40,6 37,6 L-37,6 C-40,6 -41,2 -39,-6 Z"
            fill={`url(#${idPrefix}-timber-r)`}
            stroke="#24171F"
            strokeWidth="1.1"
          />
          <path
            d="M-39,-6 L39,-6 L37,6 L-37,6 Z"
            fill={`url(#${idPrefix}-wood)`}
            opacity="0.5"
          />
          {/* Top flat hewn seat surface in perspective */}
          <polygon
            points="-39,-6 -33,-12 35,-12 39,-6"
            fill="#9E653E"
            stroke="#362120"
            strokeWidth="0.9"
          />
          <line x1="-32" y1="-11.5" x2="35" y2="-11.5" stroke="#FFCF78" strokeWidth="1.1" opacity="0.62" />

          {/* Folded Crimson-and-Pine Plaid Wool Blanket draped over left half */}
          <g transform="translate(-24, -12)">
            <polygon points="0,0 24,0 27,6 -3,6" fill={`url(#${idPrefix}-wool-red)`} />
            <path d="M-3,6 L27,6 L26,18 Q12,20 -2,18 Z" fill={`url(#${idPrefix}-wool-red)`} />
            <path d="M-3,6 L27,6 L26,18 Q12,20 -2,18 Z" fill={`url(#${idPrefix}-canvas)`} />
            {/* Woven forest-green & gold plaid stripes */}
            <line x1="5" y1="0" x2="4" y2="18" stroke="#22523E" strokeWidth="2.2" opacity="0.75" />
            <line x1="17" y1="0" x2="17" y2="18" stroke="#22523E" strokeWidth="2.2" opacity="0.75" />
            <line x1="-2" y1="11" x2="26" y2="11" stroke="#F0B84D" strokeWidth="1.3" opacity="0.72" />
            {/* Tassel fringe along bottom hem */}
            <g stroke="#E6B25E" strokeWidth="0.9">
              <line x1="0" y1="18" x2="-0.5" y2="21.5" />
              <line x1="5" y1="18.5" x2="5" y2="22" />
              <line x1="11" y1="19" x2="11" y2="22.5" />
              <line x1="17" y1="18.5" x2="17" y2="22" />
              <line x1="23" y1="18" x2="23.5" y2="21.5" />
            </g>
            <line x1="27" y1="6" x2="26" y2="18" stroke="#FFD07A" strokeWidth="1.1" opacity="0.74" />
          </g>

          {/* Enamel Camp Mug with Rising Steam perched on right end of bench */}
          <g transform="translate(20, -14)">
            <rect x="-4" y="-5" width="8.5" height="9" rx="1.4" fill="#325E75" stroke="#182436" strokeWidth="0.9" />
            <path d="M4.5,-3 C7.8,-3 7.8,2 4.5,2" fill="none" stroke="#C7D5EB" strokeWidth="1.2" />
            <ellipse cx="0.2" cy="-5" rx="4.2" ry="1.4" fill="#E6EEF8" />
            <ellipse cx="0.2" cy="-5" rx="3" ry="0.9" fill="#59301C" />
            <line x1="4" y1="-4.5" x2="4" y2="3.5" stroke="#FFCE73" strokeWidth="1" opacity="0.75" />
            <path
              d="M-1,-8 Q-3,-13 0,-16 M2,-9 Q4,-13 2,-17"
              fill="none"
              stroke="#DCE6F8"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="0.62"
              className={animate ? "anim-smoke" : undefined}
            />
          </g>
        </g>
      )}

      {/* ==================== #9. HEARTHSIDE SKILLET, BASKET & TIN MUGS ==================== */}
      {isOn(enabledObjects, "camp_cooking_kit") && (
        <g
          transform="translate(342, 354)"
          onClick={() => onSelectLandmark?.("camp_cooking_kit")}
          className={hitClass}
          role={interactive ? "button" : undefined}
          aria-label={interactive ? "Inspect Hearthside Skillet and Provisions Basket" : undefined}
        >
          {/* Warm Hearth Ground Shadow */}
          <ellipse cx="0" cy="8" rx="46" ry="9" fill="#141120" opacity="0.5" />

          {/* Flat Slate Serving Stone */}
          <polygon
            points="-36,7 -14,-1 18,-1 38,6 26,13 -24,13"
            fill="#343046"
            stroke="#1C192A"
            strokeWidth="1"
          />
          <polyline
            points="-34,6 -14,-0.5 18,-0.5 36,5.5"
            fill="none"
            stroke="#FFA94D"
            strokeWidth="1.2"
            opacity="0.68"
          />

          {/* Woven Wicker Provisions Basket (left side of stone) */}
          <g transform="translate(-22, -2)">
            {/* Arch handle */}
            <path d="M-11,-3 C-10,-15 10,-15 11,-3" fill="none" stroke="#7A4A28" strokeWidth="2.1" />
            <path d="M-10,-4 C-9,-14 9,-14 10,-4" fill="none" stroke="#F0AF5E" strokeWidth="0.9" opacity="0.7" />
            {/* Crusty Hearth Bread Loaf & Winter Turnips peeking out */}
            <ellipse cx="-3" cy="-5" rx="6.5" ry="4" fill="#D98A3E" stroke="#6E3B1C" strokeWidth="0.8" />
            <path d="M-6,-6.5 L-2,-4.5 M-2,-7 L1,-5" stroke="#FFE09E" strokeWidth="0.8" />
            <circle cx="5.5" cy="-4.5" r="3.4" fill="#B5463C" />
            <path d="M5,-8 L7,-11 M5,-8 L3.5,-10.5" stroke="#3F7A4D" strokeWidth="1" strokeLinecap="round" />
            {/* Tapered Wicker Basket Body */}
            <path
              d="M-12,-3 L12,-3 L9,9 L-9,9 Z"
              fill={`url(#${idPrefix}-wicker)`}
              stroke="#361E16"
              strokeWidth="1"
            />
            <line x1="-11" y1="1" x2="11" y2="1" stroke="#4D2A1A" strokeWidth="0.85" opacity="0.65" />
            <line x1="-10" y1="5" x2="10" y2="5" stroke="#4D2A1A" strokeWidth="0.85" opacity="0.65" />
            <ellipse cx="0" cy="-3" rx="12" ry="2.6" fill="none" stroke="#E5A254" strokeWidth="1.6" />
          </g>

          {/* Seasoned Cast-Iron Skillet with Golden Flatbread & Wooden Ladle (center) */}
          <g transform="translate(8, 5)">
            {/* Long skillet handle extending right */}
            <path d="M12,-1 L28,-5 L29,-2.5 L12,2 Z" fill="#1D1A2B" stroke="#110E1B" strokeWidth="0.8" />
            <ellipse cx="0" cy="1" rx="14.5" ry="5.5" fill="#1D1A2B" stroke="#100E1A" strokeWidth="1.2" />
            <ellipse cx="0" cy="0" rx="11.5" ry="3.8" fill="#2E293E" />
            {/* Warm golden skillet flatbread */}
            <ellipse cx="-1" cy="0.2" rx="8.5" ry="2.7" fill="#E69E45" />
            <ellipse cx="-2" cy="-0.3" rx="4.5" ry="1.3" fill="#FFD980" opacity="0.7" />
            {/* Warm campfire rim hugging front skillet lip */}
            <path d="M-11,-3 Q0,-5.5 11,-3" fill="none" stroke="#FFBC5E" strokeWidth="1.3" opacity="0.8" />
            {/* Carved Wooden Stew Ladle resting across rim */}
            <line x1="-10" y1="3" x2="14" y2="-8" stroke="#9C5D34" strokeWidth="2.2" strokeLinecap="round" />
            <ellipse cx="-10" cy="3.5" rx="3.4" ry="2" fill="#7D4525" />
          </g>

          {/* Two Firelit Tin Camp Mugs (right foreground) */}
          <g transform="translate(31, 4)">
            <rect x="-4" y="-6" width="7.5" height="8.5" rx="1.2" fill="#9AA8C4" stroke="#22263A" strokeWidth="0.9" />
            <rect x="-4" y="-6" width="3" height="8.5" fill="#FFCA78" opacity="0.62" />
            <path d="M3.5,-4 C6.5,-4 6.5,1 3.5,1" fill="none" stroke="#262A3E" strokeWidth="1.1" />
            <ellipse cx="-0.2" cy="-6" rx="3.7" ry="1.2" fill="#CFD9EC" />
          </g>
        </g>
      )}

      {/* ==================== #10. BRASS STARGAZING TELESCOPE & STAR CHART ==================== */}
      {isOn(enabledObjects, "camp_telescope") && (
        <g
          transform="translate(622, 368)"
          onClick={() => onSelectLandmark?.("camp_telescope")}
          className={hitClass}
          role={interactive ? "button" : undefined}
          aria-label={interactive ? "Inspect Brass Stargazing Telescope and Star Chart" : undefined}
        >
          {/* Snow contact shadow */}
          <ellipse cx="0" cy="11" rx="36" ry="7" fill="#111528" opacity="0.54" />

          {/* Unrolled Parchment Star Chart & Brass Compass pinned on Snow to the left */}
          <g transform="translate(-32, 3)">
            <polygon
              points="-15,3 -6,-6 14,-5 7,6"
              fill="#DFC99B"
              stroke="#594330"
              strokeWidth="0.9"
            />
            {/* Rolled parchment edges */}
            <ellipse cx="-10.5" cy="-1.5" rx="2" ry="5.5" transform="rotate(42 -10.5 -1.5)" fill="#B59868" />
            <ellipse cx="10.5" cy="0.5" rx="1.8" ry="5.5" transform="rotate(36 10.5 0.5)" fill="#C4A876" />
            {/* Tiny constellation map lines */}
            <g stroke="#3B3A5E" strokeWidth="0.65" opacity="0.72">
              <polyline points="-6,0 -1,-2 4,-1 1,2" fill="none" />
              <circle cx="-6" cy="0" r="0.8" fill="#3B3A5E" />
              <circle cx="-1" cy="-2" r="0.9" fill="#3B3A5E" />
              <circle cx="4" cy="-1" r="0.8" fill="#3B3A5E" />
              <circle cx="1" cy="2" r="0.8" fill="#3B3A5E" />
            </g>
            {/* Brass Pocket Compass anchoring chart corner */}
            <g transform="translate(4, 3)">
              <circle r="3.4" fill={`url(#${idPrefix}-brass)`} stroke="#361E16" strokeWidth="0.7" />
              <circle r="2" fill="#EEF2FA" />
              <line x1="-1.2" y1="0.8" x2="1.2" y2="-0.8" stroke="#C9342B" strokeWidth="0.8" />
            </g>
          </g>

          {/* Splayed Mahogany Observatory Tripod Legs */}
          <g strokeLinecap="round">
            {/* Back leg */}
            <line x1="2" y1="-24" x2="10" y2="7" stroke="#2D1B22" strokeWidth="2.5" />
            {/* Left leg (catching warm campfire rim!) */}
            <line x1="2" y1="-24" x2="-15" y2="10" stroke="#593328" strokeWidth="3.2" />
            <line x1="1" y1="-23" x2="-15.5" y2="9" stroke="#FFBD64" strokeWidth="1" opacity="0.76" />
            {/* Right leg */}
            <line x1="2" y1="-24" x2="21" y2="10" stroke="#452726" strokeWidth="3.2" />
            {/* Brass leg spreader ring */}
            <line x1="-7" y1="-6" x2="11" y2="-6" stroke="#B87E34" strokeWidth="1.4" />
            {/* Brass tripod yoke mount */}
            <circle cx="2" cy="-25" r="3.6" fill={`url(#${idPrefix}-brass)`} stroke="#2E1C18" strokeWidth="0.9" />
          </g>

          {/* Stepped Antique Brass Refractor Tube angled up-left toward the Moon! */}
          <g transform="translate(2, -27) rotate(28)">
            {/* Eyepiece drawtube (right/back) */}
            <rect x="11" y="-2.2" width="10" height="4.4" rx="0.8" fill={`url(#${idPrefix}-brass)`} stroke="#361F18" strokeWidth="0.75" />
            <rect x="20" y="-3" width="2.5" height="6" rx="0.6" fill="#231D2C" />
            {/* Main tapered brass barrel */}
            <polygon
              points="-21,-5 12,-3.2 12,3.2 -21,5"
              fill={`url(#${idPrefix}-brass)`}
              stroke="#361F18"
              strokeWidth="0.9"
            />
            {/* Decorative brass reinforcing collars */}
            <rect x="-12" y="-4.7" width="3" height="9.4" rx="0.6" fill="#FFE89C" opacity="0.82" />
            <rect x="1" y="-3.9" width="2.6" height="7.8" rx="0.6" fill="#E8A946" />
            {/* Objective Lens Dew Shield & Moonlit Glass Glint */}
            <rect x="-25" y="-5.8" width="5" height="11.6" rx="1" fill="#7D4920" stroke="#2D1A18" strokeWidth="0.85" />
            <ellipse cx="-25" cy="0" rx="1.6" ry="5" fill="#A6D4FF" stroke="#36221C" strokeWidth="0.7" />
            <ellipse cx="-25.2" cy="-1.6" rx="0.6" ry="1.8" fill="#FFFFFF" opacity="0.9" />
            {/* Specular gold highlight ridge */}
            <line x1="-20" y1="-3.4" x2="11" y2="-1.8" stroke="#FFF6C9" strokeWidth="1.1" opacity="0.8" />
          </g>
        </g>
      )}
    </g>
  );
};
