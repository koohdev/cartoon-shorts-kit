import React from "react";
import {
  type ClockBackgroundLayers,
  type ClockHazardMode,
  type ClockMoodPalette,
} from "../../logic/clockState";
import {
  type ClockExtraObjectId,
  type ClockLandmarkId,
} from "../../logic/clockLandmarks";
import { ClockArenaJungle } from "./ClockArenaJungle";

interface ClockTributePovProps {
  idPrefix: string;
  mood: ClockMoodPalette;
  hazardMode: ClockHazardMode;
  clockHour: number;
  useLiveHdriSky?: boolean;
  backgroundLayers: ClockBackgroundLayers;
  enabledObjects?: Partial<Record<ClockExtraObjectId, boolean>>;
  animate: boolean;
  onSelectLandmark?: (id: ClockLandmarkId) => void;
}

const CENTER_X = 343;
const CENTER_Y = 248;

export interface CirclePedestal {
  x: number;
  y: number;
  rx: number;
  ry: number;
  h: number;
}

// Neighboring circular tribute launch pedestals curving away around the saltwater ring
export const CIRCLE_PEDESTALS: CirclePedestal[] = [
  // Far rear arc (across the lagoon beyond the Cornucopia)
  { x: 194, y: 230, rx: 10, ry: 3.2, h: 3 },
  { x: 244, y: 222, rx: 8.5, ry: 2.8, h: 2.6 },
  { x: 442, y: 222, rx: 8.5, ry: 2.8, h: 2.6 },
  { x: 492, y: 230, rx: 10, ry: 3.2, h: 3 },
  // Mid-ring flanking pedestals (left & right curving toward viewer)
  { x: 140, y: 254, rx: 14, ry: 4.5, h: 4.5 },
  { x: 546, y: 254, rx: 14, ry: 4.5, h: 4.5 },
  { x: 96, y: 286, rx: 20, ry: 6.4, h: 6.5 },
  { x: 590, y: 286, rx: 20, ry: 6.4, h: 6.5 },
  // Near-neighbor pedestals directly left & right of your circle slot
  { x: 122, y: 334, rx: 32, ry: 10.5, h: 10 },
  { x: 564, y: 334, rx: 32, ry: 10.5, h: 10 },
];

// 1-point perspective clock spokes radiating outward from the Cornucopia island across the lagoon
const SPOKE_ENDPOINTS: Array<{ x2: number; y2: number; width: number }> = [
  // Far spokes reaching distant shoreline
  { x2: 343, y2: 196, width: 3.2 },
  { x2: 438, y2: 199, width: 3.4 },
  { x2: 536, y2: 208, width: 3.8 },
  { x2: 642, y2: 226, width: 4.4 },
  { x2: 248, y2: 199, width: 3.4 },
  { x2: 150, y2: 208, width: 3.8 },
  { x2: 44, y2: 226, width: 4.4 },
  // Wide mid-flanking spokes
  { x2: -10, y2: 286, width: 6.2 },
  { x2: 696, y2: 286, width: 6.2 },
  // Hero foreground converging basalt causeways framing the viewer's pedestal!
  { x2: 36, y2: 394, width: 11.5 },
  { x2: 650, y2: 394, width: 11.5 },
];

function mkClick(id: ClockLandmarkId, cb?: (id: ClockLandmarkId) => void) {
  return cb ? { className: "cursor-pointer", onClick: () => cb(id) } : {};
}

/**
 * First-person "Tribute on the Circle" Backdrop:
 * Looking inward from your saltwater launch pedestal across the shimmering lagoon,
 * flanked by converging basalt clock spokes and neighboring stone pedestals curving
 * around the ring toward the heroic Brutalist Cornucopia and ringed tropical jungle.
 */
export const ClockTributePovBackdrop: React.FC<ClockTributePovProps> = ({
  idPrefix,
  mood,
  hazardMode,
  clockHour,
  useLiveHdriSky = false,
  backgroundLayers,
  enabledObjects,
  animate,
  onSelectLandmark,
}) => {
  const showForcefield = enabledObjects?.clock_forcefield !== false;
  const showTree = enabledObjects?.clock_lightning_tree !== false;
  const showPedestals = enabledObjects?.clock_tribute_pedestals !== false;
  const showWeapons = enabledObjects?.clock_weapon_rack !== false;
  const showCrates = enabledObjects?.clock_supply_crates !== false;

  // Highlight active hour wedge sweeping outward from Cornucopia center, clipped to the water plane
  const wedgeAngle = ((clockHour % 12) - 3) * (Math.PI / 6);
  const wedgeAngle2 = wedgeAngle + Math.PI / 6;
  const wx1 = CENTER_X + Math.cos(wedgeAngle) * 380;
  const wy1 = CENTER_Y + Math.sin(wedgeAngle) * 118;
  const wx2 = CENTER_X + Math.cos(wedgeAngle2) * 380;
  const wy2 = CENTER_Y + Math.sin(wedgeAngle2) * 118;
  const lagoonPathD = "M-10,226 Q165,202 343,202 Q522,202 696,226 L696,386 L-10,386 Z";
  const lagoonClipId = `${idPrefix}-lagoon-clip`;

  return (
    <g>
      <defs>
        <clipPath id={lagoonClipId}>
          <path d={lagoonPathD} />
        </clipPath>
      </defs>
      {/* Layer 0: Sky fallback when HDRI WebGL dome is inactive */}
      {!useLiveHdriSky && (
        <rect width="686" height="386" fill={`url(#${idPrefix}-sky)`} />
      )}

      {/* Atmospheric Sun / Storm Crown */}
      <circle
        cx={mood.id === "storm" ? 452 : 522}
        cy={mood.id === "storm" ? 84 : 96}
        r={mood.id === "storm" ? 105 : 122}
        fill={`url(#${idPrefix}-sun)`}
        opacity={useLiveHdriSky ? 0.36 : 0.9}
      />

      {/* Overhead Shimmering Hexagonal Forcefield Dome */}
      {showForcefield && (
        <g {...mkClick("clock_forcefield", onSelectLandmark)}>
          <path
            d="M-30,214 Q343,-64 716,214 L716,0 L-30,0 Z"
            fill={`url(#${idPrefix}-hex)`}
            opacity={mood.id === "storm" ? 0.62 : 0.28}
            className={animate ? "anim-glow" : undefined}
          />
          <path
            d="M-12,202 Q343,-30 698,202"
            fill="none"
            stroke={mood.cornRim}
            strokeWidth={mood.id === "storm" ? 2.2 : 1.2}
            opacity={mood.id === "storm" ? 0.62 : 0.28}
            filter={`url(#${idPrefix}-glow-sm)`}
          />
        </g>
      )}

      {/* Lush layered rainforest amphitheater, Lightning Tree, palms, vines & volcanic shoreline */}
      <ClockArenaJungle
        idPrefix={idPrefix}
        mood={mood}
        hazardMode={hazardMode}
        showTree={showTree}
        showJungle={backgroundLayers.jungle}
        showMist={backgroundLayers.mist}
        animate={animate}
        onSelectLandmark={onSelectLandmark}
      />

      {/* Sweeping Low-Angle Saltwater Lagoon filling from Horizon to Viewer's Pedestal */}
      <g {...mkClick("clock_lagoon", onSelectLandmark)}>
        <path d={lagoonPathD} fill={`url(#${idPrefix}-lagoon)`} />

        {/* Far Crashing Shoreline White Surf */}
        <path
          d="M-4,225 Q165,201 343,201 Q522,201 690,225"
          fill="none"
          stroke={mood.foam}
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeDasharray="24 10 14 8"
          opacity="0.72"
          className={animate ? "anim-wave-crest" : undefined}
        />

        {/* Active Clock Sector Hazard Tint Wedge — strictly clipped inside the lagoon shoreline */}
        <g clipPath={`url(#${lagoonClipId})`} pointerEvents="none">
          <path
            d={`M${CENTER_X},${CENTER_Y} L${wx1.toFixed(1)},${wy1.toFixed(1)} A380,118 0 0,1 ${wx2.toFixed(1)},${wy2.toFixed(1)} Z`}
            fill={`url(#${idPrefix}-hazard-wedge)`}
            opacity="0.52"
            className={animate ? "anim-glow" : undefined}
          />
          <path
            d={`M${CENTER_X},${CENTER_Y} L${wx1.toFixed(1)},${wy1.toFixed(1)} M${CENTER_X},${CENTER_Y} L${wx2.toFixed(1)},${wy2.toFixed(1)}`}
            fill="none"
            stroke={mood.cornRim}
            strokeWidth="1.2"
            opacity="0.28"
          />
        </g>

        {/* Perspective Sunlit Water Swell Lines & Shimmer Glints */}
        <g fill="none" stroke={mood.foam} strokeLinecap="round" opacity="0.28">
          <path d="M52,248 Q112,244 176,249" strokeWidth="1.2" />
          <path d="M504,248 Q566,243 632,249" strokeWidth="1.2" />
          <path d="M126,282 Q212,276 286,284" strokeWidth="1.6" />
          <path d="M402,284 Q478,276 566,283" strokeWidth="1.6" />
          <path d="M196,318 Q266,311 334,318" strokeWidth="2.1" opacity="0.34" />
          <path d="M362,318 Q432,311 504,319" strokeWidth="2.1" opacity="0.34" />
          <path d="M232,344 Q298,337 354,344" strokeWidth="2.4" opacity="0.38" />
        </g>

        {/* Subtle circular launch-ring water wake connecting the 24 pedestals */}
        <ellipse
          cx={CENTER_X}
          cy={278}
          rx={258}
          ry={78}
          fill="none"
          stroke={mood.foam}
          strokeWidth="1.2"
          strokeDasharray="10 14"
          opacity="0.24"
        />
      </g>

      {/* 1-Point Perspective Basalt Clock Spokes converging on the Cornucopia */}
      {backgroundLayers.spokes && (
        <g {...mkClick("clock_spokes", onSelectLandmark)}>
          {SPOKE_ENDPOINTS.map((sp, i) => (
            <g key={i}>
              {/* Water wake edge alongside spoke */}
              <line
                x1={CENTER_X}
                y1={CENTER_Y}
                x2={sp.x2}
                y2={sp.y2}
                stroke={mood.foam}
                strokeWidth={sp.width + 3}
                opacity="0.24"
                strokeLinecap="round"
              />
              {/* Dark volcanic basalt side body */}
              <line
                x1={CENTER_X}
                y1={CENTER_Y}
                x2={sp.x2}
                y2={sp.y2}
                stroke={mood.spokeSide}
                strokeWidth={sp.width}
                strokeLinecap="round"
              />
              {/* Sunlit flat basalt causeway top */}
              <line
                x1={CENTER_X}
                y1={CENTER_Y - 1}
                x2={sp.x2}
                y2={sp.y2 - 1.5}
                stroke={mood.spokeTop}
                strokeWidth={sp.width * 0.48}
                strokeLinecap="round"
              />
            </g>
          ))}
        </g>
      )}

      {/* Neighboring Circular Stone Tribute Launch Pedestals curving around the Circle */}
      {showPedestals && (
        <g {...mkClick("clock_tribute_pedestals", onSelectLandmark)}>
          {CIRCLE_PEDESTALS.map((ped, idx) => (
            <g key={idx} transform={`translate(${ped.x}, ${ped.y})`}>
              {/* White saltwater foam ring lapping pedestal base */}
              <ellipse
                cx="0"
                cy={ped.h + 1.5}
                rx={ped.rx + 4}
                ry={ped.ry + 2.2}
                fill={mood.foam}
                opacity="0.38"
              />
              {/* Pedestal cylindrical stone side wall */}
              <path
                d={`M${-ped.rx},0 L${-ped.rx},${ped.h} A${ped.rx},${ped.ry} 0 0,0 ${ped.rx},${ped.h} L${ped.rx},0 Z`}
                fill={mood.rockDark}
              />
              {/* Top circular platform face */}
              <ellipse
                cx="0"
                cy="0"
                rx={ped.rx}
                ry={ped.ry}
                fill={mood.rockMid}
                stroke={mood.rockLit}
                strokeWidth={ped.rx > 18 ? 1.3 : 0.8}
              />
              {/* Metallic central launch pad plate */}
              <ellipse
                cx="0"
                cy="0"
                rx={ped.rx * 0.64}
                ry={ped.ry * 0.62}
                fill={mood.cornMid}
                opacity="0.72"
              />
              {/* Subtle glowing countdown ring on all launch pedestals around the circle */}
              <ellipse
                cx="0"
                cy="0"
                rx={ped.rx * 0.78}
                ry={ped.ry * 0.76}
                fill="none"
                stroke={mood.sunGlow}
                strokeWidth={ped.rx >= 14 ? "0.95" : "0.7"}
                opacity={ped.rx >= 14 ? "0.62" : "0.46"}
              />
            </g>
          ))}
        </g>
      )}

      {/* ==================== MIDGROUND HERO: VOLCANIC ISLAND & BRUTALIST CORNUCOPIA ==================== */}
      <g transform={`translate(${CENTER_X}, ${CENTER_Y})`} {...mkClick("clock_cornucopia", onSelectLandmark)}>
        {/* Crashing lagoon surf encircling central Cornucopia rock island */}
        <ellipse cx="0" cy="14" rx="134" ry="20" fill={mood.foam} opacity="0.4" />
        <ellipse cx="0" cy="15" rx="124" ry="16" fill="#090C12" opacity="0.48" />

        {/* Jagged Volcanic Basalt Center Island */}
        <path
          d="M-120,16 L-96,-2 L-54,-10 L0,-14 L58,-9 L98,-1 L122,16 L84,26 L0,30 L-84,26 Z"
          fill={mood.rockDark}
        />
        <polygon points="-98,12 -52,-8 8,-10 34,14 -64,22" fill={`url(#${idPrefix}-rock-face)`} />
        <polygon points="8,-10 66,-6 108,14 48,22 6,10" fill={mood.rockMid} />
        <path
          d="M-94,-1 L-52,-9 L0,-13 L58,-8 L96,0"
          fill="none"
          stroke={mood.rockLit}
          strokeWidth="1.6"
          opacity="0.75"
        />

        {/* Miniature Weapon Rack & Supply Crates gleaming on the Cornucopia shore */}
        {showWeapons && (
          <g transform="translate(-84, 6) scale(0.55)">
            <path d="M-16,12 L-10,-12 L10,-12 L16,12" fill="none" stroke="#4D5560" strokeWidth="2.8" />
            <line x1="-6" y1="12" x2="-6" y2="-22" stroke="#F0CA6C" strokeWidth="2" />
            <line x1="4" y1="12" x2="6" y2="-24" stroke="#E3EAF2" strokeWidth="2" />
          </g>
        )}
        {showCrates && (
          <g transform="translate(82, 8) scale(0.58)">
            <rect x="-18" y="-8" width="28" height="16" rx="2" fill={`url(#${idPrefix}-crate)`} stroke="#2B323B" strokeWidth="1.2" />
            <rect x="-6" y="-18" width="20" height="11" rx="1.5" fill={`url(#${idPrefix}-crate)`} stroke="#2B323B" strokeWidth="1.1" />
          </g>
        )}

        {/* Brutalist Faceted Cornucopia Silhouette across the Lagoon (scaled 0.56) */}
        <g transform="translate(0, 6) scale(0.56)">
          <ellipse cx="2" cy="8" rx="142" ry="18" fill="#07090D" opacity="0.64" />
          {/* Rear ascending spine fins */}
          <polygon points="24,-10 102,-96 116,-88 52,-4" fill={`url(#${idPrefix}-corn-mid)`} />
          <polygon points="102,-96 116,-88 110,-48 64,-24" fill={mood.cornDark} />
          <line x1="26" y1="-12" x2="103" y2="-95" stroke={mood.cornRim} strokeWidth="2" opacity="0.9" />

          <polygon points="48,-2 152,-124 166,-116 74,4" fill={`url(#${idPrefix}-corn-lit)`} />
          <polygon points="152,-124 166,-116 146,-46 76,6" fill={`url(#${idPrefix}-corn-dark)`} />
          <line x1="50" y1="-4" x2="152" y2="-123" stroke={mood.cornRim} strokeWidth="2.4" opacity="0.94" />

          <polygon points="-12,-34 118,-78 134,-34 20,2" fill={`url(#${idPrefix}-corn-mid)`} />
          <polygon points="20,2 134,-34 114,4 16,12" fill={mood.cornDark} />

          {/* Dark shadowed mouth opening */}
          <polygon points="-122,-42 -28,-66 28,-42 18,6 -112,8" fill="#0F1115" />

          {/* Hero left-cantilevered razor wings */}
          <polygon points="-164,-126 -144,-118 -24,-64 -52,-46" fill={`url(#${idPrefix}-corn-lit)`} />
          <polygon points="-164,-126 -52,-46 -64,-34 -158,-98" fill={mood.cornDark} />
          <line x1="-163" y1="-125" x2="-24" y2="-64" stroke={mood.cornRim} strokeWidth="2.4" opacity="0.95" />

          <polygon points="-132,-88 -12,-38 -26,-24 -128,-66" fill={`url(#${idPrefix}-corn-lit)`} />
          <polygon points="-132,-88 -128,-66 -122,-42 -26,-24" fill="#1C1F24" />

          {/* Central faceted armor crown */}
          <polygon points="-46,-96 42,-58 62,4 -18,10 -58,-34" fill={`url(#${idPrefix}-corn-lit)`} />
          <polygon points="-58,-34 -18,10 18,8 -28,-46" fill={mood.cornDark} />
          <polygon points="-46,-96 42,-58 18,-36 -58,-58" fill={mood.cornRim} opacity="0.88" />

          <polygon points="-118,-14 -4,-18 18,10 -96,12" fill={`url(#${idPrefix}-corn-mid)`} />
          <polygon points="18,10 62,4 148,-42 126,12 42,16" fill={`url(#${idPrefix}-corn-mid)`} />
          <polygon points="18,10 42,16 126,12 88,4" fill={mood.cornDark} />
        </g>
      </g>
    </g>
  );
};

export { ClockTributePovForeground } from "./ClockTributePedestal";
