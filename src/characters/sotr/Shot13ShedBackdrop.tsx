import React from "react";
import { type Shot13FrameState } from "../../logic/sotrShot13State";
import { Shot13Exterior25D } from "./props/Shot13Exterior25D";
import { CopperLiquorStillProp, MoonshineJugProp } from "./props/Shot13ShedProps";
import { OakLiquorBarrelProp } from "./props/Shot13ShedStructureProps";

interface Shot13ShedBackdropProps {
  idPrefix: string;
  frame: Shot13FrameState;
  showStillAndBarrels: boolean;
  showAlleyAndMiners: boolean;
}

/**
 * True 5-plane perspective 2.5D interior for Hattie Meeny's hidden District 12
 * liquor back-shed (strictly following docs/ENV_25D_ROOM_AND_EXTERIOR_SPEC.md):
 *   - Inset back wall (x=104..582, y=44..314) converging to vanishing point (343, 162)
 *   - Angled left/right return walls (~22–24% darker), trapezoidal ceiling rafters & floorboards
 *   - `fillRule="evenodd"` window & doorway cutouts revealing live HdriSkyCanvas + Shot13Exterior25D
 *   - Recessed perspective window jambs, deep projecting wooden sill, 3-step doorframe bevels,
 *     and heavy plank side door swung inward at a 2.5D angle
 *   - 2.5D back-wall shelf, chalk tally board, copper liquor still, catching jug & oak barrels
 */
export const Shot13ShedBackdrop: React.FC<Shot13ShedBackdropProps> = ({
  idPrefix,
  frame,
  showStillAndBarrels,
  showAlleyAndMiners,
}) => {
  const backPlanksY = [66, 90, 114, 138, 162, 186, 210, 234, 258, 282, 304];
  const floorSeams = [
    { topX: 104, botX: -228 },
    { topX: 152, botX: -111 },
    { topX: 200, botX: 11 },
    { topX: 248, botX: 133 },
    { topX: 296, botX: 245 },
    { topX: 344, botX: 344 },
    { topX: 392, botX: 443 },
    { topX: 440, botX: 560 },
    { topX: 488, botX: 682 },
    { topX: 536, botX: 799 },
    { topX: 582, botX: 923 },
  ];
  const rafters = [
    { topX: -223, botX: 104 },
    { topX: -2, botX: 184 },
    { topX: 196, botX: 264 },
    { topX: 343, botX: 343 },
    { topX: 490, botX: 422 },
    { topX: 688, botX: 502 },
    { topX: 909, botX: 582 },
  ];

  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-back-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3D2B20" />
          <stop offset="55%" stopColor="#332219" />
          <stop offset="100%" stopColor="#241711" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-left-wall`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#221710" />
          <stop offset="68%" stopColor="#2B1D14" />
          <stop offset="100%" stopColor="#1B120C" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-right-wall`} x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="#1E1510" />
          <stop offset="72%" stopColor="#271B14" />
          <stop offset="100%" stopColor="#18100B" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-ceiling`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1A110C" />
          <stop offset="100%" stopColor="#2C1D15" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#281A12" />
          <stop offset="48%" stopColor="#3D281B" />
          <stop offset="100%" stopColor="#21140E" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-ao-left`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#090605" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#090605" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-ao-right`} x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="#090605" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#090605" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-ao-top`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#080504" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#080504" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-alley-mist`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9AB0BC" stopOpacity="0.10" />
          <stop offset="65%" stopColor="#7A8F9B" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#46545D" stopOpacity="0.46" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-win-sun`} x1="0" y1="0" x2="0.18" y2="1">
          <stop offset="0%" stopColor="#C8DFE8" stopOpacity="0.15" />
          <stop offset="46%" stopColor="#A9C4D1" stopOpacity="0.075" />
          <stop offset="82%" stopColor="#8AA3B0" stopOpacity="0.015" />
          <stop offset="100%" stopColor="#8AA3B0" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${idPrefix}-ext-clip`}>
          <rect x="242" y="72" width="176" height="122" />
          <rect x="486" y="90" width="92" height="228" />
        </clipPath>
        <radialGradient id={`${idPrefix}-fire-floor`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF7A26" stopOpacity={0.28 * frame.fireFlicker} />
          <stop offset="60%" stopColor="#C95214" stopOpacity={0.10 * frame.fireFlicker} />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Exterior 2.5D Seam alley vista + live HDRI sky visible cleanly through window & door cutouts */}
      <g clipPath={`url(#${idPrefix}-ext-clip)`}>
        <Shot13Exterior25D
          idPrefix={idPrefix}
          frame={frame}
          showAlleyAndMiners={showAlleyAndMiners}
          clipKey="ext"
        />
      </g>

      {/* Back wall with true fillRule="evenodd" cutouts for dusty window (248..412, 78..188) & side door (492..572, 96..314) */}
      <path
        fillRule="evenodd"
        fill={`url(#${idPrefix}-back-wall)`}
        stroke="#150E0A"
        strokeWidth="1.2"
        d="M104,44 L582,44 L582,314 L104,314 Z M248,78 L412,78 L412,188 L248,188 Z M492,96 L572,96 L572,314 L492,314 Z"
      />
      {/* Horizontal clapboard planks on back wall (clipped cleanly outside window & door) */}
      <g pointerEvents="none" opacity="0.52">
        {backPlanksY.map((py) => (
          <React.Fragment key={py}>
            <line x1="104" y1={py} x2={py >= 78 && py <= 188 ? 248 : py >= 96 ? 492 : 582} y2={py} stroke="#170E09" strokeWidth="1.15" />
            {py >= 78 && py <= 188 && (
              <line x1="412" y1={py} x2={py >= 96 ? 492 : 582} y2={py} stroke="#170E09" strokeWidth="1.15" />
            )}
            {py >= 96 && py <= 314 && (
              <line x1="572" y1={py} x2="582" y2={py} stroke="#170E09" strokeWidth="1.15" />
            )}
          </React.Fragment>
        ))}
        {/* Vertical framing studs */}
        {[174, 244, 416, 488].map((sx) => (
          <line key={sx} x1={sx} y1="44" x2={sx} y2={sx === 244 || sx === 416 ? 78 : 314} stroke="#1C120C" strokeWidth="2.2" opacity="0.45" />
        ))}
      </g>

      {/* Angled Left Return Wall extended past camera pan bounds (x=-190..104) */}
      <polygon points="-190,-80 104,44 104,314 -190,438" fill={`url(#${idPrefix}-left-wall)`} stroke="#140D09" strokeWidth="1.2" />
      {[0.14, 0.28, 0.42, 0.56, 0.70, 0.84].map((t) => (
        <line
          key={`lw-${t}`}
          x1="-190"
          y1={-80 + t * 518}
          x2="104"
          y2={44 + t * 270}
          stroke="#130C08"
          strokeWidth="1.15"
          opacity="0.62"
        />
      ))}
      <line x1="-190" y1="357" x2="104" y2="278" stroke="#160F0B" strokeWidth="2.2" opacity="0.5" />

      {/* Angled Right Return Wall extended past camera pan bounds (x=582..876) */}
      <polygon points="582,44 876,-80 876,438 582,314" fill={`url(#${idPrefix}-right-wall)`} stroke="#140D09" strokeWidth="1.2" />
      {[0.14, 0.28, 0.42, 0.56, 0.70, 0.84].map((t) => (
        <line
          key={`rw-${t}`}
          x1="582"
          y1={44 + t * 270}
          x2="876"
          y2={-80 + t * 518}
          stroke="#110A07"
          strokeWidth="1.15"
          opacity="0.64"
        />
      ))}

      {/* Trapezoidal Perspective Ceiling & Heavy Converging Timber Rafters extended past pan bounds */}
      <polygon points="-190,-80 876,-80 582,44 104,44" fill={`url(#${idPrefix}-ceiling)`} stroke="#120B07" strokeWidth="1.2" />
      <line x1="-100" y1="-42" x2="786" y2="-42" stroke="#110B07" strokeWidth="2.6" opacity="0.72" />
      <line x1="-12" y1="-4" x2="698" y2="-4" stroke="#110B07" strokeWidth="2.4" opacity="0.7" />
      <line x1="48" y1="18" x2="638" y2="18" stroke="#110B07" strokeWidth="2.2" opacity="0.72" />
      <line x1="76" y1="31" x2="610" y2="31" stroke="#110B07" strokeWidth="1.6" opacity="0.62" />
      {rafters.map((r, i) => (
        <g key={i}>
          <line x1={r.topX} y1="-80" x2={r.botX} y2="44" stroke="#120B08" strokeWidth="8.5" />
          <line x1={r.topX - 1.5} y1="-80" x2={r.botX - 1.5} y2="44" stroke="#3D2A1F" strokeWidth="2.2" opacity="0.65" />
        </g>
      ))}
      {/* Main rear collar beam & corner braces */}
      <rect x="98" y="38" width="490" height="10" fill="#2A1C13" stroke="#110B08" strokeWidth="1.1" />
      <polygon points="104,48 136,48 104,80" fill="#221710" stroke="#110B08" strokeWidth="1" />
      <polygon points="582,48 550,48 582,80" fill="#221710" stroke="#110B08" strokeWidth="1" />

      {/* Trapezoidal Perspective Floorboards extended past pan bounds */}
      <polygon points="104,314 582,314 876,438 876,480 -190,480 -190,438" fill={`url(#${idPrefix}-floor)`} stroke="#120B08" strokeWidth="1.2" />
      {[328, 344, 362, 378, 400, 424, 448, 470].map((fy) => (
        <line key={fy} x1="-190" y1={fy} x2="876" y2={fy} stroke="#180F0A" strokeWidth="1" opacity="0.58" />
      ))}
      {floorSeams.map((s, i) => (
        <line key={i} x1={s.topX} y1="314" x2={s.botX} y2="480" stroke="#170E09" strokeWidth="1.35" opacity="0.72" />
      ))}
      {/* Floor plank baseboards */}
      <rect x="104" y="307" width="388" height="8" fill="#1E140E" stroke="#110B08" strokeWidth="0.9" />
      <rect x="572" y="307" width="10" height="8" fill="#1E140E" />
      {/* Subtle firebox floor glow */}
      <ellipse cx="118" cy="340" rx="112" ry="26" fill={`url(#${idPrefix}-fire-floor)`} pointerEvents="none" />

      {/* Corner & Ceiling Ambient Occlusion Gradients */}
      <rect x="104" y="44" width="32" height="270" fill={`url(#${idPrefix}-ao-left)`} pointerEvents="none" />
      <rect x="550" y="44" width="32" height="270" fill={`url(#${idPrefix}-ao-right)`} pointerEvents="none" />
      <rect x="104" y="44" width="478" height="26" fill={`url(#${idPrefix}-ao-top)`} pointerEvents="none" />

      {/* Recessed Perspective Window Reveal Jambs, Projecting Wooden Sill & Dusty Panes */}
      <g>
        {/* Inner perspective reveal facets */}
        <polygon points="242,72 418,72 412,78 248,78" fill="#1C120C" stroke="#120B07" strokeWidth="0.8" />
        <polygon points="242,72 248,78 248,188 242,192" fill="#2A1C13" stroke="#120B07" strokeWidth="0.8" />
        <polygon points="418,72 412,78 412,188 418,192" fill="#261911" stroke="#120B07" strokeWidth="0.8" />
        {/* Faint dusty glass sheen + diagonal sunbeam wash */}
        <polygon points="248,78 292,78 264,188 248,188" fill="#FFFFFF" opacity="0.06" pointerEvents="none" />
        <polygon points="348,78 378,78 352,188 326,188" fill="#FFFFFF" opacity="0.05" pointerEvents="none" />
        {/* Mullion crossbars */}
        <rect x="328" y="78" width="5" height="110" fill="#2D1E15" stroke="#140D09" strokeWidth="0.7" />
        <rect x="248" y="131" width="164" height="5" fill="#2D1E15" stroke="#140D09" strokeWidth="0.7" />
        <rect x="288" y="78" width="2.4" height="110" fill="#261911" />
        <rect x="370" y="78" width="2.4" height="110" fill="#261911" />
        {/* Deep projecting beveled wooden windowsill + drop shadow */}
        <rect x="236" y="194" width="188" height="7" fill="#120C08" opacity="0.55" />
        <polygon points="236,188 424,188 430,194 230,194" fill="#593D2B" stroke="#170F0A" strokeWidth="1" />
        <rect x="230" y="194" width="200" height="6" fill="#3B271B" stroke="#140C08" strokeWidth="1" />
        {/* Soft feathered diagonal window light shaft fading smoothly out under the bench */}
        <polygon points="248,188 412,188 468,366 218,366" fill={`url(#${idPrefix}-win-sun)`} pointerEvents="none" />
      </g>

      {/* Recessed 3-Stepped Perspective Side Doorframe & Heavy Plank Door Swung Inward */}
      <g>
        <polygon points="484,88 580,88 572,96 492,96" fill="#170F0B" stroke="#0F0906" strokeWidth="0.9" />
        <polygon points="484,88 492,96 492,314 484,318" fill="#2A1C13" stroke="#110B07" strokeWidth="0.9" />
        <polygon points="580,88 572,96 572,314 580,318" fill="#241710" stroke="#110B07" strokeWidth="0.9" />
        {/* Darkened threshold sill */}
        <polygon points="484,314 580,314 590,322 478,322" fill="#4A3528" stroke="#160F0B" strokeWidth="1" />
        {/* Heavy timber plank door swung inward at a true 2.5D angle */}
        <polygon points="572,96 622,82 622,334 572,314" fill="#362418" stroke="#140D09" strokeWidth="1.4" />
        <polygon points="622,82 629,82 629,334 622,334" fill="#1C120C" stroke="#0E0906" strokeWidth="1" />
        {[0.22, 0.44, 0.66, 0.84].map((t) => (
          <line key={`dp-${t}`} x1={572 + t * 50} y1={96 - t * 14} x2={572 + t * 50} y2={314 + t * 20} stroke="#1B110B" strokeWidth="1.1" />
        ))}
        {/* Diagonal Z-brace & cross rails */}
        <line x1="576" y1="136" x2="618" y2="128" stroke="#241710" strokeWidth="5" />
        <line x1="576" y1="274" x2="618" y2="282" stroke="#241710" strokeWidth="5" />
        <line x1="578" y1="268" x2="616" y2="134" stroke="#241710" strokeWidth="4.2" />
        {/* Forged iron strap hinges + ring latch */}
        <rect x="572" y="130" width="22" height="5" rx="1" fill="#2A2D33" stroke="#111216" strokeWidth="0.7" />
        <rect x="572" y="268" width="22" height="5" rx="1" fill="#2A2D33" stroke="#111216" strokeWidth="0.7" />
        <circle cx="614" cy="208" r="4.5" fill="none" stroke="#30343B" strokeWidth="2.1" />
      </g>

      {/* 2.5D Back-Wall Shelf (lit top deck + front fascia + shaded side corbels) */}
      <g>
        <rect x="134" y="126" width="100" height="8" fill="#140D09" opacity="0.45" />
        {/* Corbel brackets */}
        <polygon points="146,125 154,125 148,144" fill="#22160F" stroke="#110B07" strokeWidth="0.8" />
        <polygon points="212,125 220,125 214,144" fill="#22160F" stroke="#110B07" strokeWidth="0.8" />
        {/* Shelf planes */}
        <polygon points="136,112 234,112 238,118 132,118" fill="#63442F" stroke="#170F0A" strokeWidth="0.9" />
        <rect x="132" y="118" width="106" height="7" fill="#3D291C" stroke="#140D09" strokeWidth="0.9" />
        <polygon points="238,118 242,114 242,121 238,125" fill="#241710" stroke="#120B07" strokeWidth="0.8" />
        {/* Shelf props: earthenware stoneware crock, jar of corks & coiled hemp twine */}
        <path d="M148,113 L148,96 Q156,88 164,96 L164,113 Z" fill="#6B4D38" stroke="#1F140E" strokeWidth="0.9" />
        <rect x="151" y="90" width="10" height="5" rx="1" fill="#4A3426" stroke="#1B120C" strokeWidth="0.7" />
        <rect x="176" y="94" width="18" height="19" rx="2" fill="#BBD6DC" fillOpacity="0.58" stroke="#2D454E" strokeWidth="0.85" />
        <circle cx="182" cy="107" r="2.8" fill="#C4945C" />
        <circle cx="188" cy="108" r="2.6" fill="#B0804C" />
        <circle cx="185" cy="102" r="2.5" fill="#D1A26A" />
        <rect x="174" y="91" width="22" height="4" rx="1" fill="#59402C" />
        <ellipse cx="212" cy="109" rx="11" ry="4" fill="#9E7E52" stroke="#3B2B17" strokeWidth="0.8" />
        <ellipse cx="212" cy="106" rx="8.5" ry="3" fill="#B8986A" stroke="#3B2B17" strokeWidth="0.6" />
      </g>

      {/* Hanging dried herb bundle & chalk tally slate */}
      <g transform="translate(118, 60)">
        <line x1="0" y1="0" x2="0" y2="12" stroke="#7A6240" strokeWidth="1.2" />
        <path d="M-8,12 Q-12,32 -6,42 M0,12 Q0,36 2,46 M8,12 Q12,30 6,40" fill="none" stroke="#4D5E3A" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M-4,12 Q-8,26 -10,36 M4,12 Q9,24 10,34" fill="none" stroke="#6E5A3C" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      <g transform="translate(454, 108)">
        <rect x="-24" y="-14" width="48" height="32" rx="1.5" fill="#2A2D30" stroke="#4E3524" strokeWidth="3.2" />
        <text y="-3" textAnchor="middle" fill="#D9D3C4" fontSize="6.4" fontWeight="700" fontFamily="monospace" opacity="0.88">
          D12 · STILL
        </text>
        <line x1="-16" y1="4" x2="-4" y2="4" stroke="#E0D8C3" strokeWidth="0.9" opacity="0.72" />
        <line x1="-14" y1="8" x2="10" y2="8" stroke="#E0D8C3" strokeWidth="0.9" opacity="0.65" />
        <line x1="2" y1="2" x2="14" y2="5" stroke="#E0D8C3" strokeWidth="0.8" opacity="0.65" />
      </g>

      {/* Heavy Still Equipment & Oak Barrels */}
      {showStillAndBarrels && (
        <g>
          {/* Back-right reserve oak barrel & crate of corked jugs */}
          <g transform="translate(452, 286)">
            <OakLiquorBarrelProp idPrefix={`${idPrefix}-br`} scale={0.82} />
          </g>
          <g transform="translate(462, 316)">
            <polygon points="-24,0 24,0 28,-6 -20,-6" fill="#593C28" stroke="#180F0A" strokeWidth="0.9" />
            <rect x="-24" y="0" width="48" height="18" fill="#3B2619" stroke="#140D09" strokeWidth="1.1" />
            <line x1="-24" y1="9" x2="24" y2="9" stroke="#1A100B" strokeWidth="1" />
            <g transform="translate(-10, -2)">
              <MoonshineJugProp idPrefix={`${idPrefix}-cj1`} tint="green" scale={0.62} fillLevel={0.86} />
            </g>
            <g transform="translate(10, -2)">
              <MoonshineJugProp idPrefix={`${idPrefix}-cj2`} tint="clear" scale={0.62} fillLevel={0.78} />
            </g>
          </g>

          {/* Hero 2.5D Hammered Copper Liquor Still (firebox base grounds at y=338) */}
          <g transform="translate(110, 290)">
            <CopperLiquorStillProp
              idPrefix={`${idPrefix}-still`}
              fireFlicker={frame.fireFlicker}
              steamPhase={frame.steamPhase}
              scale={1}
            />
          </g>

          {/* Catching clear glass jug directly under the copper condenser drip spout (110+106=216) */}
          <g transform="translate(216, 338)">
            <MoonshineJugProp
              idPrefix={`${idPrefix}-catch`}
              tint="clear"
              fillLevel={0.56 + frame.progress * 0.28}
              corked={false}
              scale={0.84}
              labelText="W"
            />
          </g>

          {/* Foreground-left large aging oak barrel with brass spigot */}
          <g transform="translate(38, 326)">
            <OakLiquorBarrelProp idPrefix={`${idPrefix}-bl`} scale={1.14} withSpigot />
          </g>
        </g>
      )}
    </g>
  );
};
