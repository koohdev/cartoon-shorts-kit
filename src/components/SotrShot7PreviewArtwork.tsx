import React from "react";
import { Shot7BroadcastWallScreenProp } from "../characters/sotr/Shot7BroadcastScreen";
import { WoodenFenceRailProp } from "../characters/sotr/Shot7CrowdAndRail";
import { SeamClapboardShack } from "../characters/sotr/Shot7SeamBackdrop";
import {
  SHOT7_PREVIEW_KID_DEF,
  SHOT7_PREVIEW_MINER_DEF,
  SHOT7_PREVIEW_MOTHER_DEF,
} from "../characters/sotr/sotrShot7CrowdDefs";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../characters/system";

/**
 * Isolated 240x180 preview artwork for Shot 7 (Outdoor District 12 Wall Broadcast) assets.
 */
export function renderShot7PreviewArtwork(
  itemId: string,
  idPrefix: string
): React.ReactElement | null {
  switch (itemId) {
    case "sotr_d12_wall_screen":
      return (
        <g transform="translate(120, 96)">
          <Shot7BroadcastWallScreenProp idPrefix={`${idPrefix}-pv-ws`} staticFlicker={0.35} scanOffsetY={46} scale={0.72} />
        </g>
      );
    case "sotr_d12_miner_rig":
      return (
        <g>
          <CharacterRig
            characterId="beetee"
            definitionOverride={SHOT7_PREVIEW_MINER_DEF}
            pose="center"
            side="left"
            x={120}
            y={158}
            scale={1.18}
            animate={false}
            hearthGlow={false}
            idPrefix={`${idPrefix}-pv-mn`}
            frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "angry", mouthShape: "closed" }}
          />
          <g transform="translate(120, 88.4) scale(1.18)">
            <path d="M-21,-31 Q0,-50 21,-31 L23,-29 L-23,-29 Z" fill="#3B3A38" stroke="#161514" strokeWidth="1.5" />
            <ellipse cx="0" cy="-29.5" rx="24" ry="3.2" fill="#2A2927" stroke="#121110" strokeWidth="1.1" />
            <rect x="-4.5" y="-44" width="9" height="8" rx="1.8" fill="#595044" stroke="#1A1612" strokeWidth="1.1" />
            <circle cx="0" cy="-40" r="2.7" fill="#FFD97A" />
          </g>
        </g>
      );
    case "sotr_d12_mother_child":
      return (
        <g>
          <CharacterRig
            characterId="beetee"
            definitionOverride={SHOT7_PREVIEW_MOTHER_DEF}
            pose="center"
            side="right"
            x={88}
            y={160}
            scale={1.08}
            animate={false}
            hearthGlow={false}
            idPrefix={`${idPrefix}-pv-mo`}
            frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "wide", mouthShape: "ooh" }}
          />
          <CharacterRig
            characterId="beetee"
            definitionOverride={SHOT7_PREVIEW_KID_DEF}
            pose="center"
            side="left"
            x={152}
            y={160}
            scale={0.78}
            animate={false}
            hearthGlow={false}
            idPrefix={`${idPrefix}-pv-kd`}
            frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "wide", mouthShape: "small" }}
          />
        </g>
      );
    case "sotr_d12_fence_rail":
      return (
        <g transform="translate(120, 108) scale(0.92)">
          <WoodenFenceRailProp idPrefix={`${idPrefix}-pv-rail`} fistClench={0.7} />
        </g>
      );
    case "sotr_d12_seam_shack":
      return (
        <g>
          <defs>
            <linearGradient id={`${idPrefix}-pv-wood`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4F463F" />
              <stop offset="100%" stopColor="#292320" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-pv-rust`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6E4536" />
              <stop offset="100%" stopColor="#2E201C" />
            </linearGradient>
          </defs>
          <SeamClapboardShack x={46} y={70} w={116} h={88} tiltDeg={-1.2} idPrefix={`${idPrefix}-pv`} litWindow />
        </g>
      );
    case "sotr_d12_crt_static_fx":
      return (
        <g transform="translate(120, 90)">
          <rect x="-86" y="-52" width="172" height="104" rx="5" fill="#1F2E3D" stroke="#6E8294" strokeWidth="2.5" />
          {Array.from({ length: 16 }).map((_, i) => (
            <line key={i} x1="-82" y1={-46 + i * 6.2} x2="82" y2={-46 + i * 6.2} stroke="#8FB8D9" strokeWidth="1.2" opacity={i % 3 === 0 ? "0.52" : "0.18"} />
          ))}
          <rect x="-82" y="-12" width="164" height="14" fill="#D9EEFF" opacity="0.28" />
          <line x1="-82" y1="-8" x2="82" y2="-8" stroke="#FFFFFF" strokeWidth="2" opacity="0.65" />
          <circle cx="-64" cy="-36" r="3.5" fill="#FF4238" />
          <text x="-54" y="-33" fill="#EBF5FF" fontSize="8" fontWeight="800">LIVE · STATIC</text>
        </g>
      );
    default:
      return null;
  }
}
