import React from "react";
import {
  type CampExtraObjectId,
  type CampLandmarkId,
} from "../../logic/studioState";
import { CampVectorFlame } from "./WinterCampDefs";
import {
  CampBackObjectsLeft,
  CampBackObjectsRight,
  CampFrontObjects,
} from "./props";

export interface CampPropsLayerProps {
  idPrefix: string;
  animate: boolean;
  hideVectorFire?: boolean;
  fireIntensity?: number;
  enabledObjects?: Partial<Record<CampExtraObjectId, boolean>>;
  onSelectLandmark?: (id: CampLandmarkId) => void;
}

/**
 * Midground & behind-fire props: oak barrel, chopping stump, snow-topped crates,
 * burlap grain sacks, firewood stack, rear tripod leg, charred logs & ember bed.
 */
export const WinterCampPropsBack: React.FC<CampPropsLayerProps> = ({
  idPrefix,
  animate,
  hideVectorFire = false,
  fireIntensity = 1,
  enabledObjects,
  onSelectLandmark,
}) => (
  <g>
    {/* ==================== NEW MIDGROUND CAMP OBJECTS (#1–#6) ==================== */}
    <CampBackObjectsLeft
      idPrefix={idPrefix}
      animate={animate}
      enabledObjects={enabledObjects}
      onSelectLandmark={onSelectLandmark}
    />
    <CampBackObjectsRight
      idPrefix={idPrefix}
      animate={animate}
      enabledObjects={enabledObjects}
      onSelectLandmark={onSelectLandmark}
    />
    {/* ==================== LEFT FOREGROUND SUPPLIES ==================== */}
    <g
      onClick={() => onSelectLandmark?.("supplies")}
      className={onSelectLandmark ? "cursor-pointer" : undefined}
      role={onSelectLandmark ? "button" : undefined}
      aria-label={onSelectLandmark ? "Inspect Winter Provisions" : undefined}
    >
      {/* 1. Chopping Stump & Bowed Oak Barrel */}
      <g transform="translate(56, 304)">
        <ellipse cx="32" cy="46" rx="44" ry="8" fill="#131626" opacity="0.52" />
        {/* Chopping stump left */}
        <g transform="translate(0, 22)">
          <path d="M2,4 L24,4 L27,23 L-1,23 Z" fill="#3B262C" />
          <path d="M18,4 L24,4 L27,23 L21,23 Z" fill="#8C5236" opacity="0.72" />
          <ellipse cx="13" cy="4" rx="11" ry="3.2" fill="#B8875A" />
          <ellipse cx="13" cy="4" rx="7" ry="1.8" fill="none" stroke="#6E4630" strokeWidth="0.7" opacity="0.7" />
        </g>

        {/* Bowed Oak Barrel with Iron Hoops */}
        <g transform="translate(26, -6)">
          <path
            d="M6,2 C0,18 0,34 6,50 L36,50 C42,34 42,18 36,2 Z"
            fill={`url(#${idPrefix}-barrel-oak)`}
          />
          <ellipse cx="21" cy="2.5" rx="15" ry="3.6" fill="#5E3B32" />
          <ellipse cx="21" cy="2.5" rx="11.5" ry="2.2" fill="#382326" opacity="0.7" />
          {/* Vertical stave seams */}
          <path d="M14,5 C11,19 11,33 14,49" fill="none" stroke="#261922" strokeWidth="0.9" opacity="0.45" />
          <path d="M28,5 C31,19 31,33 28,49" fill="none" stroke="#F0A85B" strokeWidth="1" opacity="0.45" />
          {/* Iron hoops catching campfire rim on right */}
          <path d="M2.5,14 Q21,17.5 39.5,14" fill="none" stroke="#221922" strokeWidth="2.8" />
          <path d="M26,15.6 Q33,15.5 39.3,14" fill="none" stroke="#EB9F52" strokeWidth="1.1" opacity="0.72" />
          <path d="M2.2,36 Q21,39.5 39.8,36" fill="none" stroke="#221922" strokeWidth="2.8" />
          <path d="M26,37.6 Q33,37.5 39.6,36" fill="none" stroke="#EB9F52" strokeWidth="1.1" opacity="0.7" />
        </g>
      </g>

      {/* 2. Stacked Braced Wooden Crates with Fresh Snow Cap */}
      <g transform="translate(128, 278)">
        <ellipse cx="38" cy="70" rx="44" ry="8" fill="#131626" opacity="0.5" />
        {/* Bottom Large Crate */}
        <g transform="translate(4, 28)">
          <rect x="0" y="0" width="54" height="40" rx="1" fill={`url(#${idPrefix}-crate-wood)`} />
          <rect x="0" y="0" width="54" height="40" fill={`url(#${idPrefix}-wood)`} opacity="0.48" />
          <polygon points="54,0 64,-5 64,34 54,40" fill="#B56D3B" />
          {/* Timber Frame & Diagonal Brace */}
          <rect x="0" y="0" width="54" height="40" fill="none" stroke="#362226" strokeWidth="3.2" />
          <line x1="2" y1="38" x2="52" y2="2" stroke="#3E2626" strokeWidth="3.2" />
          <line x1="54" y1="0" x2="54" y2="40" stroke="#FFD07A" strokeWidth="1.3" opacity="0.72" />
        </g>

        {/* Top Smaller Snow-Capped Crate */}
        <g transform="translate(14, -4)">
          <rect x="0" y="0" width="40" height="32" rx="1" fill={`url(#${idPrefix}-crate-wood)`} />
          <polygon points="40,0 48,-4 48,28 40,32" fill="#C4773F" />
          <rect x="0" y="0" width="40" height="32" fill="none" stroke="#382328" strokeWidth="2.8" />
          <line x1="2" y1="30" x2="38" y2="2" stroke="#422928" strokeWidth="2.6" />
          {/* Crisp Snow Cap Blanket */}
          <path
            d="M-3,1 Q18,-6 49,-4 Q51,1 46,3 Q20,1 -1,4 Q-4,4 -3,1 Z"
            fill="#D4DFF5"
          />
          <line x1="40" y1="0" x2="40" y2="32" stroke="#FFD27D" strokeWidth="1.2" opacity="0.7" />
        </g>
      </g>

      {/* 3. Two Plump Cinched Burlap Grain Sacks */}
      <g transform="translate(198, 304)">
        <ellipse cx="26" cy="42" rx="34" ry="7" fill="#131626" opacity="0.46" />
        {/* Left sack */}
        <path
          d="M6,42 C-2,30 1,14 11,8 L8,1 L22,2 L19,8 C29,14 32,30 24,42 Z"
          fill={`url(#${idPrefix}-burlap)`}
        />
        <path d="M10,9 Q15,11 20,9" fill="none" stroke="#4D2E20" strokeWidth="2.2" strokeLinecap="round" />
        {/* Right sack closer to campfire */}
        <path
          d="M28,42 C21,31 24,17 33,12 L31,6 L43,7 L40,12 C49,17 52,31 44,42 Z"
          fill={`url(#${idPrefix}-burlap)`}
        />
        <path d="M32,13 Q36.5,15 41,13" fill="none" stroke="#4D2E20" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M44,18 C48,24 48,33 44,40" fill="none" stroke="#FFE094" strokeWidth="1.3" opacity="0.65" />
      </g>

      {/* 4. Snow-Topped Firewood Stack behind Traveler */}
      <g transform="translate(414, 276)">
        <ellipse cx="32" cy="36" rx="36" ry="6" fill="#141828" opacity="0.44" />
        <rect x="2" y="8" width="60" height="27" rx="2" fill="#3B2426" />
        {/* Individual stacked cut log ends */}
        {[
          { y: 29, xs: [9, 19, 29, 39, 49, 56] },
          { y: 20.5, xs: [13, 23, 33, 43, 53] },
          { y: 12.5, xs: [18, 28, 38, 48] },
        ].map((row, rIdx) =>
          row.xs.map((lx) => (
            <g key={`${rIdx}-${lx}`} transform={`translate(${lx}, ${row.y})`}>
              <circle r="4.5" fill="#523026" stroke="#24151C" strokeWidth="0.9" />
              <circle r="3.1" fill="#C98A54" />
              <circle r="1.3" fill="none" stroke="#7A482B" strokeWidth="0.6" />
            </g>
          ))
        )}
        {/* Crisp Snow Cap resting over Firewood */}
        <path d="M-1,9 Q30,2 64,8 Q66,13 60,13 Q30,10 1,13 Q-3,13 -1,9 Z" fill="#D4DFF4" />
        <path d="M1,10 Q18,8 30,8" fill="none" stroke="#FFE4B0" strokeWidth="1.2" opacity="0.6" />
      </g>
    </g>

    {/* ==================== CENTRAL HEARTH (BEHIND-FIRE LAYER) ==================== */}
    <g
      onClick={() => onSelectLandmark?.("campfire")}
      className={onSelectLandmark ? "cursor-pointer" : undefined}
      role={onSelectLandmark ? "button" : undefined}
      aria-label={onSelectLandmark ? "Inspect Hearth and Cast-Iron Cauldron" : undefined}
    >
      {/* Fallen Split Log behind left of hearth */}
      <g transform="translate(248, 296)">
        <ellipse cx="22" cy="14" rx="24" ry="4.5" fill="#14121E" opacity="0.45" />
        <rect x="0" y="2" width="42" height="11" rx="4" fill="#4F2E26" />
        <line x1="4" y1="5" x2="38" y2="5" stroke="#D98A48" strokeWidth="1.2" opacity="0.58" />
        <ellipse cx="41" cy="7.5" rx="3.4" ry="5.2" fill="#D49A62" stroke="#361E1A" strokeWidth="0.9" />
      </g>

      {/* Rear Wrought-Iron Tripod Leg (goes behind the flames!) */}
      <line
        x1="343"
        y1="212"
        x2="343"
        y2="304"
        stroke="#1C1928"
        strokeWidth="3.4"
        strokeLinecap="round"
      />

      {/* Back Stones of the Fire Ring */}
      {[
        [308, 305, 11, 6.5],
        [324, 301, 12, 6.5],
        [343, 299, 13, 6.5],
        [362, 301, 12, 6.5],
        [378, 305, 11, 6.5],
      ].map(([sx, sy, rx, ry], i) => (
        <g key={`bs-${i}`}>
          <ellipse cx={sx} cy={sy} rx={rx} ry={ry} fill="#3A364C" />
          <ellipse cx={sx} cy={sy + 2} rx={rx * 0.72} ry={ry * 0.52} fill="#E68634" opacity="0.48" />
        </g>
      ))}

      {/* Glowing Hot Ember Bed & Crossed Charred Firewood Logs */}
      <ellipse cx="343" cy="312" rx="34" ry="10.5" fill="#7D2612" />
      <ellipse
        cx="343"
        cy="312"
        rx="26"
        ry="7.5"
        fill="#FF6B1A"
        opacity={Math.min(1, 0.72 * fireIntensity)}
      />
      <g strokeLinecap="round">
        <line x1="316" y1="316" x2="368" y2="304" stroke="#381E1A" strokeWidth="6.5" />
        <line x1="318" y1="305" x2="370" y2="317" stroke="#47241C" strokeWidth="6.2" />
        <line x1="322" y1="314" x2="362" y2="307" stroke="#FF8B2E" strokeWidth="1.6" opacity="0.72" />
      </g>

      {/* Pure Vector Fallback Flames when Fire Style = "Vector" */}
      {!hideVectorFire && (
        <g>
          <CampVectorFlame
            x={328}
            y={312}
            w={38}
            h={44 * (0.7 + fireIntensity * 0.3)}
            lean={-4}
            animate={animate}
            delay={0.2}
            alt
            idPrefix={idPrefix}
          />
          <CampVectorFlame
            x={358}
            y={312}
            w={38}
            h={46 * (0.7 + fireIntensity * 0.3)}
            lean={9}
            animate={animate}
            delay={0.6}
            alt
            idPrefix={idPrefix}
          />
          <CampVectorFlame
            x={343}
            y={312}
            w={62}
            h={62 * (0.7 + fireIntensity * 0.3)}
            lean={7}
            animate={animate}
            delay={0}
            idPrefix={idPrefix}
          />
        </g>
      )}
    </g>
  </g>
);

/**
 * Foreground Hearth Layer rendered ABOVE the GLSL Fire Canvas so flames & embers
 * wrap authentically behind the cast-iron cauldron, front tripod legs, front stones,
 * tin pail, and kettle — plus the subtle Doomstyle film grain overlay.
 */
export const WinterCampPropsFront: React.FC<CampPropsLayerProps> = ({
  idPrefix,
  animate,
  enabledObjects,
  onSelectLandmark,
}) => (
  <g>
    <g
      onClick={() => onSelectLandmark?.("campfire")}
      className={onSelectLandmark ? "cursor-pointer pointer-events-auto" : undefined}
      role={onSelectLandmark ? "button" : undefined}
      aria-label={onSelectLandmark ? "Inspect Cast-Iron Cauldron and Hearth" : undefined}
    >
      {/* Front Two Wrought-Iron Tripod Legs */}
      <g strokeLinecap="round">
        <line x1="343" y1="212" x2="294" y2="324" stroke="#181524" strokeWidth="4.4" />
        <line x1="342" y1="214" x2="296" y2="322" stroke="#F09E48" strokeWidth="1.1" opacity="0.62" />

        <line x1="343" y1="212" x2="392" y2="324" stroke="#181524" strokeWidth="4.4" />
        <line x1="344" y1="214" x2="390" y2="322" stroke="#F09E48" strokeWidth="1.1" opacity="0.62" />

        {/* Apex Iron Ring */}
        <circle cx="343" cy="212" r="5" fill="none" stroke="#221E2E" strokeWidth="2.4" />
      </g>

      {/* Hanging Chain & Cast-Iron Cauldron with Glowing Firelit Belly */}
      <g
        className={animate ? "anim-cauldron" : undefined}
        style={{ transformOrigin: "343px 212px", transformBox: "view-box" }}
      >
        <line x1="343" y1="216" x2="343" y2="255" stroke="#1E1A2B" strokeWidth="2.4" strokeDasharray="4 2" />
        {/* Bail handle */}
        <path
          d="M328,262 C328,248 358,248 358,262"
          fill="none"
          stroke="#252032"
          strokeWidth="2.2"
        />
        {/* Sculpted Cauldron Belly */}
        <path
          d="M325,262 C320,278 328,292 343,292 C358,292 366,278 361,262 Z"
          fill={`url(#${idPrefix}-cauldron)`}
          stroke="#13101D"
          strokeWidth="1.8"
        />
        {/* Rolled Iron Rim */}
        <ellipse cx="343" cy="262" rx="19" ry="4.2" fill="#2A2C40" stroke="#12101B" strokeWidth="1.4" />
        <ellipse cx="343" cy="262" rx="14.5" ry="2.2" fill="#4A2A1E" />
        {/* Blazing Amber Firelight Rim hugging bottom curve of Cauldron */}
        <path
          d="M327,282 C333,291 353,291 359,282"
          fill="none"
          stroke="#FFD670"
          strokeWidth="2.1"
          strokeLinecap="round"
          opacity="0.88"
        />
      </g>

      {/* Front Chunky Hearth Stones (warm orange inner face, cool twilight outer face) */}
      {[
        [300, 316, 12.5, 7.5],
        [318, 323, 13.5, 8],
        [343, 326, 14.5, 8.2],
        [368, 323, 13.5, 8],
        [386, 316, 12.5, 7.5],
      ].map(([sx, sy, rx, ry], i) => (
        <g key={`fs-${i}`}>
          <ellipse cx={sx} cy={sy + 3} rx={rx} ry={ry * 0.72} fill="#14111E" opacity="0.52" />
          <ellipse cx={sx} cy={sy} rx={rx} ry={ry} fill="#36324A" />
          <path
            d={`M${sx - rx * 0.75},${sy - ry * 0.2} Q${sx},${sy - ry * 1.05} ${sx + rx * 0.75},${sy - ry * 0.2}`}
            fill="none"
            stroke="#FFA84A"
            strokeWidth="2.1"
            strokeLinecap="round"
            opacity="0.72"
          />
        </g>
      ))}

      {/* Pale Enamel Tin Pail & Cast-Iron Kettle right of Hearth */}
      <g transform="translate(394, 306)">
        <ellipse cx="14" cy="25" rx="18" ry="4.5" fill="#161424" opacity="0.46" />
        {/* Tin Pail */}
        <path d="M2,4 L16,4 L14,22 L4,22 Z" fill="#A8B4CC" stroke="#25283C" strokeWidth="1" />
        <path d="M2,4 L7,4 L6.5,22 L4,22 Z" fill="#FFCA7A" opacity="0.65" />
        <ellipse cx="9" cy="4" rx="7" ry="2.2" fill="#CFD8EB" stroke="#25283C" strokeWidth="0.9" />
        <path d="M2,4 C2,-5 16,-5 16,4" fill="none" stroke="#2B2638" strokeWidth="1.2" />
        {/* Dark Cast-Iron Kettle */}
        <g transform="translate(21, 16)">
          <ellipse cx="0" cy="4" rx="9" ry="7.2" fill="#211F30" stroke="#12101C" strokeWidth="1" />
          <path d="M-7,1 A7,7 0 0,0 -2,9" fill="none" stroke="#F5A64A" strokeWidth="1.4" opacity="0.78" />
          <path d="M-5,-2 C-5,-9 5,-9 5,-2" fill="none" stroke="#211F30" strokeWidth="1.4" />
        </g>
      </g>
    </g>

    {/* ==================== NEW FOREGROUND CAMP OBJECTS (#7–#10) ==================== */}
    <CampFrontObjects
      idPrefix={idPrefix}
      animate={animate}
      enabledObjects={enabledObjects}
      onSelectLandmark={onSelectLandmark}
    />

    {/* Subtle Doomstyle Painted Film Grain across entire Winter Camp Stage */}
    <rect
      width="686"
      height="386"
      filter={`url(#${idPrefix}-grain)`}
      opacity="0.26"
      pointerEvents="none"
    />
  </g>
);
