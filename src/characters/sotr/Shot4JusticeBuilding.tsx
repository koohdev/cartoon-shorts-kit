import React from "react";
import { type Shot4FrameState } from "../../logic/sotrShot4State";

interface Shot4JusticeBuildingProps {
  idPrefix: string;
  frame: Shot4FrameState;
}

const ARCH_WINDOWS_UPPER = [208, 254, 300, 343, 386, 432, 478];
const ARCH_WINDOWS_LOWER = [208, 254, 432, 478];
const COLUMNS_X = [286, 314, 372, 400];

/**
 * Layer 4 & Layer 3 — Distant dark Appalachian ridges, mine headframe & weathered brick
 * District 12 Justice Building overlooking the receding brick reaping square.
 */
export const Shot4JusticeBuildingBack: React.FC<Shot4JusticeBuildingProps> = ({
  idPrefix,
  frame,
}) => (
  <g>
    <defs>
      {/* Weathered running-bond red-brown brick pattern */}
      <pattern id={`${idPrefix}-tex-brick`} width="16" height="10" patternUnits="userSpaceOnUse">
        <rect width="16" height="10" fill="#5D3A33" />
        <path d="M0,5 H16 M0,10 H16 M8,0 V5 M0,5 V10 M16,5 V10" stroke="#36201D" strokeWidth="0.9" opacity="0.7" />
        <rect x="1" y="1" width="6" height="3.2" fill="#6E443B" opacity="0.45" />
        <rect x="9" y="6" width="6" height="3.2" fill="#472B27" opacity="0.4" />
      </pattern>
      {/* Perspective square paving tiles */}
      <pattern id={`${idPrefix}-tex-plaza`} width="18" height="9" patternUnits="userSpaceOnUse">
        <rect width="18" height="9" fill="#4C3E3B" />
        <path d="M0,4.5 H18 M0,9 H18 M9,0 V4.5 M4.5,4.5 V9 M13.5,4.5 V9" stroke="#2B2221" strokeWidth="0.8" opacity="0.65" />
        <rect x="1" y="0.8" width="7" height="2.8" fill="#63524E" opacity="0.35" />
      </pattern>
      {/* Limestone facade gradient */}
      <linearGradient id={`${idPrefix}-stone`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#9A968F" />
        <stop offset="55%" stopColor="#726D67" />
        <stop offset="100%" stopColor="#46423E" />
      </linearGradient>
      {/* Arched window glass cool overcast + dim amber interior glow */}
      <linearGradient id={`${idPrefix}-win-glass`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2A3A4A" />
        <stop offset="58%" stopColor="#1B2632" />
        <stop offset="100%" stopColor="#5C4426" />
      </linearGradient>
      {/* Atmospheric overcast grey ridge fade (masks alpine blue rainbow glare!) */}
      <linearGradient id={`${idPrefix}-sky-veil`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#464E59" stopOpacity="0.82" />
        <stop offset="55%" stopColor="#646C78" stopOpacity="0.62" />
        <stop offset="100%" stopColor="#2A2D33" stopOpacity="0.28" />
      </linearGradient>
      {/* Subtle limestone grain speckle */}
      <pattern id={`${idPrefix}-stone-grain`} width="12" height="12" patternUnits="userSpaceOnUse">
        <rect width="12" height="12" fill="none" />
        <circle cx="2" cy="3" r="0.7" fill="#2A2622" opacity="0.22" />
        <circle cx="9" cy="8" r="0.8" fill="#FFFFFF" opacity="0.12" />
        <line x1="0" y1="6" x2="12" y2="6" stroke="#262320" strokeWidth="0.45" opacity="0.16" />
      </pattern>
    </defs>

    {/* Overcast grey Appalachian sky wash unifying HDRI lighting */}
    <rect width="686" height="256" fill={`url(#${idPrefix}-sky-veil)`} />

    {/* Distant rolling dark Appalachian mountain ridges */}
    <path
      d="M-40,192 Q64,118 168,148 Q268,94 378,136 Q486,92 592,134 Q656,112 732,146 L732,260 L-40,260 Z"
      fill="#38404B"
      opacity="0.78"
    />
    <path
      d="M-40,206 Q92,146 218,176 Q336,132 456,166 Q568,128 732,172 L732,268 L-40,268 Z"
      fill="#262C35"
      opacity="0.9"
    />

    {/* Distant District 12 mine headframe & twin coal smokestacks */}
    <g transform="translate(88, 134)" fill="#1F242C" opacity="0.82">
      <rect x="0" y="6" width="8" height="62" />
      <rect x="16" y="-8" width="9" height="76" />
      <polygon points="36,68 48,18 56,18 68,68 62,68 52,26 42,68" />
      <circle cx="52" cy="18" r="7" fill="none" stroke="#1F242C" strokeWidth="2.4" />
      <rect x="-8" y="54" width="88" height="18" />
      {/* Thin drifting distant chimney plume */}
      <path
        d={`M4,6 Q${12 + frame.cloudShift * 14},-12 ${42 + frame.cloudShift * 26},-18`}
        stroke="#6E7580"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
        opacity="0.34"
      />
      <path
        d={`M20,-8 Q${36 + frame.cloudShift * 18},-28 ${74 + frame.cloudShift * 34},-32`}
        stroke="#828994"
        strokeWidth="7.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.3"
      />
    </g>

    {/* Side true 2.5D District 12 brick & timber townhouses flanking the square */}
    <g>
      {[
        { x: -18, y: 184, w: 80, h: 86, tilt: -0.6, flip: false, lit: true, roof: "#262B34" },
        { x: 68, y: 196, w: 72, h: 74, tilt: 0.7, flip: false, lit: false, roof: "#382924" },
        { x: 546, y: 196, w: 72, h: 74, tilt: -0.6, flip: true, lit: true, roof: "#352824" },
        { x: 626, y: 182, w: 82, h: 88, tilt: 0.8, flip: true, lit: false, roof: "#252932" },
      ].map((h, idx) => {
        const dx = Math.round(h.w * 0.30);
        const dy = Math.round(-h.h * 0.14);
        const peakX = h.w * 0.5;
        const peakY = -h.h * 0.34;
        const eaveRX = h.w + 6;
        const eaveRY = 4;
        const chimX = h.w * 0.66;
        return (
          <g
            key={idx}
            transform={`translate(${h.x + (h.flip ? h.w : 0)}, ${h.y}) rotate(${h.tilt}) scale(${h.flip ? -1 : 1}, 1)`}
          >
            {/* Ground AO shadow */}
            <polygon points={`-4,${h.h + 2} ${h.w + dx + 6},${h.h + dy + 4} ${h.w + 2},${h.h + 7} -6,${h.h + 6}`} fill="#111014" opacity="0.46" />
            {/* 2.5D brick chimney rising behind roof slope */}
            <rect x={chimX} y={peakY - 11} width="11" height={h.h * 0.42} fill="#4D322B" stroke="#18100E" strokeWidth="1" />
            <polygon
              points={`${chimX + 11},${peakY - 11} ${chimX + 17},${peakY - 14.5} ${chimX + 17},${peakY + h.h * 0.3} ${chimX + 11},${peakY + h.h * 0.42 - 11}`}
              fill="#2A1A16"
              stroke="#140D0B"
              strokeWidth="0.9"
            />
            <polygon
              points={`${chimX - 1.5},${peakY - 11} ${chimX + 12.5},${peakY - 11} ${chimX + 18.5},${peakY - 15} ${chimX + 4.5},${peakY - 15}`}
              fill="#69463B"
              stroke="#160F0D"
              strokeWidth="0.8"
            />
            <rect x={chimX + 2.5} y={peakY - 19} width="6" height="4.5" rx="0.8" fill="#3B2922" stroke="#140E0C" strokeWidth="0.8" />
            {/* Receding darker 2.5D side wall facing the Justice Building */}
            <polygon
              points={`${h.w},0 ${h.w + dx},${dy} ${h.w + dx},${h.h + dy} ${h.w},${h.h}`}
              fill="#2B211F"
              stroke="#140F0E"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {Array.from({ length: Math.floor(h.h / 10) }).map((_, li) => (
              <line
                key={`sl-${li}`}
                x1={h.w}
                y1={li * 10 + 7}
                x2={h.w + dx}
                y2={li * 10 + 7 + dy}
                stroke="#140E0D"
                strokeWidth="0.7"
                opacity="0.58"
              />
            ))}
            {/* Side stone footing & shuttered perspective window */}
            <polygon
              points={`${h.w},${h.h - 9} ${h.w + dx},${h.h + dy - 9} ${h.w + dx},${h.h + dy} ${h.w},${h.h}`}
              fill="#3A383C"
              stroke="#161518"
              strokeWidth="0.8"
            />
            <polygon
              points={`${h.w + dx * 0.28},${h.h * 0.3 + dy * 0.28} ${h.w + dx * 0.72},${h.h * 0.3 + dy * 0.72} ${h.w + dx * 0.72},${h.h * 0.56 + dy * 0.72} ${h.w + dx * 0.28},${h.h * 0.56 + dy * 0.28}`}
              fill={h.lit ? "#825B2A" : "#1C222B"}
              stroke="#14100E"
              strokeWidth="0.9"
            />
            {/* Front gable brick facade (peak aligns strictly to peakY — zero sky gap!) */}
            <polygon
              points={`0,0 ${peakX},${peakY} ${h.w},0 ${h.w},${h.h} 0,${h.h}`}
              fill={`url(#${idPrefix}-tex-brick)`}
              stroke="#1A1211"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
            <polygon
              points={`0,0 ${peakX},${peakY} ${h.w},0 ${h.w},${h.h} 0,${h.h}`}
              fill="#1E181B"
              opacity="0.22"
            />
            {/* Corner trim & stone foundation strip */}
            <rect x="0" y="0" width="3.5" height={h.h} fill="#3F342F" opacity="0.8" />
            <rect x={h.w - 3.5} y="0" width="3.5" height={h.h} fill="#2C2320" opacity="0.85" />
            <rect x="0" y={h.h - 9} width={h.w} height="9" fill="#4C4946" stroke="#1E1B1A" strokeWidth="1" />
            {/* Attic louver vent */}
            <rect x={peakX - 6} y={peakY * 0.4} width="12" height="8" rx="0.8" fill="#1F1B1A" stroke="#120F0E" strokeWidth="0.8" />
            <line x1={peakX - 4.5} y1={peakY * 0.4 + 3} x2={peakX + 4.5} y2={peakY * 0.4 + 3} stroke="#594F48" strokeWidth="0.8" />
            <line x1={peakX - 4.5} y1={peakY * 0.4 + 5.5} x2={peakX + 4.5} y2={peakY * 0.4 + 5.5} stroke="#594F48" strokeWidth="0.8" />
            {/* 3D pitched corrugated/slate roof slope with perspective seam ribs */}
            <polygon
              points={`${peakX},${peakY} ${peakX + dx},${peakY + dy} ${h.w + dx + 6},${eaveRY + dy} ${eaveRX},${eaveRY}`}
              fill={h.roof}
              stroke="#121114"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {Array.from({ length: 6 }).map((_, ri) => {
              const t = (ri + 0.5) / 6;
              const rx1 = peakX + (eaveRX - peakX) * t;
              const ry1 = peakY + (eaveRY - peakY) * t;
              return (
                <line
                  key={`rb-${ri}`}
                  x1={rx1}
                  y1={ry1}
                  x2={rx1 + dx}
                  y2={ry1 + dy}
                  stroke="#120E0D"
                  strokeWidth="0.9"
                  opacity="0.52"
                />
              );
            })}
            {/* Left front overhang fascia & ridge cap sealing seam tightly */}
            <polygon
              points={`-7,4 ${peakX},${peakY} ${peakX + dx},${peakY + dy} ${peakX + dx - 4},${peakY + dy - 3.5} ${peakX},${peakY - 3.5} -8.5,0`}
              fill="#4A3832"
              stroke="#140E0C"
              strokeWidth="1.05"
              strokeLinejoin="round"
            />
            <polygon
              points={`-7,4 ${peakX},${peakY - 1} ${peakX + 3},${peakY + 3.5} -4.5,7.5`}
              fill="#221916"
              stroke="#120D0B"
              strokeWidth="0.95"
            />
            {/* Metal gutter downspout */}
            <rect x={h.w - 2.5} y="3" width="3.5" height={h.h - 4} fill="#363438" stroke="#141315" strokeWidth="0.7" />
            {/* Recessed multi-pane front window with curtains, glass reflection, lintel & sill */}
            <g transform={`translate(${h.w * 0.14}, ${h.h * 0.28})`}>
              <rect x="-2" y="-2" width="19" height="22" fill="#1C1614" stroke="#140F0E" strokeWidth="0.9" />
              <rect width="15" height="18" fill={h.lit ? "#D49B46" : "#253445"} stroke="#161210" strokeWidth="0.9" />
              {h.lit && <ellipse cx="7.5" cy="6" rx="6" ry="5" fill="#FFE8A6" opacity="0.58" />}
              <path d="M0,0 Q4,8 1,18 L0,18 Z" fill="#211615" opacity="0.45" />
              <path d="M15,0 Q11,8 14,18 L15,18 Z" fill="#211615" opacity="0.45" />
              <polygon points="2,0 5,0 1,18 -1,18" fill="#FFFFFF" opacity="0.22" />
              <line x1="7.5" y1="0" x2="7.5" y2="18" stroke="#241C16" strokeWidth="1.2" />
              <line x1="0" y1="9" x2="15" y2="9" stroke="#241C16" strokeWidth="1.2" />
              <rect x="-3" y="-4" width="21" height="2.8" fill="#70665E" stroke="#1B1715" strokeWidth="0.6" />
              <rect x="-3" y="18" width="21" height="3.2" rx="0.6" fill="#786F66" stroke="#1B1715" strokeWidth="0.7" />
            </g>
            {/* Recessed wooden plank door + 2.5D stone stoop step + awning */}
            <g transform={`translate(${h.w * 0.54}, ${h.h * 0.44})`}>
              <rect x="-1.5" y="-1.5" width="19" height={h.h * 0.56} fill="#1E1714" />
              <rect width="16" height={h.h * 0.52} fill="#3A2B22" stroke="#140E0C" strokeWidth="0.95" />
              <line x1="8" y1="0" x2="8" y2={h.h * 0.52} stroke="#1F1612" strokeWidth="0.7" />
              <circle cx="12.5" cy={h.h * 0.26} r="1.2" fill="#9E8758" />
              <polygon points={`-3,${h.h * 0.52} 19,${h.h * 0.52} 22,${h.h * 0.52 + 4.5} -5,${h.h * 0.52 + 4.5}`} fill="#5E564F" stroke="#1C1816" strokeWidth="0.8" />
              {idx % 2 === 0 && (
                <polygon points="-4,-2 20,-2 22,5 -6,5" fill="#4E2A36" stroke="#1C1014" strokeWidth="0.8" opacity="0.92" />
              )}
            </g>
          </g>
        );
      })}
    </g>

    {/* Receding Brick-Paved District 12 Reaping Square */}
    <g>
      <polygon points="-30,256 716,256 756,410 -70,410" fill={`url(#${idPrefix}-tex-plaza)`} />
      <polygon points="-30,256 716,256 756,410 -70,410" fill="#1C191B" opacity="0.28" />
      {/* Center cobblestone avenue & chalk reaping aisles leading to Justice Building steps */}
      <polygon points="312,256 374,256 456,410 230,410" fill="#5A4B47" opacity="0.45" />
      <g stroke="#B8B0A0" strokeWidth="1.2" opacity="0.34">
        <line x1="258" y1="262" x2="118" y2="404" strokeDasharray="6 5" />
        <line x1="428" y1="262" x2="568" y2="404" strokeDasharray="6 5" />
        <line x1="343" y1="262" x2="343" y2="404" strokeDasharray="4 6" />
      </g>
      {/* Low brick curb framing plaza edge */}
      <line x1="-30" y1="256" x2="716" y2="256" stroke="#241D1D" strokeWidth="2.4" />
    </g>

    {/* ==================== WEATHERED BRICK JUSTICE BUILDING ==================== */}
    <g>
      {/* Ground contact shadow */}
      <rect x="160" y="248" width="366" height="16" fill="#141114" opacity="0.48" />

      {/* 2.5D recessed darker perspective side return walls giving block volume */}
      <polygon points="176,124 158,134 158,248 176,254" fill="#331E1B" stroke="#180F0E" strokeWidth="1.4" />
      <polygon points="510,124 528,134 528,248 510,254" fill="#2B1816" stroke="#180F0E" strokeWidth="1.4" />

      {/* Main brick wing facade */}
      <rect
        x="176"
        y="124"
        width="334"
        height="130"
        fill={`url(#${idPrefix}-tex-brick)`}
        stroke="#211414"
        strokeWidth="2"
      />
      {/* Soots, water stains & weathered darkening under cornice */}
      <rect x="176" y="124" width="334" height="22" fill="#1E1414" opacity="0.42" />
      <rect x="176" y="228" width="334" height="26" fill="#211818" opacity="0.38" />

      {/* Limestone foundation & corner quoins */}
      <rect x="174" y="230" width="338" height="24" fill={`url(#${idPrefix}-stone)`} stroke="#2B2724" strokeWidth="1.2" />
      <rect x="174" y="230" width="338" height="24" fill={`url(#${idPrefix}-stone-grain)`} />
      {[128, 146, 164, 182, 200, 218].map((qy) => (
        <g key={qy} fill="#7B756D" stroke="#36322E" strokeWidth="0.7" opacity="0.82">
          <rect x="175" y={qy} width="12" height="10" />
          <rect x="499" y={qy} width="12" height="10" />
        </g>
      ))}

      {/* Upper pitched slate roof & clock cupola */}
      <polygon points="164,124 343,82 522,124" fill="#252830" stroke="#12141A" strokeWidth="1.8" />
      <polygon points="164,124 343,92 522,124" fill="#323742" opacity="0.65" />
      <g transform="translate(343, 86)">
        <rect x="-24" y="-22" width="48" height="24" fill={`url(#${idPrefix}-stone)`} stroke="#2B2724" strokeWidth="1.2" />
        <polygon points="-28,-22 0,-42 28,-22" fill="#20232B" stroke="#101218" strokeWidth="1.3" />
        <line x1="0" y1="-42" x2="0" y2="-56" stroke="#1F222A" strokeWidth="2" />
        <circle cx="0" cy="-10" r="6.5" fill="#E3D9C5" stroke="#3B332B" strokeWidth="1.4" />
        <line x1="0" y1="-10" x2="0" y2="-14.5" stroke="#1C1A19" strokeWidth="1.3" />
        <line x1="0" y1="-10" x2="3.5" y2="-9" stroke="#1C1A19" strokeWidth="1.2" />
      </g>

      {/* Limestone cornice & carved frieze */}
      <rect x="166" y="114" width="354" height="12" fill={`url(#${idPrefix}-stone)`} stroke="#262321" strokeWidth="1.4" />
      <rect x="172" y="126" width="342" height="8" fill="#5A554E" opacity="0.88" />

      {/* Detailed Arched Paned Windows (Upper Row + Lower Flanking Rows) */}
      {ARCH_WINDOWS_UPPER.map((wx, idx) => (
        <g key={`wu-${wx}`} transform={`translate(${wx}, 148)`}>
          <path
            d="M-12,32 L-12,2 A12,12 0 0,1 12,2 L12,32 Z"
            fill={`url(#${idPrefix}-win-glass)`}
            stroke="#8F887E"
            strokeWidth="2.2"
          />
          {/* Window mullions */}
          <line x1="0" y1="-10" x2="0" y2="32" stroke="#2D2926" strokeWidth="1.3" />
          <line x1="-12" y1="8" x2="12" y2="8" stroke="#2D2926" strokeWidth="1.2" />
          <line x1="-12" y1="20" x2="12" y2="20" stroke="#2D2926" strokeWidth="1.2" />
          {/* Warm overcast glint diagonal */}
          <line x1="-7" y1="-4" x2="-3" y2="12" stroke="#A6B9CC" strokeWidth="1.1" opacity={idx % 2 === 0 ? "0.4" : "0.24"} />
          <rect x="-15" y="32" width="30" height="4" fill="#8C867E" stroke="#36322E" strokeWidth="0.8" />
        </g>
      ))}
      {ARCH_WINDOWS_LOWER.map((wx) => (
        <g key={`wl-${wx}`} transform={`translate(${wx}, 198)`}>
          <path
            d="M-12,30 L-12,2 A12,12 0 0,1 12,2 L12,30 Z"
            fill={`url(#${idPrefix}-win-glass)`}
            stroke="#8F887E"
            strokeWidth="2.2"
          />
          <line x1="0" y1="-10" x2="0" y2="30" stroke="#2D2926" strokeWidth="1.3" />
          <line x1="-12" y1="10" x2="12" y2="10" stroke="#2D2926" strokeWidth="1.2" />
          <rect x="-15" y="30" width="30" height="4" fill="#8C867E" stroke="#36322E" strokeWidth="0.8" />
        </g>
      ))}

      {/* Central Grand Portico Pediment */}
      <polygon points="264,138 343,100 422,138" fill={`url(#${idPrefix}-stone)`} stroke="#262321" strokeWidth="1.8" />
      <polygon points="278,134 343,106 408,134" fill="#5D5952" stroke="#3A3632" strokeWidth="1" />
      {/* Etched DISTRICT 12 emblem */}
      <rect x="274" y="138" width="138" height="16" fill="#7E7971" stroke="#2E2A27" strokeWidth="1.2" />
      <text
        x="343"
        y="149.5"
        textAnchor="middle"
        fill="#241F1C"
        fontSize="8.2"
        fontWeight="800"
        letterSpacing="2.2"
        fontFamily="'Plus Jakarta Sans', sans-serif"
      >
        DISTRICT 12
      </text>

      {/* Recessed dark grand entryway doors */}
      <rect x="304" y="176" width="78" height="72" fill="#1C191A" stroke="#2B2624" strokeWidth="1.4" />
      <rect x="322" y="196" width="42" height="52" fill="#2A1F1A" stroke="#52463E" strokeWidth="1.2" />
      <line x1="343" y1="196" x2="343" y2="248" stroke="#181210" strokeWidth="1.5" />
      <circle cx="337" cy="224" r="1.4" fill="#D4A644" />
      <circle cx="349" cy="224" r="1.4" fill="#D4A644" />

      {/* Fluted stone portico columns */}
      {COLUMNS_X.map((cx) => (
        <g key={cx}>
          <rect x={cx - 8} y="154" width="16" height="84" fill={`url(#${idPrefix}-stone)`} stroke="#2B2623" strokeWidth="1.1" />
          <line x1={cx - 3.5} y1="158" x2={cx - 3.5} y2="234" stroke="#4D4842" strokeWidth="0.9" opacity="0.55" />
          <line x1={cx + 3.5} y1="158" x2={cx + 3.5} y2="234" stroke="#B5B0A8" strokeWidth="0.9" opacity="0.45" />
          <rect x={cx - 11} y="152" width="22" height="6" rx="1" fill="#8C867E" stroke="#2E2A26" strokeWidth="0.9" />
          <rect x={cx - 11} y="236" width="22" height="6" rx="1" fill="#767068" stroke="#2E2A26" strokeWidth="0.9" />
        </g>
      ))}

      {/* Grand stone reaping stage steps descending into the square */}
      {[0, 1, 2, 3].map((step) => (
        <rect
          key={step}
          x={268 - step * 8}
          y={242 + step * 5}
          width={150 + step * 16}
          height="5.5"
          fill={step % 2 === 0 ? "#857F77" : "#6B665F"}
          stroke="#2E2A26"
          strokeWidth="0.8"
        />
      ))}

      {/* Warm muted brass sconces flanking entrance */}
      {[298, 388].map((sx) => (
        <g key={sx} transform={`translate(${sx}, 202)`}>
          <circle r="11" fill="#FFB84D" opacity="0.22" />
          <rect x="-2.5" y="-4" width="5" height="8" rx="1.5" fill="#FFE08A" stroke="#3B2B14" strokeWidth="0.8" />
        </g>
      ))}
    </g>
  </g>
);
