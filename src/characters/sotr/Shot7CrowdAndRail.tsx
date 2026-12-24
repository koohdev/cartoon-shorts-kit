import React from "react";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { type Shot7FrameState } from "../../logic/sotrShot7State";
import { SHOT7_CROWD_SPECS, type Shot7CitizenSpec } from "./sotrShot7CrowdDefs";

interface Shot7CrowdProps {
  idPrefix: string;
  frame: Shot7FrameState;
}

/**
 * Memoized full CharacterRig citizen so 42+ distinct District 12 villagers animate at crisp 60 fps.
 */
const StaticCitizenRig = React.memo<{ spec: Shot7CitizenSpec; idPrefix: string }>(
  ({ spec, idPrefix }) => (
    <CharacterRig
      characterId="beetee"
      definitionOverride={spec.def}
      pose="center"
      side={spec.side}
      x={0}
      y={0}
      scale={spec.scale}
      animate={false}
      hearthGlow={false}
      idPrefix={idPrefix}
      frameOverride={{
        ...NEUTRAL_CUTOUT_FRAME,
        eyeState: spec.eyeState,
        mouthShape: spec.mouthShape,
        headTiltDeg: spec.headTiltDeg,
        leftArmAngleDelta: spec.hugDir === 1 ? -14 : 0,
        rightArmAngleDelta: spec.hugDir === -1 ? 14 : 0,
      }}
    />
  )
);
StaticCitizenRig.displayName = "StaticCitizenRig";

/**
 * Authentic District 12 miner headgear, wool headscarves, coal soot smudges, mustaches, and scarves
 * aligned to RigHead's exact pivot (0, -59) so eyebrows, eyes, nose, and mouth stay fully clear.
 */
const CitizenDetailsOverlay: React.FC<{ spec: Shot7CitizenSpec }> = ({ spec }) => {
  const headY = -59 * spec.scale;
  const s = spec.scale;

  return (
    <g
      transform={`translate(0, ${headY.toFixed(2)}) rotate(${spec.headTiltDeg.toFixed(2)}) scale(${s})`}
      pointerEvents="none"
    >
      {/* Headgear positioned cleanly ABOVE the brow line (eyes sit at y=-21, brows at y=-28) */}
      {spec.headgearType === "miner-helmet" && (
        <g>
          <path d="M-21,-31 Q0,-50 21,-31 L23,-29 L-23,-29 Z" fill="#3B3A38" stroke="#161514" strokeWidth="1.5" />
          <ellipse cx="0" cy="-29.5" rx="24" ry="3.2" fill="#2A2927" stroke="#121110" strokeWidth="1.1" />
          <rect x="-4.5" y="-44" width="9" height="8" rx="1.8" fill="#595044" stroke="#1A1612" strokeWidth="1.1" />
          <circle cx="0" cy="-40" r="2.7" fill="#FFD97A" />
        </g>
      )}
      {spec.headgearType === "flatcap" && (
        <g>
          <path d="M-20,-32 Q0,-45 20,-32 Z" fill={spec.capColor} stroke="#141312" strokeWidth="1.4" />
          <path d="M-22,-32 L21,-32 Q22,-29.5 14,-29 L-16,-29.5 Z" fill="#1F1E1C" stroke="#0F0E0D" strokeWidth="1" />
        </g>
      )}
      {spec.headgearType === "beanie" && (
        <g>
          <path d="M-20,-32 Q0,-49 20,-32 Z" fill={spec.capColor} stroke="#141312" strokeWidth="1.3" />
          <rect x="-21" y="-34.5" width="42" height="6" rx="2.8" fill={spec.capColor} stroke="#141312" strokeWidth="1.1" />
        </g>
      )}
      {spec.headgearType === "kerchief" && (
        <g>
          {/* Proper headscarf wrapping hair crown & outer cheeks — never covering eyes/nose! */}
          <path
            d="M-22.5,-24 C-23,-38 -13,-44 0,-44 C13,-44 23,-38 22.5,-24 C23.5,-15 21,-6 15.5,0 L11,3 L14.5,-8 C17.5,-14 19,-22 17.5,-29 C13,-34 6,-36 0,-36 C-6,-36 -13,-34 -17.5,-29 C-19,-22 -17.5,-14 -14.5,-8 L-11,3 L-15.5,0 C-21,-6 -23.5,-15 -22.5,-24 Z"
            fill={spec.capColor}
            stroke="#1A1614"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <path d="M-12,-41 Q0,-43 12,-41" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.2" />
          {/* Soft fabric knot & trailing ends tucked cleanly BELOW the chin (y=+2..+12) */}
          <path
            d="M-11,1 Q0,5 11,1 L8,6 Q0,8 -8,6 Z"
            fill={spec.capColor}
            stroke="#1A1614"
            strokeWidth="1"
          />
          <ellipse cx="0" cy="5.5" rx="4.2" ry="2.8" fill={spec.capColor} stroke="#1A1614" strokeWidth="1" />
          <path d="M-3,7.5 L-7,13 L-1.5,12 Z" fill={spec.capColor} stroke="#1A1614" strokeWidth="0.9" />
          <path d="M3,7.5 L7,13 L1.5,12 Z" fill={spec.capColor} stroke="#1A1614" strokeWidth="0.9" />
        </g>
      )}

      {/* Subtle coal soot smudge marks on outer cheeks (never between eyes/nose) */}
      {spec.sootLevel > 0 && (
        <g opacity={spec.sootLevel === 2 ? "0.34" : "0.2"}>
          <ellipse cx="-12.5" cy="-12" rx="4.6" ry="2.1" fill="#211D1B" />
          {spec.sootLevel === 2 && <ellipse cx="12.5" cy="-10" rx="4.2" ry="1.9" fill="#211D1B" />}
        </g>
      )}

      {/* Natural curved mustache positioned cleanly under nose & above mouth */}
      {spec.extraMark === "mustache" && spec.role !== "mother" && spec.role !== "kid" && (
        <path
          d="M-8.5,-11.5 Q-4,-14 0,-12.2 Q4,-14 8.5,-11.5 Q4.5,-10.2 0,-11.2 Q-4.5,-10.2 -8.5,-11.5 Z"
          fill={spec.def.palette.hair}
          stroke="#1C1512"
          strokeWidth="0.7"
        />
      )}
      {/* Knit wool scarf tucked around neck cleanly below chin */}
      {spec.extraMark === "scarf" && (
        <g>
          <rect x="-15" y="1" width="30" height="7" rx="3" fill={spec.capColor} stroke="#1A1614" strokeWidth="1.05" />
          <polygon points="7,7.5 13.5,7.5 15.5,20 8.5,20" fill={spec.capColor} stroke="#1A1614" strokeWidth="0.95" />
        </g>
      )}
    </g>
  );
};

/**
 * Layer 3 — Packed crowd of 42 distinct District 12 miners, mothers hugging young kids,
 * elders shaking heads, and soot-stained workers muttering beneath the giant screen.
 */
export const Shot7CrowdLayer: React.FC<Shot7CrowdProps> = ({ idPrefix, frame }) => (
  <g>
    {SHOT7_CROWD_SPECS.map((spec) => {
      const swayX =
        spec.role === "mother"
          ? frame.hugSway * spec.hugDir
          : spec.role === "miner"
            ? Math.sin(frame.headShakeDeg * 0.25 + spec.id) * 0.9
            : 0;
      const swayY = Math.sin(frame.progress * Math.PI * 2 + spec.id * 0.7) * 0.6;
      const tilt =
        spec.role === "miner" || spec.role === "elder"
          ? frame.headShakeDeg * spec.shakeFactor * (spec.id % 2 === 0 ? 1 : -1) * 0.35
          : 0;

      return (
        <g
          key={spec.id}
          transform={`translate(${(spec.x + swayX).toFixed(1)}, ${(spec.y + swayY).toFixed(1)}) rotate(${tilt.toFixed(2)})`}
        >
          {/* Soft grounded shadow under each citizen */}
          <ellipse cx="0" cy="2" rx={14 * spec.scale} ry={4 * spec.scale} fill="#0D0B0C" opacity="0.52" />
          <StaticCitizenRig spec={spec} idPrefix={`${idPrefix}-c-${spec.id}`} />
          <CitizenDetailsOverlay spec={spec} />
          {/* Raised clenched angry miner fist on select front/mid miners */}
          {spec.role === "miner" && spec.id % 5 === 0 && frame.fistTension > 0.35 && (
            <g
              transform={`translate(${12 * spec.scale}, ${(-34 - frame.fistTension * 6) * spec.scale}) scale(${spec.scale})`}
            >
              <rect x="-5" y="-5" width="10" height="9" rx="3" fill={spec.def.palette.skinMid} stroke="#1F1612" strokeWidth="1.2" />
              <line x1="-2" y1="-4" x2="-2" y2="2" stroke="#5E4338" strokeWidth="0.9" />
              <line x1="2" y1="-4" x2="2" y2="2" stroke="#5E4338" strokeWidth="0.9" />
            </g>
          )}
        </g>
      );
    })}
  </g>
);

/**
 * Curled articulated gripping hand wrapping around the top edge of a wooden timber rail.
 */
const GrippingHand: React.FC<{
  x: number;
  y: number;
  skinLit: string;
  skinMid: string;
  skinShd: string;
  mirror?: boolean;
  scale?: number;
}> = ({ x, y, skinLit, skinMid, skinShd, mirror = false, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${mirror ? -scale : scale}, ${scale})`}>
    {/* Cast shadow under palm & knuckles onto rail */}
    <ellipse cx="0" cy="9" rx="14" ry="3.4" fill="#120B08" opacity="0.48" />
    {/* Outer wrist/back of hand curving up from sleeve */}
    <path
      d="M-12,8 C-14,1 -10,-6 -2,-7 L8,-6 C12,-4 13,2 11,8 Z"
      fill={skinMid}
      stroke="#1F1510"
      strokeWidth="1.25"
    />
    {/* Four curled fingers wrapping over top rail edge */}
    {[-8.5, -3, 2.5, 8].map((fx, i) => (
      <g key={fx}>
        <rect
          x={fx - 2.6}
          y={i === 3 ? -5.5 : -6.5}
          width="5.2"
          height={i === 3 ? 11.5 : 13}
          rx="2.6"
          fill={i === 0 ? skinLit : skinMid}
          stroke="#1C130E"
          strokeWidth="1.05"
        />
        {/* Knuckle crease & coal smudge */}
        <line x1={fx - 1.5} y1="-1" x2={fx + 1.5} y2="-1" stroke={skinShd} strokeWidth="0.9" />
        <ellipse cx={fx} cy="3.5" rx="1.6" ry="1.4" fill="#2A2422" opacity="0.28" />
      </g>
    ))}
    {/* Thumb bracing side edge */}
    <ellipse cx="-11.5" cy="1.5" rx="3.4" ry="5" transform="rotate(-18 -11.5 1.5)" fill={skinShd} stroke="#1C130E" strokeWidth="1.05" />
  </g>
);

/**
 * Reusable foreground rough wooden fence rail with articulated soot-stained hands (Library preview).
 */
export const WoodenFenceRailProp: React.FC<{ idPrefix: string; fistClench?: number }> = ({
  idPrefix,
  fistClench = 0.5,
}) => (
  <g>
    <defs>
      <linearGradient id={`${idPrefix}-rail`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#6E5845" />
        <stop offset="45%" stopColor="#473629" />
        <stop offset="100%" stopColor="#211812" />
      </linearGradient>
    </defs>
    {[-96, 96].map((px) => (
      <rect key={px} x={px - 10} y="-14" width="20" height="62" rx="2" fill="#33261E" stroke="#140E0B" strokeWidth="1.6" />
    ))}
    <rect x="-130" y="-6" width="260" height="16" rx="2" fill={`url(#${idPrefix}-rail)`} stroke="#16100C" strokeWidth="1.6" />
    <line x1="-124" y1="0" x2="124" y2="0" stroke="#8C735B" strokeWidth="0.9" opacity="0.55" />
    <line x1="-120" y1="6" x2="120" y2="6" stroke="#1F1610" strokeWidth="1.1" opacity="0.65" />
    {/* Forearm cuffs rising cleanly into the two articulated hands */}
    <path d="M-38,44 L-31,4 L-15,4 L-14,44 Z" fill="#394048" stroke="#14161A" strokeWidth="1.4" />
    <path d="M16,44 L19,5 L36,5 L42,44 Z" fill="#4A3E35" stroke="#16120F" strokeWidth="1.4" />
    <GrippingHand x={-23} y={-2 - fistClench * 1.5} skinLit="#DBB493" skinMid="#C69A76" skinShd="#8C6549" />
    <GrippingHand x={27} y={-2 + fistClench * 1.2} skinLit="#C99D7A" skinMid="#B28460" skinShd="#7A563C" mirror />
  </g>
);

/**
 * Connected 2.5D foreground miner seen from behind:
 * skull + ears + textured cap -> continuous neck -> collared wool coat -> curved sleeve -> articulated curled hand gripping the rail.
 */
const ForegroundMinerBack: React.FC<{
  x: number;
  y: number;
  coatGradId: string;
  coatHex: string;
  sleeveHex: string;
  collarHex: string;
  capHex: string;
  cuffHex: string;
  skinLit: string;
  skinMid: string;
  skinShd: string;
  handJitter: number;
  mirror?: boolean;
  beanie?: boolean;
}> = ({
  x,
  y,
  coatGradId,
  coatHex,
  sleeveHex,
  collarHex,
  capHex,
  cuffHex,
  skinLit,
  skinMid,
  skinShd,
  handJitter,
  mirror = false,
  beanie = false,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${mirror ? -1 : 1}, 1)`}>
    {/* Back wool coat torso extending cleanly down off bottom frame edge */}
    <path
      d="M-56,56 C-54,26 -42,6 -20,0 L20,0 C42,6 54,26 56,56 Z"
      fill={`url(#${coatGradId})`}
      stroke="#121417"
      strokeWidth="1.8"
    />
    {/* Connected curved sleeve & forearm reaching UP to grip the rail */}
    <path
      d="M32,8 C52,14 66,4 70,-12 L52,-14 C48,-2 38,2 24,2 Z"
      fill={sleeveHex}
      stroke="#121417"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    {/* Sleeve cuff wrapping around wrist before gripping hand */}
    <rect x="49" y="-17" width="22" height="6" rx="2" transform="rotate(8 60 -14)" fill={collarHex} stroke="#141110" strokeWidth="1.2" />
    {/* Cool cyan broadcast screen rim highlight along upper shoulder & sleeve */}
    <path d="M-38,8 Q0,-3 38,8" fill="none" stroke="#9EC8EB" strokeWidth="1.8" opacity="0.34" />
    {/* Center jacket back seam & shoulder yoke stitching */}
    <path d="M-38,14 Q0,21 38,14" fill="none" stroke="#181A1E" strokeWidth="1.4" opacity="0.65" />
    <line x1="0" y1="6" x2="0" y2="56" stroke="#16181C" strokeWidth="1.5" opacity="0.72" />
    {/* Connected sturdy neck rising straight from coat collar into head (NO gap!) */}
    <rect x="-12" y="-18" width="24" height="22" rx="4" fill={skinShd} stroke="#1F1510" strokeWidth="1.4" />
    {/* Folded raised wool coat collar hugging neck */}
    <path
      d="M-24,2 Q-18,-8 0,-6 Q18,-8 24,2 L19,10 Q0,6 -19,10 Z"
      fill={collarHex}
      stroke="#141110"
      strokeWidth="1.5"
    />
    {/* Head back: ears, lower hairline/nape, textured cap */}
    <ellipse cx="-21.5" cy="-24" rx="4.6" ry="6.2" fill={skinMid} stroke="#1F1510" strokeWidth="1.2" />
    <ellipse cx="21.5" cy="-24" rx="4.6" ry="6.2" fill={skinShd} stroke="#1F1510" strokeWidth="1.2" />
    {/* Continuous skull/nape skin & solid trimmed hair tucked flush beneath cap cuff */}
    <path d="M-20,-26 C-20,-12 -11,-9 0,-9 C11,-9 20,-12 20,-26 Z" fill={skinMid} stroke="#1F1510" strokeWidth="1.2" />
    <path d="M-20,-26 L20,-26 L19,-17 Q10,-14 0,-14.5 Q-10,-14 -19,-17 Z" fill="#2B211B" />
    {/* Textured knit beanie or tweed flatcap */}
    <path
      d="M-22.5,-22 C-24,-46 -12,-54 0,-54 C12,-54 24,-46 22.5,-22 Z"
      fill={capHex}
      stroke="#121417"
      strokeWidth="1.7"
    />
    {beanie ? (
      <>
        <rect x="-23" y="-29" width="46" height="9" rx="3.2" fill={cuffHex} stroke="#121417" strokeWidth="1.4" />
        {[-16, -8, 0, 8, 16].map((rx) => (
          <line key={rx} x1={rx} y1="-28" x2={rx} y2="-21" stroke="#181513" strokeWidth="1" opacity="0.5" />
        ))}
      </>
    ) : (
      <path d="M-22,-25 Q0,-33 22,-25 L21,-20 Q0,-26 -21,-20 Z" fill={cuffHex} stroke="#121417" strokeWidth="1.2" />
    )}
    {/* Faint cool CRT rim light along top curve of cap */}
    <path d="M-15,-49 Q0,-55 15,-49" fill="none" stroke="#B6D9F5" strokeWidth="1.8" opacity="0.46" />
    {/* Real articulated curled hand connected straight to the wrist cuff & gripping the rail */}
    <GrippingHand
      x={60}
      y={-18 + handJitter}
      skinLit={skinLit}
      skinMid={skinMid}
      skinShd={skinShd}
      scale={0.96}
    />
    {/* Subtle shoulder stitch texture highlight */}
    <path d="M-28,6 Q-18,12 -10,14" fill="none" stroke={coatHex} strokeWidth="1.2" opacity="0.35" />
  </g>
);

/**
 * Layer 1 — Foreground wooden fence rail framing the Seam crowd, connected backs of tense
 * miners' caps/necks/wool coats, and sleeves extending to articulated hands gripping the rail.
 */
export const Shot7ForegroundRailAndBacks: React.FC<Shot7CrowdProps> = ({ idPrefix, frame }) => {
  const tension = frame.fistTension;
  const jitter = Math.sin(frame.frameIndex * 0.24) * 1.1 * tension;

  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-fg-wood`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6E5643" />
          <stop offset="48%" stopColor="#3D2D22" />
          <stop offset="100%" stopColor="#1A120D" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-fg-wool-l`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#48515C" />
          <stop offset="100%" stopColor="#1D2229" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-fg-wool-r`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5C4D40" />
          <stop offset="100%" stopColor="#261F1A" />
        </linearGradient>
      </defs>

      {/* Weathered foreground fence posts & horizontal timber rail */}
      {[96, 258, 428, 590].map((px) => (
        <rect key={px} x={px - 7} y="328" width="14" height="62" rx="1.5" fill="#2B2018" stroke="#120D0A" strokeWidth="1.4" />
      ))}
      <rect x="-10" y="336" width="706" height="14" rx="2" fill={`url(#${idPrefix}-fg-wood)`} stroke="#140E0B" strokeWidth="1.8" />
      <line x1="0" y1="340" x2="686" y2="340" stroke="#947B63" strokeWidth="0.9" opacity="0.48" />
      <line x1="0" y1="346" x2="686" y2="346" stroke="#1A120D" strokeWidth="1.1" opacity="0.62" />

      {/* Left foreground miner: connected cap -> neck -> tweed coat -> sleeve -> gripping hand */}
      <ForegroundMinerBack
        x={58}
        y={356}
        coatGradId={`${idPrefix}-fg-wool-l`}
        coatHex="#6D7A8A"
        sleeveHex="#38404A"
        collarHex="#2B323A"
        capHex="#333A42"
        cuffHex="#262B33"
        skinLit="#DBB493"
        skinMid="#C49976"
        skinShd="#8C6649"
        handJitter={jitter}
      />

      {/* Right foreground miner: connected beanie -> neck -> brown wool coat -> sleeve -> gripping hand */}
      <ForegroundMinerBack
        x={628}
        y={356}
        coatGradId={`${idPrefix}-fg-wool-r`}
        coatHex="#8C7460"
        sleeveHex="#4A3E34"
        collarHex="#382E26"
        capHex="#42362D"
        cuffHex="#57473A"
        skinLit="#C99D7A"
        skinMid="#B28562"
        skinShd="#7A563C"
        handJitter={-jitter}
        mirror
        beanie
      />
    </g>
  );
};
