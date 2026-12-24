import React from "react";
import { type Shot1FrameState } from "../../logic/haymitchShot1State";

interface SubABackdropProps {
  idPrefix: string;
  frame: Shot1FrameState;
  showBatMutts: boolean;
  animate: boolean;
}

const ARCH_RINGS = [
  { x: 0, w: 686, yTop: 0, h: 386, strokeW: 24, opacity: 0.96, label: "outer" },
  { x: 58, w: 570, yTop: 24, h: 326, strokeW: 16, opacity: 0.9, label: "ring-1" },
  { x: 118, w: 450, yTop: 48, h: 274, strokeW: 12, opacity: 0.84, label: "ring-2" },
  { x: 176, w: 334, yTop: 72, h: 222, strokeW: 9, opacity: 0.78, label: "ring-3" },
  { x: 228, w: 230, yTop: 96, h: 174, strokeW: 7, opacity: 0.7, label: "ring-4" },
];

const BULBS = [
  { x: 118, y: 42, len: 30, swingMul: 1.0, key: "left" as const },
  { x: 306, y: 18, len: 26, swingMul: 1.25, key: "mid" as const },
  { x: 526, y: 48, len: 34, swingMul: 0.9, key: "right" as const },
];

/**
 * Layer 4 — Dark riveted concrete Sub-A tunnel arches, crumbling rebar cracks,
 * stenciled Capitol sector signage, far service catwalk & emergency hatch,
 * flickering caged overhead bulbs with volumetric light cones, and startled bat mutts.
 */
export const SubABackdrop: React.FC<SubABackdropProps> = ({
  idPrefix,
  frame,
  showBatMutts,
  animate,
}) => {
  const getFlicker = (key: "left" | "mid" | "right") =>
    key === "left"
      ? frame.bulbFlickerLeft
      : key === "mid"
        ? frame.bulbFlickerMid
        : frame.bulbFlickerRight;

  return (
    <g>
      {/* Deep vaulted tunnel backdrop */}
      <rect width="686" height="386" fill={`url(#${idPrefix}-vault-bg)`} />
      <rect width="686" height="386" fill={`url(#${idPrefix}-tex-concrete)`} />

      {/* Warm fiery blast glow cast onto concrete walls */}
      <rect width="686" height="386" fill={`url(#${idPrefix}-blast-wash)`} />

      {/* Far perspective vanishing bulkhead wall & glowing recessed emergency hatch */}
      <g>
        <path
          d="M228,270 L228,162 Q343,84 458,162 L458,270 Z"
          fill="#101521"
          stroke="#2C384D"
          strokeWidth="2.5"
        />
        {/* Recessed bulkhead door with round submarine lock wheel */}
        <rect x="292" y="168" width="66" height="98" rx="4" fill="#141B29" stroke="#4D5E78" strokeWidth="2" />
        <rect x="298" y="175" width="54" height="84" rx="2" fill="#0B0F18" />
        <rect x="307" y="185" width="36" height="16" rx="2" fill="#42221A" />
        <rect
          x="307"
          y="185"
          width="36"
          height="16"
          rx="2"
          fill="#FF812E"
          opacity={(0.22 + frame.blastFlash * 0.45).toFixed(2)}
        />
        <line x1="314" y1="185" x2="314" y2="201" stroke="#1E1412" strokeWidth="1.6" />
        <line x1="325" y1="185" x2="325" y2="201" stroke="#1E1412" strokeWidth="1.6" />
        <line x1="336" y1="185" x2="336" y2="201" stroke="#1E1412" strokeWidth="1.6" />
        {/* Door wheel */}
        <circle cx="337" cy="224" r="7.5" fill="none" stroke="#855E44" strokeWidth="2" />
        <line x1="330" y1="224" x2="344" y2="224" stroke="#855E44" strokeWidth="1.4" />
        <line x1="337" y1="217" x2="337" y2="231" stroke="#855E44" strokeWidth="1.4" />
        {/* Red tunnel emergency exit beacon above hatch */}
        <rect
          x="308"
          y="151"
          width="34"
          height="9"
          rx="2"
          fill={frame.tick % 4 < 2 ? "#FF5244" : "#8E2822"}
          opacity="0.92"
        />
        <text
          x="325"
          y="158"
          textAnchor="middle"
          fill="#FFE8E2"
          fontSize="5.4"
          fontWeight="800"
          fontFamily="'JetBrains Mono', monospace"
          letterSpacing="0.8"
        >
          SUB-A
        </text>
      </g>

      {/* Perspective receding side concrete wall slabs & moisture stains */}
      <g opacity="0.88">
        <polygon points="0,0 228,162 228,270 0,342" fill="#182131" />
        <polygon points="0,0 228,162 228,270 0,342" fill={`url(#${idPrefix}-tex-concrete)`} />
        <polygon points="686,0 458,162 458,270 686,342" fill="#211F2D" />
        <polygon points="686,0 458,162 458,270 686,342" fill={`url(#${idPrefix}-tex-concrete)`} />

        {/* Vertical water seepage streaks & damp grime on left concrete wall */}
        <path d="M54,116 L54,284 M82,134 L82,296 M148,158 L148,272 M192,166 L192,258" stroke="#0C131F" strokeWidth="3.2" opacity="0.52" />
        <path d="M56,120 L56,246 M149,162 L149,238" stroke="#4D8CA8" strokeWidth="1" opacity="0.22" />

        {/* Cracked concrete spalling exposing bent rusted rebar (left wall) */}
        <g transform="translate(88, 186)">
          <polygon points="0,0 26,-6 34,12 18,22 -6,16" fill="#0E131D" />
          <line x1="2" y1="5" x2="29" y2="2" stroke="#6E3B28" strokeWidth="1.3" />
          <line x1="0" y1="12" x2="27" y2="11" stroke="#5A3022" strokeWidth="1.3" />
          <line x1="12" y1="-2" x2="10" y2="18" stroke="#7A422B" strokeWidth="1.1" />
        </g>

        {/* Faded yellow/black Capitol hazard dado band running along both perspective walls */}
        <polygon points="0,286 228,248 228,257 0,298" fill={`url(#${idPrefix}-hazard)`} opacity="0.62" />
        <polygon points="686,286 458,248 458,257 686,298" fill={`url(#${idPrefix}-hazard)`} opacity="0.58" />

        {/* Stenciled Capitol industrial tunnel typography on left perspective wall */}
        <g transform="translate(46, 206) skewY(-8)">
          <text
            x="0"
            y="0"
            fill="#9BAAC2"
            opacity="0.48"
            fontSize="11"
            fontWeight="800"
            fontFamily="'JetBrains Mono', monospace"
            letterSpacing="1.2"
          >
            SECTOR 50-H
          </text>
          <text
            x="0"
            y="12"
            fill="#E3A43B"
            opacity="0.56"
            fontSize="6.6"
            fontWeight="700"
            fontFamily="'JetBrains Mono', monospace"
            letterSpacing="0.9"
          >
            HYDRO MAIN · 4800 PSI
          </text>
          <text
            x="0"
            y="22"
            fill="#C76944"
            opacity="0.52"
            fontSize="5.8"
            fontWeight="700"
            fontFamily="'JetBrains Mono', monospace"
            letterSpacing="0.7"
          >
            AUTHORIZED PERSONNEL
          </text>
        </g>

        {/* Right wall auxiliary pressure stencil */}
        <g transform="translate(556, 192) skewY(8)">
          <text
            x="0"
            y="0"
            fill="#FFCB8F"
            opacity="0.45"
            fontSize="9.5"
            fontWeight="800"
            fontFamily="'JetBrains Mono', monospace"
            letterSpacing="1"
          >
            TANK-04
          </text>
          <text
            x="0"
            y="11"
            fill="#E07C3A"
            opacity="0.46"
            fontSize="5.8"
            fontWeight="700"
            fontFamily="'JetBrains Mono', monospace"
          >
            ARENA FEED LINE
          </text>
        </g>
      </g>

      {/* Recessed perspective steel I-beam cross-arches with rivet studs & gussets */}
      {ARCH_RINGS.map((ring, idx) => {
        const leftX = ring.x;
        const rightX = ring.x + ring.w;
        const archPeakY = ring.yTop - (idx === 0 ? 18 : 6);
        const sideY = ring.yTop + ring.h * 0.44;
        const baseY = ring.yTop + ring.h;
        const d = `M${leftX},${baseY} L${leftX},${sideY} Q${343},${archPeakY} ${rightX},${sideY} L${rightX},${baseY}`;
        return (
          <g key={ring.label} opacity={ring.opacity}>
            {/* Shadow offset under arch */}
            <path
              d={d}
              fill="none"
              stroke="#070A10"
              strokeWidth={ring.strokeW + 5}
              opacity="0.55"
            />
            {/* Main concrete/steel rib */}
            <path
              d={d}
              fill="none"
              stroke={`url(#${idPrefix}-arch-face)`}
              strokeWidth={ring.strokeW}
            />
            {/* Inner fiery orange bounce rim along arch edge */}
            <path
              d={d}
              fill="none"
              stroke={idx % 2 === 0 ? "#F28B3B" : "#6FA0C4"}
              strokeWidth={idx === 0 ? 2 : 1.2}
              opacity={idx >= 2 ? 0.34 : 0.24}
            />
            {/* Bolted steel gusset brackets on arch haunches */}
            <rect
              x={leftX - 3}
              y={sideY - 8}
              width={Math.max(8, ring.strokeW * 0.72)}
              height={Math.max(12, ring.strokeW * 1.1)}
              fill="#273247"
              stroke="#0D111A"
              strokeWidth="1"
            />
            <rect
              x={rightX - Math.max(5, ring.strokeW * 0.45)}
              y={sideY - 8}
              width={Math.max(8, ring.strokeW * 0.72)}
              height={Math.max(12, ring.strokeW * 1.1)}
              fill="#2F2933"
              stroke="#0D111A"
              strokeWidth="1"
            />
            {/* Rivet dots */}
            <circle cx={leftX + 3} cy={sideY} r="1.4" fill="#9BB0C9" opacity="0.6" />
            <circle cx={rightX - 3} cy={sideY} r="1.4" fill="#E8A26B" opacity="0.58" />
          </g>
        );
      })}

      {/* Overhead steel ceiling conduit spine & heavy cable tray */}
      <g>
        <path d="M294,0 L318,128 M392,0 L368,128" stroke="#1E2738" strokeWidth="6" />
        <path d="M296,0 L320,128 M390,0 L366,128" stroke="#4D6078" strokeWidth="1.2" opacity="0.62" />
        {/* Perforated steel catwalk grating running beneath upper left arch */}
        <polygon points="0,122 184,184 184,194 0,142" fill="#182230" stroke="#3E5069" strokeWidth="1.2" />
        <polygon points="0,122 184,184 184,194 0,142" fill={`url(#${idPrefix}-grate)`} />
        {/* Catwalk safety railing */}
        <polyline points="0,98 184,166" fill="none" stroke="#5D708C" strokeWidth="1.6" />
        <line x1="48" y1="115" x2="48" y2="140" stroke="#3D4E66" strokeWidth="1.5" />
        <line x1="110" y1="138" x2="110" y2="162" stroke="#3D4E66" strokeWidth="1.5" />
        <line x1="168" y1="160" x2="168" y2="180" stroke="#3D4E66" strokeWidth="1.5" />
      </g>

      {/* Rear overhead pressurized header pipe + bolted valve wheel */}
      <g opacity="0.88">
        <path d="M0,74 L268,136 L440,136 L686,70" fill="none" stroke="#1D2636" strokeWidth="14" />
        <path d="M0,72 L268,134 L440,134 L686,68" fill="none" stroke="#4A5D75" strokeWidth="4.2" opacity="0.58" />
        {/* Pipe flanges */}
        {[128, 224, 384, 520].map((fx) => {
          const fy = fx < 268 ? 74 + (fx / 268) * 62 : fx < 440 ? 136 : 136 - ((fx - 440) / 246) * 66;
          return (
            <rect
              key={fx}
              x={fx - 3}
              y={fy - 10}
              width="6"
              height="20"
              rx="1.5"
              fill="#2B374A"
              stroke="#0B0E16"
              strokeWidth="1"
            />
          );
        })}
      </g>

      {/* Startled silhouette bat mutts scattering through upper tunnel rafters */}
      {showBatMutts && (
        <g fill="#0A0E17" opacity="0.84">
          {[
            { bx: 244, by: 96, s: 0.72, ph: 0 },
            { bx: 278, by: 78, s: 0.56, ph: 1 },
            { bx: 342, by: 108, s: 0.64, ph: 2 },
            { bx: 396, by: 84, s: 0.8, ph: 3 },
            { bx: 446, by: 112, s: 0.52, ph: 4 },
            { bx: 204, by: 128, s: 0.6, ph: 5 },
          ].map((bat, idx) => {
            const wingUp = (frame.tick + bat.ph) % 2 === 0;
            const driftX = animate ? Math.sin(frame.tick * 0.6 + idx * 1.4) * 14 - frame.tick * 0.6 : 0;
            const driftY = animate ? Math.cos(frame.tick * 0.7 + idx) * 8 - frame.tick * 0.45 : 0;
            const wingD = wingUp
              ? "M0,0 C-5,-9 -14,-11 -20,-4 C-13,-2 -8,2 -4,1 L0,5 L4,1 C8,2 13,-2 20,-4 C14,-11 5,-9 0,0 Z"
              : "M0,0 C-6,2 -14,6 -19,10 C-12,7 -7,5 -3,4 L0,6 L3,4 C7,5 12,7 19,10 C14,6 6,2 0,0 Z";
            return (
              <g
                key={idx}
                transform={`translate(${bat.bx + driftX}, ${bat.by + driftY}) scale(${bat.s})`}
              >
                <path d={wingD} />
                {/* Tiny glowing orange eye pinpricks */}
                <circle cx="-2" cy="0" r="0.9" fill="#FFAA4D" opacity="0.88" />
                <circle cx="2" cy="0" r="0.9" fill="#FFAA4D" opacity="0.88" />
              </g>
            );
          })}
        </g>
      )}

      {/* Flickering Caged Industrial Hanging Bulbs swinging in blast wave */}
      {BULBS.map((b) => {
        const flick = getFlicker(b.key);
        const swing = frame.cableSwingDeg * 0.65 * b.swingMul;
        return (
          <g key={b.key} transform={`translate(${b.x}, ${b.y}) rotate(${swing})`}>
            {/* Iron chain & ceiling mount */}
            <rect x="-5" y="-4" width="10" height="6" rx="1.5" fill="#232B3A" />
            <line x1="0" y1="2" x2="0" y2={b.len} stroke="#425066" strokeWidth="1.8" strokeDasharray="3 2" />
            {/* Volumetric light cone */}
            <polygon
              points={`-8,${b.len + 10} 8,${b.len + 10} 58,${b.len + 146} -58,${b.len + 146}`}
              fill={`url(#${idPrefix}-bulb-cone)`}
              opacity={flick}
              pointerEvents="none"
            />
            {/* Enamel industrial shade */}
            <path
              d={`M-13,${b.len + 8} Q0,${b.len - 2} 13,${b.len + 8} Z`}
              fill="#222C3B"
              stroke="#5D708A"
              strokeWidth="1"
            />
            {/* Glowing glass bulb + protective steel wire cage */}
            <circle
              cx="0"
              cy={b.len + 12}
              r="5.6"
              fill="#FFEAB0"
              opacity={Math.max(0.2, flick)}
              filter={`url(#${idPrefix}-bloom)`}
            />
            <ellipse
              cx="0"
              cy={b.len + 12.5}
              rx="6.6"
              ry="7.5"
              fill="none"
              stroke="#3B485C"
              strokeWidth="0.9"
            />
            <line x1="-6.4" y1={b.len + 12} x2="6.4" y2={b.len + 12} stroke="#3B485C" strokeWidth="0.8" />
          </g>
        );
      })}
    </g>
  );
};
