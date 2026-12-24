import React from "react";
import {
  DEFAULT_CAMP_BACKGROUND_LAYERS,
  type CampBackgroundLayers,
  type CampLandmarkId,
  type CampMoodPalette,
} from "../../logic/studioState";
import { LitSmokePlume } from "../doom/DoomstadtDefs";
import { WinterCampCaravan } from "./WinterCampCaravan";
import { WinterCampTents } from "./WinterCampTents";

export interface WinterCampBackdropProps {
  idPrefix: string;
  mood: CampMoodPalette;
  useLiveHdriSky?: boolean;
  backgroundLayers?: CampBackgroundLayers;
  animate: boolean;
  silhouetteMode?: boolean;
  onSelectLandmark?: (id: CampLandmarkId) => void;
}

const STARS: Array<[number, number, number, number]> = [
  [36, 24, 1.1, 0.85], [72, 42, 0.85, 0.65], [148, 22, 1.25, 0.9], [192, 54, 0.9, 0.7],
  [234, 18, 1.0, 0.78], [268, 44, 0.8, 0.6], [312, 26, 1.3, 0.92], [358, 38, 0.95, 0.75],
  [394, 18, 1.1, 0.84], [438, 48, 0.85, 0.68], [482, 22, 1.2, 0.9], [526, 40, 0.9, 0.72],
  [568, 18, 1.15, 0.86], [612, 34, 0.95, 0.76], [654, 24, 1.25, 0.88], [164, 82, 0.8, 0.55],
  [284, 72, 0.9, 0.62], [416, 74, 0.85, 0.6], [546, 68, 0.9, 0.64], [642, 66, 0.8, 0.55],
];

const FAR_PEAKS: Array<{ x: number; w: number; h: number }> = [
  { x: 96, w: 220, h: 162 },
  { x: 248, w: 240, h: 184 },
  { x: 382, w: 210, h: 164 },
  { x: 508, w: 246, h: 178 },
  { x: 636, w: 204, h: 156 },
];

const PEAKS: Array<{ x: number; w: number; h: number }> = [
  { x: 42, w: 158, h: 128 },
  { x: 162, w: 196, h: 156 },
  { x: 294, w: 168, h: 126 },
  { x: 426, w: 184, h: 142 },
  { x: 562, w: 204, h: 162 },
  { x: 668, w: 150, h: 124 },
];

const FAR_PINES: Array<{ x: number; y: number; s: number }> = [
  { x: 112, y: 214, s: 0.54 },
  { x: 146, y: 210, s: 0.48 },
  { x: 256, y: 212, s: 0.52 },
  { x: 294, y: 210, s: 0.46 },
  { x: 432, y: 212, s: 0.5 },
  { x: 502, y: 210, s: 0.52 },
  { x: 586, y: 212, s: 0.56 },
  { x: 618, y: 214, s: 0.5 },
];

const PINES: Array<{ x: number; y: number; s: number; warm?: boolean }> = [
  { x: 24, y: 244, s: 1.18 },
  { x: 68, y: 226, s: 0.84 },
  { x: 166, y: 218, s: 0.76 },
  { x: 214, y: 222, s: 0.88 },
  { x: 320, y: 218, s: 0.92, warm: true },
  { x: 356, y: 214, s: 0.78, warm: true },
  { x: 392, y: 222, s: 0.94, warm: true },
  { x: 472, y: 218, s: 0.86 },
  { x: 536, y: 216, s: 0.76 },
  { x: 662, y: 242, s: 1.14 },
];

const FOOTPRINTS: Array<[number, number, number]> = [
  [614, 372, -26], [590, 366, -24], [566, 358, -28], [542, 351, -22],
  [518, 344, -26], [496, 338, -20], [478, 333, -16],
  [124, 366, 28], [142, 356, 22], [156, 346, 18], [174, 338, 12],
];

export const WinterCampBackdrop: React.FC<WinterCampBackdropProps> = ({
  idPrefix,
  mood,
  useLiveHdriSky = false,
  backgroundLayers = DEFAULT_CAMP_BACKGROUND_LAYERS,
  animate,
  silhouetteMode = false,
  onSelectLandmark,
}) => {
  const isDay = mood.isDaylight;

  return (
    <g>
      {/* ==================== LAYER 0: SKY FALLBACK (transparent when live HDRI sky is active) ==================== */}
      {!useLiveHdriSky && (
        <rect width="686" height="386" fill={`url(#${idPrefix}-sky)`} />
      )}

      {/* Night-only Twinkling Starfield & Winter Moon */}
      {!isDay && (
        <>
          <g>
            {STARS.map(([sx, sy, sr, so], i) => (
              <circle key={i} cx={sx} cy={sy} r={sr} fill="#F2F6FF" opacity={so} />
            ))}
          </g>
          <g>
            <circle cx="96" cy="58" r="56" fill={`url(#${idPrefix}-moon-halo)`} />
            <circle cx="96" cy="58" r="18" fill="#F7FAFF" opacity="0.94" />
            <circle cx="91" cy="54" r="4" fill="#D4E0F5" opacity="0.45" />
            <circle cx="102" cy="63" r="3" fill="#D4E0F5" opacity="0.38" />
          </g>
        </>
      )}

      {/* Daylight SVG Sun fallback when HDRI sky layer is turned off */}
      {isDay && !useLiveHdriSky && (
        <g>
          <circle cx="534" cy="72" r="64" fill={`url(#${idPrefix}-moon-halo)`} opacity="0.72" />
          <circle cx="534" cy="72" r="20" fill="#FFFBE0" opacity="0.95" />
        </g>
      )}

      {/* Flowing Aurora Borealis Curtains (visible in Aurora mood) */}
      {mood.auroraOpacity > 0 && (
        <g
          opacity={mood.auroraOpacity}
          filter={`url(#${idPrefix}-aurora-blur)`}
          className={animate ? "anim-aurora" : undefined}
        >
          <path
            d="M40,126 C140,64 240,118 350,62 C455,14 555,88 664,46 L664,88 C555,126 458,54 352,102 C240,152 142,102 40,154 Z"
            fill={`url(#${idPrefix}-aurora-a)`}
          />
          <path
            d="M110,96 C210,36 330,94 468,36 C550,2 618,46 686,28 L686,62 C608,76 544,36 466,70 C330,128 214,72 110,124 Z"
            fill={`url(#${idPrefix}-aurora-b)`}
          />
        </g>
      )}

      {/* Soaring Alpine Birds in Daylight Afternoon Skies */}
      {isDay && (
        <g
          fill="none"
          stroke={mood.id === "golden" ? "#4F3F5C" : "#2D4E75"}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={silhouetteMode ? 0.5 : 0.72}
          className={animate ? "anim-smoke" : undefined}
        >
          <path d="M188,68 Q194,62 200,67 Q206,62 212,68" />
          <path d="M224,54 Q228,50 232,53 Q236,50 240,54" strokeWidth="1.15" />
          <path d="M446,84 Q451,79 456,83 Q461,79 466,84" strokeWidth="1.2" />
        </g>
      )}

      {/* ==================== LAYER 1: DISTANT ATMOSPHERIC ALPINE RANGE ==================== */}
      {backgroundLayers.farPeaks && (
        <g opacity={isDay ? 0.62 : 0.48}>
          {FAR_PEAKS.map((pk, i) => {
            const baseY = 232;
            const topY = baseY - pk.h;
            const hw = pk.w / 2;
            return (
              <g key={i}>
                <polygon
                  points={`${pk.x - hw},${baseY} ${pk.x},${topY} ${pk.x + hw},${baseY}`}
                  fill={mood.farMountain}
                />
                <polygon
                  points={`${pk.x},${topY} ${pk.x + hw},${baseY} ${pk.x + hw * 0.14},${baseY}`}
                  fill={mood.cloudRim}
                  opacity={isDay ? "0.35" : "0.14"}
                />
              </g>
            );
          })}
        </g>
      )}

      {/* ==================== LAYER 2: SCULPTED DRIFTING CLOUD & VALLEY MIST BANDS ==================== */}
      {backgroundLayers.clouds && (
        <g
          opacity={isDay ? 0.56 : 0.62}
          filter={`url(#${idPrefix}-soft)`}
          className={animate ? "anim-smoke" : undefined}
        >
          {!useLiveHdriSky && (
            <path
              d="M-20,58 Q62,28 148,46 Q234,26 322,48 Q420,24 522,46 Q614,30 706,52 L706,0 L-20,0 Z"
              fill={mood.cloudDark}
              opacity="0.52"
            />
          )}
          <path
            d="M-20,126 Q94,102 204,118 Q324,96 446,116 Q564,98 706,114 L706,144 Q568,132 424,142 Q284,132 146,142 Q56,136 -20,144 Z"
            fill={mood.cloudRim}
            opacity={isDay ? "0.52" : "0.34"}
          />
          {isDay && (
            <path
              d="M-20,186 Q120,172 252,184 Q404,168 548,184 Q628,176 706,184 L706,214 L-20,214 Z"
              fill={mood.cloudMid}
              opacity="0.45"
            />
          )}
        </g>
      )}

      {/* ==================== LAYER 3: NEAR ALPINE CHEVRON PEAKS & DISTANT FORTRESS ==================== */}
      <g>
        {PEAKS.map((pk, i) => {
          const baseY = 228;
          const topY = baseY - pk.h;
          const hw = pk.w / 2;
          return (
            <g key={i}>
              <polygon
                points={`${pk.x - hw},${baseY} ${pk.x},${topY} ${pk.x + hw},${baseY}`}
                fill={mood.mountainBody}
              />
              {/* Lit alpine facet (right-facing in afternoon sun, left-facing under moon) */}
              <polygon
                points={
                  isDay
                    ? `${pk.x},${topY} ${pk.x + hw},${baseY} ${pk.x + hw * 0.1},${baseY}`
                    : `${pk.x - hw},${baseY} ${pk.x},${topY} ${pk.x - hw * 0.12},${baseY}`
                }
                fill={mood.mountainRidge}
                opacity={isDay ? "0.48" : "0.34"}
              />
              <polygon
                points={`${pk.x - hw * 0.34},${topY + pk.h * 0.34} ${pk.x},${topY} ${pk.x + hw * 0.28},${topY + pk.h * 0.28} ${pk.x + hw * 0.08},${topY + pk.h * 0.24} ${pk.x},${topY + pk.h * 0.16} ${pk.x - hw * 0.16},${topY + pk.h * 0.28}`}
                fill={mood.mountainRidge}
                opacity={isDay ? "0.92" : "0.78"}
              />
            </g>
          );
        })}

        {/* Distant Gothic Fortress Silhouette atop Left Alpine Peak */}
        <g
          transform="translate(148, 67)"
          fill={isDay ? "#354969" : "#10152B"}
          opacity={isDay ? 0.76 : 0.88}
        >
          <rect x="0" y="10" width="28" height="16" />
          <rect x="-3" y="4" width="7" height="22" />
          <polygon points="-4,4 0.5,-5 5,4" />
          <rect x="11" y="2" width="7" height="24" />
          <polygon points="10,2 14.5,-8 19,2" />
          <rect x="24" y="5" width="7" height="21" />
          <polygon points="23,5 27.5,-4 32,5" />
          <rect x="13.5" y="12" width="2" height="4" fill="#FFA63B" opacity={isDay ? "0.35" : "0.65"} />
        </g>

        {/* Rolling mid-distance foothills */}
        <path
          d="M0,224 Q94,196 196,214 Q314,192 436,214 Q560,192 686,212 L686,246 L0,246 Z"
          fill={mood.foothill}
        />
      </g>

      {/* ==================== LAYER 4: TWO-TIER SNOW-DUSTED PINE FOREST ==================== */}
      {backgroundLayers.forest && (
        <g filter={silhouetteMode ? `url(#${idPrefix}-sil)` : undefined}>
          {/* Distant Misty Treeline */}
          <g opacity={isDay ? 0.62 : 0.56}>
            {FAR_PINES.map((t, i) => (
              <g key={`far-${i}`} transform={`translate(${t.x}, ${t.y}) scale(${t.s})`}>
                <polygon points="-22,-8 0,-42 22,-8" fill={mood.farPine} />
                <polygon points="-16,-28 0,-60 16,-28" fill={mood.farPine} />
                <polygon points="-10,-46 0,-70 10,-46" fill={mood.pineSnow} opacity="0.55" />
              </g>
            ))}
          </g>

          {/* Near Hero Snow-Dusted Pines */}
          {PINES.map((t, i) => (
            <g key={i} transform={`translate(${t.x}, ${t.y}) scale(${t.s})`}>
              <rect x="-3.5" y="-12" width="7" height="16" fill={isDay ? "#3D2D2B" : "#231B26"} />
              <polygon points="-24,-10 0,-42 24,-10" fill={mood.pineBody} />
              <polygon points="-19,-28 0,-58 19,-28" fill={mood.pineBody} />
              <polygon points="-14,-46 0,-74 14,-46" fill={mood.pineBody} />
              <polygon points="-16,-24 0,-42 12,-27 0,-32" fill={mood.pineSnow} opacity={isDay ? "0.88" : "0.72"} />
              <polygon points="-12,-43 0,-58 10,-46 0,-49" fill={mood.pineSnow} opacity={isDay ? "0.92" : "0.8"} />
              <polygon points="-8,-60 0,-74 7,-62 0,-64" fill={mood.pineSnow} opacity={isDay ? "0.96" : "0.88"} />
              {t.warm && (
                <polygon points="-12,-10 0,-42 16,-10" fill="#F2852E" opacity={isDay ? "0.08" : "0.14"} />
              )}
            </g>
          ))}
        </g>
      )}

      {/* ==================== LAYER 5: SNOWFIELD, FIRELIGHT SPILL & MELTED CLEARING ==================== */}
      <g>
        <path
          d="M0,236 Q165,222 343,228 Q520,222 686,236 L686,386 L0,386 Z"
          fill={`url(#${idPrefix}-snowfield)`}
        />
        <path
          d="M0,268 Q128,248 258,274 Q394,296 544,264 Q626,252 686,266 L686,386 L0,386 Z"
          fill={mood.snowTop}
          opacity={isDay ? "0.32" : "0.16"}
        />
        <path
          d="M0,322 Q160,302 343,328 Q526,348 686,314 L686,386 L0,386 Z"
          fill={mood.snowShadow}
          opacity={isDay ? "0.28" : "0.24"}
        />

        {/* Warm Golden-Orange Campfire Bounce Pool across Snow (subtler in bright afternoon daylight) */}
        <ellipse
          cx="343"
          cy="314"
          rx="246"
          ry="74"
          fill={`url(#${idPrefix}-fire-spill)`}
          opacity={isDay ? 0.55 : 1}
          className={animate ? "anim-glow" : undefined}
        />
        <ellipse
          cx="343"
          cy="266"
          rx="220"
          ry="120"
          fill={`url(#${idPrefix}-fire-air)`}
          opacity={isDay ? 0.42 : 1}
          className={animate ? "anim-glow" : undefined}
        />

        {/* Melted Earthy Clearing around Central Campfire */}
        <ellipse cx="343" cy="316" rx="108" ry="28" fill={`url(#${idPrefix}-clearing)`} />

        {/* Indented Snow Footprints */}
        <g fill={isDay ? "#627FA6" : "#263052"} opacity={isDay ? 0.36 : 0.44}>
          {FOOTPRINTS.map(([fx, fy, rot], i) => (
            <ellipse
              key={i}
              cx={fx}
              cy={fy}
              rx="6.2"
              ry="2.6"
              transform={`rotate(${rot} ${fx} ${fy})`}
            />
          ))}
        </g>
      </g>

      {/* ==================== RISING CAMPFIRE SMOKE PLUME (BEHIND BUNTING) ==================== */}
      <g filter={`url(#${idPrefix}-soft)`}>
        <LitSmokePlume
          animate={animate}
          delay={0.2}
          puffs={
            isDay
              ? [
                  { cx: 348, cy: 196, rx: 14, ry: 10, c: "#C4CDD8", rim: "#F7C588", o: 0.48 },
                  { cx: 358, cy: 168, rx: 19, ry: 13, c: "#D4DDE8", rim: "#F2CFA2", o: 0.4 },
                  { cx: 372, cy: 136, rx: 24, ry: 16, c: "#E2EBF4", o: 0.32 },
                  { cx: 388, cy: 100, rx: 29, ry: 18, c: "#EDF4FB", o: 0.24 },
                ]
              : [
                  { cx: 348, cy: 196, rx: 14, ry: 10, c: "#544659", rim: "#D97B3A", o: 0.62 },
                  { cx: 358, cy: 168, rx: 19, ry: 13, c: "#45415C", rim: "#A65E3B", o: 0.54 },
                  { cx: 372, cy: 136, rx: 24, ry: 16, c: "#363957", rim: "#7A4B3D", o: 0.44 },
                  { cx: 388, cy: 100, rx: 29, ry: 18, c: "#29304E", o: 0.34 },
                  { cx: 408, cy: 64, rx: 34, ry: 20, c: "#1E2642", o: 0.22 },
                ]
          }
        />
      </g>

      {/* ==================== 2.5D PATCHED CANVAS TENTS, BUNTING & CARAVAN ==================== */}
      <g filter={silhouetteMode ? `url(#${idPrefix}-sil)` : undefined}>
        <WinterCampTents
          idPrefix={idPrefix}
          animate={animate}
          onSelectLandmark={onSelectLandmark}
        />
        <WinterCampCaravan
          idPrefix={idPrefix}
          animate={animate}
          onSelectLandmark={onSelectLandmark}
        />
      </g>
    </g>
  );
};
