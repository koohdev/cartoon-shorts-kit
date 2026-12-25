import React from "react";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { type Shot64FrameState } from "../../logic/sotrShot61To66State";
import { HAYMITCH_ARENA_CLOAK_DEF } from "./sotrShot41To50Cast";
import { BatMutt25D } from "./props/Shot61To66Props";

interface Props {
  idPrefix: string;
  frame: Shot64FrameState;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
}

/**
 * Shot 64 (06:43 - 06:51): Colossal detonation & tidal floodwater wall.
 * The sunflower charge shatters HYDRO-04 below, sending a roaring pressurized
 * white-cyan tidal column straight up the cracked concrete Sub-A shaft sweeping
 * tumbling Bat Mutts away while Haymitch hangs white-knuckled to the vibrating rungs!
 */
export const Shot64BlastLayer: React.FC<Props> = ({
  idPrefix,
  frame,
  layerHero,
  layerSupport,
  layerFx,
  layerBackdrop,
}) => {
  const floodTopY = 396 - frame.waterRise * 428;
  const sweptBats = [
    { x: 184, yBase: 360, s: 0.88, speed: 1.0, phase: 0.2 },
    { x: 492, yBase: 390, s: 0.94, speed: 1.15, phase: 1.5 },
    { x: 248, yBase: 410, s: 0.72, speed: 0.92, phase: 2.8 },
    { x: 432, yBase: 350, s: 0.80, speed: 1.25, phase: 4.0 },
    { x: 146, yBase: 430, s: 0.66, speed: 1.08, phase: 5.1 },
    { x: 540, yBase: 420, s: 0.78, speed: 0.96, phase: 3.4 },
  ];

  return (
    <g transform={`translate(${frame.shakeX}, ${frame.shakeY})`}>
      <defs>
        <linearGradient id={`${idPrefix}-shaft`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0D1824" />
          <stop offset="52%" stopColor="#1B2636" />
          <stop offset="86%" stopColor="#3B241A" />
          <stop offset="100%" stopColor="#FF9638" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-flood`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F2FDFF" stopOpacity="0.96" />
          <stop offset="14%" stopColor="#8CEEFF" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#269CC4" stopOpacity="0.86" />
          <stop offset="100%" stopColor="#134C6B" stopOpacity="0.92" />
        </linearGradient>
        <radialGradient id={`${idPrefix}-blast`} cx="50%" cy="94%" r="72%">
          <stop offset="0%" stopColor="#FFF7C4" stopOpacity={Math.min(1, frame.blastFlash)} />
          <stop offset="38%" stopColor="#FF7E24" stopOpacity={Math.min(0.9, frame.blastFlash * 0.85)} />
          <stop offset="100%" stopColor="#FF3B12" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${idPrefix}-moon-top`} cx="50%" cy="0%" r="45%">
          <stop offset="0%" stopColor="#CBE4FF" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#3B6294" stopOpacity="0" />
        </radialGradient>
      </defs>

      {layerBackdrop && (
        <g>
          {/* Cracked vertical shaft walls rising toward moonlit hatch mouth */}
          <rect x="-160" y="-60" width="1020" height="500" fill={`url(#${idPrefix}-shaft)`} />
          <rect x="0" y="-40" width="686" height="190" fill={`url(#${idPrefix}-moon-top)`} pointerEvents="none" />

          {/* Angled perspective concrete left/right return shaft walls */}
          <polygon points="-140,-40 162,-40 218,410 -140,410" fill="#17202E" stroke="#0B1018" strokeWidth="1.6" />
          <polygon points="524,-40 826,-40 826,410 468,410" fill="#161F2B" stroke="#0B1018" strokeWidth="1.6" />

          {/* Heavy horizontal concrete shaft bands & fractures */}
          {[32, 98, 168, 240, 314].map((ry, i) => (
            <g key={i}>
              <rect x="-40" y={ry} width={206 + i * 10} height="14" fill="#283446" stroke="#0D121A" strokeWidth="1.2" />
              <rect x={520 - i * 10} y={ry} width={220} height="14" fill="#243040" stroke="#0D121A" strokeWidth="1.2" />
              <path
                d={`M${90 + i * 14},${ry + 14} L${108 + i * 14},${ry + 32} L${96 + i * 14},${ry + 48}`}
                fill="none"
                stroke="#0B0F16"
                strokeWidth="2.2"
              />
            </g>
          ))}

          {/* Moonlit open hatch opening at top of shaft */}
          <polygon points="220,-10 466,-10 434,26 252,26" fill="#B8DCFF" opacity="0.68" stroke="#1E2836" strokeWidth="3" />

          {/* Heavy vertical iron ladder rails & rungs */}
          <line x1="306" y1="-20" x2="312" y2="410" stroke="#5E4335" strokeWidth="8.5" />
          <line x1="380" y1="-20" x2="374" y2="410" stroke="#5E4335" strokeWidth="8.5" />
          {Array.from({ length: 13 }).map((_, i) => (
            <rect key={i} x="308" y={18 + i * 30} width="70" height="5.5" rx="1.5" fill="#825E4A" stroke="#1B120D" strokeWidth="1" />
          ))}
        </g>
      )}

      {/* Roaring blinding orange explosion wave from tank shattering far below */}
      {layerFx && frame.blastFlash > 0.08 && (
        <ellipse cx="343" cy="368" rx="340" ry="240" fill={`url(#${idPrefix}-blast)`} pointerEvents="none" />
      )}

      {/* Roaring White-Cyan Tidal Floodwater Column surging straight upward! */}
      {layerFx && frame.waterRise > 0.03 && (
        <g>
          <path
            d={`M90,420 L90,${floodTopY + 18} Q156,${floodTopY - 26} 226,${floodTopY + 10} Q294,${floodTopY - 38} 364,${floodTopY + 8} Q434,${floodTopY - 34} 508,${floodTopY + 12} Q560,${floodTopY - 20} 608,${floodTopY + 22} L608,420 Z`}
            fill={`url(#${idPrefix}-flood)`}
          />
          {/* High-velocity internal white pressurized foam ribbons */}
          {[184, 268, 356, 422, 496].map((rx, i) => (
            <path
              key={i}
              d={`M${rx},410 Q${rx + Math.sin(frame.localTimeSec * 12 + i) * 18},${floodTopY + 110} ${rx - Math.cos(frame.localTimeSec * 10 + i) * 14},${floodTopY + 12}`}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth={i % 2 === 0 ? "5.2" : "3.2"}
              strokeLinecap="round"
              opacity={0.72 * frame.waterRise}
            />
          ))}
          {/* Frothy geyser spray plumes tearing upward past crest */}
          <path
            d={`M220,${floodTopY + 16} Q276,${floodTopY - 56} 343,${floodTopY - 34} Q414,${floodTopY - 62} 472,${floodTopY + 16}`}
            fill="none"
            stroke="#ECFCFF"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="24 12"
            opacity="0.86"
          />
        </g>
      )}

      {/* Swept tumbling Bat Mutts blasted upward by roaring torrent */}
      {layerSupport && (
        <g>
          {sweptBats.map((b, i) => {
            const riseY = b.yBase - frame.waterRise * 310 * b.speed - ((frame.debrisT * 120 + i * 28) % 90);
            const driftX = Math.sin(frame.localTimeSec * 6.5 + b.phase) * 24;
            return (
              <g key={i} transform={`translate(${b.x + driftX}, ${riseY}) rotate(${frame.localTimeSec * 90 + i * 45})`} opacity="0.88">
                <BatMutt25D
                  idPrefix={`${idPrefix}-sbat-${i}`}
                  pose="swept"
                  flapPhase={frame.localTimeSec * 16 + b.phase}
                  scale={b.s}
                />
              </g>
            );
          })}
        </g>
      )}

      {/* Haymitch strapped white-knuckled to iron rungs, whipped by torrent! */}
      {layerHero && (
        <g transform={`translate(343, 214) rotate(${frame.whipDeg * 0.45}) translate(-343, -214)`}>
          <CharacterRig
            characterId="beetee"
            definitionOverride={HAYMITCH_ARENA_CLOAK_DEF}
            pose="center"
            side="right"
            facingOverride={1}
            x={343}
            y={238}
            scale={1.08}
            animate={false}
            idPrefix={`${idPrefix}-hay`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              bodyTiltDeg: frame.whipDeg * 0.45,
              rightArmAngleDelta: -116,
              leftArmAngleDelta: 118,
              leftFootX: -4 + Math.sin(frame.localTimeSec * 18) * 3,
              rightFootX: 4 - Math.sin(frame.localTimeSec * 18) * 3,
              eyeState: "blink",
              mouthShape: "grit",
            }}
          />
          {/* Taut leather belt holding firm around waist & iron rung */}
          <path d="M312,208 Q343,220 374,208" fill="none" stroke="#4D2E18" strokeWidth="6.4" strokeLinecap="round" />
          <rect x="336" y="206" width="14" height="10" rx="1.8" fill="#E8BA4C" stroke="#3D2608" strokeWidth="1.2" />
        </g>
      )}

      {/* Flying sheared rivets, steel shards & shorting electric arcs */}
      {layerFx && (
        <g pointerEvents="none">
          {Array.from({ length: 12 }).map((_, i) => {
            const dx = 140 + ((i * 63 + frame.debrisT * 38) % 410);
            const dy = 390 - ((frame.debrisT * 420 + i * 74) % 420);
            return (
              <polygon
                key={i}
                points={`${dx},${dy - 5} ${dx + 6},${dy} ${dx + 2},${dy + 6} ${dx - 5},${dy + 2}`}
                fill={i % 3 === 0 ? "#85E5FF" : i % 3 === 1 ? "#F0A854" : "#3E4A59"}
                stroke="#0F141A"
                strokeWidth="0.9"
              />
            );
          })}
          {/* Electric short arcs jumping from cracked left conduit */}
          {frame.arcFlash > 0.5 && (
            <g stroke="#7CF2FF" strokeWidth="2.4" fill="none" strokeLinecap="round">
              <polyline points="164,132 184,146 172,162 198,176" />
              <polyline points="520,188 500,202 514,218 490,234" />
            </g>
          )}
        </g>
      )}
    </g>
  );
};
