import React from "react";
import { type ResolvedCharacterConfig } from "./types";

interface RigMountPropProps {
  config: ResolvedCharacterConfig;
  pid: string;
  animate: boolean;
  fireOnRight: boolean;
  surfing?: boolean;
}

/**
 * Reusable Rideable / Hovering 2.5D Mount Props seated cleanly beneath a character's feet.
 * Currently powers Silver Surfer's liquid-chrome Cosmic Surfboard with plasma wake.
 */
export const RigMountProp: React.FC<RigMountPropProps> = ({
  config,
  pid,
  animate,
  fireOnRight,
  surfing = false,
}) => {
  if (config.mountProp !== "cosmic-surfboard") return null;

  const { palette, variant } = config;
  const isPowerCosmic = variant.id === "cosmic";
  const isBlack = variant.id === "black";
  const noseDir = fireOnRight ? 1 : -1;
  const sx = surfing ? noseDir * 1.18 : noseDir;
  const sy = surfing ? 1.08 : 1;

  return (
    <g transform={`scale(${sx}, ${sy})`}>
      {/* Power Cosmic Hover Wake & Energy Slipstream beneath the Board */}
      <g className={animate ? "anim-smoke" : undefined}>
        <ellipse
          cx="-12"
          cy="11.5"
          rx={isPowerCosmic ? 58 : 48}
          ry={isPowerCosmic ? 9.5 : 6.8}
          fill={palette.auraPrimary}
          opacity={isPowerCosmic ? 0.42 : 0.24}
        />
        <path
          d="M-66,7 C-44,10 -18,11 16,9 C38,7.5 52,5 62,3"
          fill="none"
          stroke={palette.auraPrimary}
          strokeWidth={isPowerCosmic ? "3.2" : "1.8"}
          strokeLinecap="round"
          opacity={isPowerCosmic ? 0.82 : 0.56}
        />
        <path
          d="M-76,9.5 C-56,12.5 -32,13 -8,11.5"
          fill="none"
          stroke={palette.auraSecondary}
          strokeWidth="1.5"
          strokeDasharray="10 6 4 6"
          strokeLinecap="round"
          opacity={isPowerCosmic ? 0.9 : 0.62}
        />
      </g>

      {/* 2.5D Sculpted Cosmic Surfboard Underside Rail (gives solid thickness!) */}
      <path
        d="M-56,4.5 C-36,12.5 22,12.5 58,3.2 C62,2.1 62,0.2 57,-0.6 C24,6.2 -34,6.4 -54,1.2 C-58,1.8 -58,3.6 -56,4.5 Z"
        fill={isBlack ? "#0F1322" : surfing ? "#2E4A6B" : "#566885"}
      />

      {/* Sleek Tapered Liquid-Chrome Top Deck */}
      <path
        d="M-57,1.4 C-38,-6.2 18,-6.6 56,-1.6 C61,-0.9 62,1.2 57,2.4 C22,9.2 -36,9.2 -56,3.8 C-59,3 -59,2.1 -57,1.4 Z"
        fill={`url(#${pid}-suit)`}
      />
      <path
        d="M-57,1.4 C-38,-6.2 18,-6.6 56,-1.6 C61,-0.9 62,1.2 57,2.4 C22,9.2 -36,9.2 -56,3.8 C-59,3 -59,2.1 -57,1.4 Z"
        fill={`url(#${pid}-tex-chrome)`}
      />

      {/* Specular Spine & Cosmic Edge Highlights */}
      <path
        d="M-48,0.8 C-22,-3.2 18,-3.5 52,-0.5"
        fill="none"
        stroke={isBlack ? palette.auraPrimary : "#FFFFFF"}
        strokeWidth={isPowerCosmic ? "2.1" : "1.6"}
        strokeLinecap="round"
        opacity={isBlack ? 0.72 : 0.88}
      />
      <path
        d="M-46,4.2 C-16,7.4 20,7.2 51,1.6"
        fill="none"
        stroke={palette.rimLight}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.72"
      />

      {/* Subtle Standing / Surfing Contact Shadow of Surfer's Feet on Chrome Deck */}
      <ellipse cx={surfing ? -17 : -10} cy="2" rx="9" ry="2.2" fill="#0B1120" opacity="0.34" />
      <ellipse cx={surfing ? 15 : 10} cy="2" rx="9" ry="2.2" fill="#0B1120" opacity="0.34" />

      {/* Cosmic Star Sparkles orbiting board tip */}
      <path
        d="M64,-2 L65.2,0.8 L68,2 L65.2,3.2 L64,6 L62.8,3.2 L60,2 L62.8,0.8 Z"
        fill={palette.auraSecondary}
        opacity={isPowerCosmic ? 0.95 : 0.76}
      />
    </g>
  );
};

interface RigAuraOverlayProps {
  config: ResolvedCharacterConfig;
  isIdle: boolean;
  animate: boolean;
}

/**
 * Reusable Head/Body Character Auras (Magic Mint, Magnetic Field, Bamf Puff, Temporal Ring, Power Cosmic).
 */
export const RigAuraOverlay: React.FC<RigAuraOverlayProps> = ({
  config,
  isIdle,
  animate,
}) => {
  const { aura, palette, variant } = config;
  if (aura === "none") return null;

  if (aura === "magic-mint" && isIdle) {
    return (
      <g className={animate ? "anim-smoke" : undefined} opacity="0.82">
        <path
          d="M28,-36 C26,-40 30,-43 33,-41 C36,-43 40,-40 38,-36 C40,-33 36,-31 33,-32 C30,-31 26,-33 28,-36 Z"
          fill={palette.auraPrimary}
        />
        <path
          d="M-33,-49 L-31.8,-45.5 L-28.5,-44.3 L-31.8,-43.1 L-33,-39.8 L-34.2,-43.1 L-37.5,-44.3 L-34.2,-45.5 Z"
          fill={palette.auraSecondary}
          opacity="0.88"
        />
      </g>
    );
  }

  if (aura === "magnetic" && isIdle) {
    return (
      <g className={animate ? "anim-smoke" : undefined} opacity="0.82">
        <ellipse
          cx="-29"
          cy="-42"
          rx="7"
          ry="2.6"
          fill="none"
          stroke={palette.auraPrimary}
          strokeWidth="1.4"
          transform="rotate(-24 -29 -42)"
        />
        <path
          d="M-29,-54 L-28,-51 L-25,-50 L-28,-49 L-29,-46 L-30,-49 L-33,-50 L-30,-51 Z"
          fill={palette.auraSecondary}
        />
      </g>
    );
  }

  if (aura === "bamf" && isIdle) {
    return (
      <g className={animate ? "anim-smoke" : undefined} opacity="0.78">
        <path
          d="M24,-40 C22,-45 27,-48 31,-45 C35,-48 40,-44 37,-39 C40,-35 35,-32 31,-34 C26,-32 21,-35 24,-40 Z"
          fill={palette.auraPrimary}
        />
        <path
          d="M-26,-48 L-24.8,-44.5 L-21.5,-43.3 L-24.8,-42.1 L-26,-38.8 L-27.2,-42.1 L-30.5,-43.3 L-27.2,-44.5 Z"
          fill={palette.auraSecondary}
        />
      </g>
    );
  }

  if (aura === "temporal-gold" || aura === "temporal-blue") {
    return (
      <g className={animate ? "anim-smoke" : undefined} opacity="0.85">
        <ellipse
          cx="0"
          cy="-56"
          rx="28"
          ry="5.5"
          fill="none"
          stroke={palette.auraPrimary}
          strokeWidth="1.5"
          strokeDasharray="16 6 5 6"
        />
        <circle cx="-26" cy="-54" r="1.8" fill={palette.auraSecondary} />
        <circle cx="24" cy="-58" r="1.4" fill={palette.auraSecondary} />
      </g>
    );
  }

  if (aura === "power-cosmic") {
    const intense = variant.id === "cosmic";
    return (
      <g className={animate ? "anim-smoke" : undefined} opacity={intense ? 0.94 : 0.78}>
        {/* Starlight Cosmic Orbit Ring */}
        <ellipse
          cx="0"
          cy="-22"
          rx={intense ? 34 : 30}
          ry={intense ? 11 : 8.5}
          fill="none"
          stroke={palette.auraPrimary}
          strokeWidth={intense ? "1.6" : "1.1"}
          strokeDasharray="14 8 4 8"
          transform="rotate(-16 0 -22)"
          opacity={intense ? 0.88 : 0.52}
        />
        {/* Four-point Jack Kirby Cosmic Sparkles */}
        <path
          d="M29,-44 L30.4,-40.4 L34,-39 L30.4,-37.6 L29,-34 L27.6,-37.6 L24,-39 L27.6,-40.4 Z"
          fill={palette.auraSecondary}
        />
        <path
          d="M-30,-34 L-29.1,-31.5 L-26.6,-30.6 L-29.1,-29.7 L-30,-27.2 L-30.9,-29.7 L-33.4,-30.6 L-30.9,-31.5 Z"
          fill={palette.auraPrimary}
        />
        {intense && (
          <circle cx="0" cy="-49" r="2.2" fill="#FFFFFF" opacity="0.92" />
        )}
      </g>
    );
  }

  return null;
};
