import React from "react";
import {
  CharacterRig,
  CombatClashOverlay,
  NEUTRAL_CUTOUT_FRAME,
  type CutoutFrameState,
} from "../system";
import { buildPostStyleFrame, buildSprintFrame } from "../clock/roomStyleFrames";

interface KatnissBangleActProps {
  idPrefix: string;
  katnissVariant: string;
  tick: number;
  animate: boolean;
  silhouetteMode: boolean;
}

/**
 * Act 4 — Inside the Cornucopia Room: Grabbing the Bow & Finnick's Gold Bangle:
 * - Ticks 0..7: Katniss bursts into the chamber empty-handed, sprints to the bow & quiver, and grabs them!
 * - Ticks 8..16: Spins around with bow at full draw facing Finnick Odair with his golden trident!
 * - Ticks 17..25: Finnick raises his wrist flashing Haymitch's solid-gold flame-patterned bangle (gleaming callout!).
 * - Ticks 26..33: Katniss lowers her bow & ducks as Finnick hurls his golden trident past her at an ambushing tribute!
 */
export const KatnissBangleAct: React.FC<KatnissBangleActProps> = ({
  idPrefix,
  katnissVariant,
  tick,
  animate,
  silhouetteMode,
}) => {
  const step = Math.min(33, Math.max(0, tick % 34));
  const hasBow = step >= 7;
  const isStandoff = step >= 8 && step < 17;
  const isBangleReveal = step >= 17 && step < 26;
  const isTridentThrow = step >= 26;

  // Katniss position: runs from center doorway (330, 326) -> bow spot (216, 356) -> stance (242, 358)
  let kx = 242;
  let ky = 358;
  let kFacing: 1 | -1 = 1;
  let kFrame: CutoutFrameState = NEUTRAL_CUTOUT_FRAME;

  if (step < 6) {
    const p = (step + 1) / 6;
    kx = Math.round(330 + (216 - 330) * p);
    ky = Math.round(326 + (356 - 326) * p);
    kFacing = -1;
    kFrame = buildSprintFrame(step, -1, true);
  } else if (step < 8) {
    kx = 216;
    ky = 356;
    kFacing = step === 6 ? -1 : 1;
    kFrame = {
      ...NEUTRAL_CUTOUT_FRAME,
      tick: step,
      facingFlip: kFacing,
      bodyTiltDeg: step === 6 ? 16 : -4,
      bodyBounceY: step === 6 ? 4 : -4,
      eyeState: "wide",
      rightArmAngleDelta: step === 6 ? 42 : -68,
    };
  } else if (isStandoff) {
    // Full draw aimed straight at Finnick!
    kx = 246;
    ky = 358;
    kFacing = 1;
    kFrame = {
      ...NEUTRAL_CUTOUT_FRAME,
      tick: step,
      facingFlip: 1,
      bodyTiltDeg: -3,
      eyeState: "angry",
      mouthShape: "closed",
      rightArmAngleDelta: -48,
      leftArmAngleDelta: 24,
      weaponAngleOffset: 0,
    };
  } else if (isBangleReveal) {
    // Recognition shock — lowers bow slightly as she recognizes Haymitch's flame bangle!
    kx = 246;
    ky = 358;
    kFacing = 1;
    kFrame = {
      ...NEUTRAL_CUTOUT_FRAME,
      tick: step,
      facingFlip: 1,
      bodyTiltDeg: -1,
      headTiltDeg: -4,
      eyeState: "wide",
      mouthShape: step >= 19 && step <= 23 ? "ooh" : "small",
      rightArmAngleDelta: -24,
      leftArmAngleDelta: 10,
      weaponAngleOffset: 12,
    };
  } else {
    // "Duck!" — Katniss drops low as Finnick's golden trident zips overhead!
    kx = 248;
    ky = 362;
    kFacing = 1;
    kFrame = {
      ...NEUTRAL_CUTOUT_FRAME,
      tick: step,
      facingFlip: 1,
      bodyTiltDeg: 14,
      bodyBounceY: 7,
      bodySquashX: 1.1,
      bodySquashY: 0.88,
      eyeState: "wide",
      mouthShape: "ooh",
      rightArmAngleDelta: -18,
    };
  }

  // Finnick enters from right doorway -> confronts Katniss -> raises wrist showing gold bangle -> hurls trident!
  const fx = step < 8 ? Math.round(470 - (step / 8) * 62) : 408;
  const fy = 358;
  const finnickFrame: CutoutFrameState =
    step < 8
      ? buildSprintFrame(step, -1, true)
      : isStandoff
        ? {
            ...NEUTRAL_CUTOUT_FRAME,
            tick: step,
            facingFlip: -1,
            bodyTiltDeg: 3,
            eyeState: "angry",
            mouthShape: "small",
            rightArmAngleDelta: -58,
            weaponAngleOffset: -16,
          }
        : isBangleReveal
          ? {
              ...NEUTRAL_CUTOUT_FRAME,
              tick: step,
              facingFlip: -1,
              bodyTiltDeg: -2,
              headTiltDeg: 3,
              eyeState: "neutral",
              mouthShape: step % 3 === 0 ? "open" : "small",
              // Raises left wrist prominently forward to flash Haymitch's gold flame bangle!
              leftArmAngleDelta: -76,
              rightArmAngleDelta: -24,
              handSwap: "open",
            }
          : {
              ...NEUTRAL_CUTOUT_FRAME,
              tick: step,
              facingFlip: -1,
              bodyTiltDeg: 15,
              bodyBounceY: -6,
              eyeState: "angry",
              mouthShape: "wide",
              rightArmAngleDelta: -104,
              weaponAngleOffset: 38,
              combatVfx: step === 27 || step === 28 ? "slash" : "none",
              vfxIntensity: 0.9,
            };

  const tridentFlightProgress = isTridentThrow ? Math.min(1, (step - 26) / 6) : 0;
  const thrownTridentX = Math.round(374 - tridentFlightProgress * 238);

  return (
    <g>
      {/* Resting Recurve Bow & Quiver Pickup on the Floor until Katniss grabs it at tick 7 */}
      {!hasBow && (
        <g transform="translate(216, 356)" pointerEvents="none">
          <ellipse cx="0" cy="4" rx="18" ry="4.5" fill="#06080D" opacity="0.6" />
          <ellipse
            cx="0"
            cy="1"
            rx="16"
            ry="6"
            fill="#FFE696"
            opacity="0.28"
            className={animate ? "anim-glow" : undefined}
          />
          <g transform="rotate(-18)">
            <path d="M-14,-4 Q0,-14 14,-4" fill="none" stroke="#1E2430" strokeWidth="3" strokeLinecap="round" />
            <line x1="-13" y1="-4" x2="13" y2="-4" stroke="#F5F2E8" strokeWidth="1" />
            <line x1="-10" y1="2" x2="14" y2="2" stroke="#D9C398" strokeWidth="1.6" />
            <polygon points="18,2 12,0 13,2 12,4" fill="#EEF4FF" />
          </g>
        </g>
      )}
      {step === 6 || step === 7 ? (
        <g transform="translate(216, 344)" pointerEvents="none">
          <polygon
            points="0,-16 3,-3 16,0 3,3 0,16 -3,3 -16,0 -3,-3"
            fill="#FFF8D1"
            stroke="#F5B83D"
            strokeWidth="0.9"
          />
        </g>
      ) : null}

      {/* Distant stalking ambush silhouette behind Katniss during Finnick's "Duck!" throw */}
      {step >= 22 && (
        <CharacterRig
          characterId="gloss"
          variantId="arena"
          pose="wave"
          animAction="idle"
          heldProp="gladius"
          side="left"
          x={142}
          y={346}
          scale={0.62}
          animate={animate}
          silhouetteMode={silhouetteMode}
          idPrefix={`${idPrefix}-bg-ambush`}
          frameOverride={
            isTridentThrow && step >= 29
              ? {
                  ...NEUTRAL_CUTOUT_FRAME,
                  tick: step,
                  facingFlip: 1,
                  bodyTiltDeg: -18,
                  bodyBounceY: -7,
                  eyeState: "wide",
                  mouthShape: "ooh",
                  combatVfx: "hit",
                  vfxIntensity: 1,
                }
              : buildSprintFrame(step, 1, true)
          }
          propOverride="gladius"
          facingOverride={1}
        />
      )}

      {/* Katniss Everdeen (POV Hero) */}
      <CharacterRig
        characterId="katniss"
        variantId={katnissVariant}
        pose="wave"
        animAction="idle"
        heldProp={hasBow ? "bow" : "none"}
        side="left"
        x={kx}
        y={ky}
        scale={0.86}
        animate={animate}
        silhouetteMode={silhouetteMode}
        idPrefix={`${idPrefix}-bg-katniss`}
        frameOverride={kFrame}
        propOverride={hasBow ? "bow" : "none"}
        facingOverride={kFacing}
      />

      {/* Finnick Odair (holds trident until he hurls it at tick 27!) */}
      <CharacterRig
        characterId="finnick"
        variantId="arena"
        pose="wave"
        animAction="idle"
        heldProp={step >= 27 ? "none" : "trident"}
        side="right"
        x={fx}
        y={fy}
        scale={0.86}
        animate={animate}
        silhouetteMode={silhouetteMode}
        idPrefix={`${idPrefix}-bg-finnick`}
        frameOverride={finnickFrame}
        propOverride={step >= 27 ? "none" : "trident"}
        facingOverride={-1}
      />

      {/* ICONIC MOMENT: Gleaming Gold Flame-Patterned Haymitch Bangle Callout Medallion */}
      {isBangleReveal && (
        <g transform="translate(343, 212)" pointerEvents="none">
          <circle
            cx="0"
            cy="0"
            r="46"
            fill="#FFE280"
            opacity="0.22"
            className={animate ? "anim-glow" : undefined}
          />
          <circle cx="0" cy="0" r="34" fill="#141824" fillOpacity="0.88" stroke="#F5C84C" strokeWidth="2.4" />
          {/* Solid Gold Flame-Etched Bangle */}
          <ellipse
            cx="0"
            cy="2"
            rx="20"
            ry="12"
            fill="none"
            stroke="#D99B26"
            strokeWidth="8"
          />
          <ellipse
            cx="0"
            cy="0"
            rx="20"
            ry="11"
            fill="none"
            stroke="#FFE584"
            strokeWidth="3.4"
          />
          {/* Engraved Mockingjay Flame Motifs */}
          <path
            d="M-12,4 Q-8,-4 -4,4 Q0,-5 4,4 Q8,-4 12,4"
            fill="none"
            stroke="#9C5614"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Gleaming 4-point star glint */}
          <polygon
            points="16,-14 18,-8 24,-6 18,-4 16,2 14,-4 8,-6 14,-8"
            fill="#FFFDF0"
          />
          <text
            x="0"
            y="48"
            textAnchor="middle"
            fill="#FFE58F"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            letterSpacing="0.8"
          >
            HAYMITCH&apos;S GOLD BANGLE
          </text>
        </g>
      )}

      {/* Flying Golden Trident zipping straight over ducking Katniss! */}
      {isTridentThrow && step >= 27 && (
        <g transform={`translate(${thrownTridentX}, 314)`} pointerEvents="none">
          <line x1="26" y1="0" x2="72" y2="0" stroke="#FFE484" strokeWidth="2.2" opacity="0.68" />
          <rect x="-18" y="-1.6" width="44" height="3.2" rx="1.2" fill="#B5893C" />
          <path d="M-18,-7 Q-23,-7 -23,0 Q-23,7 -18,7" fill="none" stroke="#F0C85E" strokeWidth="2.4" />
          <polygon points="-32,0 -22,-3 -22,3" fill="#FFF2A8" />
          <polygon points="-28,-7 -20,-9 -20,-5" fill="#F2CB6B" />
          <polygon points="-28,7 -20,5 -20,9" fill="#F2CB6B" />
        </g>
      )}
    </g>
  );
};

interface KatnissBloodbathActProps {
  idPrefix: string;
  katnissVariant: string;
  tick: number;
  animate: boolean;
  silhouetteMode: boolean;
}

/**
 * Act 5 — Holding Off the Careers & Alliance Retreat:
 * - Katniss looses aimed golden arrows from inside the Cornucopia, striking Gloss and driving Brutus back!
 * - Finnick covers stranded Peeta & Mags near the doorway while Beetee & Wiress slip out with their gear!
 * - Johanna, Enobaria & Cashmere clash on the right flank — each with their own signature weapon & animation!
 */
export const KatnissBloodbathAct: React.FC<KatnissBloodbathActProps> = ({
  idPrefix,
  katnissVariant,
  tick,
  animate,
  silhouetteMode,
}) => {
  const step = Math.min(35, Math.max(0, tick % 36));

  const katnissPost = buildPostStyleFrame("bow-volley", step, 1);
  const peetaPost = buildPostStyleFrame("guard-parry", step + 2, 1);
  const finnickPost = buildPostStyleFrame("trident-duel", step, 1);
  const brutusPost = buildPostStyleFrame("spear-sweep", step + 1, -1);
  const glossPost = buildPostStyleFrame("skirmish-recoil", step + 3, -1);
  const cashmerePost = buildPostStyleFrame("knife-volley", step + 1, -1);
  const johannaPost = buildPostStyleFrame("axe-slam", step + 2, -1);
  const beeteePost = buildPostStyleFrame("evade-carry", step, -1);
  const magsPost = buildPostStyleFrame("shelter-hold", step, 1);

  // Flying golden arrow streaks from Katniss's bow toward Gloss & Brutus right after release!
  const arrowCycle = step % 10;
  const showArrow = arrowCycle >= 4 && arrowCycle <= 6;
  const arrowX = 252 + (arrowCycle - 4) * 72;

  return (
    <g>
      {/* Back Tier: Mags sheltering, Beetee retreating with wire spool, Peeta rescued & guarding, Cashmere throwing knives */}
      <CharacterRig
        characterId="mags"
        variantId="arena"
        pose="wave"
        animAction="hold"
        heldProp="fishing-net"
        side="left"
        x={152}
        y={324}
        scale={0.52}
        animate={animate}
        silhouetteMode={silhouetteMode}
        idPrefix={`${idPrefix}-bb-mags`}
        frameOverride={magsPost.frame}
        propOverride="fishing-net"
        facingOverride={magsPost.facing}
      />
      <CharacterRig
        characterId="beetee"
        variantId="arena"
        pose="wave"
        animAction="carry"
        heldProp="wire-spool"
        side="left"
        x={244 + beeteePost.offsetX}
        y={316}
        scale={0.53}
        animate={animate}
        silhouetteMode={silhouetteMode}
        idPrefix={`${idPrefix}-bb-beetee`}
        frameOverride={beeteePost.frame}
        propOverride="wire-spool"
        facingOverride={beeteePost.facing}
      />
      <CharacterRig
        characterId="gloss"
        variantId="arena"
        pose="wave"
        animAction="hit"
        heldProp="gladius"
        side="right"
        x={418 + glossPost.offsetX}
        y={320}
        scale={0.56}
        animate={animate}
        silhouetteMode={silhouetteMode}
        idPrefix={`${idPrefix}-bb-gloss`}
        frameOverride={glossPost.frame}
        propOverride="gladius"
        facingOverride={glossPost.facing}
      />
      <CharacterRig
        characterId="cashmere"
        variantId="arena"
        pose="wave"
        animAction="shoot"
        heldProp="throwing-knives"
        side="right"
        x={504 + cashmerePost.offsetX}
        y={324}
        scale={0.54}
        animate={animate}
        silhouetteMode={silhouetteMode}
        idPrefix={`${idPrefix}-bb-cashmere`}
        frameOverride={cashmerePost.frame}
        propOverride="throwing-knives"
        facingOverride={cashmerePost.facing}
      />

      {/* Front Hero Tier: Katniss (POV Archer) + Peeta + Finnick vs. Brutus & Johanna */}
      <CharacterRig
        characterId="katniss"
        variantId={katnissVariant}
        pose="wave"
        animAction="shoot"
        heldProp="bow"
        side="left"
        x={178 + katnissPost.offsetX}
        y={360}
        scale={0.82}
        animate={animate}
        silhouetteMode={silhouetteMode}
        idPrefix={`${idPrefix}-bb-katniss`}
        frameOverride={katnissPost.frame}
        propOverride="bow"
        facingOverride={1}
      />
      <CharacterRig
        characterId="peeta"
        variantId="arena"
        pose="wave"
        animAction="block"
        heldProp="sword"
        side="left"
        x={258 + peetaPost.offsetX}
        y={358}
        scale={0.72}
        animate={animate}
        silhouetteMode={silhouetteMode}
        idPrefix={`${idPrefix}-bb-peeta`}
        frameOverride={peetaPost.frame}
        propOverride="sword"
        facingOverride={1}
      />
      <CharacterRig
        characterId="finnick"
        variantId="arena"
        pose="wave"
        animAction="duel"
        heldProp="trident"
        side="left"
        x={336 + finnickPost.offsetX}
        y={358}
        scale={0.74}
        animate={animate}
        silhouetteMode={silhouetteMode}
        idPrefix={`${idPrefix}-bb-finnick`}
        frameOverride={finnickPost.frame}
        propOverride="trident"
        facingOverride={1}
      />
      <CharacterRig
        characterId="brutus"
        variantId="arena"
        pose="wave"
        animAction="slash"
        heldProp="spear"
        side="right"
        x={434 + brutusPost.offsetX}
        y={358}
        scale={0.74}
        animate={animate}
        silhouetteMode={silhouetteMode}
        idPrefix={`${idPrefix}-bb-brutus`}
        frameOverride={brutusPost.frame}
        propOverride="spear"
        facingOverride={-1}
      />
      <CharacterRig
        characterId="johanna"
        variantId="arena"
        pose="wave"
        animAction="strike"
        heldProp="axe"
        side="right"
        x={522 + johannaPost.offsetX}
        y={358}
        scale={0.7}
        animate={animate}
        silhouetteMode={silhouetteMode}
        idPrefix={`${idPrefix}-bb-johanna`}
        frameOverride={johannaPost.frame}
        propOverride="axe"
        facingOverride={-1}
      />

      {/* Katniss's Flying Mockingjay Arrow Streak across the Cornucopia! */}
      {showArrow && (
        <g transform={`translate(${arrowX}, 318)`} pointerEvents="none">
          <line x1="-32" y1="0" x2="10" y2="0" stroke="#FFE47A" strokeWidth="2" opacity="0.72" />
          <line x1="-10" y1="0" x2="18" y2="0" stroke="#E8DEC8" strokeWidth="1.8" />
          <polygon points="24,0 14,-3.2 16,0 14,3.2" fill="#FFFFFF" />
          <polygon points="-10,0 -4,-3.2 -2,0 -4,3.2" fill="#E04646" />
        </g>
      )}

      {/* Clash sparks between Finnick's trident and Brutus's Career spear */}
      {animate && finnickPost.frame.combatVfx === "impact" && (
        <CombatClashOverlay x={386} y={322} animate={animate} scale={0.96} />
      )}
    </g>
  );
};
