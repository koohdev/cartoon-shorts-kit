import React from "react";
import { CapitolAirship } from "../characters/sotr/Shot5ArchiveBackdrop";
import { WaxSealedEnvelopeProp, WhiteGlovedHand } from "../characters/sotr/Shot5DrawerAndHands";

/**
 * Isolated 240x180 preview artwork for Shot 5 (Capitol Archive Room) assets.
 * Extracted to keep SotrPropArtwork.tsx compact and strictly under 24 KB.
 */
export function renderShot5PreviewArtwork(
  itemId: string,
  idPrefix: string
): React.ReactElement | null {
  switch (itemId) {
    case "sotr_capitol_drawer_l":
      return (
        <g transform="translate(120, 96) scale(1.22)">
          <rect x="-62" y="-32" width="124" height="64" rx="3" fill="#421C14" stroke="#140705" strokeWidth="2" />
          <rect x="-56" y="-26" width="112" height="52" rx="2" fill="#2E130D" stroke="#D9A32A" strokeWidth="1.8" />
          <rect x="-26" y="-18" width="52" height="20" rx="1.8" fill="#E6BC5A" stroke="#362007" strokeWidth="1.1" />
          <text x="0" y="-3.5" textAnchor="middle" fill="#261305" fontSize="13.5" fontWeight="800">L</text>
          <rect x="-22" y="18" width="44" height="6.5" rx="3" fill="#D9A32A" stroke="#2E1B06" strokeWidth="1" />
        </g>
      );
    case "sotr_wax_sealed_envelope":
      return (
        <g transform="translate(120, 108)">
          <WaxSealedEnvelopeProp idPrefix={`${idPrefix}-penv`} sealCrack={0.18} cardReveal={0.35} scale={1.25} />
        </g>
      );
    case "sotr_white_gloved_hands":
      return (
        <g transform="translate(120, 92)">
          <g transform="translate(-44, 0) scale(1.35)">
            <WhiteGlovedHand />
          </g>
          <g transform="translate(44, 0) scale(1.35)">
            <WhiteGlovedHand flip />
          </g>
        </g>
      );
    case "sotr_capitol_archive_windows":
      return (
        <g transform="translate(72, 18)">
          <path d="M-6,144 L-6,48 A54,54 0 0,1 102,48 L102,144 Z" fill="#1A0B08" stroke="#5C4738" strokeWidth="3" />
          <path d="M0,142 L0,48 A48,48 0 0,1 96,48 L96,142 Z" fill="#F0BA62" stroke="#D9A32A" strokeWidth="3.5" />
          <polygon points="14,142 20,76 26,42 32,76 38,142" fill="#EFE2C6" />
          <polygon points="56,142 64,84 70,56 76,84 84,142" fill="#D9C7A3" />
          <path d="M24,114 A24,22 0 0,1 72,114 Z" fill="#E6D6B5" />
          <line x1="48" y1="48" x2="48" y2="142" stroke="#2B1510" strokeWidth="3" />
          <line x1="0" y1="48" x2="96" y2="48" stroke="#2B1510" strokeWidth="3" />
          <line x1="48" y1="48" x2="14" y2="14" stroke="#2B1510" strokeWidth="1.8" />
          <line x1="48" y1="48" x2="82" y2="14" stroke="#2B1510" strokeWidth="1.8" />
          <line x1="48" y1="48" x2="48" y2="0" stroke="#2B1510" strokeWidth="1.8" />
          <line x1="0" y1="96" x2="96" y2="96" stroke="#2B1510" strokeWidth="2.8" />
        </g>
      );
    case "sotr_capitol_airship":
      return <CapitolAirship x={120} y={90} scale={2.5} />;
    default:
      return null;
  }
}
