import React from "react";
import { type Shot18FrameState } from "../../logic/sotrShot18State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { CAPITOL_CAMERAMAN_RIG_DEF } from "./sotrCapitolCast";
import { DRUSILLA_SICKLE_RIG_DEF } from "./sotrShot18Cast";
import { PeacekeeperGuard } from "./Shot8PeacekeepersStage";
import { CrystalReapingBowl } from "./Shot8CrystalBowls";
import {
  DrusillaFascinatorHat,
  ReapingLecternProp,
  VintageBroadcastCamera,
  VintageChromeMicProp,
} from "./props/Shot18StageProps";

interface Shot18DrusillaAndStageProps {
  idPrefix: string;
  frame: Shot18FrameState;
  showDrusilla: boolean;
  showPeacekeepers: boolean;
  showBowlsAndCameras: boolean;
  showForegroundMic: boolean;
  silhouetteMode: boolean;
}

/**
 * Layer 3 (timber stage deck, 4 white Peacekeepers, 2 rolling Capitol cameramen, 4 crystal bowls),
 * Layer 2 (flamboyant Drusilla Sickle snapping open a folded reaping slip behind lectern),
 * Layer 1 (foreground chrome ribbon mic & scarlet cuff edge framing camera lens).
 */
export const Shot18DrusillaAndStage: React.FC<Shot18DrusillaAndStageProps> = ({
  idPrefix,
  frame,
  showDrusilla,
  showPeacekeepers,
  showBowlsAndCameras,
  showForegroundMic,
  silhouetteMode,
}) => {
  const slipX = 368 + frame.slipRevealProgress * 6;
  const slipY = 236 - frame.slipRevealProgress * 12;

  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-deck`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4F3A2B" />
          <stop offset="50%" stopColor="#6B503B" />
          <stop offset="100%" stopColor="#3B291E" />
        </linearGradient>
      </defs>

      {/* Creaking perspective wooden District 12 reaping stage deck */}
      <g>
        <polygon points="-120,256 806,256 880,386 -194,386" fill={`url(#${idPrefix}-deck)`} stroke="#1B120C" strokeWidth="2" />
        {[274, 294, 316, 342, 368].map((py, i) => (
          <line key={py} x1={-120 - i * 10} y1={py} x2={806 + i * 10} y2={py} stroke="#241710" strokeWidth="1.2" opacity="0.58" />
        ))}
        {Array.from({ length: 16 }).map((_, i) => {
          const topX = -80 + i * 56;
          return (
            <line key={i} x1={topX} y1="256" x2={343 + (topX - 343) * 1.48} y2="386" stroke="#1E130D" strokeWidth="1.1" opacity="0.46" />
          );
        })}
        {/* Stage handrail & brass stanchions */}
        <line x1="-80" y1="234" x2="766" y2="234" stroke="#2D2017" strokeWidth="4.5" />
        {[64, 198, 488, 622].map((sx) => (
          <g key={sx} transform={`translate(${sx}, 258)`}>
            <rect x="-3" y="-26" width="6" height="28" fill="#2B1E16" />
            <circle cx="0" cy="-27" r="3.4" fill="#D9A842" />
          </g>
        ))}
      </g>

      {/* Rigid line of 4 white-armored Peacekeepers (real CharacterRig!) */}
      {showPeacekeepers && (
        <g>
          {[
            { x: 112 + frame.pkShiftX, side: "right" as const },
            { x: 214 + frame.pkShiftX * 0.5, side: "right" as const },
            { x: 472 - frame.pkShiftX * 0.5, side: "left" as const },
            { x: 574 - frame.pkShiftX, side: "left" as const },
          ].map((pk, idx) => (
            <PeacekeeperGuard
              key={idx}
              x={Number(pk.x.toFixed(1))}
              y={260}
              scale={0.82}
              side={pk.side}
              idPrefix={`${idPrefix}-pk-${idx}`}
            />
          ))}
        </g>
      )}

      {/* Drusilla Sickle standing behind ornate lectern pulling folded slip */}
      {showDrusilla && (
        <g>
          <g transform="translate(343, 274)">
            <ellipse cx="0" cy="3" rx="26" ry="5.5" fill="#0F0B08" opacity="0.52" />
            <CharacterRig
              characterId="magneto"
              definitionOverride={DRUSILLA_SICKLE_RIG_DEF}
              pose="center"
              side="left"
              facingOverride={-1}
              x={0}
              y={0}
              scale={1.06}
              animate={false}
              hearthGlow={false}
              silhouetteMode={silhouetteMode}
              idPrefix={`${idPrefix}-drusilla`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: Math.sin(frame.bannerWavePhase * 0.5) * 2.2,
                headTiltDeg: frame.drusillaHeadTiltDeg,
                mouthShape: frame.drusillaTalkMouth,
                eyeState: frame.drusillaBlink ? "squint" : "angry",
                armPose: "down",
                handSwap: "open",
                leftArmAngleDelta: -frame.drusillaReachDeg,
                rightArmAngleDelta: -18,
              }}
            />
            {!silhouetteMode && <DrusillaFascinatorHat tiltDeg={frame.drusillaHeadTiltDeg * 0.7} />}
          </g>

          {/* Mahogany District 12 Lectern anchored directly before Drusilla */}
          <ReapingLecternProp x={343} y={288} />

          {/* Folded white paper slip snapped crisply open between gloved fingers */}
          {!silhouetteMode && frame.slipRevealProgress > 0.05 && (
            <g transform={`translate(${slipX.toFixed(1)}, ${slipY.toFixed(1)}) rotate(-12) scale(${(0.75 + frame.slipRevealProgress * 0.55).toFixed(2)})`}>
              <rect x="-10" y="-4" width="20" height="8" rx="0.8" fill="#FFFDF4" stroke="#7A6E5A" strokeWidth="0.9" />
              <line x1="-8" y1="0" x2="8" y2="0" stroke="#9E917D" strokeWidth="0.6" />
              <line x1="-6" y1="-2" x2="6" y2="-2" stroke="#4D4238" strokeWidth="0.6" opacity="0.6" />
            </g>
          )}
        </g>
      )}

      {/* Four oversized crystal reaping bowls + 2 rolling Capitol broadcast cameramen */}
      {showBowlsAndCameras && (
        <g>
          {[
            { id: "b1", x: 146, plaque: "BOYS · I", seed: 11, dir: 1 },
            { id: "b2", x: 256, plaque: "BOYS · II", seed: 29, dir: -1 },
            { id: "g1", x: 430, plaque: "GIRLS · I", seed: 47, dir: 1 },
            { id: "g2", x: 540, plaque: "GIRLS · II", seed: 63, dir: -1 },
          ].map((b, i) => (
            <g key={b.id} transform={`translate(${b.x}, 344)`}>
              <CrystalReapingBowl
                idPrefix={`${idPrefix}-${b.id}`}
                plaque={b.plaque}
                seed={b.seed}
                windGust={0.6 + frame.progress * 0.5}
                flutterPhase={frame.paperFlutter}
                slipDensity={1.15}
                rimGlintPhase={(frame.progress + i * 0.25) % 1}
                swirlDir={b.dir}
                scale={0.78}
              />
            </g>
          ))}

          {/* Left Capitol Cameraman (real CharacterRig!) + whirring steel film camera */}
          <g transform="translate(46, 336)">
            <CharacterRig
              characterId="beetee"
              definitionOverride={CAPITOL_CAMERAMAN_RIG_DEF}
              pose="center"
              side="right"
              facingOverride={1}
              x={0}
              y={0}
              scale={0.88}
              animate={false}
              hearthGlow={false}
              silhouetteMode={silhouetteMode}
              idPrefix={`${idPrefix}-cam-l`}
              frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "squint", mouthShape: "closed" }}
            />
          </g>
          <VintageBroadcastCamera x={84} y={316} reelPhase={frame.cameraReelPhase} />

          {/* Right Capitol Cameraman (real CharacterRig!) + whirring steel film camera */}
          <g transform="translate(640, 336)">
            <CharacterRig
              characterId="beetee"
              definitionOverride={CAPITOL_CAMERAMAN_RIG_DEF}
              pose="center"
              side="left"
              facingOverride={-1}
              x={0}
              y={0}
              scale={0.88}
              animate={false}
              hearthGlow={false}
              silhouetteMode={silhouetteMode}
              idPrefix={`${idPrefix}-cam-r`}
              frameOverride={{ ...NEUTRAL_CUTOUT_FRAME, eyeState: "squint", mouthShape: "closed" }}
            />
          </g>
          <VintageBroadcastCamera x={602} y={316} reelPhase={frame.cameraReelPhase + 1.2} flip />
        </g>
      )}

      {/* Layer 1: Foreground vintage chrome microphone & fluttering scarlet sleeve cuff */}
      {showForegroundMic && (
        <g pointerEvents="none">
          <VintageChromeMicProp x={312} y={248} scale={0.76} />
          <path
            d={`M646,16 Q676,${(44 + Math.sin(frame.bannerWavePhase) * 6).toFixed(1)} 702,22 L702,94 Q662,84 646,16 Z`}
            fill="#8C1A26"
            stroke="#36090E"
            strokeWidth="1.4"
            opacity="0.72"
          />
        </g>
      )}
    </g>
  );
};
