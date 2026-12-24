import React from "react";
import { type ClockMoodPalette } from "../../logic/clockState";
import {
  type ClockExtraObjectId,
  type ClockLandmarkId,
} from "../../logic/clockLandmarks";

interface ClockTributePedestalProps {
  mood: ClockMoodPalette;
  enabledObjects?: Partial<Record<ClockExtraObjectId, boolean>>;
  animate: boolean;
  onSelectLandmark?: (id: ClockLandmarkId) => void;
}

const CENTER_X = 343;

function mkClick(id: ClockLandmarkId, cb?: (id: ClockLandmarkId) => void) {
  return cb ? { className: "cursor-pointer", onClick: () => cb(id) } : {};
}

/**
 * First-Person Tribute Launch Pedestal Deck at the bottom of the viewport:
 * Puts the viewer directly ON the circular stone & hydraulic metal platform in the water,
 * with rippling surf around the rim, glowing countdown track, and optional gear right by your feet.
 */
export const ClockTributePovForeground: React.FC<ClockTributePedestalProps> = ({
  mood,
  enabledObjects,
  animate,
  onSelectLandmark,
}) => {
  const showFlare = enabledObjects?.clock_beacon_flare !== false;
  const showSpile = enabledObjects?.clock_spile_tap !== false;

  return (
    <g>
      {/* Rippling saltwater foam washing around your circular pedestal base */}
      <ellipse
        cx={CENTER_X}
        cy={388}
        rx={218}
        ry={50}
        fill={mood.foam}
        opacity="0.34"
        className={animate ? "anim-wave-crest" : undefined}
      />
      <ellipse
        cx={CENTER_X}
        cy={389}
        rx={204}
        ry={46}
        fill="#080B11"
        opacity="0.54"
      />

      {/* Immediate Foreground Tribute Pedestal Platform (clickable!) */}
      <g {...mkClick("clock_tribute_pedestals", onSelectLandmark)}>
        {/* Outer chiseled volcanic basalt stone collar */}
        <ellipse
          cx={CENTER_X}
          cy={390}
          rx={196}
          ry={44}
          fill={mood.rockDark}
          stroke={mood.rockLit}
          strokeWidth="2.2"
        />
        {/* Sculpted top stone bevel rim */}
        <ellipse
          cx={CENTER_X}
          cy={392}
          rx={182}
          ry={39}
          fill={mood.rockMid}
        />

        {/* Recessed Glowing Launch Countdown Perimeter Ring */}
        <ellipse
          cx={CENTER_X}
          cy={393}
          rx={154}
          ry={32}
          fill="none"
          stroke={mood.sunGlow}
          strokeWidth="2.4"
          strokeDasharray="16 8"
          opacity="0.82"
          className={animate ? "anim-glow" : undefined}
        />

        {/* Brushed Steel Hydraulic Tribute Lift Plate */}
        <ellipse
          cx={CENTER_X}
          cy={394}
          rx={144}
          ry={29}
          fill="#262C36"
          stroke="#727E8E"
          strokeWidth="1.4"
        />
        <ellipse
          cx={CENTER_X}
          cy={395}
          rx={112}
          ry={21}
          fill="#1D222B"
          stroke="#4F5968"
          strokeWidth="1"
        />

        {/* Radial hydraulic plate panel seams & bolts */}
        <g stroke="#5E6878" strokeWidth="1.2" opacity="0.65">
          <line x1={CENTER_X} y1={365} x2={CENTER_X} y2={386} />
          <line x1={CENTER_X - 78} y1={370} x2={CENTER_X - 42} y2={386} />
          <line x1={CENTER_X + 78} y1={370} x2={CENTER_X + 42} y2={386} />
        </g>
        <g fill="#9DA8B8" opacity="0.72">
          <circle cx={216} cy={381} r="2.2" />
          <circle cx={274} cy={369} r="2.2" />
          <circle cx={343} cy={366} r="2.2" />
          <circle cx={412} cy={369} r="2.2" />
          <circle cx={470} cy={381} r="2.2" />
        </g>

        {/* Wet sky specular glint on your stone pedestal front edge */}
        <path
          d="M174,376 Q258,348 343,347 Q428,348 512,376"
          fill="none"
          stroke={mood.cornRim}
          strokeWidth="1.5"
          opacity="0.52"
        />
      </g>

      {/* Optional Survival Gear perched on your pedestal's outer stone lip */}
      {showSpile && (
        <g transform="translate(216, 366)" {...mkClick("clock_spile_tap", onSelectLandmark)}>
          <ellipse cx="2" cy="8" rx="14" ry="3.4" fill="#07090D" opacity="0.52" />
          <polygon points="-13,3 0,-1 1,4 -12,7" fill="#DFE7F0" stroke="#4D5763" strokeWidth="0.8" />
          <circle cx="8" cy="1" r="7.4" fill="#6E5A42" stroke="#362B1E" strokeWidth="1" />
          <circle cx="8" cy="1" r="4.8" fill="#8C7659" />
          <rect x="6" y="-8" width="3.8" height="2.8" rx="0.7" fill="#B8C2CC" />
        </g>
      )}

      {showFlare && (
        <g transform="translate(466, 366)" {...mkClick("clock_beacon_flare", onSelectLandmark)}>
          <ellipse cx="0" cy="8" rx="13" ry="3.2" fill="#07090D" opacity="0.52" />
          <g
            fill="none"
            stroke="#FF8570"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity="0.48"
            className={animate ? "anim-smoke" : undefined}
          >
            <path d="M4,-2 Q11,-14 6,-24 Q2,-34 10,-42" />
          </g>
          <rect
            x="-10"
            y="1"
            width="16"
            height="4.8"
            rx="1.5"
            fill="#B52B2B"
            stroke="#261212"
            strokeWidth="0.9"
            transform="rotate(-16 0 3)"
          />
          <circle
            cx="6"
            cy="-1"
            r="6.2"
            fill="#FF573B"
            opacity="0.52"
            className={animate ? "anim-glow" : undefined}
          />
          <circle cx="6" cy="-1" r="2.5" fill="#FFF2B8" />
        </g>
      )}
    </g>
  );
};
