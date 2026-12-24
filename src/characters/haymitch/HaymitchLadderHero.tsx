import React from "react";
import { type Shot1FrameState } from "../../logic/haymitchShot1State";

interface HaymitchLadderHeroProps {
  idPrefix: string;
  frame: Shot1FrameState;
  silhouetteMode: boolean;
}

const LADDER_RUNGS = [-12, 22, 56, 90, 124, 158, 192, 226, 260, 294, 328, 362];

const CLOAK_BILLOW_PATHS = [
  "M-16,-56 C-48,-62 -88,-52 -128,-66 C-112,-42 -124,-22 -140,-4 C-102,-8 -72,4 -44,-2 C-28,-12 -18,-28 -14,-44 Z",
  "M-16,-56 C-56,-70 -96,-64 -138,-48 C-118,-28 -134,-8 -122,12 C-92,-4 -66,10 -38,-4 C-24,-14 -16,-30 -14,-44 Z",
  "M-16,-56 C-46,-46 -84,-70 -126,-56 C-118,-36 -138,-22 -144,2 C-106,-14 -68,0 -40,-8 C-24,-18 -16,-32 -14,-44 Z",
  "M-16,-56 C-62,-56 -104,-42 -136,-72 C-122,-44 -128,-14 -116,6 C-84,-10 -56,6 -36,-6 C-22,-16 -16,-30 -14,-44 Z",
];

/**
 * Layer 2 — Hero Young Haymitch Abernathy strapped tightly to the wet riveted iron
 * Sub-A escape ladder, gripping the upper rung white-knuckled while clutching his
 * forged steel arena axe and whipping his head away as the blast wind flaps his
 * heavy fireproof cloak wildly.
 */
export const HaymitchLadderHero: React.FC<HaymitchLadderHeroProps> = ({
  idPrefix,
  frame,
  silhouetteMode,
}) => {
  const cloakD = CLOAK_BILLOW_PATHS[frame.cloakBillowStep];
  const heroFilter = silhouetteMode ? `url(#${idPrefix}-hero-sil)` : undefined;
  const ladderFilter = silhouetteMode ? `url(#${idPrefix}-arch-sil)` : undefined;
  const knuckleTint = frame.gripWhiteKnuckle > 0.7 ? "#F2E2D0" : "#CFA484";

  return (
    <g>
      <defs>
        {/* Haymitch warm-orange blast key on right, cool spray shadow on left */}
        <linearGradient id={`${idPrefix}-hay-skin`} x1="1" y1="0.2" x2="0" y2="0.45">
          <stop offset="0%" stopColor="#FFD29E" />
          <stop offset="38%" stopColor="#E4AD82" />
          <stop offset="100%" stopColor="#9A6C56" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-hay-tunic`} x1="1" y1="0.1" x2="0" y2="0.6">
          <stop offset="0%" stopColor="#69503B" />
          <stop offset="45%" stopColor="#3B3A38" />
          <stop offset="100%" stopColor="#1D222C" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-hay-cloak`} x1="1" y1="0.15" x2="0" y2="0.55">
          <stop offset="0%" stopColor="#995D32" />
          <stop offset="28%" stopColor="#4A4234" />
          <stop offset="72%" stopColor="#2A302C" />
          <stop offset="100%" stopColor="#161C20" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-hay-hair`} x1="1" y1="0.1" x2="0" y2="0.5">
          <stop offset="0%" stopColor="#695446" />
          <stop offset="46%" stopColor="#261D19" />
          <stop offset="100%" stopColor="#120E0C" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-axe-steel`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF0C4" />
          <stop offset="28%" stopColor="#CEDAE8" />
          <stop offset="72%" stopColor="#6E7F94" />
          <stop offset="100%" stopColor="#2E3745" />
        </linearGradient>
        <pattern id={`${idPrefix}-wool`} width="8" height="8" patternUnits="userSpaceOnUse">
          <path d="M0,2 H8 M0,6 H8" stroke="#000000" strokeWidth="0.6" opacity="0.16" />
          <path d="M2,0 V8 M6,0 V8" stroke="#FFFFFF" strokeWidth="0.4" opacity="0.06" />
        </pattern>
      </defs>

      {/* ==================== HEAVY RIVETED IRON ESCAPE LADDER ==================== */}
      <g filter={ladderFilter}>
        {/* Curved iron safety-cage back hoops framing the ladder shaft */}
        {[46, 134, 222, 310].map((hy) => (
          <g key={hy} fill="none">
            <path
              d={`M226,${hy} C178,${hy - 12} 178,${hy + 12} 226,${hy + 8}`}
              stroke="#121822"
              strokeWidth="6.5"
              opacity="0.72"
            />
            <path
              d={`M226,${hy} C180,${hy - 11} 180,${hy + 11} 226,${hy + 7}`}
              stroke="#3B4B61"
              strokeWidth="2.8"
            />
          </g>
        ))}

        {/* Wall standoff anchor brackets */}
        {[64, 174, 286].map((by) => (
          <g key={by}>
            <polygon points={`224,${by} 188,${by + 12} 188,${by + 20} 224,${by + 9}`} fill="#1C2433" stroke="#0A0E16" strokeWidth="1" />
            <rect x="184" y={by + 7} width="7" height="17" rx="1.5" fill="#324054" />
            <circle cx="187.5" cy={by + 11} r="1.1" fill="#A6B8CC" />
            <circle cx="187.5" cy={by + 20} r="1.1" fill="#A6B8CC" />
          </g>
        ))}

        {/* Main vertical heavy steel side rails */}
        <rect x="224" y="-20" width="9" height="430" fill="#232D3D" stroke="#0B0F17" strokeWidth="1.4" />
        <rect x="226" y="-20" width="2.4" height="430" fill="#637A96" opacity="0.6" />
        <rect x="275" y="-20" width="9" height="430" fill="#322C34" stroke="#0B0F17" strokeWidth="1.4" />
        {/* Warm orange blast highlight gleaming down right ladder rail */}
        <rect x="281" y="-20" width="2.6" height="430" fill="#FF9A42" opacity="0.72" />

        {/* Slippery iron ladder rungs (alternating peeling yellow safety paint!) */}
        {LADDER_RUNGS.map((ry, idx) => (
          <g key={ry}>
            <rect x="232" y={ry} width="44" height="6.2" rx="1.5" fill="#1F2736" stroke="#0B0F17" strokeWidth="1" />
            {/* Peeling safety yellow grip strip */}
            {idx % 2 === 0 && (
              <rect x="238" y={ry + 0.8} width="26" height="2.4" rx="0.8" fill="#D9A02E" opacity="0.68" />
            )}
            {/* Slick wet orange-cyan reflection on top edge of rung */}
            <line x1="234" y1={ry + 1.2} x2="274" y2={ry + 1.2} stroke={idx % 3 === 0 ? "#FFC878" : "#8EE8FF"} strokeWidth="1.1" opacity="0.64" />
            {/* Bolt heads */}
            <circle cx="228.5" cy={ry + 3} r="1.4" fill="#9BB0C9" />
            <circle cx="279.5" cy={ry + 3} r="1.4" fill="#F0B070" />
          </g>
        ))}

        {/* Dripping water beads trailing off bottom rungs */}
        {[246, 266, 254].map((dx, idx) => (
          <ellipse
            key={idx}
            cx={dx}
            cy={199 + ((frame.tick * 9 + idx * 17) % 34)}
            rx="1.2"
            ry="2.6"
            fill="#C9F4FF"
            opacity="0.72"
          />
        ))}
      </g>

      {/* ==================== YOUNG HAYMITCH ABERNATHY (16 y/o, DISTRICT 12) ==================== */}
      <g transform={`translate(254, ${256 + frame.bodyBounceY}) scale(1.14)`}>
        {/* Ground/airborne drop shadow cast behind Haymitch onto the ladder rails */}
        <ellipse cx="-8" cy="-26" rx="22" ry="44" fill="#06080E" opacity="0.34" />

        <g transform={`rotate(${frame.bodyLeanDeg})`}>
          <g filter={heroFilter}>
            {/* Billowing fireproof arena cloak (back layer whipping HARD left in blast wind!) */}
            <path d={cloakD} fill={`url(#${idPrefix}-hay-cloak)`} stroke="#0E1216" strokeWidth="1.6" />
            <path d={cloakD} fill={`url(#${idPrefix}-wool)`} />
            {/* Internal dramatic wind-ripple fabric fold creases */}
            <path
              d="M-24,-48 Q-68,-44 -116,-50 M-22,-32 Q-64,-24 -118,-26 M-20,-18 Q-54,-8 -92,-12"
              fill="none"
              stroke="#12181E"
              strokeWidth="1.6"
              opacity="0.58"
            />
            {/* Glowing orange ember edge-burn rim along top fold of cloak */}
            <path
              d="M-16,-56 C-48,-62 -88,-52 -124,-64"
              fill="none"
              stroke="#FF9D42"
              strokeWidth="2.1"
              strokeLinecap="round"
              opacity="0.78"
            />
            {/* Cold cyan spray mist highlight along trailing lower edge */}
            <path
              d="M-128,-8 C-98,-6 -68,3 -40,-3"
              fill="none"
              stroke="#84E2FF"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.58"
            />

            {/* Sturdy laced District 12 leather boots planted firmly on ladder rung ry=260 */}
            <g>
              {/* Left leg braced firmly onto rung */}
              <path d="M-14,-28 L-16,1.5 L-5,1.5 L-3,-28 Z" fill="#23262E" stroke="#0C0F14" strokeWidth="1.2" />
              <ellipse cx="-10.5" cy="1.5" rx="8.5" ry="4.4" fill="#3B261C" stroke="#0C0F14" strokeWidth="1.2" />
              <line x1="-14.5" y1="-1" x2="-6.5" y2="-1" stroke="#855A3C" strokeWidth="1" />
              {/* Right leg braced firmly onto rung */}
              <path d="M5,-28 L7,2.5 L18,2.5 L15,-28 Z" fill="#2D2C30" stroke="#0C0F14" strokeWidth="1.2" />
              <ellipse cx="12.5" cy="2.5" rx="8.8" ry="4.5" fill="#4B2F22" stroke="#0C0F14" strokeWidth="1.2" />
              <line x1="8" y1="0" x2="17" y2="0" stroke="#A8744B" strokeWidth="1" />
            </g>

            {/* Thick worn leather safety belt LOOPED TIGHTLY AROUND RIGHT IRON RAIL */}
            <g>
              {/* Back strap wrapping behind rail */}
              <path d="M18,-31.5 C29,-31.5 30,-26.5 18,-26.5" fill="none" stroke="#2D180C" strokeWidth="5.4" />
              <path
                d="M-20,-33 L24,-33 C30,-33 30,-25 24,-25 L-20,-25 Z"
                fill="#5C361E"
                stroke="#180D07"
                strokeWidth="1.5"
              />
              {/* Steel D-ring clip latching belt onto rail */}
              <rect x="20" y="-32.5" width="4.5" height="7" rx="1.6" fill="none" stroke="#C9963A" strokeWidth="1.6" />
              {/* Forged brass belt buckle */}
              <rect x="-5.5" y="-34.4" width="11" height="10.4" rx="1.6" fill="#D9A844" stroke="#422B12" strokeWidth="1.1" />
              <rect x="-2.4" y="-31.4" width="4.8" height="4.4" rx="0.6" fill="#4A2B16" />
            </g>

            {/* Tattered dark District 12 arena tunic torso + shoulder harness */}
            <path
              d="M-19,-58 Q0,-62 19,-58 L17,-32 L-17,-32 Z"
              fill={`url(#${idPrefix}-hay-tunic)`}
              stroke="#0C1016"
              strokeWidth="1.4"
            />
            <path d="M-19,-58 Q0,-62 19,-58 L17,-32 L-17,-32 Z" fill={`url(#${idPrefix}-wool)`} />
            {/* District 12 soot-orange trim seam & survival pack cross-strap */}
            <path d="M-12,-58 L12,-32 M12,-58 L-8,-32" stroke="#241D18" strokeWidth="3.2" opacity="0.72" />
            <path d="M-12,-58 L12,-32" stroke="#D9983A" strokeWidth="1" opacity="0.62" />
            {/* Fireproof cloak heavy draped collar + brass clasp securing neck */}
            <path
              d="M-22,-57 Q0,-47 22,-57 L19,-63 Q0,-56 -19,-63 Z"
              fill="#3A362E"
              stroke="#0E1216"
              strokeWidth="1.2"
            />
            <circle cx="-2" cy="-54.5" r="3.6" fill="#D9A844" stroke="#4A2F10" strokeWidth="0.9" />
            <circle cx="-1" cy="-55.2" r="1.3" fill="#FFF2B8" />
            {/* Zero-gap neck connector cleanly seated behind chin */}
            <rect x="-6.5" y="-66" width="13" height="12" rx="3" fill={`url(#${idPrefix}-hay-skin)`} />

            {/* Warm blast rim light down right shoulder & ribs */}
            <path
              d="M17.5,-56 L16,-33"
              stroke="#FFAD4D"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity="0.9"
            />

            {/* LEFT ARM reaching high & gripping slick wet iron rung ry=158 WHITE-KNUCKLED */}
            <g>
              <path
                d="M-16,-54 Q-25,-70 -12,-83"
                fill="none"
                stroke="#32353B"
                strokeWidth="11.5"
                strokeLinecap="round"
              />
              <path
                d="M-16,-54 Q-25,-70 -12,-83"
                fill="none"
                stroke="#575148"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.45"
              />
              {/* Clenched white-knuckled hand wrapped tightly over ladder rung ry=158 */}
              <g transform="translate(-11, -85)">
                <rect x="-7.5" y="-4" width="15" height="9.5" rx="3.4" fill={knuckleTint} stroke="#2B1C14" strokeWidth="1.1" />
                {/* 4 tight finger ridges glistening white with tension */}
                <line x1="-4" y1="-3.5" x2="-4" y2="5" stroke="#5A3D2E" strokeWidth="1" />
                <line x1="0" y1="-3.5" x2="0" y2="5" stroke="#5A3D2E" strokeWidth="1" />
                <line x1="4" y1="-3.5" x2="4" y2="5" stroke="#5A3D2E" strokeWidth="1" />
                <line x1="-5.5" y1="-1.5" x2="5.5" y2="-1.5" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.72" />
              </g>
            </g>

            {/* RIGHT ARM bracing outward clutching heavy forged steel arena axe */}
            <g transform={`translate(18, -51) rotate(${frame.axeTiltDeg})`}>
              {/* Arm capsule */}
              <path d="M0,0 L16,20" fill="none" stroke="#4D4238" strokeWidth="11" strokeLinecap="round" />
              <path d="M1,0 L17,20" fill="none" stroke="#FFAA4D" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
              {/* Heavy Steel Arena Axe */}
              <g transform="translate(18, 22) rotate(36)">
                {/* Notched hickory shaft */}
                <rect x="-2.4" y="-36" width="4.8" height="52" rx="1.6" fill="#6E4427" stroke="#211208" strokeWidth="1" />
                {/* Dark leather grip tape wrapping */}
                <path d="M-2.5,2 L2.5,4 M-2.5,7 L2.5,9 M-2.5,12 L2.5,14" stroke="#1E1816" strokeWidth="1.5" />
                {/* Forged steel axe head */}
                <path
                  d="M-3,-34 L-12,-36 L-11,-24 L-3,-26 L8,-22 C16,-25 18,-39 10,-43 L-3,-34 Z"
                  fill={`url(#${idPrefix}-axe-steel)`}
                  stroke="#18202B"
                  strokeWidth="1.2"
                />
                {/* Blazing orange reflection slashing down sharp axe edge */}
                <path
                  d="M10,-42 C16,-38 15,-27 8,-23"
                  fill="none"
                  stroke="#FFE99E"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                {/* Brass socket collar */}
                <rect x="-3.4" y="-27" width="6.8" height="4" rx="1" fill="#C9963A" />
              </g>
              {/* Hand clenched firmly around axe handle */}
              <circle cx="17" cy="21" r="5.5" fill={knuckleTint} stroke="#2B1C14" strokeWidth="1.1" />
            </g>

            {/* ==================== YOUNG HAYMITCH HEAD & WILD CURLS ==================== */}
            <g transform={`translate(0, -61) rotate(${frame.headWhipDeg})`}>
              {/* Back wild dark curly Seam hair swept hard left by shockwave */}
              <g fill={`url(#${idPrefix}-hay-hair)`} stroke="#0E0A08" strokeWidth="1.1">
                <circle cx="-18" cy="-28" r="8.5" />
                <circle cx="-25" cy="-18" r="7.5" />
                <circle cx="-22" cy="-8" r="6.2" />
                <circle cx="16" cy="-29" r="7.2" />
                <circle cx="0" cy="-40" r="9.5" />
              </g>

              {/* Rounded ears */}
              <ellipse cx="-20.5" cy="-19" rx="3.4" ry="4.8" fill="#B88264" />
              <ellipse cx="20.5" cy="-19" rx="3.4" ry="4.8" fill="#F2B888" />

              {/* Iconic Doomstyle rounded oval face */}
              <path
                d="M0,-40 C13.5,-40 21.5,-32 21.5,-19.5 C21.5,-7 13.5,2 0,2 C-13.5,2 -21.5,-7 -21.5,-19.5 C-21.5,-32 -13.5,-40 0,-40 Z"
                fill={`url(#${idPrefix}-hay-skin)`}
                stroke="#2E1C14"
                strokeWidth="1.2"
              />

              {/* Soot & blast smudge across left cheek */}
              <ellipse cx="-9" cy="-10" rx="6.5" ry="3.2" fill="#2A1D18" opacity="0.24" transform="rotate(-14 -9 -10)" />
              {/* Fierce orange rim highlight along right jaw & cheek */}
              <path
                d="M15,-33 C20,-26 21,-14 14,-4"
                fill="none"
                stroke="#FFE08A"
                strokeWidth="2.4"
                strokeLinecap="round"
                opacity="0.82"
              />

              {/* Expressive Eyes — tightly squinted against flying water spray & blast heat */}
              <g>
                {frame.eyeState === "squint" ? (
                  <>
                    <path d="M-12,-21.5 L-4,-19 L-12,-16.5" fill="none" stroke="#181214" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12,-21.5 L4,-19 L12,-16.5" fill="none" stroke="#181214" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </>
                ) : (
                  <>
                    <ellipse cx="-7" cy="-19.5" rx="5.2" ry={frame.eyeState === "wide" ? 6.2 : 4.2} fill="#FFFDF8" stroke="#1B1416" strokeWidth="1" />
                    <ellipse cx="7" cy="-19.5" rx="5.2" ry={frame.eyeState === "wide" ? 6.2 : 4.2} fill="#FFFDF8" stroke="#1B1416" strokeWidth="1" />
                    {/* Seam-grey irises darting left away from tank blast */}
                    <circle cx="-8.5" cy="-19.2" r="2.2" fill="#5D6B78" />
                    <circle cx="5.5" cy="-19.2" r="2.2" fill="#5D6B78" />
                    <circle cx="-9" cy="-19.6" r="1.1" fill="#0E1218" />
                    <circle cx="5" cy="-19.6" r="1.1" fill="#0E1218" />
                  </>
                )}
                {/* Furrowed intense dark brows */}
                <path d="M-14.5,-26.5 L-3.5,-23.5" stroke="#231A16" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M14.5,-26.5 L3.5,-23.5" stroke="#231A16" strokeWidth="2.4" strokeLinecap="round" />
              </g>

              {/* Stepped pop mouth shouting / clenching teeth against shockwave */}
              <g>
                {frame.mouthShape === "wide" ? (
                  <g>
                    <ellipse cx="0" cy="-8.5" rx="7.2" ry="4.5" fill="#2A0F14" stroke="#16090B" strokeWidth="0.9" />
                    <rect x="-5.4" y="-12" width="10.8" height="2.4" rx="0.8" fill="#FFF7EB" />
                  </g>
                ) : frame.mouthShape === "open" ? (
                  <ellipse cx="0" cy="-8.5" rx="5.2" ry="3.4" fill="#2A0F14" />
                ) : frame.mouthShape === "ooh" ? (
                  <circle cx="0" cy="-8.5" r="3.4" fill="#2A0F14" />
                ) : (
                  <path d="M-6,-8 Q0,-10 6,-8" fill="none" stroke="#3B1E18" strokeWidth="2.1" strokeLinecap="round" />
                )}
              </g>

              {/* Wild layered curly dark Seam crown hair whipping leftward in blast wind */}
              <g fill={`url(#${idPrefix}-hay-hair)`} stroke="#0E0A08" strokeWidth="1.05">
                <path d="M-21,-22 C-26,-38 -14,-49 -2,-48 C10,-50 23,-40 21,-23 C14,-31 6,-35 -3,-33 C-10,-35 -16,-31 -21,-22 Z" />
                <path d="M-12,-44 Q-26,-48 -33,-38 Q-23,-38 -16,-32" />
                <path d="M-4,-47 Q-18,-56 -28,-48" fill="none" stroke="#6E594A" strokeWidth="2.6" strokeLinecap="round" />
                <path d="M4,-44 Q14,-46 18,-34" fill="none" stroke="#D99B5E" strokeWidth="2.2" strokeLinecap="round" />
              </g>
            </g>
          </g>

          {/* Self-luminous rim glints kept OUTSIDE Silhouette Filter so Haymitch reads crisply */}
          {silhouetteMode && (
            <g pointerEvents="none">
              <g transform={`translate(0, -61) rotate(${frame.headWhipDeg})`}>
                <ellipse cx="-7" cy="-19.5" rx="3.4" ry="1.8" fill="#FFE08A" opacity="0.96" />
                <ellipse cx="7" cy="-19.5" rx="3.4" ry="1.8" fill="#FFE08A" opacity="0.96" />
              </g>
              <g transform={`translate(18, -51) rotate(${frame.axeTiltDeg})`}>
                <g transform="translate(18, 22) rotate(36)">
                  <path
                    d="M10,-42 C16,-38 15,-27 8,-23"
                    fill="none"
                    stroke="#FFE99E"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </g>
              </g>
            </g>
          )}
        </g>
      </g>
    </g>
  );
};
