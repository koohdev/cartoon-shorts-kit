import React from "react";
import { type ClockMoodPalette } from "../../logic/clockState";
import {
  CAPITOL_NPC_DEFS,
  CharacterRig,
  NEUTRAL_CUTOUT_FRAME,
  type CutoutFrameState,
} from "../system";

interface KatnissTubeBackdropProps {
  idPrefix: string;
  mood: ClockMoodPalette;
  step: number;
  liftProgress: number;
  isRising: boolean;
  roomScrollY: number;
  animate: boolean;
  silhouetteMode: boolean;
}

/**
 * Packed, multi-layer subterranean Capitol Launch Bay & vertical armored Launch Shaft:
 * - Upper rushing steel shaft: curved bulkhead rings, bolted gusset brackets, pressurized pipes,
 *   industrial hazard bands, recessed amber strobes, rising motion streaks & steam vents.
 * - Overhead iris hatch: interlocking mechanical blast petals opening onto blinding tropical sky,
 *   faint palm-frond silhouettes, and volumetric god-rays pouring down the cylinder.
 * - Scrolling underground Launch Bay: reinforced concrete wall bays, hydraulic gantry columns,
 *   left blast airlock + District 12 prep rack + glowing vitals screen, right multi-tiered launch
 *   control station with miniature arena clock display, floor reflections & amber hazard chevrons.
 * - Full CharacterRig NPC cast: Cinna (gold eyeliner + Mockingjay pin coat), two armored Peacekeepers
 *   hauling him away, a third Peacekeeper guarding the airlock, and a Launch Technician at the console.
 */
export const KatnissTubeBackdrop: React.FC<KatnissTubeBackdropProps> = ({
  idPrefix,
  mood,
  step,
  liftProgress,
  isRising,
  roomScrollY,
  animate,
  silhouetteMode,
}) => {
  const shaftOffset = (step * 28) % 64;
  const nearTopFlash = step >= 19 ? (step - 18) / 5 : 0;
  const alarmOn = step % 2 === 0;
  const bayOpacity = Math.max(0, 1 - liftProgress * 1.28);

  // Full stepped cutout NPC frames for Cinna's capture & console operator
  const pkLeftFrame: CutoutFrameState = {
    ...NEUTRAL_CUTOUT_FRAME,
    tick: step,
    facingFlip: 1,
    bodyTiltDeg: step < 6 ? (step % 2 === 0 ? -9 : -5) : -12,
    bodyBounceY: step % 2 === 0 ? -2 : 0,
    leftFootX: step % 2 === 0 ? -4 : 2,
    rightFootX: step % 2 === 0 ? 2 : -4,
    eyeState: "angry",
    rightArmAngleDelta: step < 6 ? -54 : -42,
    leftArmAngleDelta: 22,
  };

  const cinnaFrame: CutoutFrameState = {
    ...NEUTRAL_CUTOUT_FRAME,
    tick: step,
    facingFlip: 1,
    bodyTiltDeg: step % 2 === 0 ? 11 : 6,
    bodyBounceY: step % 2 === 0 ? 3 : 0,
    headTiltDeg: 5,
    eyeState: "wide",
    mouthShape: step % 2 === 0 ? "wide" : "open",
    armPose: "raised",
    handSwap: "open",
    rightArmAngleDelta: step % 2 === 0 ? -62 : -48,
    leftArmAngleDelta: step % 2 === 0 ? 44 : 28,
  };

  const pkRightFrame: CutoutFrameState = {
    ...NEUTRAL_CUTOUT_FRAME,
    tick: step,
    facingFlip: -1,
    bodyTiltDeg: step % 2 === 0 ? 8 : 4,
    bodyBounceY: step % 2 === 0 ? -2 : 0,
    eyeState: "angry",
    rightArmAngleDelta: -68,
    leftArmAngleDelta: 34,
  };

  const pkGuardFrame: CutoutFrameState = {
    ...NEUTRAL_CUTOUT_FRAME,
    tick: step,
    facingFlip: 1,
    bodyTiltDeg: 1,
    rightArmAngleDelta: -36,
  };

  const techFrame: CutoutFrameState = {
    ...NEUTRAL_CUTOUT_FRAME,
    tick: step,
    facingFlip: -1,
    bodyTiltDeg: isRising ? -5 : -2,
    headTiltDeg: isRising ? -6 : 4,
    eyeState: isRising ? "wide" : "neutral",
    mouthShape: step % 4 === 2 ? "small" : "closed",
    rightArmAngleDelta: step % 2 === 0 ? -42 : -28,
    leftArmAngleDelta: step % 2 === 0 ? -22 : -36,
  };

  const irisOpen = 72 + liftProgress * 92;

  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-shaft-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={step >= 12 ? "#5A6273" : "#182030"} />
          <stop offset="42%" stopColor="#121824" />
          <stop offset="100%" stopColor="#080B12" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-bay-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E2738" />
          <stop offset="65%" stopColor="#141B29" />
          <stop offset="100%" stopColor="#0D121C" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-bay-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#263145" />
          <stop offset="35%" stopColor="#161E2C" />
          <stop offset="100%" stopColor="#0B0F18" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-light-cone`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D4ECFF" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#7BB4E8" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${idPrefix}-alarm-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF5247" stopOpacity={alarmOn ? "0.48" : "0.14"} />
          <stop offset="65%" stopColor="#C92820" stopOpacity={alarmOn ? "0.18" : "0.04"} />
          <stop offset="100%" stopColor="#C92820" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${idPrefix}-hatch-glare`} cx="50%" cy="5%" r="62%">
          <stop offset="0%" stopColor="#FFFDF2" stopOpacity={0.62 + nearTopFlash * 0.38} />
          <stop offset="32%" stopColor={mood.sunGlow} stopOpacity={0.38 + liftProgress * 0.44} />
          <stop offset="100%" stopColor="#121722" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${idPrefix}-metal-col`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1E2738" />
          <stop offset="35%" stopColor="#46556E" />
          <stop offset="68%" stopColor="#263144" />
          <stop offset="100%" stopColor="#111621" />
        </linearGradient>
        <pattern id={`${idPrefix}-hazard`} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="14" height="14" fill="#181E28" />
          <rect width="7" height="14" fill="#E3A534" opacity="0.82" />
        </pattern>
      </defs>

      {/* Deep subterranean vertical steel shaft background */}
      <rect width="686" height="386" fill={`url(#${idPrefix}-shaft-bg)`} />

      {/* Outer shaft architectural bay recesses & vertical guide rail columns */}
      <g opacity="0.86">
        <rect x="0" y="0" width="218" height="386" fill="#0F1520" opacity="0.52" />
        <rect x="468" y="0" width="218" height="386" fill="#0F1520" opacity="0.52" />
        {/* Heavy vertical chrome hydraulic rails flanking the launch tube */}
        <rect x="184" y="0" width="16" height="386" fill={`url(#${idPrefix}-metal-col)`} />
        <rect x="486" y="0" width="16" height="386" fill={`url(#${idPrefix}-metal-col)`} />
        {/* Secondary braided pressurized conduit pipes */}
        <rect x="148" y="0" width="9" height="386" fill="#2A354A" stroke="#0C111A" strokeWidth="1" />
        <rect x="160" y="0" width="5" height="386" fill="#4E5E7A" opacity="0.65" />
        <rect x="520" y="0" width="9" height="386" fill="#2A354A" stroke="#0C111A" strokeWidth="1" />
        <rect x="532" y="0" width="5" height="386" fill="#4E5E7A" opacity="0.65" />
        {/* Far outer vertical bulkhead ribs */}
        <line x1="76" y1="0" x2="76" y2="386" stroke="#283347" strokeWidth="4" />
        <line x1="610" y1="0" x2="610" y2="386" stroke="#283347" strokeWidth="4" />
      </g>

      {/* Rushing Steel Segment Rings, Gusset Brackets, Hazard Bands & Amber Shaft Strobes */}
      {Array.from({ length: 8 }).map((_, i) => {
        const ry = i * 64 + (isRising ? shaftOffset : 0) - 48;
        const litStrobe = (i + step) % 3 === 0;
        return (
          <g key={i} opacity={0.4 + liftProgress * 0.48}>
            {/* Left structural girder ring & gusset */}
            <rect x="0" y={ry - 6} width="224" height="12" fill="#263145" stroke="#0C1018" strokeWidth="1" />
            <rect x="0" y={ry - 6} width="224" height="2.4" fill="#5D6F8F" opacity="0.65" />
            <polygon points={`200,${ry + 6} 224,${ry + 6} 200,${ry + 22}`} fill="#1C2536" />
            <rect x="18" y={ry - 3} width="46" height="6" fill={`url(#${idPrefix}-hazard)`} opacity="0.72" />
            {/* Right structural girder ring & gusset */}
            <rect x="462" y={ry - 6} width="224" height="12" fill="#263145" stroke="#0C1018" strokeWidth="1" />
            <rect x="462" y={ry - 6} width="224" height="2.4" fill="#5D6F8F" opacity="0.65" />
            <polygon points={`486,${ry + 6} 462,${ry + 6} 486,${ry + 22}`} fill="#1C2536" />
            <rect x="622" y={ry - 3} width="46" height="6" fill={`url(#${idPrefix}-hazard)`} opacity="0.72" />
            {/* Recessed bolt rivets */}
            <circle cx="192" cy={ry} r="1.8" fill="#8A9DB8" opacity="0.75" />
            <circle cx="494" cy={ry} r="1.8" fill="#8A9DB8" opacity="0.75" />
            {/* Amber shaft beacon strobes */}
            <rect
              x="114"
              y={ry - 3.5}
              width="24"
              height="7"
              rx="2"
              fill={litStrobe ? "#FFE078" : "#C97D2C"}
              opacity={litStrobe ? 0.92 : 0.4}
            />
            <rect
              x="548"
              y={ry - 3.5}
              width="24"
              height="7"
              rx="2"
              fill={litStrobe ? "#FFE078" : "#C97D2C"}
              opacity={litStrobe ? 0.92 : 0.4}
            />
          </g>
        );
      })}

      {/* High-speed vertical wind streaks & drifting condensation steam when shooting upward */}
      {isRising && (
        <g pointerEvents="none" opacity={0.28 + liftProgress * 0.42}>
          {[32, 92, 138, 174, 512, 558, 602, 654].map((sx, idx) => {
            const sy = ((step * 54 + idx * 97) % 420) - 40;
            return (
              <line
                key={sx}
                x1={sx}
                y1={sy}
                x2={sx}
                y2={sy + 48 + (idx % 3) * 18}
                stroke="#C9E2FF"
                strokeWidth={idx % 2 === 0 ? "1.6" : "0.9"}
                strokeLinecap="round"
                opacity="0.65"
              />
            );
          })}
          {/* Rising pressurized white steam bursts from hydraulic rails */}
          <ellipse cx="204" cy={180 + (step % 4) * 32} rx="22" ry="12" fill="#DCEBFF" opacity="0.16" />
          <ellipse cx="482" cy={220 - (step % 4) * 28} rx="24" ry="14" fill="#DCEBFF" opacity="0.16" />
        </g>
      )}

      {/* ==================== UNDERGROUND CAPITOL LAUNCH BAY (scrolls downward!) ==================== */}
      <g transform={`translate(0, ${roomScrollY})`} opacity={bayOpacity}>
        {/* Architectural concrete & brushed steel back wall */}
        <rect x="0" y="96" width="686" height="192" fill={`url(#${idPrefix}-bay-wall)`} />
        <g stroke="#29354B" strokeWidth="1.4" opacity="0.82">
          <line x1="68" y1="96" x2="68" y2="288" />
          <line x1="154" y1="96" x2="154" y2="288" />
          <line x1="532" y1="96" x2="532" y2="288" />
          <line x1="618" y1="96" x2="618" y2="288" />
          <line x1="0" y1="146" x2="686" y2="146" />
          <line x1="0" y1="228" x2="686" y2="228" />
        </g>
        {/* Heavy angled Capitol buttress struts framing the bay */}
        <polygon points="0,96 28,96 64,288 0,288" fill="#111722" opacity="0.72" />
        <polygon points="686,96 658,96 622,288 686,288" fill="#111722" opacity="0.72" />

        {/* Left Airlock Blast Doorway behind Peacekeeper Guard */}
        <g transform="translate(18, 174)">
          <rect x="0" y="0" width="44" height="114" rx="3" fill="#0D121C" stroke="#4D5E7A" strokeWidth="2" />
          <line x1="22" y1="0" x2="22" y2="114" stroke="#36445C" strokeWidth="1.8" />
          <rect x="6" y="16" width="32" height="12" rx="1.5" fill="#2A364C" />
          <rect x="6" y="34" width="32" height="2" fill="#E35449" opacity={alarmOn ? "0.95" : "0.42"} />
          <circle cx="14" cy="64" r="2.2" fill="#F29B38" />
          <circle cx="30" cy="64" r="2.2" fill="#F29B38" />
          {/* Overhead illuminated corridor strip */}
          <rect x="-4" y="-12" width="52" height="6" rx="2" fill="#C9423B" opacity={alarmOn ? "0.9" : "0.35"} />
        </g>

        {/* Recessed Overhead Bay Light Fixtures & Volumetric Downward Cones */}
        <rect x="28" y="114" width="166" height="9" rx="3" fill="#D4EBFF" opacity="0.62" />
        <polygon points="36,123 188,123 218,288 12,288" fill={`url(#${idPrefix}-light-cone)`} />
        <rect x="492" y="114" width="166" height="9" rx="3" fill="#D4EBFF" opacity="0.62" />
        <polygon points="500,123 650,123 674,288 470,288" fill={`url(#${idPrefix}-light-cone)`} />

        {/* Pulsing Red Emergency Security Beacon over Cinna's capture zone */}
        <circle cx="116" cy="196" r="118" fill={`url(#${idPrefix}-alarm-glow)`} pointerEvents="none" />
        <rect x="108" y="128" width="16" height="8" rx="2" fill={alarmOn ? "#FF6B5E" : "#8F2D27"} />

        {/* Left Bay Props: District 12 Tribute Prep Display & Hanging Garment Case */}
        <g transform="translate(158, 178)">
          <rect x="0" y="0" width="46" height="62" rx="3" fill="#101824" stroke="#4D5F7D" strokeWidth="1.5" />
          {/* Glowing green vitals monitor */}
          <polyline
            points="6,24 14,24 18,12 22,34 27,18 31,24 40,24"
            fill="none"
            stroke="#55E3A8"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="6" y="40" width="34" height="4" rx="1" fill="#F5B942" opacity="0.82" />
          <rect x="6" y="48" width="22" height="4" rx="1" fill="#5CE1E6" opacity="0.72" />
        </g>

        {/* Subterranean Metallic Launch Bay Floor & Caution Striping */}
        <rect x="0" y="286" width="686" height="100" fill={`url(#${idPrefix}-bay-floor)`} />
        <line x1="0" y1="286" x2="686" y2="286" stroke="#627594" strokeWidth="2.2" />
        {/* Industrial floor panel grid lines */}
        <g stroke="#29364C" strokeWidth="1.3" opacity="0.72">
          <line x1="90" y1="286" x2="22" y2="386" />
          <line x1="176" y1="286" x2="148" y2="386" />
          <line x1="510" y1="286" x2="538" y2="386" />
          <line x1="596" y1="286" x2="664" y2="386" />
          <line x1="0" y1="322" x2="686" y2="322" />
        </g>
        {/* Amber-and-black hazard perimeter strips beside launch pit */}
        <rect x="0" y="288" width="218" height="8" fill={`url(#${idPrefix}-hazard)`} opacity="0.8" />
        <rect x="468" y="288" width="218" height="8" fill={`url(#${idPrefix}-hazard)`} opacity="0.8" />
        {/* Subtle floor light reflections */}
        <ellipse cx="118" cy="306" rx="76" ry="12" fill={alarmOn ? "#FF5247" : "#6CA8E0"} opacity="0.16" />
        <ellipse cx="566" cy="306" rx="68" ry="11" fill="#62C8FF" opacity="0.14" />

        {/* Stenciled District 12 bay number on back wall */}
        <text
          x="114"
          y="162"
          textAnchor="middle"
          fill="#627799"
          fontSize="11"
          fontWeight="800"
          fontFamily="'JetBrains Mono', monospace"
          letterSpacing="1.6"
          opacity="0.72"
        >
          BAY · D-12
        </text>
        <text
          x="574"
          y="162"
          textAnchor="middle"
          fill="#627799"
          fontSize="11"
          fontWeight="800"
          fontFamily="'JetBrains Mono', monospace"
          letterSpacing="1.6"
          opacity="0.72"
        >
          LAUNCH CTRL
        </text>

        {/* Right Side Control Room Monitors (behind the Launch Tech NPC!) */}
        <g transform="translate(508, 174)">
          <rect x="0" y="0" width="136" height="58" rx="4" fill="#0E141F" stroke="#4D6182" strokeWidth="1.6" />
          {/* Mini Clock Arena radial diagram screen */}
          <circle cx="34" cy="29" r="19" fill="#132638" stroke="#5CE1E6" strokeWidth="1.3" />
          <circle cx="34" cy="29" r="5" fill="#F5B942" />
          {[0, 1, 2, 3, 4, 5].map((k) => {
            const ang = (k * Math.PI) / 3;
            return (
              <line
                key={k}
                x1={34 + Math.cos(ang) * 5}
                y1={29 + Math.sin(ang) * 5}
                x2={34 + Math.cos(ang) * 19}
                y2={29 + Math.sin(ang) * 19}
                stroke="#5CE1E6"
                strokeWidth="0.9"
                opacity="0.65"
              />
            );
          })}
          {/* Ascent telemetry bars */}
          <rect x="64" y="10" width="60" height="7" rx="1.5" fill="#1C293D" />
          <rect x="64" y="10" width={Math.round(14 + liftProgress * 46)} height="7" rx="1.5" fill={isRising ? "#F5B942" : "#E8544A"} />
          <rect x="64" y="23" width="60" height="5" rx="1" fill="#1C293D" />
          <rect x="64" y="23" width="44" height="5" rx="1" fill="#5CE1E6" opacity="0.82" />
          <rect x="64" y="34" width="60" height="5" rx="1" fill="#1C293D" />
          <rect x="64" y="34" width={26 + (step % 4) * 8} height="5" rx="1" fill="#68E39F" opacity="0.78" />
          <text x="64" y="51" fill="#F5D37A" fontSize="6.6" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
            {isRising ? "ASCENDING · LOCK" : "TUBE SEALED · D12"}
          </text>
        </g>

        {/* ======= REAL CHARACTER-RIG NPC CAST (Zero boxes or circles!) ======= */}
        {/* Background Peacekeeper Guard standing watch at the blast airlock */}
        <CharacterRig
          characterId="brutus"
          variantId="arena"
          pose="wave"
          animAction="idle"
          heldProp="blaster"
          side="left"
          x={40}
          y={292}
          scale={0.56}
          animate={animate}
          silhouetteMode={silhouetteMode}
          idPrefix={`${idPrefix}-npc-pk-guard`}
          definitionOverride={CAPITOL_NPC_DEFS.peacekeeper}
          frameOverride={pkGuardFrame}
          propOverride="blaster"
          facingOverride={1}
        />

        {/* Capitol Launch Technician operating the District 12 control bay console */}
        <CharacterRig
          characterId="peeta"
          variantId="arena"
          pose="wave"
          animAction="idle"
          heldProp="none"
          side="right"
          x={576}
          y={318}
          scale={0.68}
          animate={animate}
          silhouetteMode={silhouetteMode}
          idPrefix={`${idPrefix}-npc-tech`}
          definitionOverride={CAPITOL_NPC_DEFS.capitol_tech}
          frameOverride={techFrame}
          propOverride="none"
          facingOverride={-1}
        />

        {/* Multi-tiered angled foreground Launch Control Desk in front of Technician */}
        <g transform="translate(510, 290)">
          <path d="M0,0 L144,0 L158,36 L-10,36 Z" fill="#172030" stroke="#4D6080" strokeWidth="1.5" />
          <path d="M4,4 L140,4 L146,16 L0,16 Z" fill="#233045" />
          <rect x="14" y="8" width="26" height="5" rx="1" fill={isRising ? "#F5B942" : "#E8544A"} />
          <rect x="48" y="8" width="18" height="5" rx="1" fill="#5CE1E6" />
          <rect x="74" y="8" width="38" height="5" rx="1" fill="#6BE6A8" opacity="0.82" />
          <circle cx="124" cy="10.5" r="2.6" fill="#E8544A" className={animate ? "anim-glow" : undefined} />
          <circle cx="134" cy="10.5" r="2.6" fill="#F5B942" />
          {/* Heavy coiled console floor cables */}
          <path d="M12,36 Q2,54 24,58 M132,36 Q148,54 128,58" fill="none" stroke="#0C1018" strokeWidth="4" />
        </g>

        {/* DRAMATIC FOREGROUND CAPTURE: Two armored Peacekeepers hauling Cinna away behind the glass! */}
        <CharacterRig
          characterId="brutus"
          variantId="arena"
          pose="wave"
          animAction="idle"
          heldProp="blaster"
          side="left"
          x={74}
          y={324}
          scale={0.72}
          animate={animate}
          silhouetteMode={silhouetteMode}
          idPrefix={`${idPrefix}-npc-pk-left`}
          definitionOverride={CAPITOL_NPC_DEFS.peacekeeper}
          frameOverride={pkLeftFrame}
          propOverride="blaster"
          facingOverride={1}
        />
        <CharacterRig
          characterId="beetee"
          variantId="arena"
          pose="wave"
          animAction="idle"
          heldProp="none"
          side="left"
          x={116}
          y={328}
          scale={0.7}
          animate={animate}
          silhouetteMode={silhouetteMode}
          idPrefix={`${idPrefix}-npc-cinna`}
          definitionOverride={CAPITOL_NPC_DEFS.cinna}
          frameOverride={cinnaFrame}
          propOverride="none"
          facingOverride={1}
        />
        <CharacterRig
          characterId="gloss"
          variantId="arena"
          pose="wave"
          animAction="idle"
          heldProp="staff"
          side="right"
          x={160}
          y={324}
          scale={0.72}
          animate={animate}
          silhouetteMode={silhouetteMode}
          idPrefix={`${idPrefix}-npc-pk-right`}
          definitionOverride={CAPITOL_NPC_DEFS.peacekeeper}
          frameOverride={pkRightFrame}
          propOverride="staff"
          facingOverride={-1}
        />
      </g>

      {/* ==================== OVERHEAD DILATING ARENA DAYLIGHT HATCH ==================== */}
      <g pointerEvents="none">
        {/* Tropical sunlit sky pouring through opening iris */}
        <ellipse cx="343" cy="22" rx={irisOpen} ry={28 + liftProgress * 22} fill="#FFF7D6" opacity={0.55 + liftProgress * 0.45} />
        <ellipse cx="343" cy="18" rx={irisOpen * 0.72} ry={18 + liftProgress * 14} fill="#88D8FF" opacity={0.35 + liftProgress * 0.4} />
        {/* Interlocking steel iris blast petals framing hatch rim */}
        <path
          d={`M${343 - irisOpen - 46},0 L${343 - irisOpen + 8},26 L${343 - irisOpen - 28},42 Z`}
          fill="#232B3A"
          stroke="#5F7291"
          strokeWidth="1.2"
        />
        <path
          d={`M${343 + irisOpen + 46},0 L${343 + irisOpen - 8},26 L${343 + irisOpen + 28},42 Z`}
          fill="#232B3A"
          stroke="#5F7291"
          strokeWidth="1.2"
        />
        <ellipse cx="343" cy="22" rx={irisOpen} ry={26 + liftProgress * 20} fill="none" stroke="#859AB8" strokeWidth="3" opacity="0.72" />
      </g>

      <rect width="686" height="386" fill={`url(#${idPrefix}-hatch-glare)`} pointerEvents="none" />

      {/* Volumetric golden god-ray beam flooding straight down the glass cylinder */}
      <polygon
        points={`${343 - irisOpen * 0.65},0 ${343 + irisOpen * 0.65},0 478,386 208,386`}
        fill={mood.sunGlow}
        opacity={0.14 + liftProgress * 0.28}
        pointerEvents="none"
      />
      {/* Drifting backlit dust motes inside the volumetric shaft beam */}
      <g fill="#FFF7D6" pointerEvents="none" opacity={0.42 + liftProgress * 0.4}>
        {[268, 304, 336, 368, 396, 418].map((mx, idx) => {
          const my = ((step * 18 + idx * 59) % 300) + 34;
          return <circle key={mx} cx={mx + Math.sin(step + idx) * 6} cy={my} r={idx % 2 === 0 ? 1.8 : 1.1} />;
        })}
      </g>
    </g>
  );
};
