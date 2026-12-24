import React from "react";
import {
  type ClockBackgroundLayers,
  type ClockMoodPalette,
} from "../../logic/clockState";
import {
  type ClockExtraObjectId,
  type ClockLandmarkId,
} from "../../logic/clockLandmarks";

interface ClockAerialViewProps {
  idPrefix: string;
  mood: ClockMoodPalette;
  clockHour: number;
  backgroundLayers: ClockBackgroundLayers;
  enabledObjects?: Partial<Record<ClockExtraObjectId, boolean>>;
  animate: boolean;
  onSelectLandmark?: (id: ClockLandmarkId) => void;
}

const CX = 343;
const CY = 198;
const RX = 224;
const RY = 132;

// Deterministic dense canopy ring of lush tropical palms completely filling all edges
const CANOPY_PALMS: Array<{ x: number; y: number; r: number; lit: boolean; rot: number }> = (() => {
  const list: Array<{ x: number; y: number; r: number; lit: boolean; rot: number }> = [];
  let s = 1337;
  const rnd = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  // Dense inner collar wrapping tightly outside the shoreline
  for (let i = 0; i < 42; i++) {
    const a = (i / 42) * Math.PI * 2 + (rnd() - 0.5) * 0.08;
    const dist = 1.12 + rnd() * 0.14;
    const x = CX + Math.cos(a) * RX * dist;
    const y = CY + Math.sin(a) * RY * (dist + 0.08);
    list.push({ x, y, r: 16 + rnd() * 11, lit: Math.cos(a - 0.5) > -0.15, rot: rnd() * 360 });
  }
  // Mid canopy ring packing the entire 16:9 frame
  for (let i = 0; i < 58; i++) {
    const a = (i / 58) * Math.PI * 2 + (rnd() - 0.5) * 0.1;
    const dist = 1.28 + rnd() * 0.34;
    const x = CX + Math.cos(a) * RX * dist;
    const y = CY + Math.sin(a) * RY * (dist + 0.14);
    if (x < -30 || x > 716 || y < -30 || y > 416) continue;
    list.push({ x, y, r: 19 + rnd() * 13, lit: rnd() > 0.36, rot: rnd() * 360 });
  }
  // Corner filler clusters so zero bare canvas shows anywhere
  const corners = [
    [32, 24], [86, 18], [46, 76], [28, 356], [88, 366], [36, 308],
    [652, 24], [596, 18], [642, 82], [656, 354], [598, 368], [644, 306],
  ];
  corners.forEach(([x, y]) => {
    list.push({ x, y, r: 22 + rnd() * 10, lit: x > 343 || y < 180, rot: rnd() * 360 });
  });
  return list;
})();

export const ClockAerialView: React.FC<ClockAerialViewProps> = ({
  idPrefix,
  mood,
  clockHour,
  backgroundLayers,
  enabledObjects,
  animate,
  onSelectLandmark,
}) => {
  const showPedestals = enabledObjects?.clock_tribute_pedestals !== false;
  const showForcefield = enabledObjects?.clock_forcefield !== false;

  const clickable = (id: ClockLandmarkId) =>
    onSelectLandmark
      ? { className: "cursor-pointer", onClick: () => onSelectLandmark(id) }
      : {};

  // Active clock wedge (12 o'clock at top = -90 deg)
  const startA = ((clockHour % 12) - 3) * (Math.PI / 6);
  const endA = startA + Math.PI / 6;
  const wx1 = CX + Math.cos(startA) * RX;
  const wy1 = CY + Math.sin(startA) * RY;
  const wx2 = CX + Math.cos(endA) * RX;
  const wy2 = CY + Math.sin(endA) * RY;

  return (
    <g>
      {/* Full-bleed dark tropical jungle floor filling every corner */}
      <rect width="686" height="386" fill={mood.jungleDark} />

      {/* Soft sunlit upper-right jungle canopy radiance */}
      <ellipse
        cx="540"
        cy="60"
        rx="280"
        ry="180"
        fill={mood.sunGlow}
        opacity={mood.isDaylight ? 0.16 : 0.08}
      />

      {/* Terracotta-Reddish Volcanic Beach Rim around Lagoon */}
      <ellipse
        cx={CX}
        cy={CY}
        rx={RX + 22}
        ry={RY + 16}
        fill={mood.beachSand}
      />
      {/* Bright sunlit right beach arc matching overhead aerial screenshot */}
      <path
        d={`M${CX + 12},${CY - RY - 14} A${RX + 22},${RY + 16} 0 0,1 ${CX + 116},${CY + RY - 2} L${CX + 96},${CY + RY - 12} A${RX - 2},${RY - 2} 0 0,0 ${CX + 10},${CY - RY + 2} Z`}
        fill={mood.beachLit}
        opacity="0.9"
      />

      {/* Circular Saltwater Lagoon */}
      <g {...clickable("clock_lagoon")}>
        <ellipse
          cx={CX}
          cy={CY}
          rx={RX}
          ry={RY}
          fill={`url(#${idPrefix}-lagoon)`}
        />

        {/* Crashing white surf hugging the sunlit right & top-right shoreline */}
        <path
          d={`M${CX - 22},${CY - RY + 4} A${RX - 2},${RY - 2} 0 0,1 ${CX + 112},${CY + RY - 10}`}
          fill="none"
          stroke={mood.foam}
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeDasharray="34 10 18 8"
          opacity="0.72"
          className={animate ? "anim-wave-crest" : undefined}
        />
        <path
          d={`M${CX - 14},${CY - RY + 12} A${RX - 10},${RY - 10} 0 0,1 ${CX + 92},${CY + RY - 18}`}
          fill="none"
          stroke={mood.foam}
          strokeWidth="2.2"
          strokeDasharray="18 14"
          opacity="0.48"
        />

        {/* Water depth ripple rings */}
        <ellipse
          cx={CX}
          cy={CY}
          rx={RX * 0.68}
          ry={RY * 0.68}
          fill="none"
          stroke={mood.foam}
          strokeWidth="0.9"
          opacity="0.16"
        />
        <ellipse
          cx={CX}
          cy={CY}
          rx={RX * 0.36}
          ry={RY * 0.36}
          fill="none"
          stroke={mood.foam}
          strokeWidth="0.9"
          opacity="0.2"
        />

        {/* Active Hazard Sector Wedge */}
        <path
          d={`M${CX},${CY} L${wx1.toFixed(1)},${wy1.toFixed(1)} A${RX},${RY} 0 0,1 ${wx2.toFixed(1)},${wy2.toFixed(1)} Z`}
          fill={`url(#${idPrefix}-hazard-wedge)`}
          className={animate ? "anim-glow" : undefined}
        />
      </g>

      {/* 12 Radiating Dark Basalt Clock Spokes */}
      {backgroundLayers.spokes && (
        <g {...clickable("clock_spokes")}>
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i - 3) * (Math.PI / 6);
            const ex = CX + Math.cos(a) * (RX + 3);
            const ey = CY + Math.sin(a) * (RY + 3);
            return (
              <g key={i}>
                <line
                  x1={CX}
                  y1={CY}
                  x2={ex}
                  y2={ey}
                  stroke="#0C0F14"
                  strokeWidth="8.5"
                  opacity="0.4"
                  transform="translate(2, 3)"
                />
                <line
                  x1={CX}
                  y1={CY}
                  x2={ex}
                  y2={ey}
                  stroke={mood.spokeSide}
                  strokeWidth={i % 3 === 0 ? 7.2 : 5.8}
                />
                <line
                  x1={CX}
                  y1={CY}
                  x2={ex}
                  y2={ey}
                  stroke={mood.spokeTop}
                  strokeWidth={i % 3 === 0 ? 3.2 : 2.3}
                />
              </g>
            );
          })}
        </g>
      )}

      {/* 24 Floating Circular Stone Tribute Pedestals */}
      {showPedestals && (
        <g {...clickable("clock_tribute_pedestals")}>
          {Array.from({ length: 12 }).map((_, sector) =>
            [0.34, 0.66].map((frac, sub) => {
              const a = (sector + frac - 3) * (Math.PI / 6);
              const px = CX + Math.cos(a) * (RX * 0.68);
              const py = CY + Math.sin(a) * (RY * 0.68);
              return (
                <g key={`${sector}-${sub}`} transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)})`}>
                  <ellipse cx="0" cy="2" rx="6.2" ry="3.8" fill={mood.foam} opacity="0.34" />
                  <ellipse cx="0" cy="0" rx="4.4" ry="2.8" fill={mood.spokeSide} />
                  <ellipse cx="-0.4" cy="-0.8" rx="3.4" ry="2" fill={mood.cornLit} opacity="0.88" />
                </g>
              );
            })
          )}
        </g>
      )}

      {/* Center Volcanic Basalt Island + Overhead Brutalist Cornucopia Silhouette */}
      <g transform={`translate(${CX}, ${CY})`} {...clickable("clock_cornucopia")}>
        <ellipse cx="0" cy="2" rx="36" ry="22" fill={mood.foam} opacity="0.35" />
        <polygon
          points="-32,2 -24,-14 -4,-18 22,-15 34,-2 24,14 2,18 -20,15"
          fill={mood.rockDark}
        />
        <polygon
          points="-24,-1 14,-11 26,-1 12,11 -16,9"
          fill={mood.rockMid}
        />
        {/* Star-blade brutalist Cornucopia miniature */}
        <polygon points="-22,-6 4,-13 2,-2 -20,2" fill={mood.cornLit} />
        <polygon points="-20,2 2,-2 6,7 -14,10" fill={mood.cornDark} />
        <polygon points="0,-10 24,-16 8,2" fill={mood.cornLit} />
        <polygon points="4,-2 26,4 8,10" fill={mood.cornMid} />
        <polygon points="-8,-14 14,-20 2,-3" fill={mood.cornRim} />
      </g>

      {/* Subtle Forcefield Dome Hex Rim encircling Lagoon */}
      {showForcefield && (
        <ellipse
          cx={CX}
          cy={CY}
          rx={RX + 38}
          ry={RY + 28}
          fill="none"
          stroke={mood.cornRim}
          strokeWidth="1.4"
          strokeDasharray="10 12"
          opacity={mood.id === "storm" ? 0.65 : 0.24}
          {...clickable("clock_forcefield")}
        />
      )}

      {/* Dense Multi-Ring Tropical Palm Canopy enveloping the Arena */}
      {backgroundLayers.jungle && (
        <g {...clickable("clock_jungle")}>
          {CANOPY_PALMS.map((p, i) => (
            <g
              key={i}
              transform={`translate(${p.x.toFixed(1)}, ${p.y.toFixed(1)}) rotate(${p.rot.toFixed(0)})`}
            >
              <circle cx="2" cy="3" r={p.r * 0.92} fill="#0B1610" opacity="0.58" />
              <circle
                cx="0"
                cy="0"
                r={p.r * 0.86}
                fill={p.lit ? mood.midJungle : mood.jungleDark}
              />
              {/* 6 radiating star palm fronds */}
              {Array.from({ length: 6 }).map((_, f) => (
                <path
                  key={f}
                  d={`M0,0 Q${p.r * 0.48},${-p.r * 0.22} ${p.r * 1.08},0 Q${p.r * 0.48},${p.r * 0.2} 0,0`}
                  fill={f < 3 && p.lit ? mood.jungleLit : mood.midJungle}
                  opacity={f < 3 ? 0.92 : 0.72}
                  transform={`rotate(${f * 60})`}
                />
              ))}
              <circle cx="0" cy="0" r={p.r * 0.2} fill={mood.palmTrunk} opacity="0.7" />
            </g>
          ))}
        </g>
      )}

      {/* Soft mist veil across distant jungle corners */}
      {backgroundLayers.mist && (
        <rect
          width="686"
          height="112"
          fill={`url(#${idPrefix}-haze)`}
          opacity="0.45"
          pointerEvents="none"
        />
      )}
    </g>
  );
};
