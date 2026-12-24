import React from "react";
import { type Shot12FrameState } from "../../logic/sotrShot12State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { DISTRICT_12_NPC_DEFS } from "./sotrDistrictNpcs";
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
 *   - Layer 4: Dark stormy Appalachian coal ridges, slag heap trail, and crowded anxious
 *     Seam families (literal rigged `DISTRICT_12_NPC_DEFS`) running uphill under grey clouds
 *   - Layer 3: Timber headframe trestle tower, spinning rusted steel mine wheel, wildly
 *     swinging iron warning bell, collapsed timber Shaft 4 portal, coal mound & derailed cart
 */
export const Shot12MineBackdrop: React.FC<Shot12MineBackdropProps> = ({
  idPrefix,
  frame,
  showWheelAndBell,
  showUphillFamilies,
  silhouetteMode,
}) => {
  // Uphill crowd running up the muddy switchback toward top-right ridge
  const crowdSlots = [
    { x0: 422, y0: 214, scale: 0.34, defIdx: 1, facing: 1 as const, phase: 0.2 },
    { x0: 454, y0: 204, scale: 0.28, defIdx: 4, facing: 1 as const, phase: 1.1 },
    { x0: 486, y0: 196, scale: 0.36, defIdx: 5, facing: -1 as const, phase: 2.3 },
    { x0: 520, y0: 186, scale: 0.34, defIdx: 2, facing: 1 as const, phase: 0.8 },
    { x0: 556, y0: 178, scale: 0.32, defIdx: 1, facing: -1 as const, phase: 1.7 },
    { x0: 588, y0: 172, scale: 0.29, defIdx: 3, facing: 1 as const, phase: 3.1 },
    { x0: 622, y0: 168, scale: 0.33, defIdx: 4, facing: -1 as const, phase: 2.0 },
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
          <stop offset="0%" stopColor="#FF7A26" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#C94B14" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#C94B14" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${idPrefix}-hill`} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#2B2729" />
          <stop offset="60%" stopColor="#3B3534" />
          <stop offset="100%" stopColor="#201E20" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-yard`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#362822" />
          <stop offset="52%" stopColor="#2B1F1A" />
          <stop offset="100%" stopColor="#17110E" />
        </linearGradient>
      </defs>

      {/* Dark overcast storm veil over HDRI sky */}
      <rect x="-40" y="-20" width="766" height="240" fill={`url(#${idPrefix}-cloud-veil)`} />
      {/* Rolling dark grey storm cloud silhouettes */}
      <path
        d="M-30,72 Q64,34 156,58 Q254,18 358,48 Q476,12 586,42 Q658,28 724,62 L724,-20 L-30,-20 Z"
        fill="#1E2028"
        opacity="0.72"
      />
      {/* Soft fire glow reflecting off dark storm cloud bellies above Shaft 4 */}
      <rect x="-40" y="-10" width="520" height="200" fill={`url(#${idPrefix}-cloud-fire)`} />

      {/* Distant Appalachian dark coal ridges */}
      <path d="M-40,168 Q106,102 254,142 T528,120 T736,154 L736,280 L-40,280 Z" fill="#232227" />
      <path d="M-40,210 Q140,148 318,184 T612,158 L736,184 L736,290 L-40,290 Z" fill={`url(#${idPrefix}-hill)`} />

      {/* Muddy uphill Seam footpath winding up toward right ridge */}
      <path
        d="M366,260 Q456,220 554,190 Q626,174 716,170 L716,196 Q622,202 552,218 Q460,244 398,284 Z"
        fill="#241B17"
        stroke="#120D0B"
        strokeWidth="1.2"
      />

      {/* ==================== LAYER 4: CROWDED ANXIOUS SEAM FAMILIES ==================== */}
      {showUphillFamilies && (
        <g>
          {crowdSlots.map((c, idx) => {
            const stride = Math.sin(frame.familyRunPhase * Math.PI * 2 + c.phase);
            const hopY = -Math.abs(stride) * 3.2;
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
                    bodyTiltDeg: c.facing * (7 + stride * 4),
                    mouthShape: idx % 2 === 0 ? "ooh" : "closed",
                    eyeState: "wide",
                    armPose: idx % 2 === 0 ? "raised" : "down",
                    handSwap: "open",
                    leftArmAngleDelta: stride * 24,
                    rightArmAngleDelta: -stride * 22,
                  }}
                />
              </g>
            );
          })}
        </g>
      )}

      {/* Grounded mine-yard earth plane */}
      <rect x="-40" y="256" width="766" height="160" fill={`url(#${idPrefix}-yard)`} />
      {/* Warm flickering orange firelight bounce across muddy mine yard */}
      <ellipse
        cx="210"
        cy="298"
        rx="224"
        ry="46"
        fill="#FF6E24"
        opacity={(0.22 * Math.min(1.4, frame.fireSurge)).toFixed(2)}
      />

      {/* ==================== LAYER 3: HEADFRAME, WHEEL, BELL & MINE PORTAL ==================== */}
      {/* Slag heap & distant weathered coal storage shed */}
      <g transform="translate(364, 214)">
        <rect x="0" y="0" width="66" height="44" fill="#2A2422" stroke="#140F0E" strokeWidth="1.4" />
        <polygon points="-6,2 33,-16 72,2" fill="#1C191A" stroke="#0E0B0B" strokeWidth="1.2" />
        <rect x="18" y="12" width="16" height="16" fill="#523A28" stroke="#140F0E" strokeWidth="1" />
      </g>

      {/* Tall timber headframe trestle tower behind Shaft 4 */}
      {showWheelAndBell && (
        <g>
          <g stroke="#291A13" strokeWidth="7.5" strokeLinecap="round">
            <line x1="210" y1="262" x2="256" y2="92" />
            <line x1="306" y1="262" x2="262" y2="92" />
            <line x1="358" y1="262" x2="278" y2="106" />
          </g>
          {/* Cross bracing */}
          <g stroke="#1C120E" strokeWidth="3.2">
            <line x1="226" y1="210" x2="294" y2="210" />
            <line x1="238" y1="162" x2="282" y2="162" />
            <line x1="226" y1="210" x2="282" y2="162" />
            <line x1="294" y1="210" x2="238" y2="162" />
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

      {/* Main collapsed burning timber coal mine shaft portal */}
      <g transform="translate(162, 232) scale(1.06)">
        <TimberMinePortalProp
          idPrefix={`${idPrefix}-portal`}
          fireSurge={frame.fireSurge}
        />
      </g>

      {/* Derailed rusty iron coal cart tipped beside the tracks */}
      <g transform="translate(66, 294) rotate(-14)">
        <polygon points="-24,-18 24,-18 18,4 -18,4" fill="#2E2A2B" stroke="#0F0D0D" strokeWidth="1.5" />
        <line x1="-22" y1="-10" x2="22" y2="-10" stroke="#4D423E" strokeWidth="1.4" />
        <circle cx="-12" cy="6" r="5.5" fill="#1C1919" stroke="#0D0B0B" strokeWidth="1.2" />
        <circle cx="12" cy="6" r="5.5" fill="#1C1919" stroke="#0D0B0B" strokeWidth="1.2" />
      </g>

      {/* Crooked wooden mine warning signpost ("SHAFT 4") positioned clear of miners */}
      <g transform="translate(264, 248) rotate(-5)">
        <rect x="-3" y="-34" width="6" height="44" fill="#362218" stroke="#140D0A" strokeWidth="1" />
        <rect x="-26" y="-30" width="52" height="16" rx="1.5" fill="#4D3324" stroke="#140D0A" strokeWidth="1.2" />
        <text
          x="0"
          y="-19"
          textAnchor="middle"
          fill="#E8D8BC"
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
