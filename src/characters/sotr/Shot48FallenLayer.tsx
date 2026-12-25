import React from "react";
import { type Shot48FrameState } from "../../logic/sotrShot46To50State";
import { SpikedCornucopia50, TributePedestalRing } from "./Shot9CornucopiaAndFlowers";
import { Shot9LandscapeBackdrop } from "./Shot9LandscapeBackdrop";

interface Shot48LayerProps {
  idPrefix: string;
  frame: Shot48FrameState;
  layerHero: boolean;
  layerSupport: boolean;
  layerFx: boolean;
  layerBackdrop: boolean;
}

export const Shot48FallenLayer: React.FC<Shot48LayerProps> = ({
  idPrefix, frame, layerHero, layerSupport, layerFx, layerBackdrop,
}) => {
  // Reuse Shot 9's gorgeous overhead arena landscape with a compatible frame stub
  const compatFrame = {
    frameIndex: frame.frameIndex,
    globalTimeSec: frame.globalTimeSec,
    localTimeSec: frame.localTimeSec,
    progress: frame.progress,
    activeFocus: "ring" as const,
    phaseLabel: frame.phaseLabel,
    voText: frame.voText,
    orbitDeg: frame.rotateDeg,
    zoom: frame.zoom,
    flowerWave: frame.localTimeSec * 0.8,
    cloakBillow: 0.4,
    cloudDrift: frame.smokeDrift,
    windGust: 0.5,
  };

  return (
    <g transform={`translate(343, 193) rotate(${frame.rotateDeg.toFixed(2)}) scale(${frame.zoom.toFixed(3)})`}>
      {layerBackdrop && (
        <Shot9LandscapeBackdrop idPrefix={idPrefix} frame={compatFrame} showLandscape />
      )}

      {/* Scarred flattened flower remnants & ring pedestals */}
      <g opacity="0.62">
        <circle cx="0" cy="0" r="102" fill="none" stroke="#6E4E38" strokeWidth="14" strokeDasharray="18 14" opacity="0.52" />
        <circle cx="0" cy="0" r="128" fill="none" stroke="#8C2626" strokeWidth="8" strokeDasharray="12 22" opacity="0.45" />
      </g>
      <TributePedestalRing radius={152} count={48} />

      {/* Center spiked Cornucopia */}
      <SpikedCornucopia50 idPrefix={`${idPrefix}-corn`} scale={0.96} />

      {layerSupport && (
        <g>
          {/* 18 respectful motionless white-cloaked fallen tribute markers scattered outside ring */}
          {Array.from({ length: 18 }).map((_, i) => {
            const a = (i / 18) * Math.PI * 2 + 0.14;
            const r = 82 + (i % 3) * 26;
            const fx = Math.cos(a) * r;
            const fy = Math.sin(a) * r;
            return (
              <g key={`f-${i}`} transform={`translate(${fx.toFixed(1)}, ${fy.toFixed(1)}) rotate(${((i * 53) % 360).toFixed(0)})`}>
                <ellipse cx="0" cy="2.2" rx="10" ry="5" fill="#0A1A0E" opacity="0.46" />
                <path d="M-9,-3.5 L4,-5 L6,0 L4,5 L-9,3.5 Z" fill="#EFECE6" stroke="#595248" strokeWidth="0.9" />
                <path d="M-9,-3.5 L0,-2 L0,2 L-9,3.5 Z" fill="#CFC8BC" opacity="0.7" />
                <circle cx="6.2" cy="0" r="2.8" fill={i % 3 === 0 ? "#8F654E" : "#C9A88E"} stroke="#4A3628" strokeWidth="0.6" />
                <rect x="-2" y="-3.2" width="2.5" height="6.4" fill={i % 2 === 0 ? "#1D4ED8" : "#B8283B"} opacity="0.72" />
              </g>
            );
          })}
        </g>
      )}

      {layerHero && (
        <g>
          {/* 14 victorious Careers regrouped in a tight defensive perimeter hoisting blades */}
          {Array.from({ length: 14 }).map((_, i) => {
            const a = (i / 14) * Math.PI * 2;
            const cx = Math.cos(a) * 56;
            const cy = Math.sin(a) * 56;
            return (
              <g key={`c-${i}`} transform={`translate(${cx.toFixed(1)}, ${cy.toFixed(1)})`}>
                <circle cx="1.5" cy="2" r="5.5" fill="#0A1A0E" opacity="0.52" />
                <circle cx="0" cy="0" r="5.4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1" />
                <circle cx="0" cy="0" r="2.6" fill={i % 2 === 0 ? "#B8283B" : "#1F4F8C"} />
                <line x1="2" y1="-2" x2="8" y2="-8" stroke="#E8F3FF" strokeWidth="1.6" strokeLinecap="round" />
              </g>
            );
          })}
        </g>
      )}

      {layerFx && (
        <g pointerEvents="none">
          {/* Drifting white cannon smoke wisps & subtle expanding cannon pulse rings */}
          {[
            { x: -116, y: -42 }, { x: 124, y: 66 }, { x: -34, y: 132 },
          ].map((sm, i) => (
            <g key={i} transform={`translate(${sm.x}, ${sm.y})`}>
              <circle cx="0" cy="0" r={16 + ((frame.smokeDrift * 18 + i * 9) % 24)} fill="none" stroke="#FFFFFF" strokeWidth="1.6" opacity={(0.36 * frame.cannonPulse).toFixed(2)} />
              <ellipse cx={frame.smokeDrift * 12} cy={-frame.smokeDrift * 10} rx="22" ry="12" fill="#F2F6FA" opacity="0.22" />
            </g>
          ))}
        </g>
      )}
    </g>
  );
};
