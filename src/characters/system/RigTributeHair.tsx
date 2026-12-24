import React from "react";
import {
  type CharacterPalette,
  type FacialMarksId,
  type HairStyleId,
} from "./types";

interface HairProps {
  hairStyle: HairStyleId;
  palette: CharacterPalette;
}

interface MarksProps {
  facialMarks: FacialMarksId;
  palette: CharacterPalette;
}

/**
 * Back hair silhouettes rendered behind the face oval for the 75th Hunger Games cast
 * (Katniss's chestnut base, Johanna's bob, Wiress's wild curls, Mags's top bun, Cashmere's waves).
 */
export const RigTributeBackHair: React.FC<HairProps> = ({ hairStyle, palette }) => {
  if (hairStyle === "katniss-braid") {
    return (
      <g>
        <path
          d="M-23,-20 C-25,-36 -16,-45 0,-45 C16,-45 25,-36 23,-20 C22,-10 18,-2 13,2 L-14,2 C-19,-2 -23,-10 -23,-20 Z"
          fill={palette.hair}
        />
      </g>
    );
  }

  if (hairStyle === "johanna-bob") {
    return (
      <path
        d="M-24,-18 C-26,-36 -17,-45 0,-45 C17,-45 26,-36 24,-18 L25,-3 L18,3 L-18,3 L-25,-3 Z"
        fill={palette.hair}
      />
    );
  }

  if (hairStyle === "wiress-wild") {
    return (
      <g fill={palette.hair}>
        <circle cx="-18" cy="-34" r="8" />
        <circle cx="18" cy="-34" r="8" />
        <circle cx="-22" cy="-21" r="7.2" />
        <circle cx="22" cy="-21" r="7.2" />
        <circle cx="-19" cy="-8" r="6.4" />
        <circle cx="19" cy="-8" r="6.4" />
        <circle cx="-9" cy="-42" r="8" />
        <circle cx="9" cy="-42" r="8" />
        <circle cx="0" cy="-44" r="8.2" />
      </g>
    );
  }

  if (hairStyle === "mags-bun") {
    return (
      <g>
        {/* Soft elevated silver-white hair bun crowning back of head */}
        <circle cx="0" cy="-48" r="10.5" fill={palette.hair} />
        <path
          d="M-7,-52 Q0,-56 7,-52"
          fill="none"
          stroke={palette.hairHighlight}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M-22,-20 C-23,-35 -15,-44 0,-44 C15,-44 23,-35 22,-20 C21,-10 17,-4 12,0 L-12,0 C-17,-4 -21,-10 -22,-20 Z"
          fill={palette.hair}
        />
      </g>
    );
  }

  if (hairStyle === "cashmere-waves") {
    return (
      <g>
        <path
          d="M-25,-16 C-27,-36 -17,-46 0,-46 C17,-46 27,-36 25,-16 C28,-2 26,12 20,17 L-20,17 C-26,12 -28,-2 -25,-16 Z"
          fill={palette.hair}
        />
        <path
          d="M-23,-4 C-25,4 -23,10 -19,15 M23,-4 C25,4 23,10 19,15"
          fill="none"
          stroke={palette.hairHighlight}
          strokeWidth="1.7"
          strokeLinecap="round"
          opacity="0.72"
        />
      </g>
    );
  }

  if (hairStyle === "haymitch-locks") {
    return (
      <g fill={palette.hair} stroke="#0E0A08" strokeWidth="1.05">
        <circle cx="-18" cy="-28" r="8.5" />
        <circle cx="-24" cy="-18" r="7.2" />
        <circle cx="-21" cy="-8" r="5.8" />
        <circle cx="16" cy="-29" r="7.2" />
        <circle cx="0" cy="-40" r="9.5" />
      </g>
    );
  }

  return null;
};

/**
 * Facial marks, beards, and distinctive traits rendered inside the head oval clip
 * (Beetee's goatee, Brutus's rugged Career beard, Enobaria's gold-inlaid sharpened teeth).
 */
export const RigTributeFacialMarks: React.FC<MarksProps> = ({ facialMarks, palette }) => {
  if (facialMarks === "beetee-goatee") {
    return (
      <g>
        <path
          d="M-8,-7 Q0,-4 8,-7 C9,0 5,3 0,3 C-5,3 -9,0 -8,-7 Z"
          fill={palette.hair}
          opacity="0.86"
        />
        <path
          d="M-6,-10 Q0,-12 6,-10"
          fill="none"
          stroke={palette.hair}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M-4,-1 Q0,1 4,-1"
          fill="none"
          stroke={palette.hairHighlight}
          strokeWidth="1"
          opacity="0.65"
        />
      </g>
    );
  }

  if (facialMarks === "brutus-beard") {
    return (
      <g>
        {/* Rugged District 2 full Career beard & jaw shadow */}
        <path
          d="M-21,-15 C-17,-9 -11,-8 -7,-11 Q0,-13 7,-11 C11,-8 17,-9 21,-15 C20,-3 12,3 0,3 C-12,3 -20,-3 -21,-15 Z"
          fill={palette.hair}
          opacity="0.92"
        />
        <path
          d="M-12,-4 Q0,1 12,-4"
          fill="none"
          stroke={palette.hairHighlight}
          strokeWidth="1.1"
          opacity="0.48"
        />
        {/* Faint battle scar crossing left eyebrow */}
        <line x1="-13" y1="-31" x2="-9" y2="-23" stroke={palette.scar} strokeWidth="1.2" strokeLinecap="round" opacity="0.72" />
      </g>
    );
  }

  if (facialMarks === "enobaria-fangs") {
    return (
      <g>
        {/* Signature District 2 sharpened gold-inlaid fangs gleaming along mouth line */}
        <polygon points="-5.8,-9.2 -3.6,-9.2 -4.7,-6.4" fill="#F5CA53" stroke="#6E4C12" strokeWidth="0.45" />
        <polygon points="-2.4,-9.2 0,-9.2 -1.2,-6.8" fill="#FFE07A" stroke="#6E4C12" strokeWidth="0.45" />
        <polygon points="0,-9.2 2.4,-9.2 1.2,-6.8" fill="#FFE07A" stroke="#6E4C12" strokeWidth="0.45" />
        <polygon points="3.6,-9.2 5.8,-9.2 4.7,-6.4" fill="#F5CA53" stroke="#6E4C12" strokeWidth="0.45" />
      </g>
    );
  }

  return null;
};

/**
 * Signature crown hairstyles & bangs for all 11 named 75th Hunger Games tributes.
 */
export const RigTributeCrownHair: React.FC<HairProps> = ({ hairStyle, palette }) => {
  if (hairStyle === "katniss-braid") {
    return (
      <g>
        {/* Sleek parted dark chestnut crown & side bangs */}
        <path
          d="M-22,-22 C-23,-38 -13,-44 0,-44 C13,-44 23,-38 22,-22 C18,-31 11,-34 3,-33 C-4,-36 -15,-33 -22,-22 Z"
          fill={palette.hair}
        />
        <path d="M-11,-39 Q0,-43 12,-38" fill="none" stroke={palette.hairHighlight} strokeWidth="1.6" strokeLinecap="round" opacity="0.72" />
        {/* Iconic woven chestnut side braid draping forward over Katniss's left shoulder */}
        <g transform="translate(-17, -14)">
          <ellipse cx="0" cy="4" rx="4.2" ry="5" fill={palette.hair} transform="rotate(8 0 4)" />
          <ellipse cx="-1.2" cy="11" rx="3.9" ry="4.8" fill={palette.hair} transform="rotate(-6 -1.2 11)" />
          <ellipse cx="-2.2" cy="18" rx="3.6" ry="4.5" fill={palette.hair} transform="rotate(6 -2.2 18)" />
          <ellipse cx="-3" cy="24.5" rx="3.2" ry="4" fill={palette.hair} transform="rotate(-5 -3 24.5)" />
          {/* Woven braid chevron highlights */}
          <path d="M-2.2,3 L2,6 M-3,10 L1,13 M-3.8,17 L0,20" stroke={palette.hairHighlight} strokeWidth="1.1" opacity="0.72" />
          {/* Leather braid tie & wispy end */}
          <rect x="-5.4" y="27" width="5" height="2" rx="0.8" fill="#B58042" />
          <path d="M-3,29 L-5.2,34.5 L-1,33.5 Z" fill={palette.hair} />
        </g>
      </g>
    );
  }

  if (hairStyle === "peeta-tousled") {
    return (
      <g>
        {/* Tousled sandy-blond swept crop (Josh Hutcherson look) */}
        <path
          d="M-21.5,-24 C-22.5,-39 -13,-45 0,-45 C13,-45 22.5,-39 21.5,-24 C17,-32 10,-35 2,-33 L-4,-30 L-9,-34 C-15,-33 -19,-29 -21.5,-24 Z"
          fill={palette.hair}
        />
        <path d="M-12,-39 Q-1,-44 12,-38" fill="none" stroke={palette.hairHighlight} strokeWidth="2.1" strokeLinecap="round" opacity="0.85" />
        <path d="M-6,-35 Q2,-38 9,-34" fill="none" stroke={palette.hairHighlight} strokeWidth="1.3" strokeLinecap="round" opacity="0.65" />
      </g>
    );
  }

  if (hairStyle === "finnick-waves") {
    return (
      <g>
        {/* Sun-kissed tousled bronze surfer waves (Sam Claflin look) */}
        <path
          d="M-22.5,-22 C-24,-37 -15,-46 -3,-47 C4,-48 16,-45 22,-36 C24,-30 23,-25 21.5,-22 C17,-31 11,-34 4,-32 C-1,-35 -9,-34 -14,-29 C-18,-27 -20,-24 -22.5,-22 Z"
          fill={palette.hair}
        />
        <path d="M-13,-39 Q-2,-46 13,-40" fill="none" stroke={palette.hairHighlight} strokeWidth="2.2" strokeLinecap="round" opacity="0.86" />
        <path d="M-9,-34 Q4,-39 16,-33" fill="none" stroke={palette.hairHighlight} strokeWidth="1.3" strokeLinecap="round" opacity="0.65" />
      </g>
    );
  }

  if (hairStyle === "johanna-bob") {
    return (
      <g>
        {/* Edgy choppy dark auburn-espresso bob with swept sharp fringe (Jena Malone look) */}
        <path
          d="M-23,-19 C-24,-37 -14,-45 0,-45 C14,-45 24,-37 23,-19 C19,-28 13,-33 5,-31 L-2,-28 L-9,-32 C-15,-31 -20,-26 -23,-19 Z"
          fill={palette.hair}
        />
        <path d="M-15,-38 Q0,-44 14,-37" fill="none" stroke={palette.hairHighlight} strokeWidth="1.9" strokeLinecap="round" opacity="0.78" />
        {/* Sharp face-framing side points */}
        <path d="M-22,-20 L-23,-5 L-17,-10 Z" fill={palette.hair} />
        <path d="M22,-20 L23,-5 L17,-10 Z" fill={palette.hair} />
      </g>
    );
  }

  if (hairStyle === "beetee-curls") {
    return (
      <g>
        {/* Short sculpted salt-and-pepper curls (Jeffrey Wright look) */}
        <path
          d="M-21,-25 C-22,-37 -15,-44 0,-44 C15,-44 22,-37 21,-25 C17,-32 10,-35 0,-35 C-10,-35 -17,-32 -21,-25 Z"
          fill={palette.hair}
        />
        <circle cx="-13" cy="-38" r="3.4" fill={palette.hair} />
        <circle cx="-5" cy="-41.5" r="3.8" fill={palette.hair} />
        <circle cx="4" cy="-41.5" r="3.8" fill={palette.hair} />
        <circle cx="13" cy="-38" r="3.4" fill={palette.hair} />
        {/* Subtle silver temple flecks */}
        <path d="M-19,-30 L-16,-35 M19,-30 L16,-35" stroke={palette.hairHighlight} strokeWidth="1.5" strokeLinecap="round" opacity="0.82" />
      </g>
    );
  }

  if (hairStyle === "wiress-wild") {
    return (
      <g>
        {/* Wild tousled silver-streaked curls (Amanda Plummer look) */}
        <path
          d="M-23,-20 C-24,-37 -14,-45 0,-45 C14,-45 24,-37 23,-20 C18,-30 12,-33 5,-31 L0,-34 L-7,-30 C-14,-32 -19,-28 -23,-20 Z"
          fill={palette.hair}
        />
        <path d="M-15,-37 Q-4,-43 4,-38 M6,-40 Q14,-42 18,-33" fill="none" stroke={palette.hairHighlight} strokeWidth="2" strokeLinecap="round" opacity="0.86" />
      </g>
    );
  }

  if (hairStyle === "mags-bun") {
    return (
      <g>
        {/* Soft center-parted silver-white waves framing Mags's warm face */}
        <path
          d="M-21.5,-22 C-22.5,-37 -13,-44 0,-44 C13,-44 22.5,-37 21.5,-22 C17,-31 10,-34 0,-33 C-10,-34 -17,-31 -21.5,-22 Z"
          fill={palette.hair}
        />
        <path d="M-13,-37 Q-5,-42 0,-36 Q5,-42 13,-37" fill="none" stroke={palette.hairHighlight} strokeWidth="1.8" strokeLinecap="round" opacity="0.9" />
      </g>
    );
  }

  if (hairStyle === "brutus-buzz") {
    return (
      <g>
        {/* Tight close-cropped District 2 military buzz cut */}
        <path
          d="M-20.5,-27 C-21,-38 -12,-43 0,-43 C12,-43 21,-38 20.5,-27 C16,-34 9,-36 0,-36 C-9,-36 -16,-34 -20.5,-27 Z"
          fill={palette.hair}
        />
        <path d="M-10,-39 Q0,-42 10,-39" fill="none" stroke={palette.hairHighlight} strokeWidth="1.3" opacity="0.58" />
      </g>
    );
  }

  if (hairStyle === "enobaria-braids") {
    return (
      <g>
        {/* Sleek sculpted dark braided Career crown (Meta Golding look) */}
        <path
          d="M-22,-23 C-23,-38 -14,-45 0,-45 C14,-45 23,-38 22,-23 C18,-32 11,-35 0,-35 C-11,-35 -18,-32 -22,-23 Z"
          fill={palette.hair}
        />
        {/* Braided cornrow ridge lines */}
        <path
          d="M-14,-35 Q-10,-43 -4,-44 M-6,-35 Q0,-44 6,-44 M4,-35 Q10,-43 14,-36"
          fill="none"
          stroke={palette.hairHighlight}
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.72"
        />
        {/* Gold braided hair cuffs */}
        <circle cx="-18" cy="-26" r="1.5" fill="#E3B244" />
        <circle cx="18" cy="-26" r="1.5" fill="#E3B244" />
      </g>
    );
  }

  if (hairStyle === "gloss-career") {
    return (
      <g>
        {/* Sculpted golden-blond Career quiff (Alan Ritchson look) */}
        <path
          d="M-21.5,-25 C-22.5,-39 -13,-46 1,-47 C13,-46 22.5,-39 21.5,-25 C17,-33 10,-35 0,-34 C-10,-35 -17,-33 -21.5,-25 Z"
          fill={palette.hair}
        />
        <path d="M-11,-40 Q1,-46 13,-39" fill="none" stroke={palette.hairHighlight} strokeWidth="2.3" strokeLinecap="round" opacity="0.88" />
      </g>
    );
  }

  if (hairStyle === "cashmere-waves") {
    return (
      <g>
        {/* Sleek swept platinum-blonde luxury waves (Stephanie Leigh Schlund look) */}
        <path
          d="M-23,-20 C-24,-38 -14,-46 0,-46 C14,-46 24,-38 23,-20 C19,-30 12,-34 3,-33 C-6,-35 -16,-32 -23,-20 Z"
          fill={palette.hair}
        />
        <path d="M-14,-39 Q0,-45 14,-39" fill="none" stroke={palette.hairHighlight} strokeWidth="2.2" strokeLinecap="round" opacity="0.92" />
        {/* Sculpted side-swept blonde curls framing cheeks */}
        <path d="M-22,-20 C-24,-10 -22,-1 -17,6 L-15,-8 Z" fill={palette.hair} />
        <path d="M22,-20 C24,-10 22,-1 17,6 L15,-8 Z" fill={palette.hair} />
      </g>
    );
  }

  if (hairStyle === "haymitch-locks") {
    return (
      <g>
        {/* Exact Shot 1 swept golden-blond crown hair & wind-blown left cowlicks */}
        <path
          d="M-21,-22 C-26,-38 -14,-49 -2,-48 C10,-50 23,-40 21,-23 C14,-31 6,-35 -3,-33 C-10,-35 -16,-31 -21,-22 Z"
          fill={palette.hair}
          stroke="#0E0A08"
          strokeWidth="1.05"
        />
        <path
          d="M-12,-44 Q-26,-48 -33,-38 Q-23,-38 -16,-32"
          fill={palette.hair}
          stroke="#0E0A08"
          strokeWidth="1.05"
        />
        <path
          d="M-4,-47 Q-18,-56 -28,-48"
          fill="none"
          stroke={palette.hairHighlight}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M4,-44 Q14,-46 18,-34"
          fill="none"
          stroke={palette.hairHighlight}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </g>
    );
  }

  return null;
};
