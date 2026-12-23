import React from "react";

const EMBERS = [
  { x: 24, y: 186, r: 1.5, d: 3.3, delay: 0.1, c: "#FFE173" },
  { x: 46, y: 174, r: 1.4, d: 3.6, delay: 0.2, c: "#FFE173" },
  { x: 74, y: 142, r: 1.1, d: 4.1, delay: 1.1, c: "#FF9B38" },
  { x: 96, y: 120, r: 1.2, d: 3.7, delay: 1.5, c: "#FFE994" },
  { x: 356, y: 158, r: 1.5, d: 3.8, delay: 0.6, c: "#FFE680" },
  { x: 382, y: 176, r: 1.0, d: 4.0, delay: 1.2, c: "#FFF2B2" },
  { x: 398, y: 204, r: 1.3, d: 3.3, delay: 1.7, c: "#FFAA36" },
  { x: 432, y: 185, r: 1.1, d: 4.2, delay: 0.9, c: "#FFF2AE" },
  { x: 468, y: 142, r: 1.2, d: 3.9, delay: 1.9, c: "#FFA638" },
  { x: 488, y: 146, r: 1.4, d: 3.5, delay: 1.4, c: "#FFCE54" },
  { x: 514, y: 112, r: 1.0, d: 4.4, delay: 0.7, c: "#FFE182" },
  { x: 525, y: 128, r: 1.1, d: 4.0, delay: 2.1, c: "#FF9230" },
  { x: 562, y: 154, r: 1.3, d: 3.6, delay: 1.0, c: "#FFD466" },
  { x: 590, y: 148, r: 1.5, d: 3.4, delay: 0.4, c: "#FFE47D" },
  { x: 616, y: 132, r: 1.1, d: 4.1, delay: 1.3, c: "#FF9630" },
  { x: 634, y: 168, r: 1.2, d: 3.9, delay: 1.8, c: "#FFB23B" },
  { x: 656, y: 210, r: 1.1, d: 4.4, delay: 0.3, c: "#FFF0A6" },
  { x: 528, y: 288, r: 0.9, d: 3.1, delay: 0.5, c: "#FFDE80" },
];

export interface DoomstadtPropsLayerProps {
  idPrefix: string;
  animate: boolean;
  hideVectorFire: boolean;
}

/**
 * Lineless, atmospherically lit foreground props painted in the same twilight-indigo
 * & warm firelight bounce palette as the Doomstadt ramparts and twin towers.
 */
export const DoomstadtProps: React.FC<DoomstadtPropsLayerProps> = ({
  idPrefix,
  animate,
  hideVectorFire,
}) => (
  <g>
    {/* ==================== WEATHERED NOTICE KIOSK & TWILIGHT SHRUB ==================== */}
    <g transform="translate(388, 296)">
      {/* Soft diffused ambient ground shadow */}
      <ellipse cx="14" cy="52" rx="26" ry="3.8" fill="#161224" opacity="0.44" />

      {/* Recessed timber posts with cool twilight shadow & warm right-edge rim */}
      <polygon points="5,22 8.2,22 7.8,51 5.2,51" fill="#241D2D" />
      <line x1="8" y1="23" x2="7.7" y2="49" stroke="#6E4A42" strokeWidth="0.7" opacity="0.55" />
      <polygon points="22.8,22 26,22 26.2,51 23.4,51" fill="#281F2F" />
      <line x1="25.9" y1="23" x2="26.1" y2="49" stroke="#8C5842" strokeWidth="0.8" opacity="0.65" />

      {/* Lineless weathered timber frame & recessed bulletin backing */}
      <polygon points="1,2 30,2 30.4,24.5 0.6,24.5" fill={`url(#${idPrefix}-kiosk-wood)`} />
      <polygon points="1,2 30,2 30.4,24.5 0.6,24.5" fill={`url(#${idPrefix}-wood)`} opacity="0.45" />
      <rect x="2.8" y="4" width="25.4" height="18.2" fill="#1F1926" opacity="0.88" />
      {/* Subtle cast shadow beneath eaves */}
      <rect x="2.8" y="4" width="25.4" height="3.2" fill="#100D18" opacity="0.58" />
      {/* Warm firelight catch along right vertical timber jamb */}
      <line x1="30" y1="3" x2="30.3" y2="24" stroke="#B87248" strokeWidth="0.9" opacity="0.62" />

      {/* Soft hipped shingle awning catching firelight on right roof slope */}
      <polygon points="-2.5,3 15.5,-3.6 15.5,3.5 -2,3.8" fill="#2A1A26" />
      <polygon points="15.5,-3.6 33.5,3 33,3.8 15.5,3.5" fill={`url(#${idPrefix}-kiosk-roof)`} />
      <line x1="15.5" y1="-3.4" x2="33.2" y2="2.9" stroke="#D98A50" strokeWidth="0.85" opacity="0.65" />

      {/* Muted atmospheric parchment edicts (blended into dusk lighting, no harsh ink edges) */}
      <g transform="translate(4.6, 6.2) rotate(-2)">
        <polygon points="0,0 7.6,0.2 7.2,10.6 0.2,10.2" fill="#9E8C84" opacity="0.86" />
        <polygon points="0,0 7.6,0.2 7.4,2.8 0,2.5" fill="#6E5E62" opacity="0.32" />
        <line x1="1.4" y1="3.4" x2="5.8" y2="3.5" stroke="#4D3E42" strokeWidth="0.55" opacity="0.7" />
        <line x1="1.4" y1="5.2" x2="5.4" y2="5.3" stroke="#4D3E42" strokeWidth="0.55" opacity="0.7" />
        <line x1="1.4" y1="7" x2="5.7" y2="7.1" stroke="#4D3E42" strokeWidth="0.55" opacity="0.6" />
        <circle cx="3.8" cy="8.7" r="0.9" fill="#7D3232" opacity="0.82" />
      </g>
      <g transform="translate(14.5, 6.4) rotate(1.5)">
        <rect width="11.2" height="7.6" fill="#2A4D4E" opacity="0.88" />
        <rect x="1.2" y="1.2" width="8.8" height="5.2" fill="none" stroke="#6E948F" strokeWidth="0.45" opacity="0.45" />
      </g>
      <g transform="translate(17.8, 15.1) rotate(-3)">
        <polygon points="0,0 7.4,0.1 6.9,5.2 3.5,4.7 0.2,5.4" fill="#8C7A74" opacity="0.82" />
      </g>

      {/* Painterly layered twilight shrub tucked organically around posts */}
      <path
        d="M-12,53 C-13,47.5 -8.5,43 -3.5,44 C-1,39.5 4.5,38.5 8.5,41.5 C12.5,38 19.5,39.5 21.5,44.5 C26.5,44.5 28.5,49 27.5,53 Z"
        fill="#15222B"
      />
      <path
        d="M-8.5,52.5 C-7.5,47.5 -3,44 2.5,45.5 C6,41.5 11.5,41.5 14.5,45.5 C19.5,43.5 24,47.5 24,52.5 Z"
        fill={`url(#${idPrefix}-bush-grad)`}
      />
      {/* Soft warm firelight bounce grazing upper-right leaves */}
      <path
        d="M11,42.5 C14,41 18,41.8 20.5,44.5"
        fill="none"
        stroke="#737B54"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M18.5,46 C21,45.5 23.5,47 24.5,49.5"
        fill="none"
        stroke="#8C6B4A"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.45"
      />
      {/* Subtle muted twilight berries */}
      <circle cx="13.5" cy="47.8" r="1.05" fill="#8F3C36" opacity="0.85" />
      <circle cx="15.4" cy="48.8" r="0.85" fill="#A84C3D" opacity="0.8" />
    </g>

    {/* ==================== ATMOSPHERIC 3/4 BARREL CART ==================== */}
    <g transform="translate(442, 312)">
      {/* Soft diffused contact shadow melting into plaza dust */}
      <ellipse cx="22" cy="36.5" rx="30" ry="3.8" fill="#181222" opacity="0.45" />

      {/* Rear wheel receding in deep shadow behind cart */}
      <g transform="translate(13, 27.5)" opacity="0.52">
        <circle r="7.8" fill="none" stroke="#241923" strokeWidth="1.8" />
        <line x1="-6.8" y1="0" x2="6.8" y2="0" stroke="#241923" strokeWidth="0.9" />
        <line x1="0" y1="-6.8" x2="0" y2="6.8" stroke="#241923" strokeWidth="0.9" />
      </g>

      {/* Left oak barrel — painted with cool twilight left & amber torchlight right */}
      <g transform="translate(3, 3.5)">
        <path
          d="M2.8,1.2 C0.2,7.5 0.2,13.5 2.8,20 L14.4,20 C17,13.5 17,7.5 14.4,1.2 Z"
          fill={`url(#${idPrefix}-barrel-oak)`}
        />
        <ellipse cx="8.6" cy="1.3" rx="5.8" ry="1.5" fill="#4E312B" />
        <ellipse cx="8.6" cy="1.3" rx="4.4" ry="0.9" fill="#321F23" opacity="0.65" />
        <path d="M6.2,2.2 C5,7.8 5,13.2 6.2,19.4" fill="none" stroke="#281A22" strokeWidth="0.6" opacity="0.45" />
        <path d="M11.2,2.2 C12.4,7.8 12.4,13.2 11.2,19.4" fill="none" stroke="#D9904E" strokeWidth="0.65" opacity="0.38" />
        {/* Oxidized iron hoops catching warm highlight on right side */}
        <path d="M1.4,6.4 Q8.6,7.8 15.8,6.4" fill="none" stroke="#261A21" strokeWidth="1.5" />
        <path d="M11,7.1 Q13.6,7 15.7,6.4" fill="none" stroke="#BA7746" strokeWidth="0.65" opacity="0.6" />
        <path d="M1.2,14.4 Q8.6,15.8 16,14.4" fill="none" stroke="#261A21" strokeWidth="1.5" />
        <path d="M11,15.1 Q13.8,15 15.9,14.4" fill="none" stroke="#BA7746" strokeWidth="0.65" opacity="0.55" />
      </g>

      {/* Right oak barrel — closer to gatehouse torch with glowing amber highlight */}
      <g transform="translate(20, 1.8)">
        <path
          d="M2.8,1.2 C0.2,8.5 0.2,14.5 2.8,21.5 L15.4,21.5 C18,14.5 18,8.5 15.4,1.2 Z"
          fill={`url(#${idPrefix}-barrel-oak)`}
        />
        <ellipse cx="9.1" cy="1.3" rx="6.3" ry="1.6" fill="#6B3F2E" />
        <ellipse cx="9.1" cy="1.3" rx="4.8" ry="1" fill="#3B2324" opacity="0.6" />
        <path d="M6.5,2.2 C5.2,8.5 5.2,14.5 6.5,21" fill="none" stroke="#281A22" strokeWidth="0.6" opacity="0.42" />
        <path d="M12.2,2.2 C13.5,8.5 13.5,14.5 12.2,21" fill="none" stroke="#F0A85B" strokeWidth="0.8" opacity="0.48" />
        <path d="M1.4,6.8 Q9.1,8.3 16.8,6.8" fill="none" stroke="#261A21" strokeWidth="1.55" />
        <path d="M11.8,7.5 Q14.5,7.4 16.7,6.8" fill="none" stroke="#E0944D" strokeWidth="0.7" opacity="0.72" />
        <path d="M1.2,15.4 Q9.1,16.9 17,15.4" fill="none" stroke="#261A21" strokeWidth="1.55" />
        <path d="M11.8,16.1 Q14.6,16 16.9,15.4" fill="none" stroke="#E0944D" strokeWidth="0.7" opacity="0.68" />
      </g>

      {/* Low-profile timber cart bed & pull shaft (lineless, torchlit top bevel) */}
      <polygon points="-1,20.5 40.5,20.5 40.5,24.2 -1,24.2" fill="#3C2626" />
      <line x1="-0.5" y1="20.9" x2="40" y2="20.9" stroke="#B87646" strokeWidth="0.9" opacity="0.58" />
      {[1.2, 18.8, 38.2].map((sx) => (
        <rect key={sx} x={sx} y="15.2" width="1.9" height="6.2" fill="#311E22" />
      ))}
      <polygon points="39.5,21.8 60,28 59.3,29.8 39,24.2" fill="#362122" />
      <line x1="40" y1="22.1" x2="59.6" y2="28.1" stroke="#A66A40" strokeWidth="0.6" opacity="0.55" />

      {/* Slimmer, weathered wooden wagon wheels blended with warm rim light */}
      {[8, 31].map((wx) => (
        <g key={wx} transform={`translate(${wx}, 28.5)`}>
          <circle r="8.2" fill="none" stroke="#261A21" strokeWidth="2.1" />
          <circle r="7.1" fill="none" stroke="#6B4230" strokeWidth="0.9" />
          <path d="M2.2,-7.1 A7.4,7.4 0 0,1 6.8,2.8" fill="none" stroke="#D1884A" strokeWidth="0.75" opacity="0.6" />
          {[0, 45, 90, 135].map((deg) => (
            <line
              key={deg}
              x1="-6.8"
              y1="0"
              x2="6.8"
              y2="0"
              transform={`rotate(${deg})`}
              stroke="#312024"
              strokeWidth="1"
            />
          ))}
          <circle r="1.9" fill="#462B26" />
          <circle cx="0.3" cy="-0.2" r="0.7" fill="#BA7B4A" opacity="0.8" />
        </g>
      ))}
    </g>

    {/* ==================== RIGHT LATVERIAN SENTRY KIOSK & BARRIER FENCE ==================== */}
    <g transform="translate(611, 294)">
      {/* Soft ambient ground shadow */}
      <ellipse cx="22" cy="53.5" rx="28" ry="3.6" fill="#181224" opacity="0.42" />

      {/* Receding weathered wooden perimeter fence right of kiosk */}
      <g opacity="0.84">
        <polygon points="41,33.5 75,32.5 75,35.6 41,36.6" fill="#382A38" />
        <line x1="41" y1="33.8" x2="75" y2="32.8" stroke="#9C6956" strokeWidth="0.7" opacity="0.5" />
        <polygon points="41,41.5 75,40.8 75,43.5 41,44.2" fill="#302433" />
        <polygon points="46,29.5 49.5,29.5 49.5,52 46,52" fill="#352836" />
        <polygon points="62,29 65.5,29 65.5,52 62,52" fill="#312534" />
        <line x1="46.2" y1="29.8" x2="46.2" y2="51" stroke="#8C5D52" strokeWidth="0.65" opacity="0.45" />
      </g>

      {/* Low stone plinth base */}
      <polygon points="2,49 38,49 38.5,52.5 1.5,52.5" fill="#342C42" />
      <line x1="2" y1="49.2" x2="38" y2="49.2" stroke="#826674" strokeWidth="0.65" opacity="0.48" />

      {/* 3/4 Sentry Kiosk Body — warm firelit left side plane + cool slate front plane */}
      <polygon points="3,17 12,14.5 12,49 3,49" fill={`url(#${idPrefix}-sentry-side)`} />
      <polygon points="12,14.5 36.5,16.5 36.5,49 12,49" fill={`url(#${idPrefix}-sentry-front)`} />
      {/* Subtle vertical timber/stone wainscoting seams (no harsh stroke box) */}
      {[18.5, 24.5, 30.5].map((px) => (
        <line key={px} x1={px} y1="15.5" x2={px} y2="49" stroke="#251D31" strokeWidth="0.6" opacity="0.38" />
      ))}
      {/* Warm firelight grazing the projecting left corner edge */}
      <line x1="12" y1="14.6" x2="12" y2="49" stroke="#C48262" strokeWidth="0.9" opacity="0.55" />
      {/* Soft shadow cast beneath overhanging eaves */}
      <polygon points="3,17 12,14.5 36.5,16.5 36.5,21.5 12,19.5 3,21.5" fill="#181224" opacity="0.58" />

      {/* Recessed dark arched sentry doorway (gives real architectural depth) */}
      <path d="M16.5,49 L16.5,25.5 Q24.5,20.5 32.5,25.5 L32.5,49 Z" fill="#161121" />
      <path d="M16.5,49 L16.5,25.5 Q24.5,20.5 32.5,25.5" fill="none" stroke="#6B5364" strokeWidth="0.7" opacity="0.5" />

      {/* Subtle atmospheric Latverian guard post beside doorway (muted twilight sage & warm parchment) */}
      <g transform="translate(13.2, 23)">
        <rect x="0" y="0" width="3.1" height="26" fill="#294D41" />
        <rect x="0" y="4.5" width="3.1" height="4.2" fill="#A89F9A" opacity="0.78" />
        <rect x="0" y="13.5" width="3.1" height="4.2" fill="#A89F9A" opacity="0.72" />
        <rect x="0" y="22.5" width="3.1" height="3.5" fill="#A89F9A" opacity="0.62" />
        {/* Warm edge glint tying post to firelight */}
        <line x1="0.2" y1="0" x2="0.2" y2="26" stroke="#D9986A" strokeWidth="0.55" opacity="0.42" />
      </g>

      {/* Low stone bollard tucked neatly beside right corner */}
      <path d="M35,51 L35,43.5 Q37.5,42 40,43.5 L40,51 Z" fill="#4B3E54" />
      <path d="M35.2,43.8 L35.2,50.5" stroke="#9B7572" strokeWidth="0.7" opacity="0.45" />

      {/* Sweeping overhanging 3/4 shingled pyramidal roof */}
      <polygon points="-2,18.2 19,-1.5 11.5,15.2" fill="#632E2D" />
      <polygon points="11.5,15.2 19,-1.5 41.5,17.2" fill={`url(#${idPrefix}-sentry-roof)`} />
      <polygon points="11.5,15.2 19,-1.5 41.5,17.2" fill={`url(#${idPrefix}-shingles)`} opacity="0.58" />
      {/* Warm firelit left hip edge & subtle sunset ridge */}
      <line x1="-1.5" y1="18" x2="19" y2="-1.4" stroke="#E08C52" strokeWidth="1.15" opacity="0.68" />
      <line x1="19" y1="-1.4" x2="11.5" y2="15.2" stroke="#29141C" strokeWidth="1.2" opacity="0.62" />
      <line x1="19" y1="-1.4" x2="41.2" y2="17" stroke="#C98862" strokeWidth="0.85" opacity="0.52" />
      {/* Tiny forged finial knob */}
      <circle cx="19" cy="-2" r="1.2" fill="#4C3034" />
    </g>

    {/* Subtle atmospheric courtyard dusk mist tying props gently into plaza floor */}
    <rect x="360" y="330" width="326" height="22" fill={`url(#${idPrefix}-ground-haze)`} pointerEvents="none" />

    {/* Subtle painted paper/film grain overlay over the entire background */}
    <rect width="686" height="386" filter={`url(#${idPrefix}-grain)`} opacity="0.28" pointerEvents="none" />

    {/* Fallback vector embers (suppressed when GPU GLSL ember shader is active) */}
    {!hideVectorFire &&
      EMBERS.map((e, i) => (
        <ellipse
          key={i}
          cx={e.x}
          cy={e.y}
          rx={e.r * 0.9}
          ry={e.r * 1.45}
          transform={`rotate(24 ${e.x} ${e.y})`}
          fill={e.c}
          opacity={animate ? undefined : 0.85}
          style={animate ? { animation: `ember-rise ${e.d}s ease-in ${e.delay}s infinite` } : undefined}
        />
      ))}
  </g>
);
