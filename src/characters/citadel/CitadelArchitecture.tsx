import React from "react";
import { type CampLandmarkId, type CitadelTimelineMode } from "../../logic/studioState";
import { CITADEL_THEME } from "./CitadelDefs";

export interface CitadelArchitectureProps {
  idPrefix: string;
  timelineMode: CitadelTimelineMode;
  animate: boolean;
  onSelectLandmark?: (id: CampLandmarkId) => void;
}

export const CitadelArchitecture: React.FC<CitadelArchitectureProps> = ({
  idPrefix,
  timelineMode,
  animate,
  onSelectLandmark,
}) => {
  const theme = CITADEL_THEME[timelineMode];

  return (
    <g>
      {/* ==================== 2.5D CONVERGING PERSPECTIVE OBSIDIAN FLOOR ==================== */}
      <g>
        <polygon points="0,248 686,248 686,386 0,386" fill={`url(#${idPrefix}-floor)`} />
        <ellipse cx="343" cy="296" rx="260" ry="76" fill={`url(#${idPrefix}-floor-reflect)`} />

        {/* Converging 2.5D Flagstone Perspective Lines */}
        <g stroke="#060711" strokeWidth="1.2" opacity="0.62">
          <line x1="138" y1="248" x2="-40" y2="386" />
          <line x1="210" y1="248" x2="78" y2="386" />
          <line x1="278" y1="248" x2="212" y2="386" />
          <line x1="343" y1="248" x2="343" y2="386" />
          <line x1="408" y1="248" x2="474" y2="386" />
          <line x1="476" y1="248" x2="608" y2="386" />
          <line x1="548" y1="248" x2="726" y2="386" />
          <line x1="0" y1="274" x2="686" y2="274" />
          <line x1="0" y1="306" x2="686" y2="306" />
          <line x1="0" y1="344" x2="686" y2="344" />
        </g>

        {/* Central Raised Octagonal Obsidian Dais Step */}
        <polygon points="218,284 468,284 494,304 192,304" fill="#17162B" />
        <polygon points="192,304 494,304 494,312 192,312" fill="#0B0B18" />
        <line x1="218" y1="284" x2="468" y2="284" stroke={theme.kintsugi} strokeWidth="1.3" opacity="0.65" />

        {/* Molten Kintsugi Gold Cracks snaking across the Obsidian Floor */}
        <g fill="none" stroke={theme.kintsugi} strokeLinecap="round" opacity="0.72">
          <polyline points="84,382 142,352 178,338 228,312 270,294" strokeWidth="1.5" />
          <polyline points="142,352 162,374 196,386" strokeWidth="1" opacity="0.55" />
          <polyline points="604,382 542,348 498,334 454,312 412,292" strokeWidth="1.5" />
          <polyline points="542,348 518,370 486,386" strokeWidth="1" opacity="0.55" />
          <polyline points="343,312 332,338 352,362 338,386" strokeWidth="1.35" opacity="0.62" />
        </g>
      </g>

      {/* ==================== 2.5D ANGLED SIDE WALLS & SHATTERED COLUMNS ==================== */}
      {/* Left 2.5D Perspective Wall Slab */}
      <polygon points="0,0 112,38 112,258 0,324" fill={`url(#${idPrefix}-stone-left)`} />
      <polygon points="0,0 112,38 112,258 0,324" fill={`url(#${idPrefix}-stone-tex)`} />
      {/* Right 2.5D Perspective Wall Slab */}
      <polygon points="686,0 574,38 574,258 686,324" fill={`url(#${idPrefix}-stone-right)`} />
      <polygon points="686,0 574,38 574,258 686,324" fill={`url(#${idPrefix}-stone-tex)`} />

      {/* Twin Interior Gothic Obsidian Pillars with Kintsugi Fractures */}
      {[238, 430].map((px, idx) => (
        <g key={px}>
          <rect x={px} y="22" width="18" height="232" fill="#0F1020" />
          <rect x={idx === 0 ? px + 14 : px} y="22" width="4" height="232" fill="#2A2444" opacity="0.7" />
          {/* Pillar Capital & Base */}
          <polygon points={`${px - 6},22 ${px + 24},22 ${px + 19},34 ${px - 1},34`} fill="#19182E" />
          <polygon points={`${px - 4},254 ${px + 22},254 ${px + 18},242 ${px},242`} fill="#17162B" />
          {/* Glowing Kintsugi Fracture Vein */}
          <polyline
            points={`${px + 3},84 ${px + 12},102 ${px + 6},128 ${px + 15},154 ${px + 9},184`}
            fill="none"
            stroke={theme.kintsugi}
            strokeWidth="1.25"
            opacity="0.78"
          />
        </g>
      ))}

      {/* ==================== LEFT WALL ASSETS: BOOKSHELF, HEARTH & TIME-KEEPERS STATUE ==================== */}
      {/* 1. Packed Gothic Library Bookshelf (angled 2.5D on left wall) */}
      <g>
        <polygon points="10,72 86,92 86,262 10,294" fill="#0B0B17" />
        <polygon points="86,92 94,95 94,259 86,262" fill="#1F1D36" />
        {/* Shelf Dividers + Packed Silhouetted Tomes, Scrolls & Hourglasses */}
        {[114, 146, 178, 210, 240].map((sy, sIdx) => (
          <g key={sy}>
            <line x1="14" y1={sy + 14} x2="84" y2={sy} stroke="#2A2440" strokeWidth="2.4" />
            {/* Dense Books & Leaning Tomes along each shelf */}
            {[0, 1, 2, 3, 4, 5, 6].map((b) => {
              const bx = 18 + b * 9;
              const by = sy + 12 - b * 1.8;
              const bh = 14 + ((b * 7 + sIdx * 3) % 9);
              return (
                <rect
                  key={b}
                  x={bx}
                  y={by - bh}
                  width={b === 4 ? 7 : 6}
                  height={bh}
                  rx="0.8"
                  fill={b % 3 === 0 ? "#24192E" : b % 2 === 0 ? "#181B30" : "#2D1E2A"}
                  transform={b === 5 ? `rotate(-11 ${bx} ${by})` : undefined}
                />
              );
            })}
            {/* Tiny golden spine & glowing bottle glints */}
            <circle cx={34 + sIdx * 7} cy={sy + 4 - sIdx} r="1.4" fill={theme.kintsugi} opacity="0.7" />
          </g>
        ))}
      </g>

      {/* 2. Kintsugi Stone Fireplace Hearth (Left Midground) */}
      <g
        onClick={() => onSelectLandmark?.("citadel_hearth")}
        className={onSelectLandmark ? "cursor-pointer pointer-events-auto" : undefined}
        role={onSelectLandmark ? "button" : undefined}
        aria-label={onSelectLandmark ? "Inspect Kintsugi Hearth" : undefined}
      >
        <path d="M98,202 L166,196 L166,274 L98,286 Z" fill="#111122" />
        <path d="M92,196 L172,190 L169,202 L95,208 Z" fill="#1E1C36" />
        {/* Hearth Arch & Flickering Warm Amber Embers */}
        <path d="M110,279 V232 C110,218 122,212 134,212 C146,212 154,218 154,232 V273 Z" fill="#070710" />
        <ellipse cx="132" cy="256" rx="28" ry="22" fill={`url(#${idPrefix}-hearth-glow)`} className={animate ? "anim-glow" : undefined} />
        <ellipse cx="132" cy="268" rx="16" ry="3.5" fill="#FF7C24" opacity="0.72" />
        <path
          d="M118,266 Q126,238 132,248 Q138,232 145,254 Q148,262 146,268 Z"
          fill="#FF9E34"
          className={animate ? "anim-flame" : undefined}
          style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
        />
        <path
          d="M124,266 Q130,248 134,254 Q138,244 141,265 Z"
          fill="#FFF0A6"
          className={animate ? "anim-flame-alt" : undefined}
          style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
        />
        {/* Mantelpiece Candlesticks & Kintsugi Gold Crack */}
        <polyline points="104,205 112,216 105,228" fill="none" stroke={theme.kintsugi} strokeWidth="1.2" opacity="0.8" />
        <rect x="108" y="178" width="3.5" height="16" fill="#0D0D1A" />
        <circle cx="109.7" cy="175.5" r="2.2" fill="#FFE68A" />
        <rect x="150" y="175" width="3.5" height="17" fill="#0D0D1A" />
        <circle cx="151.7" cy="172.5" r="2.2" fill="#FFE68A" />
      </g>

      {/* 3. Shattered Time-Keepers Obsidian Statue Pedestal (Left-Center Back) */}
      <g
        onClick={() => onSelectLandmark?.("citadel_statues")}
        className={onSelectLandmark ? "cursor-pointer pointer-events-auto" : undefined}
        role={onSelectLandmark ? "button" : undefined}
        aria-label={onSelectLandmark ? "Inspect Shattered Time-Keepers Statue" : undefined}
      >
        {/* Fluted Obsidian Plinth */}
        <polygon points="174,238 228,238 232,286 170,286" fill="#131226" />
        <rect x="168" y="232" width="66" height="7" rx="1" fill="#1E1C36" />
        <rect x="166" y="284" width="70" height="7" rx="1" fill="#0C0C1A" />
        {/* Cracked Three-Headed Time-Keepers Silhouette Sculpture */}
        <path d="M180,232 L184,186 C185,174 195,168 201,168 C207,168 217,174 218,186 L222,232 Z" fill="#0E0E1E" />
        {/* Floating Severed Crown / Head Shard hovering above Kintsugi Break */}
        <path d="M192,158 L201,136 L212,156 L204,162 Z" fill="#141328" className={animate ? "anim-breathe" : undefined} />
        <path d="M182,184 L173,166 L186,170 Z" fill="#121124" />
        <path d="M220,184 L229,166 L216,170 Z" fill="#121124" />
        {/* Molten Gold Kintsugi Seams repairing the statue */}
        <polyline points="184,218 198,202 212,212 218,194" fill="none" stroke={theme.kintsugi} strokeWidth="1.4" opacity="0.88" />
        <line x1="196" y1="166" x2="206" y2="162" stroke={theme.kintsugi} strokeWidth="1.8" opacity="0.92" />
      </g>

      {/* ==================== RIGHT WALL ASSETS: ORRERY, CHRONOMETER CLOCK & THRONE ==================== */}
      {/* 4. Grand Brass Armillary Sphere / Temporal Orrery (Right-Center Back) */}
      <g
        onClick={() => onSelectLandmark?.("citadel_orrery")}
        className={onSelectLandmark ? "cursor-pointer pointer-events-auto" : undefined}
        role={onSelectLandmark ? "button" : undefined}
        aria-label={onSelectLandmark ? "Inspect Temporal Orrery & Chronometer" : undefined}
      >
        {/* Sculpted Pedestal */}
        <polygon points="462,240 508,240 512,286 458,286" fill="#131226" />
        <rect x="456" y="234" width="58" height="6" rx="1" fill="#211F3A" />
        <path d="M485,234 V206" stroke={`url(#${idPrefix}-brass)`} strokeWidth="3.5" />
        {/* Interlocking Tilted Brass Armillary Rings + Sun Core */}
        <g transform="translate(485, 184)">
          <circle cx="0" cy="0" r="24" fill="none" stroke={`url(#${idPrefix}-brass)`} strokeWidth="2.2" />
          <ellipse cx="0" cy="0" rx="24" ry="8.5" fill="none" stroke={theme.kintsugi} strokeWidth="1.6" transform="rotate(-24)" />
          <ellipse cx="0" cy="0" rx="24" ry="8.5" fill="none" stroke={`url(#${idPrefix}-brass)`} strokeWidth="1.4" transform="rotate(28)" />
          <ellipse cx="0" cy="0" rx="10" ry="23" fill="none" stroke={theme.kintsugi} strokeWidth="1.2" opacity="0.72" />
          <circle cx="0" cy="0" r="5" fill={theme.ringCore} filter={`url(#${idPrefix}-bloom)`} />
          <circle cx="-18" cy="-8" r="2.2" fill={theme.kintsugi} />
          <circle cx="19" cy="6" r="1.8" fill={theme.ringCore} />
        </g>
      </g>

      {/* 5. Monumental Wall Chronometer Clock & Gears (Right Angled Wall) */}
      <g>
        <ellipse cx="628" cy="148" rx="34" ry="44" fill="#0B0B18" stroke={`url(#${idPrefix}-brass)`} strokeWidth="2.8" />
        <ellipse cx="628" cy="148" rx="26" ry="34" fill="none" stroke={theme.kintsugi} strokeWidth="1.1" strokeDasharray="4 4" opacity="0.7" />
        {/* Inner Interlocking Clock Gears */}
        <circle cx="624" cy="140" r="11" fill="none" stroke="#8C672A" strokeWidth="2" strokeDasharray="3 2" />
        <circle cx="635" cy="158" r="8" fill="none" stroke="#B88836" strokeWidth="1.8" strokeDasharray="2.5 2" />
        {/* Clock Hands */}
        <line x1="628" y1="148" x2="620" y2="124" stroke={theme.kintsugi} strokeWidth="2.2" strokeLinecap="round" />
        <line x1="628" y1="148" x2="644" y2="144" stroke={theme.kintsugi} strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="628" cy="148" r="2.8" fill="#FFE69B" />

        {/* Right Wall Stacked TVA Scrolls, Globe & High-Backed Antique Wingback Chair Silhouette */}
        <path d="M532,290 L536,214 C538,198 552,190 570,192 C586,194 596,204 596,220 L592,292 Z" fill="#0C0C1A" />
        <path d="M536,214 C540,198 554,192 568,194" fill="none" stroke={theme.kintsugi} strokeWidth="1.2" opacity="0.48" />
        {/* Stacked Gilded Books & Globe beside the chair */}
        <rect x="598" y="254" width="38" height="9" rx="1" fill="#18162C" />
        <rect x="602" y="245" width="34" height="9" rx="1" fill="#24192C" />
        <rect x="606" y="237" width="28" height="8" rx="1" fill="#161A2E" />
        <circle cx="620" cy="222" r="11" fill="#131629" stroke={theme.kintsugi} strokeWidth="1" opacity="0.85" />
      </g>

      {/* ==================== VAULTED CEILING & HANGING GOTHIC CHANDELIERS ==================== */}
      {/* Vaulted Ceiling Ribs */}
      <path d="M0,0 Q170,42 343,14 Q516,42 686,0 L686,20 Q516,58 343,26 Q170,58 0,20 Z" fill="#070812" />

      {/* Twin Hanging Wrought-Iron Candelabra Chandeliers */}
      {[178, 508].map((cx) => (
        <g key={cx} className={animate ? "anim-cauldron" : undefined}>
          <line x1={cx} y1="14" x2={cx} y2="96" stroke="#0A0A16" strokeWidth="2.4" />
          <path d={`M${cx - 34},104 Q${cx},118 ${cx + 34},104`} fill="none" stroke="#090A16" strokeWidth="3.2" />
          <path d={`M${cx - 20},98 Q${cx},108 ${cx + 20},98`} fill="none" stroke="#18172C" strokeWidth="2.2" />
          {/* Flickering Candle Tips */}
          {[-32, -16, 0, 16, 32].map((dx) => (
            <g key={dx}>
              <rect x={cx + dx - 1.5} y="92" width="3" height="11" fill="#1C1A2B" />
              <circle cx={cx + dx} cy="90" r="3.4" fill="#FFBD4A" opacity="0.35" />
              <ellipse cx={cx + dx} cy="90" rx="1.5" ry="2.6" fill="#FFF3B2" />
            </g>
          ))}
        </g>
      ))}
    </g>
  );
};
