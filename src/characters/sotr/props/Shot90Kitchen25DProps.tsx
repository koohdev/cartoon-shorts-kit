import React from "react";
import { type Shot90FrameState } from "../../../logic/sotrShot90State";

interface ExteriorProps {
  idPrefix: string;
  frame: Shot90FrameState;
  showRain?: boolean;
}

/**
 * Reusable 2.5D Victors' Village / Seam exterior seen through the recessed paned window:
 *   - Translucent storm-to-dawn atmospheric wash over live HdriSkyCanvas
 *   - Layered misty Appalachian ridges
 *   - THREE true 2.5D houses (front wall + shaded side return wall + sloped pitched roof + chimney + lit mullion windows)
 *   - Multi-tier jagged swaying Seam pines (Winter Camp silhouette lineage)
 *   - Diagonal pouring rain streaks & glistening glass-pane rain droplets
 *   - Breaking golden-rose sunrise rays creeping over the eastern ridge
 */
export const VictorsWindowExterior25D: React.FC<ExteriorProps> = ({
  idPrefix,
  frame,
  showRain = true,
}) => {
  const s = frame.sunriseGlow;
  const rainShift = frame.rainPhase * 68;
  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-storm-dawn`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor={s > 0.35 ? "#2B3C54" : "#152333"} stopOpacity={0.62 - s * 0.24} />
          <stop offset="52%" stopColor={s > 0.35 ? "#B86E58" : "#263F56"} stopOpacity={0.46 + s * 0.14} />
          <stop offset="100%" stopColor={s > 0.35 ? "#E6A566" : "#182838"} stopOpacity={0.58 + s * 0.18} />
        </linearGradient>
        <radialGradient id={`${idPrefix}-dawn-orb`} cx="72%" cy="68%" r="58%">
          <stop offset="0%" stopColor="#FFF0B8" stopOpacity={(0.10 + s * 0.78).toFixed(2)} />
          <stop offset="34%" stopColor="#FFA260" stopOpacity={(0.06 + s * 0.48).toFixed(2)} />
          <stop offset="100%" stopColor="#4A3852" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Atmospheric storm-to-sunrise wash over live HDRI sky */}
      <rect x="44" y="42" width="212" height="196" fill={`url(#${idPrefix}-storm-dawn)`} />
      <rect x="44" y="42" width="212" height="196" fill={`url(#${idPrefix}-dawn-orb)`} />

      {/* Distant misty Appalachian Seam ridges */}
      <path d="M36,162 Q92,130 148,148 T268,136 L268,244 L36,244 Z" fill={s > 0.4 ? "#363345" : "#1A2838"} />
      <path d="M36,184 Q102,162 168,176 T268,168 L268,244 L36,244 Z" fill={s > 0.4 ? "#262834" : "#121E2A"} />

      {/* === TRUE 2.5D NEIGHBORING VICTORS' VILLAGE HOUSES (front + shaded side wall + pitched roof + chimney) === */}
      {/* Far 2.5D House (left ridge) */}
      <g transform="translate(88, 174) scale(0.76)">
        <polygon points="-24,0 10,0 10,28 -24,28" fill="#3B424A" stroke="#14181E" strokeWidth="1" />
        <polygon points="10,0 28,-7 28,20 10,28" fill="#232830" stroke="#10141A" strokeWidth="1" />
        {/* Pitched gabled roof + chimney */}
        <polygon points="-28,1 -7,-19 14,1" fill="#2A2628" stroke="#121012" strokeWidth="1" />
        <polygon points="-7,-19 14,1 32,-6 12,-24" fill="#1C1A1D" stroke="#0E0D10" strokeWidth="1" />
        <rect x="12" y="-26" width="6" height="12" fill="#473A34" stroke="#14100E" strokeWidth="0.8" />
        <rect x="-15" y="8" width="7" height="9" fill="#FFCA6B" opacity="0.65" />
        <rect x="-1" y="8" width="6" height="9" fill="#21262E" stroke="#101318" strokeWidth="0.7" />
        <rect x="16" y="4" width="6" height="8" fill="#FFB957" opacity="0.45" />
      </g>

      {/* Mid 2.5D Victors' Village House (right center, warm morning porch lamp) */}
      <g transform="translate(184, 172) scale(0.92)">
        {/* Front limestone facade */}
        <polygon points="-26,0 12,0 12,34 -26,34" fill="#4D5054" stroke="#16191D" strokeWidth="1.1" />
        {/* Shaded right return wall (24% darker!) */}
        <polygon points="12,0 32,-9 32,24 12,34" fill="#2B2E34" stroke="#111317" strokeWidth="1.1" />
        {/* Sloped pitched shingle roof + overhanging eaves */}
        <polygon points="-31,1 -7,-22 16,1" fill="#322B2B" stroke="#141112" strokeWidth="1.1" />
        <polygon points="-7,-22 16,1 36,-8 14,-28" fill="#1F1B1D" stroke="#0F0D0E" strokeWidth="1.1" />
        {/* Brick chimney & subtle dawn smoke */}
        <polygon points="16,-22 23,-22 23,-34 16,-34" fill="#523C36" stroke="#17110F" strokeWidth="0.9" />
        <path
          d={`M20,-35 Q${26 + Math.sin(frame.localTimeSec) * 4},-44 ${33 + Math.sin(frame.localTimeSec * 0.8) * 6},-50`}
          fill="none"
          stroke="#C9D4DE"
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.22"
        />
        {/* Lit & shuttered mullion windows */}
        <rect x="-18" y="8" width="9" height="11" fill="#FFD37A" opacity="0.72" stroke="#1D1A18" strokeWidth="0.9" />
        <line x1="-13.5" y1="8" x2="-13.5" y2="19" stroke="#2D231C" strokeWidth="0.8" />
        <rect x="-2" y="8" width="9" height="11" fill="#20262E" stroke="#121418" strokeWidth="0.9" />
        {/* Front doorway step */}
        <rect x="-11" y="23" width="9" height="11" fill="#2E2018" stroke="#120C08" strokeWidth="0.8" />
        <rect x="19" y="5" width="7" height="10" fill="#FFBC5E" opacity="0.48" stroke="#141210" strokeWidth="0.8" />
        {/* Subtle warm sunrise edge rim kissing roof eave */}
        <line x1="-7" y1="-22" x2="16" y2="1" stroke="#FFBC7A" strokeWidth="1.2" opacity={(0.12 + s * 0.58).toFixed(2)} />
      </g>

      {/* Near small Seam gable cottage corner (far left) */}
      <g transform="translate(56, 198) scale(0.84)">
        <polygon points="-20,0 14,0 14,32 -20,32" fill="#32383D" stroke="#121518" strokeWidth="1" />
        <polygon points="14,0 28,-8 28,22 14,32" fill="#1E2228" stroke="#0E1014" strokeWidth="1" />
        <polygon points="-24,1 -3,-16 17,1" fill="#262426" stroke="#100F10" strokeWidth="1" />
        <polygon points="-3,-16 17,1 32,-7 12,-22" fill="#181719" stroke="#0C0B0C" strokeWidth="1" />
        <rect x="-4" y="9" width="8" height="10" fill="#FFBE66" opacity="0.52" stroke="#181410" strokeWidth="0.8" />
      </g>

      {/* Ground haze mist band separating houses from foreground pines */}
      <rect x="44" y="192" width="212" height="46" fill={s > 0.35 ? "#9C6E5A" : "#182A3A"} opacity="0.22" />

      {/* Swaying multi-tier jagged Seam pines */}
      <g transform={`translate(76, 240) rotate(${frame.pineSwayDeg.toFixed(2)})`}>
        <rect x="-3" y="-12" width="6" height="16" fill="#080F16" />
        <polygon points="0,-108 -13,-76 -6,-78 -22,-48 -11,-50 -32,-16 -15,-18 -36,6 36,6 15,-18 32,-16 11,-50 22,-48 6,-78 13,-76" fill="#0C1720" />
        <path d="M2,-106 L12,-76 M8,-74 L21,-48 M12,-46 L30,-16" stroke="#FFC987" strokeWidth="1.2" opacity={(0.12 + s * 0.65).toFixed(2)} />
      </g>
      <g transform={`translate(232, 242) rotate(${(frame.pineSwayDeg * 1.18).toFixed(2)})`}>
        <rect x="-3.5" y="-14" width="7" height="18" fill="#060B11" />
        <polygon points="0,-122 -15,-86 -7,-88 -26,-54 -13,-56 -36,-20 -17,-22 -40,8 40,8 17,-22 36,-20 13,-56 26,-54 7,-88 15,-86" fill="#09131C" />
        <path d="M-2,-120 L-14,-86 M-8,-84 L-24,-54 M-13,-52 L-34,-20" stroke="#FFB975" strokeWidth="1.3" opacity={(0.10 + s * 0.52).toFixed(2)} />
      </g>

      {/* Diagonal pouring rain streaks & glistening glass droplets */}
      {showRain && (
        <g pointerEvents="none">
          <g stroke={s > 0.45 ? "#FFE5C2" : "#B8E0FA"} strokeLinecap="round" opacity={0.44 - s * 0.10}>
            {Array.from({ length: 24 }, (_, idx) => {
              const bx = 46 + ((idx * 23 + rainShift * 0.45) % 218);
              const by = 44 + ((idx * 37 + rainShift * 2.2) % 192);
              return <line key={idx} x1={bx} y1={by} x2={bx - 8} y2={by + 20} strokeWidth={idx % 3 === 0 ? 1.15 : 0.72} />;
            })}
          </g>
          {/* Running vertical water beads on outer glass */}
          <g fill="#E6F5FF" opacity="0.48">
            {[62, 92, 118, 152, 178, 206, 228, 244].map((gx, i) => {
              const gy = 48 + ((i * 29 + frame.localTimeSec * (16 + (i % 3) * 7)) % 180);
              return (
                <g key={gx}>
                  <line x1={gx} y1={Math.max(44, gy - 14)} x2={gx} y2={gy} stroke="#CFEAFF" strokeWidth="0.7" opacity="0.32" />
                  <ellipse cx={gx} cy={gy} rx="1.4" ry="2.2" />
                </g>
              );
            })}
          </g>
        </g>
      )}

      {/* Subtle glass pane reflection sheen */}
      <polygon points="56,42 96,42 62,238 44,238" fill="#B5E2FF" opacity="0.06" />
      <polygon points="168,42 186,42 152,238 134,238" fill={s > 0.35 ? "#FFD8A8" : "#D4ECFF"} opacity={0.05 + s * 0.08} />
    </g>
  );
};

interface ShellProps {
  idPrefix: string;
  frame: Shot90FrameState;
  showRain?: boolean;
}

/**
 * True 5-plane perspective 2.5D Victors' Village Kitchen Shell (vanishing point ~356, 166):
 *   - Sloped dark timber ceiling & exposed rafters converging inward
 *   - Angled left/right shaded return walls (18–26% darker than back wall)
 *   - Peeling damask wallpaper, damp ceiling stain, wainscot paneling & perspective floorboards
 *   - Recessed beveled paned window cutout (`fillRule="evenodd"`) showing VictorsWindowExterior25D
 *   - Protruding 2.5D wall cabinets & lower sideboard with underside soffit shadow + cookware
 */
export const VictorsKitchenShell25D: React.FC<ShellProps> = ({
  idPrefix,
  frame,
  showRain = true,
}) => {
  const s = frame.sunriseGlow;
  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-back-wall`} x1="0" y1="0" x2="1" y2="0.15">
          <stop offset="0%" stopColor="#1B2836" />
          <stop offset="52%" stopColor="#26252B" />
          <stop offset="100%" stopColor="#1E2836" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-left-return`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#101822" />
          <stop offset="100%" stopColor="#17222F" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-right-return`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#18202B" />
          <stop offset="100%" stopColor="#0E131B" />
        </linearGradient>
        <pattern id={`${idPrefix}-damask`} width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M15,3 Q22,10 15,17 Q8,10 15,3 Z" fill="#C9D4DE" opacity="0.03" />
          <path d="M0,20 Q6,26 0,30 M30,20 Q24,26 30,30" stroke="#B8AC96" strokeWidth="0.6" opacity="0.055" fill="none" />
        </pattern>
        <clipPath id={`${idPrefix}-win-clip`}>
          <rect x="44" y="42" width="212" height="196" rx="2" />
        </clipPath>
      </defs>

      {/* Plane 1: Back wall with evenodd cutout for deeply recessed paned window */}
      <path
        fillRule="evenodd"
        d="M0,0 H686 V386 H0 Z M44,42 V238 H256 V42 Z"
        fill={`url(#${idPrefix}-back-wall)`}
      />
      <path
        fillRule="evenodd"
        d="M0,0 H686 V386 H0 Z M44,42 V238 H256 V42 Z"
        fill={`url(#${idPrefix}-damask)`}
      />

      {/* Exterior vista visible THROUGH the beveled window aperture */}
      <g clipPath={`url(#${idPrefix}-win-clip)`}>
        <VictorsWindowExterior25D idPrefix={`${idPrefix}-ext`} frame={frame} showRain={showRain} />
      </g>

      {/* Plane 2: Sloped timber ceiling & perspective rafters converging toward (356, 166) */}
      <polygon points="0,0 686,0 650,30 32,30" fill="#161417" stroke="#0C0A0C" strokeWidth="1.2" />
      {[84, 210, 344, 478, 602].map((rx, i) => (
        <line
          key={rx}
          x1={rx}
          y1="0"
          x2={356 + (rx - 356) * 0.86}
          y2="30"
          stroke="#261F1C"
          strokeWidth={i === 2 ? "6" : "4.5"}
          opacity="0.72"
        />
      ))}
      {/* Ceiling crown molding strip */}
      <rect x="32" y="28" width="618" height="6" fill="#2A221E" stroke="#100C0A" strokeWidth="0.9" />

      {/* Plane 3: Shaded Left & Right Return Walls (true 2.5D box depth!) */}
      <polygon points="0,0 32,30 32,296 0,328" fill={`url(#${idPrefix}-left-return)`} stroke="#0B1016" strokeWidth="1.2" />
      <polygon points="686,0 650,30 650,296 686,328" fill={`url(#${idPrefix}-right-return)`} stroke="#090D12" strokeWidth="1.2" />

      {/* Corner AO shadow bands */}
      <rect x="32" y="30" width="12" height="266" fill="#090E14" opacity="0.34" />
      <rect x="636" y="30" width="14" height="266" fill="#080C12" opacity="0.40" />

      {/* Lower dark oak wainscoting paneling along back & side walls */}
      <polygon points="32,216 650,216 650,300 32,300" fill="#1A1719" stroke="#0E0C0E" strokeWidth="1.1" />
      {[276, 332, 388, 444, 500, 556, 608].map((wx) => (
        <rect key={wx} x={wx} y="226" width="44" height="68" rx="1.5" fill="#221E1F" stroke="#100E0F" strokeWidth="1" />
      ))}
      {/* Chair rail molding */}
      <rect x="32" y="210" width="618" height="7" fill="#33261F" stroke="#120C08" strokeWidth="0.9" />

      {/* Plane 4: Peeling wallpaper strips & damp water stains */}
      <g fill="#453D36" stroke="#1C1714" strokeWidth="0.8" opacity="0.72">
        <path d="M294,34 L318,34 L314,82 Q302,90 296,74 Z" />
        <path d="M296,74 Q310,82 320,94 L300,100 Z" fill="#635648" />
        <path d="M600,34 L624,34 L620,86 Q608,82 602,68 Z" />
      </g>
      <path d="M396,34 L408,78 L420,62 L434,90 L446,34 Z" fill="#120F0E" opacity="0.24" />

      {/* Deeply recessed 2.5D beveled wooden window jamb facets & thick damp sill */}
      <polygon points="36,36 44,42 44,238 36,246" fill="#2D231C" stroke="#140F0B" strokeWidth="0.9" />
      <polygon points="264,36 256,42 256,238 264,246" fill="#423226" stroke="#140F0B" strokeWidth="0.9" />
      <polygon points="36,36 264,36 256,42 44,42" fill="#221A15" stroke="#120D0A" strokeWidth="0.9" />
      {/* Sash mullions */}
      <g stroke="#241C17" strokeWidth="5">
        <line x1="150" y1="42" x2="150" y2="238" />
        <line x1="44" y1="114" x2="256" y2="114" />
        <line x1="44" y1="178" x2="256" y2="178" />
      </g>
      {/* Warm breaking sunrise rim + cool rain glint hugging inner bevel jamb */}
      <line x1="255" y1="44" x2="255" y2="236" stroke={s > 0.35 ? "#FFD08A" : "#7EC4EB"} strokeWidth="1.8" opacity={(0.46 + s * 0.44).toFixed(2)} />
      {/* Thick protruding 2.5D window sill with visible underside shadow */}
      <polygon points="26,238 272,238 276,249 22,249" fill="#3B2A1E" stroke="#120C08" strokeWidth="1.2" />
      <line x1="26" y1="240" x2="270" y2="240" stroke={s > 0.35 ? "#FFD89E" : "#8CC4E3"} strokeWidth="1.5" opacity={(0.42 + s * 0.46).toFixed(2)} />
      <polygon points="26,249 272,249 268,257 30,257" fill="#140E0B" opacity="0.55" />

      {/* Draped faded linen side curtains framing the window recess */}
      <path d="M16,28 C44,72 30,174 44,258 L10,258 L10,28 Z" fill="#242022" stroke="#100D0E" strokeWidth="1.1" opacity="0.95" />
      <path d="M254,28 C280,76 258,166 270,258 L286,258 L286,28 Z" fill="#1E1B1E" stroke="#100D0E" strokeWidth="1.1" opacity="0.92" />

      {/* === PROTRUDING 2.5D WALL CABINETS (two facets + underside soffit!) & HANGING COOKWARE === */}
      {/* Upper wall cupboard center-right */}
      <g transform="translate(388, 52)">
        {/* Underside soffit shadow */}
        <polygon points="0,78 164,78 158,86 -4,86" fill="#0B0A0C" opacity="0.65" />
        {/* Shaded left side return facet */}
        <polygon points="-10,6 0,0 0,78 -10,74" fill="#1C1614" stroke="#0C0A09" strokeWidth="1" />
        {/* Front oak cupboard doors */}
        <rect x="0" y="0" width="164" height="78" rx="1.5" fill="#33251D" stroke="#120C08" strokeWidth="1.2" />
        <rect x="8" y="8" width="70" height="62" fill="#291E18" stroke="#140E0A" strokeWidth="1" />
        <rect x="86" y="8" width="70" height="62" fill="#291E18" stroke="#140E0A" strokeWidth="1" />
        <circle cx="71" cy="40" r="2.2" fill="#B58A42" />
        <circle cx="93" cy="40" r="2.2" fill="#B58A42" />
        {/* Cool cyan CRT bounce kissing lower right edge */}
        <line x1="163" y1="10" x2="163" y2="76" stroke="#7AC8F5" strokeWidth="1.6" opacity="0.46" />
        {/* Hanging iron skillet & chipped plates on underside rail */}
        <g transform="translate(38, 86)">
          <line x1="0" y1="0" x2="0" y2="20" stroke="#18191E" strokeWidth="3.6" strokeLinecap="round" />
          <circle cx="0" cy="34" r="14" fill="#191920" stroke="#0B0B0F" strokeWidth="1.2" />
          <circle cx="0" cy="34" r="10.5" fill="#262328" />
        </g>
        <g transform="translate(88, 86)">
          <ellipse cx="0" cy="6" rx="12" ry="8.5" fill="#232D36" stroke="#0E1218" strokeWidth="1" />
          <path d="M-8,-2 C-8,-9 8,-9 8,-2" fill="none" stroke="#161C22" strokeWidth="2" />
        </g>
      </g>

      {/* Vintage stopped District 12 round wall clock near midnight */}
      <g transform="translate(324, 96)">
        <circle cx="0" cy="0" r="20" fill="#322117" stroke="#120C08" strokeWidth="1.8" />
        <circle cx="0" cy="0" r="15.5" fill="#C9BFA4" stroke="#59472E" strokeWidth="1" />
        <line x1="0" y1="0" x2="-2.5" y2="-9.5" stroke="#1A1512" strokeWidth="2" strokeLinecap="round" />
        <line x1="0" y1="0" x2="7.5" y2="-5.5" stroke="#1A1512" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="0" cy="0" r="1.8" fill="#8C5824" />
        {/* Subtle CRT blue reflection arc */}
        <path d="M12,-14 A19,19 0 0,1 16,12" fill="none" stroke="#7AC8F5" strokeWidth="1.4" opacity="0.45" />
      </g>

      {/* Plane 5: Perspective floor strip glimpsed beneath furniture */}
      <polygon points="0,328 32,296 650,296 686,328 686,386 0,386" fill="#171210" />
      {[80, 175, 275, 360, 450, 540, 620].map((fx) => (
        <line key={fx} x1={356 + (fx - 356) * 0.8} y1="296" x2={fx} y2="386" stroke="#0C0908" strokeWidth="1" opacity="0.65" />
      ))}

      {/* Right-side warm-cool CRT wall wash right behind the television */}
      <ellipse
        cx="556"
        cy="196"
        rx="118"
        ry="88"
        fill="#56AEE6"
        opacity={(0.12 * frame.tvFlicker).toFixed(2)}
        pointerEvents="none"
      />
    </g>
  );
};
