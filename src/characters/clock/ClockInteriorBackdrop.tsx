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

interface ClockInteriorBackdropProps {
  idPrefix: string;
  mood: ClockMoodPalette;
  hazardMode: ClockHazardMode;
  clockHour: number;
  useLiveHdriSky: boolean;
  backgroundLayers: ClockBackgroundLayers;
  enabledObjects?: Partial<Record<ClockExtraObjectId, boolean>>;
  animate: boolean;
  onSelectLandmark?: (id: ClockLandmarkId) => void;
}

const DOOR_PALMS: Array<{ x: number; y: number; s: number; lean: number; lit?: boolean }> = [
  { x: 158, y: 214, s: 0.52, lean: 7 },
  { x: 194, y: 209, s: 0.48, lean: -6, lit: true },
  { x: 232, y: 206, s: 0.46, lean: 6 },
  { x: 270, y: 204, s: 0.44, lean: -5, lit: true },
  { x: 310, y: 203, s: 0.42, lean: 5 },
  { x: 378, y: 203, s: 0.44, lean: -6, lit: true },
  { x: 418, y: 205, s: 0.46, lean: 7, lit: true },
  { x: 458, y: 208, s: 0.48, lean: -7, lit: true },
  { x: 498, y: 212, s: 0.52, lean: 8, lit: true },
  { x: 534, y: 216, s: 0.56, lean: -8, lit: true },
];

const OUTWARD_PEDESTALS: Array<{ x: number; y: number; rx: number; ry: number }> = [
  { x: 206, y: 244, rx: 10, ry: 3.1 },
  { x: 266, y: 238, rx: 9.5, ry: 3.0 },
  { x: 343, y: 236, rx: 9.5, ry: 3.0 },
  { x: 420, y: 238, rx: 9.5, ry: 3.0 },
  { x: 480, y: 244, rx: 10, ry: 3.1 },
];

function mkClick(id: ClockLandmarkId, cb?: (id: ClockLandmarkId) => void) {
  return cb ? { className: "cursor-pointer", onClick: () => cb(id) } : {};
}

/**
 * Exterior vista seen from INSIDE the central brutalist Cornucopia chamber,
 * looking straight out across the radiating basalt spokes, tribute pedestals,
 * saltwater lagoon, terracotta beach, tropical palm canopy, and sky dome.
 */
export const ClockInteriorBackdrop: React.FC<ClockInteriorBackdropProps> = ({
  idPrefix,
  mood,
  hazardMode,
  clockHour,
  useLiveHdriSky,
  backgroundLayers,
  enabledObjects,
  animate,
  onSelectLandmark,
}) => {
  const showForcefield = enabledObjects?.clock_forcefield !== false;
  const showTree = enabledObjects?.clock_lightning_tree !== false;
  const showPedestals = enabledObjects?.clock_tribute_pedestals !== false;

  const sectorRatio = ((clockHour - 1) % 12) / 11;
  const wedgeCx = 190 + sectorRatio * 306;

  return (
    <g>
      {/* Sky fallback behind the open Cornucopia doorway & skylight slits */}
      {!useLiveHdriSky && (
        <rect width="686" height="386" fill={`url(#${idPrefix}-sky)`} />
      )}

      {/* Bright directional sun / storm corona gleaming through the opening */}
      <circle
        cx={mood.id === "storm" ? 390 : 444}
        cy={mood.id === "storm" ? 116 : 124}
        r={mood.id === "storm" ? 96 : 112}
        fill={`url(#${idPrefix}-sun)`}
        opacity={useLiveHdriSky ? 0.34 : 0.88}
      />

      {/* Overhead Shimmering Forcefield Hex Dome seen through doorway */}
      {showForcefield && (
        <g {...mkClick("clock_forcefield", onSelectLandmark)}>
          <path
            d="M110,218 Q343,10 576,218 L576,0 L110,0 Z"
            fill={`url(#${idPrefix}-hex)`}
            opacity={mood.id === "storm" ? 0.65 : 0.28}
            className={animate ? "anim-glow" : undefined}
          />
          <path
            d="M126,204 Q343,32 560,204"
            fill="none"
            stroke={mood.cornRim}
            strokeWidth={mood.id === "storm" ? 2 : 1.1}
            opacity={mood.id === "storm" ? 0.62 : 0.26}
          />
        </g>
      )}

      {/* Far Misty Tropical Jungle Mountains framing the lagoon rim */}
      <g opacity={mood.isDaylight ? 0.82 : 0.72}>
        <path
          d="M90,210 Q168,158 248,182 Q336,144 422,178 Q508,150 596,206 L596,236 L90,236 Z"
          fill={mood.farRidge}
        />
        <path
          d="M90,218 Q186,180 278,196 Q368,170 462,194 Q536,178 596,214 L596,240 L90,240 Z"
          fill={mood.midJungle}
        />
      </g>

      {/* Valley Mist Layer */}
      {backgroundLayers.mist && (
        <rect
          x="100"
          y="152"
          width="486"
          height="78"
          fill={`url(#${idPrefix}-haze)`}
          filter={`url(#${idPrefix}-soft)`}
          className={animate ? "anim-smoke" : undefined}
        />
      )}

      {/* 12 O'Clock Lightning Tree silhouetted on the distant jungle crest */}
      {showTree && (
        <g transform="translate(418, 174)" {...mkClick("clock_lightning_tree", onSelectLandmark)}>
          {(mood.id === "storm" || hazardMode === "lightning") && (
            <circle
              cx="0"
              cy="-18"
              r="24"
              fill={`url(#${idPrefix}-hazard-glow)`}
              opacity={mood.id === "storm" ? 0.88 : 0.36}
              className={animate ? "anim-glow" : undefined}
            />
          )}
          <path d="M-2.6,12 L-1.6,-12 L-0.7,-32 L1.3,-32 L2,-12 L3,12 Z" fill={mood.rockDark} />
          <path
            d="M0,-24 L-11,-36 M-1,-18 L-14,-22 M1,-25 L12,-38 M1,-17 L15,-21 M0,-30 L-3,-46 M1,-29 L5,-44"
            fill="none"
            stroke={mood.rockDark}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Curved Dense Tropical Palm Canopy across the far Lagoon Rim */}
      {backgroundLayers.jungle && (
        <g {...mkClick("clock_jungle", onSelectLandmark)}>
          <path
            d="M100,224 Q166,192 232,202 Q302,184 374,200 Q448,184 516,204 Q560,192 596,222 L596,240 L100,240 Z"
            fill={mood.jungleDark}
          />
          {DOOR_PALMS.map((p, idx) => (
            <g key={idx} transform={`translate(${p.x}, ${p.y}) scale(${p.s})`}>
              <path
                d={`M0,0 Q${p.lean * 0.5},-18 ${p.lean},-34`}
                fill="none"
                stroke={mood.palmTrunk}
                strokeWidth="3.8"
                strokeLinecap="round"
              />
              <g transform={`translate(${p.lean}, -34)`}>
                <path d="M0,0 Q-16,-10 -26,2 Q-12,-2 0,0" fill={mood.jungleDark} />
                <path d="M0,0 Q-17,-16 -27,-8 Q-13,-7 0,0" fill={p.lit ? mood.jungleLit : mood.midJungle} />
                <path d="M0,0 Q8,-19 18,-21 Q8,-10 0,0" fill={mood.jungleLit} />
                <path d="M0,0 Q18,-12 28,-4 Q14,-5 0,0" fill={p.lit ? mood.jungleLit : mood.midJungle} />
              </g>
            </g>
          ))}
        </g>
      )}

      {/* Far Terracotta Beach Shoreline */}
      <path
        d="M100,224 Q224,210 343,210 Q462,210 596,224 L596,242 L100,242 Z"
        fill={`url(#${idPrefix}-beach)`}
      />

      {/* Sweeping Saltwater Lagoon seen directly outside the Cornucopia doorway */}
      <g {...mkClick("clock_lagoon", onSelectLandmark)}>
        <path
          d="M90,230 Q220,216 343,216 Q466,216 596,230 L596,310 L90,310 Z"
          fill={`url(#${idPrefix}-lagoon)`}
        />
        {/* Far white crashing shoreline surf */}
        <path
          d="M112,228 Q224,216 343,216 Q462,216 574,228"
          fill="none"
          stroke={mood.foam}
          strokeWidth="3.2"
          strokeDasharray="20 9 12 7"
          strokeLinecap="round"
          opacity="0.72"
          className={animate ? "anim-wave-crest" : undefined}
        />
        {/* Active hazard sector tint shimmering over lagoon */}
        <polygon
          points={`343,294 ${wedgeCx - 64},218 ${wedgeCx + 64},218`}
          fill={`url(#${idPrefix}-hazard-wedge)`}
          opacity="0.58"
          className={animate ? "anim-glow" : undefined}
        />
        {/* Shimmering lagoon ripples */}
        <g fill="none" stroke={mood.foam} strokeLinecap="round" opacity="0.3">
          <path d="M188,248 Q242,244 294,249" strokeWidth="1.2" />
          <path d="M392,248 Q446,244 498,249" strokeWidth="1.2" />
          <path d="M236,268 Q298,264 358,268" strokeWidth="1.6" />
          <path d="M372,268 Q432,264 486,268" strokeWidth="1.6" />
        </g>
      </g>

      {/* Dark Basalt Clock Spokes shooting outward straight from the Room Threshold! */}
      {backgroundLayers.spokes && (
        <g {...mkClick("clock_spokes", onSelectLandmark)}>
          {/* Center straight spoke stretching to far horizon */}
          <polygon points="331,298 339,217 347,217 355,298" fill={mood.spokeSide} />
          <polygon points="337,298 341,217 345,217 349,298" fill={mood.spokeTop} />
          {/* Left diagonal spoke */}
          <polygon points="296,298 168,224 176,222 314,298" fill={mood.spokeSide} />
          <polygon points="301,298 171,223 174,222 308,298" fill={mood.spokeTop} />
          {/* Right diagonal spoke */}
          <polygon points="390,298 518,224 510,222 372,298" fill={mood.spokeSide} />
          <polygon points="385,298 515,223 512,222 378,298" fill={mood.spokeTop} />
        </g>
      )}

      {/* Tribute Launch Pedestals dotting the saltwater ring outside */}
      {showPedestals && (
        <g {...mkClick("clock_tribute_pedestals", onSelectLandmark)}>
          {OUTWARD_PEDESTALS.map((p, i) => (
            <g key={i} transform={`translate(${p.x}, ${p.y})`}>
              <ellipse cx="0" cy="2" rx={p.rx + 2.5} ry={p.ry + 1.2} fill={mood.foam} opacity="0.34" />
              <ellipse cx="0" cy="0.8" rx={p.rx} ry={p.ry} fill={mood.spokeSide} />
              <ellipse cx="0" cy="-0.4" rx={p.rx * 0.85} ry={p.ry * 0.78} fill={mood.cornMid} />
            </g>
          ))}
        </g>
      )}

      {/* Volcanic Basalt Threshold Shore directly outside the Cornucopia mouth */}
      <path
        d="M116,304 Q226,282 343,282 Q460,282 570,304 L570,386 L116,386 Z"
        fill={mood.rockDark}
      />
      <path
        d="M136,296 Q240,282 343,283 Q446,282 550,296"
        fill="none"
        stroke={mood.rockLit}
        strokeWidth="1.8"
        opacity="0.72"
      />
    </g>
  );
};
