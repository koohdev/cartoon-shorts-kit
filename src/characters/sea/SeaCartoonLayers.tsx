import React from "react";
import {
  DEFAULT_SEA_BACKGROUND_LAYERS,
  type CampLandmarkId,
  type SeaBackgroundLayers,
} from "../../logic/studioState";
import { SilhouetteFilterDef, StageLandmarkGroup } from "../../stage";
import { type SeaHdriPalette } from "./seaHdri";

interface SeaLayersProps {
  idPrefix: string;
  palette: SeaHdriPalette;
  waveIntensity: number;
  backgroundLayers?: SeaBackgroundLayers;
  animate: boolean;
  silhouetteMode: boolean;
  onSelectLandmark?: (id: CampLandmarkId) => void;
}

/**
 * Bright Earth Afternoon Cartoon-Kit 2.5D Ocean Swells, Multi-Plane Coastal Islands,
 * Sunlit Headlands, Vintage Horizon Sailboat, Red-and-White Seaside Lighthouse,
 * Drifting Cloud Wisps, Gliding Seagulls, and Curling Turquoise Surf Wave Wall.
 */
export const SeaCartoonBackdropWaves: React.FC<SeaLayersProps> = ({
  idPrefix,
  palette,
  backgroundLayers = DEFAULT_SEA_BACKGROUND_LAYERS,
  animate,
  silhouetteMode,
  onSelectLandmark,
}) => (
  <g>
    <defs>
      <linearGradient id={`${idPrefix}-wave-far`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={palette.waveMid} stopOpacity="0.86" />
        <stop offset="100%" stopColor={palette.waveDeep} stopOpacity="0.96" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-wave-curl`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={palette.waveCrest} />
        <stop offset="46%" stopColor={palette.waveMid} />
        <stop offset="100%" stopColor={palette.waveDeep} />
      </linearGradient>
      <linearGradient id={`${idPrefix}-wave-mid`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={palette.waveCrest} stopOpacity="0.92" />
        <stop offset="45%" stopColor={palette.waveMid} />
        <stop offset="100%" stopColor={palette.waveFront} />
      </linearGradient>
      <pattern id={`${idPrefix}-water-grain`} width="18" height="10" patternUnits="userSpaceOnUse">
        <path d="M0,4 Q9,1.8 18,4" fill="none" stroke="#FFFFFF" strokeWidth="0.7" opacity="0.18" />
        <path d="M2,8 Q9,6.2 16,8" fill="none" stroke="#08365A" strokeWidth="0.65" opacity="0.14" />
      </pattern>
      {silhouetteMode && <SilhouetteFilterDef id={`${idPrefix}-sea-back-sil`} preset="architecture" />}
    </defs>

    {/* Clickable Afternoon Earth Sky & HDRI Ocean Target */}
    <StageLandmarkGroup
      landmarkId="sea_hdri"
      label="Earth Afternoon HDRI Sky & GLSL Ocean"
      onSelect={onSelectLandmark}
    >
      <rect x="0" y="0" width="686" height="190" fill="transparent" />
    </StageLandmarkGroup>

    {/* Layered Painterly Afternoon Cloud Wisps over the HDRI Sky Horizon */}
    {backgroundLayers.clouds && (
      <g
        opacity={silhouetteMode ? 0.28 : 0.72}
        className={animate ? "anim-smoke" : undefined}
      >
        <path
          d="M52,118 Q84,96 122,108 Q154,90 192,108 Q220,104 236,120 Z"
          fill={palette.cloudHighlight}
          opacity="0.78"
        />
        <path
          d="M366,102 Q396,84 434,94 Q468,78 504,96 Q532,92 548,106 Z"
          fill={palette.cloudHighlight}
          opacity="0.68"
        />
        <path
          d="M226,144 Q264,132 308,140 Q346,130 388,144 Z"
          fill={palette.cloudShadow}
          opacity="0.45"
        />
      </g>
    )}

    {/* Sunlit Earth Seagulls Soaring in the Afternoon Sky */}
    {backgroundLayers.seagulls && (
      <g
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={silhouetteMode ? 0.45 : 0.9}
        className={animate ? "anim-breathe" : undefined}
      >
        <path d="M128,88 Q135,81 142,87 Q149,81 156,88" />
        <path d="M174,72 Q179,67 184,71 Q189,67 194,72" strokeWidth="1.3" />
        <path d="M468,94 Q474,88 480,93 Q486,88 492,94" strokeWidth="1.4" />
        <path d="M518,76 Q522,72 526,75 Q530,72 534,76" strokeWidth="1.15" />
      </g>
    )}

    {/* Distant Hazy Coastal Archipelago Islands behind the Main Bluffs */}
    {backgroundLayers.islands && (
      <g opacity={silhouetteMode ? 0.45 : 0.56}>
        <path
          d="M148,192 Q188,164 232,174 Q268,158 308,182 L332,192 Z"
          fill={palette.cliffBody}
        />
        <path
          d="M388,192 Q428,168 470,176 Q504,162 546,184 L568,192 Z"
          fill={palette.cliffBody}
          opacity="0.82"
        />
      </g>
    )}

    {/* Gently Bobbing Coastal Sailboat Silhouette on the Afternoon Horizon */}
    {backgroundLayers.sailboat && (
      <g transform="translate(262, 188)" opacity={silhouetteMode ? 0.72 : 0.92}>
        <g className={animate ? "anim-breathe" : undefined}>
          {/* Crisp white mainsail & jib */}
          <path d="M0,-2 L0,-24 L13,-4 Z" fill="#FFFFFF" />
          <path d="M-2,-3 L-2,-19 L-10,-4 Z" fill={palette.cloudHighlight} opacity="0.88" />
          <line x1="-1" y1="-25" x2="-1" y2="0" stroke="#3B495E" strokeWidth="1.1" />
          {/* Wooden hull & sunlit reflection shimmer */}
          <path d="M-12,-1 L15,-1 L11,4 L-9,4 Z" fill="#324259" />
          <line x1="-9" y1="0.4" x2="12" y2="0.4" stroke="#E05A47" strokeWidth="1.1" />
          <ellipse cx="1" cy="6.2" rx="13" ry="1.4" fill="#FFFFFF" opacity="0.55" />
        </g>
      </g>
    )}

    {/* Sunlit Earth Coastal Cliffs, Grassy Headlands & Striped Seaside Lighthouse */}
    <g filter={silhouetteMode ? `url(#${idPrefix}-sea-back-sil)` : undefined}>
      {/* Left sunlit coastal bluff with grassy ridge & sandy cliff facet */}
      <path
        d="M-10,192 L24,158 L58,166 L90,144 L126,170 L166,192 Z"
        fill={palette.cliffBody}
      />
      <path
        d="M24,158 L58,166 L90,144 L126,170 L108,176 L86,158 L54,174 Z"
        fill={palette.cliffGrass}
      />
      <path
        d="M90,144 L126,170 L166,192 L114,192 Z"
        fill={palette.cliffLit}
        opacity="0.58"
      />

      {/* Right Earth coastal headland + classic red-and-white striped seaside lighthouse */}
      <path
        d="M532,192 L572,168 L612,158 L652,166 L696,192 Z"
        fill={palette.cliffBody}
      />
      <path
        d="M572,168 L612,158 L652,166 L632,175 L608,168 L584,176 Z"
        fill={palette.cliffGrass}
      />
      {/* Red & white striped lighthouse tower */}
      <path d="M604,160 L606.5,134 L613.5,134 L616,160 Z" fill="#F8FAFC" />
      <path d="M605.4,148 L614.6,148 L615.3,154 L604.7,154 Z" fill="#D9453A" />
      <path d="M606.1,139 L613.9,139 L614.3,143.5 L605.7,143.5 Z" fill="#D9453A" />
      <rect x="605" y="131" width="10" height="3" rx="1" fill="#233246" />
      <path d="M606,131 L610,125.5 L614,131 Z" fill="#D9453A" />
      <circle cx="610" cy="130" r="2.2" fill="#FFF8D2" />

      {/* Cartoon-Kit Far Ocean Swell #1 */}
      <path
        d="M-18,232 Q32,220 82,231 T184,228 T286,232 T392,226 T496,231 T602,227 T712,230 L712,386 L-18,386 Z"
        fill={`url(#${idPrefix}-wave-far)`}
        opacity="0.72"
      />
      <path
        d="M-18,232 Q32,220 82,231 T184,228 T286,232 T392,226 T496,231 T602,227 T712,230"
        fill="none"
        stroke={palette.rimColor}
        strokeWidth="1.6"
        opacity="0.62"
      />

      {/* Hero Curling Turquoise Surf Wave Wall rising behind Silver Surfer so he carves ACROSS the wave face! */}
      <StageLandmarkGroup
        landmarkId="sea_waves"
        label="Cartoon 2.5D Ocean Surf Wave"
        onSelect={onSelectLandmark}
      >
        {/* Big dramatic curling wave crest arching up from left-behind Silver Surfer */}
        <path
          d="M-24,264 C32,234 94,202 162,198 C218,195 256,216 286,238 C332,250 388,244 452,256 C528,270 612,248 712,258 L712,386 L-24,386 Z"
          fill={`url(#${idPrefix}-wave-curl)`}
        />
        <path
          d="M-24,264 C32,234 94,202 162,198 C218,195 256,216 286,238 C332,250 388,244 452,256 C528,270 612,248 712,258 L712,386 L-24,386 Z"
          fill={`url(#${idPrefix}-water-grain)`}
        />
        {/* Sunlit translucent aquamarine inner wave-barrel highlight */}
        <path
          d="M18,256 C78,224 146,204 206,214 C244,220 278,246 332,256 C378,264 432,262 490,268 C422,278 342,274 268,266 C192,258 106,262 18,256 Z"
          fill={palette.waveCrest}
          opacity="0.46"
        />
        {/* Frothy curling cartoon wave-lip breaking over the barrel behind Surfer */}
        <path
          d="M68,214 C106,196 154,192 198,200 C226,206 244,218 258,230 C236,222 214,216 186,216 C168,224 148,224 134,216 C112,222 88,220 68,214 Z"
          fill={palette.foamColor}
          opacity="0.94"
        />
        <path
          d="M-14,262 C44,234 98,204 162,198 C216,194 252,216 286,238 C332,250 388,244 452,256 C528,270 612,248 704,258"
          fill="none"
          stroke={palette.foamColor}
          strokeWidth="3.0"
          strokeLinecap="round"
          opacity="0.85"
        />

        {/* Midground Cartoon-Kit Sweeping Ocean Swell */}
        <path
          d="M-24,296 Q58,276 138,292 T302,284 T468,290 T626,282 L712,286 L712,386 L-24,386 Z"
          fill={`url(#${idPrefix}-wave-mid)`}
          opacity="0.9"
        />
      </StageLandmarkGroup>
    </g>
  </g>
);

/**
 * Foreground Carving Surf Wake, Rooster-Tail Water Spray Plume, Sunlit Turquoise Crash Wave,
 * and Cartoon-Kit Foam Curls so Silver Surfer actively carves ON TOP of the rolling ocean wave.
 */
export const SeaForegroundWavesAndWake: React.FC<SeaLayersProps> = ({
  idPrefix,
  palette,
  waveIntensity,
  animate,
  silhouetteMode,
  onSelectLandmark,
}) => {
  const sprayScale = 0.85 + waveIntensity * 0.22;

  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-wave-hero`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={palette.waveCrest} />
          <stop offset="28%" stopColor={palette.waveMid} />
          <stop offset="76%" stopColor={palette.waveFront} />
          <stop offset="100%" stopColor="#083B5E" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-foam-grad`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={palette.foamColor} stopOpacity="0.16" />
          <stop offset="50%" stopColor={palette.foamColor} stopOpacity="0.94" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.98" />
        </linearGradient>
        {silhouetteMode && <SilhouetteFilterDef id={`${idPrefix}-sea-front-sil`} preset="props" />}
      </defs>

      {/* Dynamic Carving Whitewater Wake & High Rooster-Tail Spray directly off Surfer's carving rail! */}
      <g transform={`translate(348, 286) scale(${sprayScale})`}>
        <g className={animate ? "anim-flame" : undefined}>
          {/* Long curving sunlit carve trough wake trailing behind the surfboard */}
          <path
            d="M-212,22 C-146,16 -74,9 26,0 C54,-3 68,-7 78,-12 C50,5 -24,18 -104,26 C-152,30 -186,29 -212,22 Z"
            fill={`url(#${idPrefix}-foam-grad)`}
          />
          {/* High Fanning Cartoon Rooster-Tail Spray Wall blasting off the back rail */}
          <path
            d="M-32,2 C-54,-18 -88,-32 -128,-16 C-102,-36 -66,-44 -38,-20 C-58,-44 -86,-52 -114,-42 C-76,-60 -36,-46 -18,-6 Z"
            fill="#FFFFFF"
            opacity="0.94"
          />
          {/* Secondary turquoise-tinted translucent splash sheet inside the rooster-tail */}
          <path
            d="M-40,4 C-60,-10 -86,-16 -112,-6 C-88,-20 -60,-22 -34,-2 Z"
            fill={palette.waveCrest}
            opacity="0.58"
          />
          {/* Frothy bow spray slicing off the nose of the surfboard */}
          <path
            d="M44,-7 C62,-16 78,-22 90,-15 C78,-5 64,1 46,1 Z"
            fill="#FFFFFF"
            opacity="0.94"
          />
          {/* Crisp flying cartoon water droplets */}
          <circle cx="-62" cy="-34" r="3.0" fill="#FFFFFF" opacity="0.95" />
          <circle cx="-94" cy="-32" r="2.5" fill="#FFFFFF" opacity="0.9" />
          <circle cx="-122" cy="-22" r="3.2" fill={palette.foamColor} opacity="0.86" />
          <circle cx="-142" cy="-6" r="2.4" fill="#FFFFFF" opacity="0.82" />
          <circle cx="84" cy="-19" r="2.5" fill="#FFFFFF" opacity="0.94" />
          <circle cx="98" cy="-12" r="1.9" fill="#FFFFFF" opacity="0.86" />
        </g>
      </g>

      {/* Foreground Rolling Turquoise Cartoon-Kit Ocean Wave with Crisp White Foam Caps */}
      <g filter={silhouetteMode ? `url(#${idPrefix}-sea-front-sil)` : undefined}>
        <StageLandmarkGroup
          landmarkId="sea_waves"
          label="Foreground Rolling Ocean Wave"
          onSelect={onSelectLandmark}
        >
          {/* Main sweeping cartoon foreground swell */}
          <path
            d="M-24,322 C36,300 98,312 158,326 C224,342 298,314 368,318 C438,322 504,298 574,316 C628,330 666,308 712,314 L712,396 L-24,396 Z"
            fill={`url(#${idPrefix}-wave-hero)`}
          />
          {/* Translucent turquoise wave-face shimmer ribbons */}
          <path
            d="M12,340 C78,328 144,344 218,338 M332,334 C402,326 472,342 548,332"
            fill="none"
            stroke={palette.waveCrest}
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.45"
          />
          {/* Deep sunlit sapphire foreground trough ribbon */}
          <path
            d="M-24,352 C68,336 154,356 246,350 C338,344 426,362 522,348 C600,336 656,352 712,344 L712,396 L-24,396 Z"
            fill="#073A5E"
            opacity="0.72"
          />
          {/* Bright Crisp White Cartoon Wave-Crest Foam Curls */}
          <path
            d="M20,312 C52,302 86,304 116,314 M296,320 C334,314 374,315 410,320 M504,308 C540,299 576,304 608,315"
            fill="none"
            stroke={palette.foamColor}
            strokeWidth="3.4"
            strokeLinecap="round"
            opacity="0.92"
          />
        </StageLandmarkGroup>
      </g>
    </g>
  );
};
