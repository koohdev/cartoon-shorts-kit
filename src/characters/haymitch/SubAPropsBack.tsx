import React from "react";
import { type Shot1FrameState } from "../../logic/haymitchShot1State";

interface SubAPropsBackProps {
  idPrefix: string;
  frame: Shot1FrameState;
}

/**
 * Dense industrial storytelling props anchoring the Sub-A tunnel floor & sidewalls:
 * - Flooded reflective trench water catching blazing orange blast reflections & cyan ripples
 * - Half-open steel tool locker with wrench, coil of copper fuse wire & safety helmet
 * - Stacked Capitol chemical drums (one toppled sideways spraying foam)
 * - Wooden repair pallet, wall fire extinguisher, spare brass valve wheel rack, intercom strobe
 * - Scattered concrete rubble chunks & sheared steel rivets
 */
export const SubAPropsBack: React.FC<SubAPropsBackProps> = ({ idPrefix, frame }) => {
  const ripplePulse = (frame.tick % 4) * 5;
  const strobeOn = frame.tick % 3 === 0;

  return (
    <g>
      {/* ==================== FLOODED SUB-A TUNNEL FLOOR & REFLECTIVE TRENCH ==================== */}
      <g>
        {/* Solid left concrete walkway ledge */}
        <polygon points="0,336 226,270 250,276 92,386 0,386" fill="#18202F" stroke="#36455C" strokeWidth="1.2" />
        <polygon points="0,336 226,270 250,276 92,386 0,386" fill={`url(#${idPrefix}-tex-concrete)`} />
        <polygon points="0,336 226,270 226,276 0,344" fill={`url(#${idPrefix}-hazard)`} opacity="0.7" />

        {/* Central churning flooded trench water */}
        <polygon points="92,386 250,270 468,270 686,338 686,386" fill={`url(#${idPrefix}-trench-water)`} />

        {/* Fiery orange explosion reflection shimmering on dark water */}
        <ellipse
          cx="438"
          cy="322"
          rx={106 + frame.blastFlash * 36}
          ry="24"
          fill="#FF7B24"
          opacity={(0.26 + frame.blastFlash * 0.34).toFixed(2)}
        />
        <ellipse
          cx="432"
          cy="320"
          rx={56 + frame.blastFlash * 18}
          ry="11"
          fill="#FFE484"
          opacity={(0.2 + frame.blastFlash * 0.28).toFixed(2)}
        />

        {/* Cold cyan water jet splash pool reflection */}
        <ellipse
          cx="296"
          cy="336"
          rx={86 + frame.waterSurge * 24}
          ry="18"
          fill="#5AD4F0"
          opacity="0.28"
        />

        {/* Expanding white surface ripples & churn foam arcs */}
        <g fill="none" stroke="#DDF9FF" strokeLinecap="round" opacity="0.56">
          <ellipse cx="298" cy="336" rx={32 + ripplePulse} ry={6 + ripplePulse * 0.16} strokeWidth="1.6" />
          <ellipse cx="298" cy="336" rx={62 + ripplePulse * 1.4} ry={12 + ripplePulse * 0.25} strokeWidth="1.1" opacity="0.45" />
          <path d={`M196,356 Q268,${348 + (frame.tick % 2) * 3} 348,358 M374,366 Q456,${356 - (frame.tick % 2) * 2} 546,368`} strokeWidth="1.8" opacity="0.42" />
        </g>

        {/* Partially submerged steel drain grate */}
        <g transform="translate(242, 304) skewX(-24)">
          <rect x="0" y="0" width="46" height="14" rx="1.5" fill="#131D29" stroke="#4D627A" strokeWidth="1.2" />
          {[8, 16, 24, 32, 40].map((gx) => (
            <line key={gx} x1={gx} y1="1" x2={gx} y2="13" stroke="#36485E" strokeWidth="1.5" />
          ))}
        </g>
      </g>

      {/* ==================== LEFT SIDEWALK PROPS (PACKED MAINTENANCE BAY) ==================== */}
      <g>
        {/* Wall-mounted red emergency intercom box + flashing strobe */}
        <g transform="translate(24, 214)">
          <rect x="0" y="0" width="22" height="30" rx="2.5" fill="#2A3446" stroke="#5F718A" strokeWidth="1.2" />
          <rect x="4" y="4" width="14" height="9" rx="1" fill="#11161F" />
          <line x1="6" y1="6.5" x2="16" y2="6.5" stroke="#586982" strokeWidth="1" />
          <line x1="6" y1="9.5" x2="16" y2="9.5" stroke="#586982" strokeWidth="1" />
          {/* Red intercom strobe dome */}
          <rect x="6" y="-8" width="10" height="8" rx="3" fill={strobeOn ? "#FF4E3E" : "#7D231D"} />
          {strobeOn && (
            <circle cx="11" cy="-4" r="14" fill="#FF4E3E" opacity="0.24" filter={`url(#${idPrefix}-soft-blur)`} />
          )}
          {/* Receiver cord */}
          <path d="M18,16 Q24,22 20,28" fill="none" stroke="#11151E" strokeWidth="1.6" />
        </g>

        {/* Wall-mounted red fire extinguisher */}
        <g transform="translate(56, 244)">
          <rect x="0" y="6" width="11" height="24" rx="4" fill="#9E2722" stroke="#3D100E" strokeWidth="1" />
          <rect x="2" y="13" width="7" height="6" rx="0.6" fill="#E8DCC2" opacity="0.82" />
          <rect x="3.5" y="1" width="4" height="6" fill="#B6C0CC" />
          <path d="M4,2 L10,-1 M4,5 L11,6 L14,16" fill="none" stroke="#1A1F28" strokeWidth="1.4" strokeLinecap="round" />
        </g>

        {/* Half-open steel maintenance tool locker spilling wrench & coiled copper fuse wire */}
        <g transform="translate(2, 260)">
          <polygon points="0,0 44,-8 44,74 0,88" fill="#232E40" stroke="#0C111A" strokeWidth="1.4" />
          {/* Inner locker shelves */}
          <polygon points="5,8 37,2 37,66 5,74" fill="#101724" />
          <line x1="6" y1="30" x2="36" y2="24" stroke="#3F5069" strokeWidth="2" />
          <line x1="6" y1="52" x2="36" y2="46" stroke="#3F5069" strokeWidth="2" />
          {/* Spare yellow safety hard hat on top shelf */}
          <path d="M12,26 Q20,16 28,23 Z" fill="#D9A02E" stroke="#6E4E10" strokeWidth="0.9" />
          {/* Coiled copper wire roll (echoing Ampert's sunflower-bomb copper fuse!) */}
          <ellipse cx="20" cy="42" rx="7.5" ry="4.6" fill="none" stroke="#E08B4A" strokeWidth="2.2" />
          <ellipse cx="20" cy="42" rx="4.2" ry="2.5" fill="none" stroke="#FFC285" strokeWidth="1.3" />
          {/* Heavy steel monkey wrench leaning out */}
          <line x1="29" y1="48" x2="34" y2="70" stroke="#9AAEC4" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="29" cy="47" r="3.4" fill="#9AAEC4" />
          {/* Half-open swinging locker door */}
          <polygon points="44,-8 62,1 62,82 44,74" fill="#314159" stroke="#0F1520" strokeWidth="1.3" />
          <line x1="49" y1="10" x2="58" y2="14" stroke="#182230" strokeWidth="1.8" />
          <line x1="49" y1="16" x2="58" y2="20" stroke="#182230" strokeWidth="1.8" />
          <circle cx="58" cy="40" r="1.8" fill="#C9D3E3" />
        </g>

        {/* Stacked Capitol Chemical Drums on wooden repair pallet */}
        <g transform="translate(76, 272)">
          {/* Pallet slats */}
          <polygon points="0,42 54,32 68,38 14,48" fill="#593C28" stroke="#24160D" strokeWidth="1" />
          <line x1="14" y1="48" x2="14" y2="54" stroke="#24160D" strokeWidth="2.2" />
          <line x1="42" y1="43" x2="42" y2="49" stroke="#24160D" strokeWidth="2.2" />
          {/* Standing teal-slate steel drum */}
          <rect x="6" y="4" width="24" height="38" rx="3" fill="#2A4D5E" stroke="#101E26" strokeWidth="1.2" />
          <ellipse cx="18" cy="4" rx="12" ry="3.6" fill="#467285" stroke="#101E26" strokeWidth="1" />
          <rect x="6" y="16" width="24" height="6" fill="#DFA230" opacity="0.82" />
          <line x1="6" y1="28" x2="30" y2="28" stroke="#142933" strokeWidth="1.6" />
          {/* Second hazard drum behind */}
          <rect x="30" y="-2" width="22" height="36" rx="3" fill="#5E2D24" stroke="#1A0C0A" strokeWidth="1.2" />
          <ellipse cx="41" cy="-2" rx="11" ry="3.2" fill="#8C493C" stroke="#1A0C0A" strokeWidth="1" />
          <rect x="30" y="12" width="22" height="5" fill="#E6AD3A" opacity="0.72" />
          {/* Small yellow coiled extension cable resting at base */}
          <ellipse cx="52" cy="44" rx="10" ry="3.5" fill="none" stroke="#E0A92E" strokeWidth="2.4" />
        </g>

        {/* Wall peg holding spare red cast-iron valve wheel */}
        <g transform="translate(154, 224)">
          <circle cx="0" cy="0" r="10.5" fill="none" stroke="#A63428" strokeWidth="2.8" />
          <circle cx="0" cy="0" r="3" fill="#6E2018" />
          <line x1="-10" y1="0" x2="10" y2="0" stroke="#A63428" strokeWidth="2" />
          <line x1="0" y1="-10" x2="0" y2="10" stroke="#A63428" strokeWidth="2" />
        </g>
      </g>

      {/* ==================== RIGHT FLOOR PROPS (TOPPLED DRUM, CRATES & RUBBLE) ==================== */}
      <g>
        {/* Right-edge steel walkway rail stump */}
        <polygon points="560,290 686,272 686,338 560,310" fill="#1C1A24" stroke="#473A3B" strokeWidth="1.2" />
        {/* Toppled steel drum rolling sideways in blast wash */}
        <g transform="translate(592, 314) rotate(22)">
          <rect x="-20" y="-12" width="40" height="24" rx="3" fill="#4E352A" stroke="#1A0F0B" strokeWidth="1.3" />
          <ellipse cx="20" cy="0" rx="5" ry="12" fill="#2A1D19" stroke="#996444" strokeWidth="1.2" />
          <rect x="-6" y="-12" width="12" height="24" fill="#D98B2B" opacity="0.72" />
          {/* Spilled orange foam reflection */}
          <ellipse cx="32" cy="10" rx="14" ry="4" fill="#FF9838" opacity="0.34" />
        </g>

        {/* Scattered jagged concrete rubble chunks & bent pipe shard */}
        <g fill="#2A2F3D" stroke="#0E1118" strokeWidth="1">
          <polygon points="104,352 118,346 126,356 112,361" />
          <polygon points="132,362 142,357 148,364 136,368" />
          <polygon points="534,344 552,338 562,349 544,354" />
          <polygon points="572,356 588,350 594,359 576,363" />
          <polygon points="622,344 636,340 642,348 626,352" />
          {/* Bent snapped steel pipe fragment lying in shallows */}
          <path d="M466,352 L506,342 L512,348 L470,359 Z" fill="#4A5C70" stroke="#121A24" />
        </g>
      </g>
    </g>
  );
};
