import React from "react";
import { SpikedCornucopia50, TributePedestalRing } from "../characters/sotr/Shot9CornucopiaAndFlowers";
import { OverheadGnarledTree, SnowcappedVolcanoProp } from "../characters/sotr/Shot9LandscapeBackdrop";
import { WhiteCloakedTribute } from "../characters/sotr/Shot9TributesAndClouds";
import { DISTRICT_TRIMS } from "../logic/sotrShot9State";

/**
 * Isolated 240x180 Library preview artwork for all 6 registered Shot 9 assets.
 */
export function renderShot9PreviewArtwork(
  itemId: string,
  idPrefix: string
): React.ReactElement | null {
  switch (itemId) {
    case "sotr_50th_cornucopia":
      return (
        <g transform="translate(120, 96)">
          <SpikedCornucopia50 idPrefix={`${idPrefix}-corn`} scale={1.36} />
        </g>
      );
    case "sotr_48_white_tributes":
      return (
        <g>
          {DISTRICT_TRIMS.slice(0, 4).map((d, i) => (
            <g key={d.district} transform={`translate(${48 + i * 48}, 118)`}>
              <WhiteCloakedTribute
                trim={d.trim}
                accent={d.accent}
                skin={["#F0C7A8", "#C8926C", "#87593C", "#E8BFA0"][i]}
                hair={["#261B15", "#4D3220", "#181414", "#C4954D"][i]}
                cloakFlutter={i * 1.1}
                windAmp={0.95}
                scale={2.4}
              />
            </g>
          ))}
        </g>
      );
    case "sotr_toxic_flower_stripes":
      return (
        <g transform="translate(120, 90)">
          {[
            { y: -38, c: "#FF3B8D", hi: "#FF9EC7", ctr: "#FFE36E" },
            { y: -12, c: "#FFB82E", hi: "#FFE68A", ctr: "#9E2A1C" },
            { y: 14, c: "#9B4DFF", hi: "#D7B3FF", ctr: "#FFF08A" },
            { y: 40, c: "#2E90FA", hi: "#9AD0FF", ctr: "#FFF5A8" },
          ].map((row, ri) => (
            <g key={ri}>
              {[-76, -46, -16, 14, 44, 74].map((x, xi) => (
                <g key={xi} transform={`translate(${x}, ${row.y + (xi % 2 === 0 ? -3 : 3)}) rotate(${xi * 29 + ri * 17})`}>
                  {[0, 72, 144, 216, 288].map((deg) => (
                    <ellipse key={deg} cx="0" cy="-6" rx="4.2" ry="6" fill={row.c} transform={`rotate(${deg})`} />
                  ))}
                  <circle r="3.4" fill={row.ctr} />
                </g>
              ))}
            </g>
          ))}
        </g>
      );
    case "sotr_arena_volcano_woods":
      return (
        <g transform="translate(120, 90)">
          <rect x="-120" y="-90" width="240" height="180" fill="#173D22" />
          <OverheadGnarledTree x={-86} y={-48} r={28} seed={2} />
          <OverheadGnarledTree x={-78} y={54} r={30} seed={5} />
          <OverheadGnarledTree x={88} y={-42} r={28} seed={8} />
          <OverheadGnarledTree x={82} y={52} r={26} seed={11} />
          <SnowcappedVolcanoProp x={0} y={0} scale={0.86} plumeShift={0.35} idPrefix={`${idPrefix}-volc`} />
        </g>
      );
    case "sotr_tribute_pedestal_ring":
      return (
        <g transform="translate(120, 90) scale(0.45)">
          <TributePedestalRing radius={146} count={48} />
        </g>
      );
    case "sotr_meadow_cloud_pollen_fx":
      return (
        <g transform="translate(120, 90)">
          <rect x="-104" y="-68" width="208" height="136" rx="10" fill="#1D3E5E" opacity="0.55" />
          <g opacity="0.65">
            <ellipse cx="-34" cy="-16" rx="46" ry="16" fill="#FFFFFF" />
            <ellipse cx="32" cy="18" rx="52" ry="18" fill="#EDF5FF" />
          </g>
          {[[-64, 24], [-18, -32], [12, 34], [54, -22], [72, 8], [-44, 42]].map(([px, py], i) => (
            <circle key={i} cx={px} cy={py} r={i % 2 === 0 ? 3.5 : 2.5} fill="#FFF5B8" />
          ))}
          <text x="-88" y="-44" fill="#FFE69A" fontSize="9.5" fontWeight="700" letterSpacing="1">
            CLOUD · POLLEN FX
          </text>
        </g>
      );
    default:
      return null;
  }
}
