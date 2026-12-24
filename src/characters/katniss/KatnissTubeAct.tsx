import React from "react";
import { type ClockMoodPalette } from "../../logic/clockState";
import {
  CharacterRig,
  NEUTRAL_CUTOUT_FRAME,
  type CutoutFrameState,
} from "../system";
import { KatnissTubeBackdrop } from "./KatnissTubeBackdrop";

interface KatnissTubeActProps {
  idPrefix: string;
  mood: ClockMoodPalette;
  katnissVariant: string;
  tick: number;
  animate: boolean;
  silhouetteMode: boolean;
}

/**
 * Act 1 — The Launch Tube (Underground Capitol Launch Room Ascent):
 * - Uses KatnissTubeBackdrop for the packed subterranean bay, rushing armored shaft,
 *   dilating daylight iris, and full CharacterRig NPC cast (Cinna, Peacekeepers, Tech).
 * - Heavy titanium hydraulic launch plate with shock pistons & countdown ring.
 * - Katniss reacting vividly: slapping the glass yelling for Cinna -> jolting upward ->
 *   shielding her eyes as tropical sunlight floods the glass cylinder.
 * - Cylindrical glass optics with bolted reinforcing hoops, handprint smudges & telemetry.
 */
export const KatnissTubeAct: React.FC<KatnissTubeActProps> = ({
  idPrefix,
  mood,
  katnissVariant,
  tick,
  animate,
  silhouetteMode,
}) => {
  const step = Math.min(23, Math.max(0, tick % 24));
  const liftProgress = Math.max(0, (step - 5) / 18);
  const isRising = step >= 5;
  const nearTopFlash = step >= 19 ? (step - 18) / 5 : 0;
  const roomScrollY = Math.round(liftProgress * 226);
  const altitudeMeters = Math.round(liftProgress * 48);

  // Katniss reaction frame: banging on glass toward Cinna, stumbling at lift-off, then shielding eyes!
  const katnissFrame: CutoutFrameState =
    step < 6
      ? {
          ...NEUTRAL_CUTOUT_FRAME,
          tick: step,
          facingFlip: -1,
          bodyTiltDeg: step % 2 === 0 ? -9 : -5,
          bodyBounceY: step % 2 === 0 ? -2.2 : 0,
          headTiltDeg: 6,
          eyeState: "wide",
          mouthShape: step % 2 === 0 ? "wide" : "open",
          armPose: "raised",
          handSwap: "open",
          rightArmAngleDelta: step % 2 === 0 ? -56 : -40,
          leftArmAngleDelta: step % 2 === 0 ? 50 : 34,
        }
      : {
          ...NEUTRAL_CUTOUT_FRAME,
          tick: step,
          facingFlip: 1,
          bodyTiltDeg: step >= 18 ? -4 : step === 6 ? 7 : 0,
          bodyBounceY: isRising ? (step % 2 === 0 ? -2 : 1.2) : 0,
          headTiltDeg: step >= 14 ? -12 : -5,
          eyeState: step >= 16 ? "squint" : "wide",
          mouthShape: step >= 18 ? "ooh" : "small",
          armPose: step >= 16 ? "raised" : "down",
          handSwap: "open",
          rightArmAngleDelta: step >= 16 ? -74 : -18,
          leftArmAngleDelta: step >= 16 ? 26 : 12,
        };

  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-glass-sheen`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C7E4FF" stopOpacity="0.3" />
          <stop offset="16%" stopColor="#FFFFFF" stopOpacity="0.08" />
          <stop offset="50%" stopColor="#94C8F5" stopOpacity="0.02" />
          <stop offset="84%" stopColor="#FFFFFF" stopOpacity="0.09" />
          <stop offset="100%" stopColor="#CBE8FF" stopOpacity="0.34" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-piston`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2A3342" />
          <stop offset="40%" stopColor="#9EB0C7" />
          <stop offset="100%" stopColor="#1A212E" />
        </linearGradient>
      </defs>

      {/* Packed subterranean Launch Bay, rushing shaft, iris hatch & real CharacterRig NPCs */}
      <KatnissTubeBackdrop
        idPrefix={idPrefix}
        mood={mood}
        step={step}
        liftProgress={liftProgress}
        isRising={isRising}
        roomScrollY={roomScrollY}
        animate={animate}
        silhouetteMode={silhouetteMode}
      />

      {/* Heavy Titanium Circular Hydraulic Launch Platform + Shock Pistons beneath Katniss */}
      <g transform="translate(343, 336)">
        <ellipse cx="0" cy="28" rx="134" ry="24" fill="#05070B" opacity="0.78" />
        {/* Exposed hydraulic lift rods */}
        <rect x="-66" y="10" width="16" height="42" fill={`url(#${idPrefix}-piston)`} />
        <rect x="-8" y="12" width="16" height="44" fill={`url(#${idPrefix}-piston)`} />
        <rect x="50" y="10" width="16" height="42" fill={`url(#${idPrefix}-piston)`} />
        {/* Outer riveted beveled steel collar */}
        <ellipse cx="0" cy="12" rx="120" ry="21" fill="#232B38" stroke="#6E7F99" strokeWidth="2.2" />
        <ellipse cx="0" cy="4" rx="106" ry="16" fill="#465266" stroke="#A6B6CC" strokeWidth="1.4" />
        {/* Subtle recessed concentric pressure plate grooves */}
        <ellipse cx="0" cy="4" rx="76" ry="10.5" fill="#2E3747" stroke="#7D8FA8" strokeWidth="1" />
        {/* Perimeter bolt rivets */}
        {[-92, -62, -26, 26, 62, 92].map((bx) => (
          <circle key={bx} cx={bx} cy={bx === -26 || bx === 26 ? 16 : 12} r="1.8" fill="#B2C2D8" opacity="0.82" />
        ))}
        {/* Warning Amber/Red Countdown Perimeter Track */}
        <ellipse
          cx="0"
          cy="6"
          rx="111"
          ry="17.2"
          fill="none"
          stroke={isRising ? "#FFE078" : "#FF5C4D"}
          strokeWidth="2.4"
          strokeDasharray="16 10"
          opacity="0.92"
        />
        {/* Rising steam venting softly beneath deck at launch ignition */}
        {isRising && (
          <ellipse
            cx="0"
            cy="18"
            rx={116 + (step % 3) * 14}
            ry="12"
            fill="#DCEBFF"
            opacity="0.24"
          />
        )}
      </g>

      {/* Katniss Everdeen (Hero inside the Launch Cylinder) */}
      <CharacterRig
        characterId="katniss"
        variantId={katnissVariant}
        pose="wave"
        animAction="idle"
        heldProp="none"
        side="left"
        x={343}
        y={336}
        scale={1.08}
        animate={animate}
        silhouetteMode={silhouetteMode}
        idPrefix={`${idPrefix}-katniss-tube`}
        frameOverride={katnissFrame}
        propOverride="none"
        facingOverride={katnissFrame.facingFlip}
      />

      {/* Cylindrical Curved Glass Tube Overlay, Reinforcing Rings & Handprint Smudges */}
      <g pointerEvents="none">
        <rect x="228" y="0" width="230" height="356" fill={`url(#${idPrefix}-glass-sheen)`} />
        {/* Curved horizontal glass reinforcing steel bands rushing downward with the shaft */}
        {[92, 224].map((baseY) => {
          const bandY = isRising ? ((baseY + step * 18) % 340) : baseY;
          return (
            <path
              key={baseY}
              d={`M228,${bandY} Q343,${bandY + 20} 458,${bandY}`}
              fill="none"
              stroke="#7A9ABF"
              strokeWidth="2.2"
              opacity={0.34}
            />
          );
        })}
        {/* Heavy vertical cylindrical frame struts with bolted mounting clamps */}
        <line x1="228" y1="0" x2="228" y2="352" stroke="#92B4D6" strokeWidth="4" opacity="0.78" />
        <line x1="458" y1="0" x2="458" y2="352" stroke="#92B4D6" strokeWidth="4" opacity="0.78" />
        {[64, 152, 240, 316].map((cy) => (
          <g key={cy}>
            <rect x="222" y={cy} width="12" height="10" rx="1.8" fill="#324056" stroke="#859BB8" strokeWidth="0.9" />
            <rect x="452" y={cy} width="12" height="10" rx="1.8" fill="#324056" stroke="#859BB8" strokeWidth="0.9" />
          </g>
        ))}
        {/* Crisp Specular Glass Reflections & soft red lower-bay reflection bounce */}
        <line x1="250" y1="0" x2="250" y2="348" stroke="#FFFFFF" strokeWidth="4.2" opacity="0.18" />
        <line x1="262" y1="16" x2="262" y2="338" stroke="#FF8275" strokeWidth="2.2" opacity={Math.max(0, 0.24 - liftProgress * 0.24)} />
        <line x1="436" y1="0" x2="436" y2="348" stroke="#FFFFFF" strokeWidth="2.6" opacity="0.16" />
        {/* Faint palm smudge impressions on inside left glass where Katniss banged for Cinna */}
        <g fill="#EBF5FF" opacity={0.14 + (step < 6 ? 0.14 : 0.04)}>
          <ellipse cx="242" cy="264" rx="5.5" ry="7.5" transform="rotate(-12 242 264)" />
          <ellipse cx="246" cy="284" rx="5" ry="6.8" transform="rotate(8 246 284)" />
        </g>
        {/* Upper Glass Cylinder Sealing Collar */}
        <ellipse cx="343" cy="24" rx="115" ry="16" fill="none" stroke="#B3D2EE" strokeWidth="2.6" opacity="0.62" />
      </g>

      {/* Subtle diegetic ascent depth gauge etched onto the right shaft rail */}
      <g transform="translate(618, 46)" pointerEvents="none" opacity="0.86">
        <rect x="0" y="0" width="56" height="44" rx="3" fill="#0B111C" fillOpacity="0.72" stroke="#536B8A" strokeWidth="1" />
        <text x="28" y="13" textAnchor="middle" fill="#8AA4C7" fontSize="6.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
          ASCENT
        </text>
        <text x="28" y="29" textAnchor="middle" fill={isRising ? "#FFE078" : "#FF7B6B"} fontSize="12" fontWeight="800" fontFamily="'JetBrains Mono', monospace">
          {`${String(altitudeMeters).padStart(2, "0")}m`}
        </text>
        <rect x="8" y="35" width="40" height="3.2" rx="1.6" fill="#1F2C40" />
        <rect
          x="8"
          y="35"
          width={Math.max(4, Math.round(liftProgress * 40))}
          height="3.2"
          rx="1.6"
          fill={isRising ? "#F5B942" : "#E8544A"}
        />
      </g>

      {/* Blinding White-Gold Transition Flare at Top of Tube as Katniss Emerges Into the Arena */}
      {nearTopFlash > 0 && (
        <rect
          width="686"
          height="386"
          fill="#FFFDF0"
          opacity={Math.min(0.88, nearTopFlash * 0.85)}
          pointerEvents="none"
        />
      )}
    </g>
  );
};
