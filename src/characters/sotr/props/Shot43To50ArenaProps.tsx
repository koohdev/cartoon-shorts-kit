import React from "react";
import { SideArenaTree25D, SupplyCrate25D } from "./ArenaForest25DProps";

/**
 * Side-view monumental 50th Hunger Games spiked alabaster-white & cobalt-blue geometric Cornucopia.
 * Used across Shots 43, 45, 46, and 47 for jaw-dropping visual continuity with Shot 9's overhead horn.
 */
export const SideSpikedCornucopia50: React.FC<{
  idPrefix: string;
  x: number;
  y: number;
  scale?: number;
}> = ({ idPrefix, x, y, scale = 1 }) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`}>
    <defs>
      <linearGradient id={`${idPrefix}-sc-white`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="56%" stopColor="#DCE8F5" />
        <stop offset="100%" stopColor="#89A4C2" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-sc-blue`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#3B82F6" />
        <stop offset="58%" stopColor="#1D4ED8" />
        <stop offset="100%" stopColor="#0E2561" />
      </linearGradient>
    </defs>
    {/* Grounded cast shadow */}
    <ellipse cx="14" cy="48" rx="128" ry="18" fill="#102916" opacity="0.48" />
    {/* Stepped marble/cobalt plinth base */}
    <polygon points="-118,46 112,46 126,56 -132,56" fill="#E8EEF5" stroke="#18325E" strokeWidth="1.8" />
    <polygon points="-108,38 102,38 118,46 -118,46" fill={`url(#${idPrefix}-sc-blue)`} stroke="#0E224A" strokeWidth="1.4" />
    {/* Sweeping jagged alabaster horn body curving back-right */}
    <polygon
      points="-86,-42 -26,-56 44,-36 106,-10 144,-22 114,18 62,38 -88,38"
      fill={`url(#${idPrefix}-sc-white)`}
      stroke="#14294A"
      strokeWidth="2.2"
    />
    {/* Crisp angular cobalt-blue armor stripes */}
    <polygon points="-46,-28 28,-38 82,-12 42,10 -56,12" fill={`url(#${idPrefix}-sc-blue)`} opacity="0.94" />
    <polygon points="-70,18 42,10 114,18 62,38 -84,38" fill="#A6C0DC" opacity="0.76" />
    {/* Dramatic dual-faceted white & blue dorsal horn spikes */}
    {[
      { x: -64, y: -47, h: 34, w: 12, blue: false },
      { x: -24, y: -56, h: 42, w: 14, blue: true },
      { x: 18, y: -44, h: 36, w: 12, blue: false },
      { x: 58, y: -28, h: 28, w: 10, blue: true },
      { x: 96, y: -12, h: 24, w: 9, blue: false },
    ].map((sp, i) => (
      <g key={i}>
        <polygon
          points={`${sp.x - sp.w},${sp.y} ${sp.x + sp.w * 0.65},${sp.y} ${sp.x + 8},${sp.y - sp.h}`}
          fill={sp.blue ? "#2566D8" : "#FFFFFF"}
          stroke="#132645"
          strokeWidth="1.6"
        />
        <polygon
          points={`${sp.x},${sp.y} ${sp.x + sp.w * 0.65},${sp.y} ${sp.x + 8},${sp.y - sp.h}`}
          fill={sp.blue ? "#103A8A" : "#BFD4EB"}
          opacity="0.72"
        />
      </g>
    ))}
    {/* Deep obsidian cave mouth with thick beveled 2.5D alabaster rim & isometric supply crates */}
    <ellipse cx="-80" cy="-2" rx="38" ry="43" fill="#B8CCE0" stroke="#18325E" strokeWidth="1.8" />
    <ellipse cx="-82" cy="-2" rx="34" ry="40" fill="#0B1322" stroke="#FFFFFF" strokeWidth="2.8" />
    <SupplyCrate25D x={-96} y={24} scale={0.44} accent="#8C6239" />
    <SupplyCrate25D x={-72} y={26} scale={0.42} accent="#596E52" />
    <SupplyCrate25D x={-86} y={8} scale={0.36} accent="#C9963B" />
    <line x1="-102" y1="-12" x2="-62" y2="-24" stroke="#E8F3FF" strokeWidth="2.4" strokeLinecap="round" />
    <line x1="-98" y1="-2" x2="-64" y2="-8" stroke="#F5C85C" strokeWidth="2.0" strokeLinecap="round" />
    {/* Crown sparkle glint */}
    <path d="M-16,-92 L-13,-83 L-4,-80 L-13,-77 L-16,-68 L-19,-77 L-28,-80 L-19,-83 Z" fill="#FFFFFF" opacity="0.92" />
  </g>
);

/**
 * Multi-faceted painted 2.5D snowcapped alpine peak with secondary ridge spurs & snow couloirs.
 */
export const SnowcappedHorizonPeak: React.FC<{ idPrefix: string; x: number; y: number; scale?: number }> = ({
  idPrefix,
  x,
  y,
  scale = 1,
}) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`}>
    <defs>
      <linearGradient id={`${idPrefix}-pk-rock`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#6E829E" />
        <stop offset="55%" stopColor="#3E4C66" />
        <stop offset="100%" stopColor="#252E42" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-pk-snow`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#B8D8F5" />
      </linearGradient>
    </defs>
    {/* Distant flanking left ridge spur */}
    <polygon points="-296,120 -158,-28 -96,24 -30,120" fill="#5D7494" opacity="0.72" />
    <polygon points="-158,-28 -182,4 -138,16 -122,4" fill="#DCEEFF" opacity="0.82" />
    {/* Distant flanking right ridge spur */}
    <polygon points="82,120 156,-14 274,120" fill="#465878" opacity="0.78" />
    {/* Main alpine rock mass */}
    <polygon points="-236,120 -98,-26 -18,-132 54,-46 116,-16 238,120" fill={`url(#${idPrefix}-pk-rock)`} stroke="#28344A" strokeWidth="1.2" />
    {/* Sunlit left ridge facets */}
    <polygon points="-236,120 -98,-26 -18,-132 -8,120" fill="#899EBA" opacity="0.42" />
    <polygon points="-18,-132 16,-48 -42,-8 -8,120 -84,22" fill="#586C8A" opacity="0.34" />
    {/* Deep shaded right cliff crease */}
    <polygon points="-18,-132 54,-46 116,-16 238,120 42,120 12,-28" fill="#1F293B" opacity="0.52" />
    {/* Crisp multi-fingered glacial snowcap */}
    <polygon
      points="-18,-132 -82,-54 -56,-38 -38,-52 -16,-18 10,-46 38,-24 62,-44 84,-34 54,-46"
      fill={`url(#${idPrefix}-pk-snow)`}
      stroke="#9BBAD9"
      strokeWidth="0.9"
    />
    {/* Soft sunlit snow left crest */}
    <polygon points="-18,-132 -82,-54 -56,-38 -32,-68 -8,-44" fill="#FFFFFF" opacity="0.95" />
    {/* Lower atmospheric mist + emerald forest foothills */}
    <path d="M-296,120 Q-140,72 -12,92 Q122,64 274,120 Z" fill="#2A6E35" opacity="0.88" />
    <path d="M-296,120 Q-120,86 12,102 Q144,82 274,120 Z" fill="#3B8F41" opacity="0.65" />
  </g>
);

/**
 * Side-view vivid undulating toxic flower bed rows (scarlet poppies, golden marigolds, violet bells).
 */
export const ToxicFlowerRows25D: React.FC<{
  yBase: number;
  wavePhase?: number;
  count?: number;
  heightScale?: number;
}> = ({ yBase, wavePhase = 0, count = 24, heightScale = 1 }) => {
  const palettes = [
    { stem: "#1B5E2A", petal: "#F04438", hi: "#FF9F96", core: "#FFE36E" }, // scarlet poppy
    { stem: "#20692D", petal: "#FFB82E", hi: "#FFE791", core: "#8F2D14" }, // golden marigold
    { stem: "#184F2A", petal: "#9B4DFF", hi: "#DBB8FF", core: "#FFF299" }, // toxic violet
    { stem: "#1E592C", petal: "#FF3B8D", hi: "#FFA1C9", core: "#FFE475" }, // electric magenta
  ];
  return (
    <g>
      {Array.from({ length: count }).map((_, i) => {
        const px = -40 + (i / (count - 1)) * 766;
        const pal = palettes[i % palettes.length];
        const sway = Math.sin(wavePhase + i * 0.55) * 4.5;
        const h = (16 + (i % 3) * 6) * heightScale;
        return (
          <g key={i} transform={`translate(${px.toFixed(1)}, ${yBase.toFixed(1)})`}>
            <path d={`M0,0 Q${(sway * 0.5).toFixed(1)},${(-h * 0.5).toFixed(1)} ${sway.toFixed(1)},${(-h).toFixed(1)}`} fill="none" stroke={pal.stem} strokeWidth="2.4" strokeLinecap="round" />
            <g transform={`translate(${sway.toFixed(1)}, ${(-h).toFixed(1)})`}>
              {[0, 72, 144, 216, 288].map((deg) => (
                <ellipse key={deg} cx="0" cy="-4.2" rx="3.2" ry="4.4" fill={pal.petal} transform={`rotate(${deg})`} />
              ))}
              <circle cx="-1.5" cy="-3.2" r="1.8" fill={pal.hi} opacity="0.72" />
              <circle cx="0" cy="0" r="2.4" fill={pal.core} />
            </g>
          </g>
        );
      })}
    </g>
  );
};

/**
 * Shared lush 50th Arena daylight meadow backdrop with drifting blue clouds, snowcapped peak,
 * glistening crystal stream, layered emerald hills, and gnarled woods flanking the field.
 */
export const ArenaMeadowHorizonBackdrop: React.FC<{
  idPrefix: string;
  panX?: number;
  cloudDrift?: number;
  wavePhase?: number;
}> = ({ idPrefix, panX = 0, cloudDrift = 0, wavePhase = 0 }) => (
  <g>
    <defs>
      <linearGradient id={`${idPrefix}-am-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1E7AE6" />
        <stop offset="56%" stopColor="#66B8FA" />
        <stop offset="100%" stopColor="#CFEFFF" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-am-grass`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#68C94B" />
        <stop offset="48%" stopColor="#3C9934" />
        <stop offset="100%" stopColor="#1B5924" />
      </linearGradient>
    </defs>
    {/* Vivid painted azure sky */}
    <rect x="-160" y="-60" width="1020" height="290" fill={`url(#${idPrefix}-am-sky)`} />
    {/* Soft drifting blue-tinted Capitol clouds */}
    {[
      { x: 110, y: 66, s: 1.05 },
      { x: 356, y: 48, s: 1.25 },
      { x: 586, y: 80, s: 0.92 },
    ].map((c, i) => {
      const cx = ((c.x + cloudDrift * (0.4 + i * 0.25)) % 820) - 60;
      return (
        <g key={i} transform={`translate(${cx.toFixed(1)}, ${c.y}) scale(${c.s})`} opacity="0.88">
          <ellipse cx="0" cy="0" rx="44" ry="15" fill="#E6F4FF" />
          <ellipse cx="-22" cy="-7" rx="22" ry="12" fill="#FFFFFF" />
          <ellipse cx="14" cy="-9" rx="26" ry="14" fill="#FFFFFF" />
          <ellipse cx="4" cy="7" rx="38" ry="8" fill="#8CC5F2" opacity="0.52" />
        </g>
      );
    })}
    {/* Towering snowcapped peak */}
    <g transform={`translate(${(panX * 0.22).toFixed(1)}, 0)`}>
      <SnowcappedHorizonPeak idPrefix={idPrefix} x={496} y={142} scale={1.12} />
    </g>
    {/* Rolling emerald grass hills */}
    <g transform={`translate(${(panX * 0.45).toFixed(1)}, 0)`}>
      <path d="M-200,248 Q-12,174 220,214 Q456,168 920,224 L920,398 L-200,398 Z" fill="#2A752E" />
      <path d="M-200,256 Q160,206 438,244 Q640,210 920,252 L920,398 L-200,398 Z" fill={`url(#${idPrefix}-am-grass)`} />
      {/* Glistening meadow creek ribbon */}
      <path d="M294,234 Q248,274 316,312 Q382,348 286,404" fill="none" stroke="#62CEFF" strokeWidth="18" opacity="0.78" />
      <path d="M294,234 Q248,274 316,312 Q382,348 286,404" fill="none" stroke="#E0F8FF" strokeWidth="3.5" strokeDasharray="16 20" opacity="0.82" />
    </g>
    {/* Flanking side-view 2.5D meadow oaks & pines */}
    <g transform={`translate(${(panX * 0.65).toFixed(1)}, 0)`}>
      <SideArenaTree25D x={-12} y={248} scale={0.78} variant="pine" />
      <SideArenaTree25D x={54} y={258} scale={0.62} variant="oak" />
      <SideArenaTree25D x={634} y={256} scale={0.66} variant="oak" flip />
      <SideArenaTree25D x={706} y={248} scale={0.8} variant="pine" flip />
    </g>
    {/* Midground undulating toxic flower rows */}
    <g transform={`translate(${(panX * 0.85).toFixed(1)}, 0)`}>
      <ToxicFlowerRows25D yBase={288} wavePhase={wavePhase} count={22} heightScale={0.78} />
      <ToxicFlowerRows25D yBase={326} wavePhase={wavePhase + 1.2} count={26} heightScale={0.96} />
    </g>
  </g>
);

/**
 * Brushed-steel 2.5D cylindrical tribute launch pedestal pad with raised side wall (Shots 43 & 45).
 */
export const LaunchPedestalPadProp: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`}>
    <ellipse cx="0" cy="12" rx="48" ry="12" fill="#0B1E12" opacity="0.54" />
    {/* Raised cylindrical metallic side wall */}
    <path d="M-44,0 L-44,8 A44,10.5 0 0,0 44,8 L44,0 Z" fill="#3B4452" stroke="#181D24" strokeWidth="1.8" />
    <ellipse cx="0" cy="0" rx="44" ry="10.5" fill="#7D8C9E" stroke="#181D24" strokeWidth="1.8" />
    <ellipse cx="0" cy="-1.5" rx="34" ry="7.8" fill="#B2C2D4" stroke="#2D3642" strokeWidth="1.2" />
    <ellipse cx="0" cy="-1.5" rx="20" ry="4.4" fill="#2A333E" />
  </g>
);

/**
 * Fluffy white arena rabbit with twitching ears & expressive eye (Shot 50).
 */
export const WhiteArenaRabbitProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  earTwitchDeg?: number;
  flip?: boolean;
}> = ({ x, y, scale = 1, earTwitchDeg = 0, flip = false }) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${flip ? -scale : scale}, ${scale})`}>
    <ellipse cx="0" cy="14" rx="18" ry="4.2" fill="#0D1C12" opacity="0.46" />
    {/* Cotton tail */}
    <circle cx="15" cy="4" r="6" fill="#FFFFFF" stroke="#8C99A6" strokeWidth="1" />
    {/* Rounded body */}
    <ellipse cx="2" cy="4" rx="15" ry="10" fill="#FAF8F2" stroke="#6E7885" strokeWidth="1.4" />
    {/* Front & back paws */}
    <ellipse cx="-10" cy="12" rx="5.5" ry="3.2" fill="#EDEAE2" stroke="#6E7885" strokeWidth="1" />
    <ellipse cx="8" cy="12" rx="7" ry="3.6" fill="#E3DFD5" stroke="#6E7885" strokeWidth="1" />
    {/* Head & ears */}
    <g transform="translate(-12, -6)">
      <g transform={`translate(2, -6) rotate(${(-12 + earTwitchDeg).toFixed(1)})`}>
        <ellipse cx="0" cy="-10" rx="3.4" ry="10" fill="#FFFFFF" stroke="#6E7885" strokeWidth="1.2" />
        <ellipse cx="0" cy="-9" rx="1.6" ry="6.5" fill="#F2B8C2" />
      </g>
      <g transform={`translate(-3, -6) rotate(${(-24 + earTwitchDeg * 0.6).toFixed(1)})`}>
        <ellipse cx="0" cy="-9" rx="3.2" ry="9" fill="#EAE6DE" stroke="#6E7885" strokeWidth="1.1" />
        <ellipse cx="0" cy="-8" rx="1.4" ry="5.8" fill="#E8A2B0" />
      </g>
      <ellipse cx="0" cy="0" rx="9" ry="7.8" fill="#FFFFFF" stroke="#6E7885" strokeWidth="1.3" />
      <circle cx="-3.5" cy="-1.5" r="1.8" fill="#1F191C" />
      <circle cx="-4.1" cy="-2.1" r="0.6" fill="#FFFFFF" />
      <circle cx="-8.2" cy="1.2" r="1.4" fill="#F09BA8" />
    </g>
  </g>
);

/**
 * Glowing wooden supply crate + iridescent butterfly mutt decoration.
 */
export const IridescentButterflyProp: React.FC<{ x: number; y: number; flap?: number; color?: string }> = ({
  x,
  y,
  flap = 0.5,
  color = "#4AE8FF",
}) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)})`} pointerEvents="none">
    <ellipse cx={-5 * (0.45 + 0.55 * flap)} cy="-2" rx="6" ry="3.5" fill={color} opacity="0.88" transform="rotate(-24)" />
    <ellipse cx={5 * (0.45 + 0.55 * flap)} cy="-2" rx="6" ry="3.5" fill={color} opacity="0.88" transform="rotate(24)" />
    <ellipse cx="0" cy="0" rx="1.2" ry="4" fill="#1A222E" />
  </g>
);
