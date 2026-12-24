import React from "react";
import {
  CapitolSkyscraper25D,
  RealisticMultiPaneWindow,
  VolumetricSteamPuff,
} from "./Realistic25DArchitecture";

export const SteamPlumeCloudProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
  idPrefix?: string;
}> = ({ x, y, scale = 1, opacity = 0.78, idPrefix = "s30-st" }) => (
  <VolumetricSteamPuff x={x} y={y} scale={scale} opacity={opacity} idPrefix={idPrefix} />
);

export const SilverCapitolTrainProp: React.FC<{
  x: number;
  y: number;
  doorOpenT?: number;
  scale?: number;
  idPrefix: string;
}> = ({ x, y, doorOpenT = 0.65, scale = 1, idPrefix }) => {
  const openShift = Math.max(0, Math.min(1, doorOpenT)) * 18;
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`}>
      <defs>
        <linearGradient id={`${idPrefix}-train-hull`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F8FAFD" />
          <stop offset="28%" stopColor="#CED8E4" />
          <stop offset="56%" stopColor="#8997A8" />
          <stop offset="82%" stopColor="#E6ECF4" />
          <stop offset="100%" stopColor="#525D6B" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-train-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE9A8" />
          <stop offset="45%" stopColor="#4F708F" />
          <stop offset="100%" stopColor="#1B2A38" />
        </linearGradient>
      </defs>
      <ellipse cx="140" cy="108" rx="340" ry="12" fill="#0B0E12" opacity="0.64" />
      {[-120, -40, 120, 220, 320].map((wx) => (
        <g key={wx} transform={`translate(${wx}, 96)`}>
          <rect x="-18" y="-12" width="36" height="12" rx="2" fill="#22272F" stroke="#0E1014" strokeWidth="1.2" />
          <circle cx="-10" cy="4" r="9.5" fill="#2B303A" stroke="#101217" strokeWidth="1.5" />
          <circle cx="10" cy="4" r="9.5" fill="#2B303A" stroke="#101217" strokeWidth="1.5" />
          <circle cx="-10" cy="4" r="3.4" fill="#8C99AB" />
          <circle cx="10" cy="4" r="3.4" fill="#8C99AB" />
        </g>
      ))}
      <path d="M-210,88 L-150,-8 Q-128,-42 -68,-44 L440,-44 L440,88 Z" fill={`url(#${idPrefix}-train-hull)`} stroke="#222933" strokeWidth="2.2" />
      <rect x="-102" y="-10" width="542" height="34" fill="#18202B" opacity="0.94" />
      <rect x="-134" y="34" width="574" height="5.5" fill="#E3B34C" />
      <rect x="-148" y="42" width="588" height="2.4" fill="#FFE6A3" opacity="0.72" />
      <polygon points="-210,88 -194,54 -152,54 -152,88" fill="#3B4350" stroke="#151920" strokeWidth="1.6" />
      <polygon points="-218,94 -194,76 -152,76 -152,96" fill="#262C36" stroke="#101318" strokeWidth="1.4" />
      <ellipse cx="-164" cy="18" rx="10" ry="12" fill="#FFF8DC" stroke="#8C99AB" strokeWidth="2.2" />
      <polygon points="-164,8 -280,-22 -280,62 -164,28" fill="#FFEFA8" opacity="0.16" pointerEvents="none" />
      <polygon points="-140,-4 -102,-32 -56,-32 -66,-4" fill={`url(#${idPrefix}-train-glass)`} stroke="#28313E" strokeWidth="1.6" />
      {[-34, 24, 224, 286, 348].map((wx, wi) => (
        <RealisticMultiPaneWindow
          key={wx}
          x={wx}
          y={-5}
          w={48}
          h={25}
          idPrefix={`${idPrefix}-tw-${wi}`}
          variant="warm"
          cols={2}
          rows={1}
          curtains={false}
          frameColor="#2D3542"
          sillColor="#9AA6B5"
        />
      ))}
      <g transform="translate(116, -24)">
        <rect x="0" y="0" width="66" height="108" fill="#2A1E12" stroke="#1B2029" strokeWidth="1.6" />
        <rect x="4" y="4" width="58" height="96" fill="#FFCA70" opacity="0.62" />
        <rect x={-openShift} y="2" width="33" height="104" fill="#BAC6D4" stroke="#2A313D" strokeWidth="1.4" />
        <rect x={33 + openShift} y="2" width="33" height="104" fill="#A9B6C7" stroke="#2A313D" strokeWidth="1.4" />
        <rect x="4" y="96" width="58" height="6" fill="#5D6775" stroke="#181C24" strokeWidth="1.1" />
        <rect x="0" y="106" width="66" height="6" fill="#464E59" stroke="#181C24" strokeWidth="1.1" />
      </g>
      <path d="M-92,-39 L436,-39" stroke="#FFFFFF" strokeWidth="3.2" opacity="0.78" />
    </g>
  );
};

export const District12StationFacade: React.FC<{ idPrefix: string }> = ({ idPrefix }) => (
  <g>
    <defs>
      <pattern id={`${idPrefix}-st-brick`} width="14" height="9" patternUnits="userSpaceOnUse">
        <rect width="14" height="9" fill="#5E3C34" />
        <path d="M0,4.5 H14 M0,9 H14 M7,0 V4.5 M0,4.5 V9 M14,4.5 V9" stroke="#2E1B17" strokeWidth="0.85" />
        <rect x="1" y="1" width="5" height="2.6" fill="#784C42" opacity="0.45" />
      </pattern>
      <linearGradient id={`${idPrefix}-st-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3B4657" />
        <stop offset="68%" stopColor="#667180" />
        <stop offset="100%" stopColor="#949BA3" />
      </linearGradient>
    </defs>
    {/* Overcast Appalachian haze & 3 layered ridges for 2.5D depth */}
    <rect x="-120" y="-40" width="940" height="285" fill={`url(#${idPrefix}-st-sky)`} />
    <path d="M-80,170 Q80,98 220,136 Q380,82 540,128 Q640,98 780,142 L780,250 L-80,250 Z" fill="#444E5C" opacity="0.64" />
    <path d="M-60,188 Q100,122 250,156 Q410,108 560,148 Q660,122 760,164 L760,250 L-60,250 Z" fill="#2F3742" opacity="0.88" />
    {/* Distant mine headframe & smokestacks on right ridge */}
    <g transform="translate(556, 118)" fill="#1F242C" opacity="0.72">
      <rect x="0" y="12" width="7" height="58" />
      <rect x="14" y="0" width="8" height="70" />
      <polygon points="34,70 46,24 54,24 66,70 60,70 50,32 40,70" />
      <circle cx="50" cy="24" r="6" fill="none" stroke="#1F242C" strokeWidth="2" />
    </g>
    {/* 2.5D Extruded District 12 Depot Brick House (front + shaded side wall + pitched shingle roof) */}
    <polygon points="248,96 314,116 314,244 248,244" fill="#321F1B" stroke="#170E0C" strokeWidth="1.6" />
    <rect x="-24" y="96" width="272" height="148" fill={`url(#${idPrefix}-st-brick)`} stroke="#1B1210" strokeWidth="2" />
    <rect x="-24" y="230" width="272" height="14" fill="#544E4A" stroke="#1C1816" strokeWidth="1.2" />
    {/* Brick corner quoins */}
    {[106, 128, 150, 172, 194, 216].map((qy) => (
      <rect key={qy} x="236" y={qy} width="12" height="11" fill="#786F66" stroke="#292320" strokeWidth="0.9" />
    ))}
    {/* Extruded pitched roof with shingle ribs & chimney */}
    <rect x="44" y="34" width="20" height="44" fill="#472D27" stroke="#180F0D" strokeWidth="1.3" />
    <polygon points="64,34 74,40 74,78 64,78" fill="#2A1A16" stroke="#160E0C" strokeWidth="1" />
    <polygon points="-38,98 112,48 262,98" fill="#262B34" stroke="#101318" strokeWidth="2" />
    <polygon points="112,48 168,66 322,116 262,98" fill="#1B1F26" stroke="#0E1014" strokeWidth="1.6" />
    {[0, 1, 2, 3, 4].map((sr) => (
      <line key={sr} x1={112 - sr * 24} y1={48 + sr * 10} x2={262 + sr * 12} y2={98 + sr * 3} stroke="#101318" strokeWidth="0.8" opacity="0.55" />
    ))}
    {/* Deep overhanging station canopy with timber knee braces */}
    <polygon points="-32,140 278,140 318,158 -32,158" fill="#2D221A" stroke="#120C08" strokeWidth="1.6" />
    <rect x="-32" y="158" width="290" height="8" fill="#1A130E" opacity="0.45" />
    {[24, 114, 204].map((bx) => (
      <polygon key={bx} points={`${bx},158 ${bx + 8},158 ${bx},178`} fill="#3B291E" stroke="#160F0B" strokeWidth="1" />
    ))}
    {/* Lit District 12 Depot Sign */}
    <rect x="44" y="110" width="158" height="24" rx="2.5" fill="#1F1A16" stroke="#D4AD5A" strokeWidth="1.7" />
    <text x="123" y="126" textAnchor="middle" fill="#FFE69E" fontSize="9.8" fontWeight="800" letterSpacing="1.8" fontFamily="'Plus Jakarta Sans', sans-serif">DISTRICT 12</text>
    {/* Realistic multi-pane recessed station windows */}
    {[16, 92, 168].map((wx, wi) => (
      <RealisticMultiPaneWindow
        key={wx}
        x={wx}
        y={168}
        w={52}
        h={44}
        idPrefix={`${idPrefix}-sw-${wi}`}
        variant="warm"
        cols={2}
        rows={2}
        frameColor="#2B2018"
        sillColor="#787067"
      />
    ))}
    {/* Hanging vintage platform brass lantern */}
    <g transform="translate(274, 168)">
      <line x1="0" y1="-10" x2="0" y2="4" stroke="#1E1C1A" strokeWidth="2" />
      <circle cy="8" r="18" fill="#FFCA63" opacity="0.2" />
      <rect x="-4" y="4" width="8" height="10" rx="1.5" fill="#FFEBA3" stroke="#362814" strokeWidth="1" />
    </g>
    {/* Perspective concrete boarding platform & tactile yellow strip */}
    <polygon points="-80,242 780,242 820,392 -120,392" fill="#463E3A" stroke="#1C1816" strokeWidth="1.6" />
    <line x1="-80" y1="242" x2="780" y2="242" stroke="#857B73" strokeWidth="2.8" opacity="0.6" />
    <rect x="-80" y="294" width="900" height="5.5" fill="#E3B34C" opacity="0.56" />
    {[100, 260, 420, 580].map((lx) => (
      <line key={lx} x1={lx} y1="242" x2={lx + (lx - 343) * 0.22} y2="392" stroke="#241F1D" strokeWidth="1.1" opacity="0.4" />
    ))}
  </g>
);

export const IronStationGateFence: React.FC<{ x: number; y: number; width: number }> = ({ x, y, width }) => {
  const posts = Math.max(4, Math.floor(width / 16));
  return (
    <g transform={`translate(${x}, ${y})`}>
      <line x1="0" y1="-54" x2={width} y2="-54" stroke="#1A1E24" strokeWidth="3.6" />
      <line x1="0" y1="-8" x2={width} y2="-8" stroke="#1A1E24" strokeWidth="3.8" />
      {Array.from({ length: posts + 1 }).map((_, i) => {
        const px = (i / posts) * width;
        return (
          <g key={i}>
            <line x1={px} y1="-62" x2={px} y2="4" stroke="#222830" strokeWidth={i % 4 === 0 ? "3.4" : "2.1"} />
            {i % 2 === 0 && <polygon points={`${px},-68 ${px + 3},-60 ${px - 3},-60`} fill="#313945" />}
          </g>
        );
      })}
    </g>
  );
};

export const CapitolPrepTunnelBackdrop: React.FC<{ idPrefix: string; neonPulse?: number }> = ({ idPrefix, neonPulse = 0 }) => (
  <g>
    <defs>
      <linearGradient id={`${idPrefix}-neon-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#161036" />
        <stop offset="52%" stopColor="#4F266B" />
        <stop offset="100%" stopColor="#E69B66" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-stone-arch`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#4A4240" />
        <stop offset="55%" stopColor="#2F2928" />
        <stop offset="100%" stopColor="#161314" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-cobble-floor`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#463D42" />
        <stop offset="48%" stopColor="#2B252A" />
        <stop offset="100%" stopColor="#141116" />
      </linearGradient>
    </defs>
    {/* Capitol dusk skyline seen through vaulted 2.5D tunnel mouth */}
    <rect x="120" y="14" width="446" height="252" fill={`url(#${idPrefix}-neon-sky)`} />
    {/* Distant hazy silhouettes for aerial perspective */}
    <g opacity="0.48">
      <CapitolSkyscraper25D x={198} y={66} w={36} h={198} sideW={10} baseColor="#413063" sideColor="#281D40" accentColor="#FFB8E6" seed={1} spire />
      <CapitolSkyscraper25D x={418} y={56} w={38} h={208} sideW={10} baseColor="#3B3569" sideColor="#221F42" accentColor="#8FE8FF" seed={2} spire />
    </g>
    {/* Foreground detailed 2.5D Capitol glass skyscrapers */}
    <CapitolSkyscraper25D x={168} y={84} w={42} h={182} sideW={12} baseColor="#2D234F" sideColor="#191330" accentColor="#FF6EC4" seed={3} />
    <CapitolSkyscraper25D x={226} y={48} w={50} h={218} sideW={14} baseColor="#22305C" sideColor="#121A36" accentColor="#4CE8FF" seed={4} spire />
    <CapitolSkyscraper25D x={294} y={32} w={56} h={234} sideW={16} baseColor="#362254" sideColor="#1D1230" accentColor="#FFE070" seed={5} spire />
    <CapitolSkyscraper25D x={368} y={52} w={48} h={214} sideW={14} baseColor="#203259" sideColor="#111C33" accentColor="#FF75B5" seed={6} />
    <CapitolSkyscraper25D x={436} y={42} w={50} h={224} sideW={14} baseColor="#2B2252" sideColor="#16102E" accentColor="#54E3FF" seed={7} spire />
    {/* Subtle sweeping skyline spotlights */}
    <polygon points="248,260 210,16 236,16" fill="#FFFFFF" opacity={(0.08 + Math.sin(neonPulse) * 0.03).toFixed(2)} />
    <polygon points="434,260 478,16 452,16" fill="#FFE6B0" opacity={(0.08 + Math.cos(neonPulse) * 0.03).toFixed(2)} />
    {/* Receding inner 2.5D stone tunnel vault rings (true depth!) */}
    <path d="M-80,-30 L766,-30 L766,262 L526,262 L526,188 A183,152 0 0,0 160,188 L160,262 L-80,262 Z" fill={`url(#${idPrefix}-stone-arch)`} stroke="#141111" strokeWidth="2.4" />
    {[
      { inset: 0, stroke: "#756B63", width: 12, op: 0.78 },
      { inset: 22, stroke: "#4F4844", width: 8, op: 0.68 },
      { inset: 40, stroke: "#36312F", width: 6, op: 0.56 },
    ].map((rib, ri) => {
      const lx = 160 + rib.inset * 0.45;
      const rx = 526 - rib.inset * 0.45;
      const rxh = (rx - lx) / 2;
      const ryh = 152 - rib.inset * 0.7;
      return (
        <path
          key={ri}
          d={`M${lx.toFixed(1)},262 L${lx.toFixed(1)},${(188 + rib.inset * 0.16).toFixed(1)} A${rxh.toFixed(1)},${ryh.toFixed(1)} 0 0,1 ${rx.toFixed(1)},${(188 + rib.inset * 0.16).toFixed(1)} L${rx.toFixed(1)},262`}
          fill="none"
          stroke={rib.stroke}
          strokeWidth={rib.width}
          opacity={rib.op}
        />
      );
    })}
    {/* 2.5D stone side wall pilasters & mounted brass industrial sconces with downward light cones */}
    {[40, 108, 578, 646].map((px) => (
      <rect key={px} x={px - 10} y="-20" width="20" height="282" fill="#292424" stroke="#120F10" strokeWidth="1.2" opacity="0.65" />
    ))}
    {[108, 578].map((sx) => (
      <g key={sx} transform={`translate(${sx}, 152)`}>
        <polygon points="-8,12 8,12 52,148 -52,148" fill="#FFD37A" opacity="0.1" pointerEvents="none" />
        <rect x="-12" y="-12" width="24" height="26" rx="3" fill="#2A2422" stroke="#120F0E" strokeWidth="1.4" />
        <rect x="-7" y="-7" width="14" height="16" rx="2" fill="#FFE7A6" stroke="#6E4E1B" strokeWidth="1" />
        <line x1="-7" y1="1" x2="7" y2="1" stroke="#4D3512" strokeWidth="1.2" />
      </g>
    ))}
    {/* Perspective stone tunnel floor with glossy neon sunset bounce */}
    <polygon points="-100,256 786,256 820,396 -134,396" fill={`url(#${idPrefix}-cobble-floor)`} />
    {[0.2, 0.45, 0.72].map((t) => {
      const py = 256 + t * 140;
      return <line key={t} x1={-100 - t * 30} y1={py} x2={786 + t * 30} y2={py} stroke="#8C7E8C" strokeWidth="1" opacity="0.22" />;
    })}
    <ellipse cx="343" cy="276" rx="176" ry="20" fill="#FF9EE0" opacity="0.16" />
    <ellipse cx="343" cy="288" rx="122" ry="14" fill="#6BE0FF" opacity="0.12" />
  </g>
);

export const AntiqueTimberCartProp: React.FC<{ x: number; y: number; wheelRotDeg?: number; scale?: number }> = ({ x, y, wheelRotDeg = 0, scale = 1 }) => (
  <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`}>
    <ellipse cx="0" cy="48" rx="84" ry="9" fill="#0B090C" opacity="0.55" />
    <line x1="68" y1="8" x2="176" y2="12" stroke="#4D3523" strokeWidth="6" strokeLinecap="round" />
    <line x1="68" y1="-2" x2="168" y2="2" stroke="#3B281A" strokeWidth="4.6" strokeLinecap="round" />
    <rect x="-72" y="-16" width="144" height="36" fill="#4A3220" stroke="#180F0A" strokeWidth="2" />
    {[-54, -27, 0, 27, 54].map((rx) => (
      <rect key={rx} x={rx - 3} y="-46" width="6" height="32" fill="#5E4029" stroke="#1A100A" strokeWidth="1" />
    ))}
    <rect x="-76" y="-50" width="152" height="7" rx="1.5" fill="#6E4C32" stroke="#1A100A" strokeWidth="1.4" />
    <rect x="-24" y="-8" width="48" height="22" rx="2" fill="#2A2422" stroke="#B8913D" strokeWidth="1.3" />
    <text x="0" y="7" textAnchor="middle" fill="#FFE082" fontSize="11.5" fontWeight="900" fontFamily="'Plus Jakarta Sans', sans-serif">12</text>
    <g transform={`translate(-18, 22) rotate(${wheelRotDeg.toFixed(1)})`}>
      <circle r="30" fill="none" stroke="#362417" strokeWidth="7.5" />
      <circle r="30" fill="none" stroke="#8C939E" strokeWidth="1.8" />
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={i} x1="0" y1="0" x2={Math.cos((i / 8) * Math.PI * 2) * 28} y2={Math.sin((i / 8) * Math.PI * 2) * 28} stroke="#593C27" strokeWidth="2.8" />
      ))}
      <circle r="6.5" fill="#2E2118" stroke="#8C939E" strokeWidth="1.5" />
    </g>
    <g transform={`translate(48, 22) rotate(${wheelRotDeg.toFixed(1)})`}>
      <circle r="24" fill="none" stroke="#2D1E13" strokeWidth="6" />
      <circle r="24" fill="none" stroke="#757C87" strokeWidth="1.4" />
      {Array.from({ length: 6 }).map((_, i) => (
        <line key={i} x1="0" y1="0" x2={Math.cos((i / 6) * Math.PI * 2) * 22} y2={Math.sin((i / 6) * Math.PI * 2) * 22} stroke="#4D3321" strokeWidth="2.2" />
      ))}
      <circle r="5" fill="#241912" stroke="#757C87" strokeWidth="1.2" />
    </g>
  </g>
);

export const BlackParadeHorseProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  stompPhase?: number;
  headTossDeg?: number;
  snortOpacity?: number;
}> = ({ x, y, scale = 1, stompPhase = 0, headTossDeg = 0, snortOpacity = 0.5 }) => {
  const foreLift = Math.max(0, Math.sin(stompPhase)) * 10;
  const hindLift = Math.max(0, Math.sin(stompPhase + Math.PI)) * 6;
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`}>
      <ellipse cx="0" cy="48" rx="44" ry="7" fill="#0B090C" opacity="0.55" />
      <path d="M-40,-14 Q-56,-4 -54,24 Q-44,10 -38,-4 Z" fill="#121216" stroke="#08080A" strokeWidth="1.1" />
      <path d={`M-32,-2 L-38,24 L-32,${(46 - hindLift).toFixed(1)}`} fill="none" stroke="#18181D" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-22,-2 L-24,24 L-20,46" fill="none" stroke="#222229" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M24,-2 L32,20 L28,${(46 - foreLift).toFixed(1)}`} fill="none" stroke="#202026" strokeWidth="7.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16,0 L18,24 L18,46" fill="none" stroke="#141418" strokeWidth="6.8" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="-2" cy="-10" rx="38" ry="19" fill="#1E1F26" stroke="#0C0C0F" strokeWidth="1.6" />
      <ellipse cx="-4" cy="-16" rx="28" ry="9" fill="#323540" opacity="0.55" />
      <path d="M-10,-28 L-8,8 M14,-26 L26,4 M-32,-6 L28,-6" stroke="#5E3A20" strokeWidth="3.6" fill="none" />
      <circle cx="24" cy="-6" r="2.8" fill="#E3B34C" stroke="#4D350A" strokeWidth="0.7" />
      <circle cx="-9" cy="-6" r="2.4" fill="#E3B34C" />
      <g transform={`translate(24, -18) rotate(${headTossDeg.toFixed(1)})`}>
        <polygon points="-10,6 4,-34 22,-32 10,12" fill="#1C1D24" stroke="#0A0A0D" strokeWidth="1.4" />
        <path d="M4,-34 Q-10,-22 -14,-4 Q-4,-12 2,-18 Z" fill="#0F0F12" />
        <polygon points="10,-36 38,-24 44,-14 34,-6 12,-14" fill="#23242C" stroke="#0A0A0D" strokeWidth="1.4" />
        <polygon points="12,-36 16,-48 22,-34" fill="#1C1D24" stroke="#0A0A0D" strokeWidth="1" />
        <circle cx="24" cy="-24" r="2.3" fill="#FF9E44" />
        <line x1="16" y1="-28" x2="36" y2="-13" stroke="#7A4C2A" strokeWidth="2" />
        <circle cx="35" cy="-12" r="2.5" fill="#FFE082" />
        {snortOpacity > 0.05 && (
          <g opacity={(snortOpacity * 0.65).toFixed(2)}>
            <ellipse cx="52" cy="-11" rx="8" ry="5" fill="#E8EEF5" />
            <ellipse cx="62" cy="-9" rx="5.5" ry="3.5" fill="#FFFFFF" opacity="0.6" />
          </g>
        )}
      </g>
    </g>
  );
};

export const MinerHelmetOverlay: React.FC<{ y?: number; lampOn?: boolean; flip?: boolean }> = ({ y = -102, lampOn = true, flip = false }) => (
  <g transform={`translate(0, ${y}) scale(${flip ? -1 : 1}, 1)`} pointerEvents="none">
    <path d="M-19,4 C-19,-14 19,-14 19,4 Z" fill="#2A2E36" stroke="#101217" strokeWidth="1.5" />
    <ellipse cx="0" cy="4" rx="23" ry="4.5" fill="#1C1F24" stroke="#0C0D10" strokeWidth="1.3" />
    <rect x="-5" y="-12" width="11" height="8" rx="2" fill="#8C6D32" stroke="#241A08" strokeWidth="1" />
    <circle cx="1" cy="-8" r="2.8" fill={lampOn ? "#FFF2B2" : "#4A4E57"} />
    {lampOn && <polygon points="4,-10 56,-28 56,12 4,-6" fill="#FFE99E" opacity="0.18" />}
  </g>
);
