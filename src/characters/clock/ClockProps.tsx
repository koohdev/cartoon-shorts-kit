import React from "react";
import { type ClockMoodPalette } from "../../logic/clockState";
import {
  type ClockExtraObjectId,
  type ClockLandmarkId,
} from "../../logic/clockLandmarks";

interface ClockPropsLayerProps {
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
  return cb
    ? { className: "cursor-pointer", onClick: () => cb(id) }
    : {};
}

/**
 * Midground Cornucopia props resting behind the characters on the volcanic basalt island.
 */
export const ClockPropsBack: React.FC<ClockPropsLayerProps> = ({
  idPrefix,
  mood,
  enabledObjects,
  onSelectLandmark,
}) => {
  return (
    <g>
      {/* Steel Trident & Blade Rack flanking left Cornucopia entry */}
      {isOn(enabledObjects, "clock_weapon_rack") && (
        <g transform="translate(178, 314)" {...mkClick("clock_weapon_rack", onSelectLandmark)}>
          <ellipse cx="0" cy="24" rx="28" ry="5.5" fill="#07090D" opacity="0.52" />
          {/* Timber/steel A-frame stand */}
          <path d="M-22,23 L-14,-14 L14,-14 L22,23" fill="none" stroke="#363B42" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="-18" y1="6" x2="18" y2="6" stroke="#535B66" strokeWidth="2.4" />
          {/* Three-pronged golden trident */}
          <line x1="-10" y1="22" x2="-10" y2="-28" stroke="#8C7552" strokeWidth="2.2" />
          <path d="M-16,-24 L-16,-32 M-10,-26 L-10,-36 M-4,-24 L-4,-32 M-16,-24 Q-10,-19 -4,-24" fill="none" stroke="#F0CA6C" strokeWidth="1.9" strokeLinecap="round" />
          {/* Curved steel machete & spear */}
          <line x1="2" y1="22" x2="5" y2="-30" stroke="#9EA8B5" strokeWidth="2" />
          <polygon points="5,-38 9,-27 1,-27" fill="#E3EAF2" />
          <path d="M12,21 L16,-20 L21,-16 L16,21 Z" fill="#CBD4DE" />
          {/* Round hammered shield leaning on right leg */}
          <ellipse cx="18" cy="14" rx="9" ry="11" fill="#464E59" stroke="#B6C0CC" strokeWidth="1.6" />
          <ellipse cx="18" cy="14" rx="3" ry="3.6" fill="#C49C4D" />
        </g>
      )}

      {/* Silver Sponsor Supply Crates stacked on right basalt ledge */}
      {isOn(enabledObjects, "clock_supply_crates") && (
        <g transform="translate(500, 314)" {...mkClick("clock_supply_crates", onSelectLandmark)}>
          <ellipse cx="4" cy="22" rx="32" ry="6.2" fill="#07090D" opacity="0.54" />
          {/* Lower wide airtight silver case */}
          <rect x="-24" y="-2" width="44" height="24" rx="2.5" fill={`url(#${idPrefix}-crate)`} stroke="#2B323B" strokeWidth="1.3" />
          <line x1="-24" y1="8" x2="20" y2="8" stroke="#4D5763" strokeWidth="1.4" />
          <rect x="-10" y="5" width="7" height="6" rx="1" fill="#2A3440" />
          <rect x="6" y="5" width="7" height="6" rx="1" fill="#2A3440" />
          <rect x="-10" y="13" width="14" height="3" rx="0.8" fill="#5BC8E8" opacity="0.8" />
          {/* Upper tilted silver case */}
          <g transform="translate(-4, -18) rotate(-8)">
            <rect x="-14" y="0" width="32" height="17" rx="2" fill={`url(#${idPrefix}-crate)`} stroke="#2B323B" strokeWidth="1.2" />
            <line x1="-14" y1="7" x2="18" y2="7" stroke="#535D6B" strokeWidth="1.1" />
            <rect x="-2" y="4.5" width="6" height="5" rx="0.8" fill="#D9A94E" />
          </g>
        </g>
      )}

      {/* Beetee's Gold Forcefield Wire Spool perched near Cornucopia flank */}
      {isOn(enabledObjects, "clock_wire_coil") && (
        <g transform="translate(454, 326)" {...mkClick("clock_wire_coil", onSelectLandmark)}>
          <ellipse cx="0" cy="14" rx="16" ry="4" fill="#07090D" opacity="0.5" />
          {/* Trailing gleaming gold wire loop across dark rock */}
          <path
            d="M6,10 Q24,18 38,10 Q50,4 62,13"
            fill="none"
            stroke="#F5CE62"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Cylindrical spool flanges & wrapped coil */}
          <ellipse cx="0" cy="11" rx="11" ry="4" fill="#5E4624" />
          <rect x="-9" y="-4" width="18" height="15" rx="1" fill="#C99A36" />
          <g stroke="#FFE58F" strokeWidth="1" opacity="0.82">
            <line x1="-9" y1="-1" x2="9" y2="-1" />
            <line x1="-9" y1="2.5" x2="9" y2="2.5" />
            <line x1="-9" y1="6" x2="9" y2="6" />
            <line x1="-9" y1="9" x2="9" y2="9" />
          </g>
          <ellipse cx="0" cy="-4" rx="11" ry="3.8" fill="#7D5E2F" stroke="#F0CC6E" strokeWidth="0.9" />
          <ellipse cx="0" cy="-4" rx="3.2" ry="1.3" fill="#181A20" />
        </g>
      )}

      {/* Subtle mossy basalt rock scatter behind characters */}
      <g opacity="0.85">
        <polygon points="124,344 148,332 162,348 134,354" fill={mood.rockDark} />
        <polygon points="534,342 560,330 578,348 548,354" fill={mood.rockDark} />
      </g>
    </g>
  );
};

/**
 * Rich foreground volcanic basalt rocks & 4 inspectable tribute survival props.
 */
export const ClockPropsFront: React.FC<ClockPropsLayerProps> = ({
  mood,
  enabledObjects,
  animate,
  onSelectLandmark,
}) => {
  return (
    <g>
      {/* Foreground framing volcanic boulders (grounding the lower diorama rim) */}
      <g pointerEvents="none">
        <polygon points="-8,386 14,344 76,336 122,358 144,386" fill={mood.rockDark} />
        <polygon points="14,344 76,336 86,364 26,374" fill={mood.rockMid} />
        <line x1="16" y1="344" x2="76" y2="337" stroke={mood.rockLit} strokeWidth="1.8" opacity="0.62" />

        <polygon points="546,386 568,356 626,334 696,348 696,386" fill={mood.rockDark} />
        <polygon points="568,356 626,334 668,358 604,376" fill={mood.rockMid} />
        <line x1="570" y1="355" x2="626" y2="335" stroke={mood.rockLit} strokeWidth="1.8" opacity="0.66" />
      </g>

      {/* Recurve Bow & Leather Arrow Quiver (Bottom Left Rock) */}
      {isOn(enabledObjects, "clock_bow_quiver") && (
        <g transform="translate(106, 358)" {...mkClick("clock_bow_quiver", onSelectLandmark)}>
          <ellipse cx="0" cy="18" rx="22" ry="5" fill="#07090D" opacity="0.56" />
          {/* Leather quiver with fletched arrows */}
          <g transform="translate(-8, -4) rotate(-14)">
            <rect x="-5" y="-6" width="10" height="24" rx="2" fill="#4D3324" stroke="#24160F" strokeWidth="1" />
            <line x1="-2.5" y1="-6" x2="-3.5" y2="-16" stroke="#C9B794" strokeWidth="1.2" />
            <line x1="0.5" y1="-6" x2="1" y2="-18" stroke="#C9B794" strokeWidth="1.2" />
            <line x1="3.5" y1="-6" x2="5" y2="-15" stroke="#C9B794" strokeWidth="1.2" />
            <polygon points="-5.5,-15 -3.5,-19 -1.5,-15" fill="#E05A47" />
            <polygon points="-1,-17 1,-21 3,-17" fill="#F5D376" />
            <polygon points="3,-14 5,-18 7,-14" fill="#E05A47" />
          </g>
          {/* Sleek dark carbon recurve bow */}
          <path
            d="M8,-16 Q22,1 8,19"
            fill="none"
            stroke="#1F242B"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M8,-16 Q20,1 8,19"
            fill="none"
            stroke="#9EAAB8"
            strokeWidth="0.9"
            opacity="0.7"
          />
          <line x1="8" y1="-15" x2="8" y2="18" stroke="#E5ECF2" strokeWidth="0.9" opacity="0.82" />
        </g>
      )}

      {/* Silver Tree Spile & Woven Water Canteen (Lower Left-Center) */}
      {isOn(enabledObjects, "clock_spile_tap") && (
        <g transform="translate(166, 366)" {...mkClick("clock_spile_tap", onSelectLandmark)}>
          <ellipse cx="2" cy="11" rx="16" ry="3.8" fill="#07090D" opacity="0.5" />
          {/* Hollow silver tree spile */}
          <polygon points="-14,4 0,0 1,5 -13,8" fill="#DFE7F0" stroke="#4D5763" strokeWidth="0.8" />
          <ellipse cx="-13.5" cy="6" rx="1.6" ry="2.2" fill="#2A323D" />
          {/* Woven round jungle canteen */}
          <circle cx="8" cy="2" r="8.2" fill="#6E5A42" stroke="#362B1E" strokeWidth="1" />
          <circle cx="8" cy="2" r="5.6" fill="#8C7659" />
          <rect x="6" y="-8.5" width="4" height="3.2" rx="0.8" fill="#B8C2CC" />
        </g>
      )}

      {/* Crimson Signal Flare venting glowing smoke (Lower Right-Center) */}
      {isOn(enabledObjects, "clock_beacon_flare") && (
        <g transform="translate(524, 364)" {...mkClick("clock_beacon_flare", onSelectLandmark)}>
          <ellipse cx="0" cy="10" rx="15" ry="3.6" fill="#07090D" opacity="0.54" />
          {/* Smoke curl */}
          <g
            fill="none"
            stroke="#FF8570"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.46"
            className={animate ? "anim-smoke" : undefined}
          >
            <path d="M4,-2 Q12,-14 6,-26 Q2,-36 12,-46" />
          </g>
          {/* Flare tube & burning ember tip */}
          <rect x="-11" y="2" width="18" height="5.2" rx="1.6" fill="#B52B2B" stroke="#261212" strokeWidth="0.9" transform="rotate(-18 0 4)" />
          <circle
            cx="7"
            cy="-1"
            r="6.8"
            fill="#FF573B"
            opacity="0.5"
            className={animate ? "anim-glow" : undefined}
          />
          <circle cx="7" cy="-1" r="2.8" fill="#FFF2B8" />
        </g>
      )}

      {/* Survival Float Pack & Rations washed onto right rocks */}
      {isOn(enabledObjects, "clock_raft_debris") && (
        <g transform="translate(596, 364)" {...mkClick("clock_raft_debris", onSelectLandmark)}>
          <ellipse cx="0" cy="12" rx="22" ry="4.6" fill="#07090D" opacity="0.56" />
          {/* Dark gray/orange flotation collar */}
          <rect x="-16" y="-4" width="26" height="13" rx="6" fill="#D97236" stroke="#361E14" strokeWidth="1" />
          <rect x="-6" y="-4" width="6" height="13" fill="#2A313B" />
          {/* Dented silver ration tin */}
          <ellipse cx="14" cy="6" rx="7" ry="4" fill="#B2BCC7" stroke="#3B434F" strokeWidth="0.9" />
          <ellipse cx="14" cy="4.2" rx="6.5" ry="2.6" fill="#E6ECF2" />
          {/* Hemp cord loop */}
          <path d="M-20,10 Q-12,15 -4,10" fill="none" stroke="#D1BA8A" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};
