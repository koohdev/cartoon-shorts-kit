import React from "react";
import { type Shot15FrameState } from "../../logic/sotrShot15State";
import { BroadleafArenaTree } from "./props/Shot0ArenaTrees";
import {
  GnarledWillowTreeProp,
  MeadowHillHouse25D,
} from "./props/Shot15WillowAndHouse";

interface Shot15MeadowBackdropProps {
  idPrefix: string;
  frame: Shot15FrameState;
  showWillowsAndHills: boolean;
}

/**
 * Layer 4 & 3 — Golden-hour Appalachian hills outside District 12:
 *   - Atmospheric sunlit rolling ridges bathed in warm morning light
 *   - Two true 2.5D District 12 hillside houses (front + shaded side wall + overhanging
 *     pitched roofs + chimneys + soft fading smoke + shuttered windows + porches)
 *   - Soaring morning swallows, distant broadleaf groves, valley mist band
 *   - Winding sunlit dirt footpath, perspective split-rail fence, scattered meadow clover
 *   - Two framing gnarled weeping willow trees with knotted roots & cascading fronds
 */
export const Shot15MeadowBackdrop: React.FC<Shot15MeadowBackdropProps> = ({
  idPrefix,
  frame,
  showWillowsAndHills,
}) => {
  if (!showWillowsAndHills) return null;

  const birdShift = frame.birdPhase * 120;

  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-sky-tint`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6AA8CC" stopOpacity="0.18" />
          <stop offset="48%" stopColor="#F5D28B" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#FFE8B0" stopOpacity="0.46" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-hill-far`} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#7EA368" />
          <stop offset="100%" stopColor="#4F7048" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-hill-mid`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#8DB84D" />
          <stop offset="100%" stopColor="#4D7A32" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-meadow-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#76AB3E" />
          <stop offset="42%" stopColor="#588A2E" />
          <stop offset="100%" stopColor="#355B20" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-valley-mist`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF2CE" stopOpacity="0.0" />
          <stop offset="50%" stopColor="#FFE9B5" stopOpacity="0.36" />
          <stop offset="100%" stopColor="#E6DC9E" stopOpacity="0.0" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-footpath`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C9A874" />
          <stop offset="100%" stopColor="#8E6E44" />
        </linearGradient>
        <radialGradient id={`${idPrefix}-sun-bloom`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF9DF" stopOpacity="0.62" />
          <stop offset="38%" stopColor="#FFE19A" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#F5BD56" stopOpacity="0.0" />
        </radialGradient>
      </defs>

      {/* Warm golden-hour atmospheric tint unifying over live HdriSkyCanvas */}
      <rect x="-80" y="-40" width="846" height="466" fill={`url(#${idPrefix}-sky-tint)`} />

      {/* Soft feathered golden morning sun bloom blending cleanly into HDRI sky */}
      <circle cx="566" cy="78" r="96" fill={`url(#${idPrefix}-sun-bloom)`} />

      {/* Soaring morning birds gliding past the sunlit ridge */}
      <g stroke="#3F4F36" fill="none" strokeWidth="1.4" strokeLinecap="round" opacity="0.72">
        {[
          { x: 184, y: 84, s: 1.0, phase: 0 },
          { x: 204, y: 74, s: 0.85, phase: 1.4 },
          { x: 422, y: 66, s: 0.9, phase: 2.3 },
          { x: 446, y: 78, s: 0.72, phase: 3.1 },
        ].map((b, i) => {
          const bx = ((b.x + birdShift * (0.45 + i * 0.08)) % 760) - 40;
          const flap = Math.sin(frame.breezePhase * 3.2 + b.phase) * 3.2;
          return (
            <path
              key={i}
              d={`M${(bx - 7 * b.s).toFixed(1)},${(b.y + flap).toFixed(1)} Q${(bx - 3 * b.s).toFixed(1)},${(b.y - 4 * b.s).toFixed(1)} ${bx.toFixed(1)},${b.y} Q${(bx + 3 * b.s).toFixed(1)},${(b.y - 4 * b.s).toFixed(1)} ${(bx + 7 * b.s).toFixed(1)},${(b.y + flap).toFixed(1)}`}
            />
          );
        })}
      </g>

      {/* Far Appalachian hills bathed in morning gold */}
      <path
        d="M-80,224 Q60,152 212,188 Q364,132 518,176 Q642,138 776,184 L776,290 L-80,290 Z"
        fill={`url(#${idPrefix}-hill-far)`}
      />

      {/* Soft morning valley mist softening the distant hill ridge */}
      <rect x="-80" y="150" width="846" height="84" fill={`url(#${idPrefix}-valley-mist)`} />

      {/* Midground rolling green District 12 hillside */}
      <path
        d="M-80,244 Q110,184 282,216 Q442,174 606,214 Q690,192 776,216 L776,306 L-80,306 Z"
        fill={`url(#${idPrefix}-hill-mid)`}
      />

      {/* Reused Scene 0 broadleaf trees softening the distant hillside edge */}
      <g opacity="0.9">
        <BroadleafArenaTree x={144} y={194} r={20} seed={4} />
        <BroadleafArenaTree x={256} y={200} r={16} seed={9} />
        <BroadleafArenaTree x={472} y={190} r={21} seed={15} />
        <BroadleafArenaTree x={516} y={198} r={15} seed={21} />
      </g>

      {/* TRUE 2.5D DISTRICT 12 HILLSIDE HOUSES — positioned clear of both willows */}
      <MeadowHillHouse25D
        x={152}
        y={164}
        scale={0.76}
        smokePhase={frame.smokePhase}
        wallLit="#A88765"
        wallSide="#634B36"
        roofFront="#5C4131"
        roofSide="#3B291E"
      />
      <MeadowHillHouse25D
        x={276}
        y={174}
        scale={0.62}
        flip
        smokePhase={(frame.smokePhase + 0.42) % 1}
        wallLit="#9E8060"
        wallSide="#594533"
        roofFront="#4F3A2C"
        roofSide="#302219"
      />

      {/* Sunlit rolling wildflower meadow floor */}
      <path
        d="M-80,264 Q180,236 346,248 Q520,256 776,238 L776,410 L-80,410 Z"
        fill={`url(#${idPrefix}-meadow-floor)`}
      />

      {/* Perspective split-rail wooden fence leading from hillside down toward the meadow */}
      <g stroke="#594028" strokeLinecap="round">
        <line x1="-20" y1="244" x2="294" y2="232" strokeWidth="2.4" />
        <line x1="-20" y1="254" x2="294" y2="241" strokeWidth="2.3" />
        {[14, 58, 102, 146, 188, 228, 264, 292].map((fx, i) => {
          const t = i / 7;
          const topY = 236 - t * 10;
          const botY = 264 - t * 17;
          return (
            <line
              key={fx}
              x1={fx}
              y1={topY}
              x2={fx}
              y2={botY}
              strokeWidth={3.2 - t * 1.1}
            />
          );
        })}
        <line x1="418" y1="234" x2="720" y2="244" strokeWidth="2.2" />
        <line x1="418" y1="242" x2="720" y2="254" strokeWidth="2.1" />
        {[424, 466, 512, 560, 610, 662, 708].map((fx, i) => (
          <line
            key={fx}
            x1={fx}
            y1={229 + i * 1.2}
            x2={fx}
            y2={248 + i * 2.1}
            strokeWidth={2.2 + i * 0.14}
          />
        ))}
      </g>

      {/* Sunlit winding dirt footpath curving past the willows & couple */}
      <path
        d="M276,248 Q322,262 316,286 Q304,312 248,332 Q196,352 142,388 L294,388 Q340,350 378,324 Q420,296 368,268 Q336,256 312,248 Z"
        fill={`url(#${idPrefix}-footpath)`}
        opacity="0.46"
      />

      {/* Sunlit rolling golden-green clover bands across the meadow */}
      <path d="M-80,278 Q120,258 290,276 Q480,294 776,262 L776,306 Q520,324 280,308 Q90,296 -80,312 Z" fill="#82BA42" opacity="0.28" />
      <path d="M-80,326 Q180,308 380,330 Q540,344 776,314 L776,410 L-80,410 Z" fill="#2E591E" opacity="0.22" />

      {/* Grounded grass tufts around fence posts & meadow wildflower carpet */}
      <g pointerEvents="none">
        {[14, 58, 102, 146, 188, 228, 264, 424, 466, 512, 560, 610, 662].map((fx, i) => (
          <path
            key={`fg-${fx}`}
            d={`M${fx - 6},${i < 7 ? 262 - (i * 2.2) : 250 + (i - 7) * 2.0} Q${fx - 2},${i < 7 ? 252 - (i * 2.2) : 240 + (i - 7) * 2.0} ${fx + 2},${i < 7 ? 262 - (i * 2.2) : 250 + (i - 7) * 2.0} Q${fx + 5},${i < 7 ? 253 - (i * 2.2) : 242 + (i - 7) * 2.0} ${fx + 7},${i < 7 ? 263 - (i * 2.2) : 251 + (i - 7) * 2.0}`}
            fill="none"
            stroke="#3B7826"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        ))}
        {[
          [82, 276], [108, 268], [134, 286], [168, 272], [202, 282], [218, 266], [246, 276], [262, 294],
          [184, 304], [228, 326], [398, 270], [420, 282], [442, 266], [468, 288], [492, 274], [520, 286],
          [546, 272], [574, 292], [598, 276], [628, 288], [430, 322], [488, 330], [546, 324], [148, 334],
        ].map(([fx, fy], i) => {
          const isDaisy = i % 3 !== 1;
          const sway = Math.sin(frame.breezePhase + i * 0.7) * 1.4;
          return (
            <g key={i} transform={`translate(${fx}, ${fy})`}>
              <path d={`M0,4 Q${sway * 0.5},0 ${sway},-3`} stroke="#3B7826" strokeWidth="1.3" fill="none" />
              <ellipse cx="-2.5" cy="3.5" rx="3" ry="1.4" fill="#2E6620" opacity="0.7" />
              <ellipse cx="2.5" cy="3.5" rx="3" ry="1.4" fill="#468A2E" opacity="0.7" />
              {isDaisy ? (
                <g transform={`translate(${sway.toFixed(1)}, -3)`}>
                  <circle r="2.8" fill="#FFFDF4" />
                  <circle r="1.2" fill="#F2B82E" />
                </g>
              ) : (
                <g transform={`translate(${sway.toFixed(1)}, -3.5)`}>
                  <circle r="3.1" fill="#F7CE38" />
                  <circle r="1.5" fill="#FFEC8A" />
                </g>
              )}
            </g>
          );
        })}
      </g>

      {/* Two grand framing gnarled weeping willow trees with knotted roots & swaying fronds */}
      <GnarledWillowTreeProp
        x={56}
        y={204}
        scale={1.16}
        swayPhase={frame.breezePhase}
        idPrefix={`${idPrefix}-wl-left`}
      />
      <GnarledWillowTreeProp
        x={608}
        y={202}
        scale={1.24}
        flipX
        swayPhase={frame.breezePhase + 1.1}
        idPrefix={`${idPrefix}-wl-right`}
      />
    </g>
  );
};
