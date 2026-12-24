import React from "react";
import { type CampLandmarkId } from "../../logic/studioState";
import { LitSmokePlume } from "../doom/DoomstadtDefs";

export interface WinterCampCaravanProps {
  idPrefix: string;
  animate: boolean;
  onSelectLandmark?: (id: CampLandmarkId) => void;
}

/**
 * Ornate Crimson Sunburst Traveler Caravan painted in the lineless, atmospherically
 * lit Doomstadt style — blazing amber campfire bounce along the left porch & hull,
 * cool winter moonlight along the arched snow roof and rear flank.
 */
export const WinterCampCaravan: React.FC<WinterCampCaravanProps> = ({
  idPrefix,
  animate,
  onSelectLandmark,
}) => {
  const icicleXs = Array.from({ length: 14 }, (_, i) => 488 + i * 12.2);

  return (
    <g
      onClick={() => onSelectLandmark?.("caravan")}
      className={onSelectLandmark ? "cursor-pointer" : undefined}
      role={onSelectLandmark ? "button" : undefined}
      aria-label={onSelectLandmark ? "Inspect Crimson Sunburst Caravan" : undefined}
    >
      {/* Gentle rising chimney smoke from wood stove */}
      <g filter={`url(#${idPrefix}-soft)`}>
        <LitSmokePlume
          animate={animate}
          delay={0.6}
          puffs={[
            { cx: 626, cy: 112, rx: 9, ry: 7, c: "#6B7898", o: 0.45 },
            { cx: 635, cy: 96, rx: 12, ry: 8.5, c: "#58678A", o: 0.36 },
            { cx: 646, cy: 78, rx: 15, ry: 10, c: "#49587D", o: 0.25 },
            { cx: 660, cy: 58, rx: 18, ry: 11.5, c: "#3B4A6E", o: 0.16 },
          ]}
        />
      </g>

      {/* Grounded contact shadow melting into the snow */}
      <ellipse cx="572" cy="306" rx="92" ry="12" fill="#13172B" opacity="0.54" />

      {/* Rear shadowed carriage wheels peeking behind chassis */}
      {[516, 608].map((wx) => (
        <g key={`rear-${wx}`} transform={`translate(${wx}, 288)`} opacity="0.45">
          <circle r="19" fill="none" stroke="#181524" strokeWidth="3.6" />
          <line x1="-17" y1="0" x2="17" y2="0" stroke="#181524" strokeWidth="1.6" />
          <line x1="0" y1="-17" x2="0" y2="17" stroke="#181524" strokeWidth="1.6" />
        </g>
      ))}

      {/* Angled wooden pull shafts extending right down into snowbank */}
      <polygon points="642,268 686,286 686,291 640,274" fill="#3B2528" />
      <line x1="642" y1="268.6" x2="686" y2="286.6" stroke="#946E78" strokeWidth="0.9" opacity="0.55" />
      <polygon points="638,278 686,298 686,302 636,283" fill="#2A1B24" />

      {/* Stovepipe chimney firmly anchored into arched roof */}
      <g>
        <rect x="615" y="122" width="9" height="48" fill="#25283C" />
        <rect x="615" y="122" width="2.4" height="48" fill="#8C7476" opacity="0.55" />
        {/* Roof flashing collar & snow ring at mount seam */}
        <polygon points="611,164 628,162 629,169 610,169" fill="#181A2B" />
        <ellipse cx="619.5" cy="162.5" rx="7.5" ry="2.2" fill="#DCE6F5" opacity="0.88" />
        <polygon points="611,123 628,123 625,118 614,118" fill="#1B1D2E" />
        <line x1="613" y1="118.4" x2="624" y2="118.4" stroke="#B6C6E0" strokeWidth="0.9" opacity="0.7" />
      </g>

      {/* Main Crimson Timber Cabin Hull */}
      <polygon
        points="484,186 648,186 646,276 486,276"
        fill={`url(#${idPrefix}-caravan-red)`}
      />
      <polygon
        points="484,186 648,186 646,276 486,276"
        fill={`url(#${idPrefix}-wood)`}
        opacity="0.52"
      />
      {/* Left 3/4 recessed porch wall catching blazing orange campfire light */}
      <polygon points="468,192 486,186 486,276 470,273" fill="#7D2B2A" />
      <polygon points="468,192 486,186 486,276 470,273" fill="#FF9E44" opacity="0.24" />
      <line x1="486" y1="186" x2="486" y2="276" stroke="#FFBE6B" strokeWidth="1.5" opacity="0.78" />

      {/* Vertical cabin plank seams */}
      {[504, 522, 540, 558, 576, 594, 612, 630].map((px) => (
        <line
          key={px}
          x1={px}
          y1="188"
          x2={px}
          y2="274"
          stroke="#36121C"
          strokeWidth="0.85"
          opacity="0.4"
        />
      ))}

      {/* Lower Forest-Green Studded Chassis Beam + Gold Trim Rails */}
      <rect x="478" y="264" width="174" height="14" rx="1.5" fill={`url(#${idPrefix}-caravan-green)`} />
      <rect x="476" y="262" width="178" height="2.6" fill="#E6AE4A" />
      <rect x="480" y="186" width="170" height="2.6" fill="#E6AE4A" />
      {Array.from({ length: 12 }, (_, i) => 486 + i * 14.5).map((rx) => (
        <circle key={rx} cx={rx} cy="271" r="1.4" fill="#F2C361" opacity="0.88" />
      ))}

      {/* Glowing Mullioned Cabin Window + Forest-Green Slatted Shutters */}
      <g transform="translate(520, 202)">
        {/* Soft amber glow spill on cabin planks */}
        <ellipse cx="22" cy="21" rx="34" ry="28" fill={`url(#${idPrefix}-lantern-glow)`} opacity="0.45" />
        {/* Left & Right Forest-Green Shutters */}
        <rect x="-12" y="-1" width="12" height="40" rx="1" fill="#1F4D3A" stroke="#142C26" strokeWidth="0.8" />
        <rect x="44" y="-1" width="12" height="40" rx="1" fill="#1A3F32" stroke="#142C26" strokeWidth="0.8" />
        {[6, 13, 20, 27, 34].map((sy) => (
          <g key={sy} stroke="#112822" strokeWidth="0.9" opacity="0.65">
            <line x1="-10.5" y1={sy} x2="-1.5" y2={sy} />
            <line x1="45.5" y1={sy} x2="54.5" y2={sy} />
          </g>
        ))}
        {/* Golden Window Frame & Warm Glowing Glass */}
        <rect x="0" y="0" width="44" height="38" rx="1.5" fill={`url(#${idPrefix}-win-glow)`} stroke="#D99C3B" strokeWidth="2.4" />
        <line x1="22" y1="0" x2="22" y2="38" stroke="#592F1E" strokeWidth="2.2" />
        <line x1="0" y1="19" x2="44" y2="19" stroke="#592F1E" strokeWidth="2.2" />
        <rect x="-3" y="38" width="50" height="3.5" rx="1" fill="#C98A3A" />
      </g>

      {/* Hand-Painted Golden Sunburst Door Panel (Right Half) */}
      <g transform="translate(592, 198)">
        <rect x="0" y="0" width="42" height="63" rx="2" fill="#4D1A1E" stroke="#D99B3E" strokeWidth="2" />
        <rect x="4" y="4" width="34" height="55" fill={`url(#${idPrefix}-sunburst-door)`} />
        {/* Radiating sunburst rays */}
        <g stroke="#FFE082" strokeWidth="1.2" opacity="0.72">
          <line x1="21" y1="28" x2="6" y2="8" />
          <line x1="21" y1="28" x2="21" y2="6" />
          <line x1="21" y1="28" x2="36" y2="8" />
          <line x1="21" y1="28" x2="36" y2="28" />
          <line x1="21" y1="28" x2="36" y2="50" />
          <line x1="21" y1="28" x2="21" y2="54" />
          <line x1="21" y1="28" x2="6" y2="50" />
          <line x1="21" y1="28" x2="6" y2="28" />
        </g>
        <circle cx="21" cy="28" r="7" fill="#FFE173" stroke="#8C481E" strokeWidth="1.2" />
        {/* Brass door handle */}
        <circle cx="8.5" cy="36" r="2" fill="#FFE68F" stroke="#542814" strokeWidth="0.7" />
      </g>

      {/* Hanging Cast-Iron Skillet on left side of front wall */}
      <g transform="translate(495, 224)">
        <rect x="-1.5" y="-15" width="3" height="16" rx="1" fill="#1C1A28" />
        <circle cx="0" cy="4" r="8" fill="#1F1D2C" stroke="#523C3E" strokeWidth="0.9" />
        <path d="M-5,1 A6,6 0 0,0 -2,9" fill="none" stroke="#EA9A52" strokeWidth="1.2" opacity="0.62" />
      </g>

      {/* Vaulted Arched Roof, Forest-Green Cornice, Snow Blanket & Scalloped Icicles */}
      <g>
        {/* Sloped left porch overhang canopy */}
        <polygon points="458,186 488,162 496,184 466,196" fill={`url(#${idPrefix}-caravan-green)`} />
        <path d="M456,185 Q472,164 490,158 L494,166 Q476,172 460,188 Z" fill="#CBD6EB" />

        {/* Arched roof barrel + snow blanket */}
        <path
          d="M482,174 Q566,144 654,174 L654,186 L482,186 Z"
          fill={`url(#${idPrefix}-caravan-green)`}
        />
        <path
          d="M478,173 Q566,138 658,173 Q654,182 646,180 Q566,162 486,180 Q480,181 478,173 Z"
          fill={`url(#${idPrefix}-caravan-roof)`}
        />
        {/* Warm firelight grazing the left roof snow lip */}
        <path
          d="M480,174 Q518,158 558,155"
          fill="none"
          stroke="#FFE2B8"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.78"
        />

        {/* Iconic white scalloped icicle fringe hanging along front eave */}
        {icicleXs.map((ix, i) => {
          const ih = i % 3 === 0 ? 11.5 : i % 2 === 0 ? 8 : 6;
          return (
            <polygon
              key={ix}
              points={`${ix - 4.5},178 ${ix + 4.5},178 ${ix},${178 + ih}`}
              fill={i < 5 ? "#E6DCE6" : "#C8D5EB"}
              opacity="0.92"
            />
          );
        })}
      </g>

      {/* Hanging Glowing Brass Porch Lantern (aligned to shader emitter at 472, 218) */}
      <g transform="translate(472, 214)">
        <circle cx="0" cy="4" r="32" fill={`url(#${idPrefix}-lantern-glow)`} className={animate ? "anim-glow" : undefined} />
        <line x1="0" y1="-22" x2="0" y2="-8" stroke="#1E1826" strokeWidth="1.4" />
        <polygon points="-6,-6 6,-6 0,-11" fill="#231D2C" />
        <rect x="-4.5" y="-6" width="9" height="12" rx="1.6" fill="#FFE680" stroke="#4D2E1C" strokeWidth="1.1" />
        <rect x="-2.2" y="-3.5" width="4.4" height="7" rx="1" fill="#FFFBE0" />
        <rect x="-5.5" y="6" width="11" height="2.6" rx="1" fill="#B87A35" />
      </g>

      {/* Front 12-Spoke Wooden Carriage Wheels with Firelit Rim Highlights */}
      {[504, 622].map((wx, idx) => (
        <g key={wx} transform={`translate(${wx}, 288)`}>
          <circle r="22" fill="none" stroke="#1D1622" strokeWidth="4.4" />
          <circle r="19.8" fill="none" stroke={idx === 0 ? "#8C5232" : "#5D3830"} strokeWidth="2.2" />
          {/* Warm campfire rim catch on left wheel arc */}
          <path
            d="M-19.5,5 A20,20 0 0,1 -6,-19"
            fill="none"
            stroke={idx === 0 ? "#FFB964" : "#CC7D46"}
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.78"
          />
          {[0, 30, 60, 90, 120, 150].map((deg) => (
            <line
              key={deg}
              x1="-18.5"
              y1="0"
              x2="18.5"
              y2="0"
              transform={`rotate(${deg})`}
              stroke={idx === 0 ? "#693E2A" : "#442929"}
              strokeWidth="1.65"
            />
          ))}
          <circle r="4.8" fill="#231B26" />
          <circle cx="-1" cy="-0.8" r="1.8" fill="#E69B4A" opacity="0.82" />
        </g>
      ))}
    </g>
  );
};
