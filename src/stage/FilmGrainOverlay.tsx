import React, { useEffect, useState } from "react";

export interface FilmGrainOverlayProps {
  enabled: boolean;
  intensity?: number; // 0 .. 1
  animate?: boolean;
  idPrefix: string;
}

/**
 * Reusable Analog Cinema Film Grain overlay for 2.5D Doomstyle stages.
 * Uses crisp SVG feTurbulence fractal noise stepped at ~10fps (matching cutout cadence)
 * so grain feels organic and tactile without GPU/software-WebGL overhead.
 */
export const FilmGrainOverlay: React.FC<FilmGrainOverlayProps> = ({
  enabled,
  intensity = 0.34,
  animate = true,
  idPrefix,
}) => {
  const [seed, setSeed] = useState(11);

  useEffect(() => {
    if (!enabled || !animate) return;
    const id = window.setInterval(() => {
      setSeed((prev) => ((prev * 7 + 3) % 89) + 1);
    }, 115);
    return () => window.clearInterval(id);
  }, [enabled, animate]);

  if (!enabled || intensity <= 0.01) return null;

  const clamped = Math.min(1, Math.max(0, intensity));
  const opacity = 0.12 + clamped * 0.36;

  return (
    <div
      className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
      data-testid="film-grain-overlay"
      aria-hidden="true"
      style={{
        opacity,
        mixBlendMode: "soft-light",
      }}
    >
      <svg className="h-full w-full" preserveAspectRatio="none">
        <defs>
          <filter id={`${idPrefix}-film-grain`} x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.76"
              numOctaves="3"
              seed={seed}
              stitchTiles="stitch"
              result="noise"
            />
            <feColorMatrix type="saturate" values="0" in="noise" result="mono" />
            <feComponentTransfer in="mono">
              <feFuncR type="linear" slope="1.75" intercept="-0.38" />
              <feFuncG type="linear" slope="1.75" intercept="-0.38" />
              <feFuncB type="linear" slope="1.75" intercept="-0.38" />
            </feComponentTransfer>
          </filter>
        </defs>
        <rect width="100%" height="100%" filter={`url(#${idPrefix}-film-grain)`} />
      </svg>
    </div>
  );
};
