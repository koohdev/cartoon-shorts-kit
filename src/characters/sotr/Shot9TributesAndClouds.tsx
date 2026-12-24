import React from "react";
import {
  SHOT9_TRIBUTE_COUNT,
  shot9Controller,
  type Shot9FrameState,
} from "../../logic/sotrShot9State";

/**
 * Single crouching rigged tribute in a bright white billowing cloak trimmed in
 * their district's color (rendered facing inward toward the Cornucopia).
 */
export const WhiteCloakedTribute: React.FC<{
  trim: string;
  accent: string;
  skin: string;
  hair: string;
  cloakFlutter: number;
  windAmp: number;
  scale?: number;
}> = ({ trim, accent, skin, hair, cloakFlutter, windAmp, scale = 1 }) => {
  const billow = Math.sin(cloakFlutter) * 2.6 * windAmp;
  const flutter2 = Math.cos(cloakFlutter * 1.5 + 0.8) * 1.8 * windAmp;

  return (
    <g transform={`scale(${scale})`}>
      {/* Crisp grounded boot shadow onto pedestal */}
      <ellipse cx="0.6" cy="2.4" rx="5.2" ry="3.2" fill="#0B1310" opacity="0.54" />

      {/* Billowing bright white cloak trailing OUTWARD behind crouching tribute */}
      <path
        d={`M-4.6,-2 C-5.8,-6.5 -6.2,-12 ${(-4.5 + billow * 0.45).toFixed(1)},-15.5 C-1.5,-16.8 1.5,-16.8 ${(4.5 + billow * 0.45).toFixed(1)},-15.5 C6.2,-12 5.8,-6.5 4.6,-2 L${(3.8 + flutter2 * 0.35).toFixed(1)},-1 L0,-2.6 L${(-3.8 + flutter2 * 0.35).toFixed(1)},-1 Z`}
        fill="#F8FAFD"
        stroke="#2C3A4F"
        strokeWidth="0.95"
      />
      {/* Cloak fold shadow giving crisp 2.5D cloth volume */}
      <path
        d={`M0,-2.6 L${(2.6 + billow * 0.3).toFixed(1)},-14.2 L${(4.5 + billow * 0.45).toFixed(1)},-15.5 C6.2,-12 5.8,-6.5 4.6,-2 Z`}
        fill="#D2DCE8"
        opacity="0.72"
      />
      {/* Bold district-colored trim band along billowing hem & hood collar */}
      <path
        d={`M${(-4.6 + billow * 0.4).toFixed(1)},-14.8 Q0,${(-17.4 - Math.abs(billow) * 0.35).toFixed(1)} ${(4.6 + billow * 0.4).toFixed(1)},-14.8`}
        fill="none"
        stroke={trim}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d={`M-4.4,-2.5 Q0,-4.4 4.4,-2.5`}
        fill="none"
        stroke={trim}
        strokeWidth="1.6"
      />

      {/* Crouched boots/legs poised to sprint inward */}
      <rect x="-3.8" y="0.4" width="2.6" height="3.2" rx="1" fill="#1D222B" stroke="#0C0F14" strokeWidth="0.5" />
      <rect x="1.2" y="0.4" width="2.6" height="3.2" rx="1" fill="#1D222B" stroke="#0C0F14" strokeWidth="0.5" />

      {/* Articulated crouched shoulders & forward-reaching forearms */}
      <path d="M-4.8,0.8 C-5.4,-2.2 -3.6,-4.2 -1.2,-4.2 L1.2,-4.2 C3.6,-4.2 5.4,-2.2 4.8,0.8 Z" fill="#FFFFFF" stroke="#2B384A" strokeWidth="0.7" />
      <circle cx="-4.2" cy="1.8" r="1.25" fill={skin} stroke="#2E2018" strokeWidth="0.4" />
      <circle cx="4.2" cy="1.8" r="1.25" fill={skin} stroke="#2E2018" strokeWidth="0.4" />
      {/* District clasp fastening cloak at shoulder blades */}
      <circle cx="0" cy="-2.2" r="1.4" fill={accent} stroke={trim} strokeWidth="0.75" />

      {/* Tribute head peering intently inward toward Cornucopia */}
      <circle cx="0" cy="1.6" r="3.4" fill={skin} stroke="#281C15" strokeWidth="0.65" />
      {/* Distinct hair crown */}
      <path d="M-3.3,1.2 C-3.3,-2.2 3.3,-2.2 3.3,1.2 C1.8,0 -1.8,0 -3.3,1.2 Z" fill={hair} />
      {/* Bright white hood rim framing back of head */}
      <path d="M-3.8,0.6 C-3.6,-3.6 3.6,-3.6 3.8,0.6" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
    </g>
  );
};

/**
 * Layer 2 — All 48 crouching white-cloaked tributes evenly spaced around the arena ring.
 */
export const Shot9TributesRingLayer: React.FC<{
  frame: Shot9FrameState;
  radius?: number;
}> = ({ frame, radius = 152 }) => (
  <g>
    {Array.from({ length: SHOT9_TRIBUTE_COUNT }).map((_, i) => {
      const spec = shot9Controller.getTributeSpec(i);
      const flutter = frame.cloakWave * (i % 3 === 0 ? 1 : 0.6667) + i * 0.87;
      return (
        <g
          key={i}
          transform={`rotate(${spec.angleDeg}) translate(0, ${-radius}) rotate(180)`}
        >
          <WhiteCloakedTribute
            trim={spec.trim}
            accent={spec.accent}
            skin={spec.skin}
            hair={spec.hair}
            cloakFlutter={flutter}
            windAmp={Math.min(1.4, 0.72 + frame.windGust * 0.45)}
            scale={0.95}
          />
        </g>
      );
    })}
  </g>
);

/**
 * Layer 1 — Drifting white cloud wisps & wind-swept golden meadow pollen across overhead lens.
 */
export const Shot9CloudPollenLayer: React.FC<{
  frame: Shot9FrameState;
}> = ({ frame }) => {
  const clouds = [
    { x: -160, y: 74, s: 1.15, sp: 1.0, op: 0.24 },
    { x: 520, y: 122, s: 1.35, sp: 0.85, op: 0.20 },
    { x: 180, y: 318, s: 1.05, sp: 1.18, op: 0.18 },
    { x: 640, y: 274, s: 0.92, sp: 0.95, op: 0.22 },
  ];
  const pollens = Array.from({ length: 18 }).map((_, i) => ({
    bx: (i * 97) % 740,
    by: (i * 53) % 390,
    r: 1.2 + (i % 3) * 0.75,
    sp: 0.65 + (i % 4) * 0.22,
  }));

  return (
    <g pointerEvents="none">
      {/* Translucent drifting white cloud wisps skimming lens edges */}
      {clouds.map((c, i) => {
        const cx = ((c.x + frame.cloudDrift * 220 * c.sp) % 980) - 140;
        const cy = c.y + Math.sin(frame.cloudDrift * Math.PI * 2 + i * 1.4) * 8;
        return (
          <g key={`cld-${i}`} transform={`translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) scale(${c.s})`} opacity={c.op}>
            <ellipse cx="0" cy="0" rx="68" ry="18" fill="#FFFFFF" />
            <ellipse cx="-32" cy="-8" rx="40" ry="14" fill="#F2F7FF" />
            <ellipse cx="28" cy="-10" rx="44" ry="15" fill="#FFFFFF" />
          </g>
        );
      })}

      {/* Wind-swept glowing meadow pollen specks (strictly monotonic loop!) */}
      {pollens.map((p, i) => {
        const t = (frame.progress * p.sp + i * 0.11) % 1;
        const px = -20 + ((p.bx + t * 760) % 760);
        const py = p.by + Math.sin(t * Math.PI * 2 + i) * 14;
        return (
          <circle
            key={`pl-${i}`}
            cx={px.toFixed(1)}
            cy={py.toFixed(1)}
            r={p.r}
            fill={i % 3 === 0 ? "#FFF8C4" : "#FFFFFF"}
            opacity={(0.78 * Math.sin(t * Math.PI)).toFixed(2)}
          />
        );
      })}
    </g>
  );
};
