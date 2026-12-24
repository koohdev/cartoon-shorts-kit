import React from "react";
import { type Shot1FrameState } from "../../logic/haymitchShot1State";

interface SubATankProps {
  idPrefix: string;
  frame: Shot1FrameState;
  showCables: boolean;
}

const TANK_RIVET_ROWS = [122, 166, 212, 258, 294];
const TANK_RIVET_XS = [372, 394, 416, 438, 460, 482, 504, 526, 548, 570];

/**
 * Layer 3 (Solid Architecture) — Colossal riveted steel water tank, concrete saddle mounts,
 * ruptured flanged pipes, gate valves, cracked brass pressure gauge, and shorting junction box.
 * Wrapped in silhouette filter when Silhouette Mode is active.
 */
export const SubATankShell: React.FC<SubATankProps> = ({ idPrefix, frame }) => {
  const crackSpread = frame.ruptureOpen * 26;
  const needleDeg = Math.min(125, 62 + frame.blastFlash * 60);

  return (
    <g>
      {/* Heavy concrete mounting saddles supporting the massive water tank */}
      <g>
        <polygon points="354,322 374,288 416,288 424,322" fill="#232B38" stroke="#0D111A" strokeWidth="1.4" />
        <polygon points="528,322 536,288 576,288 594,322" fill="#29242E" stroke="#0D111A" strokeWidth="1.4" />
        <rect x="350" y="316" width="246" height="10" rx="2" fill="#181E28" />
      </g>

      {/* Main colossal riveted steel water tank cylinder */}
      <g>
        {/* Top dome cap */}
        <path
          d="M362,126 C362,84 584,84 584,126 Z"
          fill={`url(#${idPrefix}-tank-steel)`}
          stroke="#0D111A"
          strokeWidth="2"
        />
        {/* Tank body */}
        <rect
          x="362"
          y="124"
          width="222"
          height="182"
          fill={`url(#${idPrefix}-tank-steel)`}
          stroke="#0D111A"
          strokeWidth="2"
        />
        <rect x="362" y="124" width="222" height="182" fill={`url(#${idPrefix}-tex-steel)`} />
        <rect x="362" y="124" width="222" height="182" fill={`url(#${idPrefix}-tex-rust)`} />

        {/* Welded horizontal band seams & hundreds of tactile steel rivets */}
        {TANK_RIVET_ROWS.map((ry) => (
          <g key={ry}>
            <line x1="362" y1={ry} x2="584" y2={ry} stroke="#141B26" strokeWidth="3.2" opacity="0.82" />
            <line x1="362" y1={ry - 1.5} x2="584" y2={ry - 1.5} stroke="#7A90A8" strokeWidth="1" opacity="0.38" />
            {TANK_RIVET_XS.map((rx) => (
              <g key={`${ry}-${rx}`}>
                <circle cx={rx} cy={ry - 5} r="1.5" fill="#121822" opacity="0.72" />
                <circle cx={rx - 0.5} cy={ry - 5.4} r="0.9" fill="#B2C4D9" opacity="0.58" />
              </g>
            ))}
          </g>
        ))}

        {/* Vertical seam straps */}
        <rect x="404" y="124" width="5" height="182" fill="#1E2836" opacity="0.56" />
        <rect x="536" y="124" width="5" height="182" fill="#3B2B29" opacity="0.56" />

        {/* Bottom curved base rim */}
        <path
          d="M362,304 Q473,322 584,304 L584,296 Q473,312 362,296 Z"
          fill="#1B2330"
          stroke="#0C1018"
          strokeWidth="1.5"
        />

        {/* Stenciled tank designation plate */}
        <g transform="translate(494, 134)">
          <rect x="0" y="0" width="70" height="22" rx="2" fill="#18212E" stroke="#7A8CA3" strokeWidth="1" opacity="0.86" />
          <text x="35" y="9.5" textAnchor="middle" fill="#F0B85A" fontSize="6.4" fontWeight="800" fontFamily="'JetBrains Mono', monospace" letterSpacing="0.8">
            HYDRO-04
          </text>
          <text x="35" y="17.5" textAnchor="middle" fill="#B8C8DC" fontSize="4.8" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
            CAPITOL ARENA MAIN
          </text>
        </g>

        {/* Inspection hatch bolted oval & handwheel on upper-right curve */}
        <g transform="translate(534, 248)">
          <ellipse cx="0" cy="0" rx="18" ry="22" fill="#2A3446" stroke="#0C1018" strokeWidth="1.8" />
          <ellipse cx="0" cy="0" rx="13" ry="16.5" fill="#3C495E" stroke="#7D8FA6" strokeWidth="1" />
          <circle cx="0" cy="0" r="8" fill="none" stroke="#B84B36" strokeWidth="2.4" />
          <line x1="-8" y1="0" x2="8" y2="0" stroke="#B84B36" strokeWidth="1.6" />
          <line x1="0" y1="-8" x2="0" y2="8" stroke="#B84B36" strokeWidth="1.6" />
        </g>

        {/* Vertical water-level sight glass tube mounted on left rim of tank */}
        <g transform="translate(376, 138)">
          <rect x="-4" y="0" width="12" height="128" rx="3" fill="#142230" stroke="#6E8299" strokeWidth="1.4" />
          <rect x="-1" y="28" width="6" height="96" fill="#4AD2F0" opacity="0.68" />
          <line x1="-1" y1="44" x2="5" y2="44" stroke="#E0FBFF" strokeWidth="1.4" />
          <line x1="-1" y1="74" x2="5" y2="74" stroke="#E0FBFF" strokeWidth="1.1" opacity="0.7" />
          {/* Crack mark across sight glass */}
          <polyline points="-3,52 3,62 -2,72" fill="none" stroke="#FFFFFF" strokeWidth="0.9" opacity="0.85" />
          <rect x="-6" y="-4" width="16" height="6" rx="1.5" fill="#8C623E" />
          <rect x="-6" y="126" width="16" height="6" rx="1.5" fill="#8C623E" />
        </g>

        {/* Charred dark soot blast ring framing the tank rupture */}
        <ellipse
          cx="444"
          cy="214"
          rx={56 + crackSpread * 1.15}
          ry={58 + crackSpread * 0.8}
          fill="#0B0606"
          opacity="0.82"
        />

        {/* Jagged torn-open steel blast shrapnel & curled rivet petals */}
        <g stroke="#140D0E" strokeWidth="1.6">
          <polygon
            points={`420,174 ${392 - crackSpread * 0.5},${146 - crackSpread * 0.25} 376,174 388,194 406,196`}
            fill="#4B3B38"
          />
          <polygon
            points={`458,172 ${494 + crackSpread * 0.48},${138 - crackSpread * 0.2} 522,166 512,188 486,200`}
            fill="#664030"
          />
          <polygon
            points={`416,232 ${374 - crackSpread * 0.58},${262 + crackSpread * 0.28} 404,282 424,264 434,248`}
            fill="#3B3A42"
          />
          <polygon
            points={`464,234 ${508 + crackSpread * 0.5},${258 + crackSpread * 0.22} 524,234 502,216 484,214`}
            fill="#7D4932"
          />
          {/* Smaller jagged shrapnel teeth around breach perimeter */}
          <polygon points={`438,168 ${444},${142 - crackSpread * 0.2} 454,168`} fill="#593B32" />
          <polygon points={`482,196 ${518 + crackSpread * 0.35},194 488,214`} fill="#6A4535" />
          <polygon points={`432,248 446,${278 + crackSpread * 0.2} 458,246`} fill="#3E3538" />
        </g>
        {/* Sheared edge rivets popped out along torn steel petals */}
        <circle cx={394 - crackSpread * 0.3} cy={166 - crackSpread * 0.15} r="1.4" fill="#B2C4D9" opacity="0.7" />
        <circle cx={496 + crackSpread * 0.3} cy={164 - crackSpread * 0.15} r="1.4" fill="#F0B070" opacity="0.75" />
        <circle cx={496 + crackSpread * 0.3} cy={240 + crackSpread * 0.15} r="1.4" fill="#F0B070" opacity="0.75" />
      </g>

      {/* ==================== RUPTURED PIPES, GATE VALVES & CRACKED GAUGE ==================== */}
      <g>
        {/* Massive overhead vertical feed pipe snapping loose */}
        <path
          d="M446,0 L446,62 L462,102"
          fill="none"
          stroke={`url(#${idPrefix}-iron-pipe)`}
          strokeWidth="22"
          strokeLinecap="butt"
        />
        <path d="M432,58 L462,58" stroke="#18212E" strokeWidth="6" />
        {/* Secondary copper bypass pipe on right side */}
        <path
          d="M582,162 L636,162 Q654,162 654,180 L654,320"
          fill="none"
          stroke={`url(#${idPrefix}-copper-pipe)`}
          strokeWidth="12"
        />
        <rect x="598" y="152" width="7" height="20" rx="1.5" fill="#4E2A19" stroke="#140A06" strokeWidth="1" />
        {/* Red gate valve on copper pipe */}
        <g transform="translate(654, 218)">
          <rect x="-12" y="-5" width="24" height="10" rx="2" fill="#2A3342" />
          <ellipse cx="14" cy="0" rx="4" ry="12" fill="none" stroke="#C7382C" strokeWidth="2.8" />
          <line x1="14" y1="-12" x2="14" y2="12" stroke="#C7382C" strokeWidth="1.8" />
        </g>

        {/* Cracked brass analog pressure gauge pinned deep into redline */}
        <g transform="translate(612, 134)">
          <rect x="-3" y="10" width="6" height="18" fill="#5E4229" />
          <circle cx="0" cy="0" r="14" fill="#3B2B1B" stroke="#C9924A" strokeWidth="2.4" />
          <circle cx="0" cy="0" r="11" fill="#ECE4CE" />
          {/* Red danger arc */}
          <path d="M3,-8 A8.5,8.5 0 0,1 8.5,2" fill="none" stroke="#D13224" strokeWidth="2.5" />
          {/* Ticks */}
          <path d="M-7,4 L-5,2.5 M-8,-2 L-5.8,-1.5 M-3,-7.8 L-2,-5.5" stroke="#222" strokeWidth="1" />
          {/* Needle violently jittering past red */}
          <line
            x1="0"
            y1="0"
            x2={Math.cos((needleDeg * Math.PI) / 180) * 8.2}
            y2={-Math.sin((needleDeg * Math.PI) / 180) * 8.2}
            stroke="#C7261C"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="0" cy="0" r="2" fill="#242933" />
          {/* Glass crack */}
          <path d="M-7,-5 L1,1 L7,-4 M1,1 L3,8" fill="none" stroke="#7A8EA3" strokeWidth="0.9" />
        </g>

        {/* Lower horizontal ruptured drain pipe bursting leftward */}
        <path
          d="M366,262 L278,262"
          fill="none"
          stroke={`url(#${idPrefix}-iron-pipe)`}
          strokeWidth="16"
        />
        <rect x="318" y="250" width="8" height="24" rx="1.5" fill="#263140" stroke="#0C111A" strokeWidth="1.2" />
        {/* Torn bent pipe mouth */}
        <polygon points="278,252 264,248 271,262 262,276 278,272" fill="#202836" stroke="#7A90A8" strokeWidth="1.2" />

        {/* Wall-mounted electrical junction box on upper right arch */}
        <g transform="translate(598, 248)">
          <rect x="0" y="0" width="28" height="34" rx="2.5" fill="#262F3F" stroke="#0C111A" strokeWidth="1.5" />
          <polygon points="28,0 44,6 44,38 28,34" fill="#3A465C" stroke="#0C111A" strokeWidth="1.2" />
          <rect x="5" y="6" width="18" height="10" fill="#101520" />
          <circle cx="9" cy="11" r="2" fill="#E34B3E" />
          <circle cx="15" cy="11" r="2" fill="#F5B942" />
          <rect x="6" y="20" width="16" height="8" rx="1" fill="#E6AE32" />
          {/* Hazard bolt mark */}
          <polygon points="15,21 11,25 14,25 12.5,27.5 17,24 14,24" fill="#11151E" />
        </g>
      </g>
    </g>
  );
};

/**
 * Layer 3B (Self-Luminous Elements — KEPT OUTSIDE Silhouette Filter!)
 * Renders the incandescent orange explosion cavity, white-hot sheared steel rims,
 * scorched sunflower-bomb fuse cord, roaring pressurized water plume, and swinging
 * snapped cables with electric blue-white short-circuit arcs.
 */
export const SubABlastAndWaterGlow: React.FC<SubATankProps> = ({
  idPrefix,
  frame,
  showCables,
}) => {
  const crackSpread = frame.ruptureOpen * 26;
  const surge = frame.waterSurge;
  const sparkSeed = frame.tick;
  const arcFlash = frame.tick % 2 === 0;

  // Roaring pressurized water plume angled slightly downward-left past Haymitch's torso/boots
  // so his head, wild curls, and raised steel axe silhouette crisply above the jet crest.
  const jetTopY = 208 - surge * 10;
  const jetBotY = 258 + surge * 20;
  const jetPath = `M440,214 C384,${jetTopY - 4} 322,${jetTopY + 6} 234,${218 - surge * 4} L138,${250 + surge * 12} C164,${278 + surge * 16} 206,${286 + surge * 16} 274,${jetBotY + 12} C344,${jetBotY + 2} 402,${242 + surge * 8} 446,226 Z`;
  const upperSprayPath = `M432,208 C372,${196 - surge * 6} 318,${198 - surge * 4} 266,214 C314,208 370,212 434,218 Z`;

  return (
    <g pointerEvents="none">
      {/* Incandescent exploded tank cavity with silhouetted internal boiler ribs */}
      <g filter={`url(#${idPrefix}-bloom)`}>
        <path
          d={`M414,${180 - crackSpread * 0.25} L436,${164 - crackSpread * 0.32} L456,${168 - crackSpread * 0.26} L478,${178 - crackSpread * 0.2} L${496 + crackSpread * 0.38},208 L484,${238 + crackSpread * 0.24} L462,${252 + crackSpread * 0.28} L434,${250 + crackSpread * 0.25} L${400 - crackSpread * 0.38},224 L${396 - crackSpread * 0.28},196 Z`}
          fill={`url(#${idPrefix}-tank-core)`}
          stroke="#FFE88A"
          strokeWidth="2.4"
        />
      </g>
      {/* Internal warped boiler baffle ribs visible inside the molten orange blast */}
      <path
        d={`M416,192 Q448,186 482,196 M408,224 Q446,218 486,228 M442,172 L440,248`}
        fill="none"
        stroke="#6B200B"
        strokeWidth="2.6"
        opacity="0.45"
      />

      {/* White-hot glowing inner rim along peeled steel petals */}
      <path
        d="M420,174 L406,196 M458,172 L486,200 M416,232 L434,248 M464,234 L484,214"
        stroke="#FFF4B0"
        strokeWidth="2.8"
        strokeLinecap="round"
        opacity={(0.65 + frame.blastFlash * 0.35).toFixed(2)}
      />

      {/* Backlit amber steam clouds billowing from top of rupture */}
      <g fill="#FF9A3D" opacity={(0.22 + frame.blastFlash * 0.14).toFixed(2)}>
        <ellipse cx="422" cy={148 - (sparkSeed % 3) * 4} rx="34" ry="18" />
        <ellipse cx="476" cy={156 - (sparkSeed % 2) * 5} rx="28" ry="15" />
      </g>

      {/* Dangling charred copper fuse remnant from Ampert's sunflower bomb */}
      <g transform={`translate(454, 246) rotate(${frame.cableSwingDeg * 0.55})`}>
        <path d="M0,0 Q6,18 -4,34" fill="none" stroke="#E08A48" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="-4" cy="34" r={3.2 + (frame.tick % 2) * 1.4} fill="#FFF2A6" filter={`url(#${idPrefix}-bloom)`} />
      </g>

      {/* Expanding orange concentric shockwave rings erupting out of rupture */}
      {frame.blastFlash > 0.25 && (
        <g fill="none" opacity={Math.min(0.85, frame.blastFlash * 0.9)}>
          <ellipse
            cx="444"
            cy="214"
            rx={62 + (frame.tick % 6) * 24}
            ry={48 + (frame.tick % 6) * 18}
            stroke="#FFB84D"
            strokeWidth="3.2"
          />
          <ellipse
            cx="444"
            cy="214"
            rx={98 + (frame.tick % 5) * 28}
            ry={72 + (frame.tick % 5) * 20}
            stroke="#FF6E24"
            strokeWidth="1.8"
            opacity="0.65"
          />
        </g>
      )}

      {/* Roaring pressurized water plume blasting out of the tank & ruptured pipe */}
      <g>
        <path d={jetPath} fill={`url(#${idPrefix}-water-jet)`} opacity="0.92" />
        <path d={upperSprayPath} fill="#D8F8FF" opacity="0.52" />
        {/* Jagged frothy spray crest breaking along upper and lower jet edges */}
        <path
          d={`M412,206 Q364,${194 - (sparkSeed % 2) * 6} 322,208 Q284,${198 + (sparkSeed % 3) * 4} 238,218`}
          fill="none"
          stroke="#ECFCFF"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeDasharray="18 7 10 5"
          opacity="0.72"
        />
        {/* High-velocity internal white foam ribbons */}
        <path
          d={`M438,216 Q348,${214 - (sparkSeed % 2) * 5} 212,${234 + (sparkSeed % 3) * 4}`}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4.2"
          strokeLinecap="round"
          opacity="0.9"
        />
        <path
          d={`M434,224 Q336,${238 + (sparkSeed % 2) * 5} 172,${260 - (sparkSeed % 3) * 4}`}
          fill="none"
          stroke="#DCF9FF"
          strokeWidth="2.6"
          strokeLinecap="round"
          opacity="0.82"
        />
        {/* Ladder-impact deflection splash arcing off the steel rails */}
        <path
          d={`M282,226 Q268,${198 - surge * 8} 248,${188 - surge * 6} M284,244 Q266,${276 + surge * 6} 244,296`}
          fill="none"
          stroke="#ECFCFF"
          strokeWidth="2.8"
          strokeLinecap="round"
          opacity="0.78"
        />
        {/* Secondary burst shooting straight out of sheared lower pipe */}
        <path
          d={`M268,256 C236,${244 - surge * 8} 198,252 158,${284 + surge * 10} L182,${308 + surge * 8} C220,282 246,274 268,270 Z`}
          fill={`url(#${idPrefix}-water-jet)`}
          opacity="0.86"
        />
        {/* Roaring splash crown slamming against the tunnel floor */}
        <g transform="translate(278, 326)" fill="#E6FBFF" opacity="0.78">
          <path d={`M-52,6 Q-34,${-18 - surge * 10} -18,2 Q-4,${-26 - surge * 12} 14,4 Q30,${-20 - surge * 8} 48,6 Z`} />
        </g>
      </g>

      {/* Blue-white short-circuit sparks bursting out of junction box */}
      <g transform="translate(616, 260)" filter={`url(#${idPrefix}-bloom)`}>
        <circle cx="0" cy="0" r={arcFlash ? 6.5 : 3.2} fill="#E6FBFF" />
        <polyline
          points={arcFlash ? "0,0 -10,-8 -6,-16 -14,-22" : "0,0 8,-6 4,-14"}
          fill="none"
          stroke="#72ECFF"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <polyline
          points={arcFlash ? "0,0 12,8 7,18" : "0,0 -8,10 -14,6"}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>

      {/* Snapped swinging overhead power cables whipping in the blast wind */}
      {showCables && (
        <g>
          {[
            { x: 182, y: 0, len: 138, mul: 1.05, thick: 4.4 },
            { x: 356, y: 0, len: 112, mul: 1.35, thick: 3.6 },
            { x: 504, y: 0, len: 146, mul: 0.9, thick: 4.8 },
          ].map((c, idx) => {
            const ang = frame.cableSwingDeg * c.mul + (idx === 1 ? -10 : 4);
            return (
              <g key={idx} transform={`translate(${c.x}, ${c.y}) rotate(${ang})`}>
                <path
                  d={`M0,0 Q${idx % 2 === 0 ? -12 : 10},${c.len * 0.55} 0,${c.len}`}
                  fill="none"
                  stroke="#0C1018"
                  strokeWidth={c.thick + 1.4}
                  strokeLinecap="round"
                />
                <path
                  d={`M0,0 Q${idx % 2 === 0 ? -12 : 10},${c.len * 0.55} 0,${c.len}`}
                  fill="none"
                  stroke="#2C3545"
                  strokeWidth={c.thick - 1.4}
                  strokeLinecap="round"
                />
                {/* Frayed sparking copper wire tip */}
                <g transform={`translate(0, ${c.len})`}>
                  <path d="M-4,0 L-6,8 M0,0 L1,10 M4,0 L6,7" stroke="#E08A48" strokeWidth="1.3" />
                  {(frame.tick + idx) % 2 === 0 && (
                    <g filter={`url(#${idPrefix}-bloom)`}>
                      <circle cx="0" cy="7" r="3.4" fill="#FFFDF0" />
                      <path
                        d="M0,7 L-7,12 M0,7 L8,13 M0,7 L-2,17"
                        stroke="#72ECFF"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                    </g>
                  )}
                </g>
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
};
