import React from "react";
import { type Shot90FrameState } from "../../../logic/sotrShot90State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../../system";
import {
  KATNISS_REAPING_TV_DEF,
  REAPING_SQUARE_NPC_DEFS,
} from "../sotrShot90Cast";
import {
  BrassFlintStrikerProp,
  BrassOilLampProp,
  ChippedGlassProp,
  LiquorBottleProp,
} from "./SotrSharedProps";

interface TvProps {
  idPrefix: string;
  frame: Shot90FrameState;
  showBroadcastCharacters?: boolean;
}

/**
 * Vintage 2.5D wooden-cabinet CRT television sitting on a shaded 2.5D sideboard cabinet.
 * Projects the live District 12 Reaping Square broadcast showing:
 *   - 2.5D Justice Building stone portico
 *   - Canon braided Katniss Everdeen raising her arm to volunteer
 *   - 4 distinct rigged District 12 crowd NPCs (zero silhouettes or repeated faces!)
 *   - Curved glass phosphor glare, CRT scanlines, brass rabbit-ear antennas & rotary dials
 */
export const VintageVolunteeringTv25D: React.FC<TvProps> = ({
  idPrefix,
  frame,
  showBroadcastCharacters = true,
}) => {
  const armDelta = -108 * frame.katnissRaiseArm; // sweeps arm sharply skyward to volunteer
  return (
    <g>
      <defs>
        <clipPath id={`${idPrefix}-crt-clip`}>
          <rect x="-78" y="-52" width="126" height="94" rx="14" />
        </clipPath>
        <linearGradient id={`${idPrefix}-crt-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6B98B8" />
          <stop offset="56%" stopColor="#9BC4DE" />
          <stop offset="100%" stopColor="#42586B" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-tv-wood`} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#5C402C" />
          <stop offset="68%" stopColor="#3B281B" />
          <stop offset="100%" stopColor="#21160F" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-crt-glow`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E6F8FF" stopOpacity="0.22" />
          <stop offset="42%" stopColor="#7AC8F5" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#1B3E59" stopOpacity="0.24" />
        </linearGradient>
      </defs>

      {/* === 2.5D Wooden Corner Sideboard Cabinet Under TV === */}
      <g transform="translate(0, 62)">
        <polygon points="-98,0 82,0 98,-10 -80,-10" fill="#4A3222" stroke="#140D08" strokeWidth="1.2" />
        <rect x="-98" y="0" width="180" height="72" fill="#2A1D15" stroke="#110B08" strokeWidth="1.3" />
        <polygon points="82,0 98,-10 98,62 82,72" fill="#1A120D" stroke="#0C0806" strokeWidth="1.2" />
        <rect x="-86" y="10" width="76" height="50" fill="#211610" stroke="#110B08" strokeWidth="1" />
        <rect x="-2" y="10" width="76" height="50" fill="#211610" stroke="#110B08" strokeWidth="1" />
        <circle cx="-18" cy="35" r="2.2" fill="#B58A42" />
        <circle cx="8" cy="35" r="2.2" fill="#B58A42" />
        {/* CRT cyan reflection pooling across sideboard top */}
        <ellipse cx="-16" cy="-4" rx="58" ry="6" fill="#7ED4FF" opacity={(0.24 * frame.tvFlicker).toFixed(2)} />
      </g>

      {/* Brass Rabbit-Ear V-Antennas */}
      <g stroke="#B8C2CC" strokeWidth="2.4" strokeLinecap="round">
        <line x1="-18" y1="-64" x2="-58" y2="-114" />
        <line x1="-4" y1="-64" x2="46" y2="-110" />
        <circle cx="-58" cy="-114" r="2.8" fill="#E6EEF5" stroke="none" />
        <circle cx="46" cy="-110" r="2.8" fill="#E6EEF5" stroke="none" />
      </g>
      <ellipse cx="-11" cy="-63" rx="16" ry="5" fill="#211A18" stroke="#0D0B0A" strokeWidth="1" />

      {/* Outer 2.5D Walnut CRT Cabinet (front + top plane + shaded right return) */}
      <polygon points="-92,-62 84,-62 98,-70 -76,-70" fill="#593C28" stroke="#140D08" strokeWidth="1.3" />
      <polygon points="84,-62 98,-70 98,52 84,60" fill="#21150E" stroke="#0E0906" strokeWidth="1.3" />
      <rect x="-92" y="-62" width="176" height="122" rx="8" fill={`url(#${idPrefix}-tv-wood)`} stroke="#140D08" strokeWidth="1.6" />
      {/* Subtle cyan bounce on inner TV bezel */}
      <rect x="-86" y="-56" width="142" height="104" rx="16" fill="#181C22" stroke="#0A0C0F" strokeWidth="1.4" />

      {/* === LIVE DISTRICT 12 REAPING BROADCAST INSIDE CRT === */}
      <g clipPath={`url(#${idPrefix}-crt-clip)`}>
        <rect x="-78" y="-52" width="126" height="94" fill={`url(#${idPrefix}-crt-sky)`} />
        {/* 2.5D Justice Building stone portico backdrop */}
        <polygon points="-64,-24 22,-24 22,12 -64,12" fill="#4E5863" opacity="0.88" />
        <polygon points="22,-24 38,-18 38,12 22,12" fill="#323A44" opacity="0.9" />
        <polygon points="-68,-24 -20,-42 26,-24" fill="#3B4552" />
        {[-52, -36, -20, -4, 12].map((px) => (
          <rect key={px} x={px} y="-22" width="5" height="34" fill="#6F7D8C" opacity="0.85" />
        ))}
        {/* Square cobblestones */}
        <rect x="-78" y="10" width="126" height="34" fill="#33404F" />

        {showBroadcastCharacters && (
          <g>
            {/* 4 DISTINCT rigged District 12 crowd NPCs (no silhouettes, no boxes!) */}
            {REAPING_SQUARE_NPC_DEFS.map((npc) => (
              <CharacterRig
                key={npc.id}
                characterId="peeta"
                definitionOverride={npc.def}
                pose="center"
                side={npc.side}
                x={npc.x}
                y={npc.y + 18}
                scale={npc.scale}
                animate={false}
                hearthGlow={false}
                hideShadow
                idPrefix={`${idPrefix}-${npc.id}`}
                frameOverride={{
                  ...NEUTRAL_CUTOUT_FRAME,
                  eyeState: npc.eyeState,
                  mouthShape: npc.mouthShape,
                }}
              />
            ))}

            {/* HERO: Young Braided Katniss Everdeen raising her hand to volunteer! */}
            <CharacterRig
              characterId="katniss"
              definitionOverride={KATNISS_REAPING_TV_DEF}
              pose="center"
              side="right"
              x={-14}
              y={34}
              scale={0.72}
              animate={false}
              hearthGlow={false}
              hideShadow
              idPrefix={`${idPrefix}-katniss`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                eyeState: "glare",
                mouthShape: "open",
                armPose: "raised",
                handSwap: "open",
                leftArmAngleDelta: -10,
                rightArmAngleDelta: armDelta,
                headTiltDeg: -3,
              }}
            />
          </g>
        )}

        {/* CRT horizontal scanlines + subtle broadcast flicker wash */}
        <g stroke="#081421" strokeWidth="1" opacity="0.22" pointerEvents="none">
          {Array.from({ length: 24 }, (_, i) => (
            <line key={i} x1="-78" y1={-50 + i * 4} x2="48" y2={-50 + i * 4} />
          ))}
        </g>
        {/* Subtle curved phosphor reflection */}
        <rect x="-78" y="-52" width="126" height="94" fill={`url(#${idPrefix}-crt-glow)`} />
        <path d="M-70,-44 Q-40,-46 -26,-38 L-48,20 L-72,20 Z" fill="#FFFFFF" opacity="0.09" />
        {/* Crisp tiny broadcast corner bug */}
        <g transform="translate(-71, -44)">
          <rect x="0" y="0" width="44" height="10" rx="2" fill="#0B131C" fillOpacity="0.72" />
          <circle cx="5" cy="5" r="2.2" fill="#FF4B3E" opacity={frame.tvFlicker > 0.94 ? "0.95" : "0.55"} />
          <text x="10" y="7.5" fill="#E8F6FF" fontSize="5.4" fontWeight="700" fontFamily="monospace">
            LIVE D12
          </text>
        </g>
      </g>

      {/* Right Control Panel: Speaker Slats, Rotary Dials & Power LED */}
      <g transform="translate(65, -46)">
        {[0, 6, 12, 18, 24, 30, 36].map((sy) => (
          <rect key={sy} x="-10" y={sy} width="20" height="2.4" rx="1" fill="#17100C" />
        ))}
        <circle cx="0" cy="56" r="8.5" fill="#2A2624" stroke="#B8A992" strokeWidth="1.2" />
        <line x1="0" y1="56" x2="5" y2="51" stroke="#EAE2D2" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="0" cy="78" r="7.5" fill="#2A2624" stroke="#B8A992" strokeWidth="1.2" />
        <line x1="0" y1="78" x2="-4" y2="73" stroke="#EAE2D2" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="0" cy="94" r="2.4" fill="#FF9238" opacity={frame.tvFlicker.toFixed(2)} />
      </g>

      {/* Soft exterior cyan phosphor bloom hugging the wooden cabinet lip */}
      <rect
        x="-80"
        y="-54"
        width="130"
        height="98"
        rx="14"
        fill="none"
        stroke="#86DBFF"
        strokeWidth="3.2"
        opacity={(0.26 * frame.tvFlicker).toFixed(2)}
        pointerEvents="none"
      />
    </g>
  );
};

interface TableProps {
  idPrefix: string;
  frame: Shot90FrameState;
  mouthX: number;
  mouthY: number;
  glassX: number;
  glassSurfaceY: number;
}

/**
 * Foreground 2.5D oak kitchen table with visible beveled front apron, wood grain,
 * steady arched clear liquor stream (turning into a hanging droplet on mid-pour freeze),
 * chipped glass tumbler with concentric ripples, companion empty bottles, and the reused
 * scarred BrassFlintStrikerProp glinting in the rising sunrise!
 */
export const VictorsKitchenTable25D: React.FC<TableProps> = ({
  idPrefix,
  frame,
  mouthX,
  mouthY,
  glassX,
  glassSurfaceY,
}) => {
  const s = frame.sunriseGlow;
  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-table-top`} x1="0" y1="0" x2="1" y2="0.25">
          <stop offset="0%" stopColor={s > 0.35 ? "#4B3529" : "#25262A"} />
          <stop offset="48%" stopColor="#3B2A1F" />
          <stop offset="100%" stopColor="#262A36" />
        </linearGradient>
      </defs>

      {/* Underside table apron shadow */}
      <polygon points="0,308 686,308 686,386 0,386" fill="#120C0A" />
      {/* Top horizontal oak slab receding subtly into depth */}
      <polygon points="0,282 686,282 686,316 0,316" fill={`url(#${idPrefix}-table-top)`} stroke="#140D09" strokeWidth="1.4" />
      {/* Front beveled timber edge facet (true 2.5D slab thickness!) */}
      <rect x="0" y="316" width="686" height="14" fill="#21150F" stroke="#0E0906" strokeWidth="1" />
      {/* Specular dual-light rim across back oak table edge: sunrise gold left + TV cyan right */}
      <line x1="0" y1="284" x2="310" y2="284" stroke={s > 0.3 ? "#FFC984" : "#7EC4EB"} strokeWidth="1.8" opacity={(0.36 + s * 0.45).toFixed(2)} />
      <line x1="360" y1="284" x2="686" y2="284" stroke="#80D2FF" strokeWidth="1.8" opacity={(0.34 * frame.tvFlicker).toFixed(2)} />

      {/* Subtle wood grain & wet ring stain under chipped glass */}
      <g stroke="#18100A" strokeWidth="1" opacity="0.45">
        <path d="M22,296 Q180,292 340,300 T668,295" fill="none" />
        <path d="M40,308 Q240,304 420,311 T662,306" fill="none" />
        <ellipse cx={glassX} cy="307" rx="26" ry="5.2" fill="none" stroke="#8DBAD4" strokeWidth="1.1" opacity="0.34" />
      </g>

      {/* Clear white liquor parabolic pouring stream (active during pour, clean break on freeze!) */}
      {frame.pourStreamOpacity > 0.04 && (
        <g opacity={frame.pourStreamOpacity.toFixed(2)} pointerEvents="none">
          <path
            d={`M${mouthX.toFixed(1)},${mouthY.toFixed(1)} Q${((mouthX + glassX) * 0.5 + 3).toFixed(1)},${(mouthY - 2).toFixed(1)} ${glassX},${glassSurfaceY.toFixed(1)}`}
            fill="none"
            stroke="#EBF8FF"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <path
            d={`M${mouthX.toFixed(1)},${(mouthY + 1).toFixed(1)} Q${((mouthX + glassX) * 0.5).toFixed(1)},${(mouthY + 2).toFixed(1)} ${glassX},${glassSurfaceY.toFixed(1)}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          {/* Splash crown & concentric droplets at liquid impact */}
          <ellipse cx={glassX} cy={glassSurfaceY.toFixed(1)} rx="6.2" ry="2.4" fill="#FFFFFF" opacity="0.72" />
          <circle cx={glassX - 4} cy={glassSurfaceY - 5 - (frame.localTimeSec * 24) % 4} r="1.2" fill="#E8F6FF" />
          <circle cx={glassX + 5} cy={glassSurfaceY - 4 - (frame.localTimeSec * 19) % 5} r="1.0" fill="#FFFFFF" />
        </g>
      )}

      {/* Single glistening drop hanging/falling from frozen bottle rim during look_up beat */}
      {frame.pourStreamOpacity <= 0.04 && frame.hangingDropPhase > 0.01 && (
        <ellipse
          cx={mouthX.toFixed(1)}
          cy={(mouthY + 2 + frame.hangingDropPhase * Math.max(8, glassSurfaceY - mouthY)).toFixed(1)}
          rx="1.8"
          ry="2.8"
          fill="#E8F7FF"
          opacity={(1 - frame.hangingDropPhase * 0.55).toFixed(2)}
        />
      )}

      {/* Hero Chipped Glass Tumbler (reused SotrSharedProps!) */}
      <g transform={`translate(${glassX}, 288)`}>
        <ChippedGlassProp
          idPrefix={`${idPrefix}-tumbler`}
          fillLevel={frame.glassFillLevel}
          scale={1.18}
        />
        {/* Animated concentric meniscus ripple ring */}
        <ellipse
          cx="0"
          cy={(18 - (4 + Math.max(0.08, Math.min(0.9, frame.glassFillLevel)) * 28)).toFixed(1)}
          rx={(4 + frame.rippleIntensity * 6.5).toFixed(1)}
          ry={(1.1 + frame.rippleIntensity * 1.2).toFixed(1)}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="0.9"
          opacity={(0.28 + frame.rippleIntensity * 0.45).toFixed(2)}
        />
      </g>

      {/* Reused scarred Brass Flint Striker (continuity artifact from Shots 2, 3, 58, 62!) */}
      <g transform="translate(216, 294)">
        <BrassFlintStrikerProp idPrefix={`${idPrefix}-flint`} scale={0.96} rotateDeg={-8} />
        {s > 0.25 && (
          <circle cx="-6" cy="-10" r={3 + s * 4} fill="#FFE8A6" opacity={(s * 0.45).toFixed(2)} pointerEvents="none" />
        )}
      </g>

      {/* Companion empty bottles & scattered corks on left side of table */}
      <g transform="translate(68, 266)">
        <LiquorBottleProp idPrefix={`${idPrefix}-b1`} tint="green" scale={0.94} labelText="D12" />
      </g>
      <g transform="translate(114, 276)">
        <LiquorBottleProp idPrefix={`${idPrefix}-b2`} tint="amber" scale={0.82} rotateDeg={4} labelText="50" />
      </g>
      <g transform="translate(164, 294)">
        <LiquorBottleProp idPrefix={`${idPrefix}-b3`} tint="clear" scale={0.76} rotateDeg={86} labelText="12" showCork={false} />
      </g>
      <rect x="256" y="301" width="8.5" height="6.5" rx="1.5" fill="#8C6239" stroke="#301F10" strokeWidth="0.85" transform="rotate(-16 260 304)" />

      {/* Low dimmed Brass Oil Lamp on far right grounding the table edge */}
      <g transform="translate(642, 272)">
        <BrassOilLampProp idPrefix={`${idPrefix}-lamp`} flicker={0.72 + Math.sin(frame.localTimeSec * 4.5) * 0.08} scale={0.96} />
      </g>
    </g>
  );
};
