import React from "react";
import { type Shot22FrameState } from "../../logic/sotrShot22State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { CAPITOL_NPC_DEFS } from "../system/npcRoster";
import { BroadleafArenaTree } from "./props/Shot0ArenaTrees";
import { SniperRifleSmokeProp } from "./props/Shot21To26Props";

interface Shot22SniperLayerProps {
  idPrefix: string;
  frame: Shot22FrameState;
  smokeIntensity: number;
  showSniper: boolean;
  showRifleSmoke: boolean;
  showRooftops: boolean;
  showForestMist: boolean;
}

const ROOF_BLOCKS: readonly { x: number; y: number; w: number; h: number; roof: string; wall: string; chimneyX: number }[] = [
  { x: -16, y: 188, w: 122, h: 98, roof: "#2D2B30", wall: "#483E37", chimneyX: 84 },
  { x: 112, y: 204, w: 138, h: 86, roof: "#362F2B", wall: "#52463E", chimneyX: 136 },
  { x: 256, y: 176, w: 112, h: 110, roof: "#292D32", wall: "#433E3A", chimneyX: 332 },
  { x: 374, y: 212, w: 152, h: 80, roof: "#332C28", wall: "#4C4038", chimneyX: 492 },
  { x: 530, y: 184, w: 174, h: 102, roof: "#2C2E34", wall: "#453F3A", chimneyX: 564 },
];

export const Shot22RooftopBackdrop: React.FC<{
  idPrefix: string;
  frame: Shot22FrameState;
  showRooftops: boolean;
  showForestMist: boolean;
}> = ({ idPrefix, frame, showRooftops, showForestMist }) => (
  <g>
    {/* Distant misty Appalachian ridge & exact Scene 0 BroadleafArenaTree forest */}
    {showForestMist && (
      <g data-testid="shot22-forest-mist">
        <path d="M-80 162 Q90 120 260 144 Q460 112 760 148 L760 220 L-80 220 Z" fill="#465059" opacity="0.72" />
        {[24, 78, 134, 198, 266, 338, 412, 488, 558, 632].map((tx, idx) => (
          <g key={tx} opacity="0.58">
            <BroadleafArenaTree x={tx} y={144 + (idx % 3) * 6} r={24 + (idx % 3) * 5} seed={idx + 4} />
          </g>
        ))}
        {/* Drifting cold valley mist band */}
        <rect x="-80" y="138" width="860" height="58" fill={`url(#${idPrefix}-mist)`} />
      </g>
    )}

    {/* Sprawling District 12 rooftops, chimneys & distant alley corner */}
    {showRooftops && (
      <g data-testid="shot22-rooftops">
        {ROOF_BLOCKS.map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={b.y + 18} width={b.w} height={b.h} fill={b.wall} stroke="#1B1614" strokeWidth="1.2" />
            <polygon points={`${b.x - 6},${b.y + 20} ${b.x + b.w * 0.5},${b.y - 4} ${b.x + b.w + 6},${b.y + 20}`} fill={b.roof} stroke="#141316" strokeWidth="1.3" />
            {/* Chimney & thin coal smoke */}
            <rect x={b.chimneyX} y={b.y - 18} width="16" height="30" fill="#423732" stroke="#181311" strokeWidth="1" />
            <rect x={b.chimneyX - 3} y={b.y - 22} width="22" height="5" fill="#2A221F" />
            <circle cx={b.chimneyX + 8} cy={b.y - 32 - Math.sin(frame.localTimeSec + i) * 4} r="7" fill="#9AA4AE" opacity="0.22" />
            <circle cx={b.chimneyX + 16} cy={b.y - 44} r="10" fill="#B2BCC6" opacity="0.16" />
            {/* Small recessed roof dormer/window panes */}
            <rect x={b.x + 18} y={b.y + 38} width="20" height="26" fill="#222830" stroke="#141110" strokeWidth="1.2" />
            <rect x={b.x + b.w - 42} y={b.y + 38} width="20" height="26" fill="#222830" stroke="#141110" strokeWidth="1.2" />
          </g>
        ))}

        {/* Far-below muddy reaping street & narrow alley corner dust plume */}
        <rect x="-80" y="274" width="860" height="160" fill="#383028" />
        <polygon points="376,274 514,274 494,374 338,374" fill="#231E1D" />
        <g transform="translate(432, 314)" opacity={Math.min(0.95, 0.2 + frame.dustRiseProgress * 0.78)}>
          <ellipse cx="0" cy="10" rx={38 + frame.dustRiseProgress * 36} ry={10 + frame.dustRiseProgress * 7} fill="#7B6B58" opacity="0.58" />
          <circle cx={-20} cy={-8 - frame.dustRiseProgress * 22} r={20 + frame.dustRiseProgress * 16} fill="#A3927E" opacity="0.54" />
          <circle cx={18} cy={-16 - frame.dustRiseProgress * 26} r={24 + frame.dustRiseProgress * 18} fill="#B8A996" opacity="0.5" />
          <circle cx={2} cy={-28 - frame.dustRiseProgress * 34} r={18 + frame.dustRiseProgress * 18} fill="#D2C7B8" opacity="0.44" />
        </g>
      </g>
    )}
  </g>
);

export const Shot22SniperForeground: React.FC<Omit<Shot22SniperLayerProps, "showRooftops" | "showForestMist">> = ({
  idPrefix,
  frame,
  smokeIntensity,
  showSniper,
  showRifleSmoke,
}) => (
  <g>
    {/* Heavy Justice Building stone-and-brick rooftop parapet ledge (canonical Scene 4 motif) */}
    <g data-testid="shot22-parapet-ledge">
      <polygon points="-80,256 378,256 326,410 -80,410" fill="#4B433D" stroke="#1E1916" strokeWidth="2.0" />
      {/* Weathered stone coping cap */}
      <polygon points="-80,240 388,240 378,262 -80,262" fill="#736B63" stroke="#221D1A" strokeWidth="1.8" />
      <line x1="-80" y1="246" x2="384" y2="246" stroke="#9C958C" strokeWidth="1.4" opacity="0.55" />
      {/* Brick masonry courses along parapet face */}
      {[286, 314, 342, 370].map((ry) => (
        <line key={ry} x1="-80" y1={ry} x2="360" y2={ry} stroke="#2B2420" strokeWidth="1.2" opacity="0.55" />
      ))}
      <rect x="64" y="242" width="12" height="18" fill="#5E564E" opacity="0.45" />
      <rect x="208" y="242" width="14" height="18" fill="#5E564E" opacity="0.45" />
    </g>

    {/* Kneeling white-armored Peacekeeper sniper braced behind parapet */}
    {showSniper && (
      <g data-testid="shot22-sniper" transform="translate(128, 238)">
        <ellipse cx="0" cy="4" rx="28" ry="7" fill="#100D0B" opacity="0.48" />
        <CharacterRig
          characterId="katniss"
          definitionOverride={CAPITOL_NPC_DEFS.peacekeeper}
          pose="center"
          side="right"
          x={0}
          y={0}
          scale={1.34}
          animate={false}
          hearthGlow={false}
          idPrefix={`${idPrefix}-sniper`}
          frameOverride={{
            ...NEUTRAL_CUTOUT_FRAME,
            eyeState: "squint",
            mouthShape: "closed",
            bodyTiltDeg: 10,
            headTiltDeg: 6,
            leftArmAngleDelta: -24,
            rightArmAngleDelta: -18,
            leftFootX: -12,
            rightFootX: 8,
            leftFootY: -4,
            rightFootY: 0,
            bodyBounceY: 16,
          }}
        />
      </g>
    )}

    {/* Braced cold-steel sniper rifle resting cleanly along parapet coping cap below visor */}
    {showRifleSmoke && (
      <SniperRifleSmokeProp
        x={224}
        y={216}
        rotDeg={10}
        recoilPx={frame.recoilPx}
        muzzleFlash={frame.activeFocus === "sniper" ? frame.muzzleFlash * Math.min(1.2, smokeIntensity) : 0}
        shellProgress={frame.activeFocus === "sniper" ? frame.shellProgress : 0}
        scale={1.16}
      />
    )}
  </g>
);
