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
        <ellipse cx="0" cy="-7.6" rx="3.9" ry="2.6" fill="#220E14" />
        <rect x="-2.4" y="-9.5" width="4.8" height="1.4" rx="0.5" fill="#FAF6EC" />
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
  if (shape === "scream") {
    return (
      <g>
        <path d="M-6.8,-4.2 Q-7.2,-11.2 0,-11.4 Q7.2,-11.2 6.8,-4.2 Q3.5,-2.6 0,-2.6 Q-3.5,-2.6 -6.8,-4.2 Z" fill="#1C090F" />
        <ellipse cx="0" cy="-4.5" rx="3.8" ry="1.5" fill="#A63242" opacity="0.88" />
        <path d="M-4.6,-9.8 Q0,-10.6 4.6,-9.8" fill="none" stroke="#E8E2D8" strokeWidth="1.2" opacity="0.72" />
      </g>
    );
  }
  if (shape === "gasp") {
    return (
      <g>
        <ellipse cx="0" cy="-7.2" rx="4.2" ry="5.0" fill="#1F0B12" />
        <ellipse cx="0" cy="-4.2" rx="2.2" ry="1.2" fill="#A83A4A" opacity="0.8" />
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
  if (shape === "frown") {
    return (
      <g>
        <path d="M-6.8,-5.2 Q0,-11.4 6.8,-5.2" fill="none" stroke="#241317" strokeWidth="2.15" strokeLinecap="round" />
        <path d="M-3.5,-5.0 Q0,-6.8 3.5,-5.0" fill="none" stroke="#1C1018" strokeWidth="0.85" opacity="0.32" />
      </g>
    );
  }
  if (shape === "grit") {
    return (
      <g>
        <rect x="-6.4" y="-9.2" width="12.8" height="3.8" rx="1.4" fill="#F2EDE4" stroke="#241317" strokeWidth="1.5" />
        <line x1="-6" y1="-7.3" x2="6" y2="-7.3" stroke="#362228" strokeWidth="1.05" />
        <line x1="-2.2" y1="-9.0" x2="-2.2" y2="-5.6" stroke="#8C7E76" strokeWidth="0.8" opacity="0.7" />
        <line x1="2.2" y1="-9.0" x2="2.2" y2="-5.6" stroke="#8C7E76" strokeWidth="0.8" opacity="0.7" />
      </g>
    );
  }
  if (shape === "smirk") {
    return (
      <g>
        <path d="M-5.8,-7.2 Q1.2,-6.0 6.8,-10.2" fill="none" stroke="#261419" strokeWidth="2.05" strokeLinecap="round" />
        <path d="M5.6,-10.9 L7.6,-9.4" fill="none" stroke="#261419" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
      </g>
    );
  }
  if (shape === "wavy") {
    return (
      <path
        d="M-6.4,-7.0 Q-4.2,-9.2 -2.0,-7.0 Q0.2,-4.8 2.4,-7.0 Q4.6,-9.2 6.4,-7.0"
        fill="none"
        stroke="#241317"
        strokeWidth="1.95"
        strokeLinecap="round"
      />
    );
  }
  if (shape === "flat") {
    return (
      <g>
        <line x1="-5.6" y1="-7.5" x2="5.6" y2="-7.5" stroke="#26161A" strokeWidth="2.0" strokeLinecap="round" />
        <line x1="-2.6" y1="-5.6" x2="2.6" y2="-5.6" stroke="#1C1018" strokeWidth="0.85" opacity="0.28" />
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
  const glintOffsetX = fireOnRight ? 0.95 : -0.95;

  if (eyeState === "closed") {
    return (
      <g>
        {showHumanLeft && (
          <>
            <path d="M-13.6,-21.4 Q-7.6,-17.8 -1.8,-21.4" fill="none" stroke="#1E1C24" strokeWidth="2.1" strokeLinecap="round" />
            <path d="M-13.8,-27.4 Q-7.8,-28.2 -2.2,-26.8" fill="none" stroke={palette.brow} strokeWidth="1.9" strokeLinecap="round" opacity="0.82" />
          </>
        )}
        <path d="M1.8,-21.4 Q7.6,-17.8 13.6,-21.4" fill="none" stroke="#1E1C24" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M2.2,-26.8 Q7.8,-28.2 13.8,-27.4" fill="none" stroke={palette.brow} strokeWidth="1.9" strokeLinecap="round" opacity="0.82" />
      </g>
    );
  }

  if (eyeState === "squint") {
    return (
      <g>
        {showHumanLeft && (
          <line x1="-13.6" y1="-21.4" x2="-1.6" y2="-21.4" stroke={isCosmicWhite ? "#FFFFFF" : "#1E1C24"} strokeWidth="2.5" strokeLinecap="round" />
        )}
        <line x1="1.6" y1="-21.4" x2="13.6" y2="-21.4" stroke={isCosmicWhite ? "#FFFFFF" : "#1E1C24"} strokeWidth="2.5" strokeLinecap="round" />
        {showHumanLeft && (
          <path d="M-14.2,-26.6 Q-7.6,-25.0 -2.0,-26.2" fill="none" stroke={palette.brow} strokeWidth="2.2" strokeLinecap="round" />
        )}
        <path d="M2.0,-26.2 Q7.6,-25.0 14.2,-26.6" fill="none" stroke={palette.brow} strokeWidth="2.2" strokeLinecap="round" />
      </g>
    );
  }

  const isWide = eyeState === "wide" || eyeState === "terrified";
  const isGrieving = eyeState === "grieving";
  const isDowncast = eyeState === "downcast";
  const isGlare = eyeState === "glare";
  const isSideEye = eyeState === "side-eye";
  const isSmirkEye = eyeState === "smirk-eye";

  const browLift = isWide ? -3.4 : eyeState === "angry" || isGlare ? 2.2 : 0;
  const eyeRadiusY = isWide ? 6.6 : isGlare ? 3.2 : isDowncast ? 3.5 : isCosmicWhite ? 3.5 : 4.3;
  const pupilRadius = eyeState === "terrified" ? 0.95 : eyeState === "wide" ? 1.15 : isGlare ? 1.2 : 1.35;

  const renderEye = (dir: -1 | 1) => {
    const cx = dir * 7.4;
    const gazeShiftX = isSideEye ? (fireOnRight ? 3.1 : -3.1) : fireOnRight ? 0.4 : -0.4;
    const gazeShiftY = isDowncast ? 1.6 : isGrieving ? 0.8 : 0;
    const irisX = dir * 6.9 + gazeShiftX;
    const irisY = -21.1 + gazeShiftY;

    let browD: string;
    if (eyeState === "angry" || isGlare) {
      browD = dir === -1 ? "M-14.6,-29.2 L-1.6,-24.2" : "M14.6,-29.2 L1.6,-24.2";
    } else if (isGrieving || isDowncast) {
      browD = dir === -1 ? "M-14.4,-25.4 Q-8.2,-27.4 -1.8,-30.8" : "M14.4,-25.4 Q8.2,-27.4 1.8,-30.8";
    } else if (eyeState === "terrified") {
      browD = dir === -1 ? "M-14.4,-28.4 Q-8.2,-33.8 -1.8,-32.2" : "M14.4,-28.4 Q8.2,-33.8 1.8,-32.2";
    } else if (isSmirkEye) {
      browD = dir === -1 ? "M-14.2,-27.6 Q-7.8,-26.0 -1.8,-24.8" : "M1.8,-27.8 Q8.2,-33.4 14.4,-29.0";
    } else {
      browD =
        dir === -1
          ? `M-14.4,${-27.2 + browLift} Q-7.5,${-31.6 + browLift} -1.6,${-27.2 + browLift}`
          : `M1.6,${-27.2 + browLift} Q7.5,${-31.6 + browLift} 14.4,${-27.2 + browLift}`;
    }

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
        <ellipse cx={cx} cy="-20.8" rx={7.8} ry={eyeRadiusY + 1.3} fill={palette.skinShadow} opacity="0.28" />
        <ellipse cx={cx} cy="-21.2" rx={isGold ? 6.6 : 7.1} ry={eyeRadiusY} fill={palette.eyeWhite} />
        {/* Heavy upper eyelid for glare, downcast, smirk-eye, and neutral */}
        {!isWide && (
          <>
            <rect
              x={dir === -1 ? -14.8 : 0.3}
              y={isGlare || isDowncast ? "-26.6" : "-26.4"}
              width="14.5"
              height={isGlare ? "4.6" : isDowncast ? "4.4" : isSmirkEye && dir === -1 ? "4.4" : "3.3"}
              fill={palette.skinMid}
            />
            <line
              x1={dir === -1 ? -14.2 : 0.8}
              y1={isGlare || isDowncast ? "-22.2" : "-23.2"}
              x2={dir === -1 ? -0.8 : 14.2}
              y2={isGlare || isDowncast ? "-22.2" : "-23.2"}
              stroke={palette.skinShadow}
              strokeWidth="1.25"
              opacity="0.78"
            />
          </>
        )}
        {/* Watery tear meniscus + tear streak when grieving */}
        {isGrieving && (
          <g>
            <path d={`M${cx - 5.4},-17.6 Q${cx},-15.4 ${cx + 5.4},-17.6`} fill="none" stroke="#B8E6FF" strokeWidth="1.45" opacity="0.88" />
            <path
              d={`M${cx + dir * 2.2},-16.8 Q${cx + dir * 3.0},-13.2 ${cx + dir * 2.4},-10.8`}
              fill="none"
              stroke="#C9EEFF"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.85"
            />
            <circle cx={cx + dir * 2.4} cy="-10.2" r="1.15" fill="#DFF5FF" opacity="0.92" />
          </g>
        )}
        {/* Subtle under-eye dread bag on terrified */}
        {eyeState === "terrified" && (
          <path d={`M${cx - 4.8},-14.0 Q${cx},-12.8 ${cx + 4.8},-14.0`} fill="none" stroke={palette.skinShadow} strokeWidth="0.9" opacity="0.55" />
        )}
        {isGold ? (
          <>
            <circle cx={irisX} cy={irisY} r="3.4" fill="#FFA81F" opacity="0.45" />
            <circle cx={irisX} cy={irisY} r="2.7" fill={palette.eyeIris} />
            <ellipse cx={irisX} cy={irisY} rx="0.9" ry="2.2" fill="#3B1F04" opacity="0.45" />
            <circle cx={irisX + glintOffsetX} cy={irisY - 1.1} r="0.85" fill="#FFFBE0" />
          </>
        ) : (
          <>
            <circle cx={irisX} cy={irisY} r={eyeState === "terrified" ? "2.0" : "2.7"} fill={palette.eyeIris} opacity="0.88" />
            <circle cx={irisX} cy={irisY} r={eyeState === "terrified" ? "1.6" : "2.1"} fill={palette.eyeIris} />
            <circle cx={irisX} cy={irisY} r={pupilRadius} fill="#14171E" />
            <circle cx={irisX + glintOffsetX} cy={irisY - 1.05} r="0.78" fill="#FFF2C2" />
            <circle cx={irisX - glintOffsetX * 0.7} cy={irisY + 0.95} r="0.42" fill="#FFFFFF" opacity="0.72" />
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
