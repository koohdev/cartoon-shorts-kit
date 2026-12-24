import React from "react";
import { type ClockMoodPalette } from "../../logic/clockState";
import { CIRCLE_PEDESTALS } from "../clock/ClockTributePov";
import {
  CharacterRig,
  NEUTRAL_CUTOUT_FRAME,
  type CutoutFrameState,
  type TributeCharacterId,
} from "../system";

interface CountdownRingSlot {
  pedestalIndex: number;
  characterId: TributeCharacterId;
  scale: number;
  side: "left" | "right";
  facing: 1 | -1;
  role: "anxious" | "diver" | "career" | "alert";
  phase: number;
}

// All 10 neighboring tributes aligned dead-center on CIRCLE_PEDESTALS (sorted back-to-front by y)
const COUNTDOWN_RING_SLOTS: CountdownRingSlot[] = [
  // Far rear arc (across the lagoon beyond the Cornucopia)
  { pedestalIndex: 1, characterId: "wiress", scale: 0.3, side: "left", facing: 1, role: "alert", phase: 1 },
  { pedestalIndex: 2, characterId: "beetee", scale: 0.3, side: "right", facing: -1, role: "alert", phase: 4 },
  { pedestalIndex: 0, characterId: "gloss", scale: 0.35, side: "left", facing: 1, role: "career", phase: 2 },
  { pedestalIndex: 3, characterId: "cashmere", scale: 0.35, side: "right", facing: -1, role: "career", phase: 5 },
  // Mid-ring flanking pedestals curving toward Katniss
  { pedestalIndex: 4, characterId: "brutus", scale: 0.42, side: "left", facing: 1, role: "career", phase: 0 },
  { pedestalIndex: 5, characterId: "enobaria", scale: 0.42, side: "right", facing: -1, role: "career", phase: 3 },
  { pedestalIndex: 6, characterId: "mags", scale: 0.48, side: "left", facing: 1, role: "alert", phase: 2 },
  { pedestalIndex: 7, characterId: "johanna", scale: 0.48, side: "right", facing: -1, role: "career", phase: 1 },
];

function buildRingTributeFrame(
  slot: CountdownRingSlot,
  step: number,
  isGong: boolean
): CutoutFrameState {
  const pulse = (step + slot.phase) % 4;
  const isFinalSeconds = step >= 16 && !isGong;

  if (isGong) {
    if (slot.role === "career") {
      return {
        ...NEUTRAL_CUTOUT_FRAME,
        tick: step,
        facingFlip: slot.facing,
        bodyTiltDeg: slot.facing * 14,
        bodyBounceY: -7,
        eyeState: "angry",
        mouthShape: "open",
        rightArmAngleDelta: slot.facing * -42,
        leftArmAngleDelta: slot.facing * 32,
      };
    }
    return {
      ...NEUTRAL_CUTOUT_FRAME,
      tick: step,
      facingFlip: slot.facing,
      bodyTiltDeg: slot.facing * 8,
      bodyBounceY: -4,
      eyeState: "wide",
      mouthShape: "open",
      rightArmAngleDelta: slot.facing * -24,
    };
  }

  return {
    ...NEUTRAL_CUTOUT_FRAME,
    tick: step,
    facingFlip: slot.facing,
    bodyTiltDeg: isFinalSeconds ? slot.facing * 7 : pulse === 0 ? -2 : 2,
    bodyBounceY: isFinalSeconds ? 2 : 0,
    eyeState: slot.role === "career" ? "angry" : "wide",
    mouthShape: isFinalSeconds && pulse === 1 ? "small" : "closed",
    rightArmAngleDelta: isFinalSeconds ? slot.facing * -18 : 0,
  };
}

interface KatnissCountdownProps {
  idPrefix: string;
  mood: ClockMoodPalette;
  katnissVariant: string;
  tick: number;
  animate: boolean;
  silhouetteMode: boolean;
}

/**
 * Act 2 — 60-Second Pedestal Countdown (Katniss POV on the Saltwater Circle):
 * - Katniss stands on her foreground metal disc surrounded by saltwater, looking down the basalt spoke at the Cornucopia.
 * - All 10 neighboring tributes occupy the circular launch pedestals curving around the lagoon:
 *   Peeta stranded on her left, Finnick coiled on her right, Mags & Johanna mid-ring, Careers & District 3 further out.
 * - Crisp Capitol Countdown ticks from 10 down to 1 -> GONG!
 */
export const KatnissCountdownAct: React.FC<KatnissCountdownProps> = ({
  idPrefix,
  mood,
  katnissVariant,
  tick,
  animate,
  silhouetteMode,
}) => {
  const step = Math.min(25, Math.max(0, tick % 26));
  // Countdown display from 10 down to 1 over ticks 0..21, then GONG flash on 22..25
  const secondsLeft = Math.max(0, 10 - Math.floor(step / 2.2));
  const isGong = step >= 22;

  // Katniss looking anxiously left toward stranded Peeta, then locking forward in a dive crouch for the gong!
  const katnissFrame: CutoutFrameState = isGong
    ? {
        ...NEUTRAL_CUTOUT_FRAME,
        tick: step,
        facingFlip: 1,
        bodyTiltDeg: 14,
        bodyBounceY: -8,
        bodySquashX: 1.08,
        bodySquashY: 0.92,
        eyeState: "angry",
        mouthShape: "open",
        rightArmAngleDelta: -42,
        leftArmAngleDelta: 38,
      }
    : {
        ...NEUTRAL_CUTOUT_FRAME,
        tick: step,
        facingFlip: step >= 6 && step <= 13 ? -1 : 1,
        bodyTiltDeg: step >= 18 ? 10 : 2,
        bodyBounceY: step >= 18 ? 3 : 0,
        headTiltDeg: step >= 6 && step <= 13 ? -4 : 2,
        eyeState: step >= 18 ? "angry" : "wide",
        mouthShape: step === 8 || step === 9 ? "ooh" : "closed",
        rightArmAngleDelta: step >= 18 ? 28 : 0,
        leftArmAngleDelta: step >= 18 ? -24 : 0,
      };

  const peetaPed = CIRCLE_PEDESTALS[8];
  const finnickPed = CIRCLE_PEDESTALS[9];

  const peetaFrame: CutoutFrameState = {
    ...NEUTRAL_CUTOUT_FRAME,
    tick: step,
    facingFlip: 1,
    bodyTiltDeg: step % 4 === 0 ? -3 : 3,
    eyeState: "wide",
    mouthShape: step % 6 === 2 ? "open" : "closed",
    armPose: step % 6 === 2 ? "raised" : "down",
    handSwap: "open",
  };

  const finnickFrame: CutoutFrameState = {
    ...NEUTRAL_CUTOUT_FRAME,
    tick: step,
    facingFlip: -1,
    bodyTiltDeg: isGong ? -16 : step >= 16 ? -9 : -2,
    bodyBounceY: isGong ? -9 : 0,
    eyeState: "angry",
    rightArmAngleDelta: isGong ? -56 : -18,
  };

  return (
    <g>
      {/* Far rear & mid-ring tributes standing squarely on every circular launch pedestal */}
      {COUNTDOWN_RING_SLOTS.map((slot) => {
        const ped = CIRCLE_PEDESTALS[slot.pedestalIndex];
        const frame = buildRingTributeFrame(slot, step, isGong);
        return (
          <CharacterRig
            key={slot.characterId}
            characterId={slot.characterId}
            variantId="arena"
            pose="wave"
            animAction="idle"
            heldProp="none"
            side={slot.side}
            x={ped.x}
            y={ped.y}
            scale={slot.scale}
            animate={animate}
            silhouetteMode={silhouetteMode}
            idPrefix={`${idPrefix}-cd-${slot.characterId}`}
            frameOverride={frame}
            propOverride="none"
            facingOverride={slot.facing}
          />
        );
      })}

      {/* Near-neighbor pedestals: Peeta stranded on left, Finnick coiled on right */}
      <CharacterRig
        characterId="peeta"
        variantId="arena"
        pose="wave"
        animAction="idle"
        heldProp="none"
        side="left"
        x={peetaPed.x}
        y={peetaPed.y}
        scale={0.68}
        animate={animate}
        silhouetteMode={silhouetteMode}
        idPrefix={`${idPrefix}-cd-peeta`}
        frameOverride={peetaFrame}
        propOverride="none"
        facingOverride={1}
      />
      <CharacterRig
        characterId="finnick"
        variantId="arena"
        pose="wave"
        animAction="idle"
        heldProp="none"
        side="right"
        x={finnickPed.x}
        y={finnickPed.y}
        scale={0.68}
        animate={animate}
        silhouetteMode={silhouetteMode}
        idPrefix={`${idPrefix}-cd-finnick`}
        frameOverride={finnickFrame}
        propOverride="none"
        facingOverride={-1}
      />

      {/* Hero Foreground Katniss standing on her raised circular metal launch pedestal! */}
      <CharacterRig
        characterId="katniss"
        variantId={katnissVariant}
        pose="wave"
        animAction="idle"
        heldProp="none"
        side="left"
        x={343}
        y={368}
        scale={0.94}
        animate={animate}
        silhouetteMode={silhouetteMode}
        idPrefix={`${idPrefix}-cd-katniss`}
        frameOverride={katnissFrame}
        propOverride="none"
        facingOverride={katnissFrame.facingFlip}
      />

      {/* Diegetic Capitol Sky Countdown Readout & Gong Ring */}
      <g transform="translate(343, 56)" pointerEvents="none">
        <ellipse
          cx="0"
          cy="0"
          rx={isGong ? 68 : 42}
          ry={isGong ? 28 : 22}
          fill="#0D121F"
          fillOpacity="0.62"
          stroke={isGong ? "#FFE066" : mood.cornRim}
          strokeWidth={isGong ? 2.4 : 1.4}
        />
        {isGong && (
          <ellipse
            cx="0"
            cy="0"
            rx={86 + (step - 22) * 14}
            ry={34 + (step - 22) * 6}
            fill="none"
            stroke="#FFE68A"
            strokeWidth="2.2"
            opacity={Math.max(0, 0.85 - (step - 22) * 0.25)}
          />
        )}
        <text
          x="0"
          y={isGong ? 7 : 8}
          textAnchor="middle"
          fill={isGong ? "#FFE47A" : secondsLeft <= 3 ? "#FF7B6B" : "#FAF5E6"}
          fontSize={isGong ? "21" : "24"}
          fontWeight="800"
          fontFamily="'JetBrains Mono', monospace"
          letterSpacing="2"
        >
          {isGong ? "GONG!" : `0:${String(secondsLeft).padStart(2, "0")}`}
        </text>
      </g>
    </g>
  );
};

interface KatnissSwimActProps {
  idPrefix: string;
  mood: ClockMoodPalette;
  katnissVariant: string;
  tick: number;
  animate: boolean;
  silhouetteMode: boolean;
}

/**
 * Act 3 — The Saltwater Swim & Dash into the Cornucopia:
 * - Katniss cuts through the turquoise saltwater with surging white surf wakes (ticks 0..10),
 *   climbs onto the dark wet basalt spoke (ticks 11..15), and sprints empty-handed straight
 *   into the open jaws of the brutalist Cornucopia (ticks 16..23) while Finnick & Careers converge!
 */
export const KatnissSwimAct: React.FC<KatnissSwimActProps> = ({
  idPrefix,
  mood,
  katnissVariant,
  tick,
  animate,
  silhouetteMode,
}) => {
  const step = Math.min(23, Math.max(0, tick % 24));
  const isSwimming = step < 11;
  const progress = step / 23;

  // Katniss advances from foreground lagoon water up onto the spoke toward the Cornucopia jaws
  const kx = Math.round(318 + Math.sin(step * 0.7) * (isSwimming ? 6 : 2) + progress * 26);
  const ky = Math.round(366 - progress * 58);
  const kScale = Number((0.92 - progress * 0.26).toFixed(2));

  const s = step % 4;
  const katnissFrame: CutoutFrameState = isSwimming
    ? {
        ...NEUTRAL_CUTOUT_FRAME,
        tick: step,
        facingFlip: 1,
        bodyTiltDeg: s === 0 ? 18 : s === 2 ? 12 : 15,
        bodyBounceY: s === 0 || s === 2 ? -3 : 2,
        headTiltDeg: -6,
        eyeState: "angry",
        mouthShape: s === 1 ? "open" : "closed",
        rightArmAngleDelta: s === 0 ? -115 : s === 2 ? 25 : -45,
        leftArmAngleDelta: s === 2 ? -105 : s === 0 ? 25 : -35,
        handSwap: "open",
      }
    : {
        ...NEUTRAL_CUTOUT_FRAME,
        tick: step,
        facingFlip: 1,
        bodyTiltDeg: s === 0 ? 10 : s === 2 ? -5 : 4,
        bodyBounceY: s === 0 || s === 2 ? -7 : 0,
        leftFootX: s === 0 ? -5 : 4,
        rightFootX: s === 2 ? 5 : -4,
        eyeState: "angry",
        mouthShape: "open",
        rightArmAngleDelta: s === 0 ? -42 : 34,
        leftArmAngleDelta: s === 0 ? 34 : -42,
      };

  // Finnick swimming fast on the right flank toward the Cornucopia, Gloss & Brutus racing from the left
  const finnickX = Math.round(524 - progress * 102);
  const finnickY = Math.round(344 - progress * 34);
  const brutusX = Math.round(146 + progress * 88);
  const brutusY = Math.round(332 - progress * 24);

  return (
    <g>
      {/* Distant converging tributes racing up the flanking basalt spokes */}
      <CharacterRig
        characterId="brutus"
        variantId="arena"
        pose="wave"
        animAction="march"
        heldProp="none"
        side="left"
        x={brutusX}
        y={brutusY}
        scale={0.56}
        animate={animate}
        silhouetteMode={silhouetteMode}
        idPrefix={`${idPrefix}-sw-brutus`}
        propOverride="none"
      />
      <CharacterRig
        characterId="finnick"
        variantId="arena"
        pose="wave"
        animAction="stroll"
        heldProp="none"
        side="right"
        x={finnickX}
        y={finnickY}
        scale={0.6}
        animate={animate}
        silhouetteMode={silhouetteMode}
        idPrefix={`${idPrefix}-sw-finnick`}
        propOverride="none"
      />

      {/* Katniss slicing through the saltwater surf, then sprinting empty-handed up the spoke */}
      <CharacterRig
        characterId="katniss"
        variantId={katnissVariant}
        pose="wave"
        animAction="idle"
        heldProp="none"
        side="left"
        x={kx}
        y={ky}
        scale={kScale}
        animate={animate}
        silhouetteMode={silhouetteMode}
        idPrefix={`${idPrefix}-sw-katniss`}
        frameOverride={katnissFrame}
        propOverride="none"
        facingOverride={1}
      />

      {/* Dynamic Saltwater Splash Wakes & White Surf Foam around Katniss & Finnick while swimming */}
      {isSwimming && (
        <g pointerEvents="none" transform={`translate(${kx}, ${ky - 6})`}>
          <ellipse cx="0" cy="4" rx={42 + s * 4} ry="11" fill={mood.lagoonShallow} opacity="0.58" />
          <path
            d={`M${-44 - s * 3},2 Q-22,-10 0,3 Q22,-10 ${44 + s * 3},2`}
            fill="none"
            stroke={mood.foam}
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.88"
          />
          <circle cx={-28 - s * 4} cy={-6 - s * 2} r="3.4" fill="#FFFFFF" opacity="0.82" />
          <circle cx={30 + s * 3} cy={-8 - (3 - s) * 2} r="2.8" fill="#FFFFFF" opacity="0.8" />
          <circle cx={-12} cy={-12 - s} r="2.2" fill="#FFFFFF" opacity="0.75" />
        </g>
      )}
    </g>
  );
};
