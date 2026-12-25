import React from "react";
import {
  BatMutt25D,
  BurningTorchProp,
  CatwalkGrate25D,
  RootBurrow25D,
  SteelPrySpearProp,
  SubABunkerHatch25D,
  SubACageLamp25D,
} from "../characters/sotr/props/Shot61To66Props";
import { MoonlitForestBackdrop25D } from "../characters/sotr/props/Shot61To66ForestEnv";
import { GoldenSquirrelMutt } from "../characters/sotr/props/SotrSharedProps";

/**
 * Isolated 240x180 standalone library preview artwork for all 10 Shot 61-66 assets.
 */
export function renderShot61To66PreviewArtwork(
  itemId: string,
  idPrefix: string
): React.ReactNode | null {
  switch (itemId) {
    case "sotr_suba_bunker_hatch":
      return (
        <g transform="translate(120, 102)">
          <SubABunkerHatch25D idPrefix={`${idPrefix}-h`} openAmt={0.92} floodAmt={0.25} torchGlow={0.85} scale={0.92} />
        </g>
      );
    case "sotr_bat_mutt_25d":
      return (
        <g>
          <g transform="translate(92, 92)">
            <BatMutt25D idPrefix={`${idPrefix}-b1`} pose="screech" flapPhase={0.8} scale={1.35} />
          </g>
          <g transform="translate(178, 70)">
            <BatMutt25D idPrefix={`${idPrefix}-b2`} pose="dive" flapPhase={2.2} scale={0.86} flipX />
          </g>
        </g>
      );
    case "sotr_burning_torch":
      return (
        <g transform="translate(120, 118) rotate(-10)">
          <BurningTorchProp idPrefix={`${idPrefix}-tr`} flicker={1.08} scale={1.55} />
        </g>
      );
    case "sotr_steel_pry_spear":
      return (
        <g transform="translate(120, 94) rotate(32)">
          <SteelPrySpearProp scale={1.15} />
        </g>
      );
    case "sotr_suba_cage_lamp":
      return (
        <g transform="translate(120, 16)">
          <SubACageLamp25D idPrefix={`${idPrefix}-cl`} swingDeg={4} glow={1.1} chainLen={32} scale={1.08} />
        </g>
      );
    case "sotr_root_burrow_25d":
      return (
        <g transform="translate(120, 110)">
          <RootBurrow25D idPrefix={`${idPrefix}-rb`} scale={1.45} />
        </g>
      );
    case "sotr_catwalk_grate_25d":
      return (
        <g transform="translate(0, 12)">
          <CatwalkGrate25D x1={22} x2={218} y={96} depth={26} />
          <line x1={38} y1={72} x2={38} y2={38} stroke="#607891" strokeWidth="3" />
          <line x1={120} y1={72} x2={120} y2={38} stroke="#607891" strokeWidth="3" />
          <line x1={202} y1={72} x2={202} y2={38} stroke="#607891" strokeWidth="3" />
          <line x1={36} y1={39} x2={204} y2={39} stroke="#93AFCB" strokeWidth="3.2" />
        </g>
      );
    case "sotr_moonlit_forest_env":
      return (
        <g transform="translate(-14, 14) scale(0.39)">
          <MoonlitForestBackdrop25D idPrefix={`${idPrefix}-mf`} moonX={510} moonY={72} showBerm showClearing />
        </g>
      );
    case "sotr_suba_flood_shader":
      return (
        <g>
          <defs>
            <linearGradient id={`${idPrefix}-fl`} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#0C4A66" />
              <stop offset="55%" stopColor="#35B8DE" />
              <stop offset="100%" stopColor="#E6FBFF" />
            </linearGradient>
          </defs>
          <rect x="28" y="32" width="184" height="122" rx="10" fill="#0B1622" stroke="#3B5B78" strokeWidth="2" />
          <path d="M28,118 Q62,74 96,102 Q128,56 164,88 Q188,68 212,96 L212,154 L28,154 Z" fill={`url(#${idPrefix}-fl)`} />
          <circle cx="120" cy="118" r="22" fill="#FF9A2E" opacity="0.58" />
          <path d="M48,74 Q92,52 138,78 Q174,50 198,66" fill="none" stroke="#FFFFFF" strokeWidth="2.2" opacity="0.72" />
        </g>
      );
    case "sotr_golden_swarm_vortex":
      return (
        <g>
          <defs>
            <radialGradient id={`${idPrefix}-gv`} cx="50%" cy="54%" r="45%">
              <stop offset="0%" stopColor="#FFD257" stopOpacity="0.68" />
              <stop offset="55%" stopColor="#E88B14" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#E88B14" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="120" cy="96" r="76" fill={`url(#${idPrefix}-gv)`} />
          <ellipse cx="120" cy="96" rx="56" ry="26" fill="none" stroke="#FFD66E" strokeWidth="1.8" strokeDasharray="8 6" opacity="0.7" />
          {[0, 1, 2, 3].map((i) => {
            const ang = (i / 4) * Math.PI * 2 + 0.4;
            const x = 120 + Math.cos(ang) * 46;
            const y = 96 + Math.sin(ang) * 28;
            return (
              <GoldenSquirrelMutt
                key={i}
                x={x}
                y={y}
                scale={0.78}
                pose={i % 2 === 0 ? "pounce" : "snarl"}
                flip={Math.cos(ang) < 0}
                leapPhase={i * 1.4}
              />
            );
          })}
        </g>
      );
    default:
      return null;
  }
}
