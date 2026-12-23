import React from "react";
import {
  type CutoutEyeState,
  type CutoutMouthShape,
  type ResolvedCharacterConfig,
} from "./types";

export const MouthCutout: React.FC<{
  shape: CutoutMouthShape;
  isFriendly: boolean;
  isHalfRight?: boolean;
}> = ({ shape, isFriendly, isHalfRight = false }) => {
  if (shape === "small") {
    return (
      <g>
        <ellipse cx="0" cy="-7.6" rx="3.9" ry="2.8" fill="#220E14" />
        <rect x="-2.5" y="-9.6" width="5" height="1.5" rx="0.5" fill="#FAF6EC" />
      </g>
    );
  }
  if (shape === "open") {
    return (
      <g>
        <path d="M-6.4,-9.8 L6.4,-9.8 Q6.8,-3.5 0,-3.5 Q-6.8,-3.5 -6.4,-9.8 Z" fill="#220E14" />
        <rect x="-5.2" y="-9.6" width="10.4" height="2.1" rx="0.5" fill="#FAF6EC" />
        <ellipse cx="0" cy="-4.7" rx="3.8" ry="1.4" fill="#C94B5A" />
      </g>
    );
  }
  if (shape === "wide") {
    return (
      <g>
        <path d="M-8.8,-10.4 L8.8,-10.4 Q8.4,-2.1 0,-2.1 Q-8.4,-2.1 -8.8,-10.4 Z" fill="#220E14" />
        <rect x="-7.4" y="-10.2" width="14.8" height="2.3" rx="0.6" fill="#FAF6EC" />
        <ellipse cx="0" cy="-3.5" rx="5.3" ry="1.7" fill="#D15464" />
      </g>
    );
  }
  if (shape === "ooh") {
    return (
      <g>
        <circle cx="0" cy="-7.1" r="3.4" fill="#220E14" />
        <ellipse cx="0" cy="-5.2" rx="1.7" ry="0.9" fill="#B84654" opacity="0.8" />
      </g>
    );
  }
  return (
    <g>
      <path
        d={
          isHalfRight
            ? "M-0.5,-8.5 Q4.5,-9.8 8.2,-7.6"
            : isFriendly
              ? "M-6.8,-8.8 Q0,-4.4 6.8,-8.8"
              : "M-6.6,-7.7 Q0,-10.9 6.6,-7.7"
        }
        fill="none"
        stroke="#26161A"
        strokeWidth="2.05"
        strokeLinecap="round"
      />
      {/* Subtle lower lip shadow giving painted depth */}
      <path
        d={
          isHalfRight
            ? "M0.8,-6.8 Q4.2,-7.6 6.8,-6.2"
            : isFriendly
              ? "M-3.2,-4.7 Q0,-3.8 3.2,-4.7"
              : "M-3.4,-6.5 Q0,-7.5 3.4,-6.5"
        }
        fill="none"
        stroke="#1C1018"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.28"
      />
    </g>
  );
};

export const EyesCutout: React.FC<{
  eyeState: CutoutEyeState;
  eyeStyle: ResolvedCharacterConfig["definition"]["anatomy"]["eyeStyle"];
  palette: ResolvedCharacterConfig["palette"];
  showHumanLeft: boolean;
  fireOnRight: boolean;
}> = ({ eyeState, eyeStyle, palette, showHumanLeft, fireOnRight }) => {
  const isGold = eyeStyle === "glow-gold";
  const isCosmicWhite = eyeStyle === "cosmic-white";
  const browLift = eyeState === "wide" ? -3.4 : eyeState === "angry" ? 2.4 : 0;
  const glintOffsetX = fireOnRight ? 0.95 : -0.95;

  if (eyeState === "squint") {
    return (
      <g>
        {showHumanLeft && (
          <line
            x1="-13.6"
            y1="-21.4"
            x2="-1.6"
            y2="-21.4"
            stroke={isCosmicWhite ? "#FFFFFF" : "#1E1C24"}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        )}
        <line
          x1="1.6"
          y1="-21.4"
          x2="13.6"
          y2="-21.4"
          stroke={isCosmicWhite ? "#FFFFFF" : "#1E1C24"}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {showHumanLeft && (
          <path d="M-14.2,-27.4 Q-7.6,-28.8 -2,-26.8" fill="none" stroke={palette.brow} strokeWidth="2.2" strokeLinecap="round" />
        )}
        <path d="M2,-26.8 Q7.6,-28.8 14.2,-27.4" fill="none" stroke={palette.brow} strokeWidth="2.2" strokeLinecap="round" />
      </g>
    );
  }

  const eyeRadiusY = eyeState === "wide" ? 6.5 : isCosmicWhite ? 3.5 : 4.2;
  const pupilRadius = eyeState === "wide" ? 1.15 : 1.35;

  const renderEye = (dir: -1 | 1) => {
    const cx = dir * 7.4;
    const irisX = dir * 6.9 + (fireOnRight ? 0.4 : -0.4);
    const browD =
      eyeState === "angry"
        ? dir === -1
          ? "M-14.6,-29.2 L-1.6,-24.6"
          : "M14.6,-29.2 L1.6,-24.6"
        : dir === -1
          ? `M-14.4,${-27.2 + browLift} Q-7.5,${-31.6 + browLift} -1.6,${-27.2 + browLift}`
          : `M1.6,${-27.2 + browLift} Q7.5,${-31.6 + browLift} 14.4,${-27.2 + browLift}`;

    if (isCosmicWhite) {
      return (
        <g key={dir}>
          <ellipse cx={cx} cy="-21.2" rx="7.6" ry={eyeRadiusY + 1.6} fill={palette.auraPrimary} opacity="0.34" />
          <path
            d={
              dir === -1
                ? `M-14.2,-21.4 Q-7.4,${-21.4 - eyeRadiusY * 1.4} -1.4,-20.2 Q-7.4,${-21.4 + eyeRadiusY * 1.25} -14.2,-21.4 Z`
                : `M14.2,-21.4 Q7.4,${-21.4 - eyeRadiusY * 1.4} 1.4,-20.2 Q7.4,${-21.4 + eyeRadiusY * 1.25} 14.2,-21.4 Z`
            }
            fill="#FFFFFF"
          />
          <path d={browD} fill="none" stroke={palette.brow} strokeWidth="1.9" strokeLinecap="round" opacity="0.72" />
        </g>
      );
    }

    return (
      <g key={dir}>
        {/* Subtle warm/cool eye socket depth */}
        <ellipse cx={cx} cy="-20.8" rx={7.8} ry={eyeRadiusY + 1.3} fill={palette.skinShadow} opacity="0.28" />
        <ellipse cx={cx} cy="-21.2" rx={isGold ? 6.6 : 7.1} ry={eyeRadiusY} fill={palette.eyeWhite} />
        {/* Soft upper lid cast shadow across eyeball */}
        {eyeState !== "wide" && (
          <>
            <rect x={dir === -1 ? -14.8 : 0.3} y="-26.4" width="14.5" height="3.3" fill={palette.skinMid} />
            <line
              x1={dir === -1 ? -14.2 : 0.8}
              y1="-23.2"
              x2={dir === -1 ? -0.8 : 14.2}
              y2="-23.2"
              stroke={palette.skinShadow}
              strokeWidth="1.2"
              opacity="0.72"
            />
          </>
        )}
        {/* Layered Iris + Pupil + Warm Campfire Glint */}
        {isGold ? (
          <>
            <circle cx={irisX} cy="-21.1" r="3.4" fill="#FFA81F" opacity="0.45" />
            <circle cx={irisX} cy="-21.1" r="2.7" fill={palette.eyeIris} />
            <ellipse cx={irisX} cy="-21.1" rx="0.9" ry="2.2" fill="#3B1F04" opacity="0.45" />
            <circle cx={irisX + glintOffsetX} cy="-22.2" r="0.85" fill="#FFFBE0" />
          </>
        ) : (
          <>
            <circle cx={irisX} cy="-21.1" r="2.8" fill={palette.eyeIris} opacity="0.85" />
            <circle cx={irisX} cy="-21.1" r="2.2" fill={palette.eyeIris} />
            <circle cx={irisX} cy="-21.1" r={pupilRadius} fill="#14171E" />
            <circle cx={irisX + glintOffsetX} cy="-22.2" r="0.78" fill="#FFF2C2" />
            <circle cx={irisX - glintOffsetX * 0.7} cy="-20.1" r="0.4" fill="#FFFFFF" opacity="0.65" />
          </>
        )}
        <path d={browD} fill="none" stroke={palette.brow} strokeWidth="2.35" strokeLinecap="round" />
      </g>
    );
  };

  return (
    <g>
      {showHumanLeft && renderEye(-1)}
      {renderEye(1)}
    </g>
  );
};
