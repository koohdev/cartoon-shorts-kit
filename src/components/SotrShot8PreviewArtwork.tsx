import React from "react";
import { CrystalReapingBowl } from "../characters/sotr/Shot8CrystalBowls";
import { JusticeWarmArchWindow } from "../characters/sotr/Shot8JusticeBackdrop";
import { PeacekeeperGuard } from "../characters/sotr/Shot8PeacekeepersStage";

/**
 * Isolated 240x180 preview artwork for Shot 8 (Four Crystal Reaping Bowls) assets.
 */
export function renderShot8PreviewArtwork(
  itemId: string,
  idPrefix: string
): React.ReactElement | null {
  switch (itemId) {
    case "sotr_crystal_reaping_bowl_pair":
      return (
        <g>
          <g transform="translate(72, 152)">
            <CrystalReapingBowl
              idPrefix={`${idPrefix}-pv-b1`}
              plaque="BOYS · I"
              seed={11}
              windGust={0.95}
              flutterPhase={0.6}
              slipDensity={1.1}
              rimGlintPhase={0.35}
              scale={0.86}
            />
          </g>
          <g transform="translate(168, 152)">
            <CrystalReapingBowl
              idPrefix={`${idPrefix}-pv-g1`}
              plaque="GIRLS · I"
              seed={47}
              windGust={1.05}
              flutterPhase={1.4}
              slipDensity={1.1}
              rimGlintPhase={0.72}
              scale={0.86}
            />
          </g>
        </g>
      );
    case "sotr_folded_paper_slips":
      return (
        <g transform="translate(120, 92)">
          {[
            { x: -46, y: -18, r: -24, s: 1.5, c: "#FFFDF5" },
            { x: -6, y: -32, r: 16, s: 1.4, c: "#EFE6D2" },
            { x: 42, y: -10, r: -34, s: 1.55, c: "#FFFDF5" },
            { x: -24, y: 18, r: 22, s: 1.65, c: "#E5DAC2" },
            { x: 26, y: 26, r: -14, s: 1.5, c: "#F7F1E2" },
            { x: 4, y: -2, r: 8, s: 1.85, c: "#FFFFFF" },
          ].map((sl, i) => (
            <g key={i} transform={`translate(${sl.x}, ${sl.y}) rotate(${sl.r}) scale(${sl.s})`}>
              <polygon points="-14,-5.5 14,-6.5 15,5.5 -13,6.5" fill={sl.c} stroke="#7A6E5C" strokeWidth="0.9" />
              <line x1="-12" y1="0.2" x2="13" y2="-0.2" stroke="#A69A86" strokeWidth="0.7" />
              <text x="0" y="3.2" textAnchor="middle" fill="#7D7260" fontSize="3.4" fontWeight="700">D12</text>
            </g>
          ))}
        </g>
      );
    case "sotr_peacekeeper_line":
      return (
        <g>
          <PeacekeeperGuard x={78} y={160} scale={0.95} side="right" rifleShiftDeg={2} idPrefix={`${idPrefix}-pv-pk1`} />
          <PeacekeeperGuard x={162} y={160} scale={0.95} side="left" rifleShiftDeg={-2} idPrefix={`${idPrefix}-pv-pk2`} />
        </g>
      );
    case "sotr_reaping_timber_stage":
      return (
        <g transform="translate(120, 128)">
          <line x1="-96" y1="-44" x2="96" y2="-44" stroke="#2D2017" strokeWidth="4.5" />
          {[-72, 0, 72].map((sx) => (
            <g key={sx}>
              <rect x={sx - 3} y="-46" width="6" height="30" fill="#2B1E16" stroke="#120C08" strokeWidth="1" />
              <circle cx={sx} cy="-47" r="3.4" fill="#E3B34C" stroke="#362208" strokeWidth="0.8" />
            </g>
          ))}
          <polygon points="-92,-18 92,-18 112,26 -112,26" fill="#594333" stroke="#1C130D" strokeWidth="1.8" />
          {[-4, 10].map((py) => (
            <line key={py} x1={-96 - py * 0.6} y1={py} x2={96 + py * 0.6} y2={py} stroke="#211610" strokeWidth="1.2" opacity="0.65" />
          ))}
          {[-56, -28, 0, 28, 56].map((x) => (
            <line key={x} x1={x} y1="-18" x2={x * 1.24} y2="26" stroke="#1C130D" strokeWidth="1.1" opacity="0.52" />
          ))}
          <rect x="-112" y="25" width="224" height="18" fill="#2B1E16" stroke="#140D09" strokeWidth="1.6" />
        </g>
      );
    case "sotr_justice_warm_windows":
      return (
        <g>
          <defs>
            <linearGradient id={`${idPrefix}-pv-ww`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFF0B8" />
              <stop offset="45%" stopColor="#E6A142" />
              <stop offset="100%" stopColor="#8A4B1C" />
            </linearGradient>
          </defs>
          <rect x="20" y="16" width="200" height="148" fill="#54312B" stroke="#1F1211" strokeWidth="2" />
          <rect x="16" y="12" width="208" height="12" fill="#857F76" stroke="#26221F" strokeWidth="1.5" />
          <JusticeWarmArchWindow x={76} y={40} w={46} h={92} idPrefix={`${idPrefix}-pv`} lit />
          <JusticeWarmArchWindow x={164} y={40} w={46} h={92} idPrefix={`${idPrefix}-pv`} lit />
        </g>
      );
    case "sotr_whip_pan_wind_fx":
      return (
        <g transform="translate(120, 90)">
          <rect x="-92" y="-52" width="184" height="104" rx="5" fill="#2A323F" stroke="#768496" strokeWidth="2" />
          {[-34, -18, -4, 12, 26, 38].map((sy, i) => (
            <line
              key={sy}
              x1={-84 + (i % 2) * 14}
              y1={sy}
              x2={84 - (i % 3) * 12}
              y2={sy}
              stroke={i % 2 === 0 ? "#E8F4FF" : "#FFE0A3"}
              strokeWidth={i === 2 ? "2.8" : "1.5"}
              strokeLinecap="round"
              opacity={i === 2 ? "0.75" : "0.42"}
            />
          ))}
          <polygon points="-22,-18 2,-22 4,-10 -20,-6" fill="#FFFDF5" stroke="#857966" strokeWidth="0.9" transform="rotate(-10 -8 -14)" />
          <polygon points="18,12 42,8 44,18 20,22" fill="#F2EAD6" stroke="#857966" strokeWidth="0.9" transform="rotate(14 30 15)" />
          <text x="-80" y="-36" fill="#FFE6A8" fontSize="8" fontWeight="800">WHIP · WIND FX</text>
        </g>
      );
    default:
      return null;
  }
}
