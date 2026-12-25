import React from "react";
import { type Shot14FrameState } from "../../logic/sotrShot14State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { YOUNG_HAYMITCH_HOME_RIG_DEF } from "./sotrShot10Cast";
import { GRIZZLED_ALLEY_MINER_DEF } from "./sotrShot14Cast";
import {
  ForegroundBarrel25D,
  ForegroundCrate25D,
} from "./props/Shot14AlleyHouses25D";
import {
  ClinkingJugsPairProp,
  DistrictCoinsProp,
  HaymitchGrimaceOverlay,
  WhiteLiquorJugProp,
} from "./props/Shot14AlleyProps";

interface Shot14TradeHeroProps {
  idPrefix: string;
  frame: Shot14FrameState;
  showHeroes: boolean;
  silhouetteMode: boolean;
}

/**
 * Hero Close-Up Layer + Foreground 2.5D Sill for Shot 14:
 *   - Young Haymitch (left, `YOUNG_HAYMITCH_HOME_RIG_DEF`) shuddering, grimacing,
 *     wiping his tongue on his charcoal sleeve while pocketing metal coins.
 *   - Grizzled Coal Miner (right, `GRIZZLED_ALLEY_MINER_DEF`) grinning wide, laughing
 *     heartily, tucking a white liquor jug inside his heavy overcoat & clapping Haymitch.
 *   - Clinking jugs pair + arcing liquor splash + sliding metal coins at center exchange.
 *   - True 2.5D foreground weathered crate (+ extra perched jug) & oak barrel rim.
 */
export const Shot14TradeHero: React.FC<Shot14TradeHeroProps> = ({
  idPrefix,
  frame,
  showHeroes,
  silhouetteMode,
}) => {
  const hayX = 258 + frame.shiverX * 1.4 - frame.grimaceStrength * 5;
  const hayY = 344;
  const hayScale = 1.46;
  const hayBodyTilt = -6 * frame.grimaceStrength + Math.sin(frame.localTimeSec * 2.2) * 1.2;
  const hayHeadTilt = -8 * frame.grimaceStrength + Math.sin(frame.localTimeSec * 14) * frame.grimaceStrength * 1.6;

  const minerX = 426 - frame.shoulderClap * 18;
  const minerY = 346;
  const minerScale = 1.5;
  const minerBodyTilt = -3 - frame.shoulderClap * 6 + Math.sin(frame.localTimeSec * 11) * frame.minerLaugh * 1.2;
  const minerHeadTilt = -5 * frame.minerLaugh + Math.sin(frame.localTimeSec * 12) * frame.minerLaugh * 2.0;

  const hayEye =
    frame.grimaceStrength > 0.35
      ? "closed"
      : frame.localTimeSec > 0.8 && frame.localTimeSec < 0.94
        ? "closed"
        : "neutral";
  const hayMouth =
    frame.grimaceStrength > 0.38
      ? "ooh"
      : frame.tradeMix > 0.4
        ? "frown"
        : "closed";

  const minerEye = frame.minerLaugh > 0.55 ? "closed" : "neutral";
  const minerMouth =
    frame.minerLaugh > 0.45
      ? "wide"
      : frame.tradeMix > 0.2
        ? "open"
        : "closed";

  const holdFade = Math.max(
    0,
    Math.min(1, 1 - Math.max(frame.sleeveWipe * 1.45, frame.minerLaugh * 1.25)),
  );
  const jugCenterX = 342 + frame.tradeMix * 14;
  const jugDropY = (1 - holdFade) * 18;
  const jugCenterY = 260 - Math.sin(frame.tradeMix * Math.PI) * 8 + jugDropY;

  return (
    <g>
      {showHeroes && (
        <g>
          {/* Grounded AO contact shadows beneath both heroes */}
          <ellipse cx={hayX.toFixed(1)} cy="347" rx="46" ry="8.5" fill="#0B0908" opacity="0.58" />
          <ellipse cx={minerX.toFixed(1)} cy="349" rx="50" ry="9" fill="#0B0908" opacity="0.60" />

          {/* ==================== YOUNG HAYMITCH (LEFT) ==================== */}
          <g transform={`translate(${hayX.toFixed(1)}, ${hayY})`}>
            <CharacterRig
              characterId="beetee"
              definitionOverride={YOUNG_HAYMITCH_HOME_RIG_DEF}
              pose="center"
              side="right"
              facingOverride={1}
              x={0}
              y={0}
              scale={hayScale}
              animate={false}
              hearthGlow={true}
              silhouetteMode={silhouetteMode}
              idPrefix={`${idPrefix}-haymitch`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: hayBodyTilt,
                headTiltDeg: hayHeadTilt,
                leftFootX: -1.5,
                rightFootX: 2.2,
                mouthShape: hayMouth,
                eyeState: hayEye,
                armPose: "reach",
                handSwap: "open",
                leftArmAngleDelta: -18 - frame.grimaceStrength * 14,
                rightArmAngleDelta: -12 + frame.sleeveWipe * 56,
              }}
            />

            {/* Welded grimace disgust wrinkles + shiver arcs locked to exact CharacterRig head transform */}
            <HaymitchGrimaceOverlay
              scale={hayScale}
              facing={1}
              bodyTiltDeg={hayBodyTilt}
              headTiltDeg={hayHeadTilt}
              intensity={frame.grimaceStrength}
            />

            {/* Matching charcoal sleeve-wipe forearm raising smoothly across mouth/chin */}
            {frame.sleeveWipe > 0.08 && (
              <g
                pointerEvents="none"
                opacity={Math.min(1, frame.sleeveWipe * 1.2).toFixed(2)}
                transform={`scale(${hayScale}) rotate(${hayBodyTilt.toFixed(2)}) translate(${(2 + frame.sleeveWipe * 10).toFixed(1)}, ${(-36 - frame.sleeveWipe * 15).toFixed(1)}) rotate(${(-46 - frame.sleeveWipe * 22).toFixed(1)})`}
              >
                <rect x="-15" y="-5.4" width="26" height="10.8" rx="5.4" fill="#302825" stroke="#181412" strokeWidth="1.2" />
                <rect x="4" y="-5.2" width="6.5" height="10.4" rx="1.8" fill="#52565E" stroke="#1C1D20" strokeWidth="0.7" />
                <circle cx="13.5" cy="0" r="4.9" fill="#E5B288" stroke="#4D3324" strokeWidth="1.0" />
              </g>
            )}
          </g>

          {/* ==================== GRIZZLED COAL MINER (RIGHT) ==================== */}
          <g transform={`translate(${minerX.toFixed(1)}, ${minerY})`}>
            <CharacterRig
              characterId="beetee"
              definitionOverride={GRIZZLED_ALLEY_MINER_DEF}
              pose="center"
              side="left"
              facingOverride={-1}
              x={0}
              y={0}
              scale={minerScale}
              animate={false}
              hearthGlow={true}
              silhouetteMode={silhouetteMode}
              idPrefix={`${idPrefix}-miner`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: minerBodyTilt,
                headTiltDeg: minerHeadTilt,
                leftFootX: -2.0,
                rightFootX: 2.0,
                mouthShape: minerMouth,
                eyeState: minerEye,
                armPose: "reach",
                handSwap: "open",
                leftArmAngleDelta: -14 + frame.shoulderClap * 36,
                rightArmAngleDelta: 12 - frame.minerLaugh * 22,
              }}
            />

            {/* Welded white liquor jug tucked cleanly inside miner's coat lapel */}
            <g
              pointerEvents="none"
              opacity={Math.min(1, 0.25 + frame.tradeMix * 0.75).toFixed(2)}
              transform={`scale(${minerScale}) rotate(${(-minerBodyTilt).toFixed(2)}) translate(-8, -31) rotate(-13)`}
            >
              <WhiteLiquorJugProp
                idPrefix={`${idPrefix}-coat-jug`}
                scale={0.42}
                liquidLevel={0.78}
              />
              {/* Sleek diagonal coat-lapel slit blending seamlessly into torso silhouette */}
              <path
                d="M-11,4 Q-2,10 11,3 L11,15 Q0,17 -11,14 Z"
                fill="#1E2228"
                stroke="#12151B"
                strokeWidth="0.9"
              />
              <path d="M-11,4 Q-2,10 11,3" fill="none" stroke="#3E4550" strokeWidth="1.15" />
            </g>
          </g>

          {/* ==================== GROUNDED 2.5D BARREL-HEAD TRADING KEG ==================== */}
          <g transform="translate(342, 306)" pointerEvents="none">
            <ellipse cx="0" cy="40" rx="34" ry="7" fill="#0A0807" opacity="0.54" />
            <path d="M-28,0 Q-32,19 -26,38 L26,38 Q32,19 28,0 Z" fill="#322319" stroke="#120C08" strokeWidth="1.2" />
            <line x1="-10" y1="7" x2="-9" y2="38" stroke="#1A120C" strokeWidth="0.9" opacity="0.6" />
            <line x1="10" y1="7" x2="9" y2="38" stroke="#1A120C" strokeWidth="0.9" opacity="0.6" />
            <path d="M-29,12 Q0,18 29,12" fill="none" stroke="#222428" strokeWidth="3.6" />
            <path d="M-28,28 Q0,34 28,28" fill="none" stroke="#1E2024" strokeWidth="3.6" />
            <ellipse cx="0" cy="0" rx="28" ry="8.5" fill="#59412F" stroke="#140E0A" strokeWidth="1.2" />
            <ellipse cx="0" cy="0.5" rx="23" ry="6.2" fill="#463223" stroke="#1D150E" strokeWidth="0.8" />
          </g>

          {/* ==================== LAYER 1: CONNECTED ARMS, CLINKING JUGS & COINS ==================== */}
          {holdFade > 0.04 && (
            <g opacity={holdFade.toFixed(2)}>
              {/* Haymitch curved reaching sleeve color-matched to his dark coat */}
              <g pointerEvents="none">
                <path
                  d={`M${(hayX + 12).toFixed(1)},265 Q${(hayX + 42).toFixed(1)},276 ${(jugCenterX - 18).toFixed(1)},${(jugCenterY - 8).toFixed(1)}`}
                  fill="none"
                  stroke="#181312"
                  strokeWidth="13.5"
                  strokeLinecap="round"
                />
                <path
                  d={`M${(hayX + 12).toFixed(1)},265 Q${(hayX + 42).toFixed(1)},276 ${(jugCenterX - 18).toFixed(1)},${(jugCenterY - 8).toFixed(1)}`}
                  fill="none"
                  stroke="#322926"
                  strokeWidth="10.2"
                  strokeLinecap="round"
                />
                <path
                  d={`M${(hayX + 14).toFixed(1)},263 Q${(hayX + 42).toFixed(1)},274 ${(jugCenterX - 20).toFixed(1)},${(jugCenterY - 10).toFixed(1)}`}
                  fill="none"
                  stroke="#4C4039"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  opacity="0.7"
                />
                {/* Charcoal shirt cuff behind Haymitch's gripping hand */}
                <circle
                  cx={(jugCenterX - 21).toFixed(1)}
                  cy={(jugCenterY - 7).toFixed(1)}
                  r="6.1"
                  fill="#4E525A"
                  stroke="#1B1C20"
                  strokeWidth="1.0"
                />
              </g>

              {/* Miner heavy-coated curved reaching sleeve color-matched to his charcoal overcoat */}
              <g pointerEvents="none">
                <path
                  d={`M${(minerX - 14).toFixed(1)},266 Q${(minerX - 44).toFixed(1)},276 ${(jugCenterX + 18).toFixed(1)},${(jugCenterY - 6).toFixed(1)}`}
                  fill="none"
                  stroke="#111419"
                  strokeWidth="15"
                  strokeLinecap="round"
                />
                <path
                  d={`M${(minerX - 14).toFixed(1)},266 Q${(minerX - 44).toFixed(1)},276 ${(jugCenterX + 18).toFixed(1)},${(jugCenterY - 6).toFixed(1)}`}
                  fill="none"
                  stroke="#282C33"
                  strokeWidth="11.5"
                  strokeLinecap="round"
                />
                <path
                  d={`M${(minerX - 16).toFixed(1)},264 Q${(minerX - 44).toFixed(1)},274 ${(jugCenterX + 20).toFixed(1)},${(jugCenterY - 8).toFixed(1)}`}
                  fill="none"
                  stroke="#3E444E"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  opacity="0.65"
                />
                {/* Oiled-leather cuff behind miner's gripping hand */}
                <circle
                  cx={(jugCenterX + 21).toFixed(1)}
                  cy={(jugCenterY - 5).toFixed(1)}
                  r="6.4"
                  fill="#4A3528"
                  stroke="#1A120D"
                  strokeWidth="1.0"
                />
              </g>

              {/* Clinking white liquor jugs pair */}
              <g transform={`translate(${jugCenterX.toFixed(1)}, ${jugCenterY.toFixed(1)})`}>
                <ClinkingJugsPairProp
                  idPrefix={`${idPrefix}-pair`}
                  scale={0.94}
                  clinkIntensity={frame.clinkFlare}
                  splashStrength={frame.splashStrength}
                />
              </g>

              {/* Front gripping hands/thumbs overlapping the jug handles so bottles read as HELD */}
              <g pointerEvents="none">
                <circle cx={(jugCenterX - 16).toFixed(1)} cy={(jugCenterY - 8).toFixed(1)} r="5.6" fill="#E5B288" stroke="#4D3324" strokeWidth="1.15" />
                <ellipse cx={(jugCenterX - 14).toFixed(1)} cy={(jugCenterY - 9).toFixed(1)} rx="3.0" ry="1.8" fill="#F2CAA6" opacity="0.65" />
                <circle cx={(jugCenterX + 16).toFixed(1)} cy={(jugCenterY - 6).toFixed(1)} r="6.0" fill="#C99672" stroke="#4A2E20" strokeWidth="1.15" />
                <ellipse cx={(jugCenterX + 14).toFixed(1)} cy={(jugCenterY - 7).toFixed(1)} rx="3.2" ry="1.9" fill="#DEA986" opacity="0.65" />
              </g>
            </g>
          )}

          {/* District 12 brass coins resting and sliding smoothly across the 2.5D oak keg top */}
          <g transform={`translate(${(348 - frame.coinSlide * 14).toFixed(1)}, 304)`}>
            <ellipse cx="0" cy="4" rx="18" ry="3.2" fill="#1C120B" opacity="0.52" />
            <DistrictCoinsProp
              idPrefix={`${idPrefix}-coins`}
              scale={0.78}
              slideMix={frame.coinSlide}
            />
          </g>

          {/* Energetic shoulder-clap impact lines on final beat */}
          {frame.shoulderClap > 0.45 && (
            <g
              pointerEvents="none"
              transform={`translate(${(hayX + 34).toFixed(1)}, 248)`}
              stroke="#FFE8A6"
              strokeWidth="1.8"
              strokeLinecap="round"
              opacity={((frame.shoulderClap - 0.4) * 1.4).toFixed(2)}
            >
              <line x1="-10" y1="-10" x2="-18" y2="-16" />
              <line x1="0" y1="-12" x2="0" y2="-21" />
              <line x1="10" y1="-9" x2="18" y2="-15" />
            </g>
          )}
        </g>
      )}

      {/* ==================== FOREGROUND 2.5D CRATE & OAK BARREL SILL ==================== */}
      <g>
        <ForegroundCrate25D x={-16} y={338} w={92} h={58} d={26} />
        {/* Extra moonshine jug resting naturally on the foreground 2.5D crate top deck */}
        <g transform="translate(52, 316)">
          <ellipse cx="0" cy="14" rx="13" ry="3.5" fill="#140E0A" opacity="0.58" />
          <WhiteLiquorJugProp idPrefix={`${idPrefix}-fg-jug`} scale={0.88} tiltDeg={-4} liquidLevel={0.82} />
        </g>
        <ForegroundBarrel25D x={644} y={330} rx={52} ry={14} h={74} />
      </g>
    </g>
  );
};
