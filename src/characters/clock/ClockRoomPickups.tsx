import React from "react";
import { type CharacterHeldPropId } from "../system";
import { type RoomChoreoSnapshot } from "./roomChoreography";

interface ClockRoomPickupsProps {
  snapshots: RoomChoreoSnapshot[];
  animate: boolean;
}

const PickupItemGraphic: React.FC<{ prop: CharacterHeldPropId }> = ({ prop }) => {
  switch (prop) {
    case "bow":
      return (
        <g transform="rotate(-18)">
          <path d="M-12,-4 Q0,-12 12,-4" fill="none" stroke="#1E2430" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="-11" y1="-4" x2="11" y2="-4" stroke="#F0EDE4" strokeWidth="0.9" />
          <line x1="-10" y1="2" x2="12" y2="2" stroke="#D9C398" strokeWidth="1.4" />
          <polygon points="15,2 10,0 11,2 10,4" fill="#EEF4FF" />
        </g>
      );
    case "sword":
      return (
        <g transform="rotate(-12)">
          <polygon points="-14,0 10,-2.2 16,0 10,2.2" fill="#DCE5F2" stroke="#2D3648" strokeWidth="0.7" />
          <rect x="-15" y="-5" width="2.8" height="10" rx="1" fill="#D9A744" />
          <rect x="-21" y="-1.4" width="6" height="2.8" rx="0.8" fill="#523222" />
        </g>
      );
    case "trident":
      return (
        <g transform="rotate(-8)">
          <rect x="-22" y="-1.3" width="34" height="2.6" rx="1" fill="#B5893C" />
          <path d="M12,-6 Q16,-6 16,0 Q16,6 12,6" fill="none" stroke="#F0C85E" strokeWidth="2" />
          <polygon points="24,0 16,-2.4 16,2.4" fill="#FFE696" />
          <polygon points="21,-6 14,-7.6 14,-4.4" fill="#F2CB6B" />
          <polygon points="21,6 14,4.4 14,7.6" fill="#F2CB6B" />
        </g>
      );
    case "axe":
      return (
        <g transform="rotate(14)">
          <rect x="-15" y="-1.4" width="26" height="2.8" rx="1" fill="#8A5734" />
          <path d="M5,-1.5 L12,-8 C15,-4 15,3 12,7 L5,1.5 Z" fill="#8D99AE" stroke="#2A3140" strokeWidth="0.7" />
          <path d="M11.6,-7.2 C14.2,-3.6 14.2,2.6 11.6,6.2" fill="none" stroke="#F5F9FF" strokeWidth="1.2" />
        </g>
      );
    case "spear":
      return (
        <g transform="rotate(-10)">
          <rect x="-24" y="-1.2" width="38" height="2.4" rx="1" fill="#6E4629" />
          <polygon points="24,0 13,-3.4 15,0 13,3.4" fill="#7CEEFF" stroke="#1E5F82" strokeWidth="0.7" />
          <path d="M10,1 L14,5 L8,4 Z" fill="#D43B47" />
        </g>
      );
    case "dagger":
      return (
        <g transform="rotate(20)">
          <path d="M-4,1 C2,-6 10,-6 15,-1 C10,-1 5,1 0,3 Z" fill="#DCE5F2" stroke="#232936" strokeWidth="0.7" />
          <rect x="-11" y="0" width="7" height="2.8" rx="1" fill="#232833" />
          <circle cx="-13" cy="1.4" r="2.2" fill="none" stroke="#E8BA4C" strokeWidth="1.2" />
        </g>
      );
    case "gladius":
      return (
        <g transform="rotate(-15)">
          <polygon points="-10,0 10,-2.5 16,0 10,2.5" fill="#F0F4FA" stroke="#364052" strokeWidth="0.7" />
          <line x1="-8" y1="0" x2="10" y2="0" stroke="#E0B64A" strokeWidth="1" />
          <rect x="-16" y="-1.5" width="6" height="3" rx="0.9" fill="#F5F0E4" />
          <rect x="-11" y="-4.5" width="2.4" height="9" rx="0.8" fill="#F0C85E" />
        </g>
      );
    case "throwing-knives":
      return (
        <g>
          {[-18, 0, 18].map((deg, idx) => (
            <g key={idx} transform={`translate(${(idx - 1) * 4}, 0) rotate(${deg})`}>
              <polygon points="-1.4,4 0,-9 1.4,4" fill="#EEF4FF" stroke="#2D3648" strokeWidth="0.6" />
              <rect x="-1.2" y="4" width="2.4" height="4.5" fill="#2A2F3B" />
            </g>
          ))}
        </g>
      );
    case "wire-spool":
      return (
        <g>
          <ellipse cx="0" cy="4" rx="8" ry="2.8" fill="#634822" />
          <rect x="-6.5" y="-5" width="13" height="9" rx="1" fill="#D4A33A" />
          <line x1="-6.5" y1="-2" x2="6.5" y2="-2" stroke="#FFF0A8" strokeWidth="1" />
          <line x1="-6.5" y1="1.5" x2="6.5" y2="1.5" stroke="#FFF0A8" strokeWidth="1" />
          <ellipse cx="0" cy="-5" rx="8" ry="2.8" fill="#8C6730" stroke="#F7D878" strokeWidth="0.8" />
        </g>
      );
    case "fishing-net":
      return (
        <g>
          <ellipse cx="0" cy="1" rx="11" ry="5.5" fill="#8E7B5E" fillOpacity="0.6" stroke="#DECFA8" strokeWidth="1.2" />
          <line x1="-8" y1="-2" x2="8" y2="4" stroke="#E8DAB8" strokeWidth="0.8" />
          <line x1="-8" y1="4" x2="8" y2="-2" stroke="#E8DAB8" strokeWidth="0.8" />
          <circle cx="-7" cy="2" r="1.6" fill="#5BC2BA" />
          <circle cx="7" cy="0" r="1.6" fill="#5BC2BA" />
        </g>
      );
    case "spyglass":
      return (
        <g transform="rotate(-12)">
          <rect x="-10" y="-2.2" width="10" height="4.4" rx="1.2" fill="#7D492A" />
          <rect x="0" y="-2.8" width="10" height="5.6" rx="1.2" fill="#E8BA4C" />
          <ellipse cx="10.4" cy="0" rx="1.4" ry="2.6" fill="#88E0FF" />
        </g>
      );
    default:
      return (
        <g>
          <polygon points="-12,0 10,-2.4 15,0 10,2.4" fill="#DCE5F2" stroke="#2D3648" strokeWidth="0.7" />
          <rect x="-15" y="-1.5" width="4" height="3" fill="#D9A744" />
        </g>
      );
  }
};

/**
 * Renders every tribute's resting signature weapon on the Cornucopia chamber floor
 * until the exact tick they sprint over and grab it, flashing a bright pickup glint.
 */
export const ClockRoomPickups: React.FC<ClockRoomPickupsProps> = ({ snapshots, animate }) => {
  return (
    <g pointerEvents="none">
      {snapshots.map((snap) => {
        const { spec, weaponOnFloor, showPickupSpark } = snap;
        const pickupScale = spec.scale * 1.12;
        return (
          <g key={`pickup-${spec.id}`} transform={`translate(${spec.weaponX}, ${spec.weaponY})`}>
            {weaponOnFloor && (
              <g transform={`scale(${pickupScale.toFixed(2)})`}>
                <ellipse cx="0" cy="4.5" rx="16" ry="4" fill="#06080D" opacity="0.58" />
                <ellipse
                  cx="0"
                  cy="2"
                  rx="14"
                  ry="5"
                  fill="#FFE696"
                  opacity="0.22"
                  className={animate ? "anim-glow" : undefined}
                />
                <PickupItemGraphic prop={spec.signatureWeapon} />
              </g>
            )}
            {showPickupSpark && (
              <g transform={`translate(0, -10) scale(${(pickupScale * 1.1).toFixed(2)})`}>
                <circle cx="0" cy="0" r="12" fill="#FFE68A" opacity="0.35" />
                <polygon
                  points="0,-16 3,-3 16,0 3,3 0,16 -3,3 -16,0 -3,-3"
                  fill="#FFF8D1"
                  stroke="#F5B83D"
                  strokeWidth="0.8"
                />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};
