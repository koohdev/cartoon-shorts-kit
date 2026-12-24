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

interface ClockBackdropProps {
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

const PALM_BACK: Array<{ x: number; y: number; s: number; lean: number; lit?: boolean }> = [
  { x: 18, y: 244, s: 0.92, lean: 14 },
  { x: 54, y: 238, s: 0.78, lean: 8 },
  { x: 88, y: 232, s: 0.72, lean: -6 },
  { x: 124, y: 229, s: 0.8, lean: 11, lit: true },
  { x: 158, y: 226, s: 0.66, lean: -9 },
  { x: 194, y: 222, s: 0.74, lean: 6, lit: true },
  { x: 230, y: 220, s: 0.62, lean: -5 },
  { x: 266, y: 218, s: 0.56, lean: 7 },
  { x: 422, y: 218, s: 0.58, lean: -8, lit: true },
  { x: 462, y: 220, s: 0.68, lean: 9, lit: true },
  { x: 502, y: 224, s: 0.74, lean: -7, lit: true },
  { x: 538, y: 226, s: 0.82, lean: 12, lit: true },
  { x: 576, y: 230, s: 0.76, lean: -10, lit: true },
  { x: 616, y: 236, s: 0.88, lean: 8, lit: true },
  { x: 658, y: 242, s: 0.96, lean: -12, lit: true },
];

const LAGOON_CX = 343;
const LAGOON_CY = 292;
const LAGOON_RX = 318;
const LAGOON_RY = 76;

function PalmTree({
  x,
  y,
  s,
  lean,
  lit,
  mood,
}: {
  x: number;
  y: number;
  s: number;
  lean: number;
  lit?: boolean;
  mood: ClockMoodPalette;
}) {
  const crown = lit ? mood.jungleLit : mood.midJungle;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <path
        d={`M0,0 Q${lean * 0.55},-19 ${lean},-38`}
        fill="none"
        stroke={mood.palmTrunk}
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <g transform={`translate(${lean}, -38)`}>
        <path d="M0,0 Q-16,-10 -28,2 Q-14,-2 0,0" fill={mood.jungleDark} />
        <path d="M0,0 Q-18,-18 -30,-10 Q-15,-9 0,0" fill={crown} />
        <path d="M0,0 Q-6,-22 -14,-28 Q-4,-14 0,0" fill={mood.jungleLit} />
        <path d="M0,0 Q10,-22 20,-24 Q8,-12 0,0" fill={mood.jungleLit} />
        <path d="M0,0 Q18,-14 31,-6 Q16,-6 0,0" fill={crown} />
        <path d="M0,0 Q17,-4 26,8 Q12,0 0,0" fill={mood.jungleDark} />
      </g>
    </g>
  );
}

export const ClockBackdrop: React.FC<ClockBackdropProps> = ({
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

  const clickable = (id: ClockLandmarkId) =>
    onSelectLandmark
      ? {
          className: "cursor-pointer",
          onClick: () => onSelectLandmark(id),
        }
      : {};

  // Active clock hour wedge angle (12 at top = -90deg)
  const sectorStart = ((clockHour % 12) - 3) * (Math.PI / 6);
  const sectorEnd = sectorStart + Math.PI / 6;
  const sx1 = LAGOON_CX + Math.cos(sectorStart) * LAGOON_RX;
  const sy1 = LAGOON_CY + Math.sin(sectorStart) * LAGOON_RY;
  const sx2 = LAGOON_CX + Math.cos(sectorEnd) * LAGOON_RX;
  const sy2 = LAGOON_CY + Math.sin(sectorEnd) * LAGOON_RY;

  return (
    <g>
      {/* Layer 0: Sky fallback (transparent when HDRI sky canvas is active) */}
      {!useLiveHdriSky && (
        <rect width="686" height="386" fill={`url(#${idPrefix}-sky)`} />
      )}

      {/* Atmospheric Sun / Storm Halo */}
      <circle
        cx={mood.id === "storm" ? 392 : 512}
        cy={mood.id === "storm" ? 96 : 112}
        r={mood.id === "storm" ? 110 : 128}
        fill={`url(#${idPrefix}-sun)`}
        opacity={useLiveHdriSky ? 0.36 : 0.9}
      />

      {/* Shimmering Hex Forcefield Dome arcing overhead */}
      {showForcefield && (
        <g {...clickable("clock_forcefield")}>
          <path
            d="M-30,236 Q343,-56 716,236 L716,0 L-30,0 Z"
            fill={`url(#${idPrefix}-hex)`}
            opacity={mood.id === "storm" ? 0.62 : 0.28}
            className={animate ? "anim-glow" : undefined}
          />
          <path
            d="M-12,226 Q343,-22 698,226"
            fill="none"
            stroke={mood.cornRim}
            strokeWidth={mood.id === "storm" ? 2.2 : 1.2}
            opacity={mood.id === "storm" ? 0.6 : 0.26}
            filter={`url(#${idPrefix}-glow-sm)`}
          />
        </g>
      )}

      {/* Distant Misty Jungle Ridges (matches bottom Catching Fire screenshot) */}
      <g opacity={mood.isDaylight ? 0.78 : 0.68}>
        <path
          d="M0,214 Q68,162 138,188 Q210,144 282,182 Q348,154 416,178 Q492,138 566,174 Q628,152 686,184 L686,264 L0,264 Z"
          fill={mood.farRidge}
        />
        <path
          d="M0,234 Q52,196 116,210 Q186,172 262,208 Q340,188 424,204 Q504,168 584,202 Q642,186 686,208 L686,272 L0,272 Z"
          fill={mood.midJungle}
        />
      </g>

      {/* Atmospheric Jungle Valley Mist */}
      {backgroundLayers.mist && (
        <rect
          x="0"
          y="148"
          width="686"
          height="108"
          fill={`url(#${idPrefix}-haze)`}
          filter={`url(#${idPrefix}-soft)`}
          className={animate ? "anim-smoke" : undefined}
        />
      )}

      {/* Iconic 12 O'Clock Tall Lightning Tree crowning the far ridge */}
      {showTree && (
        <g
          transform="translate(468, 174)"
          {...clickable("clock_lightning_tree")}
        >
          {(mood.id === "storm" || hazardMode === "lightning") && (
            <circle
              cx="0"
              cy="-22"
              r="30"
              fill={`url(#${idPrefix}-hazard-glow)`}
              opacity={mood.id === "storm" ? 0.85 : 0.35}
              className={animate ? "anim-glow" : undefined}
            />
          )}
          <path
            d="M-3.5,14 L-2.2,-12 L-1,-38 L1.8,-38 L2.6,-12 L4,14 Z"
            fill={mood.rockDark}
          />
          <path
            d="M0,-28 L-14,-44 M-1,-22 L-18,-28 M1,-30 L16,-48 M1.5,-20 L19,-26 M0,-36 L-5,-58 M1,-35 L7,-56"
            fill="none"
            stroke={mood.rockDark}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle
            cx="-1"
            cy="-56"
            r="3"
            fill={mood.cornRim}
            opacity={hazardMode === "lightning" || mood.id === "storm" ? 0.82 : 0.16}
          />
        </g>
      )}

      {/* Dense Layered Tropical Palm Canopy wrapping the Arena Rim */}
      {backgroundLayers.jungle && (
        <g {...clickable("clock_jungle")}>
          {/* Rounded canopy base tufts */}
          <path
            d="M-10,256 Q22,208 58,224 Q94,196 132,218 Q170,192 214,214 Q264,196 312,214 Q366,198 418,216 Q468,194 518,216 Q568,194 616,218 Q656,200 698,238 L698,274 L-10,274 Z"
            fill={mood.jungleDark}
          />
          <path
            d="M-10,260 Q30,224 72,234 Q112,210 156,228 Q206,206 254,224 Q312,212 372,226 Q428,208 482,224 Q536,206 588,226 Q636,212 698,244 L698,278 L-10,278 Z"
            fill={mood.midJungle}
            opacity="0.82"
          />
          {PALM_BACK.map((p, idx) => (
            <PalmTree key={idx} {...p} mood={mood} />
          ))}
        </g>
      )}

      {/* Curved Terracotta-Reddish Volcanic Beach Rim (from overhead reference!) */}
      <path
        d="M-20,252 Q165,222 343,222 Q522,222 706,252 L706,386 L-20,386 Z"
        fill={`url(#${idPrefix}-beach)`}
      />

      {/* Circular Perspective Saltwater Lagoon Basin */}
      <g {...clickable("clock_lagoon")}>
        <ellipse
          cx={LAGOON_CX}
          cy={LAGOON_CY}
          rx={LAGOON_RX}
          ry={LAGOON_RY + 22}
          fill={mood.beachSand}
          opacity="0.88"
        />
        <ellipse
          cx={LAGOON_CX}
          cy={LAGOON_CY}
          rx={LAGOON_RX}
          ry={LAGOON_RY}
          fill={`url(#${idPrefix}-lagoon)`}
        />
        {/* White crashing shoreline surf rim */}
        <path
          d={`M${LAGOON_CX - LAGOON_RX + 6},${LAGOON_CY - 8} A${LAGOON_RX},${LAGOON_RY} 0 0,1 ${LAGOON_CX + LAGOON_RX - 6},${LAGOON_CY - 8}`}
          fill="none"
          stroke={mood.foam}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeDasharray="24 10 12 8"
          opacity="0.72"
          className={animate ? "anim-wave-crest" : undefined}
        />
        {/* Subtle water shimmer arcs */}
        <g
          fill="none"
          stroke={mood.foam}
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.28"
        >
          <path d="M126,274 Q168,270 208,275" />
          <path d="M472,272 Q520,267 568,274" />
          <path d="M74,312 Q122,306 164,312" />
          <path d="M518,314 Q572,308 622,315" />
          <path d="M192,344 Q248,339 298,345" />
        </g>

        {/* Active Hazard Sector Wedge matching selected Clock Hour */}
        <path
          d={`M${LAGOON_CX},${LAGOON_CY} L${sx1.toFixed(1)},${sy1.toFixed(1)} A${LAGOON_RX},${LAGOON_RY} 0 0,1 ${sx2.toFixed(1)},${sy2.toFixed(1)} Z`}
          fill={`url(#${idPrefix}-hazard-wedge)`}
          className={animate ? "anim-glow" : undefined}
        />
      </g>

      {/* 12 Radiating Dark Basalt Clock Spokes */}
      {backgroundLayers.spokes && (
        <g {...clickable("clock_spokes")}>
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i - 3) * (Math.PI / 6);
            const ex = LAGOON_CX + Math.cos(angle) * LAGOON_RX;
            const ey = LAGOON_CY + Math.sin(angle) * LAGOON_RY;
            return (
              <g key={i}>
                <line
                  x1={LAGOON_CX}
                  y1={LAGOON_CY}
                  x2={ex}
                  y2={ey}
                  stroke={mood.spokeSide}
                  strokeWidth={i % 6 === 0 ? 9 : 6.2}
                  strokeLinecap="round"
                  opacity="0.92"
                />
                <line
                  x1={LAGOON_CX}
                  y1={LAGOON_CY - 1.4}
                  x2={ex}
                  y2={ey - 1.4}
                  stroke={mood.spokeTop}
                  strokeWidth={i % 6 === 0 ? 4.4 : 2.8}
                  strokeLinecap="round"
                  opacity="0.86"
                />
              </g>
            );
          })}
        </g>
      )}

      {/* 24 Floating Circular Stone Tribute Pedestals (2 per sector) */}
      {showPedestals && (
        <g {...clickable("clock_tribute_pedestals")}>
          {Array.from({ length: 12 }).map((_, sector) => {
            return [0.32, 0.68].map((frac, sub) => {
              const angle = (sector + frac - 3) * (Math.PI / 6);
              const px = LAGOON_CX + Math.cos(angle) * (LAGOON_RX * 0.72);
              const py = LAGOON_CY + Math.sin(angle) * (LAGOON_RY * 0.76);
              const scale = 0.7 + ((py - 220) / 150) * 0.5;
              return (
                <g key={`${sector}-${sub}`} transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)}) scale(${scale.toFixed(2)})`}>
                  <ellipse cx="0" cy="2.2" rx="7.2" ry="2.6" fill={mood.foam} opacity="0.4" />
                  <ellipse cx="0" cy="0.6" rx="5.5" ry="2.1" fill={mood.spokeSide} />
                  <ellipse cx="0" cy="-0.6" rx="5" ry="1.8" fill={mood.cornMid} />
                </g>
              );
            });
          })}
        </g>
      )}

      {/* Foreground Deep Tropical Palm Fronds framing Bottom Left & Right Corners */}
      {backgroundLayers.jungle && (
        <g pointerEvents="none" opacity={mood.isDaylight ? 0.9 : 0.95}>
          <path
            d="M-14,324 Q28,284 74,296 Q30,308 8,334 Z"
            fill={mood.jungleDark}
          />
          <path
            d="M-18,354 Q34,322 86,338 Q38,348 6,368 Z"
            fill={mood.midJungle}
          />
          <path
            d="M700,320 Q652,282 606,294 Q654,306 678,334 Z"
            fill={mood.jungleDark}
          />
          <path
            d="M704,352 Q648,320 598,336 Q648,346 680,368 Z"
            fill={mood.midJungle}
          />
        </g>
      )}
    </g>
  );
};
