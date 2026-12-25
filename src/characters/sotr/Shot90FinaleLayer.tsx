import React from "react";
import { type Shot90FrameState } from "../../logic/sotrShot90State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { HAYMITCH_ARENA_CLOAK_DEF } from "./sotrShot41To50Cast";
import { LiquorBottleProp } from "./props/SotrSharedProps";
import { VictorsKitchenShell25D } from "./props/Shot90Kitchen25DProps";
import { VictorsKitchenTable25D, VintageVolunteeringTv25D } from "./props/Shot90TvAndTableProps";

interface LayerProps {
  idPrefix: string;
  frame: Shot90FrameState;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
}

/**
 * Shot 90 Masterpiece Scene Composition Layer:
 *   - Layer 4 (Backdrop): True 5-plane 2.5D Victors' Village kitchen, recessed beveled window,
 *     2.5D neighbor houses, swaying Seam pines & diagonal pouring rain
 *   - Layer 3 (Support): Angled 2.5D vintage walnut CRT television projecting live District 12
 *     Reaping Square (Katniss raising arm + 4 distinct rigged crowd NPCs)
 *   - Layer 2 (Hero): Older grizzled Haymitch Abernathy on exact unified CharacterRig anatomy
 *     (matching Shot 3 & Shots 1-2-10-60!), holding clear liquor bottle locked rigidly in hand,
 *     freezing mid-pour to stare intently at Katniss as sunrise catches his glistening eyes
 *   - Layer 1 (FG): 2.5D oak kitchen table, arched clear liquor stream / hanging droplet,
 *     chipped glass tumbler w/ ripples, empty bottles, scarred BrassFlintStrikerProp & soft oil lamp
 *   - Opening Transition: Seamless circular match-dissolve iris from 16yo Haymitch's broken stare
 */
export const Shot90FinaleLayer: React.FC<LayerProps> = ({
  idPrefix,
  frame,
  layerHero,
  layerSupport,
  layerFx,
  layerBackdrop,
}) => {
  const bodyBaseX = 368;
  const bodyBaseY = 294 + frame.breathY;
  const bodyScale = 1.58;

  // Hand-locked bottle lip kinematics so clear liquor stream ALWAYS exits exact bottle mouth!
  const armDeg = frame.armAngleDeg;
  const armRad = (armDeg * Math.PI) / 180;
  const bOffX = 0;
  const bOffY = 26;
  const bottleAngleDeg = frame.bottleTiltDeg - 26;
  const bRelRad = ((bottleAngleDeg - armDeg) * Math.PI) / 180;
  const lipArmX = bOffX + Math.sin(bRelRad) * 26;
  const lipArmY = bOffY - Math.cos(bRelRad) * 26;
  const lipBodyX = 16.0 + lipArmX * Math.cos(armRad) - lipArmY * Math.sin(armRad);
  const lipBodyY = -50 + lipArmX * Math.sin(armRad) + lipArmY * Math.cos(armRad);
  const mouthX = bodyBaseX + lipBodyX * bodyScale;
  const mouthY = bodyBaseY + lipBodyY * bodyScale;

  const glassX = 304;
  const glassSurfaceY = 288 + (18 - (4 + Math.max(0.08, Math.min(0.9, frame.glassFillLevel)) * 28));

  // Smooth grounded head lift & turn toward TV screen on the right
  const headRotDeg = -6 * (1 - frame.headLookUp) + 12 * frame.headLookUp;
  const headShiftX = frame.headLookUp * 2.5;
  const headShiftY = frame.headLookUp * -2.2;
  const eyeXShift = frame.headLookUp * 2.6;
  const s = frame.sunriseGlow;

  // Exact unified CharacterRig head silhouette path matching Shot 3 & Shots 1-2
  const rigHeadD =
    "M0,-40 C13.5,-40 21.5,-32 21.5,-19.5 C21.5,-7 13.5,2 0,2 C-13.5,2 -21.5,-7 -21.5,-19.5 C-21.5,-32 -13.5,-40 0,-40 Z";

  // Match-cut circular iris centered directly over Haymitch's haunted eyes
  const irisRadius = 52 + frame.irisReveal * 620;

  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-skin`} x1="1" y1="0.2" x2="0" y2="0.6">
          <stop offset="0%" stopColor={frame.headLookUp > 0.35 ? "#BCE4FA" : "#ECC29A"} />
          <stop offset="44%" stopColor="#D6A680" />
          <stop offset="100%" stopColor={s > 0.35 ? "#A67C64" : "#7D615A"} />
        </linearGradient>
        <linearGradient id={`${idPrefix}-vest`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#45444A" />
          <stop offset="50%" stopColor="#2A2830" />
          <stop offset="100%" stopColor="#16171F" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-tv-shaft`} x1="1" y1="0.4" x2="0" y2="0.6">
          <stop offset="0%" stopColor="#84D8FF" stopOpacity={(0.22 * frame.tvFlicker).toFixed(2)} />
          <stop offset="100%" stopColor="#56AEE6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-dawn-shaft`} x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0%" stopColor="#FFE1A8" stopOpacity={(0.08 + s * 0.36).toFixed(2)} />
          <stop offset="100%" stopColor="#FFA464" stopOpacity="0" />
        </linearGradient>
        <pattern id={`${idPrefix}-wool`} width="8" height="8" patternUnits="userSpaceOnUse">
          <path d="M0,4 H8 M4,0 V8" stroke="#0C0D12" strokeWidth="0.6" opacity="0.26" />
          <circle cx="2" cy="2" r="0.6" fill="#FFFFFF" opacity="0.06" />
        </pattern>
        <clipPath id={`${idPrefix}-iris`}>
          <circle cx="368" cy="164" r={irisRadius.toFixed(1)} />
        </clipPath>
      </defs>

      {/* Main Victors' Village scene revealed cleanly through circular match-cut iris */}
      <g clipPath={frame.irisReveal < 0.99 ? `url(#${idPrefix}-iris)` : undefined}>
        {/* Layer 4: 2.5D Kitchen Architecture + Recessed Window + 2.5D Exterior Houses */}
        {layerBackdrop && (
          <VictorsKitchenShell25D idPrefix={`${idPrefix}-shell`} frame={frame} showRain={layerFx} />
        )}

        {/* Layer 3: Vintage 2.5D Flickering CRT Television with Katniss & 4 Distinct Crowd NPCs */}
        {layerSupport && (
          <g transform="translate(552, 186) scale(0.96)">
            <VintageVolunteeringTv25D
              idPrefix={`${idPrefix}-tv`}
              frame={frame}
              showBroadcastCharacters
            />
          </g>
        )}

        {/* Layer 2: Older Haunted Haymitch Abernathy (unified CharacterRig geometry!) */}
        {layerHero && (
          <g transform={`translate(${bodyBaseX}, ${bodyBaseY.toFixed(1)}) scale(${bodyScale})`}>
            {/* High-back wooden Victors' Village kitchen chair */}
            <path d="M-32,-78 L-24,-78 L-28,-8 L-36,-8 Z" fill="#211610" stroke="#0D0906" strokeWidth="0.9" />
            <path d="M24,-78 L32,-78 L36,-8 L28,-8 Z" fill="#2B1D14" stroke="#0D0906" strokeWidth="0.9" />
            <rect x="-34" y="-76" width="68" height="9" rx="1.4" fill="#362217" stroke="#100A07" strokeWidth="0.9" />

            {/* Solid neck connector */}
            <rect x="-12" y="-66" width="24" height="14" rx="4" fill="#8C6350" />

            {/* Unified RigTorso */}
            <path
              d="M-19.6,-58 L19.6,-58 L17.6,-34 L18.2,-12 L-18.2,-12 L-17.6,-34 Z"
              fill={`url(#${idPrefix}-vest)`}
              stroke="#0E0D11"
              strokeWidth="1.2"
            />
            <path
              d="M-19.6,-58 L19.6,-58 L17.6,-34 L18.2,-12 L-18.2,-12 L-17.6,-34 Z"
              fill={`url(#${idPrefix}-wool)`}
            />
            {/* Faded cream open-collar shirt front */}
            <polygon points="-9.5,-58 9.5,-58 4,-34 -4,-34" fill="#C4B699" stroke="#5A4E3F" strokeWidth="0.8" />
            <line x1="-5" y1="-58" x2="0" y2="-40" stroke="#8C7B66" strokeWidth="0.9" />
            <line x1="5" y1="-58" x2="0" y2="-40" stroke="#8C7B66" strokeWidth="0.9" />
            <line x1="0" y1="-34" x2="0" y2="-12" stroke="#15151A" strokeWidth="0.9" />
            <circle cx="-3.6" cy="-28" r="1.4" fill="#C9963A" />
            <circle cx="-3.6" cy="-20" r="1.4" fill="#C9963A" />

            {/* Dual Rim Light: cool CRT cyan on right shoulder + rain/sunrise gold on left shoulder */}
            <path d="M18.6,-57 L16.8,-14" stroke="#8AD9FF" strokeWidth="2.0" strokeLinecap="round" opacity={(0.72 * frame.tvFlicker).toFixed(2)} />
            <path d="M-18.6,-57 L-16.8,-14" stroke={s > 0.3 ? "#FFD18C" : "#7AC0E8"} strokeWidth="1.8" strokeLinecap="round" opacity={(0.48 + s * 0.42).toFixed(2)} />

            {/* Leather belt & brass buckle */}
            <rect x="-18.6" y="-21" width="37.2" height="5" rx="1" fill="#472A18" stroke="#170E09" strokeWidth="0.8" />
            <rect x="-4.4" y="-22" width="8.8" height="7" rx="1" fill="#C9963A" stroke="#3D2A0C" strokeWidth="0.7" />
            <rect x="-2" y="-20" width="4" height="3" rx="0.4" fill="#2A1A10" />

            {/* Left resting arm on knee/table */}
            <g transform="translate(-16.2, -50) rotate(22)">
              <rect x="-5.1" y="-2" width="10.2" height="26.5" rx="5.1" fill="#ABA08B" stroke="#241B16" strokeWidth="0.95" />
              <line x1="-4.6" y1="21.5" x2="4.6" y2="21.5" stroke="#80705E" strokeWidth="1.4" />
              <g transform="translate(0, 21.5)">
                <ellipse cx="0" cy="4.2" rx="5.1" ry="5.4" fill="#CFA17D" stroke="#2B1C16" strokeWidth="0.85" />
                <ellipse cx="-3.8" cy="2.1" rx="2.4" ry="1.9" transform="rotate(-18 -3.8 2.1)" fill="#CFA17D" stroke="#2B1C16" strokeWidth="0.7" />
              </g>
            </g>

            {/* Head lifting & locking gaze fiercely toward young Katniss on TV */}
            <g transform={`translate(${headShiftX.toFixed(1)}, ${(-61 + headShiftY).toFixed(1)}) rotate(${headRotDeg.toFixed(1)})`}>
              {/* Messy dark curly back hair */}
              <g fill="#1C1615" stroke="#0B0807" strokeWidth="0.85">
                <circle cx="-18" cy="-21" r="7.5" />
                <circle cx="-21" cy="-12" r="6.5" />
                <circle cx="18" cy="-21" r="7.2" />
                <circle cx="20" cy="-12" r="6.2" />
                <circle cx="-9" cy="-35" r="7" />
                <circle cx="9" cy="-35" r="7" />
                <circle cx="0" cy="-38" r="8" />
              </g>
              {/* Ears catching dual window/TV rims */}
              <ellipse cx="-20.5" cy="-19" rx="3.4" ry="5" fill={s > 0.35 ? "#E6B58A" : "#967C74"} />
              <ellipse cx="20.5" cy="-19" rx="3.4" ry="5" fill="#BEE2F7" />
              {/* Face contour */}
              <path d={rigHeadD} fill={`url(#${idPrefix}-skin)`} stroke="#2B1C16" strokeWidth="1" />
              {/* Grizzled mentor stubble */}
              <path
                d="M-19,-13 C-15,-1 -8,2 0,2 C8,2 15,-1 19,-13 C12,-7 6,-5 0,-5 C-6,-5 -12,-7 -19,-13 Z"
                fill="#292324"
                opacity="0.52"
              />
              {/* Tired under-eye hollows */}
              <path d="M-14,-15 Q-8.5,-12 -3,-15 M3,-15 Q8.5,-12 14,-15" fill="none" stroke="#59433E" strokeWidth="1" opacity="0.72" />
              {/* Expressive eyes: blink briefly during pour, wide dawn-glint focus when locking onto TV! */}
              {frame.eyeBlink > 0.55 ? (
                <>
                  <path d="M-13,-20 Q-8.5,-18 -4,-20" fill="none" stroke="#1E1716" strokeWidth="1.9" strokeLinecap="round" />
                  <path d="M4,-20 Q8.5,-18 13,-20" fill="none" stroke="#1E1716" strokeWidth="1.9" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <ellipse cx="-8" cy="-20" rx="5.2" ry={frame.headLookUp > 0.4 ? "3.6" : "3.1"} fill="#EEF3F5" stroke="#1C1514" strokeWidth="0.9" />
                  <ellipse cx="8" cy="-20" rx="5.2" ry={frame.headLookUp > 0.4 ? "3.6" : "3.1"} fill="#EEF3F5" stroke="#1C1514" strokeWidth="0.9" />
                  <circle cx={-8 + eyeXShift} cy={-20 - frame.headLookUp * 0.7} r="2.1" fill="#465A68" />
                  <circle cx={8 + eyeXShift} cy={-20 - frame.headLookUp * 0.7} r="2.1" fill="#465A68" />
                  {/* Dual sunrise/TV spark specular glints catching older Haymitch's eyes! */}
                  <circle
                    cx={-8 + eyeXShift - 0.8}
                    cy={-21 - frame.headLookUp * 0.6}
                    r={(0.85 + frame.eyeDawnGlint * 0.45).toFixed(2)}
                    fill={s > 0.35 ? "#FFF0BA" : "#D6F4FF"}
                    opacity={frame.eyeDawnGlint.toFixed(2)}
                  />
                  <circle
                    cx={8 + eyeXShift - 0.8}
                    cy={-21 - frame.headLookUp * 0.6}
                    r={(0.85 + frame.eyeDawnGlint * 0.45).toFixed(2)}
                    fill={s > 0.35 ? "#FFF0BA" : "#D6F4FF"}
                    opacity={frame.eyeDawnGlint.toFixed(2)}
                  />
                  <path d="M-13.5,-22.2 L-3,-21.2 M3,-21.2 L13.5,-22.2" stroke="#221916" strokeWidth="2.0" strokeLinecap="round" />
                </>
              )}
              {/* Heavy furrowed dark brows */}
              <path d="M-15,-27.2 L-3,-24.6 M15,-27.2 L3,-24.6" stroke="#211815" strokeWidth="2.2" strokeLinecap="round" />
              {/* Somber parted mouth softening into stunned stillness on look_up */}
              {frame.headLookUp > 0.55 ? (
                <path d="M-5.5,-7.5 Q0,-6.2 5.5,-7.4" fill="none" stroke="#36221C" strokeWidth="1.6" strokeLinecap="round" />
              ) : (
                <path d="M-6.5,-7.5 Q0,-9 6.5,-7" fill="none" stroke="#36221C" strokeWidth="1.6" strokeLinecap="round" />
              )}
              {/* Swept dark curly crown with mentor silver streaks at temples */}
              <path
                d="M-22,-22 C-24,-39 -12,-46 0,-45 C12,-46 24,-39 22,-22 C16,-31 8,-33 0,-30 C-8,-33 -16,-31 -22,-22 Z"
                fill="#29201D"
                stroke="#0F0B0A"
                strokeWidth="0.95"
              />
              <path d="M-11,-41 Q-25,-45 -32,-34 Q-22,-35 -16,-29" fill="#231B18" stroke="#0F0B0A" strokeWidth="0.85" />
              <path d="M12,-35 Q20,-27 19,-18" fill="none" stroke="#C5CFDB" strokeWidth="1.7" strokeLinecap="round" opacity="0.78" />
              <path d="M-17,-31 Q-21,-23 -19,-16" fill="none" stroke="#A6B0BD" strokeWidth="1.45" strokeLinecap="round" opacity="0.66" />
              <path d="M-8,-42 Q-20,-47 -27,-38" fill="none" stroke="#A2ACB8" strokeWidth="1.35" strokeLinecap="round" opacity="0.62" />
            </g>

            {/* Right arm holding tilted clear white-liquor bottle rigidly locked inside hand */}
            <g transform={`translate(16.0, -50) rotate(${armDeg.toFixed(1)})`}>
              <rect x="-5.1" y="-2" width="10.2" height="28" rx="5.1" fill="#ABA08B" stroke="#241B16" strokeWidth="0.95" />
              <line x1="-4.6" y1="22.5" x2="4.6" y2="22.5" stroke="#80705E" strokeWidth="1.4" />
              <g transform={`translate(${bOffX}, ${bOffY}) rotate(${(bottleAngleDeg - armDeg).toFixed(1)})`}>
                <LiquorBottleProp
                  idPrefix={`${idPrefix}-pour-btl`}
                  tint="clear"
                  scale={0.62}
                  labelText="12"
                  showCork={false}
                />
              </g>
              {/* Wrapped mitten hand gripping bottle cleanly */}
              <g transform={`translate(${bOffX}, ${bOffY - 1.5})`}>
                <ellipse cx="0" cy="2.6" rx="5.4" ry="5.1" fill="#DFB089" stroke="#2B1C16" strokeWidth="0.85" />
                <ellipse cx="-3.6" cy="0.2" rx="2.6" ry="2.1" transform="rotate(-22 -3.6 0.2)" fill="#DFB089" stroke="#2B1C16" strokeWidth="0.7" />
                <path d="M-2.2,4.2 Q0.8,5.6 3.8,3.6" fill="none" stroke="#8C6350" strokeWidth="0.9" strokeLinecap="round" opacity="0.65" />
              </g>
            </g>
          </g>
        )}

        {/* Layer 1: Foreground 2.5D Oak Table, Clear Liquor Pour/Drop, Chipped Glass & Brass Flint Striker */}
        {layerBackdrop && (
          <VictorsKitchenTable25D
            idPrefix={`${idPrefix}-tbl`}
            frame={frame}
            mouthX={mouthX}
            mouthY={mouthY}
            glassX={glassX}
            glassSurfaceY={glassSurfaceY}
          />
        )}

        {/* Diagonal volumetric shafts & dust motes strictly inside light cones (zero confetti dots!) */}
        {layerFx && (
          <g pointerEvents="none">
            <polygon points="480,148 548,148 392,282 322,226" fill={`url(#${idPrefix}-tv-shaft)`} />
            <polygon points="154,54 256,54 412,282 262,282" fill={`url(#${idPrefix}-dawn-shaft)`} />
            {[
              [466, 178], [442, 196], [420, 214], [244, 152], [278, 174], [312, 198], [336, 224],
            ].map(([mx, my], idx) => (
              <circle
                key={idx}
                cx={mx + Math.sin(frame.localTimeSec * 0.9 + idx * 1.4) * 5}
                cy={my - ((frame.localTimeSec * 8 + idx * 7) % 18)}
                r={idx < 3 ? 1.1 : 1.25}
                fill={idx < 3 ? "#BCEEFF" : "#FFE6A8"}
                opacity={idx < 3 ? (0.34 * frame.tvFlicker).toFixed(2) : (0.14 + s * 0.42).toFixed(2)}
              />
            ))}
          </g>
        )}
      </g>

      {/* === OPENING MATCH-DISSOLVE: 16-year-old broken Haymitch fading into older Haymitch === */}
      {frame.youngGhostOpacity > 0.03 && layerHero && (
        <g opacity={frame.youngGhostOpacity.toFixed(2)} pointerEvents="none">
          <rect x="0" y="0" width="686" height="386" fill="#0B1018" opacity={(frame.youngGhostOpacity * 0.72).toFixed(2)} />
          <g>
            <CharacterRig
              characterId="beetee"
              definitionOverride={HAYMITCH_ARENA_CLOAK_DEF}
              pose="center"
              side="right"
              x={368}
              y={356}
              scale={2.55}
              animate={false}
              hearthGlow={false}
              hideShadow
              idPrefix={`${idPrefix}-young-ghost`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                eyeState: "grieving",
                mouthShape: "flat",
                headTiltDeg: -2,
              }}
            />
          </g>
          {/* Subtle circular dissolve aperture ring guiding eye across 24 years */}
          <circle
            cx="368"
            cy="164"
            r={Math.min(260, 52 + frame.irisReveal * 180)}
            fill="none"
            stroke="#FFE29E"
            strokeWidth="1.6"
            opacity={(frame.youngGhostOpacity * 0.65).toFixed(2)}
          />
        </g>
      )}
    </g>
  );
};
