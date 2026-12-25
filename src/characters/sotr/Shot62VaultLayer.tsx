import React from "react";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { type Shot62FrameState } from "../../logic/sotrShot61To66State";
import { HAYMITCH_ARENA_CLOAK_DEF } from "./sotrShot41To50Cast";
import { BrassFlintStrikerProp, SunflowerBombProp } from "./props/SotrSharedProps";
import { CatwalkGrate25D, SubACageLamp25D } from "./props/Shot61To66Props";

interface Props {
  idPrefix: string;
  frame: Shot62FrameState;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
}

const TANK_RIVETS_Y = [94, 138, 184, 228, 272];
const TANK_RIVETS_X = [416, 442, 468, 494, 520, 546, 572, 598];

/**
 * Shot 62 (06:27 - 06:35): Cavernous true 5-plane perspective Sub-A concrete vault.
 * Haymitch sprints along the wet grated catwalk, straps the golden sunflower charge
 * tightly onto the vibrating pressurized HYDRO-04 steel water tank, and lights the 60s fuse.
 */
export const Shot62VaultLayer: React.FC<Props> = ({
  idPrefix,
  frame,
  layerHero,
  layerSupport,
  layerFx,
  layerBackdrop,
}) => {
  const footSwing = Math.sin(frame.stridePhase);
  const fusePtX = 436 - frame.fuseBurn * 48;
  const fusePtY = 232 + Math.sin(frame.fuseBurn * 12) * 8;
  const showSpark = frame.fuseLit > 0.5 || frame.flintStrike > 0.2;

  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-wall-b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1A222E" />
          <stop offset="60%" stopColor="#141B26" />
          <stop offset="100%" stopColor="#0C1119" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-wall-s`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0D121A" />
          <stop offset="100%" stopColor="#1C2533" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-tank`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#263344" />
          <stop offset="32%" stopColor="#5B708A" />
          <stop offset="62%" stopColor="#324154" />
          <stop offset="100%" stopColor="#141C27" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#121A24" />
          <stop offset="55%" stopColor="#1B2836" />
          <stop offset="100%" stopColor="#0B1017" />
        </linearGradient>
      </defs>

      {layerBackdrop && (
        <g>
          {/* 5-Plane 2.5D Perspective Concrete Vault extended past pan bounds (-160..860) */}
          <rect x="-160" y="-40" width="1020" height="440" fill={`url(#${idPrefix}-wall-b)`} />
          <polygon points="-160,-60 118,52 118,308 -160,420" fill={`url(#${idPrefix}-wall-s)`} stroke="#0B0F16" strokeWidth="1.5" />
          <polygon points="596,52 860,-60 860,420 596,308" fill={`url(#${idPrefix}-wall-s)`} stroke="#0B0F16" strokeWidth="1.5" />
          <polygon points="-160,-60 860,-60 596,52 118,52" fill="#0F151F" stroke="#080B12" strokeWidth="1.4" />
          <polygon points="118,308 596,308 860,420 -160,420" fill={`url(#${idPrefix}-floor)`} stroke="#0A0F16" strokeWidth="1.4" />

          {/* Converging heavy concrete vault ribs & conduits */}
          {[-40, 118, 250, 396, 540, 680].map((rx, i) => (
            <path
              key={i}
              d={`M${rx},308 L${rx},52 Q${rx + 18},18 ${rx + 36},-60`}
              fill="none"
              stroke="#243040"
              strokeWidth={i % 2 === 0 ? "10" : "5"}
              opacity="0.58"
            />
          ))}
          {/* Wet glossy floor puddle reflection under catwalk */}
          <ellipse cx="420" cy="348" rx="190" ry="18" fill="#4BA3C7" opacity="0.14" />
          <ellipse cx="268" cy="356" rx="92" ry="10" fill="#FFD17A" opacity="0.10" />

          {/* Far-left exit steel ladder ascending back toward hatch */}
          <g transform="translate(88, 72)">
            <rect x="0" y="0" width="6" height="236" fill="#3B2E26" stroke="#0F0B0A" strokeWidth="1" />
            <rect x="30" y="0" width="6" height="236" fill="#3B2E26" stroke="#0F0B0A" strokeWidth="1" />
            {Array.from({ length: 10 }).map((_, i) => (
              <rect key={i} x="2" y={18 + i * 22} width="32" height="4" rx="1" fill="#6E5544" stroke="#17110E" strokeWidth="0.7" />
            ))}
          </g>

          {/* Overhead industrial hanging lamps */}
          <g transform="translate(216, 18)">
            <SubACageLamp25D idPrefix={`${idPrefix}-l1`} swingDeg={Math.sin(frame.localTimeSec * 1.4) * 3} glow={0.95} chainLen={38} />
          </g>
          <g transform="translate(494, 14)">
            <SubACageLamp25D idPrefix={`${idPrefix}-l2`} swingDeg={-Math.sin(frame.localTimeSec * 1.6) * 2.5} glow={0.85} chainLen={34} />
          </g>
        </g>
      )}

      {/* Giant Pressurized HYDRO-04 Steel Water Tank (2.5D curved tank with vibrating brass dial) */}
      {layerSupport && (
        <g transform={`translate(${frame.tankVibeX}, 0)`}>
          {/* Heavy concrete mounting saddles */}
          <polygon points="396,314 414,282 464,282 474,314" fill="#232D3B" stroke="#0B0F17" strokeWidth="1.5" />
          <polygon points="546,314 558,282 606,282 622,314" fill="#212936" stroke="#0B0F17" strokeWidth="1.5" />

          {/* Tank dome & cylinder */}
          <path d="M402,94 C402,42 612,42 612,94 Z" fill={`url(#${idPrefix}-tank)`} stroke="#0B0F16" strokeWidth="2.2" />
          <rect x="402" y="92" width="210" height="202" fill={`url(#${idPrefix}-tank)`} stroke="#0B0F16" strokeWidth="2.2" />
          <path d="M402,292 Q507,312 612,292 L612,282 Q507,300 402,282 Z" fill="#182230" stroke="#0B0F16" strokeWidth="1.5" />

          {/* Riveted weld bands */}
          {TANK_RIVETS_Y.map((ry) => (
            <g key={ry}>
              <line x1="402" y1={ry} x2="612" y2={ry} stroke="#131B26" strokeWidth="3.2" />
              <line x1="402" y1={ry - 1.5} x2="612" y2={ry - 1.5} stroke="#8DA4BD" strokeWidth="1" opacity="0.4" />
              {TANK_RIVETS_X.map((rx) => (
                <circle key={`${ry}-${rx}`} cx={rx} cy={ry - 5} r="1.4" fill="#A9BFD6" opacity="0.65" />
              ))}
            </g>
          ))}

          {/* Stenciled HYDRO-04 Plate + Digital 60s countdown indicator */}
          <g transform="translate(466, 118)">
            <rect x="0" y="0" width="84" height="30" rx="2.5" fill="#131B26" stroke="#859BB3" strokeWidth="1.2" />
            <text x="42" y="13" textAnchor="middle" fill="#F5BA49" fontSize="8.6" fontWeight="800" fontFamily="monospace">
              HYDRO-04
            </text>
            <text x="42" y="24" textAnchor="middle" fill="#A9C4DC" fontSize="5.4" fontWeight="700" fontFamily="monospace">
              MAIN ARENA RESERVE
            </text>
          </g>

          {/* Heavy horizontal feeder pipe & vibrating red pressure gauge */}
          <path d="M402,248 L314,248" fill="none" stroke="#364659" strokeWidth="16" />
          <path d="M402,244 L314,244" fill="none" stroke="#7A94B0" strokeWidth="3.5" opacity="0.45" />
          <g transform="translate(636, 148)">
            <rect x="-24" y="-4" width="24" height="8" fill="#3B4B5E" />
            <circle cx="0" cy="0" r="18" fill="#36281A" stroke="#D9A148" strokeWidth="2.8" />
            <circle cx="0" cy="0" r="14" fill="#EFE7D4" />
            <path d="M4,-10 A10,10 0 0,1 10,3" fill="none" stroke="#D93626" strokeWidth="3" />
            <line
              x1="0"
              y1="0"
              x2={Math.cos((frame.gaugeNeedleDeg * Math.PI) / 180) * 10}
              y2={-Math.sin((frame.gaugeNeedleDeg * Math.PI) / 180) * 10}
              stroke="#C9281D"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <circle cx="0" cy="0" r="2.2" fill="#1F242D" />
          </g>

          {/* Golden Sunflower Charge strapped tightly across main pipe & riveted belly */}
          <g transform="translate(414, 232)" opacity={0.35 + frame.chargeAttached * 0.65}>
            {/* Leather belt strap hugging tank */}
            <path d="M-24,-10 L26,12" stroke="#3B2412" strokeWidth="5.2" strokeLinecap="round" />
            <SunflowerBombProp
              idPrefix={`${idPrefix}-bomb`}
              fuseBurn={frame.fuseBurn}
              sparkBurst={frame.fuseLit ? 0.95 : 0.08}
              scale={0.72}
            />
            {/* Burning copper fuse cord trailing across tank wall */}
            <path
              d="M20,4 Q48,18 68,-6"
              fill="none"
              stroke="#C9733C"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </g>
        </g>
      )}

      {/* Wet 2.5D grated steel catwalk deck spanning foreground-midground */}
      <g>
        <line x1="78" y1="262" x2="394" y2="262" stroke="#536880" strokeWidth="2.2" />
        {[106, 178, 250, 322, 390].map((px) => (
          <line key={px} x1={px} y1="262" x2={px} y2="296" stroke="#314154" strokeWidth="2.8" />
        ))}
        <CatwalkGrate25D x1={48} x2={402} y={302} depth={18} />
      </g>

      {/* Young Haymitch sprinting, strapping charge, sparking flint, then bolting left! */}
      {layerHero && (
        <g>
          <ellipse cx={frame.haymitchX} cy="300" rx="22" ry="4.5" fill="#06090D" opacity="0.6" />
          <CharacterRig
            characterId="beetee"
            definitionOverride={HAYMITCH_ARENA_CLOAK_DEF}
            pose="center"
            side={frame.haymitchFacing > 0 ? "right" : "left"}
            facingOverride={frame.haymitchFacing}
            x={frame.haymitchX}
            y={298 - Math.abs(footSwing) * 2.5}
            scale={0.98}
            animate={false}
            idPrefix={`${idPrefix}-hay`}
            frameOverride={{
              ...NEUTRAL_CUTOUT_FRAME,
              bodyTiltDeg: frame.bodyTiltDeg,
              rightArmAngleDelta: frame.fuseLit ? -42 + footSwing * 14 : -78 + frame.flintStrike * 28,
              leftArmAngleDelta: frame.fuseLit ? 38 - footSwing * 14 : 44 - frame.flintStrike * 18,
              leftFootX: footSwing * 9.0,
              rightFootX: -footSwing * 9.0,
              leftFootY: -Math.max(0, Math.cos(frame.stridePhase)) * 5.2,
              rightFootY: -Math.max(0, -Math.cos(frame.stridePhase)) * 5.2,
              eyeState: "glare",
              mouthShape: frame.fuseLit ? "wide" : "grit",
            }}
          />
          {frame.flintStrike > 0.12 && (
            <g transform={`translate(${frame.haymitchX + 34}, 256) scale(0.54)`}>
              <BrassFlintStrikerProp idPrefix={`${idPrefix}-flint`} tapOffset={frame.flintStrike * 4} />
            </g>
          )}
        </g>
      )}

      {/* Sputtering bright orange fuse flare & 60s countdown stamp */}
      {layerFx && showSpark && (
        <g pointerEvents="none">
          <circle cx={fusePtX} cy={fusePtY} r={14 + frame.flintStrike * 10} fill="#FF7B24" opacity="0.52" />
          <circle cx={fusePtX} cy={fusePtY} r={5.5 + frame.flintStrike * 3} fill="#FFF8C4" />
          {Array.from({ length: 6 }).map((_, i) => {
            const ang = (i * 60 + frame.localTimeSec * 240) * (Math.PI / 180);
            const r = 8 + ((frame.localTimeSec * 36 + i * 7) % 14);
            return (
              <line
                key={i}
                x1={fusePtX}
                y1={fusePtY}
                x2={fusePtX + Math.cos(ang) * r}
                y2={fusePtY + Math.sin(ang) * r}
                stroke="#FFD875"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            );
          })}
          {frame.fuseLit > 0.5 && (
            <g transform="translate(390, 178)">
              <rect x="-26" y="-12" width="52" height="22" rx="3" fill="#1A0E09" stroke="#FF9238" strokeWidth="1.2" opacity="0.86" />
              <text x="0" y="4" textAnchor="middle" fill="#FFE07A" fontSize="11.5" fontWeight="800" fontFamily="monospace">
                {`0:${String(frame.countdownSec).padStart(2, "0")}`}
              </text>
            </g>
          )}
        </g>
      )}
    </g>
  );
};
