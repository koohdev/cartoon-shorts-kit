import React from "react";
import { type ClockMoodPalette } from "../../logic/clockState";
import { type ClockLandmarkId } from "../../logic/clockLandmarks";

interface ClockCornucopiaProps {
  idPrefix: string;
  mood: ClockMoodPalette;
  onSelectLandmark?: (id: ClockLandmarkId) => void;
}

/**
 * Hero brutalist faceted Cornucopia inspired directly by the 75th Hunger Games arena:
 * sharp cantilevered titanium-concrete blades jutting out over jagged dark volcanic basalt,
 * catching directional sky highlights with a deep recessed supply cavity inside the mouth.
 */
export const ClockCornucopia: React.FC<ClockCornucopiaProps> = ({
  idPrefix,
  mood,
  onSelectLandmark,
}) => {
  const clickCorn = onSelectLandmark
    ? {
        className: "cursor-pointer",
        onClick: () => onSelectLandmark("clock_cornucopia"),
      }
    : {};

  return (
    <g>
      {/* Wet sea-foam ring hugging the volcanic island base */}
      <ellipse cx="343" cy="342" rx="224" ry="38" fill={mood.foam} opacity="0.28" />
      <ellipse cx="343" cy="346" rx="212" ry="34" fill="#0B0E14" opacity="0.46" />

      {/* Main Jagged Volcanic Basalt Island Base */}
      <g>
        <path
          d="M92,386 L112,356 L142,334 L178,322 L222,306 L278,298 L342,294 L406,298 L466,308 L518,320 L558,340 L592,364 L610,386 Z"
          fill={mood.rockDark}
        />
        {/* Sculpted basalt facet ledges */}
        <polygon points="118,360 172,324 238,314 268,346 164,376" fill={`url(#${idPrefix}-rock-face)`} />
        <polygon points="222,308 308,296 364,316 322,352 248,334" fill={mood.rockMid} />
        <polygon points="344,296 436,304 494,332 426,356 350,322" fill={`url(#${idPrefix}-rock-face)`} />
        <polygon points="462,312 526,326 574,358 518,382 444,344" fill={mood.rockMid} />

        {/* Lit volcanic crest highlights */}
        <path
          d="M144,334 L182,322 L224,308 L280,299 L342,296 L406,300 L468,310 L516,322"
          fill="none"
          stroke={mood.rockLit}
          strokeWidth="2.2"
          opacity="0.78"
        />
        {/* Sharp craggy lava shards & rock cracks */}
        <polygon points="154,346 196,332 224,346 184,358" fill={mood.rockLit} opacity="0.34" />
        <polygon points="312,318 368,310 388,328 334,334" fill={mood.rockLit} opacity="0.32" />
        <polygon points="468,332 518,338 536,358 486,350" fill={mood.rockLit} opacity="0.38" />
        {/* Lower foreground basalt terrace where characters stand */}
        <path
          d="M138,386 L168,358 L244,346 L344,344 L444,346 L522,358 L558,386 Z"
          fill={mood.rockMid}
        />
        <path
          d="M174,358 Q258,342 344,343 Q434,342 516,358"
          fill="none"
          stroke={mood.rockLit}
          strokeWidth="1.6"
          opacity="0.52"
        />
      </g>

      {/* ==================== MONUMENTAL BRUTALIST CORNUCOPIA ==================== */}
      <g transform="translate(344, 294)" {...clickCorn}>
        {/* Ground contact shadow anchored tightly into basalt */}
        <ellipse cx="2" cy="8" rx="146" ry="20" fill="#07090D" opacity="0.68" />

        {/* Rear ascending brutalist spine fins (right skyline!) */}
        <polygon points="24,-10 102,-96 116,-88 52,-4" fill={`url(#${idPrefix}-corn-mid)`} />
        <polygon points="102,-96 116,-88 110,-48 64,-24" fill={mood.cornDark} />
        <line x1="26" y1="-12" x2="103" y2="-95" stroke={mood.cornRim} strokeWidth="1.8" opacity="0.88" />

        <polygon points="48,-2 152,-124 166,-116 74,4" fill={`url(#${idPrefix}-corn-lit)`} />
        <polygon points="152,-124 166,-116 146,-46 76,6" fill={`url(#${idPrefix}-corn-dark)`} />
        <line x1="50" y1="-4" x2="152" y2="-123" stroke={mood.cornRim} strokeWidth="2.1" opacity="0.92" />

        {/* Secondary mid-right angled buttress blade */}
        <polygon points="-12,-34 118,-78 134,-34 20,2" fill={`url(#${idPrefix}-corn-mid)`} />
        <polygon points="20,2 134,-34 114,4 16,12" fill={mood.cornDark} />
        <line x1="-10" y1="-34" x2="118" y2="-78" stroke={mood.cornRim} strokeWidth="1.5" opacity="0.72" />

        {/* Central Deep Shadowed Mouth Cavity */}
        <polygon points="-122,-42 -28,-66 28,-42 18,6 -112,8" fill="#101216" />
        {/* Internal architectural support beams inside the mouth */}
        <g stroke="#3A3F47" strokeWidth="2.2" opacity="0.85">
          <line x1="-96" y1="-36" x2="-96" y2="6" />
          <line x1="-70" y1="-44" x2="-70" y2="6" />
          <line x1="-42" y1="-52" x2="-42" y2="6" />
        </g>
        {/* Inner faint supply silhouettes tucked inside mouth */}
        <g opacity="0.72">
          <rect x="-88" y="-12" width="18" height="14" rx="1.2" fill="#6E7C88" />
          <rect x="-66" y="-8" width="15" height="11" rx="1" fill="#8C97A2" />
          <line x1="-54" y1="-28" x2="-48" y2="5" stroke="#BFC7CF" strokeWidth="1.4" />
          <line x1="-48" y1="-32" x2="-40" y2="5" stroke="#9AA4B0" strokeWidth="1.4" />
        </g>

        {/* Hero Left-Cantilevered Razor Blade Wing #1 (Upper Peak!) */}
        <polygon points="-164,-126 -144,-118 -24,-64 -52,-46" fill={`url(#${idPrefix}-corn-lit)`} />
        <polygon points="-164,-126 -52,-46 -64,-34 -158,-98" fill={mood.cornDark} />
        <line x1="-163" y1="-125" x2="-24" y2="-64" stroke={mood.cornRim} strokeWidth="2.2" opacity="0.95" />

        {/* Hero Left-Cantilevered Blade Wing #2 (Mid Shelf!) */}
        <polygon points="-132,-88 -12,-38 -26,-24 -128,-66" fill={`url(#${idPrefix}-corn-lit)`} />
        <polygon points="-132,-88 -128,-66 -122,-42 -26,-24" fill="#1C1F24" />
        <line x1="-131" y1="-87" x2="-12" y2="-38" stroke={mood.cornRim} strokeWidth="1.7" opacity="0.86" />

        {/* Hero Faceted Body Shell (Left Mouth Framing -> Center Crown -> Right Sweep) */}
        <polygon points="-46,-96 42,-58 62,4 -18,10 -58,-34" fill={`url(#${idPrefix}-corn-lit)`} />
        <polygon points="-58,-34 -18,10 18,8 -28,-46" fill={mood.cornDark} />
        <polygon points="-46,-96 42,-58 18,-36 -58,-58" fill={mood.cornRim} opacity="0.88" />

        {/* Lower Left Wedge Blade jutting over volcanic rock */}
        <polygon points="-118,-14 -4,-18 18,10 -96,12" fill={`url(#${idPrefix}-corn-mid)`} />
        <polygon points="-118,-14 -96,12 18,10 -12,-2" fill={mood.cornDark} />
        <line x1="-116" y1="-14" x2="-4" y2="-18" stroke={mood.cornRim} strokeWidth="1.3" opacity="0.7" />

        {/* Sweeping Lower Right Armor Skirt */}
        <polygon points="18,10 62,4 148,-42 126,12 42,16" fill={`url(#${idPrefix}-corn-mid)`} />
        <polygon points="18,10 42,16 126,12 88,4" fill={mood.cornDark} />
        <line x1="62" y1="4" x2="148" y2="-42" stroke={mood.cornRim} strokeWidth="1.6" opacity="0.84" />

        {/* Structural Seam Lines & Facet Bevels */}
        <g stroke={mood.cornRim} strokeWidth="0.9" opacity="0.46">
          <line x1="-46" y1="-96" x2="-18" y2="10" />
          <line x1="42" y1="-58" x2="42" y2="16" />
          <line x1="18" y1="-36" x2="62" y2="4" />
        </g>

        {/* Grounded Base Lava Stones overlapping lower Cornucopia skirt */}
        <polygon points="-122,10 -86,-2 -58,14 -116,18" fill={mood.rockDark} />
        <polygon points="-68,14 -34,2 -14,16 -56,22" fill={mood.rockMid} />
        <polygon points="24,14 66,2 98,16 56,22" fill={mood.rockDark} />
        <polygon points="88,12 124,0 148,16 106,22" fill={mood.rockMid} />
      </g>
    </g>
  );
};
