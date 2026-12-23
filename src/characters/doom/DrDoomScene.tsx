import React from "react";
import { pivot } from "../types";
import { DoomstadtBackdrop } from "./DoomstadtBackdrop";

export type DoomMaskMode = "split" | "masked" | "unmasked";

export type DoomSceneLayer = "full" | "backdrop" | "foreground";

export interface DrDoomSceneProps {
  maskMode?: DoomMaskMode;
  showBrokenOverlay?: boolean;
  animate?: boolean;
  glowIntensity?: number;
  silhouetteMode?: boolean;
  idPrefix?: string;
  className?: string;
  layer?: DoomSceneLayer;
  hideVectorFire?: boolean;
}

/**
 * High-precision vector recreation of the Dr. Doom Split-Mask & Burning Doomstadt
 * reference artwork (`viewBox="0 0 686 386"`).
 */
export const DrDoomScene: React.FC<DrDoomSceneProps> = ({
  maskMode = "split",
  showBrokenOverlay = true,
  animate = true,
  glowIntensity = 1,
  silhouetteMode = false,
  idPrefix = "doom",
  className = "",
  layer = "full",
  hideVectorFire = false,
}) => {
  const showBackdrop = layer === "full" || layer === "backdrop";
  const showForeground = layer === "full" || layer === "foreground";
  const showMaskLeft = maskMode === "split" || maskMode === "masked";
  const showMaskRight = maskMode === "masked";
  const showHumanLeft = maskMode === "unmasked";
  const showHumanRight = maskMode === "split" || maskMode === "unmasked";
  const showCrack = maskMode === "split";

  // Exact jagged vertical split crack traced from reference image
  const crackPoints =
    "214,110 207,124 216,136 205,150 212,163 201,175 212,185 202,199 212,213 204,227 214,240 205,253 213,267 207,281 213,298";
  const leftHalfClip = `M96,95 L${crackPoints.replace(/ /g, " L")} L96,315 Z`;
  const rightHalfClip = `M320,95 L${crackPoints.replace(/ /g, " L")} L320,315 Z`;

  return (
    <svg
      viewBox="0 0 686 386"
      className={className}
      role="img"
      aria-label="Doctor Doom split mask in front of burning Doomstadt"
    >
      {showForeground && (
        <defs>
          {/* Hood smooth emerald -> warm olive -> blazing gold rim */}
          <linearGradient id={`${idPrefix}-hood-fill`} x1="0.06" y1="0.3" x2="0.98" y2="0.25">
            <stop offset="0%" stopColor="#0F2C20" />
            <stop offset="36%" stopColor="#1D4A36" />
            <stop offset="66%" stopColor="#2E5F42" />
            <stop offset="84%" stopColor="#5B783C" />
            <stop offset="93%" stopColor="#C89336" />
            <stop offset="100%" stopColor="#F4B738" />
          </linearGradient>
          <linearGradient id={`${idPrefix}-hood-rim`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E68A38" stopOpacity="0" />
            <stop offset="22%" stopColor="#F5AA36" stopOpacity="0.82" />
            <stop offset="48%" stopColor="#FFE04E" stopOpacity="1" />
            <stop offset="78%" stopColor="#F49A2E" stopOpacity="1" />
            <stop offset="100%" stopColor="#D96626" stopOpacity="1" />
          </linearGradient>
          <linearGradient id={`${idPrefix}-cloak-fill`} x1="0" y1="0.2" x2="1" y2="0.15">
            <stop offset="0%" stopColor="#0C1E1B" />
            <stop offset="36%" stopColor="#184034" />
            <stop offset="68%" stopColor="#2B593D" />
            <stop offset="88%" stopColor="#7C7739" />
            <stop offset="96%" stopColor="#C98A32" />
            <stop offset="100%" stopColor="#EB9E32" />
          </linearGradient>

          {/* Brushed steel mask gradient with cool twilight bounce */}
          <linearGradient id={`${idPrefix}-steel`} x1="0.05" y1="0.05" x2="0.95" y2="0.85">
            <stop offset="0%" stopColor="#464E70" />
            <stop offset="34%" stopColor="#7B88A8" />
            <stop offset="68%" stopColor="#62698B" />
            <stop offset="100%" stopColor="#46446C" />
          </linearGradient>

          {/* Scarred human face warm-cool lighting gradient */}
          <linearGradient id={`${idPrefix}-skin`} x1="0" y1="0.15" x2="1" y2="0.25">
            <stop offset="0%" stopColor="#B88E88" />
            <stop offset="38%" stopColor="#DEB092" />
            <stop offset="78%" stopColor="#F59F66" />
            <stop offset="100%" stopColor="#FFDC75" />
          </linearGradient>

          {/* Smooth concentric brass clasps */}
          <radialGradient id={`${idPrefix}-clasp-l-outer`} cx="68%" cy="42%" r="65%">
            <stop offset="0%" stopColor="#9A5A32" />
            <stop offset="58%" stopColor="#623422" />
            <stop offset="100%" stopColor="#321814" />
          </radialGradient>
          <radialGradient id={`${idPrefix}-clasp-r-outer`} cx="70%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#FFE173" />
            <stop offset="50%" stopColor="#E67D32" />
            <stop offset="100%" stopColor="#7A341C" />
          </radialGradient>

          {/* Smooth leather strap */}
          <linearGradient id={`${idPrefix}-strap`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5E331D" />
            <stop offset="50%" stopColor="#8F5328" />
            <stop offset="100%" stopColor="#BF752E" />
          </linearGradient>

          {/* Clip paths */}
          <clipPath id={`${idPrefix}-head-clip`}>
            <path d="M116,162 C116,126 140,110 182,110 L240,110 C280,110 302,126 302,162 L302,256 C302,286 280,298 242,298 L178,298 C140,298 116,286 116,256 Z" />
          </clipPath>
          <clipPath id={`${idPrefix}-left-half`}>
            <path d={leftHalfClip} />
          </clipPath>
          <clipPath id={`${idPrefix}-right-half`}>
            <path d={rightHalfClip} />
          </clipPath>
          <clipPath id={`${idPrefix}-hood-clip`}>
            <path d="M36,386 C54,322 72,262 84,186 C96,110 128,46 212,46 C286,46 318,112 329,188 C340,264 360,322 380,386 Z" />
          </clipPath>
          {/* Oversized cartoon right eye shape clipped cleanly into cheek */}
          <clipPath id={`${idPrefix}-eye-clip`}>
            <path d="M214,162 C232,150 260,148 272,156 C280,174 278,194 258,203 C238,211 218,202 214,180 Z" />
          </clipPath>

          {/* Glowing neon green eye bloom */}
          <filter id={`${idPrefix}-green-glow`} x="-90%" y="-90%" width="280%" height="280%">
            <feGaussianBlur stdDeviation={8 * glowIntensity} result="b1" />
            <feGaussianBlur stdDeviation={3 * glowIntensity} result="b2" />
            <feMerge>
              <feMergeNode in="b1" />
              <feMergeNode in="b2" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id={`${idPrefix}-blur`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6.5" />
          </filter>
          <filter id={`${idPrefix}-rim-blur`} x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {silhouetteMode && (
            <filter id={`${idPrefix}-doom-sil`} x="-10%" y="-10%" width="120%" height="120%">
              <feColorMatrix
                type="matrix"
                values="0.1 0 0 0 0.02  0 0.13 0 0 0.03  0 0 0.16 0 0.05  0 0 0 1 0"
                result="dark"
              />
              <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#5BFF8A" floodOpacity="0.52" />
            </filter>
          )}
        </defs>
      )}

      {/* ==================== TEXTURED BURNING DOOMSTADT BACKGROUND ==================== */}
      {showBackdrop && (
        <DoomstadtBackdrop idPrefix={`${idPrefix}-bg`} animate={animate} hideVectorFire={hideVectorFire} />
      )}

      {/* ==================== DOCTOR DOOM (HERO FOREGROUND) ==================== */}
      {showForeground && (
      <g className={animate ? "anim-breathe" : undefined} style={pivot(214, 386)}>
        <g filter={silhouetteMode ? `url(#${idPrefix}-doom-sil)` : undefined}>
        {/* Outer Hood & Cape Silhouette (clipped for silky rim blending!) */}
        <g clipPath={`url(#${idPrefix}-hood-clip)`}>
          <rect x="30" y="40" width="368" height="352" fill={`url(#${idPrefix}-hood-fill)`} />
          {/* Cool deep shadow sweep on left hood */}
          <path
            d="M36,386 C54,322 72,262 84,186 C96,110 128,46 212,46 L176,60 C122,76 100,128 92,196 C82,268 68,328 52,386 Z"
            fill="#0A1622"
            opacity="0.56"
          />
          {/* Subtle inner hood fold arch */}
          <path
            d="M108,136 C122,90 164,70 212,70 C262,70 298,92 314,136"
            fill="none"
            stroke="#0F261C"
            strokeWidth="4"
            opacity="0.62"
          />
          {/* Smooth tapered golden-yellow right firelight rim hugging outer crown */}
          <path
            d="M170,48 C184,46 198,46 212,46 C286,46 318,112 329,188 C340,264 360,322 380,386 L354,386 C334,318 320,256 309,188 C299,116 268,57 206,53 C192,52 180,52 170,53 Z"
            fill={`url(#${idPrefix}-hood-rim)`}
            filter={`url(#${idPrefix}-rim-blur)`}
          />
          <path
            d="M212,46 C286,46 318,112 329,188 C340,264 360,322 380,386"
            fill="none"
            stroke="#FFF4A8"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.92"
          />
        </g>
        {/* Clean outer contour stroke around hood */}
        <path
          d="M36,386 C54,322 72,262 84,186 C96,110 128,46 212,46 C286,46 318,112 329,188 C340,264 360,322 380,386"
          fill="none"
          stroke="#120D18"
          strokeWidth="3.6"
          strokeLinejoin="round"
        />

        {/* Deep Dark Hood Cavity framing the head */}
        <path
          d="M104,196 C104,120 144,96 212,96 C278,96 318,120 318,196 L312,302 L110,302 Z"
          fill="#060511"
        />

        {/* ==================== SPLIT HEAD (MASK + SCARRED HUMAN FACE) ==================== */}
        <g clipPath={`url(#${idPrefix}-head-clip)`}>
          {/* ----- STEEL MASK ----- */}
          {(showMaskLeft || showMaskRight) && (
            <g clipPath={maskMode === "split" ? `url(#${idPrefix}-left-half)` : undefined}>
              <rect x="114" y="106" width="196" height="198" fill={`url(#${idPrefix}-steel)`} />
              {/* Vertical brushed cheek bevel seam */}
              <path d="M138,126 C126,176 128,228 142,282" fill="none" stroke="#363954" strokeWidth="2.8" opacity="0.58" />
              <path d="M150,140 C144,190 146,236 156,282" fill="none" stroke="#A6B6D2" strokeWidth="4" opacity="0.22" />
              {/* Angled fierce steel brow ridge sloping DOWN inward toward crack */}
              <path d="M148,144 Q182,158 212,172" fill="none" stroke="#31354F" strokeWidth="3.4" strokeLinecap="round" />
              <path d="M280,144 Q246,158 216,172" fill="none" stroke="#31354F" strokeWidth="3.4" strokeLinecap="round" opacity={showMaskRight ? 1 : 0} />

              {/* Subtle recessed steel mouth plate (NO heavy box!) */}
              <rect x="164" y="242" width="96" height="28" rx="6" fill="#707898" opacity="0.45" />
              {/* Bold vertical recessed mouth vent slots */}
              {[180, 190, 200].map((vx, idx) => (
                <rect key={vx} x={vx} y={idx === 1 ? 247 : 249} width="5.5" height={idx === 1 ? 18 : 14} rx="1.4" fill="#0B0A16" />
              ))}
              {showMaskRight &&
                [218, 228, 238].map((vx, idx) => (
                  <rect key={vx} x={vx} y={idx === 1 ? 247 : 249} width="5.5" height={idx === 1 ? 18 : 14} rx="1.4" fill="#0B0A16" />
                ))}

              {/* Green light bounce washing smoothly across left steel mask */}
              <ellipse
                cx="181"
                cy="176"
                rx="56"
                ry="42"
                fill="#2CFF64"
                opacity={0.42 * glowIntensity}
                filter={`url(#${idPrefix}-blur)`}
              />
              {/* Iconic Diagonal Blazing Neon-Green Eye Slit */}
              <g transform="translate(181, 176) rotate(25)" filter={`url(#${idPrefix}-green-glow)`}>
                <rect x="-32" y="-10.5" width="64" height="21" rx="5" fill="#46FF6E" />
                <rect x="-26" y="-5.5" width="52" height="11" rx="3" fill="#FFFFF6" />
              </g>
              {showMaskRight && (
                <g transform="translate(245, 176) rotate(-25)" filter={`url(#${idPrefix}-green-glow)`}>
                  <rect x="-32" y="-10.5" width="64" height="21" rx="5" fill="#46FF6E" />
                  <rect x="-26" y="-5.5" width="52" height="11" rx="3" fill="#FFFFF6" />
                </g>
              )}
              {/* Bottom chin deep metallic shadow */}
              <rect x="114" y="280" width="196" height="22" fill="#1C1934" opacity="0.48" />
            </g>
          )}

          {/* ----- SCARRED HUMAN FACE (Exact reference expression + painterly scar!) ----- */}
          {(showHumanRight || showHumanLeft) && (
            <g clipPath={maskMode === "split" ? `url(#${idPrefix}-right-half)` : undefined}>
              <rect x="114" y="106" width="196" height="198" fill={`url(#${idPrefix}-skin)`} />
              {/* Subtle top forehead shadow contour */}
              <path d="M210,108 L302,108 L302,158 C272,130 244,120 210,120 Z" fill="#8C4854" opacity="0.22" />

              {/* PAINTERLY BURN SCAR BLOTCH (sharp organic notched silhouette, NO worm outline!) */}
              <path
                d="M212,226 C224,218 238,210 250,202 C264,194 278,198 286,214 C292,238 288,266 270,284 C252,296 226,298 206,298 Z"
                fill="#B84456"
                opacity="0.9"
              />
              <path
                d="M234,226 C250,214 268,214 278,228 C286,244 276,266 258,274 C240,280 226,268 224,248 Z"
                fill="#9E3748"
                opacity="0.46"
              />
              {/* Subtle angled nose-bridge & cheek fracture lines */}
              <path
                d="M214,210 L228,222"
                fill="none"
                stroke="#5A1A28"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.72"
              />
              <path
                d="M236,226 Q248,214 260,224"
                fill="none"
                stroke="#6E1E2E"
                strokeWidth="2.2"
                strokeLinecap="round"
                opacity="0.65"
              />

              {/* Surgical chin stitch ticks matching reference */}
              <g stroke="#4D1520" strokeWidth="2.1" strokeLinecap="round">
                <line x1="234" y1="274" x2="232" y2="290" />
                <line x1="248" y1="278" x2="246" y2="292" />
                <line x1="262" y1="276" x2="266" y2="290" />
                <line x1="276" y1="266" x2="284" y2="278" />
              </g>
              <path
                d="M222,286 Q262,294 288,266"
                fill="none"
                stroke="#6E1E30"
                strokeWidth="1.7"
                strokeLinecap="round"
                opacity="0.65"
              />

              {/* HUGE Expressive Cartoon Right Eye — fierce lid cuts top 25% of brown iris! */}
              <g>
                <g clipPath={`url(#${idPrefix}-eye-clip)`}>
                  <rect x="206" y="140" width="88" height="78" fill="#F4F2ED" />
                  <ellipse cx="248" cy="148" rx="42" ry="15" fill="#C6BCCB" opacity="0.48" />
                  {/* Brown iris clipped tightly under furious slanted upper lid */}
                  <circle cx="247" cy="166" r="14" fill="#5D3723" />
                  <circle cx="247" cy="166" r="7" fill="#180E0C" />
                  <circle cx="242" cy="162" r="3" fill="#FFFFFF" />
                  {/* Slanted upper skin eyelid masking top of sclera & iris */}
                  <path
                    d="M206,136 L288,136 L288,154 Q248,151 206,166 Z"
                    fill={`url(#${idPrefix}-skin)`}
                  />
                </g>
                {/* Thick furious slanted upper eyelid line */}
                <path
                  d="M210,165 Q244,151 278,154"
                  fill="none"
                  stroke="#1A0E12"
                  strokeWidth="4.6"
                  strokeLinecap="round"
                />
                {/* Sweeping bold angry eyebrow */}
                <path
                  d="M216,149 C228,135 248,128 266,130 C268,132 265,137 260,138 C244,138 229,143 220,153 Z"
                  fill="#160C12"
                />
              </g>

              {showHumanLeft && (
                <g transform="translate(426, 0) scale(-1, 1)">
                  <g clipPath={`url(#${idPrefix}-eye-clip)`}>
                    <rect x="206" y="140" width="88" height="78" fill="#F2F0EC" />
                    <ellipse cx="246" cy="144" rx="42" ry="16" fill="#C4B9C9" opacity="0.52" />
                    <circle cx="246" cy="171" r="15.5" fill="#633D29" stroke="#221210" strokeWidth="2" />
                    <circle cx="246" cy="171" r="7.5" fill="#180E0C" />
                    <circle cx="241" cy="166" r="3.6" fill="#FFFFFF" />
                  </g>
                  <path d="M210,160 C230,147 262,147 278,158" fill="none" stroke="#1A0E12" strokeWidth="4.4" strokeLinecap="round" />
                  <path d="M216,149 C228,136 248,130 266,132 C268,134 265,139 260,140 C244,140 229,144 220,154 Z" fill="#160C12" />
                </g>
              )}

              {/* Scowling curved downward mouth */}
              <path
                d={showHumanLeft ? "M172,258 Q214,244 256,258" : "M206,252 Q230,250 256,260"}
                fill="none"
                stroke="#160B10"
                strokeWidth="4.2"
                strokeLinecap="round"
              />

              {/* Razor-sharp golden firelight rim along right cheek edge */}
              <path
                d="M286,126 C294,136 298,148 298,162 L298,256 C298,274 290,286 278,292 L284,296 C298,290 304,274 304,254 L304,162 C304,142 296,128 286,126 Z"
                fill="#FFDF72"
                opacity="0.92"
              />
            </g>
          )}

          {/* ----- EXACT JAGGED SPLIT CRACK WITH 3D STEEL BEVEL EDGE ----- */}
          {showCrack && (
            <g>
              <polyline points={crackPoints} fill="none" stroke="#1A111C" strokeWidth="5.4" strokeLinejoin="round" />
              <polyline
                points={crackPoints}
                fill="none"
                stroke="#AEBAD2"
                strokeWidth="1.9"
                strokeLinejoin="round"
                transform="translate(-1.8, 0)"
                opacity="0.82"
              />
            </g>
          )}
        </g>

        {/* Bold crisp ink contour around chunky rounded-block head */}
        <path
          d="M116,162 C116,126 140,110 182,110 L240,110 C280,110 302,126 302,162 L302,256 C302,286 280,298 242,298 L178,298 C140,298 116,286 116,256 Z"
          fill="none"
          stroke="#0E0A16"
          strokeWidth="4.4"
        />

        {/* ==================== CLOAK MANTLE, ARMOR & TWIN BRASS CLASPS ==================== */}
        {/* Draped Forest-Green Cloak Mantle reaching straight to bottom edge */}
        <path
          d="M46,386 C58,346 70,316 82,292 C158,304 266,304 344,292 C356,316 368,346 380,386 Z"
          fill={`url(#${idPrefix}-cloak-fill)`}
          stroke="#0D0B14"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        {/* Crisp left mantle shadow plane */}
        <path d="M46,386 C58,346 70,316 82,292 L154,300 L134,386 Z" fill="#0B1922" opacity="0.46" />
        {/* Warm golden right firelight mantle rim */}
        <path
          d="M336,292 L344,292 C356,316 368,346 380,386 L360,386 C348,346 338,318 330,293 Z"
          fill="#FFCC4D"
          opacity="0.92"
          filter={`url(#${idPrefix}-rim-blur)`}
        />

        {/* Steel collar armor plates peeking cleanly at bottom corners */}
        <path d="M62,386 L98,360 L134,386 Z" fill="#181F36" stroke="#0C0A16" strokeWidth="2.4" />
        <path d="M74,386 L98,367 L122,386 Z" fill="#63769E" opacity="0.68" />
        <path d="M292,386 L328,360 L364,386 Z" fill="#2A3248" stroke="#0C0A16" strokeWidth="2.4" />
        <path d="M306,386 L328,367 L350,386 Z" fill="#E6BE94" opacity="0.72" />

        {/* Thick curved leather strap connecting the twin brass clasps */}
        <path d="M158,332 Q214,358 270,332" fill="none" stroke="#180D0B" strokeWidth="11.5" strokeLinecap="round" />
        <path d="M158,332 Q214,358 270,332" fill="none" stroke={`url(#${idPrefix}-strap)`} strokeWidth="7.5" strokeLinecap="round" />
        <path d="M168,336 Q214,355 262,336" fill="none" stroke="#F0AE4A" strokeWidth="2" strokeLinecap="round" opacity="0.68" />

        {/* Left Brass Clasp Disc (Cool shaded bronze) */}
        <g transform="translate(155, 328)">
          <circle cx="-1" cy="2" r="21" fill="#0B0812" opacity="0.55" />
          <circle cx="0" cy="0" r="19" fill={`url(#${idPrefix}-clasp-l-outer)`} stroke="#22110E" strokeWidth="2.2" />
          <circle cx="0" cy="0" r="11.5" fill="#542B1E" opacity="0.92" />
          <path d="M8,-11 A14,14 0 0,1 11,9" fill="none" stroke="#C88240" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        </g>

        {/* Right Brass Clasp Disc (Blazing amber firelight!) */}
        <g transform="translate(274, 328)">
          <circle cx="-1" cy="2" r="21" fill="#0B0812" opacity="0.55" />
          <circle cx="0" cy="0" r="19" fill={`url(#${idPrefix}-clasp-r-outer)`} stroke="#4D2110" strokeWidth="2.2" />
          <circle cx="0" cy="0" r="11.5" fill="#D9722E" opacity="0.92" />
          <path d="M8,-11 A14,14 0 0,1 11,9" fill="none" stroke="#FFF4B0" strokeWidth="2.6" strokeLinecap="round" />
        </g>

        {/* Subtle center seam beneath strap */}
        <line x1="214" y1="350" x2="214" y2="386" stroke="#0E1E19" strokeWidth="2.4" opacity="0.62" />
        </g>

        {/* Blazing Luminous Emerald Eyes & Firelight Hood Rim preserved over Silhouette */}
        {silhouetteMode && (
          <g pointerEvents="none">
            <path
              d="M212,46 C286,46 318,112 329,188 C340,264 360,322 380,386"
              fill="none"
              stroke="#FFCB57"
              strokeWidth="3.2"
              strokeLinecap="round"
              opacity="0.9"
            />
            <g transform="translate(181, 176) rotate(25)" filter={`url(#${idPrefix}-green-glow)`}>
              <rect x="-32" y="-10.5" width="64" height="21" rx="5" fill="#46FF6E" />
              <rect x="-26" y="-5.5" width="52" height="11" rx="3" fill="#FFFFF6" />
            </g>
            {showMaskRight && (
              <g transform="translate(245, 176) rotate(-25)" filter={`url(#${idPrefix}-green-glow)`}>
                <rect x="-32" y="-10.5" width="64" height="21" rx="5" fill="#46FF6E" />
                <rect x="-26" y="-5.5" width="52" height="11" rx="3" fill="#FFFFF6" />
              </g>
            )}
          </g>
        )}
      </g>
      )}

      {/* ==================== OPTIONAL "BROKEN" THUMBNAIL OVERLAY ==================== */}
      {showForeground && showBrokenOverlay && (
        <g>
          <text
            x="509"
            y="107"
            textAnchor="middle"
            fontFamily="Bricolage Grotesque, Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fontSize="98"
            letterSpacing="-0.03em"
            fill="#FFFFFF"
            style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.42))" }}
          >
            broken
          </text>
          <path
            d="M446,128 C441,164 416,196 364,202"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="5.4"
            strokeLinecap="round"
            style={{ filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.38))" }}
          />
          <path
            d="M382,187 L361,202 L385,214"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="5.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.38))" }}
          />
        </g>
      )}
    </svg>
  );
};
