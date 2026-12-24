import React from "react";
import { RealisticMultiPaneWindow } from "./Realistic25DArchitecture";

export const CapitolAvenueBackdrop: React.FC<{ idPrefix: string; flareGlow?: number }> = ({ idPrefix, flareGlow = 0.3 }) => (
  <g>
    <defs>
      <linearGradient id={`${idPrefix}-ave-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#181236" />
        <stop offset="48%" stopColor="#4F265C" />
        <stop offset="100%" stopColor="#DF835E" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-ave-road`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#66606E" />
        <stop offset="46%" stopColor="#3F3B47" />
        <stop offset="100%" stopColor="#1C1A24" />
      </linearGradient>
    </defs>
    <rect x="-120" y="-40" width="940" height="270" fill={`url(#${idPrefix}-ave-sky)`} />
    {/* Distant Capitol dome silhouette in atmospheric dusk haze */}
    <g opacity="0.34" fill="#3B244D">
      <rect x="276" y="42" width="134" height="120" />
      <path d="M298,42 A45,45 0 0,1 388,42 Z" />
      <rect x="339" y="-12" width="8" height="22" />
    </g>
    {/* Extruded 2.5D Avenue marble facades with shaded return walls, pilasters, balconies & realistic windows */}
    {[
      { x: -24, y: 20, w: 120, h: 214, side: 18, c: "#CFC5BA", s: "#7D7369", flip: false },
      { x: 110, y: 40, w: 108, h: 194, side: 14, c: "#BEB4A9", s: "#6B6159", flip: false },
      { x: 238, y: 58, w: 210, h: 176, side: 0, c: "#ACA299", s: "#595048", flip: false },
      { x: 468, y: 40, w: 108, h: 194, side: 14, c: "#BEB4A9", s: "#6B6159", flip: true },
      { x: 590, y: 20, w: 120, h: 214, side: 18, c: "#CFC5BA", s: "#7D7369", flip: true },
    ].map((b, i) => (
      <g key={i}>
        {/* 2.5D shaded side return facing avenue center */}
        {b.side > 0 && (
          <polygon
            points={
              b.flip
                ? `${b.x},${b.y} ${b.x - b.side},${b.y + 12} ${b.x - b.side},${b.y + b.h} ${b.x},${b.y + b.h}`
                : `${b.x + b.w},${b.y} ${b.x + b.w + b.side},${b.y + 12} ${b.x + b.w + b.side},${b.y + b.h} ${b.x + b.w},${b.y + b.h}`
            }
            fill={b.s}
            stroke="#26211E"
            strokeWidth="1.2"
          />
        )}
        <rect x={b.x} y={b.y} width={b.w} height={b.h} fill={b.c} stroke="#2E2926" strokeWidth="1.6" />
        {/* Molded entablature & projecting roof cornice */}
        <rect x={b.x - 3} y={b.y - 4} width={b.w + 6} height="12" fill="#EAE2D8" stroke="#3D3632" strokeWidth="1.1" />
        <rect x={b.x} y={b.y + 8} width={b.w} height="5" fill="#6B625A" opacity="0.55" />
        {/* Vertical fluted pilasters */}
        <rect x={b.x + 4} y={b.y + 12} width="8" height={b.h - 12} fill="#DCD3C8" opacity="0.55" />
        <rect x={b.x + b.w - 12} y={b.y + 12} width="8" height={b.h - 12} fill="#DCD3C8" opacity="0.4" />
        {/* Balustrade balcony ledge */}
        <rect x={b.x + 6} y={b.y + 114} width={b.w - 12} height="11" fill="#8C8379" stroke="#292421" strokeWidth="1" />
        {[0, 1, 2, 3, 4, 5].map((bi) => (
          <line key={bi} x1={b.x + 14 + bi * ((b.w - 28) / 5)} y1={b.y + 115} x2={b.x + 14 + bi * ((b.w - 28) / 5)} y2={b.y + 124} stroke="#D9D0C5" strokeWidth="1.4" opacity="0.65" />
        ))}
        {/* Realistic recessed multi-pane arched windows */}
        {[0, 1].map((wy) =>
          [0, 1].map((wx) => (
            <RealisticMultiPaneWindow
              key={`${wx}-${wy}`}
              x={b.x + 18 + wx * (b.w * 0.44)}
              y={b.y + 24 + wy * 44}
              w={28}
              h={32}
              idPrefix={`${idPrefix}-av-${i}-${wx}-${wy}`}
              variant={wy === 1 ? "warm" : (wx + i) % 2 === 0 ? "dusk" : "warm"}
              arched={wy === 0}
              cols={2}
              rows={2}
              frameColor="#3A322C"
              sillColor="#9C9388"
            />
          ))
        )}
        {/* Crimson Capitol pageant banner draped between upper windows */}
        {b.side > 0 && (
          <polygon
            points={`${b.x + b.w / 2 - 7},${b.y + 18} ${b.x + b.w / 2 + 7},${b.y + 18} ${b.x + b.w / 2 + 7},${b.y + 92} ${b.x + b.w / 2},${b.y + 102} ${b.x + b.w / 2 - 7},${b.y + 92}`}
            fill="#8E1A2C"
            stroke="#D9B152"
            strokeWidth="1.1"
          />
        )}
      </g>
    ))}
    {/* Center giant beveled broadcast Jumbotron — centered symmetrically on middle wing */}
    <rect x="285" y="72" width="116" height="68" rx="5" fill="#181C2B" stroke="#E3B34C" strokeWidth="3" />
    <rect x="293" y="80" width="100" height="52" rx="3" fill="#232942" />
    <rect x="293" y="80" width="100" height="52" rx="3" fill="#FF4D79" opacity={0.22 + flareGlow * 0.25} />
    <text x="343" y="114" textAnchor="middle" fill="#FFE69E" fontSize="20" fontWeight="900" fontFamily="'Plus Jakarta Sans', sans-serif">50TH</text>
    {/* Ornate boulevard lamps */}
    {[138, 258, 428, 548].map((lx) => (
      <g key={lx} transform={`translate(${lx}, 220)`}>
        <rect x="-2" y="-42" width="4" height="44" fill="#22252C" />
        <circle cy="-46" r="16" fill="#FFCA63" opacity="0.2" />
        <circle cy="-46" r="5" fill="#FFF2B8" stroke="#4D3D1C" strokeWidth="1" />
      </g>
    ))}
    {/* Wide wet marble cobblestone Avenue */}
    <polygon points="-140,224 826,224 880,396 -194,396" fill={`url(#${idPrefix}-ave-road)`} stroke="#1B1921" strokeWidth="1.6" />
    {[0.2, 0.44, 0.7].map((t) => {
      const py = 224 + t * 172;
      return <line key={t} x1={-140 - t * 50} y1={py} x2={826 + t * 50} y2={py} stroke="#9E98AD" strokeWidth="1" opacity="0.24" />;
    })}
    {[-80, 120, 343, 566, 766].map((rx) => (
      <line key={rx} x1={343 + (rx - 343) * 0.45} y1="224" x2={rx} y2="396" stroke="#8C8699" strokeWidth="1" opacity="0.2" />
    ))}
    <rect x="-140" y="218" width="966" height="8" fill="#8C1D2A" opacity="0.78" />
    {/* Subtle crimson flare wash */}
    <rect x="-120" y="-40" width="940" height="436" fill="#FF3B4D" opacity={(flareGlow * 0.14).toFixed(2)} pointerEvents="none" />
  </g>
);

export const CrimsonFlareBurstProp: React.FC<{ x: number; y: number; scale?: number; phase?: number }> = ({ x, y, scale = 1, phase = 0 }) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`} pointerEvents="none">
    <circle r="24" fill="#FF3B47" opacity="0.24" />
    <circle r="12" fill="#FF8552" opacity="0.58" />
    <circle r="5" fill="#FFF4C2" />
    {Array.from({ length: 8 }).map((_, i) => {
      const a = (i / 8) * Math.PI * 2 + phase * 0.5;
      return (
        <line key={i} x1={Math.cos(a) * 9} y1={Math.sin(a) * 9} x2={Math.cos(a) * (22 + (i % 2) * 10)} y2={Math.sin(a) * (22 + (i % 2) * 10)} stroke={i % 2 === 0 ? "#FFE27A" : "#FF4757"} strokeWidth="2" strokeLinecap="round" />
      );
    })}
  </g>
);

export const WreckedTimberCartProp: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <ellipse cx="0" cy="40" rx="92" ry="12" fill="#0B090C" opacity="0.58" />
    <g transform="rotate(-24)">
      <rect x="-66" y="-14" width="132" height="32" fill="#4A3220" stroke="#180F0A" strokeWidth="2" />
      <rect x="-70" y="-44" width="140" height="7" rx="1.5" fill="#63442C" stroke="#180F0A" strokeWidth="1.4" />
      {[-48, -16, 16, 48].map((rx) => (
        <rect key={rx} x={rx - 3} y="-40" width="6" height="28" fill="#593D27" stroke="#180F0A" strokeWidth="1" />
      ))}
      <rect x="-22" y="-6" width="44" height="19" rx="2" fill="#2A2422" stroke="#B8913D" strokeWidth="1.2" />
      <text x="0" y="7" textAnchor="middle" fill="#FFE082" fontSize="10" fontWeight="900">12</text>
    </g>
    <g transform="translate(82, 24) rotate(12)">
      <ellipse rx="28" ry="11" fill="none" stroke="#362417" strokeWidth="6" />
      <ellipse rx="28" ry="11" fill="none" stroke="#8C939E" strokeWidth="1.5" />
      {[-22, -8, 8, 22].map((sx) => (
        <line key={sx} x1="0" y1="0" x2={sx} y2="6" stroke="#593C27" strokeWidth="2" />
      ))}
    </g>
    <line x1="-88" y1="30" x2="-60" y2="24" stroke="#6E4C32" strokeWidth="4" strokeLinecap="round" />
    <line x1="42" y1="34" x2="70" y2="42" stroke="#593C27" strokeWidth="3.5" strokeLinecap="round" />
  </g>
);

export const SnowMansionBackdrop: React.FC<{ idPrefix: string }> = ({ idPrefix }) => (
  <g>
    <defs>
      <linearGradient id={`${idPrefix}-mansion-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1D203B" />
        <stop offset="56%" stopColor="#5C4466" />
        <stop offset="100%" stopColor="#C49678" />
      </linearGradient>
    </defs>
    <rect x="-120" y="-40" width="940" height="280" fill={`url(#${idPrefix}-mansion-sky)`} />
    {/* Distant manicured garden ridge & sculpted cypress trees */}
    <ellipse cx="90" cy="240" rx="126" ry="42" fill="#183823" stroke="#0C1C11" strokeWidth="1.4" />
    <ellipse cx="596" cy="240" rx="126" ry="42" fill="#183823" stroke="#0C1C11" strokeWidth="1.4" />
    {[56, 86, 600, 630].map((tx) => (
      <path key={tx} d={`M${tx},230 Q${tx - 11},182 ${tx},140 Q${tx + 11},182 ${tx},230 Z`} fill="#1D452B" stroke="#0D2114" strokeWidth="1.1" />
    ))}
    {/* 2.5D Extruded shaded side wings */}
    <polygon points="104,54 130,38 130,240 104,240" fill="#ABA49B" stroke="#423C36" strokeWidth="1.4" />
    <polygon points="556,38 582,54 582,240 556,240" fill="#9E978E" stroke="#423C36" strokeWidth="1.4" />
    {/* Grand white marble mansion main block + deep portico recess */}
    <rect x="130" y="38" width="426" height="202" fill="#EAE4DD" stroke="#4A443D" strokeWidth="2" />
    <rect x="248" y="48" width="190" height="192" fill="#D5CEC5" opacity="0.65" />
    <polygon points="108,42 343,-14 578,42" fill="#D8D2CA" stroke="#47413B" strokeWidth="2" />
    <polygon points="132,38 343,-6 554,38" fill="#B8B1A8" opacity="0.55" />
    {/* Horizontal entablature molding */}
    <rect x="122" y="132" width="442" height="9" fill="#F2EDE6" stroke="#524B44" strokeWidth="1" />
    {/* Fluted neoclassical columns with capitals & bases */}
    {[164, 218, 274, 343, 412, 468, 522].map((cx) => (
      <g key={cx}>
        <rect x={cx - 8} y="48" width="16" height="190" fill="#DFD8D0" stroke="#665F57" strokeWidth="1" />
        <line x1={cx - 3.5} y1="54" x2={cx - 3.5} y2="232" stroke="#ABA399" strokeWidth="0.9" />
        <line x1={cx + 3.5} y1="54" x2={cx + 3.5} y2="232" stroke="#F7F3ED" strokeWidth="0.9" />
        <rect x={cx - 11} y="45" width="22" height="6" rx="1" fill="#EFEAE2" stroke="#4F4942" strokeWidth="0.9" />
        <rect x={cx - 11} y="232" width="22" height="7" rx="1" fill="#C9C2B8" stroke="#4F4942" strokeWidth="0.9" />
      </g>
    ))}
    {/* Recessed glowing French doors behind Snow's balcony */}
    <RealisticMultiPaneWindow x={320} y={56} w={46} h={66} idPrefix={`${idPrefix}-balc-door`} variant="warm" arched cols={2} rows={3} frameColor="#594F45" sillColor="#E6DFD6" />
    {/* President Snow's raised marble balcony slab (railing rendered separately over Snow for proper 2.5D depth) */}
    <rect x="268" y="128" width="150" height="18" fill="#F5F0E9" stroke="#4F4942" strokeWidth="1.6" />
    {/* Realistic multi-pane mansion windows (upper arched + lower tall) */}
    {[174, 232, 424, 482].map((wx, wi) => (
      <g key={wx}>
        <RealisticMultiPaneWindow x={wx} y={58} w={34} h={50} idPrefix={`${idPrefix}-mu-${wi}`} variant="warm" arched cols={2} rows={2} frameColor="#595047" sillColor="#C7C0B6" />
        <RealisticMultiPaneWindow x={wx} y={148} w={34} h={60} idPrefix={`${idPrefix}-ml-${wi}`} variant="warm" cols={2} rows={3} frameColor="#595047" sillColor="#C7C0B6" />
      </g>
    ))}
    {/* Spotless white marble plaza & wide 2.5D sweeping staircase with cheek walls & urns */}
    <polygon points="-120,238 806,238 860,396 -174,396" fill="#DDD7CF" stroke="#6E665E" strokeWidth="1.6" />
    {[244, 260, 276].map((sy, i) => (
      <rect key={sy} x={150 - i * 18} y={sy} width={386 + i * 36} height="16" fill={i % 2 === 0 ? "#EEE9E2" : "#CFC9C0"} stroke="#5E564E" strokeWidth="1.2" />
    ))}
    {[138, 548].map((ux) => (
      <g key={ux} transform={`translate(${ux}, 256)`}>
        <rect x="-12" y="0" width="24" height="24" fill="#CFC8BE" stroke="#59524B" strokeWidth="1.2" />
        <ellipse cx="0" cy="-6" rx="10" ry="6" fill="#EFEBE4" stroke="#5E5750" strokeWidth="1" />
        <circle cx="-4" cy="-12" r="4" fill="#FAF7F0" stroke="#CCC4B8" strokeWidth="0.6" />
        <circle cx="4" cy="-13" r="4.5" fill="#FFFDF8" stroke="#CCC4B8" strokeWidth="0.6" />
      </g>
    ))}
  </g>
);

export const SnowBalconyRailing: React.FC = () => (
  <g pointerEvents="none">
    <rect x="276" y="106" width="134" height="22" fill="none" stroke="#8C847A" strokeWidth="2.6" />
    <rect x="272" y="103" width="142" height="5" rx="1" fill="#F2EDE6" stroke="#524B44" strokeWidth="1.1" />
    {Array.from({ length: 11 }).map((_, bi) => (
      <line key={bi} x1={284 + bi * 11.8} y1="108" x2={284 + bi * 11.8} y2="127" stroke="#A69F95" strokeWidth="2" />
    ))}
  </g>
);

export const WroughtIronMansionGateProp: React.FC<{ x: number; y: number; width: number }> = ({ x, y, width }) => {
  const count = Math.floor(width / 18);
  return (
    <g transform={`translate(${x}, ${y})`}>
      <line x1="0" y1="-110" x2={width} y2="-110" stroke="#181C22" strokeWidth="4" />
      <line x1="0" y1="-16" x2={width} y2="-16" stroke="#181C22" strokeWidth="4" />
      {Array.from({ length: count + 1 }).map((_, i) => {
        const px = (i / count) * width;
        return (
          <g key={i}>
            <line x1={px} y1="-122" x2={px} y2="6" stroke="#1A1E24" strokeWidth={i % 5 === 0 ? "4" : "2.4"} />
            <polygon points={`${px},-132 ${px + 4},-120 ${px - 4},-120`} fill="#C9A24B" stroke="#2B210B" strokeWidth="0.6" />
          </g>
        );
      })}
    </g>
  );
};

export const WhiteRosePetalsFx: React.FC<{ driftY: number; count?: number }> = ({ driftY, count = 10 }) => (
  <g pointerEvents="none" opacity="0.88">
    {Array.from({ length: count }).map((_, i) => {
      const px = 42 + ((i * 68) % 610) + Math.sin(driftY * 0.08 + i) * 14;
      const py = 52 + ((i * 41 + driftY * 1.4) % 290);
      return <ellipse key={i} cx={px.toFixed(1)} cy={py.toFixed(1)} rx="4.5" ry="2.6" transform={`rotate(${(i * 37 + driftY) % 180} ${px.toFixed(1)} ${py.toFixed(1)})`} fill="#FAF7F0" stroke="#D9D2C5" strokeWidth="0.5" />;
    })}
  </g>
);
