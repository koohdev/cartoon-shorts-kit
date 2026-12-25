import React from "react";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import {
  HATTIE_BASE_X,
  HATTIE_SCALE,
  SHOT13_BENCH_TOP_Y,
  SHOT13_HERO_JUG_POS,
  SHOT13_SPARE_JUG_POS,
  shot13ActionKinematics,
} from "../../logic/shot13ActionKinematics";
import { type Shot13FrameState } from "../../logic/sotrShot13State";
import { YOUNG_HAYMITCH_HOME_RIG_DEF } from "./sotrShot10Cast";
import { HATTIE_MEENY_RIG_DEF } from "./sotrShot13Cast";
import {
  BurlapLiquorSatchelProp,
  CorkMalletProp,
  MoonshineJugProp,
} from "./props/Shot13ShedProps";
import {
  HangingShedLanternProp,
  MossyStepsAndWeedsProp,
} from "./props/Shot13ShedStructureProps";

interface Shot13CastAndFgProps {
  idPrefix: string;
  frame: Shot13FrameState;
  showCastAndSatchel: boolean;
  showForegroundWeeds: boolean;
  silhouetteMode?: boolean;
}

/**
 * Foreground & Hero 2.5D cast layer for Shot 13 (refined z-order):
 *   - Swinging ceiling oil lanterns anchored straight to rafters
 *   - Hattie Meeny stands behind the 2.5D workbench with her shoulders (y=276),
 *     face, stained leather apron bib, AND BOTH ARMS + cork mallet cleanly ABOVE
 *     and IN FRONT of the bench deck — zero hidden limbs!
 *   - Reused Young Haymitch CharacterRig stands unoccluded to the right of the bench
 *     (which terminates at x=394) packing & bolting out the door with full boot stride
 *   - Sub-shelf spare jugs tucked cleanly to the outer edges away from Hattie
 *   - Flush-seated burlap satchel, hero corking jug & golden strike burst
 */
export const Shot13CastAndFg: React.FC<Shot13CastAndFgProps> = ({
  idPrefix,
  frame,
  showCastAndSatchel,
  showForegroundWeeds,
  silhouetteMode = false,
}) => {
  const hattie = shot13ActionKinematics.computeHattiePose(frame);
  const hay = shot13ActionKinematics.computeHaymitchPose(frame);
  const benchY = SHOT13_BENCH_TOP_Y;
  const silStyle = silhouetteMode
    ? { filter: "brightness(0.18) drop-shadow(0 0 3px #FFD98A)" }
    : undefined;

  return (
    <g>
      {/* Swinging oil lanterns anchored to the shed ceiling rafters */}
      <g transform="translate(206, 16)">
        <HangingShedLanternProp
          idPrefix={`${idPrefix}-lan1`}
          swingDeg={frame.lanternSwingDeg}
          flicker={frame.lanternFlicker}
          chainLen={32}
          scale={0.96}
        />
      </g>
      <g transform="translate(446, 14)">
        <HangingShedLanternProp
          idPrefix={`${idPrefix}-lan2`}
          swingDeg={-frame.lanternSwingDeg * 0.85}
          flicker={frame.lanternFlicker * 0.94}
          chainLen={30}
          scale={0.92}
        />
      </g>

      {/* Reused Young Haymitch (16) — unoccluded packing & exiting stride to the right of bench */}
      {showCastAndSatchel && (
        <g style={silStyle}>
          <ellipse
            cx={hay.x}
            cy={hay.y + 2}
            rx={24 * hay.shadowScale}
            ry={5.5 * hay.shadowScale}
            fill="#0B0705"
            opacity={0.54 * hay.opacity}
          />
          <g opacity={hay.opacity}>
            {hay.satchelOnShoulder && (
              <g
                transform={`translate(${hay.satchelPos.x}, ${hay.satchelPos.y})`}
                pointerEvents="none"
              >
                <BurlapLiquorSatchelProp
                  idPrefix={`${idPrefix}-sat-sh`}
                  scale={hay.satchelScale}
                  rotateDeg={hay.satchelRotDeg}
                  showStrap={false}
                  clinkGlow={frame.clinkPulse}
                />
              </g>
            )}

            <CharacterRig
              characterId="beetee"
              definitionOverride={YOUNG_HAYMITCH_HOME_RIG_DEF}
              pose="center"
              side={hay.facingFlip > 0 ? "right" : "left"}
              facingOverride={hay.facingFlip}
              x={hay.x}
              y={hay.y}
              scale={hay.scale}
              animate={false}
              idPrefix={`${idPrefix}-haymitch`}
              frameOverride={{
                ...NEUTRAL_CUTOUT_FRAME,
                bodyTiltDeg: hay.bodyTiltDeg,
                rightArmAngleDelta: hay.rightArmAngleDelta,
                leftArmAngleDelta: hay.leftArmAngleDelta,
                leftFootX: hay.leftFootX,
                rightFootX: hay.rightFootX,
                leftFootY: hay.leftFootY,
                rightFootY: hay.rightFootY,
                mouthShape: frame.haymitchStage === "exit" ? "wide" : "closed",
                eyeState: frame.haymitchBlinkClosed ? "blink" : "calm",
              }}
            />

            {hay.satchelOnShoulder && (
              <g transform={`translate(${hay.x}, ${hay.y}) scale(${hay.scale})`} pointerEvents="none">
                <path
                  d="M-12,-48 Q0,-34 10,-20"
                  fill="none"
                  stroke="#4B2E17"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                />
                <path
                  d="M-12,-48 Q0,-34 10,-20"
                  fill="none"
                  stroke="#825634"
                  strokeWidth="1.0"
                  strokeLinecap="round"
                  opacity="0.65"
                />
              </g>
            )}
          </g>
        </g>
      )}

      {/* Hattie Meeny — stands behind workbench deck; face, shoulders, apron bib & BOTH arms stay crisp & above benchY */}
      {showCastAndSatchel && (
        <g style={silStyle}>
          <ellipse cx={HATTIE_BASE_X} cy="336" rx="28" ry="5.5" fill="#0B0705" opacity="0.52" />
          <CharacterRig
            characterId="beetee"
            definitionOverride={HATTIE_MEENY_RIG_DEF}
            pose="center"
            side="right"
            facingOverride={hattie.facingFlip}
            x={hattie.x}
            y={hattie.y}
            scale={hattie.scale}
            animate={false}
            idPrefix={`${idPrefix}-hattie`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              bodyTiltDeg: hattie.bodyTiltDeg,
              rightArmAngleDelta: hattie.rightArmAngleDelta,
              leftArmAngleDelta: hattie.leftArmAngleDelta,
              mouthShape: frame.malletStrike > 0.72 ? "wide" : "closed",
              eyeState: frame.hattieBlinkClosed ? "blink" : "calm",
            }}
          />
          <g
            transform={`translate(${hattie.x}, ${hattie.y}) rotate(${hattie.bodyTiltDeg}) scale(${HATTIE_SCALE})`}
            pointerEvents="none"
          >
            <path
              d="M-11.2,-47 L11.2,-47 L12.8,-22 L-12.8,-22 Z"
              fill="#5E3B26"
              stroke="#29170D"
              strokeWidth="0.95"
            />
            <path
              d="M-12.8,-22 L12.8,-22 L15.4,-6 Q0,-2 -15.4,-6 Z"
              fill="#523220"
              stroke="#26150B"
              strokeWidth="0.95"
            />
            <ellipse cx="-3.5" cy="-16" rx="5.2" ry="3.2" fill="#3B2316" opacity="0.52" />
            <line x1="-11.8" y1="-22.5" x2="11.8" y2="-22.5" stroke="#2B190E" strokeWidth="1.8" />
          </g>
        </g>
      )}

      {/* True 2.5D Scarred Timber Workbench (ends cleanly at x=394 so Haymitch's legs stay 100% unoccluded) */}
      <g>
        {/* Ground shadow beneath workbench */}
        <polygon points="216,356 394,356 408,346 226,346" fill="#090605" opacity="0.54" />

        {/* Back shaded legs & lower utility shelf */}
        <rect x="234" y={benchY + 2} width="11" height="44" fill="#1D120C" stroke="#0F0906" strokeWidth="1" />
        <rect x="376" y={benchY + 2} width="11" height="44" fill="#1D120C" stroke="#0F0906" strokeWidth="1" />
        <polygon
          points={`234,${benchY + 30} 388,${benchY + 30} 394,${benchY + 24} 240,${benchY + 24}`}
          fill="#2A1B12"
          stroke="#120B08"
          strokeWidth="0.9"
        />
        {/* Outer-tucked spare jugs under bench (never overlapping Hattie center!) */}
        <g transform={`translate(248, ${benchY + 29})`}>
          <MoonshineJugProp idPrefix={`${idPrefix}-sub1`} tint="green" fillLevel={0.42} corked={false} scale={0.54} />
        </g>
        <g transform={`translate(362, ${benchY + 29})`}>
          <MoonshineJugProp idPrefix={`${idPrefix}-sub2`} tint="clear" fillLevel={0.28} corked={false} scale={0.54} />
        </g>

        {/* Heavy front timber legs + right shaded return facet */}
        <rect x="224" y={benchY + 9} width="13" height="39" fill="#322016" stroke="#120B07" strokeWidth="1.2" />
        <rect x="381" y={benchY + 9} width="13" height="39" fill="#322016" stroke="#120B07" strokeWidth="1.2" />
        <polygon
          points={`394,${benchY + 9} 400,${benchY + 3} 400,${benchY + 42} 394,${benchY + 48}`}
          fill="#1B110C"
          stroke="#0F0906"
          strokeWidth="0.9"
        />

        {/* 2.5D Workbench deck: lit top plank + front fascia + right shaded return edge */}
        <polygon
          points={`232,${benchY - 12} 386,${benchY - 12} 394,${benchY} 222,${benchY}`}
          fill="#63432E"
          stroke="#190F0A"
          strokeWidth="1.2"
        />
        <line x1="227" y1={benchY - 6} x2="390" y2={benchY - 6} stroke="#362216" strokeWidth="0.95" opacity="0.72" />
        <line x1="258" y1={benchY - 9} x2="296" y2={benchY - 3} stroke="#422A1B" strokeWidth="0.8" opacity="0.55" />
        <line x1="336" y1={benchY - 8} x2="372" y2={benchY - 3} stroke="#855D40" strokeWidth="0.8" opacity="0.5" />
        <rect x="222" y={benchY} width="172" height="10" fill="#3B2619" stroke="#140D09" strokeWidth="1.2" />
        <polygon
          points={`394,${benchY} 401,${benchY - 7} 401,${benchY + 3} 394,${benchY + 10}`}
          fill="#21150E"
          stroke="#120B07"
          strokeWidth="1"
        />

        {/* Scattered loose corks on benchtop */}
        <g transform={`translate(294, ${benchY - 3}) rotate(68)`}>
          <polygon points="-2.6,0 2.6,0 2.1,5.2 -2.1,5.2" fill="#C4945C" stroke="#3B2410" strokeWidth="0.6" />
        </g>
        <g transform={`translate(309, ${benchY - 2}) rotate(-42)`}>
          <polygon points="-2.4,0 2.4,0 2,4.8 -2,4.8" fill="#B5844E" stroke="#3B2410" strokeWidth="0.6" />
        </g>

        {/* Spare corked glass jug */}
        <g transform={`translate(${SHOT13_SPARE_JUG_POS.x}, ${SHOT13_SPARE_JUG_POS.y - 2})`}>
          <MoonshineJugProp
            idPrefix={`${idPrefix}-spare`}
            tint="green"
            fillLevel={0.86}
            corked
            scale={0.94}
            labelText="D12"
          />
        </g>

        {/* Hero moonshine jug being actively corked by Hattie */}
        <g transform={`translate(${SHOT13_HERO_JUG_POS.x}, ${SHOT13_HERO_JUG_POS.y - 2})`}>
          <MoonshineJugProp
            idPrefix={`${idPrefix}-hero`}
            tint="clear"
            fillLevel={0.90}
            corked
            corkDropPx={frame.corkSeatDepth * 4.2}
            scale={1.04}
            clinkGlow={frame.corkImpactBurst}
            labelText="HM"
          />
        </g>

        {/* Heavy burlap satchel seated flush on top of the workbench deck until slung */}
        {showCastAndSatchel && !hay.satchelOnShoulder && (
          <g transform={`translate(${hay.satchelPos.x}, ${hay.satchelPos.y})`}>
            <BurlapLiquorSatchelProp
              idPrefix={`${idPrefix}-sat-bn`}
              scale={hay.satchelScale * 0.86}
              rotateDeg={hay.satchelRotDeg}
              showStrap
              clinkGlow={frame.clinkPulse}
            />
          </g>
        )}
      </g>

      {/* OVER-BENCH HERO ACTION LAYER: Hattie's cork mallet + gripping hand + impact burst always visible! */}
      {showCastAndSatchel && (
        <g style={silStyle} pointerEvents="none">
          <g transform={`translate(${hattie.malletHand.x}, ${hattie.malletHand.y})`}>
            <CorkMalletProp
              idPrefix={`${idPrefix}-mallet`}
              scale={0.98}
              rotateDeg={hattie.malletAngleDeg}
            />
            <ellipse cx="0" cy="0" rx="4.6" ry="3.6" fill="#D4A37C" />
          </g>

          {frame.corkImpactBurst > 0.08 && (
            <g transform={`translate(${hattie.corkTop.x}, ${hattie.corkTop.y})`} opacity={frame.corkImpactBurst}>
              <ellipse
                cx="0"
                cy="0"
                rx={8 + (1 - frame.corkImpactBurst) * 14}
                ry={2.8 + (1 - frame.corkImpactBurst) * 4}
                fill="none"
                stroke="#FFF4C2"
                strokeWidth="1.6"
              />
              <line x1="-12" y1="-6" x2="-19" y2="-11" stroke="#FFE394" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="12" y1="-6" x2="19" y2="-11" stroke="#FFE394" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="0" y1="-10" x2="0" y2="-18" stroke="#FFF8DE" strokeWidth="1.5" strokeLinecap="round" />
            </g>
          )}
        </g>
      )}

      {/* Foreground depth framing: close-lens glass jug necks (bottom-left) & mossy steps/weeds (bottom-right) */}
      <g pointerEvents="none">
        <g transform="translate(86, 392)" opacity="0.86">
          <g transform="translate(-26, 2) rotate(-8)">
            <MoonshineJugProp idPrefix={`${idPrefix}-fg1`} tint="green" scale={1.42} fillLevel={0.76} />
          </g>
          <g transform="translate(18, 8) rotate(5)">
            <MoonshineJugProp idPrefix={`${idPrefix}-fg2`} tint="clear" scale={1.34} fillLevel={0.84} />
          </g>
        </g>

        {showForegroundWeeds && (
          <g transform="translate(598, 344)">
            <MossyStepsAndWeedsProp
              idPrefix={`${idPrefix}-steps`}
              swayDeg={frame.weedSwayDeg}
              scale={1.06}
            />
          </g>
        )}
      </g>
    </g>
  );
};
