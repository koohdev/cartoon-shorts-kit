import React from "react";
import { type ClockMoodPalette } from "../../logic/clockState";
import {
  type ClockExtraObjectId,
  type ClockLandmarkId,
} from "../../logic/clockLandmarks";

interface ClockInteriorRoomProps {
  idPrefix: string;
  mood: ClockMoodPalette;
  enabledObjects?: Partial<Record<ClockExtraObjectId, boolean>>;
  animate: boolean;
  onSelectLandmark?: (id: ClockLandmarkId) => void;
}

const isOn = (
  map: Partial<Record<ClockExtraObjectId, boolean>> | undefined,
  id: ClockExtraObjectId
) => map?.[id] !== false;

function mkClick(id: ClockLandmarkId, cb?: (id: ClockLandmarkId) => void) {
  return cb ? { className: "cursor-pointer", onClick: () => cb(id) } : {};
}

/**
 * Inside-the-Cornucopia Brutalist Chamber Foreground:
 * Heavy cantilevered concrete-and-steel ribs framing the jagged doorway jaw,
 * overhead skylight slits casting directional daylight shafts across the dark
 * basalt floor, and packed interactive survival caches along both alcoves.
 */
export const ClockInteriorRoom: React.FC<ClockInteriorRoomProps> = ({
  idPrefix,
  mood,
  enabledObjects,
  animate,
  onSelectLandmark,
}) => {
  return (
    <g>
      {/* ==================== DARK BASALT CHAMBER FLOOR & LIGHT SHAFTS ==================== */}
      <g>
        <path
          d="M0,386 L0,298 L156,288 L530,288 L686,298 L686,386 Z"
          fill={mood.rockDark}
        />
        {/* Sculpted chamber basalt flagstones */}
        <polygon points="88,386 168,292 518,292 598,386" fill={mood.rockMid} opacity="0.88" />
        <polygon points="154,386 218,294 468,294 532,386" fill={mood.rockLit} opacity="0.22" />

        {/* Directional Sky/Sun Shaft pouring into the room from the open Cornucopia jaw */}
        <polygon
          points="162,288 524,288 588,386 98,386"
          fill={mood.sunGlow}
          opacity={mood.isDaylight ? 0.14 : 0.08}
          pointerEvents="none"
        />
        {/* Crisp angled skylight light slash across the floor */}
        <polygon
          points="248,386 306,306 436,306 474,386"
          fill={mood.cornRim}
          opacity={mood.isDaylight ? 0.1 : 0.05}
          pointerEvents="none"
        />

        {/* Floor flagstone cracks & threshold bevel */}
        <g stroke="#0A0C10" strokeWidth="1.4" opacity="0.58">
          <line x1="156" y1="290" x2="86" y2="386" />
          <line x1="530" y1="290" x2="600" y2="386" />
          <line x1="256" y1="294" x2="212" y2="386" />
          <line x1="430" y1="294" x2="474" y2="386" />
          <line x1="142" y1="336" x2="544" y2="336" />
        </g>
        <line
          x1="164"
          y1="289"
          x2="522"
          y2="289"
          stroke={mood.cornRim}
          strokeWidth="1.6"
          opacity="0.46"
        />
      </g>

      {/* ==================== BRUTALIST CANTILEVERED INTERIOR WALLS & CEILING RIBS ==================== */}
      <g {...mkClick("clock_cornucopia", onSelectLandmark)}>
        {/* Left Angular Brutalist Concrete Wall & Beveled Jaw */}
        <polygon points="0,0 198,0 162,102 152,294 0,386" fill="#17191E" />
        <polygon points="158,0 198,0 162,102 152,294 128,312 134,96" fill={`url(#${idPrefix}-corn-dark)`} />
        {/* Lit interior steel bevel catching outside lagoon daylight */}
        <polygon points="198,0 214,0 174,104 162,292 152,294 162,102" fill={mood.cornMid} opacity="0.88" />
        <line x1="198" y1="0" x2="162" y2="102" stroke={mood.cornRim} strokeWidth="2.2" opacity="0.86" />
        <line x1="162" y1="102" x2="152" y2="294" stroke={mood.cornRim} strokeWidth="2" opacity="0.72" />

        {/* Right Angular Brutalist Concrete Wall & Beveled Jaw */}
        <polygon points="686,0 488,0 524,102 534,294 686,386" fill="#14161B" />
        <polygon points="528,0 488,0 524,102 534,294 558,312 552,96" fill={`url(#${idPrefix}-corn-dark)`} />
        <polygon points="488,0 472,0 512,104 524,292 534,294 524,102" fill={mood.cornLit} opacity="0.78" />
        <line x1="488" y1="0" x2="524" y2="102" stroke={mood.cornRim} strokeWidth="2.4" opacity="0.92" />
        <line x1="524" y1="102" x2="534" y2="294" stroke={mood.cornRim} strokeWidth="2.2" opacity="0.8" />

        {/* Overhead Cantilevered Ceiling Blades with Skylight Gaps */}
        {/* Deep rear structural header beam */}
        <polygon points="146,84 343,52 540,84 524,108 343,78 162,108" fill="#1C2026" />
        <line x1="162" y1="108" x2="343" y2="78" stroke={mood.cornRim} strokeWidth="1.6" opacity="0.74" />
        <line x1="343" y1="78" x2="524" y2="108" stroke={mood.cornRim} strokeWidth="1.8" opacity="0.86" />

        {/* Mid-ceiling brutalist rib #2 */}
        <polygon points="78,42 343,10 608,42 586,62 343,34 100,62" fill="#13161B" />
        <line x1="100" y1="62" x2="343" y2="34" stroke={mood.cornMid} strokeWidth="1.5" opacity="0.7" />
        <line x1="343" y1="34" x2="586" y2="62" stroke={mood.cornLit} strokeWidth="1.7" opacity="0.8" />

        {/* Foreground top brow framing the upper viewport edge */}
        <polygon points="0,0 686,0 640,22 343,4 46,22" fill="#0D0F14" />

        {/* Left & Right structural vertical support ribs inside the side walls */}
        <g stroke="#2C313A" strokeWidth="3.5" opacity="0.85">
          <line x1="76" y1="22" x2="62" y2="348" />
          <line x1="118" y1="54" x2="108" y2="322" />
          <line x1="610" y1="22" x2="624" y2="348" />
          <line x1="568" y1="54" x2="578" y2="322" />
        </g>

        {/* Subtle warm ambient bounce along lower inner walls */}
        <polygon points="0,308 152,294 114,386 0,386" fill="#0B0D12" opacity="0.72" />
        <polygon points="686,308 534,294 572,386 686,386" fill="#0B0D12" opacity="0.72" />
      </g>

      {/* ==================== PACKED INTERIOR CORNUCOPIA CACHE PROPS ==================== */}

      {/* Left Alcove: Heavy Steel Weapon Rack stocked with Tridents, Spears & Shield */}
      {isOn(enabledObjects, "clock_weapon_rack") && (
        <g transform="translate(106, 304) scale(1.25)" {...mkClick("clock_weapon_rack", onSelectLandmark)}>
          <ellipse cx="0" cy="24" rx="28" ry="5.5" fill="#05070A" opacity="0.65" />
          <path d="M-22,23 L-14,-14 L14,-14 L22,23" fill="none" stroke="#424954" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="-18" y1="6" x2="18" y2="6" stroke="#687280" strokeWidth="2.4" />
          {/* Golden three-pronged trident */}
          <line x1="-10" y1="22" x2="-10" y2="-28" stroke="#9E845C" strokeWidth="2.2" />
          <path d="M-16,-24 L-16,-32 M-10,-26 L-10,-36 M-4,-24 L-4,-32 M-16,-24 Q-10,-19 -4,-24" fill="none" stroke="#F5D376" strokeWidth="1.9" strokeLinecap="round" />
          {/* Steel spear & curved blade */}
          <line x1="2" y1="22" x2="5" y2="-30" stroke="#B3BDC9" strokeWidth="2" />
          <polygon points="5,-38 9,-27 1,-27" fill="#F0F5FA" />
          <path d="M12,21 L16,-20 L21,-16 L16,21 Z" fill="#D5DEE8" />
          <ellipse cx="18" cy="14" rx="9" ry="11" fill="#464E59" stroke="#C7D1DC" strokeWidth="1.6" />
          <ellipse cx="18" cy="14" rx="3" ry="3.6" fill="#D4AA55" />
        </g>
      )}

      {/* Left Foreground Floor: Recurve Bow & Leather Arrow Quiver */}
      {isOn(enabledObjects, "clock_bow_quiver") && (
        <g transform="translate(178, 352) scale(1.18)" {...mkClick("clock_bow_quiver", onSelectLandmark)}>
          <ellipse cx="0" cy="18" rx="22" ry="5" fill="#05070A" opacity="0.65" />
          <g transform="translate(-8, -4) rotate(-14)">
            <rect x="-5" y="-6" width="10" height="24" rx="2" fill="#593B2A" stroke="#24160F" strokeWidth="1" />
            <line x1="-2.5" y1="-6" x2="-3.5" y2="-16" stroke="#D9C6A0" strokeWidth="1.2" />
            <line x1="0.5" y1="-6" x2="1" y2="-18" stroke="#D9C6A0" strokeWidth="1.2" />
            <line x1="3.5" y1="-6" x2="5" y2="-15" stroke="#D9C6A0" strokeWidth="1.2" />
            <polygon points="-5.5,-15 -3.5,-19 -1.5,-15" fill="#E8624D" />
            <polygon points="-1,-17 1,-21 3,-17" fill="#F7D87C" />
            <polygon points="3,-14 5,-18 7,-14" fill="#E8624D" />
          </g>
          <path d="M8,-16 Q22,1 8,19" fill="none" stroke="#1E232B" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M8,-16 Q20,1 8,19" fill="none" stroke="#B5C0CE" strokeWidth="0.9" opacity="0.8" />
          <line x1="8" y1="-15" x2="8" y2="18" stroke="#EDF3FA" strokeWidth="0.9" opacity="0.85" />
        </g>
      )}

      {/* Right Alcove: Stacked Silver Airtight Sponsor Supply Crates */}
      {isOn(enabledObjects, "clock_supply_crates") && (
        <g transform="translate(578, 312) scale(1.26)" {...mkClick("clock_supply_crates", onSelectLandmark)}>
          <ellipse cx="4" cy="22" rx="32" ry="6.2" fill="#05070A" opacity="0.68" />
          <rect x="-24" y="-2" width="44" height="24" rx="2.5" fill={`url(#${idPrefix}-crate)`} stroke="#2B323B" strokeWidth="1.3" />
          <line x1="-24" y1="8" x2="20" y2="8" stroke="#4D5763" strokeWidth="1.4" />
          <rect x="-10" y="5" width="7" height="6" rx="1" fill="#2A3440" />
          <rect x="6" y="5" width="7" height="6" rx="1" fill="#2A3440" />
          <rect x="-10" y="13" width="14" height="3" rx="0.8" fill="#5BC8E8" opacity="0.86" />
          <g transform="translate(-4, -18) rotate(-8)">
            <rect x="-14" y="0" width="32" height="17" rx="2" fill={`url(#${idPrefix}-crate)`} stroke="#2B323B" strokeWidth="1.2" />
            <line x1="-14" y1="7" x2="18" y2="7" stroke="#535D6B" strokeWidth="1.1" />
            <rect x="-2" y="4.5" width="6" height="5" rx="0.8" fill="#E8B958" />
          </g>
        </g>
      )}

      {/* Right Mid-Floor: Beetee's Gold Forcefield Wire Spool */}
      {isOn(enabledObjects, "clock_wire_coil") && (
        <g transform="translate(506, 344) scale(1.2)" {...mkClick("clock_wire_coil", onSelectLandmark)}>
          <ellipse cx="0" cy="14" rx="16" ry="4" fill="#05070A" opacity="0.6" />
          <path d="M-12,11 Q-28,18 -46,12 Q-60,7 -74,15" fill="none" stroke="#F5CE62" strokeWidth="1.8" strokeLinecap="round" />
          <ellipse cx="0" cy="11" rx="11" ry="4" fill="#5E4624" />
          <rect x="-9" y="-4" width="18" height="15" rx="1" fill="#C99A36" />
          <g stroke="#FFE58F" strokeWidth="1" opacity="0.85">
            <line x1="-9" y1="-1" x2="9" y2="-1" />
            <line x1="-9" y1="2.5" x2="9" y2="2.5" />
            <line x1="-9" y1="6" x2="9" y2="6" />
            <line x1="-9" y1="9" x2="9" y2="9" />
          </g>
          <ellipse cx="0" cy="-4" rx="11" ry="3.8" fill="#7D5E2F" stroke="#F0CC6E" strokeWidth="0.9" />
          <ellipse cx="0" cy="-4" rx="3.2" ry="1.3" fill="#181A20" />
        </g>
      )}

      {/* Center-Left Floor: Silver Water Spile & Woven Canteen */}
      {isOn(enabledObjects, "clock_spile_tap") && (
        <g transform="translate(248, 364) scale(1.1)" {...mkClick("clock_spile_tap", onSelectLandmark)}>
          <ellipse cx="2" cy="10" rx="15" ry="3.6" fill="#05070A" opacity="0.6" />
          <polygon points="-14,4 0,0 1,5 -13,8" fill="#E6EEF7" stroke="#4D5763" strokeWidth="0.8" />
          <circle cx="8" cy="2" r="8" fill="#756046" stroke="#362B1E" strokeWidth="1" />
          <circle cx="8" cy="2" r="5.4" fill="#998162" />
          <rect x="6" y="-8.2" width="4" height="3" rx="0.8" fill="#C2CCD6" />
        </g>
      )}

      {/* Center-Right Floor: Glowing Crimson Signal Flare casting Red Bounce Light */}
      {isOn(enabledObjects, "clock_beacon_flare") && (
        <g transform="translate(444, 364) scale(1.12)" {...mkClick("clock_beacon_flare", onSelectLandmark)}>
          <ellipse cx="4" cy="6" rx="34" ry="11" fill="#FF4B38" opacity="0.16" className={animate ? "anim-glow" : undefined} />
          <ellipse cx="0" cy="10" rx="15" ry="3.6" fill="#05070A" opacity="0.6" />
          <g fill="none" stroke="#FF8C78" strokeWidth="3" strokeLinecap="round" opacity="0.46" className={animate ? "anim-smoke" : undefined}>
            <path d="M4,-2 Q12,-14 6,-26 Q2,-36 12,-46" />
          </g>
          <rect x="-11" y="2" width="18" height="5.2" rx="1.6" fill="#B52B2B" stroke="#261212" strokeWidth="0.9" transform="rotate(-18 0 4)" />
          <circle cx="7" cy="-1" r="7.5" fill="#FF573B" opacity="0.54" className={animate ? "anim-glow" : undefined} />
          <circle cx="7" cy="-1" r="2.8" fill="#FFF2B8" />
        </g>
      )}

      {/* Far-Left Corner: Survival Float Pack & Rations */}
      {isOn(enabledObjects, "clock_raft_debris") && (
        <g transform="translate(64, 366) scale(1.12)" {...mkClick("clock_raft_debris", onSelectLandmark)}>
          <ellipse cx="0" cy="12" rx="22" ry="4.6" fill="#05070A" opacity="0.62" />
          <rect x="-16" y="-4" width="26" height="13" rx="6" fill="#D97236" stroke="#361E14" strokeWidth="1" />
          <rect x="-6" y="-4" width="6" height="13" fill="#2A313B" />
          <ellipse cx="14" cy="6" rx="7" ry="4" fill="#B2BCC7" stroke="#3B434F" strokeWidth="0.9" />
          <ellipse cx="14" cy="4.2" rx="6.5" ry="2.6" fill="#E6ECF2" />
          <path d="M-20,10 Q-12,15 -4,10" fill="none" stroke="#D1BA8A" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};
