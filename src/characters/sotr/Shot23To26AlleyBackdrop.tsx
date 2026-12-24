import React from "react";
import { CrackedAlleyWallBackdrop } from "./props/Shot21To26Props";

/**
 * Shared continuous 2.5D District 12 alley-mouth street backdrop reused verbatim
 * across Shots 23, 24, 25, and 26 so the camera stays anchored at the exact same
 * location: cracked brick alley wall, flaking painted shutters, worried watching
 * faces peeking softly behind dusty paned glass, damp cobblestone/mud street, and gravel.
 */
export const Shot23To26AlleyBackdrop: React.FC<{ idPrefix: string }> = React.memo(({ idPrefix }) => (
  <g data-testid="shot23-26-alley-backdrop">
    <defs>
      <linearGradient id={`${idPrefix}-alley-mud-street`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#5A4C3E" />
        <stop offset="44%" stopColor="#42352A" />
        <stop offset="100%" stopColor="#261E17" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-window-glow`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#232B34" stopOpacity="0.92" />
        <stop offset="100%" stopColor="#14181F" stopOpacity="0.96" />
      </linearGradient>
    </defs>

    {/* Canonical cracked brick alley wall & side alley mouth */}
    <CrackedAlleyWallBackdrop idPrefix={idPrefix} />

    {/* Worried District 12 faces peeking quietly behind the dusty paned glass windows */}
    {[56, 168, 464, 578].map((wx, i) => (
      <g key={wx} transform={`translate(${wx}, 76)`} opacity="0.62">
        <rect x="2" y="2" width="52" height="68" fill={`url(#${idPrefix}-window-glow)`} />
        {/* Faint inner head & shoulders peeking near lower pane */}
        <g transform={`translate(${i % 2 === 0 ? 19 : 36}, 54)`}>
          <path d="M-12,16 C-12,6 -7,3 0,3 C7,3 12,6 12,16 Z" fill="#2A2628" />
          <ellipse cx="0" cy="-4" rx="7.2" ry="8.5" fill="#9E7E66" opacity="0.72" />
          <path d="M-7.5,-6 C-7.5,-13 7.5,-13 7.5,-6 Z" fill="#231D1A" />
          <circle cx="-2.4" cy="-3.5" r="0.9" fill="#171412" />
          <circle cx="2.4" cy="-3.5" r="0.9" fill="#171412" />
        </g>
        {/* Re-draw crisp muntin crossbars over the peeking face so they sit behind glass */}
        <line x1="28" y1="0" x2="28" y2="72" stroke="#241C18" strokeWidth="2.1" />
        <line x1="0" y1="36" x2="56" y2="36" stroke="#241C18" strokeWidth="2.1" />
        <path d="M5 6 L22 23" stroke="#99AFC7" strokeWidth="1.5" opacity="0.18" />
      </g>
    ))}

    {/* Damp masonry plinth & base shadow uniting wall to wet street */}
    <rect x="-120" y="256" width="926" height="16" fill="#2A221C" stroke="#18120E" strokeWidth="1.2" />
    <rect x="278" y="256" width="132" height="16" fill="#141114" />
    {/* Subtle rain-streaked stain lines along lower brick */}
    {[-12, 114, 224, 438, 536, 658].map((sx) => (
      <rect key={sx} x={sx} y="152" width="10" height="104" fill="#1C1512" opacity="0.22" />
    ))}

    {/* Continuous muddy cobblestone street floor */}
    <rect x="-160" y="268" width="1020" height="164" fill={`url(#${idPrefix}-alley-mud-street)`} />
    {/* Alley floor seam running down from side alley mouth into muddy street */}
    <polygon points="278,268 410,268 452,324 238,324" fill="#2C241E" opacity="0.48" />

    {/* Persistent damp cobblestone courses */}
    {Array.from({ length: 28 }).map((_, i) => (
      <rect
        key={`cb-${i}`}
        x={-60 + ((i * 38) % 820)}
        y={278 + Math.floor(i / 7) * 20 + (i % 2) * 3}
        width={18 + (i % 3) * 7}
        height={6.5}
        rx="2.5"
        fill={i % 2 === 0 ? "#4D4035" : "#342B23"}
        opacity="0.46"
      />
    ))}

    {/* Scattered gravel flecks */}
    {Array.from({ length: 24 }).map((_, i) => (
      <circle
        key={`gr-${i}`}
        cx={-20 + ((i * 31) % 720)}
        cy={288 + ((i * 19) % 76)}
        r={1.3 + (i % 3) * 0.7}
        fill={i % 2 === 0 ? "#6C5F52" : "#28201A"}
        opacity="0.62"
      />
    ))}
  </g>
));
Shot23To26AlleyBackdrop.displayName = "Shot23To26AlleyBackdrop";
