import React from "react";
import {
  CAPITOL_CAMERAMAN_RIG_DEF,
  CAPITOL_ELITE_DEFS,
  PRESIDENT_SNOW_RIG_DEF,
} from "../characters/sotr/sotrCapitolCast";
import { CapitolStudioCameraRig, VintageBrassMic } from "../characters/sotr/Shot6SnowAndCrew";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../characters/system";

/**
 * Isolated 240x180 preview artwork for Shot 6 (Capitol Live Broadcast) assets.
 * Split out from SotrPropArtwork.tsx so both files stay strictly under 24 KB.
 */
export function renderShot6PreviewArtwork(
  itemId: string,
  idPrefix: string
): React.ReactElement | null {
  switch (itemId) {
    case "sotr_president_snow":
      return (
        <CharacterRig
          characterId="magneto"
          definitionOverride={PRESIDENT_SNOW_RIG_DEF}
          pose="center"
          side="left"
          x={120}
          y={162}
          scale={1.24}
          animate={false}
          idPrefix={`${idPrefix}-pv-snow`}
          frameOverride={{
            ...NEUTRAL_CUTOUT_FRAME,
            eyeState: "neutral",
            mouthShape: "closed",
          }}
        />
      );
    case "sotr_snow_podium_velvet":
      return (
        <g transform="translate(120, 118) scale(0.96)">
          <polygon points="-58,-72 58,-72 68,44 -68,44" fill="#3D1E16" stroke="#140805" strokeWidth="1.8" />
          <rect x="-74" y="40" width="148" height="10" rx="1.5" fill="#1C0C08" />
          <polygon points="-68,-78 68,-78 60,-68 -60,-68" fill="#522B20" stroke="#180A07" strokeWidth="1.6" />
          <polygon points="-46,-68 46,-68 42,24 0,34 -42,24" fill="#6E1528" stroke="#D9A32A" strokeWidth="2.2" />
          <path d="M-42,22 Q-21,30 0,32 Q21,30 42,22" fill="none" stroke="#FFE696" strokeWidth="3" strokeDasharray="3 2" />
          <circle cx="0" cy="-24" r="19" fill="none" stroke="#D9A32A" strokeWidth="2.4" />
          <circle cx="0" cy="-24" r="14.5" fill="#3B0B17" stroke="#FFE49E" strokeWidth="0.9" />
          <text y="-18.5" textAnchor="middle" fill="#FFE89E" fontSize="14.5" fontWeight="800">50</text>
        </g>
      );
    case "sotr_vintage_brass_mic":
      return (
        <g transform="translate(120, 88)">
          <VintageBrassMic idPrefix={`${idPrefix}-pv-mic`} scale={2.05} />
        </g>
      );
    case "sotr_capitol_cameraman":
      return (
        <g>
          <CharacterRig
            characterId="beetee"
            definitionOverride={CAPITOL_CAMERAMAN_RIG_DEF}
            pose="center"
            side="left"
            x={82}
            y={156}
            scale={1.06}
            animate={false}
            idPrefix={`${idPrefix}-pv-cm`}
            frameOverride={NEUTRAL_CUTOUT_FRAME}
          />
          <g transform="translate(168, 152) scale(1.14)">
            <CapitolStudioCameraRig idPrefix={`${idPrefix}-pv-cam`} dir={-1} tiltDeg={-8} />
          </g>
        </g>
      );
    case "sotr_capitol_elites_fans":
      return (
        <g>
          <CharacterRig
            characterId="beetee"
            definitionOverride={CAPITOL_ELITE_DEFS[0]}
            pose="center"
            side="left"
            x={64}
            y={158}
            scale={0.96}
            animate={false}
            idPrefix={`${idPrefix}-pv-el0`}
            frameOverride={NEUTRAL_CUTOUT_FRAME}
          />
          <CharacterRig
            characterId="beetee"
            definitionOverride={CAPITOL_ELITE_DEFS[1]}
            pose="center"
            side="right"
            x={174}
            y={158}
            scale={0.96}
            animate={false}
            idPrefix={`${idPrefix}-pv-el1`}
            frameOverride={NEUTRAL_CUTOUT_FRAME}
          />
          <g transform="translate(120, 128) scale(1.9)">
            <path d="M0,0 L-12,-9 A15,15 0 0,1 12,-9 Z" fill="#7D306E" stroke="#D9A842" strokeWidth="0.9" />
            <line x1="0" y1="0" x2="-6" y2="-11" stroke="#FFE49E" strokeWidth="0.5" />
            <line x1="0" y1="0" x2="0" y2="-12" stroke="#FFE49E" strokeWidth="0.5" />
            <line x1="0" y1="0" x2="6" y2="-11" stroke="#FFE49E" strokeWidth="0.5" />
          </g>
        </g>
      );
    case "sotr_camera_flash_flare":
      return (
        <g transform="translate(120, 90)">
          <defs>
            <radialGradient id={`${idPrefix}-pv-fl`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
              <stop offset="28%" stopColor="#FFF0C4" stopOpacity="0.58" />
              <stop offset="68%" stopColor="#FFE18C" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#FFE18C" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle r="68" fill={`url(#${idPrefix}-pv-fl)`} />
          <polygon points="-108,0 0,-4.5 108,0 0,4.5" fill="#FFF8E2" opacity="0.92" />
          <polygon points="-3.6,0 0,-64 3.6,0 0,64" fill="#FFF8E2" opacity="0.82" />
          <polygon points="-44,-44 2.5,-2.5 44,44 -2.5,2.5" fill="#FFEBB8" opacity="0.5" />
          <polygon points="-44,44 -2.5,-2.5 44,-44 2.5,2.5" fill="#FFEBB8" opacity="0.5" />
          <circle r="11" fill="#FFFFFF" opacity="0.96" />
        </g>
      );
    default:
      return null;
  }
}
