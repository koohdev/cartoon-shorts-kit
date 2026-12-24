import React from "react";
import { type Shot3FrameState } from "../../logic/sotrShot3State";
import {
  BrassFlintStrikerProp,
  BrassOilLampProp,
  ChippedGlassProp,
  LiquorBottleProp,
} from "./props/SotrSharedProps";

interface Shot3HaymitchOlderProps {
  idPrefix: string;
  frame: Shot3FrameState;
  showBottles: boolean;
  showFlint: boolean;
  silhouetteMode: boolean;
}

/**
 * Layer 2 & 1 — Older grizzled dark-haired Haymitch Abernathy slumped at the scarred oak
 * Victors' Village table. Rebuilt on the EXACT same paper-cutout `CharacterRig` body geometry
 * as Shot 1 & Shot 2 (boxy rounded torso, solid neck, capsule sleeves, attached mitten hands,
 * rounded jaw head, and `haymitch-locks` dark curly hair silhouette with mentor silver streaks)
 * so all three shots read unmistakably as the same character aging across time.
 */
export const Shot3HaymitchOlder: React.FC<Shot3HaymitchOlderProps> = ({
  idPrefix,
  frame,
  showBottles,
  showFlint,
  silhouetteMode,
}) => {
  const heroFilter = silhouetteMode ? `url(#${idPrefix}-hero-sil)` : undefined;
  // Local bottle transform relative to body origin (408, 304) so bottle lip aims straight at tumbler (x=300)
  const bottleAngleDeg = -104 - (frame.bottleTiltDeg + 78) * 0.4;
  const bodyScale = 1.62;
  const bodyBaseX = 408;
  const bodyBaseY = 304 + frame.shoulderBreathY;
  // Arm pivot in body space: (16.2, -50), arm rotated by armDeg so forearm extends cleanly below chin
  const armDeg = 78;
  const armRad = (armDeg * Math.PI) / 180;
  // Bottle grip point locked directly inside the mitten hand at (0, 26)
  const bOffX = 0;
  const bOffY = 26;
  const bRelRad = ((bottleAngleDeg - armDeg) * Math.PI) / 180;
  const lipArmX = bOffX + Math.sin(bRelRad) * 25;
  const lipArmY = bOffY - Math.cos(bRelRad) * 25;
  const lipBodyX = 16.2 + lipArmX * Math.cos(armRad) - lipArmY * Math.sin(armRad);
  const lipBodyY = -50 + lipArmX * Math.sin(armRad) + lipArmY * Math.cos(armRad);
  const mouthX = bodyBaseX + lipBodyX * bodyScale;
  const mouthY = bodyBaseY + lipBodyY * bodyScale;
  const glassX = 336;
  const glassSurfaceY = 294 - frame.glassFillLevel * 18;
  // Exact CharacterRig head path matching Shots 1 & 2 pixel-for-pixel
  const rigHeadD =
    "M0,-40 C13.5,-40 21.5,-32 21.5,-19.5 C21.5,-7 13.5,2 0,2 C-13.5,2 -21.5,-7 -21.5,-19.5 C-21.5,-32 -13.5,-40 0,-40 Z";

  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-old-skin`} x1="1" y1="0.2" x2="0" y2="0.6">
          <stop offset="0%" stopColor="#F2C294" />
          <stop offset="50%" stopColor="#D4A37E" />
          <stop offset="100%" stopColor="#856558" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-vest-grad`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#423D3A" />
          <stop offset="52%" stopColor="#2A282B" />
          <stop offset="100%" stopColor="#18191E" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-table-wood`} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#2A2422" />
          <stop offset="46%" stopColor="#3B291E" />
          <stop offset="100%" stopColor="#593B24" />
        </linearGradient>
        <pattern id={`${idPrefix}-wool-tex`} width="8" height="8" patternUnits="userSpaceOnUse">
          <path d="M0,4 H8 M4,0 V8" stroke="#0C0D12" strokeWidth="0.6" opacity="0.28" />
          <circle cx="2" cy="2" r="0.6" fill="#FFFFFF" opacity="0.06" />
        </pattern>
      </defs>

      {/* ==================== OLDER HAYMITCH (UNIFIED CHARACTERRIG BODY) ==================== */}
      <g transform={`translate(${bodyBaseX}, ${bodyBaseY}) scale(${bodyScale})`} filter={heroFilter}>
        {/* Worn high-back wooden kitchen chair behind torso */}
        <path d="M-32,-78 L-24,-78 L-28,-8 L-36,-8 Z" fill="#211610" stroke="#0D0906" strokeWidth="0.9" />
        <path d="M24,-78 L32,-78 L36,-8 L28,-8 Z" fill="#2B1D14" stroke="#0D0906" strokeWidth="0.9" />
        <rect x="-34" y="-76" width="68" height="9" rx="1.4" fill="#362217" stroke="#100A07" strokeWidth="0.9" />

        {/* Solid Neck Connector (same RigTorso dimensions as Shots 1 & 2!) */}
        <rect x="-12" y="-66" width="24" height="14" rx="4" fill="#8C6350" />

        {/* Unified Boxy-Tapered RigTorso (x=-19.6..+19.6, y=-58..-12) */}
        <path
          d="M-19.6,-58 L19.6,-58 L17.6,-34 L18.2,-12 L-18.2,-12 L-17.6,-34 Z"
          fill={`url(#${idPrefix}-vest-grad)`}
          stroke="#0E0D11"
          strokeWidth="1.2"
        />
        <path
          d="M-19.6,-58 L19.6,-58 L17.6,-34 L18.2,-12 L-18.2,-12 L-17.6,-34 Z"
          fill={`url(#${idPrefix}-wool-tex)`}
        />
        {/* Open-collar faded cream District 12 shirt V-front matching vest lapels */}
        <polygon points="-9.5,-58 9.5,-58 4,-34 -4,-34" fill="#C9BC9E" stroke="#5A4E3F" strokeWidth="0.8" />
        <line x1="-5" y1="-58" x2="0" y2="-40" stroke="#8C7B66" strokeWidth="0.9" />
        <line x1="5" y1="-58" x2="0" y2="-40" stroke="#8C7B66" strokeWidth="0.9" />
        {/* Vest brass buttons & weathered seam */}
        <line x1="0" y1="-34" x2="0" y2="-12" stroke="#15151A" strokeWidth="0.9" />
        <circle cx="-3.6" cy="-28" r="1.4" fill="#D49E3B" />
        <circle cx="-3.6" cy="-20" r="1.4" fill="#D49E3B" />
        {/* Warm oil lamp rim right + cool rainy window rim left */}
        <path d="M18.6,-57 L16.8,-14" stroke="#FFC470" strokeWidth="1.8" strokeLinecap="round" opacity="0.68" />
        <path d="M-18.6,-57 L-16.8,-14" stroke="#7CC0E8" strokeWidth="1.6" strokeLinecap="round" opacity="0.52" />
        {/* Dark worn leather belt matching Shots 1 & 2 */}
        <rect x="-18.6" y="-21" width="37.2" height="5" rx="1" fill="#472A18" stroke="#170E09" strokeWidth="0.8" />
        <rect x="-4.4" y="-22" width="8.8" height="7" rx="1" fill="#C9963A" stroke="#3D2A0C" strokeWidth="0.7" />
        <rect x="-2" y="-20" width="4" height="3" rx="0.4" fill="#2A1A10" />

        {/* Left Capsule Arm (exact RigArms geometry: w=10.2, h=26.5, attached RigHand at y=21.5) */}
        <g transform={`translate(-16.2, -50) rotate(${frame.handRubAmount > 0 ? 112 - 22 * frame.handRubAmount : 16})`}>
          <rect x="-5.1" y="-2" width="10.2" height="26.5" rx="5.1" fill="#B5A891" stroke="#241B16" strokeWidth="0.95" />
          <line x1="-4.6" y1="21.5" x2="4.6" y2="21.5" stroke="#8C7B66" strokeWidth="1.4" />
          <g transform="translate(0, 21.5)">
            <ellipse cx="0" cy="4.2" rx="5.1" ry="5.4" fill="#D4A37E" stroke="#2B1C16" strokeWidth="0.85" />
            <ellipse cx="-3.8" cy="2.1" rx="2.4" ry="1.9" transform="rotate(-18 -3.8 2.1)" fill="#D4A37E" stroke="#2B1C16" strokeWidth="0.7" />
          </g>
        </g>

        {/* Unified CharacterRig Head & Aged Dark-Curly Seam Hair (exact Shot 1 & 2 shape!) */}
        <g transform={`translate(0, -61) rotate(${frame.headNodDeg * 0.85})`}>
          {/* Back messy dark curls matching RigTributeBackHair */}
          <g fill="#1D1715" stroke="#0C0908" strokeWidth="0.85">
            <circle cx="-18" cy="-21" r="7.5" />
            <circle cx="-21" cy="-12" r="6.5" />
            <circle cx="18" cy="-21" r="7.2" />
            <circle cx="20" cy="-12" r="6.2" />
            <circle cx="-9" cy="-35" r="7" />
            <circle cx="9" cy="-35" r="7" />
            <circle cx="0" cy="-38" r="8" />
          </g>
          {/* Rounded CharacterRig Ears */}
          <ellipse cx="-20.5" cy="-19" rx="3.4" ry="5" fill="#9E7E70" />
          <ellipse cx="20.5" cy="-19" rx="3.4" ry="5" fill="#E0B08A" />
          {/* Exact RigHead face contour */}
          <path d={rigHeadD} fill={`url(#${idPrefix}-old-skin)`} stroke="#2B1C16" strokeWidth="1" />
          {/* Grizzled mentor stubble jaw shadow */}
          <path
            d="M-19,-13 C-15,-1 -8,2 0,2 C8,2 15,-1 19,-13 C12,-7 6,-5 0,-5 C-6,-5 -12,-7 -19,-13 Z"
            fill="#2B2424"
            opacity="0.48"
          />
          {/* Tired eye bags */}
          <path d="M-14,-15 Q-8.5,-12 -3,-15 M3,-15 Q8.5,-12 14,-15" fill="none" stroke="#5E4640" strokeWidth="1" opacity="0.68" />
          {/* Connected-style expressive eyes matching Shots 1 & 2 */}
          {frame.eyeState === "blink" || frame.eyeState === "rub" ? (
            <>
              <path d="M-13,-20 Q-8.5,-18 -4,-20" fill="none" stroke="#1E1716" strokeWidth="1.9" strokeLinecap="round" />
              <path d="M4,-20 Q8.5,-18 13,-20" fill="none" stroke="#1E1716" strokeWidth="1.9" strokeLinecap="round" />
            </>
          ) : (
            <>
              <ellipse cx="-8" cy="-20" rx="5.2" ry="3.2" fill="#EDE6DA" stroke="#1C1514" strokeWidth="0.9" />
              <ellipse cx="8" cy="-20" rx="5.2" ry="3.2" fill="#EDE6DA" stroke="#1C1514" strokeWidth="0.9" />
              <circle cx="-9" cy="-19.5" r="2.0" fill="#515D66" />
              <circle cx="7" cy="-19.5" r="2.0" fill="#515D66" />
              <path d="M-13.5,-22 L-3,-21 M3,-21 L13.5,-22" stroke="#241A18" strokeWidth="2.0" strokeLinecap="round" />
            </>
          )}
          {/* Heavy furrowed dark Seam brows */}
          <path d="M-15,-27 L-3,-24.5 M15,-27 L3,-24.5" stroke="#231A16" strokeWidth="2.2" strokeLinecap="round" />
          {/* Somber flat downturned mouth */}
          <path d="M-6.5,-7.5 Q0,-9 6.5,-7" fill="none" stroke="#36221C" strokeWidth="1.6" strokeLinecap="round" />

          {/* Swept dark curly crown echoing Shot 1 & 2 `haymitch-locks`, streaked with mentor silver */}
          <path
            d="M-22,-22 C-24,-39 -12,-46 0,-45 C12,-46 24,-39 22,-22 C16,-31 8,-33 0,-30 C-8,-33 -16,-31 -22,-22 Z"
            fill="#2B221E"
            stroke="#0F0B0A"
            strokeWidth="0.95"
          />
          <path d="M-11,-41 Q-25,-45 -32,-34 Q-22,-35 -16,-29" fill="#231B18" stroke="#0F0B0A" strokeWidth="0.85" />
          <path d="M12,-35 Q20,-27 19,-18" fill="none" stroke="#B5BDC7" strokeWidth="1.7" strokeLinecap="round" opacity="0.72" />
          <path d="M-17,-31 Q-21,-23 -19,-16" fill="none" stroke="#9FA8B3" strokeWidth="1.4" strokeLinecap="round" opacity="0.62" />
          <path d="M-8,-42 Q-20,-47 -27,-38" fill="none" stroke="#9AA3AE" strokeWidth="1.3" strokeLinecap="round" opacity="0.58" />
          <path d="M-14,-37 Q-4,-42 6,-38" fill="none" stroke="#69594E" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
        </g>

        {/* Right Capsule Arm gripping tilted bottle directly in the hand (clear of face/chin) */}
        <g transform={`translate(16.2, -50) rotate(${armDeg})`}>
          <rect x="-5.1" y="-2" width="10.2" height="28" rx="5.1" fill="#B5A891" stroke="#241B16" strokeWidth="0.95" />
          <line x1="-4.6" y1="22.5" x2="4.6" y2="22.5" stroke="#8C7B66" strokeWidth="1.4" />
          {/* Tilted uncorked liquor bottle anchored directly inside the gripping hand */}
          <g transform={`translate(${bOffX}, ${bOffY}) rotate(${bottleAngleDeg - armDeg})`}>
            <LiquorBottleProp
              idPrefix={`${idPrefix}-pour-btl`}
              tint="clear"
              scale={0.62}
              labelText="12"
              showCork={false}
            />
          </g>
          {/* Attached RigHand mitten & wrapped thumb gripping the bottle body cleanly */}
          <g transform={`translate(${bOffX}, ${bOffY - 1.5})`}>
            <ellipse cx="0" cy="2.6" rx="5.4" ry="5.1" fill="#E3B389" stroke="#2B1C16" strokeWidth="0.85" />
            <ellipse cx="-3.6" cy="0.2" rx="2.6" ry="2.1" transform="rotate(-22 -3.6 0.2)" fill="#E3B389" stroke="#2B1C16" strokeWidth="0.7" />
            <path d="M-2.2,4.2 Q0.8,5.6 3.8,3.6" fill="none" stroke="#8C6350" strokeWidth="0.9" strokeLinecap="round" opacity="0.65" />
          </g>
        </g>
      </g>

      {/* ==================== SCARRED OAK KITCHEN TABLE & FOREGROUND PROPS ==================== */}
      <g>
        <polygon points="0,282 686,282 686,386 0,386" fill={`url(#${idPrefix}-table-wood)`} stroke="#140D09" strokeWidth="2" />
        <line x1="0" y1="286" x2="686" y2="286" stroke="#7BAEC9" strokeWidth="1.8" opacity="0.34" />
        <g stroke="#1C120B" strokeWidth="1.1" opacity="0.48">
          <path d="M18,318 Q180,312 340,322 T680,316" fill="none" />
          <path d="M40,348 Q220,340 420,350 T660,346" fill="none" />
          <circle cx="330" cy="306" r="18" fill="none" stroke="#8C9AA6" strokeWidth="1.2" opacity="0.28" />
        </g>

        {/* Realistic parabolic gravity pour stream arching down from bottle lip into tumbler */}
        {frame.pourStreamOpacity > 0.05 && (
          <g opacity={frame.pourStreamOpacity.toFixed(2)} pointerEvents="none">
            <path
              d={`M${mouthX.toFixed(1)},${mouthY.toFixed(1)} Q${glassX.toFixed(1)},${(mouthY - 2).toFixed(1)} ${glassX},${glassSurfaceY.toFixed(1)}`}
              fill="none"
              stroke="#EBF8FF"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d={`M${mouthX.toFixed(1)},${(mouthY + 1).toFixed(1)} Q${(glassX - 2).toFixed(1)},${(mouthY + 2).toFixed(1)} ${glassX},${glassSurfaceY.toFixed(1)}`}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.2"
              opacity="0.7"
              strokeLinecap="round"
            />
            <ellipse cx={glassX} cy={glassSurfaceY.toFixed(1)} rx="5.2" ry="2.2" fill="#FFFFFF" opacity="0.62" />
          </g>
        )}

        <g transform={`translate(${glassX}, 294)`}>
          <ChippedGlassProp
            idPrefix={`${idPrefix}-tumbler`}
            fillLevel={frame.glassFillLevel}
            scale={1.16}
          />
        </g>

        {showFlint && (
          <g transform="translate(414, 304)">
            {frame.flintRingAlpha > 0 && (
              <ellipse
                cx="0"
                cy="12"
                rx="32"
                ry="8"
                fill="none"
                stroke="#FFE08C"
                strokeWidth="1.6"
                opacity={frame.flintRingAlpha.toFixed(2)}
              />
            )}
            <BrassFlintStrikerProp
              idPrefix={`${idPrefix}-kitchen-flint`}
              tapOffset={frame.thumbTapOffset}
              scale={1.22}
              rotateDeg={6}
            />
          </g>
        )}

        {showBottles && (
          <g>
            <g transform="translate(86, 276)">
              <LiquorBottleProp idPrefix={`${idPrefix}-b1`} tint="green" scale={1.12} labelText="D12" />
            </g>
            <g transform="translate(132, 290)">
              <LiquorBottleProp idPrefix={`${idPrefix}-b2`} tint="amber" scale={0.94} rotateDeg={4} labelText="50" />
            </g>
            <g transform="translate(196, 306)">
              <LiquorBottleProp idPrefix={`${idPrefix}-b3`} tint="clear" scale={0.86} rotateDeg={86} labelText="12" showCork={false} />
            </g>
            <rect x="242" y="308" width="9" height="7" rx="1.5" fill="#8C6239" stroke="#301F10" strokeWidth="0.9" transform="rotate(-18 246 311)" />
            <rect x="255" y="316" width="8" height="6" rx="1.4" fill="#9E7246" stroke="#301F10" strokeWidth="0.9" transform="rotate(24 259 319)" />
          </g>
        )}

        <g transform="translate(558, 276)">
          <ellipse cx="0" cy="24" rx="54" ry="12" fill="#FF9F38" opacity="0.16" />
          <BrassOilLampProp
            idPrefix={`${idPrefix}-lamp`}
            flicker={Math.max(0.85, Math.min(1.18, frame.lampFlicker))}
            scale={1.32}
          />
        </g>
      </g>
    </g>
  );
};
