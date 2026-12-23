import React from "react";
import { DoomstadtDefs, LitSmokePlume, WindFlame, type FireStyleIds } from "./DoomstadtDefs";
import { DoomstadtTowers } from "./DoomstadtTowers";
import { DoomstadtProps } from "./DoomstadtProps";

export interface DoomstadtBackdropProps {
  idPrefix: string;
  animate: boolean;
  hideVectorFire?: boolean;
}

const WALL_STONES = [
  { x: 8, y: 271, w: 18, h: 7, c: "#433F5D", o: 0.65 },
  { x: 38, y: 280, w: 22, h: 8, c: "#29263D", o: 0.55 },
  { x: 16, y: 299, w: 20, h: 8, c: "#4B4566", o: 0.48 },
  { x: 332, y: 271, w: 19, h: 8, c: "#6B5668", o: 0.62 },
  { x: 358, y: 281, w: 22, h: 7, c: "#3F334C", o: 0.52 },
  { x: 374, y: 298, w: 20, h: 8, c: "#6E586B", o: 0.48 },
  { x: 400, y: 272, w: 21, h: 8, c: "#7B616E", o: 0.6 },
  { x: 620, y: 274, w: 22, h: 8, c: "#70596B", o: 0.62 },
  { x: 648, y: 286, w: 19, h: 7, c: "#3B314A", o: 0.58 },
  { x: 626, y: 304, w: 24, h: 8, c: "#634E63", o: 0.45 },
  { x: 656, y: 318, w: 20, h: 8, c: "#392F47", o: 0.55 },
];

export const DoomstadtBackdrop: React.FC<DoomstadtBackdropProps> = ({
  idPrefix,
  animate,
  hideVectorFire = false,
}) => {
  const fProps: FireStyleIds = {
    haloId: `${idPrefix}-flame-halo`,
    outerGradId: `${idPrefix}-flame-outer`,
    midGradId: `${idPrefix}-flame-mid`,
    coreGradId: `${idPrefix}-flame-core`,
    glowFilterId: `${idPrefix}-flame-glow`,
  };

  return (
    <g>
      <DoomstadtDefs idPrefix={idPrefix} ids={fProps} />

      {/* ==================== SKY, SUNSET & SCULPTED TWILIGHT CLOUDS ==================== */}
      <rect width="686" height="386" fill={`url(#${idPrefix}-sky)`} />
      <rect width="686" height="386" fill={`url(#${idPrefix}-sun)`} />

      <circle cx="655" cy="236" r="68" fill="#FFE89C" opacity="0.52" filter={`url(#${idPrefix}-bg-blur)`} />
      <circle cx="655" cy="236" r="42" fill="#FFF4C2" opacity="0.78" />

      <g opacity="0.74" filter={`url(#${idPrefix}-smoke-soft)`}>
        <path d="M0,26 Q62,18 128,44 Q188,28 248,58 L248,96 L0,96 Z" fill="#1B1742" />
        <path d="M320,56 Q378,34 446,56 Q506,36 568,62 Q628,44 686,62 L686,108 L320,108 Z" fill="#26204C" opacity="0.76" />
        <path d="M356,88 Q418,70 478,86 Q544,68 614,88 Q656,80 686,86 L686,118 L356,118 Z" fill="#3E2E54" opacity="0.62" />
        <path d="M354,132 Q418,116 488,130 Q552,114 622,132 Q658,122 686,130 L686,143 Q610,134 532,144 Q448,134 354,144 Z" fill="#CC6E4A" opacity="0.82" />
        <path d="M420,154 Q484,142 554,154 Q622,140 686,152 L686,164 Q620,154 554,164 Q486,154 420,164 Z" fill="#F4A054" opacity="0.68" />
      </g>

      {/* Distant watchtower peeking right of Doom's hood */}
      <g opacity="0.94">
        <rect x="348" y="168" width="17" height="90" fill="#635B78" />
        <rect x="348" y="168" width="17" height="90" fill={`url(#${idPrefix}-stone-tower)`} opacity="0.65" />
        <rect x="362" y="168" width="3" height="90" fill="#E8A26C" opacity="0.52" />
        <rect x="344" y="160" width="25" height="9" fill="#736686" stroke="#362C46" strokeWidth="0.7" />
        {[346, 352, 358, 364].map((cx) => (
          <rect key={cx} x={cx} y="169" width="2.5" height="3.5" fill="#463D59" />
        ))}
        <rect x="344" y="154" width="5.5" height="7" fill="#736686" />
        <rect x="353.5" y="154" width="5.5" height="7" fill="#736686" />
        <rect x="363.5" y="154" width="5.5" height="7" fill="#736686" />
        <rect x="354.5" y="176" width="4.5" height="12" rx="2" fill="#2A243C" />
        <rect x="334" y="218" width="16" height="36" fill="#4D4764" />
        <line x1="378" y1="210" x2="378" y2="188" stroke="#3D3148" strokeWidth="1.5" />
        <polygon points="378,188 394,193 378,197" fill="#3C5447" />
        {!hideVectorFire && (
          <WindFlame x={357} y={158} w={26} h={28} lean={8} animate={animate} delay={0.3} {...fProps} />
        )}
      </g>

      {/* Multi-layered smoke plumes with firelit undersides */}
      <g filter={`url(#${idPrefix}-smoke-soft)`}>
        <LitSmokePlume
          animate={animate}
          puffs={[
            { cx: 34, cy: 178, rx: 24, ry: 18, c: "#3B2426", rim: "#BA5E2E" },
            { cx: 52, cy: 156, rx: 28, ry: 20, c: "#302129", rim: "#8F4A2B" },
            { cx: 76, cy: 132, rx: 30, ry: 22, c: "#251C2E", rim: "#63382E" },
            { cx: 102, cy: 104, rx: 34, ry: 24, c: "#1E192E" },
            { cx: 132, cy: 76, rx: 36, ry: 24, c: "#18142B", o: 0.78 },
          ]}
        />
        <LitSmokePlume
          animate={animate}
          delay={0.9}
          puffs={[
            { cx: 498, cy: 152, rx: 22, ry: 18, c: "#4F2F29", rim: "#DC7A38", o: 0.92 },
            { cx: 514, cy: 128, rx: 28, ry: 20, c: "#3B262B", rim: "#A65630" },
            { cx: 534, cy: 100, rx: 32, ry: 22, c: "#2C202B", rim: "#7A4230" },
            { cx: 558, cy: 70, rx: 36, ry: 24, c: "#221A28", o: 0.84 },
            { cx: 586, cy: 40, rx: 40, ry: 26, c: "#1B1524", o: 0.65 },
          ]}
        />
        <LitSmokePlume
          animate={animate}
          delay={1.6}
          puffs={[
            { cx: 598, cy: 148, rx: 22, ry: 19, c: "#4A2B28", rim: "#D47234", o: 0.92 },
            { cx: 616, cy: 124, rx: 30, ry: 22, c: "#36232B", rim: "#964E30" },
            { cx: 638, cy: 96, rx: 36, ry: 25, c: "#291E2A", rim: "#6E3A2E" },
            { cx: 660, cy: 62, rx: 42, ry: 28, c: "#211926", o: 0.88 },
            { cx: 678, cy: 26, rx: 44, ry: 30, c: "#181320", o: 0.72 },
          ]}
        />
      </g>

      {/* ==================== MIDGROUND BURNING VILLAGE ==================== */}
      <g>
        <rect x="-4" y="234" width="56" height="52" fill="#322B46" />
        <rect x="-4" y="234" width="56" height="52" fill={`url(#${idPrefix}-stone-wall)`} opacity="0.35" />
        <line x1="10" y1="234" x2="10" y2="268" stroke="#1E182B" strokeWidth="2.4" />
        <line x1="28" y1="234" x2="28" y2="268" stroke="#1E182B" strokeWidth="2.4" />
        <line x1="-4" y1="246" x2="52" y2="246" stroke="#1E182B" strokeWidth="2" />
        <polygon points="-14,236 22,198 62,236" fill="#46252E" />
        <polygon points="-14,236 22,198 62,236" fill={`url(#${idPrefix}-shingles)`} opacity="0.72" />
        <polygon points="22,198 62,236 48,236" fill="#BA5B30" opacity="0.65" />
        <rect x="33" y="248" width="13" height="17" fill="#F7B245" stroke="#231622" strokeWidth="1.4" />
        <line x1="39.5" y1="248" x2="39.5" y2="265" stroke="#361E18" strokeWidth="1.2" />
        <line x1="33" y1="256" x2="46" y2="256" stroke="#361E18" strokeWidth="1.2" />
        {!hideVectorFire && (
          <>
            <WindFlame x={18} y={214} w={54} h={56} lean={18} animate={animate} delay={0.1} {...fProps} />
            <WindFlame x={62} y={248} w={30} h={30} lean={9} alt animate={animate} delay={0.7} {...fProps} />
          </>
        )}
      </g>

      <g>
        <rect x="338" y="214" width="60" height="54" fill="#8B626B" />
        <rect x="338" y="214" width="60" height="54" fill={`url(#${idPrefix}-wood)`} opacity="0.45" />
        <line x1="344" y1="214" x2="344" y2="268" stroke="#462522" strokeWidth="2.4" />
        <line x1="372" y1="214" x2="372" y2="268" stroke="#462522" strokeWidth="2.4" />
        <line x1="338" y1="224" x2="398" y2="224" stroke="#462522" strokeWidth="2" />
        <polygon points="330,218 370,188 410,218" fill="#8C3E32" />
        <polygon points="330,218 370,188 410,218" fill={`url(#${idPrefix}-shingles)`} opacity="0.82" />
        <polygon points="370,188 410,218 396,218" fill="#F08A38" opacity="0.72" />
        <rect x="351" y="226" width="15" height="18" fill="#FFD164" stroke="#46241B" strokeWidth="1.4" />
        <line x1="358.5" y1="226" x2="358.5" y2="244" stroke="#4D291C" strokeWidth="1.4" />
        <line x1="351" y1="235" x2="366" y2="235" stroke="#4D291C" strokeWidth="1.4" />
        <g stroke="#442118" strokeLinecap="round">
          <line x1="378" y1="254" x2="389" y2="209" strokeWidth="2.2" />
          <line x1="385" y1="254" x2="396" y2="209" strokeWidth="2.2" />
          {[216, 224, 232, 240, 248].map((ry, idx) => (
            <line key={ry} x1={387 - idx * 2.1} y1={ry} x2={394 - idx * 2.1} y2={ry} strokeWidth="1.4" />
          ))}
        </g>
        <polygon points="394,226 446,226 446,268 394,268" fill="#684959" />
        <polygon points="386,228 418,200 452,228" fill="#78342C" />
        <polygon points="386,228 418,200 452,228" fill={`url(#${idPrefix}-shingles)`} opacity="0.72" />
        {!hideVectorFire && (
          <>
            <WindFlame x={386} y={214} w={42} h={32} lean={12} alt animate={animate} delay={0.4} {...fProps} />
            <WindFlame x={388} y={266} w={106} h={46} lean={22} animate={animate} delay={0.2} {...fProps} />
            <WindFlame x={432} y={266} w={52} h={38} lean={14} alt animate={animate} delay={1.0} {...fProps} />
          </>
        )}
        <polygon points="622,238 686,238 686,272 622,272" fill="#4E3F54" />
        <polygon points="616,240 656,214 686,238" fill="#6B342E" />
        <polygon points="616,240 656,214 686,238" fill={`url(#${idPrefix}-shingles)`} opacity="0.68" />
        {!hideVectorFire && (
          <WindFlame x={658} y={260} w={50} h={42} lean={16} alt animate={animate} delay={0.8} {...fProps} />
        )}
      </g>

      {/* Ambient orange firelight bloom wash */}
      <rect x="290" y="120" width="396" height="220" fill={`url(#${idPrefix}-fire-wash)`} className={animate ? "anim-glow" : undefined} />

      {/* ==================== CONTINUOUS CURTAIN WALL ==================== */}
      <g>
        <rect x="0" y="264" width="448" height="84" fill="#373450" />
        <rect x="320" y="264" width="128" height="84" fill="#50425C" opacity="0.65" />
        <rect x="0" y="264" width="448" height="84" fill={`url(#${idPrefix}-stone-wall)`} />
        <polygon points="414,264 448,264 448,348 414,348" fill="#1F2442" opacity="0.72" />
        <polygon points="604,268 686,262 686,346 604,346" fill="#534966" />
        <polygon points="604,268 686,262 686,346 604,346" fill={`url(#${idPrefix}-stone-wall)`} />
        {WALL_STONES.map((s, i) => (
          <rect key={i} x={s.x} y={s.y} width={s.w} height={s.h} rx="0.8" fill={s.c} opacity={s.o} />
        ))}
        <rect x="0" y="264" width="448" height="3.2" fill="#B57B62" opacity="0.68" />
        <polygon points="604,268 686,262 686,265.2 604,271" fill="#C98D6A" opacity="0.72" />
        {Array.from({ length: 18 }).map((_, i) => {
          const bx = i * 26 - 4;
          if (bx > 430) return null;
          return (
            <g key={i}>
              <rect x={bx} y="255" width="16" height="10" fill={bx < 310 ? "#373450" : "#56455E"} stroke="#221A30" strokeWidth="0.6" />
              <rect x={bx - 0.8} y="253.8" width="17.6" height="2.4" fill={bx < 310 ? "#4D4564" : "#806778"} />
              <rect x={bx - 0.8} y="253.8" width="17.6" height="1.1" fill="#E39E68" opacity="0.58" />
            </g>
          );
        })}
        {[608, 634, 660].map((bx, i) => {
          const by = 259 - i * 1.8;
          return (
            <g key={bx}>
              <polygon points={`${bx - 3},${by + 2} ${bx},${by} ${bx},${by + 10} ${bx - 3},${by + 11}`} fill="#3C344E" />
              <polygon points={`${bx},${by} ${bx + 17},${by - 1.2} ${bx + 17},${by + 8.8} ${bx},${by + 10}`} fill="#5D4F69" stroke="#221A30" strokeWidth="0.6" />
              <polygon points={`${bx},${by} ${bx + 17},${by - 1.2} ${bx + 17},${by + 1} ${bx},${by + 2.2}`} fill="#E39E68" opacity="0.62" />
            </g>
          );
        })}
        <rect x="56" y="289" width="3.5" height="13" rx="1.2" fill="#181326" />
        <path d="M326,346 C332,332 340,336 346,326 C352,336 360,334 364,346 Z" fill="#263B32" opacity="0.82" />
        <path d="M372,346 C378,334 388,338 394,328 C400,338 408,334 414,346 Z" fill="#22362D" opacity="0.72" />
      </g>

      {/* ==================== GROUND PLAZA ==================== */}
      <g>
        <rect x="0" y="346" width="686" height="40" fill={`url(#${idPrefix}-ground)`} />
        <rect x="0" y="346" width="686" height="40" fill={`url(#${idPrefix}-gate-spill)`} />
        <polygon points="502,346 560,346 628,386 446,386" fill="#E88636" opacity="0.22" />
        <rect x="0" y="346" width="448" height="4" fill="#181422" opacity="0.45" />
        <rect x="604" y="346" width="82" height="4" fill="#181422" opacity="0.42" />
      </g>

      <DoomstadtTowers idPrefix={idPrefix} animate={animate} hideVectorFire={hideVectorFire} fProps={fProps} />
      <DoomstadtProps idPrefix={idPrefix} animate={animate} hideVectorFire={hideVectorFire} />
    </g>
  );
};
