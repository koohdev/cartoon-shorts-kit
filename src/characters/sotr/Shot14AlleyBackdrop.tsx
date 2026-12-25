import React from "react";
import { type Shot14FrameState } from "../../logic/sotrShot14State";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../system";
import { DISTRICT_12_NPC_DEFS } from "./sotrDistrictNpcs";
import { SHOT14_PASSERSBY } from "./sotrShot14Cast";
import { RealisticMultiPaneWindow } from "./props/Realistic25DArchitecture";
import { AlleyHouse25D } from "./props/Shot14AlleyHouses25D";
import {
  AlleyClotheslineProp,
  AlleyMarketStallProp,
  HangingAlleyLanternProp,
  VegetableBasketProp,
} from "./props/Shot14AlleyProps";

interface Shot14AlleyBackdropProps {
  idPrefix: string;
  frame: Shot14FrameState;
  showPassersby: boolean;
  showStalls: boolean;
  showClotheslines: boolean;
  silhouetteMode: boolean;
}

/**
 * Layers 1–3 of Shot 14 (District 12 Smoky Back-Alley):
 *   - Far twilight Appalachian ridges & 3 staggered TRUE 2.5D Seam houses (`AlleyHouse25D`)
 *   - Left & right flanking 2.5D weathered brick/clapboard walls with corrugated tin overhangs,
 *     soffits, ribs, corbel brackets, perspective-skewed `RealisticMultiPaneWindow`s & drainpipes
 *   - Receding cobblestone alley converging to vanishing point (343, 240) with damp puddles
 *   - Swaying clotheslines, 2.5D wooden market stalls, 6 walking rigged passersby carrying
 *     vegetable baskets, and 3 wrought-iron lanterns aligned 1:1 to `sotrShot14Glsl.ts`
 */
export const Shot14AlleyBackdrop: React.FC<Shot14AlleyBackdropProps> = ({
  idPrefix,
  frame,
  showPassersby,
  showStalls,
  showClotheslines,
  silhouetteMode,
}) => {
  const lanternSway = Math.sin(frame.swayPhase * 0.9) * 3.2;

  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-dusk-glaze`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B2230" stopOpacity="0.42" />
          <stop offset="56%" stopColor="#3B3E4A" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#1A191C" stopOpacity="0.58" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-left-wall`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#332924" />
          <stop offset="68%" stopColor="#261F1C" />
          <stop offset="100%" stopColor="#171312" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-right-wall`} x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="#2E2623" />
          <stop offset="68%" stopColor="#221C1B" />
          <stop offset="100%" stopColor="#141111" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-cobble-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2B2829" />
          <stop offset="45%" stopColor="#373230" />
          <stop offset="100%" stopColor="#1D1A19" />
        </linearGradient>
        <radialGradient id={`${idPrefix}-puddle-l`} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#E69F42" stopOpacity="0.42" />
          <stop offset="55%" stopColor="#5C4936" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#1B1817" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${idPrefix}-puddle-r`} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#DFA04E" stopOpacity="0.36" />
          <stop offset="55%" stopColor="#4F443A" stopOpacity="0.30" />
          <stop offset="100%" stopColor="#1A1817" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Atmospheric dusk haze uniting far alley with live HdriSkyCanvas */}
      <rect x="-40" y="-20" width="766" height="270" fill={`url(#${idPrefix}-dusk-glaze)`} />

      {/* Distant dark Appalachian mountain ridge + pine crest */}
      <path d="M160,180 Q245,134 345,148 T530,136 L530,260 L160,260 Z" fill="#2A2F3A" opacity="0.78" />
      <path
        d="M170,192 L196,174 L214,186 L242,164 L264,182 L292,158 L314,178 L344,160 L372,180 L402,164 L428,184 L462,166 L496,188 L524,180 L524,260 L170,260 Z"
        fill="#22282B"
        opacity="0.84"
      />

      {/* ==================== FAR DEAD-END TRUE 2.5D SEAM HOUSES ==================== */}
      <AlleyHouse25D
        x={244}
        y={136}
        w={64}
        h={98}
        sideW={16}
        idPrefix={`${idPrefix}-far-l`}
        smokeDrift={frame.localTimeSec * 4.5}
        wallTone="#3D342F"
        sideTone="#241E1B"
        roofTone="#292526"
        litWindow
      />
      <AlleyHouse25D
        x={448}
        y={130}
        w={66}
        h={106}
        sideW={16}
        flip
        idPrefix={`${idPrefix}-far-r`}
        smokeDrift={frame.localTimeSec * 5.2}
        wallTone="#362F2C"
        sideTone="#201C1A"
        roofTone="#252223"
        litWindow
      />
      <AlleyHouse25D
        x={314}
        y={152}
        w={58}
        h={88}
        sideW={14}
        idPrefix={`${idPrefix}-far-c`}
        smokeDrift={frame.localTimeSec * 3.8}
        wallTone="#312C2A"
        sideTone="#1C1918"
        roofTone="#211E1F"
        litWindow={false}
      />

      {/* Far dead-end stone archway spanning behind central lantern */}
      <path
        d="M294,254 L294,174 Q343,144 392,174 L392,254 L368,254 L368,200 Q343,182 318,200 L318,254 Z"
        fill="#221E1D"
        stroke="#100D0D"
        strokeWidth="1.2"
      />
      {/* Warm lantern bounce rim-highlight along inner stone arch voussoirs */}
      <path
        d="M318,206 Q343,184 368,206"
        fill="none"
        stroke="#E8A24A"
        strokeWidth="2.0"
        opacity="0.48"
      />

      {/* ==================== RECEDING 2.5D COBBLESTONE ALLEY GROUND ==================== */}
      <polygon points="188,246 498,246 720,406 -34,406" fill={`url(#${idPrefix}-cobble-floor)`} />

      {/* Perspective receding stone row joints */}
      {Array.from({ length: 12 }).map((_, r) => {
        const t = Math.pow(r / 11, 1.55);
        const y = 248 + t * 150;
        const spread = 148 + t * 238;
        return (
          <line
            key={`row-${r}`}
            x1={(343 - spread).toFixed(1)}
            y1={y.toFixed(1)}
            x2={(343 + spread).toFixed(1)}
            y2={y.toFixed(1)}
            stroke="#161312"
            strokeWidth={(0.7 + t * 1.1).toFixed(2)}
            opacity="0.58"
          />
        );
      })}
      {/* Radial converging cobblestone mortar lines toward vanishing point (343, 212) */}
      {[-1.0, -0.72, -0.45, -0.2, 0.0, 0.22, 0.48, 0.75, 1.0].map((f, i) => (
        <line
          key={`col-${i}`}
          x1={(343 + f * 124).toFixed(1)}
          y1="246"
          x2={(343 + f * 392).toFixed(1)}
          y2="404"
          stroke="#141211"
          strokeWidth="0.95"
          opacity="0.46"
        />
      ))}

      {/* Damp mud curbs hugging base of flanking buildings */}
      <path d="M126,246 L216,246 Q178,292 86,388 L-30,388 Z" fill="#1F1915" opacity="0.68" />
      <path d="M470,246 L560,246 L716,388 L600,388 Q508,292 470,246 Z" fill="#1D1714" opacity="0.68" />

      {/* Organic amber-lit damp alley puddles reflecting wrought-iron lanterns */}
      <ellipse cx="222" cy="316" rx="56" ry="12" fill={`url(#${idPrefix}-puddle-l)`} />
      <ellipse cx="468" cy="322" rx="54" ry="11" fill={`url(#${idPrefix}-puddle-r)`} />

      {/* ==================== LEFT FLANKING 2.5D BUILDING ==================== */}
      <g>
        {/* Main perspective wall retreating toward alley mouth */}
        <polygon points="-32,-16 196,68 196,262 -32,390" fill={`url(#${idPrefix}-left-wall)`} stroke="#110E0D" strokeWidth="1.4" />
        {/* Weathered brick courses receding in perspective */}
        {Array.from({ length: 14 }).map((_, i) => {
          const yL = 12 + i * 26;
          const yR = 76 + i * 13.5;
          return <line key={`lb-${i}`} x1="-26" y1={yL} x2="194" y2={yR} stroke="#15110F" strokeWidth="0.85" opacity="0.45" />;
        })}
        {/* Timber vertical pilasters grounding 2.5D depth bays */}
        <polygon points="94,32 106,36 106,312 94,320" fill="#1E1815" stroke="#0F0C0B" strokeWidth="1.0" />
        <polygon points="186,65 198,69 198,262 186,268" fill="#171311" stroke="#0E0B0A" strokeWidth="1.0" />

        {/* Perspective-skewed recessed upper & lower multi-pane windows */}
        <g transform="translate(22, 68) skewY(20)">
          <RealisticMultiPaneWindow
            x={0}
            y={0}
            w={48}
            h={60}
            idPrefix={`${idPrefix}-lw1`}
            variant="warm"
            cols={2}
            rows={2}
            curtains
            frameColor="#231D18"
            sillColor="#5E5247"
          />
        </g>
        <g transform="translate(120, 114) skewY(20) scale(0.76)">
          <RealisticMultiPaneWindow
            x={0}
            y={0}
            w={46}
            h={56}
            idPrefix={`${idPrefix}-lw2`}
            variant="dusk"
            cols={2}
            rows={2}
            curtains={false}
            frameColor="#211C18"
            sillColor="#524940"
          />
        </g>

        {/* Corrugated tin sloped awning overhang (top plane + shaded soffit + corbels + ribs) */}
        <polygon points="-24,180 184,196 168,214 -24,208" fill="#151110" opacity="0.86" />
        <polygon points="-28,158 184,184 184,196 -28,180" fill="#2A2626" stroke="#0F0D0D" strokeWidth="1.2" />
        {[12, 46, 80, 114, 148].map((rx) => (
          <line key={`lr-${rx}`} x1={rx} y1={162 + rx * 0.12} x2={rx - 6} y2={182 + rx * 0.08} stroke="#443F3E" strokeWidth="0.9" opacity="0.58" />
        ))}
        {[24, 96, 162].map((bx) => (
          <line key={`lc-${bx}`} x1={bx} y1={184 + bx * 0.08} x2={bx - 12} y2={208 + bx * 0.08} stroke="#231A15" strokeWidth="3.0" />
        ))}

        {/* Rusted rain drainpipe along vertical seam */}
        <rect x="176" y="72" width="6.5" height="198" fill="#2B2E32" stroke="#101214" strokeWidth="1.0" />
        {[110, 162, 224].map((by) => (
          <rect key={by} x="174" y={by} width="10.5" height="3.2" fill="#1A1C1F" />
        ))}
      </g>

      {/* ==================== RIGHT FLANKING 2.5D BUILDING ==================== */}
      <g>
        <polygon points="718,-16 490,68 490,262 718,390" fill={`url(#${idPrefix}-right-wall)`} stroke="#110E0D" strokeWidth="1.4" />
        {Array.from({ length: 14 }).map((_, i) => {
          const yR = 12 + i * 26;
          const yL = 76 + i * 13.5;
          return <line key={`rb-${i}`} x1="712" y1={yR} x2="492" y2={yL} stroke="#14100E" strokeWidth="0.85" opacity="0.45" />;
        })}
        <polygon points="580,36 592,32 592,320 580,312" fill="#1A1513" stroke="#0E0B0A" strokeWidth="1.0" />
        <polygon points="488,69 500,65 500,268 488,262" fill="#151110" stroke="#0E0B0A" strokeWidth="1.0" />

        {/* Perspective-skewed recessed windows on right brick wall */}
        <g transform="translate(616, 86) skewY(-20)">
          <RealisticMultiPaneWindow
            x={0}
            y={0}
            w={48}
            h={60}
            idPrefix={`${idPrefix}-rw1`}
            variant="warm"
            cols={2}
            rows={2}
            curtains
            frameColor="#231D18"
            sillColor="#5E5247"
          />
        </g>
        <g transform="translate(524, 128) skewY(-20) scale(0.76)">
          <RealisticMultiPaneWindow
            x={0}
            y={0}
            w={46}
            h={56}
            idPrefix={`${idPrefix}-rw2`}
            variant="cool"
            cols={2}
            rows={2}
            curtains={false}
            frameColor="#201B18"
            sillColor="#4D4844"
          />
        </g>

        {/* Corrugated right awning overhang with underside soffit & brackets */}
        <polygon points="710,180 502,196 518,214 710,208" fill="#141010" opacity="0.86" />
        <polygon points="714,158 502,184 502,196 714,180" fill="#282424" stroke="#0F0D0D" strokeWidth="1.2" />
        {[536, 570, 604, 638, 672].map((rx) => (
          <line key={`rr-${rx}`} x1={rx} y1={184 - (rx - 502) * 0.12} x2={rx + 6} y2={198 - (rx - 502) * 0.08} stroke="#423D3C" strokeWidth="0.9" opacity="0.58" />
        ))}
        {[524, 594, 662].map((bx) => (
          <line key={`rc-${bx}`} x1={bx} y1={198 - (bx - 502) * 0.08} x2={bx + 12} y2={220 - (bx - 502) * 0.08} stroke="#211814" strokeWidth="3.0" />
        ))}

        {/* Protruding weathered wooden signpost clear of hanging laundry */}
        <g transform="translate(502, 160)">
          <line x1="0" y1="0" x2="-34" y2="0" stroke="#1C1510" strokeWidth="3.2" />
          <polygon points="-58,-6 -16,-6 -16,15 -58,15 -62,4.5" fill="#4E3927" stroke="#18110C" strokeWidth="1.2" />
          <polygon points="-16,-6 -12,-3.5 -12,17.5 -16,15" fill="#2A1E15" stroke="#140E0A" strokeWidth="0.9" />
          <text x="-37" y="3.8" textAnchor="middle" fill="#F0DFC2" fontSize="5.4" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.55">
            SEAM
          </text>
          <text x="-37" y="10.8" textAnchor="middle" fill="#D4BE98" fontSize="4.6" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.4">
            ALLEY
          </text>
        </g>

        <rect x="502" y="72" width="6.5" height="198" fill="#272A2E" stroke="#0E1012" strokeWidth="1.0" />
      </g>

      {/* ==================== HANGING CLOTHESLINES ==================== */}
      {showClotheslines && (
        <g opacity="0.92">
          <AlleyClotheslineProp x1={120} y1={70} x2={560} y2={62} sag={34} swayPhase={frame.swayPhase} />
          <AlleyClotheslineProp
            x1={174}
            y1={108}
            x2={508}
            y2={112}
            sag={24}
            swayPhase={frame.swayPhase + 1.8}
            tintSet={["#6A5A4E", "#8A8277", "#505A66", "#7F6D5A"]}
          />
        </g>
      )}

      {/* ==================== 2.5D WOODEN MARKET STALLS ==================== */}
      {showStalls && (
        <g>
          <g transform="translate(114, 246) scale(0.92)">
            <AlleyMarketStallProp side="left" awningColor="#6A342B" />
          </g>
          <g transform="translate(572, 248) scale(0.92)">
            <AlleyMarketStallProp side="right" awningColor="#3C4E47" />
          </g>
        </g>
      )}

      {/* ==================== BUSTLING PASSERSBY (REAL 2.5D RIGS + BASKETS) ==================== */}
      {showPassersby && (
        <g>
          {SHOT14_PASSERSBY.map((p) => {
            const u = (frame.progress * p.strideSpeed + p.phaseOffset) % 1;
            const px = p.startX + (p.endX - p.startX) * u;
            const facing: 1 | -1 = p.endX >= p.startX ? 1 : -1;
            const cyc = (frame.walkCycle * p.strideSpeed * 2 + p.phaseOffset * 5) * Math.PI * 2;
            const s = Math.sin(cyc);
            const c = Math.cos(cyc);
            const bobY = p.y - Math.abs(s) * 2.8 * p.scale;
            const def = DISTRICT_12_NPC_DEFS[p.defIndex % DISTRICT_12_NPC_DEFS.length];
            return (
              <g key={p.id} transform={`translate(${px.toFixed(1)}, ${bobY.toFixed(1)})`}>
                {/* Grounded AO contact shadow */}
                <ellipse cx="0" cy={(p.y - bobY + 1).toFixed(1)} rx={(20 * p.scale).toFixed(1)} ry={(4 * p.scale).toFixed(1)} fill="#0B0908" opacity="0.52" />
                <CharacterRig
                  characterId="beetee"
                  definitionOverride={def}
                  pose="center"
                  side={facing === 1 ? "right" : "left"}
                  facingOverride={facing}
                  x={0}
                  y={0}
                  scale={p.scale}
                  animate={false}
                  hearthGlow={false}
                  silhouetteMode={silhouetteMode}
                  idPrefix={`${idPrefix}-npc-${p.id}`}
                  frameOverride={{
                    ...NEUTRAL_CUTOUT_FRAME,
                    bodyTiltDeg: facing * 3.5 + s * 1.4,
                    headTiltDeg: s * 1.8,
                    leftFootX: s * 5.2,
                    leftFootY: Math.min(0, -c * 3.2),
                    rightFootX: -s * 5.2,
                    rightFootY: Math.min(0, c * 3.2),
                    armPose: p.basket ? "reach" : "down",
                    handSwap: "default",
                    leftArmAngleDelta: p.basket ? 22 : s * 16,
                    rightArmAngleDelta: p.basket ? -10 : -s * 16,
                  }}
                />
                {p.basket && (
                  <g transform={`translate(${(facing * 16 * p.scale).toFixed(1)}, ${(-28 * p.scale).toFixed(1)}) scale(${(p.scale * 0.85).toFixed(2)})`}>
                    <VegetableBasketProp tint={p.basketTint} />
                  </g>
                )}
              </g>
            );
          })}
        </g>
      )}

      {/* ==================== 3 WROUGHT-IRON LANTERNS (SYNCED 1:1 TO GLSL) ==================== */}
      <g transform="translate(154, 105)">
        <HangingAlleyLanternProp
          idPrefix={`${idPrefix}-lan-l`}
          armDir={1}
          swayDeg={lanternSway}
          flicker={frame.lanternFlicker}
        />
      </g>
      <g transform="translate(526, 115)">
        <HangingAlleyLanternProp
          idPrefix={`${idPrefix}-lan-r`}
          armDir={-1}
          swayDeg={-lanternSway * 0.9}
          flicker={frame.lanternFlicker * 0.97}
        />
      </g>
      <g transform="translate(342, 152) scale(0.72)">
        <HangingAlleyLanternProp
          idPrefix={`${idPrefix}-lan-c`}
          armDir={1}
          swayDeg={lanternSway * 0.6}
          flicker={frame.lanternFlicker * 0.94}
        />
      </g>
    </g>
  );
};
