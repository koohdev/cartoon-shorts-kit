import React from "react";
import { CAPITOL_NPC_DEFS } from "../system/npcRoster";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { type Shot4FrameState } from "../../logic/sotrShot4State";
import { DISTRICT_12_NPC_DEFS } from "./sotrDistrictNpcs";

interface Shot4SquareCrowdProps {
  idPrefix: string;
  frame: Shot4FrameState;
}

interface Shot4BannersProps {
  idPrefix: string;
  frame: Shot4FrameState;
}

interface CrowdActor {
  key: string;
  kind: "peacekeeper" | "citizen-rig" | "citizen-mini";
  x: number;
  y: number;
  s: number;
  defIdx: number;
  phase: number;
  headwear: "none" | "cap" | "scarf" | "braid";
  side: "left" | "right";
}

/**
 * Generates a single unified depth-sorted cast combining:
 * - 4 realistically scaled Capitol Peacekeepers (`CharacterRig` at 0.22–0.25)
 * - 42 full `CharacterRig` District 12 citizens (`DISTRICT_12_NPC_DEFS` at 0.19–0.31)
 * - Matched `RigHead`-silhouette miniature District 12 citizens filling distant/outer rows
 * Every actor is sorted strictly back-to-front by ground `y` so no citizen ever clips over a Peacekeeper.
 */
function buildUnifiedSquareCast(): CrowdActor[] {
  const actors: CrowdActor[] = [
    // Flanking Justice Building steps (beside crystal glass bowls, realistic human scale)
    { key: "pk-top-l", kind: "peacekeeper", x: 282, y: 256, s: 0.22, defIdx: 0, phase: 0.2, headwear: "none", side: "left" },
    { key: "pk-top-r", kind: "peacekeeper", x: 404, y: 256, s: 0.22, defIdx: 0, phase: 1.7, headwear: "none", side: "right" },
    // Flanking mid-plaza reaping aisle stanchions (only ~1 head taller than nearby civilians)
    { key: "pk-mid-l", kind: "peacekeeper", x: 224, y: 304, s: 0.255, defIdx: 0, phase: 2.9, headwear: "none", side: "left" },
    { key: "pk-mid-r", kind: "peacekeeper", x: 462, y: 304, s: 0.255, defIdx: 0, phase: 4.1, headwear: "none", side: "right" },
  ];

  const rowDefs = [
    { y: 274, count: 22, spread: 214, rigScale: 0.165, useRig: false },
    { y: 288, count: 26, spread: 258, rigScale: 0.185, useRig: false },
    { y: 304, count: 24, spread: 292, rigScale: 0.205, useRig: true },
    { y: 322, count: 22, spread: 314, rigScale: 0.23, useRig: true },
    { y: 342, count: 20, spread: 328, rigScale: 0.255, useRig: true },
    { y: 364, count: 18, spread: 336, rigScale: 0.285, useRig: true },
  ];

  let rigCount = 0;
  rowDefs.forEach((row, rIdx) => {
    for (let i = 0; i < row.count; i++) {
      const t = i / (row.count - 1) - 0.5;
      const baseX = 343 + t * row.spread * 2;
      // Leave crisp central reaping aisle clear for podium, mic & rope stanchions
      if (Math.abs(t) < 0.105) continue;
      // Keep Peacekeeper posts clear horizontally & vertically so silhouettes read cleanly
      if (row.y >= 292 && row.y <= 326 && (Math.abs(baseX - 224) < 26 || Math.abs(baseX - 462) < 26)) continue;

      const hash = Math.sin(rIdx * 31.7 + i * 17.3) * 43758.5453;
      const frac = hash - Math.floor(hash);
      const frac2 = (frac * 13.7) % 1;
      const x = baseX + (frac - 0.5) * 8.5;
      const y = row.y + (frac2 - 0.5) * 3.0;
      const s = row.rigScale * (0.93 + frac * 0.13);
      const defIdx = (i + rIdx * 3) % DISTRICT_12_NPC_DEFS.length;
      const headwear = frac > 0.78 ? "cap" : frac > 0.58 ? "scarf" : frac > 0.34 ? "braid" : "none";

      // Promote inner/mid visible citizens to full CharacterRig instances (cap at 42 for crisp speed)
      const isCentral = Math.abs(t) < 0.34;
      const promoteToRig = row.useRig && (isCentral || i % 2 === 0) && rigCount < 42;
      if (promoteToRig) rigCount += 1;

      actors.push({
        key: `c-${rIdx}-${i}`,
        kind: promoteToRig ? "citizen-rig" : "citizen-mini",
        x,
        y,
        s,
        defIdx,
        phase: frac * Math.PI * 2,
        headwear,
        side: x < 343 ? "left" : "right",
      });
    }
  });

  return actors.sort((a, b) => a.y - b.y);
}

const SQUARE_CAST = buildUnifiedSquareCast();

/**
 * Compact District 12 NPC using the exact `CharacterRig` head curve, ears, torso taper,
 * capsule arms with attached mitten hands, belt, open V-collar, and rounded boots
 * (zero flat rectangles or shadow blobs!).
 */
const MatchedRigMiniNpc: React.FC<{
  actor: CrowdActor;
  shuffleX: number;
  shuffleY: number;
}> = ({ actor, shuffleX, shuffleY }) => {
  const def = DISTRICT_12_NPC_DEFS[actor.defIdx];
  const { palette } = def;
  const cx = actor.x + shuffleX;
  const cy = actor.y + shuffleY;

  return (
    <g transform={`translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) scale(${actor.s.toFixed(3)})`}>
      {/* Ground contact shadow matching CharacterRig */}
      <ellipse cx="0" cy="0" rx="22" ry="6.2" fill="#0B0D12" opacity="0.42" />
      {/* Rounded boots & legs */}
      <rect x="-12" y="-18" width="9.5" height="17" rx="3.2" fill={palette.suitShadow} stroke="#141112" strokeWidth="1.4" />
      <rect x="2.5" y="-18" width="9.5" height="17" rx="3.2" fill={palette.suitShadow} stroke="#141112" strokeWidth="1.4" />
      <path d="M-16,1 Q-16,-7 -7.5,-7 Q-1,-7 -1,1 Z" fill={palette.boot} stroke={palette.bootDark} strokeWidth="1.2" />
      <path d="M1,1 Q1,-7 7.5,-7 Q16,-7 16,1 Z" fill={palette.boot} stroke={palette.bootDark} strokeWidth="1.2" />
      {/* Tapered CharacterRig torso + V-collar + leather belt + brass buckle */}
      <path
        d="M-18.8,-57 L18.8,-57 L16.8,-34 L17.6,-11 L-17.6,-11 L-16.8,-34 Z"
        fill={palette.suitMid}
        stroke="#151214"
        strokeWidth="1.8"
      />
      <path
        d="M-18.8,-57 L-2,-57 L-4,-11 L-17.6,-11 Z"
        fill={palette.suitLit}
        opacity="0.34"
      />
      <polygon points="-9,-57 9,-57 0,-36" fill={palette.accent} opacity="0.88" />
      <rect x="-18" y="-21" width="36" height="5.2" rx="1.2" fill={palette.belt} stroke="#140D0A" strokeWidth="1" />
      <rect x="-4.2" y="-22" width="8.4" height="7" rx="1.2" fill={palette.buckle} stroke="#2E200B" strokeWidth="0.9" />
      {/* Capsule arms + attached rounded mitten hands */}
      <g transform="translate(-17.8, -50) rotate(11)">
        <rect x="-4.8" y="0" width="9.6" height="24" rx="4.8" fill={palette.suitMid} stroke="#151214" strokeWidth="1.3" />
        <ellipse cx="0" cy="24" rx="4.5" ry="5" fill={palette.skinMid} stroke="#2B1C16" strokeWidth="1" />
      </g>
      <g transform="translate(17.8, -50) rotate(-11)">
        <rect x="-4.8" y="0" width="9.6" height="24" rx="4.8" fill={palette.suitMid} stroke="#151214" strokeWidth="1.3" />
        <ellipse cx="0" cy="24" rx="4.5" ry="5" fill={palette.skinMid} stroke="#2B1C16" strokeWidth="1" />
      </g>
      {/* Neck */}
      <rect x="-7" y="-65" width="14" height="10" rx="3" fill={palette.skinShadow} />
      {/* Exact CharacterRig head silhouette, ears & face */}
      <g transform="translate(0, -61)">
        <circle cx="-21.5" cy="-18.5" r="4.8" fill={palette.skinMid} stroke="#2B1C16" strokeWidth="1.2" />
        <circle cx="21.5" cy="-18.5" r="4.8" fill={palette.skinMid} stroke="#2B1C16" strokeWidth="1.2" />
        <path
          d="M0,-40 C13.5,-40 21.5,-32 21.5,-19.5 C21.5,-7 13.5,2 0,2 C-13.5,2 -21.5,-7 -21.5,-19.5 C-21.5,-32 -13.5,-40 0,-40 Z"
          fill={palette.skinMid}
          stroke="#2B1C16"
          strokeWidth="1.6"
        />
        {/* Connected expressive eyes & brows */}
        <path d="M-12,-25 L-3,-24 M12,-25 L3,-24" stroke={palette.brow} strokeWidth="2.1" strokeLinecap="round" />
        <ellipse cx="-6.8" cy="-19.5" rx="4.2" ry="3.4" fill={palette.eyeWhite} stroke="#241C18" strokeWidth="0.9" />
        <ellipse cx="6.8" cy="-19.5" rx="4.2" ry="3.4" fill={palette.eyeWhite} stroke="#241C18" strokeWidth="0.9" />
        <circle cx="-6.4" cy="-19.5" r="1.9" fill="#1F1916" />
        <circle cx="7.2" cy="-19.5" r="1.9" fill="#1F1916" />
        <line x1="-5" y1="-8.5" x2="5" y2="-8.5" stroke="#5E4036" strokeWidth="1.6" strokeLinecap="round" />
        {/* Hair / District 12 headwear */}
        {actor.headwear === "cap" ? (
          <g fill="#282C34" stroke="#101218" strokeWidth="1.2">
            <path d="M-23,-23 C-22,-46 22,-46 23,-23 Z" />
            <rect x="-24.5" y="-25" width="49" height="5.5" rx="2.5" />
          </g>
        ) : actor.headwear === "scarf" ? (
          <path
            d="M-22.5,-19 C-24,-44 24,-44 22.5,-19 C17,-31 -17,-31 -22.5,-19 Z"
            fill="#6E5D4F"
            stroke="#2B231E"
            strokeWidth="1.4"
          />
        ) : (
          <g>
            <path
              d="M-22.2,-20 C-24,-43 -12,-46 0,-45 C12,-46 24,-43 22.2,-20 C16,-31 8,-33 0,-30 C-8,-33 -16,-31 -22.2,-20 Z"
              fill={palette.hair}
              stroke="#120E0D"
              strokeWidth="1.4"
            />
            {actor.headwear === "braid" && (
              <path
                d="M-16,-16 Q-20,6 -15,24"
                fill="none"
                stroke={palette.hair}
                strokeWidth="5.4"
                strokeLinecap="round"
              />
            )}
          </g>
        )}
      </g>
    </g>
  );
};

/**
 * Single heavy textured retro gold-and-purple "50th Hunger Games" banner hanging from a stone column,
 * snapping sharply open with crosswind sine-wave cloth fold shading, woven grain & iron bar weight.
 */
export const QuarterQuellBanner: React.FC<{
  idPrefix: string;
  x: number;
  y: number;
  unfurl: number; // 0..1
  wavePhase: number;
  snapOvershoot: number;
  scale?: number;
}> = ({ idPrefix, x, y, unfurl, wavePhase, snapOvershoot, scale = 1 }) => {
  const fullH = 122;
  const h = Math.max(12, fullH * Math.min(1.04, unfurl + snapOvershoot * 0.4));
  const halfW = 24;
  const gust = Math.sin(wavePhase) * (3.8 + snapOvershoot * 13);
  const gustMid = Math.sin(wavePhase - 0.9) * (3.0 + snapOvershoot * 9);
  const gustTip = Math.sin(wavePhase - 1.7) * (6.8 + snapOvershoot * 16);

  const d = `
    M ${-halfW},0
    L ${halfW},0
    Q ${halfW + gustMid * 0.8},${h * 0.45} ${halfW + gustTip},${h}
    L ${halfW * 0.55 + gustTip},${h + 12 * Math.min(1, unfurl)}
    L ${gustTip},${h}
    L ${-halfW * 0.55 + gustTip},${h + 12 * Math.min(1, unfurl)}
    L ${-halfW + gustTip},${h}
    Q ${-halfW + gust * 0.8},${h * 0.45} ${-halfW},0
    Z
  `;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <linearGradient id={`${idPrefix}-banner-purple`} x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0%" stopColor="#32154A" />
          <stop offset="44%" stopColor="#58247D" />
          <stop offset="76%" stopColor="#72329E" />
          <stop offset="100%" stopColor="#2A103E" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-banner-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE696" />
          <stop offset="50%" stopColor="#D9A32A" />
          <stop offset="100%" stopColor="#8A5E14" />
        </linearGradient>
        <pattern id={`${idPrefix}-weave`} width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M0,3 H6 M3,0 V6" stroke="#FFFFFF" strokeWidth="0.45" opacity="0.09" />
          <path d="M0,0 L6,6" stroke="#12061A" strokeWidth="0.45" opacity="0.14" />
        </pattern>
      </defs>

      <rect x={-halfW - 7} y="-5" width={(halfW + 7) * 2} height="6" rx="2" fill="#21252D" stroke="#0C0E12" strokeWidth="1.2" />
      <circle cx={-halfW - 7} cy="-2" r="3.6" fill={`url(#${idPrefix}-banner-gold)`} stroke="#3B260A" strokeWidth="0.9" />
      <circle cx={halfW + 7} cy="-2" r="3.6" fill={`url(#${idPrefix}-banner-gold)`} stroke="#3B260A" strokeWidth="0.9" />

      <path d={d} fill={`url(#${idPrefix}-banner-purple)`} stroke="#1B0A26" strokeWidth="1.4" strokeLinejoin="round" />
      <path d={d} fill={`url(#${idPrefix}-weave)`} />

      <path
        d={`M${-halfW + 3.5},3 Q${-halfW + 3.5 + gust * 0.72},${h * 0.45} ${-halfW + 3.5 + gustTip * 0.9},${h - 3}`}
        fill="none"
        stroke={`url(#${idPrefix}-banner-gold)`}
        strokeWidth="2.8"
      />
      <path
        d={`M${halfW - 3.5},3 Q${halfW - 3.5 + gustMid * 0.72},${h * 0.45} ${halfW - 3.5 + gustTip * 0.9},${h - 3}`}
        fill="none"
        stroke={`url(#${idPrefix}-banner-gold)`}
        strokeWidth="2.8"
      />

      {unfurl > 0.28 && (
        <path
          d={`M${-8 + gustMid * 0.3},${h * 0.22} Q${gust * 0.7},${h * 0.56} ${10 + gustTip * 0.6},${h * 0.86}`}
          fill="none"
          stroke="#190826"
          strokeWidth="4.2"
          opacity="0.34"
        />
      )}

      {unfurl > 0.45 && (
        <g
          transform={`translate(${gustMid * 0.55}, ${Math.min(h * 0.44, 50)}) skewX(${gust * 0.65})`}
          opacity={Math.min(1, (unfurl - 0.45) / 0.3)}
        >
          <circle r="14.5" fill="none" stroke={`url(#${idPrefix}-banner-gold)`} strokeWidth="2.2" />
          <circle r="11.2" fill="#2A113E" stroke="#F0CA67" strokeWidth="0.9" />
          <text
            y="3.8"
            textAnchor="middle"
            fill="#FFE696"
            fontSize="11.5"
            fontWeight="800"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            50
          </text>
          {unfurl > 0.72 && (
            <>
              <text
                y="24"
                textAnchor="middle"
                fill="#F5D37A"
                fontSize="4.6"
                fontWeight="800"
                letterSpacing="0.8"
                fontFamily="'Plus Jakarta Sans', sans-serif"
              >
                HUNGER
              </text>
              <text
                y="30"
                textAnchor="middle"
                fill="#F5D37A"
                fontSize="4.6"
                fontWeight="800"
                letterSpacing="0.9"
                fontFamily="'Plus Jakarta Sans', sans-serif"
              >
                GAMES
              </text>
            </>
          )}
        </g>
      )}

      <g transform={`translate(${gustTip}, ${h})`}>
        <rect x={-halfW - 3} y="-3" width={(halfW + 3) * 2} height="5.5" rx="2.5" fill="#1E222A" stroke="#0B0D12" strokeWidth="1" />
        <circle cx={-halfW - 2} cy="0" r="3" fill="#D9A32A" />
        <circle cx={halfW + 2} cy="0" r="3" fill="#D9A32A" />
      </g>
    </g>
  );
};

const StaticRigActor = React.memo<{
  actor: CrowdActor;
  idPrefix: string;
}>(({ actor, idPrefix }) => {
  if (actor.kind === "peacekeeper") {
    return (
      <CharacterRig
        characterId="katniss"
        definitionOverride={CAPITOL_NPC_DEFS.peacekeeper}
        pose="center"
        side={actor.side}
        x={0}
        y={0}
        scale={actor.s}
        animate={false}
        idPrefix={`${idPrefix}-${actor.key}`}
        frameOverride={NEUTRAL_CUTOUT_FRAME}
      />
    );
  }
  const def = DISTRICT_12_NPC_DEFS[actor.defIdx];
  return (
    <CharacterRig
      characterId="beetee"
      definitionOverride={def}
      pose="center"
      side={actor.side}
      x={0}
      y={0}
      scale={actor.s}
      animate={false}
      idPrefix={`${idPrefix}-${actor.key}`}
      frameOverride={NEUTRAL_CUTOUT_FRAME}
    />
  );
});
StaticRigActor.displayName = "StaticRigActor";

const StaticMiniActor = React.memo<{ actor: CrowdActor }>(({ actor }) => (
  <MatchedRigMiniNpc
    actor={{ ...actor, x: 0, y: 0 }}
    shuffleX={0}
    shuffleY={0}
  />
));
StaticMiniActor.displayName = "StaticMiniActor";

/**
 * Unified depth-sorted District 12 crowd & Peacekeepers (must mount on `frame.midPlane`
 * alongside the Justice Building steps & `Shot4SquareProps` so nothing ever drifts!).
 * Uses memoized static rigs for butter-smooth 60 fps updates.
 */
export const Shot4SquareCrowd: React.FC<Shot4SquareCrowdProps> = ({ idPrefix, frame }) => (
  <g>
    {SQUARE_CAST.map((actor) => {
      if (actor.kind === "peacekeeper") {
        return (
          <g key={actor.key} transform={`translate(${actor.x.toFixed(1)}, ${actor.y.toFixed(1)})`}>
            <StaticRigActor actor={actor} idPrefix={idPrefix} />
          </g>
        );
      }

      const sx = Math.sin(frame.crowdShuffleT + actor.phase) * 0.9;
      const sy = Math.abs(Math.sin(frame.crowdShuffleT * 0.65 + actor.phase)) * 0.65;

      return (
        <g
          key={actor.key}
          transform={`translate(${(actor.x + sx).toFixed(1)}, ${(actor.y + sy).toFixed(1)})`}
        >
          {actor.kind === "citizen-rig" ? (
            <StaticRigActor actor={actor} idPrefix={idPrefix} />
          ) : (
            <StaticMiniActor actor={actor} />
          )}
        </g>
      );
    })}
  </g>
);

/**
 * Flanking stone banner piers & unfurling gold-and-purple Quarter Quell banners
 * anchored squarely on the brick piers between the Justice Building arched windows (`midPlane`).
 */
export const Shot4Banners: React.FC<Shot4BannersProps> = ({ idPrefix, frame }) => (
  <g>
    {[231, 455].map((bx, idx) => (
      <g key={bx} transform={`translate(${bx}, 134)`}>
        <rect x="-8" y="0" width="16" height="124" fill="#78726B" stroke="#292522" strokeWidth="1.2" />
        <line x1="-3.2" y1="4" x2="-3.2" y2="120" stroke="#4D4842" strokeWidth="0.9" opacity="0.55" />
        <line x1="3.2" y1="4" x2="3.2" y2="120" stroke="#B5B0A8" strokeWidth="0.9" opacity="0.45" />
        <rect x="-11" y="-4" width="22" height="7" fill="#928C84" stroke="#292522" strokeWidth="1" />
        <rect x="-11" y="119" width="22" height="6" fill="#68625A" stroke="#292522" strokeWidth="0.9" />
        <QuarterQuellBanner
          idPrefix={`${idPrefix}-bn-${idx === 0 ? "l" : "r"}`}
          x={0}
          y={2}
          unfurl={frame.unfurlProgress}
          wavePhase={frame.clothWavePhase + idx * 0.9}
          snapOvershoot={frame.bannerSnapOvershoot}
          scale={0.94}
        />
      </g>
    ))}
  </g>
);
