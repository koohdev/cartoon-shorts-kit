import React from "react";
import { type Shot4FrameState } from "../../logic/sotrShot4State";
import { Shot4JusticeBuildingBack } from "./Shot4JusticeBuilding";
import { type Shot17FrameState } from "../../logic/sotrShot17State";
import { DenseGrassBank } from "./props/SotrTextureDefs";
import { StreetClutterProps } from "./props/Shot17StreetProps";

interface Shot17SeamStreetBackdropProps {
  idPrefix: string;
  frame: Shot17FrameState;
  showStreetClutter: boolean;
}

/**
 * Helper adapting any scene's cloud/smoke drift into the exact Shot4FrameState shape
 * needed to mount the canonical Scene 4 `Shot4JusticeBuildingBack` cleanly.
 */
export function makeJusticeFrameAdapter(cloudShift: number, progress: number): Shot4FrameState {
  const identity = { tx: 0, ty: 0, scale: 1 };
  return {
    frameIndex: Math.floor(progress * 299),
    globalTimeSec: 15 + progress * 5,
    localTimeSec: progress * 5,
    progress,
    phaseLabel: "Justice Building",
    voText: "",
    glideAmount: 1,
    unfurlProgress: 1,
    bannerSnapOvershoot: 0,
    clothWavePhase: cloudShift * 2.4,
    crowdShuffleT: cloudShift,
    smokeDriftX: cloudShift,
    leafT: progress,
    cloudShift,
    bgPlane: identity,
    midPlane: identity,
    heroPlane: identity,
    fgPlane: identity,
  };
}

interface PerspectiveHouseProps {
  side: "left" | "right";
  x: number;
  y: number;
  w: number;
  h: number;
  depthX: number;
  depthY: number;
  wallColor: string;
  sideColor: string;
  roofColor: string;
  litWindow?: boolean;
  watchingElder?: boolean;
  chimneySmoke?: boolean;
  smokeDrift?: number;
}

/**
 * True linear-perspective 2.5D Seam clapboard house whose side wall, windows, shutters,
 * plank seams, and roof overhang all converge mathematically toward the street vanishing point.
 */
const SeamPerspectiveHouse: React.FC<PerspectiveHouseProps> = ({
  side,
  x,
  y,
  w,
  h,
  depthX,
  depthY,
  wallColor,
  sideColor,
  roofColor,
  litWindow = false,
  watchingElder = false,
  chimneySmoke = false,
  smokeDrift = 0,
}) => {
  const dir = side === "left" ? 1 : -1;
  const frontX = x;
  const innerX = x + dir * w;
  const farX = innerX + dir * depthX;
  const farTopY = y + depthY;
  const farBotY = y + h - depthY * 0.72;
  const roofPeakX = (frontX + innerX) * 0.5;
  const roofPeakY = y - h * 0.24;

  // Linear interpolation onto receding side wall face so windows/seams never skew weirdly
  const sidePt = (u: number, v: number) => {
    const sx = innerX + (farX - innerX) * u;
    const topY = y + (farTopY - y) * u;
    const botY = y + h + (farBotY - (y + h)) * u;
    return `${sx.toFixed(1)},${(topY + (botY - topY) * v).toFixed(1)}`;
  };
  const sideXY = (u: number, v: number) => {
    const sx = innerX + (farX - innerX) * u;
    const topY = y + (farTopY - y) * u;
    const botY = y + h + (farBotY - (y + h)) * u;
    return { x: sx, y: topY + (botY - topY) * v };
  };

  const wP0 = sidePt(0.24, 0.26);
  const wP1 = sidePt(0.74, 0.26);
  const wP2 = sidePt(0.74, 0.56);
  const wP3 = sidePt(0.24, 0.56);
  const mTop = sideXY(0.49, 0.26);
  const mBot = sideXY(0.49, 0.56);
  const mL = sideXY(0.24, 0.41);
  const mR = sideXY(0.74, 0.41);
  const elderHead = sideXY(0.49, 0.39);
  const elderL = sideXY(0.32, 0.56);
  const elderR = sideXY(0.66, 0.56);

  return (
    <g>
      {/* Brick chimney with cap rim & drifting smoke */}
      <g>
        <rect
          x={roofPeakX + (dir === 1 ? -14 : 2)}
          y={roofPeakY - 14}
          width="12"
          height="26"
          fill="#4A2E26"
          stroke="#1A110F"
          strokeWidth="1"
        />
        <rect
          x={roofPeakX + (dir === 1 ? -16 : 0)}
          y={roofPeakY - 16}
          width="16"
          height="4"
          fill="#5C3B31"
          stroke="#1A110F"
          strokeWidth="0.9"
        />
        {chimneySmoke &&
          [0, 1, 2].map((si) => {
            const p = (smokeDrift * 0.9 + si * 0.33) % 1;
            const cx = roofPeakX + p * 34 * dir;
            const cy = roofPeakY - 18 - p * 24;
            return (
              <ellipse
                key={si}
                cx={cx.toFixed(1)}
                cy={cy.toFixed(1)}
                rx={(6 + p * 10).toFixed(1)}
                ry={(3.5 + p * 5).toFixed(1)}
                fill="#8C949E"
                opacity={((1 - p) * 0.30).toFixed(2)}
              />
            );
          })}
      </g>

      {/* RECEDING 2.5D SIDE WALL pointing cleanly toward Scene 4 Justice Building */}
      <polygon
        points={`${innerX},${y} ${farX},${farTopY} ${farX},${farBotY} ${innerX},${y + h}`}
        fill={sideColor}
        stroke="#151314"
        strokeWidth="1.2"
      />
      {/* Perspective side clapboard plank seams converging toward vanishing point */}
      {[0.18, 0.34, 0.50, 0.66, 0.82].map((v, i) => (
        <line
          key={`sp-${i}`}
          x1={sideXY(0, v).x.toFixed(1)}
          y1={sideXY(0, v).y.toFixed(1)}
          x2={sideXY(1, v).x.toFixed(1)}
          y2={sideXY(1, v).y.toFixed(1)}
          stroke="#141110"
          strokeWidth="0.85"
          opacity="0.48"
        />
      ))}
      {/* True perspective side window + warm lamp glow + watching elder silhouette */}
      <polygon
        points={`${wP0} ${wP1} ${wP2} ${wP3}`}
        fill={litWindow ? "#C48D44" : "#1A1E24"}
        stroke="#14100E"
        strokeWidth="1.0"
      />
      {litWindow && watchingElder && (
        <g fill="#261A12" opacity="0.88">
          <circle cx={elderHead.x.toFixed(1)} cy={elderHead.y.toFixed(1)} r={Math.max(2.6, depthX * 0.085)} />
          <polygon points={`${elderL.x.toFixed(1)},${elderL.y.toFixed(1)} ${elderHead.x.toFixed(1)},${(elderHead.y + 3).toFixed(1)} ${elderR.x.toFixed(1)},${elderR.y.toFixed(1)}`} />
        </g>
      )}
      <line x1={mTop.x.toFixed(1)} y1={mTop.y.toFixed(1)} x2={mBot.x.toFixed(1)} y2={mBot.y.toFixed(1)} stroke="#241913" strokeWidth="1.0" />
      <line x1={mL.x.toFixed(1)} y1={mL.y.toFixed(1)} x2={mR.x.toFixed(1)} y2={mR.y.toFixed(1)} stroke="#241913" strokeWidth="1.0" />

      {/* FRONT FACADE facing camera */}
      <polygon
        points={`${frontX},${y} ${innerX},${y} ${innerX},${y + h} ${frontX},${y + h}`}
        fill={wallColor}
        stroke="#171414"
        strokeWidth="1.3"
      />
      {Array.from({ length: Math.max(4, Math.floor(h / 12)) }).map((_, i) => (
        <line
          key={`cl-${i}`}
          x1={Math.min(frontX, innerX) + 2}
          y1={y + 8 + i * 11}
          x2={Math.max(frontX, innerX) - 2}
          y2={y + 8 + i * 11}
          stroke="#1C1715"
          strokeWidth="0.8"
          opacity="0.48"
        />
      ))}

      {/* Front stone foundation strip */}
      <rect
        x={Math.min(frontX, innerX)}
        y={y + h - 10}
        width={w}
        height="10"
        fill="#36353B"
        stroke="#171618"
        strokeWidth="0.9"
      />

      {/* 2.5D Pitched corrugated rusted roof spanning toward vanishing point */}
      <polygon
        points={`${frontX - dir * 5},${y + 3} ${roofPeakX},${roofPeakY} ${innerX + dir * 4},${y + 3} ${farX + dir * 3},${farTopY + 3} ${roofPeakX + dir * (depthX * 0.85)},${roofPeakY + depthY * 0.9}`}
        fill={roofColor}
        stroke="#151110"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <line
        x1={innerX}
        y1={y + 2}
        x2={roofPeakX + dir * (depthX * 0.85)}
        y2={roofPeakY + depthY * 0.9}
        stroke="#241B19"
        strokeWidth="0.95"
        opacity="0.58"
      />

      {/* Front window with closed wooden shutters OR warm paned elder window */}
      <g transform={`translate(${Math.min(frontX, innerX) + w * 0.24}, ${y + h * 0.22})`}>
        {litWindow ? (
          <>
            <rect x="-6" y="0" width="6" height={h * 0.26} fill="#2A2422" stroke="#14100E" strokeWidth="0.7" />
            <rect x={w * 0.52} y="0" width="6" height={h * 0.26} fill="#2A2422" stroke="#14100E" strokeWidth="0.7" />
            <rect x="0" y="0" width={w * 0.52} height={h * 0.26} fill="#C9964D" stroke="#211812" strokeWidth="1.1" />
            {watchingElder && (
              <g fill="#291E16" opacity="0.86">
                <circle cx={w * 0.26} cy={h * 0.11} r={Math.max(3, w * 0.08)} />
                <path d={`M${w * 0.12},${h * 0.26} Q${w * 0.26},${h * 0.14} ${w * 0.4},${h * 0.26} Z`} />
              </g>
            )}
            <line x1={w * 0.26} y1="0" x2={w * 0.26} y2={h * 0.26} stroke="#2E2018" strokeWidth="1.1" />
            <line x1="0" y1={h * 0.13} x2={w * 0.52} y2={h * 0.13} stroke="#2E2018" strokeWidth="1.1" />
          </>
        ) : (
          <>
            <rect x="0" y="0" width={w * 0.52} height={h * 0.26} fill="#2E2724" stroke="#14100F" strokeWidth="1.1" />
            <line x1={w * 0.26} y1="0" x2={w * 0.26} y2={h * 0.26} stroke="#14100F" strokeWidth="1" />
            <line x1="-2" y1={h * 0.08} x2={w * 0.54} y2={h * 0.12} stroke="#4A3C32" strokeWidth="2.2" />
          </>
        )}
      </g>

      {/* Recessed plank front door */}
      <rect
        x={Math.min(frontX, innerX) + w * 0.3}
        y={y + h * 0.6}
        width={w * 0.38}
        height={h * 0.38}
        fill="#2B211C"
        stroke="#120E0D"
        strokeWidth="1"
      />
    </g>
  );
};

/**
 * Layer 4 — Shot 17 2.5D Seam Street Canyon:
 * REUSES THE EXACT CANONICAL SCENE 4 `Shot4JusticeBuildingBack` centered cleanly down
 * the dusty perspective road, flanked by 8 true-perspective Seam clapboard houses,
 * overhead telegraph wires, swaying laundry, iron streetlamps, handcart & puddles.
 */
export const Shot17SeamStreetBackdrop: React.FC<Shot17SeamStreetBackdropProps> = React.memo(
  ({ idPrefix, frame, showStreetClutter }) => {
    const jbFrame = makeJusticeFrameAdapter(frame.smokeDrift, frame.progress);

    return (
      <g>
        <defs>
          <linearGradient id={`${idPrefix}-road`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5D554F" />
            <stop offset="40%" stopColor="#4A433E" />
            <stop offset="100%" stopColor="#312C29" />
          </linearGradient>
        </defs>

        {/* CANONICAL SCENE 4 JUSTICE BUILDING & REAPING SQUARE scaled neatly into street vista */}
        <g transform="translate(343, 212) scale(0.84) translate(-343, -252)">
          <Shot4JusticeBuildingBack idPrefix={`${idPrefix}-s4jb`} frame={jbFrame} />
        </g>

        {/* Subtle overcast sky mist tying foreground street into Scene 4 Justice Building */}
        <rect x="0" y="0" width="686" height="196" fill="#3E4754" opacity="0.22" />

        {/* Wide perspective dusty cinder-packed road receding straight into Scene 4 square */}
        <polygon points="0,248 242,196 444,196 686,248 686,386 0,386" fill={`url(#${idPrefix}-road)`} />
        <path d="M180,386 L300,198 M234,386 L318,198 M452,386 L368,198 M506,386 L386,198" stroke="#26211F" strokeWidth="2.4" opacity="0.30" />
        <polygon points="0,248 242,196 254,196 46,312 0,336" fill="#46403C" opacity="0.65" />
        <polygon points="686,248 444,196 432,196 640,312 686,336" fill="#46403C" opacity="0.65" />

        {/* ==================== LEFT & RIGHT 2.5D PERSPECTIVE SEAM HOUSES ==================== */}
        <SeamPerspectiveHouse side="left" x={198} y={144} w={38} h={74} depthX={28} depthY={16} wallColor="#4A433E" sideColor="#2D2826" roofColor="#3D312C" litWindow />
        <SeamPerspectiveHouse side="right" x={488} y={144} w={38} h={74} depthX={28} depthY={16} wallColor="#463E3A" sideColor="#2A2524" roofColor="#3A2E29" />

        <SeamPerspectiveHouse side="left" x={136} y={122} w={56} h={106} depthX={42} depthY={20} wallColor="#524840" sideColor="#332C28" roofColor="#473028" litWindow watchingElder chimneySmoke smokeDrift={frame.smokeDrift} />
        <SeamPerspectiveHouse side="right" x={550} y={120} w={56} h={108} depthX={42} depthY={20} wallColor="#4D443D" sideColor="#302A27" roofColor="#452E26" litWindow watchingElder />

        <SeamPerspectiveHouse side="left" x={58} y={86} w={72} h={154} depthX={54} depthY={24} wallColor="#594F46" sideColor="#362E29" roofColor="#523329" litWindow watchingElder chimneySmoke smokeDrift={frame.smokeDrift + 0.4} />
        <SeamPerspectiveHouse side="right" x={628} y={84} w={72} h={156} depthX={54} depthY={24} wallColor="#544A42" sideColor="#332C28" roofColor="#4D3128" chimneySmoke smokeDrift={frame.smokeDrift + 0.7} />

        <SeamPerspectiveHouse side="left" x={-28} y={34} w={82} h={228} depthX={48} depthY={28} wallColor="#473E38" sideColor="#29221F" roofColor="#3D261F" />
        <SeamPerspectiveHouse side="right" x={714} y={34} w={82} h={228} depthX={48} depthY={28} wallColor="#423A35" sideColor="#26201E" roofColor="#3A251F" litWindow watchingElder />

        {/* Crooked wooden telegraph poles & drooping power lines overhead */}
        <g stroke="#1C1A1B" fill="none">
          <rect x="116" y="72" width="5.5" height="176" fill="#2A221E" stroke="#14110F" strokeWidth="0.9" />
          <line x1="102" y1="88" x2="136" y2="86" stroke="#362B25" strokeWidth="3.2" />
          <rect x="564" y="70" width="5.5" height="178" fill="#2A221E" stroke="#14110F" strokeWidth="0.9" />
          <line x1="550" y1="86" x2="584" y2="88" stroke="#362B25" strokeWidth="3.2" />
          <path d="M-8,82 Q58,104 119,88 Q343,116 567,87 Q630,104 694,84" strokeWidth="1.2" opacity="0.65" />
          <path d="M-8,98 Q62,118 119,94 Q343,128 567,93 Q626,118 694,102" strokeWidth="1.0" opacity="0.52" />
        </g>

        {showStreetClutter && <StreetClutterProps laundrySwayDeg={frame.laundrySwayDeg} />}

        <DenseGrassBank yBase={264} xStart={-10} xEnd={168} count={12} maxHeight={18} swayOffset={frame.bannerWavePhase * 0.7} palette={["#2A3628", "#3B4A34", "#546346"]} seed={71} />
        <DenseGrassBank yBase={264} xStart={518} xEnd={700} count={12} maxHeight={18} swayOffset={frame.bannerWavePhase * 0.7 + 1.1} palette={["#2A3628", "#3B4A34", "#546346"]} seed={83} />
      </g>
    );
  }
);

Shot17SeamStreetBackdrop.displayName = "Shot17SeamStreetBackdrop";
