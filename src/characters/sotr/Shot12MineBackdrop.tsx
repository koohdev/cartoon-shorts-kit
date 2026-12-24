import React from "react";
import { type Shot12FrameState } from "../../logic/sotrShot12State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { DISTRICT_12_NPC_DEFS } from "./sotrDistrictNpcs";
import { MineYardMudTerrain } from "./props/Shot12MineMudProps";
import {
  SteelMineWheelProp,
  TimberMinePortalProp,
  WarningBellProp,
} from "./props/Shot12MineProps";

interface Shot12MineBackdropProps {
  idPrefix: string;
  frame: Shot12FrameState;
  showWheelAndBell: boolean;
  showUphillFamilies: boolean;
  silhouetteMode: boolean;
}

/**
 * Layers 4 & 3 of Shot 12 (Coal Mine Fire Flashback):
 *   - Layer 4: Dark stormy Appalachian coal ridges, muddy switchback trail, and
 *     anxious Seam families running uphill with active foot strides
 *   - Layer 3: 2.5D wooden hoist house, 2.5D timber headframe trestle (front + rear
 *     depth legs), spinning rusted steel wheel, wildly swinging iron warning bell,
 *     receding 2.5D collapsed Shaft 4 portal, 2.5D derailed ore cart & muddy yard terrain
 */
export const Shot12MineBackdrop: React.FC<Shot12MineBackdropProps> = ({
  idPrefix,
  frame,
  showWheelAndBell,
  showUphillFamilies,
  silhouetteMode,
}) => {
  const crowdSlots = [
    { x0: 422, y0: 214, scale: 0.34, defIdx: 1, facing: 1 as const, phase: 0.2 },
    { x0: 454, y0: 204, scale: 0.28, defIdx: 4, facing: 1 as const, phase: 1.1 },
    { x0: 486, y0: 196, scale: 0.36, defIdx: 5, facing: 1 as const, phase: 2.3 },
    { x0: 520, y0: 186, scale: 0.34, defIdx: 2, facing: 1 as const, phase: 0.8 },
    { x0: 556, y0: 178, scale: 0.32, defIdx: 1, facing: -1 as const, phase: 1.7 },
    { x0: 588, y0: 172, scale: 0.29, defIdx: 3, facing: 1 as const, phase: 3.1 },
    { x0: 622, y0: 168, scale: 0.33, defIdx: 4, facing: 1 as const, phase: 2.0 },
  ];

  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-cloud-veil`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#14171E" stopOpacity="0.90" />
          <stop offset="65%" stopColor="#26262C" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#42281E" stopOpacity="0.34" />
        </linearGradient>
        <radialGradient id={`${idPrefix}-cloud-fire`} cx="50%" cy="62%" r="52%">
          <stop offset="0%" stopColor="#FF7A26" stopOpacity="0.32" />
          <stop offset="55%" stopColor="#C94B14" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#C94B14" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${idPrefix}-hill`} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#2B2729" />
          <stop offset="60%" stopColor="#3B3534" />
          <stop offset="100%" stopColor="#201E20" />
        </linearGradient>
      </defs>

      {/* Dark overcast storm veil over HDRI sky */}
      <rect x="-40" y="-20" width="766" height="240" fill={`url(#${idPrefix}-cloud-veil)`} />
      <path
        d="M-30,72 Q64,34 156,58 Q254,18 358,48 Q476,12 586,42 Q658,28 724,62 L724,-20 L-30,-20 Z"
        fill="#1E2028"
        opacity="0.72"
      />
      <rect x="-40" y="-10" width="520" height="200" fill={`url(#${idPrefix}-cloud-fire)`} />

      {/* Distant Appalachian dark coal ridges */}
      <path d="M-40,168 Q106,102 254,142 T528,120 T736,154 L736,280 L-40,280 Z" fill="#232227" />
      <path d="M-40,210 Q140,148 318,184 T612,158 L736,184 L736,290 L-40,290 Z" fill={`url(#${idPrefix}-hill)`} />

      {/* Muddy uphill Seam switchback trail winding toward top-right ridge */}
      <path
        d="M366,260 Q456,220 554,190 Q626,174 716,170 L716,198 Q622,204 552,220 Q460,246 398,284 Z"
        fill="#241914"
        stroke="#120D0B"
        strokeWidth="1.2"
      />

      {/* ==================== LAYER 4: RUNNING ANXIOUS SEAM FAMILIES ==================== */}
      {showUphillFamilies && (
        <g>
          {crowdSlots.map((c, idx) => {
            const stride = Math.sin(frame.familyRunPhase * Math.PI * 2 + c.phase);
            const lift = Math.cos(frame.familyRunPhase * Math.PI * 2 + c.phase);
            const hopY = -Math.abs(stride) * 3.8;
            const runX = c.x0 + Math.sin(frame.progress * Math.PI) * 14 * (idx % 2 === 0 ? 1 : 0.65);
            return (
              <g
                key={idx}
                transform={`translate(${runX.toFixed(1)}, ${(c.y0 + hopY).toFixed(1)})`}
                opacity="0.92"
              >
                <ellipse cx="0" cy={(-hopY + 2).toFixed(1)} rx={10 * c.scale * 3} ry="2.2" fill="#0E0B0A" opacity="0.46" />
                <CharacterRig
                  characterId="beetee"
                  definitionOverride={DISTRICT_12_NPC_DEFS[c.defIdx]}
                  pose="center"
                  side="left"
                  facingOverride={c.facing}
                  x={0}
                  y={0}
                  scale={c.scale}
                  animate={false}
                  hearthGlow={false}
                  silhouetteMode={silhouetteMode}
                  idPrefix={`${idPrefix}-fam-${idx}`}
                  frameOverride={{
                    ...NEUTRAL_CUTOUT_FRAME,
                    bodyTiltDeg: c.facing * (9 + stride * 4),
                    leftFootX: stride * 7.5,
                    leftFootY: Math.min(0, -lift * 3.5),
                    rightFootX: -stride * 7.5,
                    rightFootY: Math.min(0, lift * 3.5),
                    mouthShape: idx % 2 === 0 ? "ooh" : "closed",
                    eyeState: "wide",
                    armPose: idx % 2 === 0 ? "raised" : "down",
                    handSwap: "open",
                    leftArmAngleDelta: stride * 28,
                    rightArmAngleDelta: -stride * 26,
                  }}
                />
              </g>
            );
          })}
        </g>
      )}

      {/* Rich 2.5D muddy mine-yard ground, ruts, glossy fire-reflecting puddles & mud clots */}
      <MineYardMudTerrain idPrefix={`${idPrefix}-mud`} fireSurge={frame.fireSurge} />

      {/* Soft ambient orange fire bounce across muddy ground */}
      <ellipse
        cx="210"
        cy="296"
        rx="224"
        ry="46"
        fill="#FF6E24"
        opacity={(0.20 * Math.min(1.4, frame.fireSurge)).toFixed(2)}
        pointerEvents="none"
      />

      {/* ==================== LAYER 3: 2.5D HOIST HOUSE, HEADFRAME & MINE PORTAL ==================== */}
      {/* 2.5D weathered coal hoist house (front plank wall + shaded side wall + overhanging roof) */}
      <g transform="translate(362, 212)">
        {/* Shaded right return wall */}
        <polygon points="56,4 78,12 78,52 56,48" fill="#1C1716" stroke="#0E0B0A" strokeWidth="1.2" />
        {/* Lit front timber wall */}
        <rect x="0" y="0" width="56" height="48" fill="#362C27" stroke="#140F0E" strokeWidth="1.3" />
        {[12, 24, 36, 48].map((px) => (
          <line key={px} x1={px} y1="0" x2={px} y2="48" stroke="#1F1815" strokeWidth="0.9" opacity="0.6" />
        ))}
        {/* Overhanging corrugated tin gable roof */}
        <polygon points="-8,4 28,-18 62,4" fill="#2A2424" stroke="#0F0C0C" strokeWidth="1.2" />
        <polygon points="28,-18 62,4 82,12 52,-10" fill="#181415" stroke="#0C0909" strokeWidth="1.2" />
        {/* Brick chimney */}
        <rect x="10" y="-18" width="8" height="16" fill="#472821" stroke="#1C0F0C" strokeWidth="0.9" />
        {/* Glowing paned window with bevel */}
        <rect x="14" y="14" width="17" height="16" fill="#6E4424" stroke="#140F0E" strokeWidth="1.1" />
        <rect x="16" y="16" width="13" height="12" fill="#D98A3A" opacity="0.78" />
        <line x1="22.5" y1="16" x2="22.5" y2="28" stroke="#24150E" strokeWidth="1.0" />
        <line x1="16" y1="22" x2="29" y2="22" stroke="#24150E" strokeWidth="1.0" />
        {/* Double plank hoist door */}
        <rect x="36" y="20" width="15" height="28" fill="#221916" stroke="#120C0A" strokeWidth="1.0" />
      </g>

      {/* 2.5D tall timber headframe trestle tower (receding rear legs + lit front legs) */}
      {showWheelAndBell && (
        <g>
          {/* Rear depth legs (darker, shifted left-back for true 2.5D parallax) */}
          <g stroke="#170E0B" strokeWidth="6.0" strokeLinecap="round" opacity="0.88">
            <line x1="196" y1="258" x2="246" y2="94" />
            <line x1="290" y1="258" x2="256" y2="94" />
          </g>
          {/* Front primary timber legs */}
          <g stroke="#321E15" strokeWidth="7.8" strokeLinecap="round">
            <line x1="210" y1="264" x2="256" y2="92" />
            <line x1="306" y1="264" x2="262" y2="92" />
            <line x1="362" y1="264" x2="278" y2="106" />
          </g>
          {/* Warm fire catch-light edge along fire-facing front leg */}
          <line x1="213" y1="254" x2="252" y2="112" stroke="#B85C28" strokeWidth="1.4" opacity="0.52" />
          {/* Cross bracing & steel gussets */}
          <g stroke="#1C120E" strokeWidth="3.2">
            <line x1="226" y1="212" x2="294" y2="212" />
            <line x1="238" y1="162" x2="282" y2="162" />
            <line x1="226" y1="212" x2="282" y2="162" />
            <line x1="294" y1="212" x2="238" y2="162" />
            <line x1="294" y1="212" x2="342" y2="212" />
          </g>
          {/* Spinning rusted steel mine winding wheel */}
          <g transform="translate(262, 100)">
            <SteelMineWheelProp
              idPrefix={`${idPrefix}-wheel`}
              wheelDeg={frame.wheelDeg}
              scale={1.08}
            />
          </g>
          {/* Wildly swinging cast-iron warning bell mounted on trestle crossbar */}
          <g transform="translate(328, 152)">
            <WarningBellProp
              idPrefix={`${idPrefix}-bell`}
              swingDeg={frame.bellSwingDeg}
              clapperDeg={frame.bellClapperDeg}
              ringPulse={frame.bellRingPulse}
              scale={1.06}
            />
          </g>
        </g>
      )}

      {/* Main collapsed 2.5D receding timber coal mine shaft portal */}
      <g transform="translate(162, 232) scale(1.06)">
        <TimberMinePortalProp
          idPrefix={`${idPrefix}-portal`}
          fireSurge={frame.fireSurge}
        />
      </g>

      {/* 2.5D Derailed rusty iron coal cart (front + shaded side + heaped glistening coal) */}
      <g transform="translate(66, 294) rotate(-13)">
        <ellipse cx="0" cy="11" rx="30" ry="5.5" fill="#100A08" opacity="0.65" />
        {/* Heaped jagged black coal pile */}
        <polygon points="-22,-18 -12,-27 -2,-23 10,-28 21,-19" fill="#181617" stroke="#0B090A" strokeWidth="1.0" />
        {/* Shaded right return side panel */}
        <polygon points="22,-18 32,-14 27,6 18,4" fill="#1B1718" stroke="#0D0B0B" strokeWidth="1.2" />
        {/* Front riveted iron body */}
        <polygon points="-24,-18 22,-18 18,4 -18,4" fill="#362F2E" stroke="#0F0D0D" strokeWidth="1.5" />
        <line x1="-22" y1="-10" x2="20" y2="-10" stroke="#6E4A36" strokeWidth="1.4" opacity="0.72" />
        <circle cx="-12" cy="6" r="5.6" fill="#1E1A1A" stroke="#0C0A0A" strokeWidth="1.2" />
        <circle cx="-12" cy="6" r="2.1" fill="#6E5A4E" />
        <circle cx="11" cy="6" r="5.6" fill="#1E1A1A" stroke="#0C0A0A" strokeWidth="1.2" />
        <circle cx="11" cy="6" r="2.1" fill="#6E5A4E" />
      </g>

      {/* Crooked 2.5D wooden warning signpost ("SHAFT 4") */}
      <g transform="translate(268, 248) rotate(-5)">
        <rect x="-3" y="-34" width="6" height="44" fill="#362218" stroke="#140D0A" strokeWidth="1" />
        <polygon points="3,-34 6,-32 6,10 3,10" fill="#1E120C" />
        <rect x="-26" y="-30" width="52" height="16" rx="1.5" fill="#523525" stroke="#140D0A" strokeWidth="1.2" />
        <text
          x="0"
          y="-19"
          textAnchor="middle"
          fill="#EDE0C6"
          fontSize="6.8"
          fontWeight="700"
          fontFamily="monospace"
        >
          SHAFT 4
        </text>
      </g>
    </g>
  );
};
