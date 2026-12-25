import React from "react";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../../system";
import { type Shot13FrameState } from "../../../logic/sotrShot13State";
import { DISTRICT_12_NPC_DEFS } from "../sotrDistrictNpcs";
import { SHOT13_ALLEY_MINERS } from "../sotrShot13Cast";
import { RealisticMultiPaneWindow, VolumetricSteamPuff } from "./Realistic25DArchitecture";

interface SeamHouse25DProps {
  x: number;
  y: number;
  w: number;
  h: number;
  sideW: number;
  roofH: number;
  wallCol: string;
  sideCol: string;
  roofCol: string;
  idPrefix: string;
  lit?: boolean;
}

/**
 * True 2.5D District 12 clapboard house/shack (ENV_25D_ROOM_AND_EXTERIOR_SPEC.md):
 * lit front facade + shaded side return wall + sloped corrugated overhanging roof +
 * brick chimney + soft volumetric smoke puff + recessed multi-pane window.
 */
const SeamHouse25D: React.FC<SeamHouse25DProps> = ({
  x,
  y,
  w,
  h,
  sideW,
  roofH,
  wallCol,
  sideCol,
  roofCol,
  idPrefix,
  lit = true,
}) => (
  <g transform={`translate(${x}, ${y})`}>
    {/* Brick chimney + soft volumetric smoke (never flat lines!) */}
    <rect x={w * 0.62} y={-roofH - 16} width="10" height="22" fill="#543832" stroke="#261916" strokeWidth="0.8" />
    <VolumetricSteamPuff x={w * 0.66 + 4} y={-roofH - 22} idPrefix={`${idPrefix}-smk`} scale={0.28} opacity={0.46} />

    {/* Shaded 2.5D side return wall */}
    <polygon points={`${w},0 ${w + sideW},6 ${w + sideW},${h} ${w},${h}`} fill={sideCol} stroke="#1B2024" strokeWidth="0.9" />
    {/* Front clapboard facade */}
    <rect x="0" y="0" width={w} height={h} fill={wallCol} stroke="#1F2429" strokeWidth="1" />
    {/* Clapboard siding seams */}
    {Array.from({ length: Math.floor(h / 10) }).map((_, r) => (
      <line key={r} x1="1" y1={8 + r * 10} x2={w - 1} y2={8 + r * 10} stroke="#23282D" strokeWidth="0.65" opacity="0.45" />
    ))}
    {/* Side return siding ticks */}
    {Array.from({ length: Math.floor(h / 12) }).map((_, r) => (
      <line key={`s-${r}`} x1={w} y1={10 + r * 12} x2={w + sideW} y2={13 + r * 12} stroke="#171B1E" strokeWidth="0.6" opacity="0.42" />
    ))}

    {/* Sloped corrugated gable roof overhanging both front and side walls */}
    <polygon points={`-5,2 ${w * 0.5},${-roofH} ${w + 4},2`} fill={roofCol} stroke="#181C20" strokeWidth="1" />
    <polygon
      points={`${w * 0.5},${-roofH} ${w * 0.5 + sideW},${-roofH + 5} ${w + sideW + 4},7 ${w + 4},2`}
      fill="#262B30"
      stroke="#14181C"
      strokeWidth="0.9"
    />
    {/* Corrugated roof rib lines */}
    {[0.25, 0.5, 0.75].map((t) => (
      <line
        key={t}
        x1={w * 0.5 + sideW * t}
        y1={-roofH + 5 * t}
        x2={w + sideW * t + 3}
        y2={2 + 5 * t}
        stroke="#464E54"
        strokeWidth="0.7"
        opacity="0.45"
      />
    ))}

    {/* Recessed shuttered window */}
    <RealisticMultiPaneWindow
      x={w * 0.24}
      y={h * 0.24}
      w={Math.min(18, w * 0.34)}
      h={Math.min(22, h * 0.30)}
      idPrefix={`${idPrefix}-win`}
      variant={lit ? "warm" : "cool"}
      curtains={false}
      frameColor="#2B241E"
      sillColor="#615A52"
    />
  </g>
);

interface Shot13Exterior25DProps {
  idPrefix: string;
  frame: Shot13FrameState;
  showAlleyAndMiners: boolean;
  clipKey: string;
}

/**
 * Layered realistic District 12 Seam alley exterior seen through BOTH the dusty
 * recessed paned window and the ajar plank side door (live HDRI sky shines through!).
 */
export const Shot13Exterior25D: React.FC<Shot13Exterior25DProps> = ({
  idPrefix,
  frame,
  showAlleyAndMiners,
  clipKey,
}) => (
  <g>
    {/* Subtle misty sky veil letting live HdriSkyCanvas shine cleanly behind */}
    <rect x="210" y="54" width="420" height="270" fill="#89A3B2" opacity="0.34" />

    {/* Distant hazy Appalachian mountain ridge + fine pine treeline */}
    <path
      d="M200,162 Q248,118 298,136 T392,108 T512,116 T620,104 L620,250 L200,250 Z"
      fill="#596973"
      opacity="0.56"
    />
    <path
      d="M200,164 L212,148 L220,160 L236,142 L248,158 L266,144 L280,156 L300,138 L314,154 L334,140 L348,154 L368,136 L382,150 L402,134 L416,152 L442,138 L460,154 L490,136 L510,154 L538,134 L558,152 L584,132 L610,152 L610,210 L200,210 Z"
      fill="#3B4952"
      opacity="0.62"
    />

    {/* True 2.5D Seam neighbor houses behind window & doorway */}
    <SeamHouse25D
      x={244}
      y={114}
      w={56}
      h={76}
      sideW={18}
      roofH={24}
      wallCol="#595652"
      sideCol="#3E3D3B"
      roofCol="#373D42"
      idPrefix={`${idPrefix}-${clipKey}-h1`}
    />
    <SeamHouse25D
      x={338}
      y={122}
      w={60}
      h={70}
      sideW={18}
      roofH={22}
      wallCol="#525B61"
      sideCol="#363D42"
      roofCol="#2E353B"
      idPrefix={`${idPrefix}-${clipKey}-h2`}
    />
    <SeamHouse25D
      x={498}
      y={132}
      w={62}
      h={132}
      sideW={20}
      roofH={26}
      wallCol="#56504A"
      sideCol="#3A3632"
      roofCol="#30363B"
      idPrefix={`${idPrefix}-${clipKey}-h3`}
    />

    {/* Alley cobbled ground & converging split-rail wooden fence */}
    <rect x="206" y="172" width="420" height="156" fill="#464E52" opacity="0.88" />
    <line x1="206" y1="162" x2="626" y2="162" stroke="#2D2620" strokeWidth="3" />
    <line x1="206" y1="176" x2="626" y2="176" stroke="#28221D" strokeWidth="2.4" />
    {Array.from({ length: 18 }).map((_, i) => (
      <rect
        key={`${clipKey}-fp-${i}`}
        x={214 + i * 23}
        y="150"
        width="6"
        height="38"
        fill="#3A322A"
        stroke="#1C1713"
        strokeWidth="0.6"
      />
    ))}

    {/* Rigged passing District 12 miners (reusing DISTRICT_12_NPC_DEFS!) */}
    {showAlleyAndMiners &&
      SHOT13_ALLEY_MINERS.map((m, idx) => {
        const p = idx === 0 ? frame.minerAPos : frame.minerBPos;
        const mx = m.startX + (m.endX - m.startX) * p;
        const strideWave = Math.sin(frame.localTimeSec * 6.4 + m.phaseOffset * 6);
        return (
          <g key={`${clipKey}-${m.id}`} opacity="0.86">
            <CharacterRig
              characterId="beetee"
              definitionOverride={DISTRICT_12_NPC_DEFS[m.defIndex]}
              pose="center"
              side={m.facing > 0 ? "right" : "left"}
              facingOverride={m.facing}
              x={mx}
              y={m.y - Math.abs(strideWave) * 2.1}
              scale={m.scale}
              animate={false}
              idPrefix={`${idPrefix}-${clipKey}-${m.id}`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: 3,
                rightArmAngleDelta: -14 + strideWave * 10,
                leftArmAngleDelta: 14 - strideWave * 10,
                leftFootX: strideWave * 5.2,
                rightFootX: -strideWave * 5.2,
                mouthShape: "closed",
                eyeState: "calm",
              }}
            />
          </g>
        );
      })}

    {/* Atmospheric Seam mist veil separating exterior from interior */}
    <rect x="206" y="64" width="420" height="266" fill={`url(#${idPrefix}-alley-mist)`} />
  </g>
);
